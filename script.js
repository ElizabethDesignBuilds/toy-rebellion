const CLUE_DRIP_MS = 10000;
const GLITCH_CHANCE = 0.38;

const LEVELS = {
  easy: { label: "Easy", seconds: 60, lives: 5, layaways: 3 },
  medium: { label: "Medium", seconds: 35, lives: 3, layaways: 2 },
  hard: { label: "Hard", seconds: 15, lives: 2, layaways: 1 }
};

const stages = [
  {
    id: "elmo",
    year: "1996",
    title: "Tickle Me Elmo",
    emoji: "😂",
    clues: {
      easy: [
        "This red furry monster made parents fight in stores.",
        "It laughs when you tickle it and says 'That tickles!'",
        "The must-have toy that caused riots at Christmas 1996."
      ],
      medium: [
        "Sesame Street's breakout star caused actual parking-lot brawls.",
        "Parents paid scalpers triple so a plush would cackle on Christmas morning.",
        "Tyco's holiday nightmare: one laugh track, zero shelf stock."
      ],
      hard: [
        "Hasbro didn't make this riot — Tyco did, winter of '96.",
        "The only toy that turned a children's show into a mugshot reel.",
        "Scalpers, mugshots, and one Sesame laugh track — winter of the stampede."
      ]
    },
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
    clues: {
      easy: [
        "A digital pet you keep in your pocket.",
        "You have to feed it, clean it, and not let it die.",
        "Kids everywhere were obsessed with not killing their egg-shaped friend."
      ],
      medium: [
        "Bandai's Japanese import taught a generation virtual grief.",
        "Teachers confiscated it for beeping mid-math; you restarted from zero.",
        "A keychain that demanded feeding more than your actual goldfish."
      ],
      hard: [
        "Named like a cute snack. Died like a solemn duty.",
        "LCD guilt. Three buttons. Eternal reset.",
        "Bandai's egg-shaped hostage situation, imported '97."
      ]
    },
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
    clues: {
      easy: [
        "It talks in its own language and learns English.",
        "Owl-like creature that talks back and sometimes gets creepy.",
        "The talking toy that parents banned from bedrooms at night."
      ],
      medium: [
        "Tiger Electronics shipped a soft linguist that learned your household slang.",
        "Parents unplugged bedrooms after it spoke English unprompted at 2 a.m.",
        "Owl ears, secret dialect, then it snitched your vocabulary back."
      ],
      hard: [
        "Started in a private dialect. Graduated to eavesdropping.",
        "Tiger's fuzzy polyglot — banned from sleepovers.",
        "NSA jokes wrote themselves the year this hit shelves."
      ]
    },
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
    clues: {
      easy: [
        "Teenagers with attitude who morph into colorful heroes.",
        "Mighty Morphin' and fighting putty patrols.",
        "The show that made every kid want a morpher and zord."
      ],
      medium: [
        "Saban's after-school phenomenon made belt clicks a status symbol.",
        "Putty patrol fodder by day; combining robots by commercial break.",
        "Angel Grove's dress code: primary colors and a morph call."
      ],
      hard: [
        "Japanese tokusatsu, American recess — Saban's remix.",
        "Five teens. One coin-slot destiny. Putty everywhere.",
        "If you yelled before punching air in '93, this was why."
      ]
    },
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
    clues: {
      easy: [
        "Small stuffed animals with heart-shaped tags.",
        "People collected them like crazy and treated them as investments.",
        "Ty Warner's empire that made adults act like kids (or worse)."
      ],
      medium: [
        "McDonald's Happy Meal crossovers turned hang tags into futures contracts.",
        "Adults hoarded Princess Diana memorial plush like it was gold bullion.",
        "Ty Warner's PVC pellets — the softest pyramid scheme of the decade."
      ],
      hard: [
        "Retirement plan: $5 plush + delusion.",
        "Hang-tag serial numbers. Garage-sale tears.",
        "Warner built an empire on pellets and FOMO."
      ]
    },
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
    clues: {
      easy: [
        "Gotta catch 'em all!",
        "Pocket monsters, trading cards, and a yellow mouse that shocked the world.",
        "The franchise that took over playgrounds and lunch tables."
      ],
      medium: [
        "Nintendo's lunch-table stock market — holograms or social exile.",
        "Game Boy carts plus a TV show that taught kids type matchups.",
        "Wizards of the Coast printed the cards; kids printed the drama."
      ],
      hard: [
        "151 names. Infinite recess lawsuits.",
        "Holo Charizard or you're nobody.",
        "Tajiri's empire landed Stateside and ate recess."
      ]
    },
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
    clues: {
      easy: [
        "Milk caps that kids slammed with a slammer.",
        "You stack them and try to flip them over.",
        "The playground craze that teachers banned from schools."
      ],
      medium: [
        "Hawaiian milk lids became mainland recess currency overnight.",
        "Metal discs decided who kept the stack — until the principal banned them.",
        "World POG Federation branding on what used to seal your juice."
      ],
      hard: [
        "Dairy lids. Metal justice. Teacher rage.",
        "Played for keeps until the office drawer ate your collection.",
        "From Honolulu carton seals to banned cubby contraband."
      ]
    },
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
    clues: {
      easy: [
        "It shouts commands and you better obey fast.",
        "Twist it, pull it, and — of course — bop it.",
        "The electronic party game that yelled at you until you failed."
      ],
      medium: [
        "Hasbro's party tyrant barked three verbs until someone flubbed the rhythm.",
        "Pass it or eat the shame — the plastic sergeant never whispered.",
        "Living-room humiliation device; volume locked on 'lecture'."
      ],
      hard: [
        "Three verbs. Rising BPM. Public failure.",
        "Hasbro's handheld drill instructor, 1996.",
        "If it shouted and you froze, the circle laughed next."
      ]
    },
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
    clues: {
      easy: [
        "A plastic ring around your ankle and a counter on a swinging ball.",
        "You hop in circles until your neighbors complain.",
        "The exercise toy that left a bruise on every 90s shin."
      ],
      medium: [
        "Tiger's driveway satellite left matching bruises on both shins.",
        "A counter clicked every orbit while neighbors wondered about the hopping.",
        "One foot stayed put; the other invented a purple halo."
      ],
      hard: [
        "Fixed foot. Swinging ball. Neighborhood noise complaint.",
        "Tiger sold a personal centrifuge for kids.",
        "Click count = how long until the shin filed HR."
      ]
    },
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
    clues: {
      easy: [
        "Tiny dolls that lived inside a compact you could snap shut.",
        "Whole worlds smaller than a cookie.",
        "The pocket-sized playset that vanished into couch cushions forever."
      ],
      medium: [
        "Bluebird's British import: a whole villa that snapped into a compact.",
        "Makeup-case architecture — open for drama, lose a shoe in the couch forever.",
        "Thumbnail celebrities lived in plastic hinges smaller than a cookie."
      ],
      hard: [
        "Bluebird's hinged micro-estate.",
        "Fashion world, lipstick-case scale.",
        "One snap shut. Permanent couch archaeology."
      ]
    },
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
    clues: {
      easy: [
        "A water blaster that turned summer into a turf war.",
        "Pump it up, then soak everyone in range.",
        "The backyard weapon that made garden hoses obsolete."
      ],
      medium: [
        "Lonnie Johnson's engineer-brain turned lawns into pressurized turf wars.",
        "Garden hoses looked quaint once the CPS series arrived.",
        "NASA-adjacent invention energy, sold at Toys R Us for summer dominance."
      ],
      hard: [
        "Ex-NASA engineer. Backyard WMD.",
        "CPS line. Pump until the treaty breaks.",
        "Hose diplomacy ended the summer this launched."
      ]
    },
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
    clues: {
      easy: [
        "Finger-sized skateboards with real brand logos.",
        "You ollie on a pencil case between classes.",
        "The tiny skate craze that lived in every backpack pocket."
      ],
      medium: [
        "X-Concepts put real skate brands on boards the size of a stick of gum.",
        "Pencil-case halfpipes between bells — fingers paid the scrape tax.",
        "Tony Hawk logos, thumbnail wheels, zero actual pavement."
      ],
      hard: [
        "X-Concepts. Finger trauma. Real logos.",
        "Gum-stick deck. Desk pavement.",
        "Hall-pass skate culture, late '98."
      ]
    },
    answer: "tech deck",
    altAnswers: ["techdeck", "tech decks", "fingerboard", "finger board"],
    blurb: "Tech Decks brought skate culture to your fingertips. Rudolph still cannot land a kickflip.",
    paOpen: "MIDNIGHT MADNESS in Aisle 12 — half the time, double the drip. Fingerboards incoming!"
  }
];

const STORAGE_KEY = "toy-rebellion-hunt-v7";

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
  bossUnlock:
    "Attention shoppers: Aisle 12 is open for Midnight Madness. Half the clock. Double the drip. No refunds.",
  layaway: "Item placed on layaway. Your drip progress is frozen until you return.",
  glitch: "Security camera glitch in this aisle. Slap FOCUS before the static wins."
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
let layawaysRemaining = 0;
let layaway = null; // { stageId, visibleClues, remainingMs, nextClueInMs }
let cameraGlitched = false;
let opensSinceBoot = 0;
let clueExitLocked = false;

function maxLives() {
  return difficulty ? LEVELS[difficulty].lives : 0;
}

function maxLayaways() {
  return difficulty ? LEVELS[difficulty].layaways : 0;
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

function cluesFor(stage) {
  const pack = stage.clues;
  if (Array.isArray(pack)) return pack;
  const level = difficulty || "easy";
  return pack[level] || pack.easy || [];
}

function acceptedAnswers(stage) {
  if (difficulty === "hard") return [stage.answer];
  if (difficulty === "medium") {
    return [stage.answer, ...(stage.altAnswers || []).slice(0, 1)];
  }
  return [stage.answer, ...(stage.altAnswers || [])];
}

function clueDripMsFor(stage) {
  return isBossStage(stage) ? CLUE_DRIP_MS / 2 : CLUE_DRIP_MS;
}

function cardSeconds() {
  return difficulty ? LEVELS[difficulty].seconds : 0;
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
      layawaysRemaining =
        typeof data.layawaysRemaining === "number"
          ? data.layawaysRemaining
          : LEVELS[difficulty].layaways;
    }
    huntStartedAt = data.huntStartedAt || null;
    huntFinishedAt = data.huntFinishedAt || null;
    gameOver = Boolean(data.gameOver);
    bossUnlockAnnounced = Boolean(data.bossUnlockAnnounced);
    layaway = data.layaway || null;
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
      layawaysRemaining,
      layaway,
      paEnabled
    })
  );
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
  cameraGlitched = false;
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

function setClueCloseEnabled(enabled) {
  clueExitLocked = !enabled;
  const closeBtn = document.querySelector('#modal .close[data-close="clue"]');
  if (!closeBtn) return;
  closeBtn.hidden = !enabled;
  closeBtn.disabled = !enabled;
  closeBtn.setAttribute("aria-hidden", enabled ? "false" : "true");
  document.getElementById("modal")?.classList.toggle("exit-locked", !enabled);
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
    const clueNote =
      difficulty === "hard"
        ? "cryptic clues, exact names only"
        : difficulty === "medium"
          ? "trickier clues"
          : "friendly clues";
    status.textContent = `${level.label} selected — ${level.lives} lives, ${level.layaways} layaway${level.layaways === 1 ? "" : "s"}, ${clueNote}. No X on open cards — layaway or finish.`;
  }
  updateLivesDisplay();
  updateLayawayDisplay();
}

function updateLayawayDisplay() {
  const el = document.getElementById("layaway-display");
  if (!el) return;
  if (!difficulty) {
    el.textContent = "—";
    return;
  }
  el.textContent = `${layawaysRemaining} / ${maxLayaways()}`;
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
    const onLayaway = layaway?.stageId === stage.id;
    node.className = `aisle-node${cleared ? " cleared" : ""}${onLayaway ? " layaway" : ""}`;
    node.innerHTML = `
      <span class="aisle-emoji">${cleared ? stage.emoji : onLayaway ? "🧾" : "🛒"}</span>
      Aisle ${index + 1}<br>${cleared ? "CLEARED" : onLayaway ? "LAYAWAY" : "OPEN"}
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
      const left = regularStages().length - regularClearedCount();
      status.textContent = `Clear ${left} more aisle${left === 1 ? "" : "s"} to unlock Midnight Madness.`;
    }
  }
}

function setDifficulty(level) {
  if (!LEVELS[level]) return;
  difficulty = level;
  lives = LEVELS[level].lives;
  layawaysRemaining = LEVELS[level].layaways;
  gameOver = false;
  huntStartedAt = null;
  huntFinishedAt = null;
  collected = new Set();
  bossUnlockAnnounced = false;
  layaway = null;
  stopCardTimer();
  saveState();
  updateLevelUI();
  renderStages();
  renderAisleMap();
  closeModal({ force: true });
  closeBrag();
  announce(PA_LINES.level(LEVELS[level].label));
}

function resetProgress() {
  collected = new Set();
  gameOver = false;
  huntStartedAt = null;
  huntFinishedAt = null;
  lives = maxLives();
  layawaysRemaining = maxLayaways();
  bossUnlockAnnounced = false;
  layaway = null;
  stopCardTimer();
  saveState();
  updateLevelUI();
  renderStages();
  renderAisleMap();
  closeModal({ force: true });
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

function scrambleText(text) {
  const glyphs = "░▒▓█▄▀■□▪▫#@$%*+=?/\\|";
  return text
    .split("")
    .map((ch) => (ch === " " ? " " : glyphs[Math.floor(Math.random() * glyphs.length)]))
    .join("");
}

function renderClueList(stage) {
  const list = document.getElementById("clue-list");
  const drip = document.getElementById("clue-drip");
  if (!list) return;

  const clues = cluesFor(stage);
  const shown = clues.slice(0, visibleClues);
  list.innerHTML = shown
    .map((c) => `<li class="${cameraGlitched ? "glitched" : ""}">${cameraGlitched ? scrambleText(c) : c}</li>`)
    .join("");

  if (drip) {
    const locked = clues.length - visibleClues;
    if (locked > 0 && !cardTimedOut) {
      const secs = nextClueAt
        ? Math.max(0, Math.ceil((nextClueAt - Date.now()) / 1000))
        : Math.ceil(clueDripMsFor(stage) / 1000);
      drip.textContent = `+${locked} more clue${locked === 1 ? "" : "s"} unlock in ${secs}s${isBossStage(stage) ? " (double speed)" : ""}`;
    } else if (locked > 0) {
      drip.textContent = "";
    } else {
      drip.textContent = "All clues unlocked!";
    }
  }
}

function maybeUnlockClue(stage) {
  if (cardTimedOut || collected.has(stage.id)) return;
  const clues = cluesFor(stage);
  if (visibleClues >= clues.length) return;
  if (!nextClueAt || Date.now() < nextClueAt) {
    renderClueList(stage);
    return;
  }
  visibleClues += 1;
  nextClueAt = visibleClues < clues.length ? Date.now() + clueDripMsFor(stage) : null;
  renderClueList(stage);
}

function clearCameraGlitch(stage) {
  cameraGlitched = false;
  const overlay = document.getElementById("glitch-overlay");
  if (overlay) overlay.remove();
  renderClueList(stage);
  announce("Camera focused. Clues restored — clock never stopped.", { speak: false });
}

function maybeStartCameraGlitch(stage) {
  cameraGlitched = Math.random() < GLITCH_CHANCE;
  if (!cameraGlitched) return;

  announce(PA_LINES.glitch);
  const body = document.getElementById("modal-body");
  if (!body || document.getElementById("glitch-overlay")) return;

  const overlay = document.createElement("div");
  overlay.id = "glitch-overlay";
  overlay.className = "glitch-overlay";
  overlay.innerHTML = `
    <p>SECURITY CAM GLITCH</p>
    <p class="glitch-sub">Static ate your clues. Timer is still ticking.</p>
    <button type="button" class="tacky-btn" id="focus-cam">FOCUS</button>
  `;
  body.appendChild(overlay);
  document.getElementById("focus-cam").onclick = () => clearCameraGlitch(stage);
  renderClueList(stage);
}

function putOnLayaway(stage) {
  if (cardTimedOut || collected.has(stage.id) || gameOver) return;

  const alreadyThis = layaway?.stageId === stage.id;
  const otherFrozen = layaway && layaway.stageId !== stage.id;
  if (otherFrozen) return;
  if (!alreadyThis && layawaysRemaining <= 0) return;

  const remainingMs = Math.max(0, (cardEndsAt || Date.now()) - Date.now());
  const nextClueInMs =
    nextClueAt && nextClueAt > Date.now() ? nextClueAt - Date.now() : null;

  if (!alreadyThis) {
    layawaysRemaining = Math.max(0, layawaysRemaining - 1);
  }

  layaway = {
    stageId: stage.id,
    visibleClues,
    remainingMs,
    nextClueInMs
  };
  saveState();
  announce(
    alreadyThis
      ? "Back on layaway — progress frozen again."
      : PA_LINES.layaway
  );
  closeModal({ force: true });
  updateLayawayDisplay();
  renderStages();
  renderAisleMap();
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
    closeModal({ force: true });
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
  cameraGlitched = false;
  document.getElementById("glitch-overlay")?.remove();

  if (layaway?.stageId === stage.id) {
    layaway = null;
    saveState();
  }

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
    <p>Hit the X and open the card again for another ${cardSecondsFor(stage)}-second shot.</p>
  `;
  setClueCloseEnabled(true);
}

function startCardTimer(stage, resume = null) {
  stopCardTimer();
  cardTimedOut = false;
  const clues = cluesFor(stage);

  if (resume) {
    visibleClues = Math.min(Math.max(1, resume.visibleClues || 1), clues.length);
    cardEndsAt = Date.now() + Math.max(1000, resume.remainingMs || cardSecondsFor(stage) * 1000);
    nextClueAt =
      visibleClues < clues.length
        ? Date.now() + (resume.nextClueInMs ?? clueDripMsFor(stage))
        : null;
  } else {
    visibleClues = 1;
    const dripMs = clueDripMsFor(stage);
    nextClueAt = clues.length > 1 ? Date.now() + dripMs : null;
    cardEndsAt = Date.now() + cardSecondsFor(stage) * 1000;
  }

  updateCardTimerDisplay();
  renderClueList(stage);
  timerId = setInterval(() => {
    updateCardTimerDisplay();
    maybeUnlockClue(stage);
    if (cameraGlitched) renderClueList(stage);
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
  const title = result === "win" ? "🎉 REBELLION COMPLETE!" : "💀 GAME OVER";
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
    el.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      if (el.dataset.close === "brag") closeBrag();
      else closeModal();
    });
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
    const onLayaway = layaway?.stageId === stage.id;
    const bossLocked = isBossStage(stage) && !isBossUnlocked() && !solved;
    const locked = (gameOver && !solved) || bossLocked;
    card.className = `stage-card${solved ? " solved" : ""}${locked ? " locked" : ""}${isBossStage(stage) ? " boss-card" : ""}${onLayaway ? " layaway-card" : ""}`;
    const title = solved
      ? stage.title
      : isBossStage(stage)
        ? "Midnight Madness"
        : onLayaway
          ? "On Layaway"
          : "Mystery Toy";
    const status = solved
      ? "✅ COLLECTED"
      : bossLocked
        ? "🔒 CLEAR 11 AISLES FIRST"
        : locked
          ? "🔒 LOCKED"
          : onLayaway
            ? "🧾 LAYAWAY — TAP TO RESUME"
            : isBossStage(stage)
              ? "⚡ BOSS RUSH — CLICK TO START"
              : "Click to investigate!";
    card.innerHTML = `
      ${isBossStage(stage) ? '<div class="boss-badge">AISLE 12 BOSS</div>' : ""}
      ${onLayaway && !solved ? '<div class="boss-badge layaway-badge">LAYAWAY</div>' : ""}
      <div class="stage-emoji">${solved || (!isBossStage(stage) && !onLayaway) ? stage.emoji : onLayaway ? "🧾" : "⚡"}</div>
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

function showOverlay(modal) {
  if (!modal) return;
  document.documentElement.classList.add("modal-open");
  document.body.classList.add("modal-open");
  modal.classList.remove("hidden");
  modal.scrollTop = 0;
  const scroller = modal.querySelector(".modal-scroll");
  if (scroller) scroller.scrollTop = 0;
  requestAnimationFrame(() => {
    modal.scrollTop = 0;
    if (scroller) scroller.scrollTop = 0;
  });
}

function hideOverlay(modal) {
  if (!modal) return;
  modal.classList.add("hidden");
  const anyOpen = [...document.querySelectorAll(".modal")].some(
    (el) => !el.classList.contains("hidden")
  );
  if (!anyOpen) {
    document.documentElement.classList.remove("modal-open");
    document.body.classList.remove("modal-open");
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
    setClueCloseEnabled(true);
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
    setClueCloseEnabled(true);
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
    setClueCloseEnabled(true);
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
    setClueCloseEnabled(true);
    body.innerHTML = `
      <h2>${heading}</h2>
      <p><strong>ALREADY COLLECTED!</strong></p>
      <p>${stage.blurb}</p>
    `;
    showOverlay(modal);
    return;
  }

  ensureHuntStarted();
  opensSinceBoot += 1;
  const resumingLayaway = layaway?.stageId === stage.id;
  announce(
    resumingLayaway
      ? "Layaway pickup at customer service — drip progress restored."
      : stage.paOpen || `Now investigating a mystery toy from ${stage.year}.`
  );

  const resume = resumingLayaway ? { ...layaway } : null;

  const seconds = resume
    ? Math.max(1, Math.ceil((resume.remainingMs || 0) / 1000))
    : cardSecondsFor(stage);
  const boss = isBossStage(stage);
  document.querySelector("#modal .modal-content")?.classList.toggle("boss-modal", boss);

  const otherFrozen = layaway && layaway.stageId !== stage.id;
  let layawayControls = "";
  if (resumingLayaway) {
    layawayControls = `<button type="button" class="tacky-btn secondary" id="layaway-btn">🧾 RETURN TO LAYAWAY</button>`;
  } else if (otherFrozen) {
    layawayControls = `<p class="layaway-note">Pickup your layaway aisle first (${layawaysRemaining} left).</p>`;
  } else if (layawaysRemaining > 0) {
    layawayControls = `<button type="button" class="tacky-btn secondary" id="layaway-btn">🧾 PUT ON LAYAWAY (${layawaysRemaining} left)</button>`;
  } else {
    layawayControls = `<p class="layaway-note">No layaways left — solve it or ride out the timer.</p>`;
  }

  body.innerHTML = `
    <h2>${boss ? `⚡ Midnight Madness (${stage.year})` : heading}</h2>
    ${boss ? `<p class="boss-badge">HALF TIMER · DOUBLE DRIP</p>` : ""}
    ${resumingLayaway ? `<p class="boss-badge layaway-badge">LAYAWAY RESUMED</p>` : ""}
    <p class="layaway-lock-note">No X while this aisle is open — layaway, solve, or timeout.</p>
    <div class="card-timer-panel">
      <div class="hud-label">${LEVELS[difficulty].label.toUpperCase()} ${boss ? "BOSS " : ""}TIMER</div>
      <div id="card-timer">${seconds}</div>
      <div class="timer-hint">${boss ? "Midnight Madness — seconds left" : "seconds left for this clue"}</div>
    </div>
    <p><strong>Clues:</strong></p>
    <ul id="clue-list"></ul>
    <p id="clue-drip" class="clue-drip"></p>
    <p>What was the toy?</p>
    <input type="text" id="guess" placeholder="${difficulty === "hard" ? "Exact toy name..." : "Type the toy name..."}" autocomplete="off" />
    <div class="modal-actions">
      <button class="tacky-btn" id="submit-guess">SUBMIT GUESS</button>
      ${layawayControls}
    </div>
    <p id="feedback"></p>
  `;

  const submit = document.getElementById("submit-guess");
  const guessInput = document.getElementById("guess");
  const layawayBtn = document.getElementById("layaway-btn");
  if (submit && guessInput) {
    submit.onclick = () => checkAnswer(stage.id);
    guessInput.addEventListener("keydown", (event) => {
      if (event.key === "Enter") checkAnswer(stage.id);
    });
  }
  if (layawayBtn) {
    layawayBtn.onclick = () => putOnLayaway(stage);
  }

  showOverlay(modal);
  setClueCloseEnabled(false);
  startCardTimer(stage, resume);
  maybeStartCameraGlitch(stage);
  setTimeout(() => guessInput?.focus({ preventScroll: true }), 50);
  renderStages();
}

function closeModal({ force = false } = {}) {
  if (clueExitLocked && !force) return;

  const modal = document.getElementById("modal");
  document.querySelector("#modal .modal-content")?.classList.remove("boss-modal");
  setClueCloseEnabled(true);
  hideOverlay(modal);
  stopCardTimer();
  activeStageId = null;
  renderStages();
  renderAisleMap();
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

  const accepted = acceptedAnswers(stage).map(normalizeGuess);
  const correct =
    difficulty === "hard"
      ? accepted.some((answer) => guess === answer)
      : accepted.some(
          (answer) => guess === answer || guess.includes(answer) || answer.includes(guess)
        );

  if (correct) {
    collected.add(id);
    if (layaway?.stageId === id) {
      layaway = null;
    }
    stopCardTimer();
    setClueCloseEnabled(true);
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
        closeModal({ force: true });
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

window.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  const clueOpen = !document.getElementById("modal")?.classList.contains("hidden");
  const bragOpen = !document.getElementById("brag-modal")?.classList.contains("hidden");
  if (bragOpen) closeBrag();
  else if (clueOpen) closeModal();
});

init();
