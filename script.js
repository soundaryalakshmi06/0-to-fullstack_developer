
// ==========================================
// MINDMAP - STUDENT DISCOVERY PLATFORM
// ==========================================

// 1. FIVE STUDENT PERSONALITY PROFILES

const profiles = {
  achiever: {
    name: "The Achiever",
    description: "You are goal-oriented and enjoy completing tasks. You like making progress and working towards clear results.",
    growth: "Develop leadership skills, set bigger goals and challenge yourself with advanced projects.",
    insight: "You may prefer structured tasks, clear goals and measurable progress.",
    suggestion: "Remember to balance productivity with rest. Not every task needs to be perfect."
  },

  creative: {
    name: "The Creative Thinker",
    description: "You enjoy exploring new ideas, experimenting and finding different ways to solve problems.",
    growth: "Explore creative projects, innovation challenges and design thinking.",
    insight: "You may enjoy open-ended tasks, brainstorming and experimenting with new approaches.",
    suggestion: "Try turning your creative ideas into small, practical projects."
  },

  collaborator: {
    name: "The Collaborator",
    description: "You value teamwork, communication and learning with other people.",
    growth: "Improve communication, leadership and collaborative problem-solving skills.",
    insight: "You may feel motivated when sharing ideas and working towards a common goal.",
    suggestion: "Also practise making independent decisions and completing individual tasks."
  },

  analytical: {
    name: "The Analytical Explorer",
    description: "You enjoy understanding concepts, analysing information and solving problems logically.",
    growth: "Build analytical thinking, research and technical problem-solving skills.",
    insight: "You may prefer understanding how and why something works before taking action.",
    suggestion: "Practise applying your knowledge through real-world problems and projects."
  },

  independent: {
    name: "The Independent Learner",
    description: "You enjoy learning at your own pace and exploring topics independently.",
    growth: "Build consistency, self-learning habits and practical application skills.",
    insight: "You may prefer independent exploration and having control over your learning process.",
    suggestion: "Set small weekly goals and share your progress with others."
  }
};


// 2. SKILL DEVELOPMENT - 5 QUESTIONS

const skillQuestions = [
  {
    section: "Skill Development",
    description: "Discover your learning habits, interests and strengths.",
    label: "🎓 SKILL DEVELOPMENT",
    question: "When you start learning a new technology, what do you usually do first?",
    options: [
      { text: "Create a clear learning plan and follow it.", profile: "achiever", skill: "Planning" },
      { text: "Explore it by experimenting with ideas.", profile: "creative", skill: "Creativity" },
      { text: "Discuss it with friends or classmates.", profile: "collaborator", skill: "Communication" },
      { text: "Read documentation and understand the concepts.", profile: "analytical", skill: "Problem Solving" }
    ]
  },
  {
    section: "Skill Development",
    description: "Discover your learning habits, interests and strengths.",
    label: "🎓 SKILL DEVELOPMENT",
    question: "Which learning method do you enjoy the most?",
    options: [
      { text: "Building practical projects.", profile: "achiever", skill: "Practical Application" },
      { text: "Trying creative activities and experiments.", profile: "creative", skill: "Creativity" },
      { text: "Learning through group discussions.", profile: "collaborator", skill: "Communication" },
      { text: "Reading, researching and understanding concepts.", profile: "analytical", skill: "Research" }
    ]
  },
  {
    section: "Skill Development",
    description: "Discover your learning habits, interests and strengths.",
    label: "🎓 SKILL DEVELOPMENT",
    question: "What do you do when you cannot understand a difficult topic?",
    options: [
      { text: "Keep practising until I understand it.", profile: "achiever", skill: "Consistency" },
      { text: "Try a different method or approach.", profile: "creative", skill: "Adaptability" },
      { text: "Ask a friend, teacher or mentor for help.", profile: "collaborator", skill: "Communication" },
      { text: "Break the topic into smaller parts and analyse it.", profile: "analytical", skill: "Problem Solving" }
    ]
  },
  {
    section: "Skill Development",
    description: "Discover your learning habits, interests and strengths.",
    label: "🎓 SKILL DEVELOPMENT",
    question: "Which skill would you most like to improve?",
    options: [
      { text: "Time management and leadership.", profile: "achiever", skill: "Leadership" },
      { text: "Creativity and innovative thinking.", profile: "creative", skill: "Creativity" },
      { text: "Teamwork and communication.", profile: "collaborator", skill: "Teamwork" },
      { text: "Logical thinking and technical problem-solving.", profile: "analytical", skill: "Problem Solving" }
    ]
  },
  {
    section: "Skill Development",
    description: "Discover your learning habits, interests and strengths.",
    label: "🎓 SKILL DEVELOPMENT",
    question: "How do you usually work towards learning a new skill?",
    options: [
      { text: "Set a target and track my progress.", profile: "achiever", skill: "Goal Setting" },
      { text: "Explore different resources and try things myself.", profile: "creative", skill: "Adaptability" },
      { text: "Learn with a group and exchange knowledge.", profile: "collaborator", skill: "Teamwork" },
      { text: "Follow my own research and learning schedule.", profile: "independent", skill: "Self Learning" }
    ]
  }
];


// 3. STRESS & WORKLOAD - 5 QUESTIONS
// Higher score means more reported difficulty managing pressure.
// This is a self-reflection score, not a medical assessment.

const stressQuestions = [
  {
    section: "Stress & Workload",
    description: "Reflect on how you experience academic pressure and manage your workload.",
    label: "💜 STRESS & WORKLOAD",
    question: "How do you feel when several assignments have the same deadline?",
    options: [
      { text: "I feel comfortable and organise my work.", stress: 0 },
      { text: "I feel a little pressure but can manage.", stress: 1 },
      { text: "I feel overwhelmed and find it difficult to focus.", stress: 2 },
      { text: "I feel very anxious and struggle to start.", stress: 3 }
    ]
  },
  {
    section: "Stress & Workload",
    description: "Reflect on how you experience academic pressure and manage your workload.",
    label: "💜 STRESS & WORKLOAD",
    question: "How often do you feel that your academic workload is too much?",
    options: [
      { text: "Rarely. I can manage my workload.", stress: 0 },
      { text: "Sometimes, especially during busy weeks.", stress: 1 },
      { text: "Often. I struggle to balance my tasks.", stress: 2 },
      { text: "Almost always. It feels difficult to manage.", stress: 3 }
    ]
  },
  {
    section: "Stress & Workload",
    description: "Reflect on how you experience academic pressure and manage your workload.",
    label: "💜 STRESS & WORKLOAD",
    question: "When you have an important exam or presentation, how do you usually feel?",
    options: [
      { text: "Prepared and confident.", stress: 0 },
      { text: "A little nervous, but I manage.", stress: 1 },
      { text: "Very tense and worried about the outcome.", stress: 2 },
      { text: "Overwhelmed and unable to concentrate properly.", stress: 3 }
    ]
  },
  {
    section: "Stress & Workload",
    description: "Reflect on how you experience academic pressure and manage your workload.",
    label: "💜 STRESS & WORKLOAD",
    question: "How often does academic pressure affect your sleep or relaxation?",
    options: [
      { text: "Rarely or never.", stress: 0 },
      { text: "Occasionally during busy periods.", stress: 1 },
      { text: "Frequently during the academic term.", stress: 2 },
      { text: "Very frequently.", stress: 3 }
    ]
  },
  {
    section: "Stress & Workload",
    description: "Reflect on how you experience academic pressure and manage your workload.",
    label: "💜 STRESS & WORKLOAD",
    question: "When you feel overwhelmed by your studies, what usually happens?",
    options: [
      { text: "I take a break, plan and continue.", stress: 0 },
      { text: "I need some time, but I get back on track.", stress: 1 },
      { text: "I find it difficult to focus or ask for help.", stress: 2 },
      { text: "I feel stuck and struggle to manage my tasks.", stress: 3 }
    ]
  }
];


// 4. PERSONALITY - 5 QUESTIONS

const personalityQuestions = [
  {
    section: "Personality Insight",
    description: "Explore your creativity, teamwork, decision-making and preferences.",
    label: "🧠 PERSONALITY INSIGHT",
    question: "When working on a project, what do you prefer?",
    options: [
      { text: "Taking responsibility and completing the task.", profile: "achiever" },
      { text: "Exploring new ideas and trying different approaches.", profile: "creative" },
      { text: "Working together with a team.", profile: "collaborator" },
      { text: "Working independently at my own pace.", profile: "independent" }
    ]
  },
  {
    section: "Personality Insight",
    description: "Explore your creativity, teamwork, decision-making and preferences.",
    label: "🧠 PERSONALITY INSIGHT",
    question: "How do you usually solve an unfamiliar problem?",
    options: [
      { text: "Set a goal and work step by step.", profile: "achiever" },
      { text: "Try unusual ideas and experiment.", profile: "creative" },
      { text: "Discuss possible solutions with others.", profile: "collaborator" },
      { text: "Analyse the facts and find a logical solution.", profile: "analytical" }
    ]
  },
  {
    section: "Personality Insight",
    description: "Explore your creativity, teamwork, decision-making and preferences.",
    label: "🧠 PERSONALITY INSIGHT",
    question: "Which environment helps you work best?",
    options: [
      { text: "A structured environment with clear targets.", profile: "achiever" },
      { text: "An open environment where I can explore ideas.", profile: "creative" },
      { text: "A friendly environment with teamwork.", profile: "collaborator" },
      { text: "A quiet environment where I can focus alone.", profile: "independent" }
    ]
  },
  {
    section: "Personality Insight",
    description: "Explore your creativity, teamwork, decision-making and preferences.",
    label: "🧠 PERSONALITY INSIGHT",
    question: "When making an important decision, what matters most to you?",
    options: [
      { text: "Choosing the option that helps me reach my goal.", profile: "achiever" },
      { text: "Considering new possibilities and ideas.", profile: "creative" },
      { text: "Listening to different people's opinions.", profile: "collaborator" },
      { text: "Comparing facts and analysing the options.", profile: "analytical" }
    ]
  },
  {
    section: "Personality Insight",
    description: "Explore your creativity, teamwork, decision-making and preferences.",
    label: "🧠 PERSONALITY INSIGHT",
    question: "What motivates you most when learning something new?",
    options: [
      { text: "Achieving a target and seeing progress.", profile: "achiever" },
      { text: "Discovering something new and interesting.", profile: "creative" },
      { text: "Sharing knowledge and learning with others.", profile: "collaborator" },
      { text: "Understanding a subject deeply on my own.", profile: "analytical" }
    ]
  }
];


// 5. COMBINE THE 3 SECTIONS

const allQuestions = [
  ...skillQuestions,
  ...stressQuestions,
  ...personalityQuestions
];


// 6. VARIABLES

let currentQuestion = 0;
let answers = new Array(allQuestions.length).fill(null);
let student = {};


// 7. SCREEN NAVIGATION

function showScreen(screenId) {
  document.querySelectorAll(".screen").forEach(screen => {
    screen.classList.add("hidden");
  });

  document.getElementById(screenId).classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}


// 8. STUDENT REGISTRATION

document.getElementById("studentForm").addEventListener("submit", function(event) {
  event.preventDefault();

  student = {
    name: document.getElementById("studentName").value.trim(),
    email: document.getElementById("studentEmail").value.trim(),
    age: document.getElementById("studentAge").value,
    department: document.getElementById("studentDepartment").value.trim(),
    year: document.getElementById("studentYear").value
  };

  currentQuestion = 0;
  answers = new Array(allQuestions.length).fill(null);

  showScreen("assessment");
  showQuestion();
});


// 9. DISPLAY QUESTION AND RADIO OPTIONS

function showQuestion() {
  const question = allQuestions[currentQuestion];

  document.getElementById("sectionName").textContent = question.section;
  document.getElementById("sectionDescription").textContent = question.description;
  document.getElementById("sectionLabel").textContent = question.label;
  document.getElementById("questionText").textContent = question.question;

  document.getElementById("questionCount").textContent =
    `Question ${currentQuestion + 1} of ${allQuestions.length}`;

  const percentage = Math.round(
    ((currentQuestion + 1) / allQuestions.length) * 100
  );

  document.getElementById("progressPercent").textContent = `${percentage}%`;
  document.getElementById("progressBar").style.width = `${percentage}%`;

  const optionsContainer = document.getElementById("optionsContainer");
  optionsContainer.innerHTML = "";

  question.options.forEach((option, index) => {
    const label = document.createElement("label");
    label.className = "answer-option";

    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = "answer";
    radio.value = index;
    radio.required = true;

    const optionText = document.createElement("span");
    optionText.textContent = option.text;

    if (answers[currentQuestion] === index) {
      radio.checked = true;
      label.classList.add("selected");
    }

    radio.addEventListener("change", function() {
      answers[currentQuestion] = index;

      document.querySelectorAll(".answer-option").forEach(item => {
        item.classList.remove("selected");
      });

      label.classList.add("selected");
      document.getElementById("selectionMessage").textContent = "";
    });

    label.appendChild(radio);
    label.appendChild(optionText);
    optionsContainer.appendChild(label);
  });

  document.getElementById("backBtn").disabled = currentQuestion === 0;

  document.getElementById("nextBtn").textContent =
    currentQuestion === allQuestions.length - 1
      ? "Finish Assessment ✓"
      : "Next →";

  document.getElementById("selectionMessage").textContent = "";
}


// 10. NEXT QUESTION

document.getElementById("answerForm").addEventListener("submit", function(event) {
  event.preventDefault();

  if (answers[currentQuestion] === null) {
    document.getElementById("selectionMessage").textContent =
      "Please select an answer before continuing.";
    return;
  }

  if (currentQuestion < allQuestions.length - 1) {
    currentQuestion++;
    showQuestion();
  } else {
    showAnalysis();
  }
});


// 11. PREVIOUS QUESTION

document.getElementById("backBtn").addEventListener("click", function() {
  if (currentQuestion > 0) {
    currentQuestion--;
    showQuestion();
  }
});


// 12. ANALYSIS SCREEN

function showAnalysis() {
  showScreen("analysis");

  setTimeout(() => {
    generateResults();
    showScreen("results");
  }, 2800);
}


// 13. GENERATE THE RESULTS

function generateResults() {

  // Profile score calculation
  const profileScores = {
    achiever: 0,
    creative: 0,
    collaborator: 0,
    analytical: 0,
    independent: 0
  };

  // Skill score calculation
  const skillScores = {};

  skillQuestions.forEach((question, questionIndex) => {
    const selectedIndex = answers[questionIndex];
    const selectedOption = question.options[selectedIndex];

    if (selectedOption.profile) {
      profileScores[selectedOption.profile]++;
    }

    if (selectedOption.skill) {
      skillScores[selectedOption.skill] =
        (skillScores[selectedOption.skill] || 0) + 1;
    }
  });

  // Personality profile scores
  personalityQuestions.forEach((question, index) => {
    const actualIndex = skillQuestions.length + stressQuestions.length + index;
    const selectedIndex = answers[actualIndex];
    const selectedOption = question.options[selectedIndex];

    if (selectedOption.profile) {
      profileScores[selectedOption.profile]++;
    }
  });

  // Find the highest profile score
  const winningProfile = Object.keys(profileScores).reduce((best, current) => {
    return profileScores[current] > profileScores[best] ? current : best;
  });

  const profile = profiles[winningProfile];

  // Stress score calculation
  let stressTotal = 0;

  stressQuestions.forEach((question, index) => {
    const selectedIndex = answers[skillQuestions.length + index];
    stressTotal += question.options[selectedIndex].stress;
  });

  // Stress category
  let stressTitle;
  let stressDescription;
  let stressColor;

  if (stressTotal <= 5) {
    stressTitle = "Lower reported stress";
    stressDescription =
      "Your responses suggest that you are currently managing your academic workload relatively comfortably. Continue maintaining healthy routines and taking breaks.";
    stressColor = "#36b37e";
  } else if (stressTotal <= 10) {
    stressTitle = "Moderate reported stress";
    stressDescription =
      "Your responses suggest that you sometimes experience academic pressure. Planning tasks, taking regular breaks and talking to someone you trust may help.";
    stressColor = "#e5a33d";
  } else {
    stressTitle = "Higher reported stress";
    stressDescription =
      "Your responses suggest that your workload may feel difficult to manage at the moment. Consider talking with someone you trust, a faculty mentor or student support service.";
    stressColor = "#e45c68";
  }

  // Display profile
  document.getElementById("resultName").textContent = student.name;
  document.getElementById("profileName").textContent = profile.name;
  document.getElementById("profileDescription").textContent = profile.description;
  document.getElementById("profileGrowth").textContent = profile.growth;

  // Display stress
  document.getElementById("stressLevel").textContent = stressTitle;
  document.getElementById("stressDescription").textContent = stressDescription;
  document.getElementById("stressScore").textContent =
    `Reflection score: ${stressTotal} / 15`;

  const stressBar = document.getElementById("stressBar");
  stressBar.style.width = `${(stressTotal / 15) * 100}%`;
  stressBar.style.background = stressColor;

  // Display skill strengths
  const sortedSkills = Object.entries(skillScores)
    .sort((a, b) => b[1] - a[1]);

  const skillStrengths = document.getElementById("skillStrengths");
  skillStrengths.innerHTML = "";

  if (sortedSkills.length > 0) {
    sortedSkills.slice(0, 4).forEach(([skill]) => {
      const chip = document.createElement("span");
      chip.className = "skill-chip";
      chip.textContent = skill;
      skillStrengths.appendChild(chip);
    });
  }

  // Suggest skill improvements based on the answers
  const suggestions = [
    "Practise time management by setting small daily goals.",
    "Build a mini-project to apply what you learn.",
    "Improve communication by explaining concepts to others.",
    "Practise logical problem-solving regularly.",
    "Maintain a consistent self-learning routine."
  ];

  document.getElementById("skillSuggestions").textContent =
    suggestions[Math.min(sortedSkills.length, suggestions.length - 1)];

  // Display personality insight
  document.getElementById("personalityInsight").textContent = profile.insight;
  document.getElementById("personalitySuggestion").textContent = profile.suggestion;
}


// 14. RETAKE ASSESSMENT

function restartQuiz() {
  currentQuestion = 0;
  answers = new Array(allQuestions.length).fill(null);
  student = {};

  document.getElementById("studentForm").reset();
  showScreen("welcome");
}
