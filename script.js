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
    emoji: "⚡",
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
  }
];

let collected = new Set();

function init() {
  renderStages();
  setupMusic();
  addFlyingElements();
}

function renderStages() {
  const container = document.getElementById('stages');
  container.innerHTML = '';
  stages.forEach(stage => {
    const card = document.createElement('div');
    card.className = `stage-card ${collected.has(stage.id) ? 'solved' : ''}`;
    const solved = collected.has(stage.id);
    card.innerHTML = `
      <div style="font-size: 4rem;">${stage.emoji}</div>
      <h3>${solved ? stage.title : 'Mystery Toy'}</h3>
      <p>${stage.year}</p>
      <p>${solved ? '✅ COLLECTED' : 'Click to investigate!'}</p>
    `;
    card.onclick = () => openStage(stage);
    container.appendChild(card);
  });
  document.getElementById('count').textContent = collected.size;
}

function openStage(stage) {
  const modal = document.getElementById('modal');
  const body = document.getElementById('modal-body');
  const isSolved = collected.has(stage.id);
  const heading = isSolved
    ? `${stage.emoji} ${stage.title} (${stage.year})`
    : `${stage.emoji} Mystery Toy (${stage.year})`;

  body.innerHTML = `
    <h2>${heading}</h2>
    ${isSolved ? `<p><strong>ALREADY COLLECTED!</strong></p><p>${stage.blurb}</p>` : `
      <p><strong>Clues:</strong></p>
      <ul>${stage.clues.map(c => `<li>${c}</li>`).join('')}</ul>
      <p>What was the toy?</p>
      <input type="text" id="guess" placeholder="Type the toy name..." />
      <button class="tacky-btn" onclick="checkAnswer('${stage.id}')">SUBMIT GUESS</button>
      <p id="feedback"></p>
    `}
  `;
  modal.classList.remove('hidden');
}

function checkAnswer(id) {
  const stage = stages.find(s => s.id === id);
  const guess = document.getElementById('guess').value.trim().toLowerCase();
  const feedback = document.getElementById('feedback');

  const correct = guess === stage.answer || stage.altAnswers.some(a => guess.includes(a));
  if (correct) {
    collected.add(id);
    feedback.innerHTML = `<strong style="color:green;">CORRECT! ${stage.blurb}</strong>`;
    renderStages();
    if (collected.size === stages.length) {
      setTimeout(() => alert("🎉 ALL TOYS COLLECTED! Rudolph's Rebellion is complete! The other reindeer have been defeated by pure 90s chaos! 🎉"), 500);
    }
  } else {
    feedback.innerHTML = `<strong style="color:red;">Nope! Try again. Rudolph is judging you.</strong>`;
  }
}

function setupMusic() {
  const music = document.getElementById('bg-music');
  const toggle = document.getElementById('music-toggle');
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
  const emojis = ['🦌', '🎄', '😂', '🥚', '🦉', '⚡', '🧸', '⚡', '🥏'];
  for (let i = 0; i < 15; i++) {
    const el = document.createElement('div');
    el.className = 'flying';
    el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    el.style.top = Math.random() * 100 + 'vh';
    el.style.animationDelay = Math.random() * 10 + 's';
    el.style.animationDuration = (8 + Math.random() * 10) + 's';
    document.body.appendChild(el);
  }
}

document.querySelector('.close').onclick = () => {
  document.getElementById('modal').classList.add('hidden');
};

window.onclick = (e) => {
  if (e.target.id === 'modal') {
    document.getElementById('modal').classList.add('hidden');
  }
};

init();
