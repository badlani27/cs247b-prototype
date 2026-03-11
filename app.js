const schedule = [
  {
    day: "Sunday",
    title: "Reset and review",
    type: "Vocabulary",
    summary:
      "Revisit words that still feel fuzzy and say each one in a short sentence so they stay connected to real use.",
    prompt: "Pick five words you almost know and use them in tiny spoken stories."
  },
  {
    day: "Monday",
    title: "Warm-start speaking",
    type: "Conversation",
    summary:
      "Answer two friendly prompts out loud and focus on keeping your thoughts moving, even if the grammar is not perfect yet.",
    prompt: "Describe your morning routine as if you were chatting with a classmate."
  },
  {
    day: "Tuesday",
    title: "Catch and echo",
    type: "Listening",
    summary:
      "Listen to a short everyday dialogue, replay it in chunks, and echo the speaker to practice rhythm, pronunciation, and confidence.",
    prompt: "Pause after each sentence and repeat it like you are stepping into the speaker's role."
  },
  {
    day: "Wednesday",
    title: "Story stitch",
    type: "Exercises",
    summary:
      "Take a few key verbs and build mini stories around them so grammar and meaning stay linked.",
    prompt: "Write and say three tiny stories using the same verb in different tenses."
  },
  {
    day: "Thursday",
    title: "Repair the conversation",
    type: "Conversation",
    summary:
      "Practice how to ask for repetition, buy thinking time, and recover smoothly when you lose the thread.",
    prompt: "Try phrases like 'one more time, please' and 'do you mean...?' until they feel automatic."
  },
  {
    day: "Friday",
    title: "Phrase picnic",
    type: "Vocabulary",
    summary:
      "Gather a few memorable phrases from the week and sort them into situations where you would really use them.",
    prompt: "Choose the three phrases you want to sound more like 'you' next week."
  },
  {
    day: "Saturday",
    title: "Play day",
    type: "Listening",
    summary:
      "Use music, memes, a short video, or a recipe in your target language and notice what feels delightful or surprising.",
    prompt: "Pick one piece of media you would actually enjoy even without the language-learning goal."
  }
];

const elements = {
  heroChip: document.getElementById("hero-chip"),
  heroTitle: document.getElementById("hero-title"),
  brandSubtitle: document.getElementById("brand-subtitle"),
  profileHeading: document.getElementById("profile-heading"),
  profileSummary: document.getElementById("profile-summary"),
  profileLanguageTag: document.getElementById("profile-language-tag"),
  profileLevelTag: document.getElementById("profile-level-tag"),
  profileStrategyTag: document.getElementById("profile-strategy-tag"),
  strategyGuidance: document.getElementById("strategy-guidance"),
  editOnboardingButton: document.getElementById("edit-onboarding-button"),
  practiceSectionLabel: document.getElementById("practice-section-label"),
  practiceTitle: document.getElementById("practice-title"),
  practiceType: document.getElementById("practice-type"),
  practiceSummary: document.getElementById("practice-summary"),
  practiceDuration: document.getElementById("practice-duration"),
  practiceSkill: document.getElementById("practice-skill"),
  practiceGoal: document.getElementById("practice-goal"),
  practicePrompt: document.getElementById("practice-prompt"),
  dayPill: document.getElementById("day-pill"),
  practiceTypeInput: document.getElementById("practice-type-input"),
  durationInput: document.getElementById("duration-input"),
  logForm: document.getElementById("practice-log-form"),
  logHelper: document.getElementById("log-helper"),
  emptyState: document.getElementById("empty-state"),
  logOutput: document.getElementById("log-output"),
  outputTitle: document.getElementById("output-title"),
  outputSummary: document.getElementById("output-summary"),
  outputWin: document.getElementById("output-win"),
  outputChallenge: document.getElementById("output-challenge"),
  outputTime: document.getElementById("output-time"),
  checkinForm: document.getElementById("checkin-form"),
  checkinHelper: document.getElementById("checkin-helper"),
  checkinStatus: document.getElementById("checkin-status"),
  checkinPrompt: document.getElementById("checkin-prompt"),
  checkinOutput: document.getElementById("checkin-output"),
  checkinFeedback: document.getElementById("checkin-feedback"),
  checkinAnswer: document.getElementById("checkin-answer"),
  sessionCount: document.getElementById("session-count"),
  minutesCount: document.getElementById("minutes-count"),
  confidenceLevel: document.getElementById("confidence-level"),
  onboardingOverlay: document.getElementById("onboarding-overlay"),
  onboardingForm: document.getElementById("onboarding-form"),
  onboardingSteps: Array.from(document.querySelectorAll(".onboarding-step")),
  onboardingDots: Array.from(document.querySelectorAll(".progress-dot")),
  onboardingStepLabel: document.getElementById("onboarding-step-label"),
  onboardingHelper: document.getElementById("onboarding-helper"),
  onboardingBackButton: document.getElementById("onboarding-back-button"),
  onboardingCloseButton: document.getElementById("onboarding-close-button"),
  onboardingNextButton: document.getElementById("onboarding-next-button"),
  onboardingSubmitButton: document.getElementById("onboarding-submit-button"),
  onboardingLanguageInput: document.getElementById("onboarding-language-input"),
  onboardingLevelInput: document.getElementById("onboarding-level-input"),
  onboardingGoalInput: document.getElementById("onboarding-goal-input"),
  onboardingSessionLengthInput: document.getElementById("onboarding-session-length-input"),
  onboardingMotivationInput: document.getElementById("onboarding-motivation-input"),
  onboardingStrategyInput: document.getElementById("onboarding-strategy-input"),
  toast: document.getElementById("toast")
};

const storageKey = "talktalk-log";
const profileStorageKey = "talktalk-profile";
const todayIndex = new Date().getDay();
const todaysPractice = schedule[todayIndex];
const defaultProfile = {
  language: "Spanish",
  level: "Beginner",
  goal: "Speak more confidently",
  sessionLength: "20",
  motivation: "Hold simple daily conversations",
  strategy: "Conversation and speaking",
  onboardingComplete: false
};

let currentOnboardingStep = 0;
let onboardingRequired = false;

function loadSavedProfile() {
  const saved = localStorage.getItem(profileStorageKey);

  if (!saved) {
    return null;
  }

  try {
    return JSON.parse(saved);
  } catch (error) {
    localStorage.removeItem(profileStorageKey);
    return null;
  }
}

function loadProfile() {
  const savedProfile = loadSavedProfile();

  return {
    ...defaultProfile,
    ...savedProfile,
    onboardingComplete: savedProfile ? savedProfile.onboardingComplete !== false : false
  };
}

function saveProfile(profile) {
  localStorage.setItem(
    profileStorageKey,
    JSON.stringify({
      ...defaultProfile,
      ...profile,
      onboardingComplete: true
    })
  );
}

function getSavedProfileExists() {
  return Boolean(loadSavedProfile());
}

function getSuggestedDuration(profile) {
  return `${profile.sessionLength} minutes`;
}

function getStrategyGuidance(profile) {
  const guidance = {
    "Conversation and speaking": `Your plan will favor short speaking prompts and recovery phrases so ${profile.motivation.toLowerCase()} feels more natural.`,
    "Listening and shadowing": `Your plan will lean on repeat-after-audio practice so you can catch rhythm, pronunciation, and useful phrases faster.`,
    "Structured exercises": `Your plan will emphasize guided exercises that help you build accuracy before using the language more freely.`,
    "Vocabulary in context": `Your plan will keep new words attached to real situations so they are easier to remember and use.`,
    "Reading and writing": `Your plan will include sentence-building and short written responses to reinforce what you are learning.`
  };

  return guidance[profile.strategy] || guidance["Conversation and speaking"];
}

function getPracticePrompt(profile) {
  const strategyLead = {
    "Conversation and speaking": "Start by saying your answer out loud before you worry about perfect wording.",
    "Listening and shadowing": "Listen once for meaning, then replay and echo key lines out loud.",
    "Structured exercises": "Work step by step, then turn one finished answer into your own sentence.",
    "Vocabulary in context": "Anchor each new word to a real situation you could imagine using.",
    "Reading and writing": "Write a short response first, then say it out loud once to connect form and meaning."
  };

  return `${strategyLead[profile.strategy]} Today's ${todaysPractice.type.toLowerCase()} practice supports your goal to ${profile.goal.toLowerCase()} in ${profile.language}. ${todaysPractice.prompt}`;
}

function getCheckinQuestion(profile) {
  const goal = profile.goal.toLowerCase();

  if (goal.includes("conversation") || goal.includes("confident")) {
    return `After practicing, answer in ${profile.language}: What would you say first if someone started a short conversation with you?`;
  }

  if (goal.includes("vocabulary")) {
    return `After practicing, answer in ${profile.language}: Which new word or phrase from today can you use in a sentence?`;
  }

  if (goal.includes("listening")) {
    return `After practicing, answer in ${profile.language}: What was one phrase you understood clearly today?`;
  }

  if (goal.includes("habit")) {
    return `After practicing, answer in ${profile.language}: What part of today's ${profile.sessionLength}-minute session would be easiest to repeat tomorrow?`;
  }

  return `After practicing, answer in ${profile.language}: What did you do today and where would you use it?`;
}

function getCheckinFeedback(confidence) {
  const feedback = {
    stretching: "This is still a stretch, which means you found the edge of your current ability. Reuse one short sentence from today tomorrow.",
    steady: "You can already express the core idea. Add one extra detail or follow-up sentence next time.",
    strong: "This felt comfortable today. Increase the difficulty next time by answering faster or saying more."
  };

  return feedback[confidence] || "";
}

function getConfidenceLabel(value) {
  const labels = {
    stretching: "Stretching",
    steady: "Steady",
    strong: "Strong"
  };

  return labels[value] || "-";
}

function renderProfile(profile) {
  elements.heroChip.textContent = `${profile.language} • ${profile.level} • ${profile.sessionLength}-minute sessions`;
  elements.heroTitle.textContent = `Practice ${profile.language} with a plan that fits.`;
  elements.brandSubtitle.textContent = `${profile.level} ${profile.language} practice tailored to help you ${profile.goal.toLowerCase()}`;
  elements.profileHeading.textContent = `${profile.language} for ${profile.motivation}`;
  elements.profileSummary.textContent = `You are focusing on ${profile.goal.toLowerCase()} with a ${profile.strategy.toLowerCase()} approach.`;
  elements.profileLanguageTag.textContent = profile.language;
  elements.profileLevelTag.textContent = profile.level;
  elements.profileStrategyTag.textContent = profile.strategy;
  elements.strategyGuidance.textContent = getStrategyGuidance(profile);
  elements.practiceSectionLabel.textContent = `${profile.language} practice`;
}

function renderTodayCard(profile) {
  elements.practiceTitle.textContent = todaysPractice.title;
  elements.practiceType.textContent = todaysPractice.type;
  elements.practiceSummary.textContent = todaysPractice.summary;
  elements.practiceDuration.textContent = getSuggestedDuration(profile);
  elements.practiceSkill.textContent = todaysPractice.type;
  elements.practiceGoal.textContent = profile.goal;
  elements.practicePrompt.textContent = getPracticePrompt(profile);
  elements.dayPill.textContent = `${todaysPractice.day}'s practice`;
  elements.practiceTypeInput.value = todaysPractice.type;
  elements.durationInput.value = profile.sessionLength;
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

function loadHistory() {
  const existingLog = loadLog();

  if (!existingLog) {
    return [];
  }

  return Array.isArray(existingLog.history) ? existingLog.history : [existingLog];
}

function saveHistory(history) {
  const latest = history[history.length - 1];
  localStorage.setItem(
    storageKey,
    JSON.stringify({
      ...latest,
      history
    })
  );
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

function renderMetrics(history) {
  const totalMinutes = history.reduce((sum, entry) => sum + Number(entry.duration || 0), 0);
  const latest = history[history.length - 1];

  elements.sessionCount.textContent = String(history.length);
  elements.minutesCount.textContent = String(totalMinutes);
  elements.confidenceLevel.textContent = latest?.checkinConfidence
    ? getConfidenceLabel(latest.checkinConfidence)
    : "-";
}

function renderCheckin(log, profile) {
  elements.checkinPrompt.textContent = getCheckinQuestion(profile);

  if (log?.checkinResponse && log?.checkinConfidence) {
    elements.checkinStatus.textContent = getConfidenceLabel(log.checkinConfidence);
    elements.checkinFeedback.textContent = getCheckinFeedback(log.checkinConfidence);
    elements.checkinAnswer.textContent = `Latest answer: ${log.checkinResponse}`;
    elements.checkinOutput.classList.remove("hidden");
    return;
  }

  elements.checkinStatus.textContent = "No check-in yet";
  elements.checkinOutput.classList.add("hidden");
}

function validateLogForm(data) {
  const missingField = Object.values(data).some((value) => !value.trim());

  if (missingField) {
    elements.logHelper.textContent = "Please choose a practice type, time spent, and short notes about what you practiced.";
    elements.logHelper.style.color = "var(--orange)";
    return false;
  }

  elements.logHelper.textContent = "Choose the practice type, time spent, and one useful note about how it went.";
  elements.logHelper.style.color = "";
  return true;
}

function validateCheckin(data) {
  const missingField = Object.values(data).some((value) => !value.trim());

  if (missingField) {
    elements.checkinHelper.textContent = "Add how it felt and a short response so the check-in can show progress.";
    elements.checkinHelper.style.color = "var(--orange)";
    return false;
  }

  elements.checkinHelper.textContent = "Keep it short. The goal is to notice growth, not be perfect.";
  elements.checkinHelper.style.color = "";
  return true;
}

function fillOnboardingForm(profile) {
  elements.onboardingLanguageInput.value = profile.language;
  elements.onboardingLevelInput.value = profile.level;
  elements.onboardingGoalInput.value = profile.goal;
  elements.onboardingSessionLengthInput.value = profile.sessionLength;
  elements.onboardingMotivationInput.value = profile.motivation;
  elements.onboardingStrategyInput.value = profile.strategy;
}

function updateOnboardingStep() {
  const helperCopy = [
    "We will use this to personalize the language and difficulty level.",
    "This sets the main direction for your daily practice.",
    "This helps us shape recommendations in a way that matches how you learn best."
  ];

  elements.onboardingSteps.forEach((step, index) => {
    step.classList.toggle("hidden", index !== currentOnboardingStep);
  });

  elements.onboardingDots.forEach((dot, index) => {
    dot.classList.toggle("active", index === currentOnboardingStep);
    dot.classList.toggle("complete", index < currentOnboardingStep);
  });

  elements.onboardingStepLabel.textContent = `Step ${currentOnboardingStep + 1} of ${elements.onboardingSteps.length}`;
  elements.onboardingBackButton.classList.toggle("hidden", currentOnboardingStep === 0);
  elements.onboardingNextButton.classList.toggle("hidden", currentOnboardingStep === elements.onboardingSteps.length - 1);
  elements.onboardingSubmitButton.classList.toggle("hidden", currentOnboardingStep !== elements.onboardingSteps.length - 1);
  elements.onboardingCloseButton.classList.toggle("hidden", onboardingRequired);
  elements.onboardingHelper.textContent = helperCopy[currentOnboardingStep];
  elements.onboardingHelper.style.color = "";
}

function validateOnboardingStep() {
  const activeStep = elements.onboardingSteps[currentOnboardingStep];
  const fields = Array.from(activeStep.querySelectorAll("input, select, textarea"));
  const hasMissingField = fields.some((field) => !String(field.value || "").trim());

  if (hasMissingField) {
    elements.onboardingHelper.textContent = "Please fill in each field before moving to the next step.";
    elements.onboardingHelper.style.color = "var(--orange)";
    return false;
  }

  elements.onboardingHelper.style.color = "";
  return true;
}

function collectOnboardingProfile() {
  const formData = new FormData(elements.onboardingForm);

  return {
    language: String(formData.get("language") || "").trim(),
    level: String(formData.get("level") || "").trim(),
    goal: String(formData.get("goal") || "").trim(),
    sessionLength: String(formData.get("sessionLength") || "").trim(),
    motivation: String(formData.get("motivation") || "").trim(),
    strategy: String(formData.get("strategy") || "").trim(),
    onboardingComplete: true
  };
}

function openOnboarding(options = {}) {
  const { required = false } = options;
  onboardingRequired = required;
  currentOnboardingStep = 0;
  fillOnboardingForm(loadProfile());
  updateOnboardingStep();
  elements.onboardingOverlay.classList.remove("hidden");
  document.body.classList.add("modal-open");
}

function closeOnboarding() {
  if (onboardingRequired) {
    return;
  }

  elements.onboardingOverlay.classList.add("hidden");
  document.body.classList.remove("modal-open");
}

function completeOnboarding(profile) {
  saveProfile(profile);
  renderProfile(profile);
  renderTodayCard(profile);
  renderCheckin(loadLog(), profile);
  elements.onboardingOverlay.classList.add("hidden");
  document.body.classList.remove("modal-open");
  onboardingRequired = false;
  showToast("Practice setup saved.");
}

elements.editOnboardingButton.addEventListener("click", () => {
  openOnboarding({ required: false });
});

elements.onboardingBackButton.addEventListener("click", () => {
  currentOnboardingStep = Math.max(0, currentOnboardingStep - 1);
  updateOnboardingStep();
});

elements.onboardingNextButton.addEventListener("click", () => {
  if (!validateOnboardingStep()) {
    return;
  }

  currentOnboardingStep = Math.min(elements.onboardingSteps.length - 1, currentOnboardingStep + 1);
  updateOnboardingStep();
});

elements.onboardingCloseButton.addEventListener("click", () => {
  closeOnboarding();
});

elements.onboardingForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!validateOnboardingStep()) {
    return;
  }

  if (currentOnboardingStep !== elements.onboardingSteps.length - 1) {
    currentOnboardingStep += 1;
    updateOnboardingStep();
    return;
  }

  completeOnboarding(collectOnboardingProfile());
});

elements.logForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(elements.logForm);
  const payload = {
    practiceType: String(formData.get("practiceType") || "").trim(),
    duration: String(formData.get("duration") || "").trim(),
    summary: String(formData.get("summary") || "").trim(),
    win: String(formData.get("win") || "").trim(),
    challenge: String(formData.get("challenge") || "").trim()
  };

  if (!validateLogForm(payload)) {
    return;
  }

  const savedAt = new Date();
  const history = loadHistory();
  const savedLog = {
    ...payload,
    savedAtIso: savedAt.toISOString(),
    savedAtLabel: formatSavedTime(savedAt)
  };

  history.push(savedLog);
  saveHistory(history);
  renderLog(savedLog);
  renderMetrics(history);
  renderCheckin(savedLog, loadProfile());
  elements.checkinForm.reset();
  showToast("Practice log saved.");
  elements.logForm.reset();
  renderTodayCard(loadProfile());
});

elements.checkinForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const existingLog = loadLog();
  if (!existingLog) {
    elements.checkinHelper.textContent = "Save a practice log before adding a check-in.";
    elements.checkinHelper.style.color = "var(--orange)";
    return;
  }

  const formData = new FormData(elements.checkinForm);
  const payload = {
    confidence: String(formData.get("confidence") || "").trim(),
    response: String(formData.get("response") || "").trim()
  };

  if (!validateCheckin(payload)) {
    return;
  }

  const history = loadHistory();
  const updatedLatest = {
    ...existingLog,
    checkinConfidence: payload.confidence,
    checkinResponse: payload.response
  };

  history[history.length - 1] = updatedLatest;
  saveHistory(history);
  renderCheckin(updatedLatest, loadProfile());
  renderMetrics(history);
  showToast("Check-in saved.");
});

const profile = loadProfile();
renderProfile(profile);
renderTodayCard(profile);

const existingLog = loadLog();
renderMetrics(loadHistory());
if (existingLog) {
  renderLog(existingLog);
}
renderCheckin(existingLog, profile);

if (!getSavedProfileExists()) {
  openOnboarding({ required: true });
}
