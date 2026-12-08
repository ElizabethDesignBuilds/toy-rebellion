const LEVELS = {
  easy: { label: "Easy", seconds: 60 },
  medium: { label: "Medium", seconds: 35 },
  hard: { label: "Hard", seconds: 15 }
};

const stages = [
  {
    id: "elmo",
    year: "1996",
    title: "Tickle Me Elmo",
    emoji: "😂",
    clues: [
      "This red furry monster made parents fight in stores.",
      "It laughs when you tickle it and says 'That tickles!'",
      "The must-have toy that caused riots at Christmas 1996."
    ],
    answer: "tickle me elmo",
    altAnswers: ["elmo", "tickle elmo"],
    blurb: "Tickle Me Elmo was THE toy of 1996. People waited in lines for hours and fights broke out in stores. Rudolph is still traumatized by the laughter."
  },
  {
    id: "tamagotchi",
    year: "1997",
    title: "Tamagotchi",
    emoji: "🥚",
    clues: [
      "A digital pet you keep in your pocket.",
      "You have to feed it, clean it, and not let it die.",
      "Kids everywhere were obsessed with not killing their egg-shaped friend."
    ],
    answer: "tamagotchi",
    altAnswers: ["tamagotchi", "digital pet"],
    blurb: "Tamagotchis took over in 1997. If you neglected yours, it died and you had to start over. Peak 90s responsibility training."
  },
  {
    id: "furby",
    year: "1998",
    title: "Furby",
    emoji: "🦉",
    clues: [
      "It talks in its own language and learns English.",
      "Owl-like creature that talks back and sometimes gets creepy.",
      "The talking toy that parents banned from bedrooms at night."
    ],
    answer: "furby",
    altAnswers: ["furbies"],
    blurb: "Furbies were the 1998 sensation. They talked, learned words, and freaked people out when they started speaking English. Rudolph suspects they're still plotting."
  },
  {
    id: "power",
    year: "1993",
    title: "Power Rangers",
    emoji: "⚡",
    clues: [
      "Teenagers with attitude who morph into colorful heroes.",
      "Mighty Morphin' and fighting putty patrols.",
      "The show that made every kid want a morpher and zord."
    ],
    answer: "power rangers",
    altAnswers: ["mighty morphin power rangers", "power ranger"],
    blurb: "Mighty Morphin Power Rangers exploded in the early 90s. Every kid wanted to be the Red Ranger. The other reindeer still have the action figures hidden."
  },
  {
    id: "beanie",
    year: "1996-99",
    title: "Beanie Babies",
    emoji: "🧸",
    clues: [
      "Small stuffed animals with heart-shaped tags.",
      "People collected them like crazy and treated them as investments.",
      "Ty Warner's empire that made adults act like kids (or worse)."
    ],
    answer: "beanie babies",
    altAnswers: ["beanie baby", "ty beanie babies"],
    blurb: "Beanie Babies were a late-90s phenomenon. People thought they'd retire and become valuable. Most are worth almost nothing now. Rudolph is still salty about the Princess bear."
  },
  {
    id: "pokemon",
    year: "1999",
    title: "Pokémon",
    emoji: "🎮",
    clues: [
      "Gotta catch 'em all!",
      "Pocket monsters, trading cards, and a yellow mouse that shocked the world.",
      "The franchise that took over playgrounds and lunch tables."
    ],
    answer: "pokemon",
    altAnswers: ["pokémon", "pokemons", "pokemon cards"],
    blurb: "Pokémon arrived in the West big-time in 1999. Cards, games, the anime — it was everywhere. Rudolph is still looking for his holographic Charizard."
  },
  {
    id: "pogs",
    year: "1994-95",
    title: "Pogs",
    emoji: "🥏",
    clues: [
      "Milk caps that kids slammed with a slammer.",
      "You stack them and try to flip them over.",
      "The playground craze that teachers banned from schools."
    ],
    answer: "pogs",
    altAnswers: ["pog", "milk caps"],
    blurb: "Pogs (and slammers) were the mid-90s playground obsession. Kids traded them, played for keeps, and got them confiscated constantly. Classic."
  },
  {
    id: "bopit",
    year: "1996",
    title: "Bop It",
    emoji: "🔊",
    clues: [
      "It shouts commands and you better obey fast.",
      "Twist it, pull it, and — of course — bop it.",
      "The electronic party game that yelled at you until you failed."
    ],
    answer: "bop it",
    altAnswers: ["bopit", "bop-it"],
    blurb: "Bop It arrived in 1996 and never shut up. One wrong move and Rudolph's ears are still ringing."
  },
  {
    id: "skipit",
    year: "1990s",
    title: "Skip-It",
    emoji: "🟣",
    clues: [
      "A plastic ring around your ankle and a counter on a swinging ball.",
      "You hop in circles until your neighbors complain.",
      "The exercise toy that left a bruise on every 90s shin."
    ],
    answer: "skip-it",
    altAnswers: ["skip it", "skipit"],
    blurb: "Skip-It turned driveways into orbit paths. The other reindeer used it as training for Christmas Eve."
  },
  {
    id: "polly",
    year: "1990s",
    title: "Polly Pocket",
    emoji: "💅",
    clues: [
      "Tiny dolls that lived inside a compact you could snap shut.",
      "Whole worlds smaller than a cookie.",
      "The pocket-sized playset that vanished into couch cushions forever."
    ],
    answer: "polly pocket",
    altAnswers: ["polly pockets", "pollypocket"],
    blurb: "Polly Pocket proved bigger was not better. Rudolph still finds tiny shoes in the sleigh."
  },
  {
    id: "soaker",
    year: "1990s",
    title: "Super Soaker",
    emoji: "💧",
    clues: [
      "A water blaster that turned summer into a turf war.",
      "Pump it up, then soak everyone in range.",
      "The backyard weapon that made garden hoses obsolete."
    ],
    answer: "super soaker",
    altAnswers: ["supersoaker", "super soakers"],
    blurb: "Super Soakers ruled the 90s lawn. Rudolph refuses to pull the sleigh after getting ambushed."
  },
  {
    id: "techdeck",
    year: "1998+",
    title: "Tech Deck",
    emoji: "🛹",
    clues: [
      "Finger-sized skateboards with real brand logos.",
      "You ollie on a pencil case between classes.",
      "The tiny skate craze that lived in every backpack pocket."
    ],
    answer: "tech deck",
    altAnswers: ["techdeck", "tech decks", "fingerboard", "finger board"],
    blurb: "Tech Decks brought skate culture to your fingertips. Rudolph still cannot land a kickflip."
  }
];

const STORAGE_KEY = "toy-rebellion-hunt-v2";

let collected = new Set();
let difficulty = null;
let activeStageId = null;
let cardEndsAt = null;
let cardTimedOut = false;
let timerId = null;

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const data = JSON.parse(raw);
    collected = new Set(data.collected || []);
    if (data.difficulty && LEVELS[data.difficulty]) {
      difficulty = data.difficulty;
    }
  } catch {
    // Ignore bad local storage and start fresh.
  }
}

function saveState() {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({
      collected: [...collected],
      difficulty
    })
  );
}

function cardSeconds() {
  return difficulty ? LEVELS[difficulty].seconds : 0;
}

function remainingCardSeconds() {
  if (!cardEndsAt) return cardSeconds();
  return Math.max(0, Math.ceil((cardEndsAt - Date.now()) / 1000));
}

function stopCardTimer() {
  if (timerId) {
    clearInterval(timerId);
    timerId = null;
  }
  cardEndsAt = null;
  cardTimedOut = false;
}

function updateLevelUI() {
  document.querySelectorAll(".level-btn").forEach((btn) => {
    btn.classList.toggle("selected", btn.dataset.level === difficulty);
  });

  const status = document.getElementById("level-status");
  if (!difficulty) {
    status.textContent = "Pick Easy, Medium, or Hard to begin.";
  } else {
    const level = LEVELS[difficulty];
    status.textContent = `${level.label} selected — ${level.seconds} seconds per card. Open any mystery toy!`;
  }
}

function setDifficulty(level) {
  if (!LEVELS[level]) return;
  difficulty = level;
  stopCardTimer();
  saveState();
  updateLevelUI();
  document.getElementById("modal").classList.add("hidden");
  activeStageId = null;
}

function resetProgress() {
  collected = new Set();
  stopCardTimer();
  saveState();
  renderStages();
  document.getElementById("modal").classList.add("hidden");
  activeStageId = null;
  updateLevelUI();
}

function updateCardTimerDisplay() {
  const timerEl = document.getElementById("card-timer");
  if (!timerEl) return;
  const remaining = remainingCardSeconds();
  timerEl.textContent = String(remaining);
  timerEl.classList.toggle("urgent", remaining <= 5 && !cardTimedOut);
}

function onCardTimeout(stage) {
  if (cardTimedOut || collected.has(stage.id)) return;
  cardTimedOut = true;
  if (timerId) {
    clearInterval(timerId);
    timerId = null;
  }
  cardEndsAt = null;

  const body = document.getElementById("modal-body");
  if (!body || activeStageId !== stage.id) return;

  body.innerHTML = `
    <h2>${stage.emoji} Mystery Toy (${stage.year})</h2>
    <div class="card-timer-panel timed-out">
      <div class="hud-label">TIME'S UP</div>
      <div id="card-timer">0</div>
    </div>
    <p><strong>Too slow!</strong> The reindeer snatched this clue away.</p>
    <p>Close this and open the card again for another ${cardSeconds()}-second shot.</p>
  `;
}

function startCardTimer(stage) {
  stopCardTimer();
  cardTimedOut = false;
  cardEndsAt = Date.now() + cardSeconds() * 1000;
  updateCardTimerDisplay();
  timerId = setInterval(() => {
    updateCardTimerDisplay();
    if (remainingCardSeconds() <= 0) {
      onCardTimeout(stage);
    }
  }, 200);
}

function init() {
  loadState();
  document.getElementById("total").textContent = String(stages.length);
  document.getElementById("reset-hunt").onclick = resetProgress;

  document.querySelectorAll(".level-btn").forEach((btn) => {
    btn.onclick = () => setDifficulty(btn.dataset.level);
  });

  updateLevelUI();
  renderStages();
  setupMusic();
  addFlyingElements();
}

function renderStages() {
  const container = document.getElementById("stages");
  container.innerHTML = "";
  stages.forEach((stage) => {
    const card = document.createElement("div");
    const solved = collected.has(stage.id);
    card.className = `stage-card${solved ? " solved" : ""}`;
    card.innerHTML = `
      <div class="stage-emoji">${stage.emoji}</div>
      <h3>${solved ? stage.title : "Mystery Toy"}</h3>
      <p>${stage.year}</p>
      <p>${solved ? "✅ COLLECTED" : "Click to investigate!"}</p>
    `;
    card.onclick = () => openStage(stage);
    container.appendChild(card);
  });
  document.getElementById("count").textContent = String(collected.size);
  document.getElementById("total").textContent = String(stages.length);
}

function openStage(stage, options = {}) {
  const { resumeTimer = false } = options;
  activeStageId = stage.id;
  const modal = document.getElementById("modal");
  const body = document.getElementById("modal-body");
  const isSolved = collected.has(stage.id);
  const heading = isSolved
    ? `${stage.emoji} ${stage.title} (${stage.year})`
    : `${stage.emoji} Mystery Toy (${stage.year})`;

  if (!difficulty) {
    stopCardTimer();
    body.innerHTML = `
      <h2>${heading}</h2>
      <p><strong>Pick a level first!</strong></p>
      <p>Choose <strong>Easy</strong> (60s), <strong>Medium</strong> (35s), or <strong>Hard</strong> (15s) on the home screen, then open a card to start its timer.</p>
    `;
    modal.classList.remove("hidden");
    return;
  }

  if (isSolved) {
    stopCardTimer();
    body.innerHTML = `
      <h2>${heading}</h2>
      <p><strong>ALREADY COLLECTED!</strong></p>
      <p>${stage.blurb}</p>
    `;
    modal.classList.remove("hidden");
    return;
  }

  body.innerHTML = `
    <h2>${heading}</h2>
    <div class="card-timer-panel">
      <div class="hud-label">${LEVELS[difficulty].label.toUpperCase()} TIMER</div>
      <div id="card-timer">${cardSeconds()}</div>
      <div class="timer-hint">seconds left for this clue</div>
    </div>
    <p><strong>Clues:</strong></p>
    <ul>${stage.clues.map((c) => `<li>${c}</li>`).join("")}</ul>
    <p>What was the toy?</p>
    <input type="text" id="guess" placeholder="Type the toy name..." autocomplete="off" />
    <button class="tacky-btn" id="submit-guess">SUBMIT GUESS</button>
    <p id="feedback"></p>
  `;

  const submit = document.getElementById("submit-guess");
  const guessInput = document.getElementById("guess");
  if (submit && guessInput) {
    submit.onclick = () => checkAnswer(stage.id);
    guessInput.addEventListener("keydown", (event) => {
      if (event.key === "Enter") checkAnswer(stage.id);
    });
    guessInput.focus();
  }

  modal.classList.remove("hidden");

  if (!resumeTimer) {
    startCardTimer(stage);
  } else {
    updateCardTimerDisplay();
  }
}

function closeModal() {
  document.getElementById("modal").classList.add("hidden");
  stopCardTimer();
  activeStageId = null;
}

function normalizeGuess(value) {
  return value.trim().toLowerCase().replace(/['’]/g, "");
}

function checkAnswer(id) {
  if (!difficulty || cardTimedOut) return;

  const stage = stages.find((s) => s.id === id);
  const guessEl = document.getElementById("guess");
  const feedback = document.getElementById("feedback");
  if (!stage || !guessEl || !feedback) return;

  if (remainingCardSeconds() <= 0) {
    onCardTimeout(stage);
    return;
  }

  const guess = normalizeGuess(guessEl.value);
  const accepted = [stage.answer, ...stage.altAnswers].map(normalizeGuess);
  const correct = accepted.some(
    (answer) => guess === answer || guess.includes(answer) || answer.includes(guess)
  );

  if (correct) {
    collected.add(id);
    stopCardTimer();
    feedback.innerHTML = `<strong class="ok">CORRECT! ${stage.blurb}</strong>`;
    saveState();
    renderStages();
    if (collected.size === stages.length) {
      setTimeout(() => {
        alert(
          `🎉 ALL ${stages.length} TOYS COLLECTED on ${LEVELS[difficulty].label}! Rudolph's Rebellion is complete! 🎉`
        );
      }, 400);
    }
    setTimeout(() => openStage(stage), 700);
  } else {
    feedback.innerHTML =
      '<strong class="bad">Nope! Try again. Rudolph is judging you.</strong>';
  }
}

function setupMusic() {
  const music = document.getElementById("bg-music");
  const toggle = document.getElementById("music-toggle");
  toggle.onclick = () => {
    if (music.paused) {
      music.play();
      toggle.textContent = "🔇 MUTE THE CHAOS";
    } else {
      music.pause();
      toggle.textContent = "🔊 UNMUTE THE CHAOS";
    }
  };
}

function addFlyingElements() {
  const emojis = ["🦌", "🎄", "😂", "🥚", "🦉", "⚡", "🧸", "🎮", "🥏", "🔊", "🟣", "💅", "💧", "🛹"];
  for (let i = 0; i < 15; i++) {
    const el = document.createElement("div");
    el.className = "flying";
    el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    el.style.top = Math.random() * 100 + "vh";
    el.style.animationDelay = Math.random() * 10 + "s";
    el.style.animationDuration = 8 + Math.random() * 10 + "s";
    document.body.appendChild(el);
  }
}

document.querySelector(".close").onclick = closeModal;

window.onclick = (e) => {
  if (e.target.id === "modal") closeModal();
};

init();
