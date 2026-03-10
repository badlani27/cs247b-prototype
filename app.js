const schedule = [
  {
    day: "Sunday",
    shortDay: "Sun",
    title: "Reset and review",
    type: "Light vocabulary refresh",
    summary:
      "Revisit words that still feel fuzzy and say each one in a short sentence so they stay connected to real use.",
    duration: "15 minutes",
    skill: "Vocabulary",
    energy: "Low",
    why:
      "A quieter review day helps you keep momentum without making the week feel like work.",
    prompt: "Pick five words you almost know and use them in tiny spoken stories."
  },
  {
    day: "Monday",
    shortDay: "Mon",
    title: "Warm-start speaking",
    type: "Prompt-based speaking practice",
    summary:
      "Answer two friendly prompts out loud and focus on keeping your thoughts moving, even if the grammar is not perfect yet.",
    duration: "20 minutes",
    skill: "Speaking",
    energy: "Medium",
    why:
      "Starting the week with speaking helps you loosen up and ease into the hobby side of practice.",
    prompt: "Describe your morning routine as if you were chatting with a classmate."
  },
  {
    day: "Tuesday",
    shortDay: "Tue",
    title: "Catch and echo",
    type: "Listening and shadowing practice",
    summary:
      "Listen to a short everyday dialogue, replay it in chunks, and echo the speaker to practice rhythm, pronunciation, and confidence.",
    duration: "20 minutes",
    skill: "Listening + Pronunciation",
    energy: "Medium",
    why:
      "You practiced open-ended speaking recently, so today focuses on natural phrasing in a way that still feels manageable after a full day.",
    prompt: "Pause after each sentence and repeat it like you are stepping into the speaker's role."
  },
  {
    day: "Wednesday",
    shortDay: "Wed",
    title: "Story stitch",
    type: "Sentence-building practice",
    summary:
      "Take a few key verbs and build mini stories around them so grammar and meaning stay linked.",
    duration: "20 minutes",
    skill: "Grammar in context",
    energy: "Medium",
    why:
      "Midweek structure practice helps you turn isolated words into usable language without piling on too much.",
    prompt: "Write and say three tiny stories using the same verb in different tenses."
  },
  {
    day: "Thursday",
    shortDay: "Thu",
    title: "Repair the conversation",
    type: "Conversation recovery drills",
    summary:
      "Practice how to ask for repetition, buy thinking time, and recover smoothly when you lose the thread.",
    duration: "15 minutes",
    skill: "Conversation strategies",
    energy: "Medium",
    why:
      "Confidence grows faster when you know how to keep going through imperfect moments instead of aiming for flawless ones.",
    prompt: "Try phrases like 'one more time, please' and 'do you mean...?' until they feel automatic."
  },
  {
    day: "Friday",
    shortDay: "Fri",
    title: "Phrase picnic",
    type: "Useful phrases collection",
    summary:
      "Gather a few memorable phrases from the week and sort them into situations where you would really use them.",
    duration: "15 minutes",
    skill: "Retention",
    energy: "Low",
    why:
      "A lighter Friday session helps you preserve what was meaningful before the weekend without asking for too much energy.",
    prompt: "Choose the three phrases you want to sound more like 'you' next week."
  },
  {
    day: "Saturday",
    shortDay: "Sat",
    title: "Play day",
    type: "Culture and curiosity practice",
    summary:
      "Use music, memes, a short video, or a recipe in your target language and notice what feels delightful or surprising.",
    duration: "25 minutes",
    skill: "Comprehension",
    energy: "Flexible",
    why:
      "Joy makes repetition easier to sustain, so the weekend leans into curiosity rather than pressure.",
    prompt: "Pick one piece of media you would actually enjoy even without the language-learning goal."
  }
];

const elements = {
  practiceTitle: document.getElementById("practice-title"),
  practiceType: document.getElementById("practice-type"),
  practiceSummary: document.getElementById("practice-summary"),
  practiceDuration: document.getElementById("practice-duration"),
  practiceSkill: document.getElementById("practice-skill"),
  practiceEnergy: document.getElementById("practice-energy"),
  practiceWhy: document.getElementById("practice-why"),
  practicePrompt: document.getElementById("practice-prompt"),
  dayPill: document.getElementById("day-pill"),
  weekStrip: document.getElementById("week-strip"),
  practiceTypeInput: document.getElementById("practice-type-input"),
  durationInput: document.getElementById("duration-input"),
  form: document.getElementById("practice-log-form"),
  helper: document.getElementById("log-helper"),
  emptyState: document.getElementById("empty-state"),
  logOutput: document.getElementById("log-output"),
  outputTitle: document.getElementById("output-title"),
  outputSummary: document.getElementById("output-summary"),
  outputWin: document.getElementById("output-win"),
  outputChallenge: document.getElementById("output-challenge"),
  outputTime: document.getElementById("output-time"),
  gentleNudgeText: document.getElementById("gentle-nudge-text"),
  toast: document.getElementById("toast")
};

const storageKey = "talktalk-log";
const today = new Date();
const todayIndex = today.getDay();
const todaysPractice = schedule[todayIndex];

function getGentleNudgeMessage(log) {
  if (log) {
    return "You showed up today. If that is all the energy you had, that still counts.";
  }

  if (todaysPractice.energy === "Low") {
    return "A light day is enough. Even ten quiet minutes with today's plan can keep the habit warm.";
  }

  if (todaysPractice.energy === "Flexible") {
    return "You do not need a perfect study block today. A small, curious moment still counts as practice.";
  }

  return `If you find a small pocket of time later, ${todaysPractice.type.toLowerCase()} is ready when you are.`;
}

function renderTodayCard() {
  elements.practiceTitle.textContent = todaysPractice.title;
  elements.practiceType.textContent = todaysPractice.type;
  elements.practiceSummary.textContent = todaysPractice.summary;
  elements.practiceDuration.textContent = todaysPractice.duration;
  elements.practiceSkill.textContent = todaysPractice.skill;
  elements.practiceEnergy.textContent = todaysPractice.energy;
  elements.practiceWhy.textContent = todaysPractice.why;
  elements.practicePrompt.textContent = todaysPractice.prompt;
  elements.dayPill.textContent = `${todaysPractice.day}'s plan`;
  elements.practiceTypeInput.value = todaysPractice.type;
  elements.durationInput.value = todaysPractice.duration.split(" ")[0];
}

function renderWeekStrip() {
  elements.weekStrip.innerHTML = "";

  schedule.forEach((item, index) => {
    const block = document.createElement("div");
    block.className = index === todayIndex ? "week-block today" : "week-block";
    block.innerHTML = `
      <span class="week-day">${item.shortDay}</span>
      <span class="week-task">${item.type}</span>
    `;
    elements.weekStrip.appendChild(block);
  });
}

function renderGentleNudge(log) {
  elements.gentleNudgeText.textContent = getGentleNudgeMessage(log);
}

function showToast(message) {
  elements.toast.textContent = message;
  elements.toast.classList.remove("hidden");

  window.clearTimeout(showToast.timeoutId);
  showToast.timeoutId = window.setTimeout(() => {
    elements.toast.classList.add("hidden");
  }, 2400);
}

function formatSavedTime(date) {
  return new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    hour: "numeric",
    minute: "2-digit"
  }).format(date);
}

function saveLog(log) {
  localStorage.setItem(storageKey, JSON.stringify(log));
}

function loadLog() {
  const saved = localStorage.getItem(storageKey);

  if (!saved) {
    return null;
  }

  try {
    return JSON.parse(saved);
  } catch (error) {
    localStorage.removeItem(storageKey);
    return null;
  }
}

function renderLog(log) {
  elements.emptyState.classList.add("hidden");
  elements.logOutput.classList.remove("hidden");
  elements.outputTitle.textContent = `${log.practiceType} for ${log.duration} minutes`;
  elements.outputSummary.textContent = log.summary;
  elements.outputWin.textContent = log.win;
  elements.outputChallenge.textContent = log.challenge;
  elements.outputTime.textContent = log.savedAtLabel;
}

function validateForm(data) {
  const missingField = Object.values(data).some((value) => !value.trim());

  if (missingField) {
    elements.helper.textContent = "Please fill in each field so the session log captures what you actually did.";
    elements.helper.style.color = "var(--orange)";
    return false;
  }

  elements.helper.textContent = "Tip: a few honest notes are enough, especially on a full day.";
  elements.helper.style.color = "";
  return true;
}

elements.form.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(elements.form);
  const payload = {
    practiceType: String(formData.get("practiceType") || ""),
    duration: String(formData.get("duration") || ""),
    summary: String(formData.get("summary") || ""),
    win: String(formData.get("win") || ""),
    challenge: String(formData.get("challenge") || "")
  };

  if (!validateForm(payload)) {
    return;
  }

  const savedAt = new Date();
  const savedLog = {
    ...payload,
    savedAtIso: savedAt.toISOString(),
    savedAtLabel: formatSavedTime(savedAt)
  };

  saveLog(savedLog);
  renderLog(savedLog);
  renderGentleNudge(savedLog);
  showToast("Practice log saved for today.");
  elements.form.reset();
  elements.practiceTypeInput.value = todaysPractice.type;
  elements.durationInput.value = todaysPractice.duration.split(" ")[0];
});

renderTodayCard();
renderWeekStrip();

const existingLog = loadLog();
if (existingLog) {
  renderLog(existingLog);
}

renderGentleNudge(existingLog);
