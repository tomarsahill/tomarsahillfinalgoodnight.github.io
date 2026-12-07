const DATA = {
  name: "Aditi",
  petName: "Kidu",
  from: "Sahil",
  music: "audio/angel.mp3",
  wishes: [
    "May this 18th year bring you peace that heals every heavy day you ever had to carry alone.",
    "May you always have the courage to be your wild, fearless, unapologetic self — never shrinking for anyone.",
    "May every dream you quietly wish for at midnight start finding its way to you this year.",
    "May you always feel safe, understood, and deeply loved — especially on the days you don't feel strong.",
    "And no matter how grown-up the world asks you to be at 18, may you never lose the happy little kid inside you."
  ],
  closingNote: {
    greeting: "Happy end of your 18th birthday, my baccha,",
    paragraphs: [
      "The day is almost over, and before the clock turns to tomorrow, I just wanted to end your birthday with something calm and warm.",
      "I hope today reminded you even a little bit how special you are to me. You deserve every bit of happiness, gentleness, and love this new chapter holds.",
      "You don't have to worry about the past anymore, and you never have to walk into 18 alone. Whenever life feels loud or overwhelming, remember you always have me.",
      "Rest your eyes tonight, my Kidu. Happy 18th birthday once again — here's to all our tomorrows."
    ],
    sign: "Always yours, Sahil ♥"
  }
};

const $ = id => document.getElementById(id);
const el = (tag, cls, text) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text != null) e.textContent = text;
  return e;
};

/* ---------- Moon SVG ---------- */
const moonSvg = `<svg viewBox="0 0 120 120" aria-hidden="true">
  <circle cx="60" cy="62" r="44" fill="#ffe9b8"/>
  <circle cx="38" cy="42" r="7" fill="#f4d794"/>
  <circle cx="83" cy="88" r="5" fill="#f4d794"/>
  <ellipse cx="37" cy="74" rx="8" ry="5" fill="#f4aabd" opacity=".8"/>
  <ellipse cx="83" cy="74" rx="8" ry="5" fill="#f4aabd" opacity=".8"/>
  <g class="asleep" fill="none" stroke="#4a2233" stroke-width="3.5" stroke-linecap="round">
    <path d="M38 62q7 7 14 0M68 62q7 7 14 0M55 78q5 3 10 0"/>
  </g>
  <g class="awake" fill="#4a2233">
    <circle cx="45" cy="62" r="5.5"/><circle cx="75" cy="62" r="5.5"/>
    <circle cx="47" cy="60" r="1.8" fill="#fff"/><circle cx="77" cy="60" r="1.8" fill="#fff"/>
    <path d="M50 74q10 16 20 0z"/>
  </g>
  <g class="asleep zz" fill="#d6b26a" font-weight="700" font-family="sans-serif">
    <text x="100" y="30" font-size="18">z</text>
    <text x="113" y="14" font-size="13">z</text>
  </g>
</svg>`;
$("moon1").innerHTML = moonSvg;
$("moon2").innerHTML = moonSvg;

/* ---------- Audio (Soft Music + Chimes) ---------- */
const song = new Audio(DATA.music);
song.loop = true;
song.volume = 0.7;
let audioActive = false;
let ac = null;

function chime(freq = 660, delay = 0) {
  if (!audioActive) return;
  try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)();
    const t = ac.currentTime + delay;
    const o = ac.createOscillator();
    const g = ac.createGain();
    o.type = "sine";
    o.frequency.value = freq;
    g.gain.setValueAtTime(0.001, t);
    g.gain.exponentialRampToValueAtTime(0.06, t + 0.03);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 1.1);
    o.connect(g).connect(ac.destination);
    o.start(t);
    o.stop(t + 1.15);
  } catch (e) {}
}

$("soundBtn").onclick = () => {
  audioActive = !audioActive;
  $("soundBtn").setAttribute("aria-pressed", String(audioActive));
  if (audioActive) {
    song.play().catch(() => {});
    chime(784, 0);
  } else {
    song.pause();
  }
};

function ensureMusic() {
  if (!audioActive) {
    audioActive = true;
    $("soundBtn").setAttribute("aria-pressed", "true");
    song.play().catch(() => {});
  }
}

/* ---------- Starfield & Floating Embers Canvas ---------- */
const cv = $("sky"), cx = cv.getContext("2d");
let W = 0, H = 0, stars = [], embers = [];

function resize() {
  const r = Math.min(devicePixelRatio || 1, 2);
  W = cv.clientWidth;
  H = cv.clientHeight;
  cv.width = W * r;
  cv.height = H * r;
  cx.setTransform(r, 0, 0, r, 0, 0);
  stars = Array.from({length: 85}, () => ({
    x: Math.random() * W,
    y: Math.random() * H,
    r: Math.random() * 1.4 + 0.3,
    p: Math.random() * 6.28
  }));
}
addEventListener("resize", resize);
resize();

function spawnEmbers(x, y, count = 28) {
  const colors = ["#ffbe55", "#ffd77a", "#f4aabd", "#fff5e4"];
  for (let i = 0; i < count; i++) {
    embers.push({
      x: x + (Math.random() - 0.5) * 30,
      y: y + (Math.random() - 0.5) * 20,
      vx: (Math.random() - 0.5) * 1.4,
      vy: -0.6 - Math.random() * 1.8,
      life: 1,
      fade: 0.008 + Math.random() * 0.007,
      c: colors[i % colors.length],
      s: 1.8 + Math.random() * 2.2
    });
  }
}

function renderSky(t) {
  cx.clearRect(0, 0, W, H);
  for (const s of stars) {
    cx.globalAlpha = 0.25 + 0.55 * Math.abs(Math.sin(t / 1100 + s.p));
    cx.fillStyle = "#fff5e4";
    cx.beginPath();
    cx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    cx.fill();
  }
  embers = embers.filter(b => b.life > 0);
  for (const b of embers) {
    b.x += b.vx;
    b.y += b.vy;
    b.life -= b.fade;
    cx.globalAlpha = Math.max(0, b.life);
    cx.fillStyle = b.c;
    cx.beginPath();
    cx.arc(b.x, b.y, b.s * b.life, 0, Math.PI * 2);
    cx.fill();
  }
  cx.globalAlpha = 1;
  requestAnimationFrame(renderSky);
}
requestAnimationFrame(renderSky);

/* ---------- Navigation ---------- */
document.querySelectorAll("[data-go]").forEach(btn => {
  btn.onclick = () => {
    ensureMusic();
    const target = $("s" + btn.dataset.go);
    target.hidden = false;
    chime(587, 0);
    chime(880, 0.12);
    requestAnimationFrame(() => target.scrollIntoView({behavior: "smooth"}));
  };
});

/* ---------- Section 1: 5 Wishing Stars ---------- */
const openedStars = new Set();
const starIcon = `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z"/></svg>`;

DATA.wishes.forEach((wish, idx) => {
  const btn = el("button", "star-btn");
  btn.setAttribute("aria-label", `Open wish ${idx + 1}`);
  btn.innerHTML = starIcon;
  btn.onclick = () => {
    ensureMusic();
    openedStars.add(idx);
    [...$("starGrid").children].forEach((b, i) => b.classList.toggle("active", i === idx));
    btn.classList.add("opened");
    $("wishText").textContent = wish;
    const rect = btn.getBoundingClientRect();
    spawnEmbers(rect.left + rect.width / 2, rect.top + rect.height / 2, 16);
    chime(523 + idx * 65, 0);

    const rem = DATA.wishes.length - openedStars.size;
    if (rem > 0) {
      $("wishStatus").textContent = `${rem} ${rem === 1 ? "wish" : "wishes"} left to open`;
    } else {
      $("wishStatus").textContent = "All 5 wishes are yours for Chapter 18 ✨";
      $("toLanternBtn").hidden = false;
    }
  };
  $("starGrid").append(btn);
});

/* ---------- Section 2: Sky Lantern ---------- */
let lanternLit = false;
let lanternReleased = false;

$("lanternBtn").onclick = () => {
  ensureMusic();
  if (!lanternLit) {
    lanternLit = true;
    $("lanternStage").classList.add("lit");
    $("lanternHint").textContent = "It's glowing! Whenever you're ready, release it into the night sky.";
    $("releaseBtn").hidden = false;
    const r = $("lanternBtn").getBoundingClientRect();
    spawnEmbers(r.left + r.width / 2, r.top + r.height * 0.7, 25);
    chime(440, 0);
    chime(659, 0.14);
  }
};

$("releaseBtn").onclick = () => {
  if (!lanternLit || lanternReleased) return;
  lanternReleased = true;
  $("releaseBtn").hidden = true;
  $("secretWish").hidden = true;
  $("lanternStage").classList.add("released");

  const customWish = $("secretWish").value.trim();
  $("lanternHint").textContent = customWish
    ? `“${customWish}” — carried safely into the stars.`
    : "Your wish is rising into the midnight sky…";

  const r = $("lanternBtn").getBoundingClientRect();
  spawnEmbers(r.left + r.width / 2, r.top + r.height / 2, 45);
  chime(523, 0);
  chime(659, 0.15);
  chime(784, 0.3);
  chime(1047, 0.45);

  setTimeout(() => {
    $("toNoteBtn").hidden = false;
  }, 1400);
};

/* ---------- Section 3: Closing Parchment Note ---------- */
const letterBox = $("closingLetter");
letterBox.append(el("p", "", DATA.closingNote.greeting));
DATA.closingNote.paragraphs.forEach(p => letterBox.append(el("p", "", p)));
letterBox.append(el("p", "sign", DATA.closingNote.sign));

$("replayBtn").onclick = () => {
  window.scrollTo({top: 0, behavior: "smooth"});
  setTimeout(() => location.reload(), 450);
};
