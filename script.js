const CLUE_DRIP_MS = 10000;

const LEVELS = {
  easy: { label: "Easy", seconds: 60, lives: 5 },
  medium: { label: "Medium", seconds: 35, lives: 3 },
  hard: { label: "Hard", seconds: 15, lives: 2 }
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
    blurb: "Tickle Me Elmo was THE toy of 1996. People waited in lines for hours and fights broke out in stores. Rudolph is still traumatized by the laughter.",
    paOpen: "Cleanup in aisle giggle — mystery red fur incoming."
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
    blurb: "Tamagotchis took over in 1997. If you neglected yours, it died and you had to start over. Peak 90s responsibility training.",
    paOpen: "Attention shoppers: a tiny beep just echoed near Electronics."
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
    blurb: "Furbies were the 1998 sensation. They talked, learned words, and freaked people out when they started speaking English. Rudolph suspects they're still plotting.",
    paOpen: "Security to aisle weird — something just whispered back."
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
    blurb: "Mighty Morphin Power Rangers exploded in the early 90s. Every kid wanted to be the Red Ranger. The other reindeer still have the action figures hidden.",
    paOpen: "It's morphin' time in aisle action figures."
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
    blurb: "Beanie Babies were a late-90s phenomenon. People thought they'd retire and become valuable. Most are worth almost nothing now. Rudolph is still salty about the Princess bear.",
    paOpen: "Collectors stampede reported near the beanbag bin."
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
    blurb: "Pokémon arrived in the West big-time in 1999. Cards, games, the anime — it was everywhere. Rudolph is still looking for his holographic Charizard.",
    paOpen: "Gotta check aisle trading cards. Shoppers are evolving."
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
    blurb: "Pogs (and slammers) were the mid-90s playground obsession. Kids traded them, played for keeps, and got them confiscated constantly. Classic.",
    paOpen: "Slammer alert — milk caps on the loose near Checkout."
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
    blurb: "Bop It arrived in 1996 and never shut up. One wrong move and Rudolph's ears are still ringing.",
    paOpen: "Bop it. Twist it. Pull it. Preferably not the fire alarm."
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
    blurb: "Skip-It turned driveways into orbit paths. The other reindeer used it as training for Christmas Eve.",
    paOpen: "Ankle orbit detected in Outdoor Toys. Mind the shins."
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
    blurb: "Polly Pocket proved bigger was not better. Rudolph still finds tiny shoes in the sleigh.",
    paOpen: "Micro mansion missing. Check under the register."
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
    blurb: "Super Soakers ruled the 90s lawn. Rudolph refuses to pull the sleigh after getting ambushed.",
    paOpen: "Wet floor signs to Seasonal — someone pumped it up."
  },
  {
    id: "techdeck",
    year: "1998+",
    title: "Tech Deck",
    emoji: "🛹",
    boss: true,
    clues: [
      "Finger-sized skateboards with real brand logos.",
      "You ollie on a pencil case between classes.",
      "The tiny skate craze that lived in every backpack pocket."
    ],
    answer: "tech deck",
    altAnswers: ["techdeck", "tech decks", "fingerboard", "finger board"],
    blurb: "Tech Decks brought skate culture to your fingertips. Rudolph still cannot land a kickflip.",
    paOpen: "MIDNIGHT MADNESS in Aisle 12 — half the time, double the drip. Fingerboards incoming!"
  }
];

const STORAGE_KEY = "toy-rebellion-hunt-v5";

const PA_LINES = {
  boot: "Attention shoppers… Rudolph's Mad Toy Store Dash is now open.",
  level: (label) => `${label} mode unlocked. Carts to the starting line.`,
  wrong: [
    "Nope. That guess just got lost between Layaway and Returns.",
    "Wrong aisle, shopper. Rudolph is facehoofing.",
    "Scanner says: try again before security notices."
  ],
  timeout: [
    "Time's up! Closing music started in that aisle.",
    "Too slow — the reindeer restocked the shelf.",
    "Buzzer! Please proceed to Lost and Found for your dignity."
  ],
  correct: (title) => `Price check on victory — ${title} is coming with us!`,
  win: "Midnight Madness complete! All toys secured. Please exit through Gift Wrap.",
  lose: "Store's closing. The other reindeer kept the rest. Rematch tomorrow at open.",
  bossUnlock: "Attention shoppers: Aisle 12 is open for Midnight Madness. Half the clock. Double the drip. No refunds."
};

let collected = new Set();
let difficulty = null;
let lives = 0;
let huntStartedAt = null;
let huntFinishedAt = null;
let gameOver = false;
let activeStageId = null;
let cardEndsAt = null;
let cardTimedOut = false;
let timerId = null;
let visibleClues = 1;
let nextClueAt = null;
let paEnabled = true;
let bossUnlockAnnounced = false;

function maxLives() {
  return difficulty ? LEVELS[difficulty].lives : 0;
}

function regularStages() {
  return stages.filter((stage) => !stage.boss);
}

function bossStage() {
  return stages.find((stage) => stage.boss) || stages[stages.length - 1];
}

function regularClearedCount() {
  return regularStages().filter((stage) => collected.has(stage.id)).length;
}

function isBossUnlocked() {
  return regularClearedCount() >= regularStages().length;
}

function isBossStage(stage) {
  return Boolean(stage?.boss);
}

function clueDripMsFor(stage) {
  return isBossStage(stage) ? CLUE_DRIP_MS / 2 : CLUE_DRIP_MS;
}

function cardSecondsFor(stage) {
  const base = cardSeconds();
  return isBossStage(stage) ? Math.max(5, Math.round(base / 2)) : base;
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const data = JSON.parse(raw);
    collected = new Set(data.collected || []);
    if (data.difficulty && LEVELS[data.difficulty]) {
      difficulty = data.difficulty;
      lives = typeof data.lives === "number" ? data.lives : LEVELS[difficulty].lives;
    }
    huntStartedAt = data.huntStartedAt || null;
    huntFinishedAt = data.huntFinishedAt || null;
    gameOver = Boolean(data.gameOver);
    bossUnlockAnnounced = Boolean(data.bossUnlockAnnounced);
    if (typeof data.paEnabled === "boolean") paEnabled = data.paEnabled;
  } catch {
    // Ignore bad local storage and start fresh.
  }
}

function saveState() {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({
      collected: [...collected],
      difficulty,
      lives,
      huntStartedAt,
      huntFinishedAt,
      gameOver,
      bossUnlockAnnounced,
      paEnabled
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

function formatDuration(ms) {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
  const seconds = String(totalSeconds % 60).padStart(2, "0");
  return `${minutes}:${seconds}`;
}

function huntElapsedMs() {
  if (!huntStartedAt) return 0;
  const end = huntFinishedAt || Date.now();
  return Math.max(0, end - huntStartedAt);
}

function stopCardTimer() {
  if (timerId) {
    clearInterval(timerId);
    timerId = null;
  }
  cardEndsAt = null;
  cardTimedOut = false;
  visibleClues = 1;
  nextClueAt = null;
}

function ensureHuntStarted() {
  if (!huntStartedAt) {
    huntStartedAt = Date.now();
    huntFinishedAt = null;
    saveState();
  }
}

function pick(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function announce(message, { speak = true } = {}) {
  const textEl = document.getElementById("pa-text");
  const banner = document.getElementById("pa-banner");
  if (textEl) textEl.textContent = message;
  if (banner) {
    banner.classList.remove("pa-flash");
    void banner.offsetWidth;
    banner.classList.add("pa-flash");
  }

  if (!speak || !paEnabled || !window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(message);
  utterance.rate = 0.92;
  utterance.pitch = 0.85;
  utterance.volume = 0.9;
  const voices = window.speechSynthesis.getVoices();
  const preferred =
    voices.find((v) => /en[-_]US/i.test(v.lang) && /male|daniel|alex|fred|sam/i.test(v.name)) ||
    voices.find((v) => /en[-_]/i.test(v.lang));
  if (preferred) utterance.voice = preferred;
  window.speechSynthesis.speak(utterance);
}

function updatePaToggle() {
  const toggle = document.getElementById("pa-toggle");
  if (!toggle) return;
  toggle.textContent = paEnabled ? "📢 PA ON" : "🔇 PA OFF";
}

function updateLivesDisplay() {
  const el = document.getElementById("lives-display");
  if (!difficulty) {
    el.textContent = "—";
    return;
  }
  const hearts = "❤️".repeat(Math.max(0, lives)) + "🖤".repeat(Math.max(0, maxLives() - lives));
  el.textContent = hearts || "🖤";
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
    status.textContent = `${level.label} selected — ${level.lives} lives, clues drip every 10 seconds.`;
  }
  updateLivesDisplay();
}

function maybeAnnounceBossUnlock() {
  if (!isBossUnlocked() || bossUnlockAnnounced || collected.has(bossStage().id)) return;
  bossUnlockAnnounced = true;
  saveState();
  announce(PA_LINES.bossUnlock);
}

function renderAisleMap() {
  const track = document.getElementById("aisle-map-track");
  const status = document.getElementById("aisle-map-status");
  if (!track) return;

  track.innerHTML = "";
  regularStages().forEach((stage, index) => {
    const node = document.createElement("div");
    const cleared = collected.has(stage.id);
    node.className = `aisle-node${cleared ? " cleared" : ""}`;
    node.innerHTML = `
      <span class="aisle-emoji">${cleared ? stage.emoji : "🛒"}</span>
      Aisle ${index + 1}<br>${cleared ? "CLEARED" : "OPEN"}
    `;
    track.appendChild(node);
  });

  const boss = bossStage();
  const unlocked = isBossUnlocked();
  const bossCleared = collected.has(boss.id);
  const bossNode = document.createElement("div");
  bossNode.className = `aisle-node boss${bossCleared ? " cleared" : unlocked ? " ready" : " locked"}`;
  bossNode.innerHTML = `
    <span class="aisle-emoji">${bossCleared ? boss.emoji : unlocked ? "⚡" : "🔒"}</span>
    Aisle 12<br>${bossCleared ? "MADNESS BEATEN" : unlocked ? "MIDNIGHT MADNESS" : "LOCKED"}
  `;
  track.appendChild(bossNode);

  if (status) {
    if (bossCleared) {
      status.textContent = "Aisle 12 cleared. Midnight Madness conquered.";
    } else if (unlocked) {
      status.textContent = "Aisle 12 unlocked — Midnight Madness is live (half timer, double drip).";
    } else {
      status.textContent = `Clear ${regularStages().length - regularClearedCount()} more aisle${regularStages().length - regularClearedCount() === 1 ? "" : "s"} to unlock Midnight Madness.`;
    }
  }
}

function setDifficulty(level) {
  if (!LEVELS[level]) return;
  difficulty = level;
  lives = LEVELS[level].lives;
  gameOver = false;
  huntStartedAt = null;
  huntFinishedAt = null;
  collected = new Set();
  bossUnlockAnnounced = false;
  stopCardTimer();
  saveState();
  updateLevelUI();
  renderStages();
  renderAisleMap();
  closeModal();
  closeBrag();
  announce(PA_LINES.level(LEVELS[level].label));
}

function resetProgress() {
  collected = new Set();
  gameOver = false;
  huntStartedAt = null;
  huntFinishedAt = null;
  lives = maxLives();
  bossUnlockAnnounced = false;
  stopCardTimer();
  saveState();
  updateLevelUI();
  renderStages();
  renderAisleMap();
  closeModal();
  closeBrag();
  announce("Cart emptied. Fresh Mad Toy Store Dash whenever you're ready.");
}

function updateCardTimerDisplay() {
  const timerEl = document.getElementById("card-timer");
  if (!timerEl) return;
  const remaining = remainingCardSeconds();
  timerEl.textContent = String(remaining);
  timerEl.classList.toggle("urgent", remaining <= 5 && !cardTimedOut);
}

function renderClueList(stage) {
  const list = document.getElementById("clue-list");
  const drip = document.getElementById("clue-drip");
  if (!list) return;

  const shown = stage.clues.slice(0, visibleClues);
  list.innerHTML = shown.map((c) => `<li>${c}</li>`).join("");

  if (drip) {
    const locked = stage.clues.length - visibleClues;
    if (locked > 0 && !cardTimedOut) {
      const secs = nextClueAt
        ? Math.max(0, Math.ceil((nextClueAt - Date.now()) / 1000))
        : Math.ceil(CLUE_DRIP_MS / 1000);
      const dripMs = clueDripMsFor(stage);
      drip.textContent = `+${locked} more clue${locked === 1 ? "" : "s"} unlock in ${secs}s${isBossStage(stage) ? " (double speed)" : ""}`;
      drip.dataset.dripMs = String(dripMs);
    } else if (locked > 0) {
      drip.textContent = "";
    } else {
      drip.textContent = "All clues unlocked!";
    }
  }
}

function maybeUnlockClue(stage) {
  if (cardTimedOut || collected.has(stage.id)) return;
  if (visibleClues >= stage.clues.length) return;
  if (!nextClueAt || Date.now() < nextClueAt) {
    renderClueList(stage);
    return;
  }
  visibleClues += 1;
  nextClueAt =
    visibleClues < stage.clues.length ? Date.now() + clueDripMsFor(stage) : null;
  renderClueList(stage);
}

function loseLife(reason) {
  if (gameOver || !difficulty) return false;
  lives = Math.max(0, lives - 1);
  saveState();
  updateLivesDisplay();

  if (lives <= 0) {
    gameOver = true;
    huntFinishedAt = Date.now();
    saveState();
    stopCardTimer();
    closeModal();
    showBrag("lose", reason);
    return true;
  }
  return false;
}

function onCardTimeout(stage) {
  if (cardTimedOut || collected.has(stage.id) || gameOver) return;
  cardTimedOut = true;
  if (timerId) {
    clearInterval(timerId);
    timerId = null;
  }
  cardEndsAt = null;
  nextClueAt = null;

  announce(pick(PA_LINES.timeout));
  const outOfLives = loseLife("timeout");
  if (outOfLives) return;

  const body = document.getElementById("modal-body");
  if (!body || activeStageId !== stage.id) return;

  body.innerHTML = `
    <h2>${stage.emoji} Mystery Toy (${stage.year})</h2>
    <div class="card-timer-panel timed-out">
      <div class="hud-label">TIME'S UP</div>
      <div id="card-timer">0</div>
    </div>
    <p><strong>Too slow!</strong> Lost 1 life. ${lives} left.</p>
    <p>Close this and open the card again for another ${cardSecondsFor(stage)}-second shot.</p>
  `;
}

function startCardTimer(stage) {
  stopCardTimer();
  cardTimedOut = false;
  visibleClues = 1;
  const dripMs = clueDripMsFor(stage);
  nextClueAt = stage.clues.length > 1 ? Date.now() + dripMs : null;
  cardEndsAt = Date.now() + cardSecondsFor(stage) * 1000;
  updateCardTimerDisplay();
  renderClueList(stage);
  timerId = setInterval(() => {
    updateCardTimerDisplay();
    maybeUnlockClue(stage);
    if (remainingCardSeconds() <= 0) {
      onCardTimeout(stage);
    }
  }, 200);
}

function bragLine(result) {
  const level = LEVELS[difficulty]?.label || "Unknown";
  const time = formatDuration(huntElapsedMs());
  if (result === "win") {
    return `I survived ${level} on Rudolph's Toy Rebellion — ${stages.length}/${stages.length} toys in ${time} with ${lives} life${lives === 1 ? "" : "ves"} left! Mad Toy Store Dash complete!`;
  }
  return `The other reindeer got me on ${level} in Rudolph's Toy Rebellion — ${collected.size}/${stages.length} toys in ${time}. Rematch in aisle 12.`;
}

function showBrag(result, reason) {
  const brag = document.getElementById("brag-modal");
  const body = document.getElementById("brag-body");
  const level = LEVELS[difficulty];
  const line = bragLine(result);
  const title =
    result === "win"
      ? "🎉 REBELLION COMPLETE!"
      : "💀 GAME OVER";
  const subtitle =
    result === "win"
      ? "You cleared every aisle and survived Midnight Madness."
      : reason === "timeout"
        ? "Out of lives after a timeout. The mall elves are disappointed."
        : "Out of lives. Rudolph is judging you from the parking lot.";

  announce(result === "win" ? PA_LINES.win : PA_LINES.lose);

  body.innerHTML = `
    <h2>${title}</h2>
    <p>${subtitle}</p>
    <div class="brag-stats">
      <div><strong>Level</strong><span>${level.label}</span></div>
      <div><strong>Toys</strong><span>${collected.size} / ${stages.length}</span></div>
      <div><strong>Lives left</strong><span>${lives}</span></div>
      <div><strong>Time</strong><span>${formatDuration(huntElapsedMs())}</span></div>
    </div>
    <p class="brag-line" id="brag-line">${line}</p>
    <div class="brag-actions">
      <button type="button" class="tacky-btn" id="copy-brag">COPY BRAG</button>
      <button type="button" class="tacky-btn secondary" id="brag-retry">PLAY AGAIN</button>
    </div>
    <p id="copy-status" class="copy-status"></p>
  `;

  document.getElementById("copy-brag").onclick = async () => {
    const status = document.getElementById("copy-status");
    try {
      await navigator.clipboard.writeText(line);
      status.textContent = "Copied! Paste it anywhere and brag responsibly.";
    } catch {
      status.textContent = "Copy failed — select the brag line and copy manually.";
    }
  };

  document.getElementById("brag-retry").onclick = () => {
    resetProgress();
  };

  showOverlay(brag);
}

function closeBrag() {
  hideOverlay(document.getElementById("brag-modal"));
}

function init() {
  loadState();
  document.getElementById("total").textContent = String(stages.length);
  document.getElementById("reset-hunt").onclick = resetProgress;

  document.querySelectorAll(".level-btn").forEach((btn) => {
    btn.onclick = () => setDifficulty(btn.dataset.level);
  });

  document.querySelectorAll(".close").forEach((el) => {
    el.onclick = () => {
      if (el.dataset.close === "brag") closeBrag();
      else closeModal();
    };
  });

  const paToggle = document.getElementById("pa-toggle");
  paToggle.onclick = () => {
    paEnabled = !paEnabled;
    saveState();
    updatePaToggle();
    if (paEnabled) {
      announce("Mall PA back online. Thank you for shopping Rebellion Mart.");
    } else {
      announce("Mall PA muted. Text-only announcements from here.", { speak: false });
      window.speechSynthesis?.cancel();
    }
  };

  updatePaToggle();
  updateLevelUI();
  renderStages();
  renderAisleMap();
  setupMusic();
  addFlyingElements();
  announce(PA_LINES.boot, { speak: false });

  if (window.speechSynthesis) {
    window.speechSynthesis.getVoices();
    window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
  }

  if (gameOver) {
    showBrag(collected.size === stages.length ? "win" : "lose");
  }
}

function renderStages() {
  const container = document.getElementById("stages");
  container.innerHTML = "";
  stages.forEach((stage) => {
    const card = document.createElement("div");
    const solved = collected.has(stage.id);
    const bossLocked = isBossStage(stage) && !isBossUnlocked() && !solved;
    const locked = (gameOver && !solved) || bossLocked;
    card.className = `stage-card${solved ? " solved" : ""}${locked ? " locked" : ""}${isBossStage(stage) ? " boss-card" : ""}`;
    const title = solved
      ? stage.title
      : isBossStage(stage)
        ? "Midnight Madness"
        : "Mystery Toy";
    const status = solved
      ? "✅ COLLECTED"
      : bossLocked
        ? "🔒 CLEAR 11 AISLES FIRST"
        : locked
          ? "🔒 LOCKED"
          : isBossStage(stage)
            ? "⚡ BOSS RUSH — CLICK TO START"
            : "Click to investigate!";
    card.innerHTML = `
      ${isBossStage(stage) ? '<div class="boss-badge">AISLE 12 BOSS</div>' : ""}
      <div class="stage-emoji">${solved || !isBossStage(stage) ? stage.emoji : "⚡"}</div>
      <h3>${title}</h3>
      <p>${stage.year}</p>
      <p>${status}</p>
    `;
    card.onclick = () => openStage(stage);
    container.appendChild(card);
  });
  document.getElementById("count").textContent = String(collected.size);
  document.getElementById("total").textContent = String(stages.length);
  updateLivesDisplay();
  renderAisleMap();
}

let savedScrollY = 0;

function showOverlay(modal) {
  if (!modal) return;
  if (!document.body.classList.contains("modal-open")) {
    savedScrollY = window.scrollY || window.pageYOffset || 0;
    document.body.classList.add("modal-open");
    document.body.style.top = `-${savedScrollY}px`;
    document.body.style.position = "fixed";
    document.body.style.width = "100%";
  }
  modal.classList.remove("hidden");
  modal.scrollTop = 0;
  requestAnimationFrame(() => {
    modal.scrollTop = 0;
  });
}

function hideOverlay(modal) {
  if (!modal) return;
  modal.classList.add("hidden");
  const anyOpen = [...document.querySelectorAll(".modal")].some(
    (el) => !el.classList.contains("hidden")
  );
  if (!anyOpen && document.body.classList.contains("modal-open")) {
    document.body.classList.remove("modal-open");
    document.body.style.position = "";
    document.body.style.top = "";
    document.body.style.width = "";
    window.scrollTo(0, savedScrollY);
  }
}

function openStage(stage) {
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
      <p>Choose Easy, Medium, or Hard on the home screen, then open a card to start its timer.</p>
    `;
    showOverlay(modal);
    return;
  }

  if (gameOver && !isSolved) {
    stopCardTimer();
    body.innerHTML = `
      <h2>${heading}</h2>
      <p><strong>Hunt's over.</strong> You're out of lives.</p>
      <p>Hit <strong>RESET PROGRESS</strong> or <strong>PLAY AGAIN</strong> on the brag screen.</p>
    `;
    showOverlay(modal);
    return;
  }

  if (isBossStage(stage) && !isBossUnlocked() && !isSolved) {
    stopCardTimer();
    body.innerHTML = `
      <h2>⚡ Midnight Madness (Aisle 12)</h2>
      <p><strong>Still locked.</strong></p>
      <p>Clear all 11 regular aisles first. Then Aisle 12 opens with half the timer and double-speed clue drip.</p>
      <p>Progress: ${regularClearedCount()} / ${regularStages().length}</p>
    `;
    showOverlay(modal);
    return;
  }

  if (isSolved) {
    stopCardTimer();
    body.innerHTML = `
      <h2>${heading}</h2>
      <p><strong>ALREADY COLLECTED!</strong></p>
      <p>${stage.blurb}</p>
    `;
    showOverlay(modal);
    return;
  }

  ensureHuntStarted();
  announce(stage.paOpen || `Now investigating a mystery toy from ${stage.year}.`);

  const seconds = cardSecondsFor(stage);
  const boss = isBossStage(stage);
  document.querySelector("#modal .modal-content")?.classList.toggle("boss-modal", boss);

  body.innerHTML = `
    <h2>${boss ? `⚡ Midnight Madness (${stage.year})` : heading}</h2>
    ${boss ? `<p class="boss-badge">HALF TIMER · DOUBLE DRIP</p>` : ""}
    <div class="card-timer-panel">
      <div class="hud-label">${LEVELS[difficulty].label.toUpperCase()} ${boss ? "BOSS " : ""}TIMER</div>
      <div id="card-timer">${seconds}</div>
      <div class="timer-hint">${boss ? "Midnight Madness — seconds left" : "seconds left for this clue"}</div>
    </div>
    <p><strong>Clues:</strong></p>
    <ul id="clue-list"></ul>
    <p id="clue-drip" class="clue-drip"></p>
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
  }

  showOverlay(modal);
  startCardTimer(stage);
  // Focus after the overlay is pinned so mobile browsers don't scroll the page away.
  setTimeout(() => guessInput?.focus({ preventScroll: true }), 50);
}

function closeModal() {
  const modal = document.getElementById("modal");
  document.querySelector("#modal .modal-content")?.classList.remove("boss-modal");
  hideOverlay(modal);
  stopCardTimer();
  activeStageId = null;
}

function normalizeGuess(value) {
  return value.trim().toLowerCase().replace(/['’]/g, "");
}

function checkAnswer(id) {
  if (!difficulty || cardTimedOut || gameOver) return;

  const stage = stages.find((s) => s.id === id);
  const guessEl = document.getElementById("guess");
  const feedback = document.getElementById("feedback");
  if (!stage || !guessEl || !feedback) return;

  if (remainingCardSeconds() <= 0) {
    onCardTimeout(stage);
    return;
  }

  const guess = normalizeGuess(guessEl.value);
  if (!guess) {
    feedback.innerHTML = '<strong class="bad">Type a guess first!</strong>';
    return;
  }

  const accepted = [stage.answer, ...stage.altAnswers].map(normalizeGuess);
  const correct = accepted.some(
    (answer) => guess === answer || guess.includes(answer) || answer.includes(guess)
  );

  if (correct) {
    collected.add(id);
    stopCardTimer();
    feedback.innerHTML = `<strong class="ok">CORRECT! ${stage.blurb}</strong>`;
    announce(PA_LINES.correct(stage.title));
    saveState();
    renderStages();
    maybeAnnounceBossUnlock();
    if (collected.size === stages.length) {
      gameOver = true;
      huntFinishedAt = Date.now();
      saveState();
      setTimeout(() => {
        closeModal();
        showBrag("win");
      }, 700);
    } else {
      setTimeout(() => openStage(stage), 700);
    }
  } else {
    announce(pick(PA_LINES.wrong));
    const outOfLives = loseLife("wrong");
    if (outOfLives) return;
    feedback.innerHTML = `<strong class="bad">Nope! Lost 1 life. ${lives} left. Rudolph is judging you.</strong>`;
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
  const emojis = ["🦌", "🎄", "🎁", "❄️", "⭐", "🛒", "🧸", "🎮", "🛷", "🔔", "🧦", "✨"];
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

window.onclick = (e) => {
  if (e.target.id === "modal") closeModal();
  if (e.target.id === "brag-modal") closeBrag();
};

init();
