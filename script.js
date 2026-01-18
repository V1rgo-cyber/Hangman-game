// Enhanced Word Lists by Category
const wordLists = {
  animals: ["elephant", "giraffe", "penguin", "dolphin", "butterfly", "cheetah", "kangaroo", "flamingo", "rhinoceros", "hippopotamus"],
  food: ["pizza", "hamburger", "spaghetti", "chocolate", "strawberry", "watermelon", "broccoli", "salmon", "pineapple", "croissant"],
  tech: ["javascript", "python", "database", "algorithm", "framework", "debugging", "variable", "function", "interface", "protocol"],
  movies: ["avatar", "inception", "matrix", "titanic", "gladiator", "jurassic", "predator", "terminator", "interstellar", "oppenheimer"],
  countries: ["france", "japan", "brazil", "australia", "norway", "sweden", "germany", "canada", "mexico", "thailand"],
  sports: ["basketball", "football", "tennis", "cricket", "volleyball", "badminton", "swimming", "hockey", "boxing", "rugby"],
  all: ["hangman", "programming", "developer", "website", "computer", "internet", "keyboard", "monitor", "adventure", "challenge"]
};

// Hints database - comprehensive dictionary for all words
const hints = {
  elephant: "Largest land animal with long trunk",
  giraffe: "African animal with the longest neck",
  penguin: "Black and white flightless bird from Antarctica",
  dolphin: "Intelligent marine mammal that lives in water",
  butterfly: "Colorful insect with large delicate wings",
  cheetah: "Fastest land animal with spots",
  kangaroo: "Australian animal that hops on strong legs",
  flamingo: "Pink bird that stands on one leg",
  rhinoceros: "Large animal with a horn on its nose",
  hippopotamus: "Large African animal that lives in water",
  pizza: "Italian flatbread with cheese and toppings",
  hamburger: "Bread with ground beef patty",
  spaghetti: "Long thin pasta noodles",
  chocolate: "Sweet brown treat made from cocoa",
  strawberry: "Small red juicy berries",
  watermelon: "Large fruit with green outside and red inside",
  broccoli: "Green vegetable that looks like tiny trees",
  salmon: "Orange fish often served as food",
  pineapple: "Tropical spiky yellow fruit",
  croissant: "Crescent-shaped flaky French pastry",
  javascript: "Programming language used for web development",
  python: "Snake-themed programming language",
  database: "Organized system for storing data",
  algorithm: "Step-by-step procedure to solve a problem",
  framework: "Structure that helps build applications",
  debugging: "Process of finding and fixing code errors",
  variable: "Container that stores information in code",
  function: "Reusable block of code that performs a task",
  interface: "Display screen users interact with",
  protocol: "Set of rules for communication",
  avatar: "2009 movie with blue aliens on Pandora",
  inception: "Movie about dreams within dreams",
  matrix: "Sci-fi film with Keanu Reeves and red pills",
  titanic: "Ship that sank in icy waters",
  gladiator: "Ancient Roman warrior movie",
  jurassic: "Movie franchise with prehistoric dinosaurs",
  predator: "Alien hunter movie from the 80s",
  terminator: "Cyborg from the future movie series",
  interstellar: "Space exploration movie by Nolan",
  oppenheimer: "Father of the atomic bomb movie",
  france: "Country with the Eiffel Tower",
  japan: "Country known for sushi and anime",
  brazil: "Country with Amazon rainforest and Rio",
  australia: "Country with kangaroos and Outback",
  norway: "Scandinavian country known for fjords",
  sweden: "Nordic country with IKEA",
  germany: "European country known for beer",
  canada: "North American country with maple leaves",
  mexico: "Country south of USA with tacos",
  thailand: "Southeast Asian country with temples",
  basketball: "Sport played with a bouncing ball and hoops",
  football: "Sport with teams trying to reach the goal",
  tennis: "Sport played with rackets on a court",
  cricket: "Sport popular in India with bats and balls",
  volleyball: "Sport where teams hit a ball over a net",
  badminton: "Sport with shuttlecocks and rackets",
  swimming: "Sport in water using arms and legs",
  hockey: "Ice sport with sticks and pucks",
  boxing: "Combat sport with padded gloves",
  rugby: "Sport similar to American football",
  hangman: "Word guessing game you are playing",
  programming: "Writing instructions for computers",
  developer: "Person who writes code and builds software",
  website: "Pages you visit on the internet",
  computer: "Electronic device for processing information",
  internet: "Global network connecting computers",
  keyboard: "Input device with letter and number keys",
  monitor: "Screen that displays computer output",
  adventure: "Journey with exciting challenges",
  challenge: "Difficult task or competition"
};

// Game state
let gameState = {
  chosenWord: "",
  guessedLetters: [],
  wrongGuesses: [],
  lives: 3,
  score: 0,
  difficulty: "medium",
  category: "all",
  gameOver: false,
  won: false,
  timerInterval: null,
  timeRemaining: 60,
  hintUsed: false
};

// Settings
let settings = {
  soundEnabled: localStorage.getItem('soundEnabled') !== 'false',
  musicEnabled: localStorage.getItem('musicEnabled') !== 'false',
  soundVolume: parseInt(localStorage.getItem('soundVolume')) || 70,
  musicVolume: parseInt(localStorage.getItem('musicVolume')) || 50,
  theme: localStorage.getItem('theme') || 'light',
  highContrast: localStorage.getItem('highContrast') === 'true',
  colorblindMode: localStorage.getItem('colorblindMode') === 'true',
  defaultDifficulty: localStorage.getItem('defaultDifficulty') || 'medium'
};

// Stats
let stats = {
  totalScore: parseInt(localStorage.getItem('totalScore')) || 0,
  gamesWon: parseInt(localStorage.getItem('gamesWon')) || 0,
  gamesLost: parseInt(localStorage.getItem('gamesLost')) || 0
};

// DOM elements
const setupPanel = document.getElementById("setup");
const gamePanel = document.getElementById("game");
const startBtn = document.getElementById("start-btn");
const backBtn = document.getElementById("back-btn");
const continueBtn = document.getElementById("continue-btn");
const playAgainBtn = document.getElementById("play-again-btn");
const wordDisplay = document.getElementById("word-display");
const alphabetContainer = document.getElementById("alphabet");
const message = document.getElementById("message");
const categoryInfo = document.getElementById("category-info");
const wrongLettersSpan = document.getElementById("wrong-letters");
const wrongCountSpan = document.getElementById("wrong-count");
const livesHearts = document.getElementById("lives-hearts");
const hintBtn = document.getElementById("hint-btn");
const hintDisplay = document.getElementById("hint-display");
const timerDisplay = document.getElementById("timer-display");
const timerSpan = document.getElementById("timer");

// Modal elements
const settingsModal = document.getElementById("settings-modal");
const settingsBtn = document.getElementById("settings-btn");
const themeBtn = document.getElementById("theme-btn");
const closeSettingsBtn = document.getElementById("close-settings");
const confirmSettingsBtn = document.getElementById("confirm-settings");
const modalOverlay = document.querySelector(".modal-overlay");

// Settings inputs
const themeSelect = document.getElementById("theme-select");
const soundEffectsCheckbox = document.getElementById("sound-effects");
const musicEnabledCheckbox = document.getElementById("music-enabled");
const soundVolumeSlider = document.getElementById("sound-volume");
const musicVolumeSlider = document.getElementById("music-volume");
const difficultySettingSelect = document.getElementById("difficulty-setting");
const highContrastCheckbox = document.getElementById("high-contrast");
const colorblindCheckbox = document.getElementById("colorblind-mode");
const resetStatsBtn = document.getElementById("reset-stats");

// Hangman body parts
const bodyParts = ["head", "body", "leftArm", "rightArm", "leftLeg", "rightLeg"];

// Event listeners
startBtn.addEventListener("click", startGame);
backBtn.addEventListener("click", goToMenu);
continueBtn.addEventListener("click", startGame);
playAgainBtn.addEventListener("click", startGame);
hintBtn.addEventListener("click", getHint);

// Settings modal
settingsBtn.addEventListener("click", openSettings);
themeBtn.addEventListener("click", openSettings);
closeSettingsBtn.addEventListener("click", closeSettings);
modalOverlay.addEventListener("click", closeSettings);
confirmSettingsBtn.addEventListener("click", saveSettings);

// Tab switching
document.querySelectorAll(".tab-btn").forEach(btn => {
  btn.addEventListener("click", (e) => {
    document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
    document.querySelectorAll(".tab-content").forEach(c => c.classList.remove("active"));
    e.target.classList.add("active");
    document.getElementById(e.target.dataset.tab).classList.add("active");
  });
});

// Volume sliders
soundVolumeSlider.addEventListener("input", (e) => {
  e.target.nextElementSibling.textContent = e.target.value + "%";
});
musicVolumeSlider.addEventListener("input", (e) => {
  e.target.nextElementSibling.textContent = e.target.value + "%";
});

// Reset stats
resetStatsBtn.addEventListener("click", () => {
  if (confirm("Are you sure you want to reset all stats?")) {
    stats = { totalScore: 0, gamesWon: 0, gamesLost: 0 };
    localStorage.removeItem('totalScore');
    localStorage.removeItem('gamesWon');
    localStorage.removeItem('gamesLost');
    updateStatsDisplay();
    playSound('correct');
  }
});

// Keyboard support
document.addEventListener("keydown", (e) => {
  if (!gameState.gameOver && gamePanel.style.display !== "none") {
    const letter = e.key.toUpperCase();
    if (/^[A-Z]$/.test(letter)) {
      const btn = Array.from(document.querySelectorAll(".letter-btn")).find(b => b.textContent === letter);
      if (btn && !btn.disabled) {
        btn.click();
      }
    }
  }
});

function startGame() {
  const difficulty = document.getElementById("difficulty") ? document.getElementById("difficulty").value : settings.defaultDifficulty;
  const category = document.getElementById("category") ? document.getElementById("category").value : gameState.category;
  const timerMode = document.getElementById("timer-mode").checked;

  Object.assign(gameState, {
    difficulty,
    category,
    chosenWord: getRandomWord(category, difficulty),
    guessedLetters: [],
    wrongGuesses: [],
    lives: 3,
    score: 0,
    gameOver: false,
    won: false,
    hintUsed: false,
    timeRemaining: 60
  });

  message.textContent = "";
  message.className = "message";

  bodyParts.forEach(part => {
    document.getElementById(part).style.display = "none";
  });

  setupPanel.style.display = "none";
  gamePanel.style.display = "flex";
  continueBtn.style.display = "none";
  playAgainBtn.style.display = "none";
  hintBtn.disabled = false;
  hintBtn.style.display = "block";
  hintDisplay.style.display = "none";
  hintDisplay.textContent = "";

  const categoryNames = {
    all: "All Words",
    animals: "🐾 Animals",
    food: "🍕 Food",
    tech: "💻 Technology",
    movies: "🎬 Movies",
    countries: "🌍 Countries",
    sports: "⚽ Sports"
  };
  categoryInfo.textContent = categoryNames[category];

  createAlphabetButtons();
  updateWordDisplay();
  updateLivesDisplay();
  playSound('start');

  if (timerMode) {
    timerDisplay.style.display = "block";
    startTimer();
  } else {
    timerDisplay.style.display = "none";
    if (gameState.timerInterval) clearInterval(gameState.timerInterval);
  }
}

function getRandomWord(category, difficulty) {
  const wordList = wordLists[category] || wordLists.all;
  const difficultyRanges = {
    easy: [4, 6],
    medium: [6, 8],
    hard: [8, Infinity]
  };
  const [minLen, maxLen] = difficultyRanges[difficulty];
  const validWords = wordList.filter(w => w.length >= minLen && w.length <= maxLen);
  return (validWords.length > 0 ? validWords : wordList)[Math.floor(Math.random() * (validWords.length || wordList.length))].toUpperCase();
}

function createAlphabetButtons() {
  alphabetContainer.innerHTML = "";
  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

  alphabet.forEach(letter => {
    const btn = document.createElement("button");
    btn.textContent = letter;
    btn.className = "letter-btn";
    btn.addEventListener("click", () => guessLetter(letter, btn));
    alphabetContainer.appendChild(btn);
  });
}

function guessLetter(letter, btn) {
  if (gameState.gameOver || gameState.guessedLetters.includes(letter)) return;

  gameState.guessedLetters.push(letter);
  btn.disabled = true;

  if (gameState.chosenWord.includes(letter)) {
    playSound('correct');
    updateWordDisplay();
    gameState.score += 10;
    checkWin();
  } else {
    playSound('wrong');
    gameState.wrongGuesses.push(letter);
    gameState.lives--;
    updateHangman();
    updateWrongLetters();
    updateLivesDisplay();
    checkLose();
  }
}

function updateWordDisplay() {
  const display = gameState.chosenWord
    .split("")
    .map(letter => (gameState.guessedLetters.includes(letter) ? letter : "_"))
    .join(" ");
  wordDisplay.textContent = display;
}

function updateHangman() {
  const wrongCount = gameState.wrongGuesses.length;
  for (let i = 0; i < bodyParts.length; i++) {
    document.getElementById(bodyParts[i]).style.display = i < wrongCount ? "block" : "none";
  }
  wrongCountSpan.textContent = wrongCount;
}

function updateWrongLetters() {
  wrongLettersSpan.textContent = gameState.wrongGuesses.length > 0 ? gameState.wrongGuesses.join(", ") : "None";
}

function updateLivesDisplay() {
  const hearts = "❤️".repeat(gameState.lives);
  livesHearts.textContent = hearts || "💔";
}

function checkWin() {
  const allLettersGuessed = gameState.chosenWord
    .split("")
    .every(letter => gameState.guessedLetters.includes(letter));

  if (allLettersGuessed) {
    gameState.won = true;
    gameState.gameOver = true;
    message.textContent = "🎉 You Won! " + gameState.score + " points!";
    message.className = "message win";
    continueBtn.style.display = "block";
    playSound('win');
    stats.gamesWon++;
    stats.totalScore += gameState.score;
    localStorage.setItem('gamesWon', stats.gamesWon);
    localStorage.setItem('totalScore', stats.totalScore);
    updateStatsDisplay();
    disableAllButtons();
  }
}

function checkLose() {
  if (gameState.lives <= 0) {
    gameState.gameOver = true;
    message.textContent = `😢 Game Over! The word was: ${gameState.chosenWord}`;
    message.className = "message lose";
    continueBtn.style.display = "block";
    playSound('lose');
    stats.gamesLost++;
    localStorage.setItem('gamesLost', stats.gamesLost);
    updateStatsDisplay();
    disableAllButtons();
  }
}

function disableAllButtons() {
  document.querySelectorAll(".letter-btn").forEach(btn => (btn.disabled = true));
  hintBtn.disabled = true;
}

function getHint() {
  if (gameState.hintUsed || gameState.gameOver) return;
  gameState.hintUsed = true;
  hintBtn.disabled = true;
  
  const word = gameState.chosenWord.toLowerCase();
  const hint = hints[word] || "Good luck!";
  hintDisplay.textContent = "💡 Hint: " + hint;
  hintDisplay.style.display = "block";
  playSound('hint');
}

function startTimer() {
  if (gameState.timerInterval) clearInterval(gameState.timerInterval);
  
  gameState.timerInterval = setInterval(() => {
    gameState.timeRemaining--;
    timerSpan.textContent = gameState.timeRemaining;
    
    if (gameState.timeRemaining <= 0) {
      clearInterval(gameState.timerInterval);
      gameState.gameOver = true;
      message.textContent = "⏰ Time's up! Game Over!";
      message.className = "message lose";
      continueBtn.style.display = "block";
      playSound('lose');
      stats.gamesLost++;
      localStorage.setItem('gamesLost', stats.gamesLost);
      updateStatsDisplay();
      disableAllButtons();
    }
  }, 1000);
}

function goToMenu() {
  if (gameState.timerInterval) clearInterval(gameState.timerInterval);
  setupPanel.style.display = "grid";
  gamePanel.style.display = "none";
  message.textContent = "";
  message.className = "message";
}

function updateStatsDisplay() {
  document.getElementById("total-score").textContent = stats.totalScore;
  document.getElementById("games-won").textContent = stats.gamesWon;
  document.getElementById("games-lost").textContent = stats.gamesLost;
}

function openSettings() {
  settingsModal.style.display = "flex";
  // Load current settings
  themeSelect.value = settings.theme;
  difficultySettingSelect.value = settings.defaultDifficulty;
  soundEffectsCheckbox.checked = settings.soundEnabled;
  musicEnabledCheckbox.checked = settings.musicEnabled;
  soundVolumeSlider.value = settings.soundVolume;
  musicVolumeSlider.value = settings.musicVolume;
  soundVolumeSlider.nextElementSibling.textContent = settings.soundVolume + "%";
  musicVolumeSlider.nextElementSibling.textContent = settings.musicVolume + "%";
  highContrastCheckbox.checked = settings.highContrast;
  colorblindCheckbox.checked = settings.colorblindMode;
}

function closeSettings() {
  settingsModal.style.display = "none";
}

function saveSettings() {
  settings.theme = themeSelect.value;
  settings.soundEnabled = soundEffectsCheckbox.checked;
  settings.musicEnabled = musicEnabledCheckbox.checked;
  settings.soundVolume = parseInt(soundVolumeSlider.value);
  settings.musicVolume = parseInt(musicVolumeSlider.value);
  settings.defaultDifficulty = difficultySettingSelect.value;
  settings.highContrast = highContrastCheckbox.checked;
  settings.colorblindMode = colorblindCheckbox.checked;

  // Save to localStorage
  localStorage.setItem('theme', settings.theme);
  localStorage.setItem('soundEnabled', settings.soundEnabled);
  localStorage.setItem('musicEnabled', settings.musicEnabled);
  localStorage.setItem('soundVolume', settings.soundVolume);
  localStorage.setItem('musicVolume', settings.musicVolume);
  localStorage.setItem('defaultDifficulty', settings.defaultDifficulty);
  localStorage.setItem('highContrast', settings.highContrast);
  localStorage.setItem('colorblindMode', settings.colorblindMode);

  applyTheme();
  closeSettings();
  playSound('correct');
}

function applyTheme() {
  // Clear all theme classes
  document.body.classList.remove('dark-theme', 'cute-theme', 'spooky-theme', 'high-contrast', 'colorblind-mode');
  
  // Apply theme based on selection
  if (settings.theme === 'dark') document.body.classList.add('dark-theme');
  else if (settings.theme === 'cute') document.body.classList.add('cute-theme');
  else if (settings.theme === 'spooky') document.body.classList.add('spooky-theme');
  // light theme is default (no class needed)
  
  // Apply accessibility modes
  if (settings.highContrast) document.body.classList.add('high-contrast');
  if (settings.colorblindMode) document.body.classList.add('colorblind-mode');
}

function playSound(type) {
  if (!settings.soundEnabled) return;
  
  const audioContext = new (window.AudioContext || window.webkitAudioContext)();
  const oscillator = audioContext.createOscillator();
  const gainNode = audioContext.createGain();
  
  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);
  gainNode.gain.setValueAtTime(settings.soundVolume / 100 * 0.3, audioContext.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
  
  const sounds = {
    correct: { frequency: 800, duration: 0.1 },
    wrong: { frequency: 300, duration: 0.15 },
    win: { frequency: 1000, duration: 0.3 },
    lose: { frequency: 200, duration: 0.3 },
    start: { frequency: 600, duration: 0.2 },
    hint: { frequency: 700, duration: 0.15 }
  };
  
  const sound = sounds[type] || sounds.correct;
  oscillator.frequency.setValueAtTime(sound.frequency, audioContext.currentTime);
  oscillator.start(audioContext.currentTime);
  oscillator.stop(audioContext.currentTime + sound.duration);
}

// Initialize on load
window.addEventListener("load", () => {
  applyTheme();
  updateStatsDisplay();
});
