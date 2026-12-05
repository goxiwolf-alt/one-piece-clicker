// One Piece Clicker — Logique du jeu
const SAVE_KEY = "one_piece_clicker_save_v1";

const ISLANDS = [
  {
    name: "Île de Fuchsia", sea: "East Blue", icon: "👒", cost: 0, mult: 1.0,
    desc: "Là où tout commence avec un simple chapeau de paille.",
    bosses: [
      { name: "Higuma le Bandit", hp: 140, reward: 90 },
      { name: "Alvida", hp: 280, reward: 180 }
    ]
  },
  {
    name: "Baratie", sea: "East Blue", icon: "🍳", cost: 900, mult: 1.15,
    desc: "Le célèbre navire-restaurant flottant de Zeff.",
    bosses: [
      { name: "Gyn", hp: 650, reward: 320 },
      { name: "Don Krieg", hp: 1300, reward: 650 },
      { name: "Dracule Mihawk", hp: 2400, reward: 1200 }
    ]
  },
  {
    name: "Arlong Park", sea: "East Blue", icon: "🦈", cost: 4800, mult: 1.35,
    desc: "Le repaire des hommes-poissons sur les îles Konomi.",
    bosses: [
      { name: "Hatchan", hp: 4200, reward: 1500 },
      { name: "Arlong", hp: 8500, reward: 3200 }
    ]
  },
  {
    name: "Loguetown", sea: "East Blue", icon: "⚓", cost: 22000, mult: 1.6,
    desc: "La ville du commencement et de la fin.",
    bosses: [
      { name: "Baggy le Clown", hp: 16000, reward: 6500 },
      { name: "Capitaine Smoker", hp: 32000, reward: 14000, isLogia: true }
    ]
  },
  {
    name: "Reverse Mountain", sea: "Entrée de Grand Line", icon: "⛰️", cost: 50000, mult: 1.75,
    desc: "La montagne aux courants inversés et la baleine Laboon.",
    bosses: [
      { name: "Mr. 9 & Miss Wednesday", hp: 42000, reward: 17000 },
      { name: "Laboon la Baleine", hp: 62000, reward: 26000 }
    ]
  },
  {
    name: "Île de Drum", sea: "Grand Line", icon: "❄️", cost: 95000, mult: 1.9,
    desc: "Le royaume hivernal aux sommets enneigés.",
    bosses: [
      { name: "Chessmarimo", hp: 58000, reward: 22000 },
      { name: "Wapol", hp: 110000, reward: 45000 }
    ]
  },
  {
    name: "Alabasta", sea: "Grand Line", icon: "🏜️", cost: 420000, mult: 2.3,
    desc: "Le royaume du désert et ses secrets enfouis.",
    bosses: [
      { name: "Mr. 1 (Daz Bones)", hp: 220000, reward: 85000 },
      { name: "Crocodile", hp: 450000, reward: 180000, isLogia: true }
    ]
  },
  {
    name: "Skypiea", sea: "Île Céleste", icon: "☁️", cost: 1800000, mult: 2.8,
    desc: "Une mer de nuages et une cloche d'or légendaire.",
    bosses: [
      { name: "Ohm", hp: 850000, reward: 320000 },
      { name: "Dieu Ener", hp: 1700000, reward: 680000, isLogia: true }
    ]
  },
  {
    name: "Water 7", sea: "Grand Line", icon: "🚢", cost: 7500000, mult: 3.5,
    desc: "La cité des charpentiers où naît le Thousand Sunny.",
    bosses: [
      { name: "Franky Family", hp: 3200000, reward: 1200000 },
      { name: "Kaku", hp: 6400000, reward: 2600000 }
    ]
  },
  {
    name: "Enies Lobby", sea: "Île Judiciaire", icon: "⚖️", cost: 32000000, mult: 4.5,
    desc: "La forteresse du Gouvernement Mondial qui ne connaît jamais la nuit.",
    bosses: [
      { name: "Jabura", hp: 12000000, reward: 4800000 },
      { name: "Rob Lucci", hp: 25000000, reward: 10500000 }
    ]
  },
  {
    name: "Thriller Bark", sea: "Triangle de Florian", icon: "🦇", cost: 72000000, mult: 5.2,
    desc: "Le navire-île hanté noyé dans le brouillard éternel.",
    bosses: [
      { name: "Perona", hp: 32000000, reward: 13000000 },
      { name: "Gecko Moria", hp: 50000000, reward: 22000000 }
    ]
  },
  {
    name: "Archipel Sabaody", sea: "Grand Line", icon: "🫧", cost: 140000000, mult: 6.0,
    desc: "Les bulles de résine aux portes du Nouveau Monde.",
    bosses: [
      { name: "Pacifista PX-4", hp: 52000000, reward: 20000000 },
      { name: "Amiral Kizaru", hp: 105000000, reward: 45000000, isLogia: true }
    ]
  },
  {
    name: "Marineford", sea: "Quartier Général", icon: "🔥", cost: 650000000, mult: 8.0,
    desc: "Le champ de bataille légendaire de la Marine.",
    bosses: [
      { name: "Vice-Amiral Garp", hp: 220000000, reward: 85000000 },
      { name: "Amiral Akainu", hp: 460000000, reward: 190000000, isLogia: true }
    ]
  },
  {
    name: "Île des Hommes-Poissons", sea: "Fonds Marins", icon: "🧜", cost: 1300000000, mult: 9.2,
    desc: "À 10 000 mètres sous la surface, sous Red Line.",
    bosses: [
      { name: "Vander Decken IX", hp: 520000000, reward: 210000000 },
      { name: "Hody Jones", hp: 780000000, reward: 340000000 }
    ]
  },
  {
    name: "Punk Hazard", sea: "Mer de Feu & Glace", icon: "🧪", cost: 2100000000, mult: 10.2,
    desc: "L'île scindée entre flammes éternelles et blizzard.",
    bosses: [
      { name: "Monet", hp: 850000000, reward: 350000000, isLogia: true },
      { name: "César Clown", hp: 1200000000, reward: 520000000, isLogia: true }
    ]
  },
  {
    name: "Dressrosa", sea: "Nouveau Monde", icon: "🌹", cost: 3000000000, mult: 11.0,
    desc: "L'île des jouets, des passions et du Colisée Corrida.",
    bosses: [
      { name: "Pica", hp: 950000000, reward: 380000000 },
      { name: "Donquixote Doflamingo", hp: 2000000000, reward: 850000000 }
    ]
  },
  {
    name: "Whole Cake Island", sea: "Nouveau Monde", icon: "🎂", cost: 15000000000, mult: 15.0,
    desc: "Le royaume sucré de Totto Land dirigé par Big Mom.",
    bosses: [
      { name: "Charlotte Cracker", hp: 4200000000, reward: 1600000000 },
      { name: "Charlotte Katakuri", hp: 8800000000, reward: 3500000000 },
      { name: "Big Mom", hp: 18000000000, reward: 7500000000 }
    ]
  },
  {
    name: "Wano Kuni", sea: "Nouveau Monde", icon: "🏯", cost: 80000000000, mult: 21.0,
    desc: "Le pays des samouraïs et du Haki avancé.",
    bosses: [
      { name: "King l'Incendie", hp: 38000000000, reward: 15000000000 },
      { name: "Kaido aux Cent Bêtes", hp: 82000000000, reward: 34000000000 }
    ]
  },
  {
    name: "Egghead", sea: "Île du Futur", icon: "🤖", cost: 220000000000, mult: 25.5,
    desc: "Le laboratoire ultra-technologique du Dr. Vegapunk.",
    bosses: [
      { name: "Séraphin S-Hawk", hp: 110000000000, reward: 44000000000 },
      { name: "Saint Jaygarcia Saturn", hp: 165000000000, reward: 68000000000 }
    ]
  },
  {
    name: "Laugh Tale", sea: "Fin de Grand Line", icon: "👑", cost: 500000000000, mult: 30.0,
    desc: "L'île finale où repose le légendaire One Piece !",
    bosses: [
      { name: "Shanks le Roux", hp: 180000000000, reward: 75000000000 },
      { name: "Marshall D. Teach (Barbe Noire)", hp: 400000000000, reward: 180000000000, isLogia: true }
    ]
  }
];

const RANKS = [
  { bounty: 0, title: "Moussaillon" },
  { bounty: 500, title: "Matelot d'East Blue" },
  { bounty: 3000, title: "Pirate d'East Blue" },
  { bounty: 20000, title: "Flibustier de Grand Line" },
  { bounty: 100000, title: "Supernova" },
  { bounty: 500000, title: "Capitaine Redouté" },
  { bounty: 2500000, title: "Pirate de la Pire Génération" },
  { bounty: 15000000, title: "Grand Corsaire (Shichibukai)" },
  { bounty: 80000000, title: "As du Nouveau Monde" },
  { bounty: 400000000, title: "Commandant Yonko" },
  { bounty: 1500000000, title: "Cinquième Empereur" },
  { bounty: 5000000000, title: "Empereur (Yonko)" },
  { bounty: 25000000000, title: "Légende Vivante" },
  { bounty: 100000000000, title: "Roi des Pirates" },
  { bounty: 500000000000, title: "Héritier de Joy Boy" },
  { bounty: 2500000000000, title: "Dieu du Soleil (Nika)" }
];

const CREW_DATA = [
  { id: "usopp", name: "Usopp", role: "Tireur d'élite", icon: "🎯", baseCost: 35, bps: 0.5 },
  { id: "nami", name: "Nami", role: "Navigatrice", icon: "🗺️", baseCost: 220, bps: 3 },
  { id: "chopper", name: "Chopper", role: "Médecin", icon: "🩺", baseCost: 1400, bps: 14 },
  { id: "sanji", name: "Sanji", role: "Cuisinier", icon: "🍳", baseCost: 8500, bps: 60 },
  { id: "zoro", name: "Zoro", role: "Épéiste", icon: "⚔️", baseCost: 52000, bps: 260 },
  { id: "robin", name: "Robin", role: "Archéologue", icon: "📜", baseCost: 320000, bps: 1100 },
  { id: "franky", name: "Franky", role: "Charpentier", icon: "🤖", baseCost: 2100000, bps: 5200 },
  { id: "brook", name: "Brook", role: "Musicien", icon: "🎻", baseCost: 14000000, bps: 24000 },
  { id: "jinbe", name: "Jinbe", role: "Timonier", icon: "🌊", baseCost: 95000000, bps: 115000 },
  { id: "luffy", name: "Luffy Gear 5", role: "Capitaine", icon: "☀️", baseCost: 700000000, bps: 550000 }
];

const UPGRADES_DATA = [
  { id: "strawhat", name: "Chapeau de Paille", desc: "+2 ฿ par clic", icon: "👒", cost: 120, type: "click_add", val: 2 },
  { id: "gum_pistol", name: "Gomu Gomu no Pistol", desc: "Dégâts aux Boss +50% & +5 ฿/clic", icon: "👊", cost: 700, type: "boss_dmg", val: 1.5 },
  { id: "clima", name: "Clima-Tact", desc: "Production x1.35 de l'équipage", icon: "⚡", cost: 1200, type: "bps_mult", val: 1.35 },
  { id: "diable_jambe", name: "Diable Jambe", desc: "Dégâts aux Boss +60%", icon: "🦵", cost: 3200, type: "boss_dmg", val: 1.6 },
  { id: "wado", name: "Wado Ichimonji", desc: "Clics x2", icon: "🗡️", cost: 5500, type: "click_mult", val: 2 },
  { id: "haki_arm", name: "Haki de l'Armement", desc: "Clics x2 • Permet de toucher les Logia !", icon: "🖤", cost: 15000, type: "click_mult", val: 2 },
  { id: "santoryu", name: "Santoryu : Oni Giri", desc: "Dégâts aux Boss x1.8 & +5% Crit", icon: "⚔️", cost: 38000, type: "boss_dmg", val: 1.8 },
  { id: "sunny", name: "Thousand Sunny", desc: "Production x1.5 de l'équipage", icon: "⛵", cost: 65000, type: "bps_mult", val: 1.5 },
  { id: "gear3", name: "Gear Third : Gigant Pistol", desc: "Dégâts aux Boss x2", icon: "🦴", cost: 180000, type: "boss_dmg", val: 2 },
  { id: "haki_obs", name: "Haki de l'Observation", desc: "+10% de chance de Coup Critique (x3)", icon: "👁️", cost: 280000, type: "crit_chance", val: 0.1 },
  { id: "gear2", name: "Gear Second", desc: "Clics x2 & +5% Crit", icon: "💨", cost: 3500000, type: "gear2", val: 2 },
  { id: "gear4", name: "Gear Fourth : Boundman", desc: "Dégâts aux Boss x2.5 & Clics x1.5", icon: "🦍", cost: 12000000, type: "boss_dmg", val: 2.5 },
  { id: "gear5", name: "Éveil Nika (Gear 5)", desc: "Tout est multiplié par 2.5 !", icon: "🥁", cost: 120000000, type: "all_mult", val: 2.5 },
  { id: "haki_royal_atk", name: "Revêtement Haki des Rois", desc: "Dégâts aux Boss x3", icon: "👑", cost: 450000000, type: "boss_dmg", val: 3 }
];

const ACHIEVEMENTS_DATA = [
  { id: "click100", name: "Poing Élastique", desc: "Effectuer 100 clics.", icon: "👊", check: s => s.totalClicks >= 100 },
  { id: "bounty10k", name: "Avis de Recherche", desc: "Atteindre 10 000 ฿ de prime.", icon: "📜", check: s => s.lifetimeBerries >= 10000 },
  { id: "crew10", name: "Équipage au Complet", desc: "Recruter 25 membres d'équipage au total.", icon: "🏴‍☠️", check: s => Object.values(s.crew).reduce((a, b) => a + b, 0) >= 25 },
  { id: "fruit3", name: "Gourmet du Démon", desc: "Cliquer sur 3 Fruits du Démon.", icon: "🍇", check: s => s.totalFruits >= 3 },
  { id: "boss3", name: "Chasseur de Boss", desc: "Vaincre 3 Boss d'îles.", icon: "⚔️", check: s => s.bossesDefeated >= 3 },
  { id: "grandline", name: "Roi des Pirates", desc: "Atteindre Laugh Tale.", icon: "👑", check: s => s.islandIndex >= ISLANDS.length - 1 }
];

const PERMANENT_FRUITS = [
  { id: "gomu", name: "Gomu Gomu no Mi", desc: "Clics +35%", icon: "🟣", cost: 1500 },
  { id: "mera", name: "Mera Mera no Mi", desc: "Brûle les Boss (-2% PV/s)", icon: "🔥", cost: 8000 },
  { id: "gura", name: "Gura Gura no Mi", desc: "Dégâts Boss & PvP +50%", icon: "💥", cost: 35000 },
  { id: "ope", name: "Ope Ope no Mi", desc: "Butin Boss & PvP +25%", icon: "💠", cost: 120000 }
];

// État du jeu
let state = createDefaultState();
let selectedBossIndex = 0;
let hakiCharge = 0;
let hakiActiveUntil = 0;
let frenzyActiveUntil = 0;
let asuraActiveUntil = 0;
let skillCooldowns = { redhawk: 0, asura: 0, clima: 0 };
let myAlliance = "";
let soundEnabled = true;

// Boss actif
let bossFight = {
  active: false,
  hp: 0,
  maxHp: 0,
  timeLeft: 0,
  intervalId: null
};

// Audio Web API minimaliste
let audioCtx = null;
function playTone(freq, duration = 0.07, type = "sine", vol = 0.08) {
  if (!soundEnabled) return;
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    gain.gain.setValueAtTime(vol, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  } catch {}
}

const SHIPS_DATA = [
  { id: "barque", name: "Barque", icon: "⛵", cost: 0, bpsMult: 1.0, bossMult: 1.0, desc: "Embarcation de départ" },
  { id: "merry", name: "Going Merry", icon: "🐑", cost: 2500, bpsMult: 1.15, bossMult: 1.05, desc: "+15% BPS • +5% Boss" },
  { id: "sunny_ship", name: "Thousand Sunny", icon: "🦁", cost: 45000, bpsMult: 1.3, bossMult: 1.15, desc: "+30% BPS • +15% Boss" },
  { id: "polar", name: "Polar Tang", icon: "🚤", cost: 650000, bpsMult: 1.45, bossMult: 1.25, desc: "+45% BPS • +25% Boss" },
  { id: "mobydick", name: "Moby Dick", icon: "🐳", cost: 18000000, bpsMult: 1.7, bossMult: 1.4, desc: "+70% BPS • +40% Boss" },
  { id: "orojackson", name: "Oro Jackson", icon: "👑", cost: 500000000, bpsMult: 2.2, bossMult: 1.75, desc: "+120% BPS • +75% Boss" }
];

function createDefaultState() {
  return {
    berries: 0,
    lifetimeBerries: 0,
    totalClicks: 0,
    totalCrits: 0,
    totalFruits: 0,
    bossesDefeated: 0,
    islandIndex: 0,
    islandBossProgress: {},
    poneglyphs: 0,
    crew: {},
    upgrades: {},
    achievements: {},
    ownedFruits: {},
    activeFruit: null,
    ownedShips: { barque: true },
    activeShip: "barque",
    corridaStreak: 0,
    lastSavedAt: Date.now(),
    pvpWins: 0
  };
}

function formatNum(n) {
  if (n < 1000) return Math.floor(n).toLocaleString("fr-FR");
  const units = ["", "K", "M", "Md", "B", "T", "Qa"];
  const tier = Math.min(Math.floor(Math.log10(n) / 3), units.length - 1);
  const scaled = n / Math.pow(10, tier * 3);
  return scaled.toFixed(2).replace(".", ",") + " " + units[tier];
}

function getAlbumBonusMultiplier() {
  let cleared = 0;
  ISLANDS.forEach((isl, idx) => {
    if ((state.islandBossProgress[idx] || 0) >= isl.bosses.length) cleared++;
  });
  return 1 + cleared * 0.05;
}

function getActiveShip() {
  return SHIPS_DATA.find((s) => s.id === state.activeShip) || SHIPS_DATA[0];
}

function getGlobalMultiplier() {
  const islandMult = ISLANDS[state.islandIndex].mult;
  const prestigeMult = 1 + state.poneglyphs * 0.10;
  const gear5Mult = state.upgrades.gear5 ? 2.5 : 1;
  const hakiMult = Date.now() < hakiActiveUntil ? 2 : 1;
  const frenzyMult = Date.now() < frenzyActiveUntil ? 3 : 1;
  return islandMult * prestigeMult * gear5Mult * hakiMult * frenzyMult;
}

function getBaseBps() {
  let bps = 0;
  for (const c of CREW_DATA) {
    const count = state.crew[c.id] || 0;
    bps += count * c.bps;
  }
  if (state.upgrades.clima) bps *= 1.35;
  if (state.upgrades.sunny) bps *= 1.5;
  if (myAlliance) bps *= 1.1;
  bps *= getActiveShip().bpsMult;
  bps *= getAlbumBonusMultiplier();
  return bps * getGlobalMultiplier();
}

function getBaseBpc() {
  let bpc = 1;
  if (state.upgrades.strawhat) bpc += 2;
  if (state.upgrades.gum_pistol) bpc += 5;
  if (state.upgrades.wado) bpc *= 2;
  if (state.upgrades.haki_arm) bpc *= 2;
  if (state.upgrades.gear2) bpc *= 2;
  if (state.upgrades.gear4) bpc *= 1.5;
  if (state.activeFruit === "gomu") bpc *= 1.35;
  // Bonus synergie doux : 0.5% du BPS ajouté au clic
  bpc += getBaseBps() * 0.005;
  return Math.max(1, bpc * getGlobalMultiplier());
}

function getBossDamageMultiplier() {
  let mult = 1.5;
  if (state.upgrades.gum_pistol) mult *= 1.5;
  if (state.upgrades.diable_jambe) mult *= 1.6;
  if (state.upgrades.santoryu) mult *= 1.8;
  if (state.upgrades.gear3) mult *= 2;
  if (state.upgrades.gear4) mult *= 2.5;
  if (state.upgrades.haki_royal_atk) mult *= 3;
  if (state.activeFruit === "gura") mult *= 1.5;
  mult *= getActiveShip().bossMult;
  return mult;
}

function getCritChance() {
  if (Date.now() < asuraActiveUntil) return 1.0;
  let c = 0.05;
  if (state.upgrades.santoryu) c += 0.05;
  if (state.upgrades.haki_obs) c += 0.10;
  if (state.upgrades.gear2) c += 0.05;
  return Math.min(0.5, c);
}

function getCrewCost(item) {
  const count = state.crew[item.id] || 0;
  return Math.floor(item.baseCost * Math.pow(1.22, count));
}

function addLog(msg) {
  const ul = document.getElementById("game-log");
  const li = document.createElement("li");
  const time = new Date().toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
  li.textContent = `[${time}] ${msg}`;
  ul.prepend(li);
  while (ul.children.length > 25) ul.removeChild(ul.lastChild);
}

function showToast(msg) {
  const container = document.getElementById("toast-container");
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = msg;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3200);
}

function spawnFloatingText(x, y, text, isCrit = false) {
  const el = document.createElement("div");
  el.className = "floating-text" + (isCrit ? " crit" : "");
  el.textContent = text;
  el.style.left = x + "px";
  el.style.top = y + "px";
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 900);
}

// Clic principal sur le coffre
document.getElementById("chest-btn").addEventListener("click", (e) => {
  const isCrit = Math.random() < getCritChance();
  let gain = getBaseBpc();
  if (isCrit) {
    gain *= 3;
    state.totalCrits++;
    playTone(660, 0.12, "triangle", 0.12);
    triggerHakiEffect();
  } else {
    playTone(420 + Math.random() * 80, 0.05, "sine", 0.06);
  }

  state.berries += gain;
  state.lifetimeBerries += gain;
  state.totalClicks++;

  // Charge du Haki des Rois
  if (Date.now() >= hakiActiveUntil) {
    hakiCharge = Math.min(100, hakiCharge + 2);
    if (hakiCharge >= 100) {
      hakiCharge = 0;
      hakiActiveUntil = Date.now() + 8000;
      addLog("🔥 HAKI DES ROIS LIBÉRÉ ! Production x2 pendant 8s !");
      showToast("🔥 Haki des Rois activé (x2) !");
      playTone(880, 0.25, "sawtooth", 0.1);
    }
  }

  const rect = e.currentTarget.getBoundingClientRect();
  const x = e.clientX || rect.left + rect.width / 2;
  const y = e.clientY || rect.top + rect.height / 2;
  spawnFloatingText(x, y - 10, `${isCrit ? "CRITIQUE ! " : ""}+${formatNum(gain)} ฿`, isCrit);

  updateUI();
});

// Voyage vers l'île suivante
document.getElementById("btn-travel").addEventListener("click", () => {
  const nextIdx = state.islandIndex + 1;
  if (nextIdx >= ISLANDS.length) return;
  const currentIsland = ISLANDS[state.islandIndex];
  const defeatedCount = state.islandBossProgress[state.islandIndex] || 0;
  if (defeatedCount < currentIsland.bosses.length) {
    showToast(`⚔️ Bats d'abord tous les boss de ${currentIsland.name} (${defeatedCount}/${currentIsland.bosses.length}) !`);
    return;
  }
  const nextIsland = ISLANDS[nextIdx];
  if (state.berries < nextIsland.cost) return;

  state.berries -= nextIsland.cost;
  state.islandIndex = nextIdx;
  selectedBossIndex = 0;
  playSeaFanfare(nextIsland.sea);
  addLog(`⛵ Bienvenue à ${nextIsland.name} (${nextIsland.sea}) ! Multiplicateur x${nextIsland.mult}`);
  showToast(`⛵ Nouvelle escale : ${nextIsland.name} !`);
  renderNavMap();
  renderBossSelector();
  updateUI();
});

function getCurrentBoss() {
  const island = ISLANDS[state.islandIndex];
  const idx = Math.min(selectedBossIndex, island.bosses.length - 1);
  return island.bosses[idx];
}

// Duel de Boss
document.getElementById("btn-start-boss").addEventListener("click", () => {
  if (bossFight.active) return;
  const boss = getCurrentBoss();
  if (boss.isLogia && !state.upgrades.haki_arm) {
    showToast("🖤 Ce boss possède un Fruit Logia ! Achète le Haki de l'Armement dans les Améliorations.");
    return;
  }
  bossFight.active = true;
  bossFight.maxHp = boss.hp;
  bossFight.hp = boss.hp;
  bossFight.timeLeft = 10.0;

  document.getElementById("boss-idle-view").classList.add("hidden");
  document.getElementById("boss-fight-view").classList.remove("hidden");
  updateBossUI();

  bossFight.intervalId = setInterval(() => {
    bossFight.timeLeft -= 0.1;
    if (state.activeFruit === "mera" && bossFight.hp > 0) {
      bossFight.hp = Math.max(0, bossFight.hp - bossFight.maxHp * 0.002);
      if (bossFight.hp <= 0) {
        endBossFight(true);
        return;
      }
    }
    if (bossFight.timeLeft <= 0) {
      endBossFight(false);
    } else {
      updateBossUI();
    }
  }, 100);
});

document.getElementById("btn-hit-boss").addEventListener("click", (e) => {
  if (!bossFight.active) return;
  const isCrit = Math.random() < getCritChance();
  let dmg = Math.max(10, getBaseBpc() * getBossDamageMultiplier());
  if (isCrit) dmg *= 2.5;
  bossFight.hp = Math.max(0, bossFight.hp - dmg);
  playTone(isCrit ? 520 : 300 + Math.random() * 120, 0.06, "square", 0.07);
  spawnFloatingText(e.clientX, e.clientY - 10, `${isCrit ? "CRIT ! " : ""}-${formatNum(dmg)} PV`, true);

  if (bossFight.hp <= 0) {
    endBossFight(true);
  } else {
    updateBossUI();
  }
});

function endBossFight(victory) {
  clearInterval(bossFight.intervalId);
  bossFight.active = false;
  document.getElementById("boss-fight-view").classList.add("hidden");
  document.getElementById("boss-idle-view").classList.remove("hidden");

  const island = ISLANDS[state.islandIndex];
  const boss = getCurrentBoss();
  if (victory) {
    const opeMult = state.activeFruit === "ope" ? 1.25 : 1;
    const reward = boss.reward * (1 + state.poneglyphs * 0.10) * opeMult;
    state.berries += reward;
    state.lifetimeBerries += reward;
    state.bossesDefeated++;

    const prevProg = state.islandBossProgress[state.islandIndex] || 0;
    if (selectedBossIndex + 1 > prevProg) {
      state.islandBossProgress[state.islandIndex] = selectedBossIndex + 1;
      if (selectedBossIndex + 1 < island.bosses.length) {
        selectedBossIndex++;
      }
    }

    playTone(784, 0.25, "triangle", 0.12);
    addLog(`⚔️ Victoire contre ${boss.name} ! +${formatNum(reward)} ฿ pillés !`);
    showToast(`🏆 ${boss.name} vaincu ! +${formatNum(reward)} ฿`);
    renderNavMap();
    renderBossSelector();
  } else {
    const penalty = Math.floor(state.berries * 0.2);
    state.berries = Math.max(0, state.berries - penalty);
    playTone(180, 0.25, "sawtooth", 0.1);
    addLog(`💀 Défaite contre ${boss.name} ! Tu perds 20% de tes Berries (-${formatNum(penalty)} ฿).`);
    showToast(`💀 Défaite contre ${boss.name} ! -${formatNum(penalty)} ฿ (-20%)`);
  }
  updateUI();
}

function updateBossUI() {
  document.getElementById("boss-hp-text").textContent = `${formatNum(bossFight.hp)} / ${formatNum(bossFight.maxHp)}`;
  document.getElementById("boss-timer").textContent = `${bossFight.timeLeft.toFixed(1)}s`;
  const pct = Math.max(0, (bossFight.hp / bossFight.maxHp) * 100);
  document.getElementById("boss-hp-bar").style.width = pct + "%";
}

// Prestige : Nouvelle Ère
document.getElementById("btn-prestige").addEventListener("click", () => {
  const gain = getPrestigeGain();
  if (gain <= 0) return;
  if (!confirm(`Lancer une Nouvelle Ère pour gagner ${gain} Ponéglyphe(s) (+${gain * 15}% permanents) ? Ta progression actuelle (Berries, équipage, îles) sera réinitialisée.`)) {
    return;
  }
  const newPoneglyphs = state.poneglyphs + gain;
  const totalClicks = state.totalClicks;
  const totalFruits = state.totalFruits;
  const bossesDefeated = state.bossesDefeated;
  state = createDefaultState();
  state.poneglyphs = newPoneglyphs;
  state.totalClicks = totalClicks;
  state.totalFruits = totalFruits;
  state.bossesDefeated = bossesDefeated;

  hakiCharge = 0;
  hakiActiveUntil = 0;
  frenzyActiveUntil = 0;
  selectedBossIndex = 0;
  addLog(`🌀 Nouvelle Ère lancée ! Tu possèdes maintenant ${state.poneglyphs} Ponéglyphe(s).`);
  showToast(`✨ +${gain} Ponéglyphe(s) déchiffré(s) !`);
  saveGame();
  renderNavMap();
  renderBossSelector();
  renderShop();
  updateUI();
});

function getPrestigeGain() {
  if (state.lifetimeBerries < 2000000) return 0;
  return Math.floor(Math.pow(state.lifetimeBerries / 2000000, 0.42));
}

// Fruits du Démon aléatoires
function spawnDevilFruit() {
  const container = document.getElementById("floating-events");
  const fruit = document.createElement("div");
  fruit.className = "devil-fruit-spawn";
  fruit.title = "Clique sur le Fruit du Démon !";
  fruit.innerHTML = `<img src="assets/devil_fruit.jpg" alt="Fruit du Démon" draggable="false" />`;

  const x = 80 + Math.random() * (window.innerWidth - 180);
  const y = 90 + Math.random() * (window.innerHeight - 200);
  fruit.style.left = x + "px";
  fruit.style.top = y + "px";

  fruit.addEventListener("click", () => {
    state.totalFruits++;
    playTone(920, 0.2, "sine", 0.12);
    if (Math.random() < 0.5) {
      frenzyActiveUntil = Date.now() + 12000;
      addLog("🍇 Fruit Gomu Gomu ! Frénésie x3 pendant 12 secondes !");
      showToast("🍇 Frénésie x3 pendant 12s !");
    } else {
      const bonus = Math.max(80, getBaseBps() * 15 + getBaseBpc() * 15);
      state.berries += bonus;
      state.lifetimeBerries += bonus;
      addLog(`🍇 Trésor du Fruit du Démon ! +${formatNum(bonus)} ฿ !`);
      showToast(`🍇 +${formatNum(bonus)} ฿ trouvés !`);
    }
    fruit.remove();
    updateUI();
  });

  container.appendChild(fruit);
  setTimeout(() => {
    if (fruit.parentNode) fruit.remove();
  }, 11000);
}

// Boutique & Onglets
document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".tab-content").forEach((c) => c.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById("tab-" + btn.dataset.tab).classList.add("active");
  });
});

function renderShop() {
  const crewList = document.getElementById("crew-list");
  crewList.innerHTML = "";
  renderShips();
  for (const c of CREW_DATA) {
    const count = state.crew[c.id] || 0;
    const cost = getCrewCost(c);
    const item = document.createElement("div");
    item.className = "shop-item" + (state.berries >= cost ? " affordable" : "");
    item.innerHTML = `
      <div class="shop-item-left">
        <div class="shop-icon">${c.icon}</div>
        <div>
          <div class="shop-title">${c.name} <span class="shop-count">x${count}</span></div>
          <div class="shop-meta">${c.role} • +${formatNum(c.bps * getGlobalMultiplier())} ฿/s</div>
        </div>
      </div>
      <button class="btn-buy" data-crew="${c.id}" ${state.berries < cost ? "disabled" : ""}>${formatNum(cost)} ฿</button>
    `;
    crewList.appendChild(item);
  }

  crewList.querySelectorAll("button[data-crew]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const c = CREW_DATA.find((x) => x.id === btn.dataset.crew);
      const cost = getCrewCost(c);
      if (state.berries < cost) return;
      state.berries -= cost;
      state.crew[c.id] = (state.crew[c.id] || 0) + 1;
      playTone(540, 0.08, "triangle", 0.08);
      addLog(`🏴‍☠️ ${c.name} rejoint l'équipage ! (Total : ${state.crew[c.id]})`);
      renderShop();
      updateUI();
    });
  });

  const upgList = document.getElementById("upgrades-list");
  upgList.innerHTML = "";
  renderDevilFruits();
  for (const u of UPGRADES_DATA) {
    const owned = !!state.upgrades[u.id];
    const item = document.createElement("div");
    item.className = "shop-item" + (!owned && state.berries >= u.cost ? " affordable" : "");
    item.innerHTML = `
      <div class="shop-item-left">
        <div class="shop-icon">${u.icon}</div>
        <div>
          <div class="shop-title">${u.name}</div>
          <div class="shop-meta">${u.desc}</div>
        </div>
      </div>
      <button class="btn-buy" data-upg="${u.id}" ${owned || state.berries < u.cost ? "disabled" : ""}>
        ${owned ? "Acquis ✓" : formatNum(u.cost) + " ฿"}
      </button>
    `;
    upgList.appendChild(item);
  }

  upgList.querySelectorAll("button[data-upg]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const u = UPGRADES_DATA.find((x) => x.id === btn.dataset.upg);
      if (state.upgrades[u.id] || state.berries < u.cost) return;
      state.berries -= u.cost;
      state.upgrades[u.id] = true;
      playTone(720, 0.12, "triangle", 0.1);
      addLog(`⚡ Amélioration débloquée : ${u.name} !`);
      showToast(`⚡ ${u.name} activé !`);
      renderShop();
      updateUI();
    });
  });

  renderAchievements();
}

function renderAchievements() {
  const list = document.getElementById("achievements-list");
  list.innerHTML = "";
  for (const a of ACHIEVEMENTS_DATA) {
    const unlocked = !!state.achievements[a.id];
    const el = document.createElement("div");
    el.className = "achievement-item" + (unlocked ? " unlocked" : "");
    el.innerHTML = `
      <div class="shop-icon">${a.icon}</div>
      <div>
        <div class="shop-title">${a.name} ${unlocked ? "✓" : ""}</div>
        <div class="shop-meta">${a.desc}</div>
      </div>
    `;
    list.appendChild(el);
  }
}

function checkAchievements() {
  let changed = false;
  for (const a of ACHIEVEMENTS_DATA) {
    if (!state.achievements[a.id] && a.check(state)) {
      state.achievements[a.id] = true;
      changed = true;
      showToast(`🏆 Succès débloqué : ${a.name} !`);
      addLog(`🏆 Succès débloqué : ${a.name}`);
    }
  }
  if (changed) renderAchievements();
}

function renderNavMap() {
  const mapEl = document.getElementById("grandline-map");
  if (!mapEl) return;
  mapEl.innerHTML = "";
  document.getElementById("nav-map-progress").textContent = `${state.islandIndex + 1} / ${ISLANDS.length} îles`;

  ISLANDS.forEach((island, idx) => {
    const node = document.createElement("div");
    let statusClass = "locked";
    if (idx < state.islandIndex) statusClass = "visited";
    else if (idx === state.islandIndex) statusClass = "current";
    else if (idx === state.islandIndex + 1) statusClass = "next";

    const defeatedCount = state.islandBossProgress[idx] || 0;
    const bossNames = island.bosses.map((b) => b.name).join(", ");
    node.className = `map-node ${statusClass}`;
    node.title = `${island.name} (${island.sea}) — x${island.mult} • Boss (${defeatedCount}/${island.bosses.length}) : ${bossNames}`;
    node.innerHTML = `
      <div class="map-dot">
        <span>${statusClass === "locked" ? "🔒" : island.icon}</span>
        ${statusClass === "current" ? `<span class="map-ship" title="Tu es ici !">${getActiveShip().icon}</span>` : ""}
      </div>
      <span class="map-label">${island.name}</span>
    `;

    node.addEventListener("click", () => {
      const costInfo = idx === 0 ? "Départ" : `${formatNum(island.cost)} ฿`;
      showToast(`${island.icon} ${island.name} (${island.sea}) • x${island.mult} • Boss : ${bossNames} (${costInfo})`);
    });

    mapEl.appendChild(node);
  });
}

function renderBossSelector() {
  const container = document.getElementById("boss-selector");
  if (!container) return;
  const island = ISLANDS[state.islandIndex];
  const unlockedCount = Math.min(island.bosses.length, (state.islandBossProgress[state.islandIndex] || 0) + 1);
  if (selectedBossIndex >= unlockedCount) selectedBossIndex = unlockedCount - 1;

  container.innerHTML = "";
  island.bosses.forEach((b, idx) => {
    const btn = document.createElement("button");
    const isDefeated = idx < (state.islandBossProgress[state.islandIndex] || 0);
    const isLocked = idx >= unlockedCount;
    btn.className = "boss-pill" + (idx === selectedBossIndex ? " active" : "") + (isDefeated ? " defeated" : "");
    btn.disabled = isLocked || bossFight.active;
    btn.textContent = `${isLocked ? "🔒 " : ""}${b.isLogia ? "🌀 " : ""}${b.name}${isDefeated ? " ✓" : ""}`;
    btn.addEventListener("click", () => {
      if (bossFight.active || isLocked) return;
      selectedBossIndex = idx;
      renderBossSelector();
      updateUI();
    });
    container.appendChild(btn);
  });
}

function getRankTitle() {
  let title = RANKS[0].title;
  for (const r of RANKS) {
    if (state.lifetimeBerries >= r.bounty) title = r.title;
  }
  return title;
}

function updateUI() {
  document.getElementById("berries-display").textContent = formatNum(state.berries);
  document.getElementById("bps-display").textContent = formatNum(getBaseBps());
  document.getElementById("bpc-display").textContent = formatNum(getBaseBpc());
  document.getElementById("bounty-value").textContent = formatNum(state.lifetimeBerries) + " ฿";
  document.getElementById("pirate-rank").textContent = getRankTitle();
  document.getElementById("poneglyph-count").textContent = `${state.poneglyphs} (+${state.poneglyphs * 10}%)`;

  document.getElementById("total-clicks").textContent = formatNum(state.totalClicks);
  document.getElementById("total-crits").textContent = formatNum(state.totalCrits);
  document.getElementById("total-fruits").textContent = formatNum(state.totalFruits);

  // Haki bar
  const now = Date.now();
  const hakiBar = document.getElementById("haki-bar");
  const hakiStatus = document.getElementById("haki-status");
  if (now < hakiActiveUntil) {
    const rem = ((hakiActiveUntil - now) / 1000).toFixed(1);
    hakiBar.style.width = ((hakiActiveUntil - now) / 8000) * 100 + "%";
    hakiStatus.textContent = `ACTIF x2 (${rem}s)`;
  } else {
    hakiBar.style.width = hakiCharge + "%";
    hakiStatus.textContent = `${hakiCharge}%`;
  }

  // Active buffs
  const buffsEl = document.getElementById("active-buffs");
  buffsEl.innerHTML = "";
  if (now < hakiActiveUntil) {
    buffsEl.innerHTML += `<span class="buff-badge">🔥 Haki x2</span>`;
  }
  if (now < frenzyActiveUntil) {
    const rem = Math.ceil((frenzyActiveUntil - now) / 1000);
    buffsEl.innerHTML += `<span class="buff-badge">🍇 Fruit x3 (${rem}s)</span>`;
  }
  if (now < asuraActiveUntil) {
    const rem = Math.ceil((asuraActiveUntil - now) / 1000);
    buffsEl.innerHTML += `<span class="buff-badge">⚔️ Asura 100% Crit (${rem}s)</span>`;
  }
  if (myAlliance) {
    buffsEl.innerHTML += `<span class="buff-badge">🤝 ${escapeHtml(myAlliance)} (+10%)</span>`;
  }

  // Cooldowns des compétences actives
  updateSkillButtons(now);

  // Île & Thème visuel par mer
  const island = ISLANDS[state.islandIndex];
  document.body.setAttribute("data-sea", island.sea);
  document.getElementById("island-sea").textContent = island.sea;
  document.getElementById("island-name").textContent = island.name;
  document.getElementById("island-desc").textContent = island.desc;
  document.getElementById("island-multiplier").textContent = `Multiplicateur : x${island.mult.toFixed(1)}`;

  const nextIsland = ISLANDS[state.islandIndex + 1];
  const travelBtn = document.getElementById("btn-travel");
  const defeatedOnIsland = state.islandBossProgress[state.islandIndex] || 0;
  const totalBossesOnIsland = island.bosses.length;
  const allBossesDefeated = defeatedOnIsland >= totalBossesOnIsland;

  if (nextIsland) {
    document.getElementById("next-island-name").textContent = nextIsland.name;
    document.getElementById("next-island-cost").textContent = formatNum(nextIsland.cost) + " ฿";
    travelBtn.disabled = state.berries < nextIsland.cost || !allBossesDefeated;
    if (!allBossesDefeated) {
      travelBtn.textContent = `🔒 Bats tous les boss (${defeatedOnIsland}/${totalBossesOnIsland})`;
    } else {
      travelBtn.textContent = "⛵ Hisser les voiles";
    }
  } else {
    document.getElementById("next-island-name").textContent = "Roi des Pirates !";
    document.getElementById("next-island-cost").textContent = "MAX";
    travelBtn.disabled = true;
    travelBtn.textContent = "👑 Laugh Tale conquise";
  }

  // Boss info
  const currentBoss = getCurrentBoss();
  document.getElementById("boss-name").textContent = currentBoss.name + (currentBoss.isLogia ? " (🌀 Logia)" : "");
  document.getElementById("boss-reward").textContent = `Récompense : ${formatNum(currentBoss.reward * (1 + state.poneglyphs * 0.15))} ฿`;
  const startBossBtn = document.getElementById("btn-start-boss");
  if (currentBoss.isLogia && !state.upgrades.haki_arm) {
    startBossBtn.disabled = true;
    startBossBtn.textContent = "🖤 Requiert Haki de l'Armement";
  } else {
    startBossBtn.disabled = false;
    startBossBtn.textContent = "⚔️ Défier le Boss";
  }

  // Prestige
  const pGain = getPrestigeGain();
  document.getElementById("prestige-gain").textContent = pGain;
  document.getElementById("btn-prestige").disabled = pGain <= 0;

  // Rafraîchir les boutons d'achat sans tout reconstruire inutilement
  document.querySelectorAll("button[data-crew]").forEach((btn) => {
    const c = CREW_DATA.find((x) => x.id === btn.dataset.crew);
    const cost = getCrewCost(c);
    btn.disabled = state.berries < cost;
    btn.closest(".shop-item").classList.toggle("affordable", state.berries >= cost);
  });
  document.querySelectorAll("button[data-upg]").forEach((btn) => {
    const u = UPGRADES_DATA.find((x) => x.id === btn.dataset.upg);
    const owned = !!state.upgrades[u.id];
    btn.disabled = owned || state.berries < u.cost;
    btn.closest(".shop-item").classList.toggle("affordable", !owned && state.berries >= u.cost);
  });
}

// Sauvegarde & Gains Hors-Ligne
function saveGame() {
  state.lastSavedAt = Date.now();
  localStorage.setItem(SAVE_KEY, JSON.stringify(state));
}

function loadGame() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      state = { ...createDefaultState(), ...parsed };
      if (!state.ownedShips) state.ownedShips = { barque: true };
      if (!state.activeShip) state.activeShip = "barque";
      if (state.lastSavedAt) {
        const elapsedSec = Math.min(8 * 3600, Math.floor((Date.now() - state.lastSavedAt) / 1000));
        if (elapsedSec >= 30) {
          const offlineGain = Math.floor((getBaseBps() * 0.5) * elapsedSec);
          if (offlineGain > 0) {
            state.berries += offlineGain;
            state.lifetimeBerries += offlineGain;
            setTimeout(() => {
              showToast(`💤 Gains hors-ligne (${Math.floor(elapsedSec / 60)} min) : +${formatNum(offlineGain)} ฿ !`);
              addLog(`💤 Ton équipage a amassé +${formatNum(offlineGain)} ฿ pendant ton absence !`);
            }, 600);
          }
        }
      }
    }
  } catch {}
}

document.getElementById("btn-save").addEventListener("click", () => {
  saveGame();
  showToast("💾 Partie sauvegardée !");
});

document.getElementById("btn-reset").addEventListener("click", () => {
  if (!confirm("Effacer toute ta progression et recommencer à zéro ?")) return;
  localStorage.removeItem(SAVE_KEY);
  state = createDefaultState();
  hakiCharge = 0;
  hakiActiveUntil = 0;
  frenzyActiveUntil = 0;
  selectedBossIndex = 0;
  renderNavMap();
  renderBossSelector();
  renderShop();
  updateUI();
  addLog("🔄 Nouvelle aventure commencée !");
});

document.getElementById("btn-sound").addEventListener("click", (e) => {
  soundEnabled = !soundEnabled;
  e.currentTarget.textContent = soundEnabled ? "🔊" : "🔇";
});

// Boucle de jeu (10 ticks / seconde)
setInterval(() => {
  const gain = getBaseBps() / 10;
  if (gain > 0) {
    state.berries += gain;
    state.lifetimeBerries += gain;
  }
  checkAchievements();
  updateUI();
}, 100);

// Sauvegarde auto toutes les 5s
setInterval(saveGame, 5000);

// Apparition périodique de Fruits du Démon (toutes les 50s)
setInterval(() => {
  if (Math.random() < 0.7) spawnDevilFruit();
}, 50000);

// Initialisation
loadGame();
renderNavMap();
renderBossSelector();
renderShop();
updateCorridaHeader();
updateUI();
addLog("🏴‍☠️ À l'abordage ! Clique sur le coffre pour amasser des Berries !");

// ==========================================
// FRUITS PERMANENTS, COMPÉTENCES, WANTED & DEN DEN MUSHI
// ==========================================
function playSeaFanfare(sea) {
  const notes = {
    "East Blue": [523, 659],
    "Entrée de Grand Line": [554, 698],
    "Grand Line": [587, 740],
    "Île Céleste": [659, 880],
    "Île Judiciaire": [494, 659],
    "Triangle de Florian": [392, 466, 587],
    "Quartier Général": [440, 587, 740],
    "Fonds Marins": [349, 440, 523],
    "Mer de Feu & Glace": [415, 554, 659],
    "Nouveau Monde": [440, 554, 659],
    "Île du Futur": [587, 784, 987],
    "Fin de Grand Line": [523, 659, 784, 1046]
  };
  const seq = notes[sea] || [523, 659];
  seq.forEach((f, i) => setTimeout(() => playTone(f, 0.16, "triangle", 0.1), i * 110));
}

function renderDevilFruits() {
  const container = document.getElementById("df-list");
  const label = document.getElementById("df-equipped-label");
  if (!container || !label) return;

  const active = PERMANENT_FRUITS.find((f) => f.id === state.activeFruit);
  label.textContent = active ? `${active.icon} ${active.name}` : "Aucun";
  container.innerHTML = "";

  PERMANENT_FRUITS.forEach((f) => {
    const owned = !!state.ownedFruits[f.id];
    const isEquipped = state.activeFruit === f.id;
    const btn = document.createElement("button");
    btn.className = "df-btn" + (isEquipped ? " active" : "");
    btn.disabled = !owned && state.berries < f.cost;
    btn.innerHTML = `
      <div><strong>${f.icon} ${f.name}</strong></div>
      <div class="shop-meta">${f.desc}</div>
      <div style="margin-top:4px;color:var(--gold);font-weight:700;">
        ${isEquipped ? "Équipé ✓" : owned ? "Équiper" : formatNum(f.cost) + " ฿"}
      </div>
    `;
    btn.addEventListener("click", () => {
      if (!state.ownedFruits[f.id]) {
        if (state.berries < f.cost) return;
        state.berries -= f.cost;
        state.ownedFruits[f.id] = true;
        addLog(`🍇 Tu as mangé le ${f.name} !`);
        showToast(`🍇 ${f.name} débloqué !`);
      }
      state.activeFruit = f.id;
      playTone(760, 0.14, "sine", 0.1);
      renderDevilFruits();
      updateUI();
    });
    container.appendChild(btn);
  });
}

function updateSkillButtons(now) {
  const defs = [
    { id: "skill-redhawk", key: "redhawk", label: "🔥 Red Hawk" },
    { id: "skill-asura", key: "asura", label: "⚔️ Asura" },
    { id: "skill-clima", key: "clima", label: "🌩️ Orage" }
  ];
  defs.forEach((d) => {
    const btn = document.getElementById(d.id);
    if (!btn) return;
    const rem = Math.ceil((skillCooldowns[d.key] - now) / 1000);
    if (rem > 0) {
      btn.disabled = true;
      btn.textContent = `${d.label} (${rem}s)`;
    } else {
      btn.disabled = false;
      btn.textContent = d.label;
    }
  });
}

document.getElementById("skill-redhawk")?.addEventListener("click", () => {
  const now = Date.now();
  if (now < skillCooldowns.redhawk) return;
  skillCooldowns.redhawk = now + 25000;
  playTone(620, 0.2, "sawtooth", 0.1);
  if (bossFight.active) {
    const dmg = Math.max(50, getBaseBpc() * getBossDamageMultiplier() * 6);
    bossFight.hp = Math.max(0, bossFight.hp - dmg);
    showToast(`🔥 RED HAWK ! -${formatNum(dmg)} PV au Boss !`);
    if (bossFight.hp <= 0) endBossFight(true);
    else updateBossUI();
  } else {
    const gain = getBaseBpc() * 20;
    state.berries += gain;
    state.lifetimeBerries += gain;
    showToast(`🔥 RED HAWK ! +${formatNum(gain)} ฿ !`);
  }
  updateUI();
});

document.getElementById("skill-asura")?.addEventListener("click", () => {
  const now = Date.now();
  if (now < skillCooldowns.asura) return;
  skillCooldowns.asura = now + 35000;
  asuraActiveUntil = now + 6000;
  playTone(840, 0.18, "triangle", 0.1);
  showToast("⚔️ ASURA ! 100% Coups Critiques pendant 6s !");
  updateUI();
});

document.getElementById("skill-clima")?.addEventListener("click", () => {
  const now = Date.now();
  if (now < skillCooldowns.clima) return;
  skillCooldowns.clima = now + 40000;
  const gain = Math.max(100, getBaseBps() * 15 + getBaseBpc() * 15);
  state.berries += gain;
  state.lifetimeBerries += gain;
  playTone(700, 0.2, "sine", 0.1);
  showToast(`🌩️ ORAGE DE BERRIES ! +${formatNum(gain)} ฿ !`);
  updateUI();
});

function spawnDenDenMushi() {
  const container = document.getElementById("floating-events");
  const snail = document.createElement("div");
  snail.className = "devil-fruit-spawn";
  snail.style.borderColor = "var(--gold)";
  snail.title = "Den Den Mushi Doré ! Clique vite !";
  snail.innerHTML = `<span style="font-size:2rem;">🐌</span>`;

  snail.style.left = (80 + Math.random() * (window.innerWidth - 180)) + "px";
  snail.style.top = (90 + Math.random() * (window.innerHeight - 200)) + "px";

  snail.addEventListener("click", () => {
    const bonus = Math.max(250, getBaseBps() * 25 + getBaseBpc() * 25);
    state.berries += bonus;
    state.lifetimeBerries += bonus;
    playTone(980, 0.2, "triangle", 0.12);
    addLog(`🐌 Den Den Mushi Doré ! Trésor caché : +${formatNum(bonus)} ฿ !`);
    showToast(`🐌 Den Den Mushi Doré : +${formatNum(bonus)} ฿ !`);
    snail.remove();
    updateUI();
  });

  container.appendChild(snail);
  setTimeout(() => { if (snail.parentNode) snail.remove(); }, 9000);
}

setInterval(() => {
  if (Math.random() < 0.6) spawnDenDenMushi();
}, 75000);

function openWantedModal(info) {
  document.getElementById("wanted-name").textContent = info.name;
  document.getElementById("wanted-rank").textContent = info.rank;
  document.getElementById("wanted-bounty").textContent = `฿ ${formatNum(info.bounty)} -`;
  document.getElementById("wanted-extra").textContent =
    `Fruit : ${info.fruit || "Aucun"} • Victoires PvP : ${info.pvpWins || 0}`;
  document.getElementById("wanted-modal").classList.remove("hidden");
}

document.getElementById("btn-wanted")?.addEventListener("click", () => {
  const active = PERMANENT_FRUITS.find((f) => f.id === state.activeFruit);
  openWantedModal({
    name: playerName,
    rank: getRankTitle(),
    bounty: state.lifetimeBerries,
    fruit: active ? active.name : "Aucun",
    pvpWins: state.pvpWins || 0
  });
});

document.getElementById("btn-close-wanted")?.addEventListener("click", () => {
  document.getElementById("wanted-modal").classList.add("hidden");
});

// ==========================================
// NAVIRES, HAKI FX, MARINE, ALBUM & CORRIDA
// ==========================================
function triggerHakiEffect() {
  const stage = document.getElementById("click-stage");
  if (!stage) return;
  stage.classList.remove("haki-shake");
  void stage.offsetWidth;
  stage.classList.add("haki-shake");
}

function renderShips() {
  const container = document.getElementById("ships-list");
  const label = document.getElementById("ship-equipped-label");
  if (!container || !label) return;
  const active = getActiveShip();
  label.textContent = `${active.icon} ${active.name}`;
  container.innerHTML = "";

  SHIPS_DATA.forEach((s) => {
    const owned = !!state.ownedShips[s.id];
    const isEquipped = state.activeShip === s.id;
    const btn = document.createElement("button");
    btn.className = "df-btn" + (isEquipped ? " active" : "");
    btn.disabled = !owned && state.berries < s.cost;
    btn.innerHTML = `
      <div><strong>${s.icon} ${s.name}</strong></div>
      <div class="shop-meta">${s.desc}</div>
      <div style="margin-top:4px;color:var(--ocean);font-weight:700;">
        ${isEquipped ? "Équipé ✓" : owned ? "Équiper" : formatNum(s.cost) + " ฿"}
      </div>
    `;
    btn.addEventListener("click", () => {
      if (!state.ownedShips[s.id]) {
        if (state.berries < s.cost) return;
        state.berries -= s.cost;
        state.ownedShips[s.id] = true;
        addLog(`🚢 Nouveau navire acheté : ${s.name} !`);
        showToast(`🚢 ${s.name} rejoint ta flotte !`);
      }
      state.activeShip = s.id;
      playTone(580, 0.14, "triangle", 0.1);
      renderShips();
      renderNavMap();
      updateUI();
    });
    container.appendChild(btn);
  });
}

function spawnMarineShip() {
  const container = document.getElementById("floating-events");
  const ship = document.createElement("div");
  ship.className = "marine-ship-spawn";
  let hp = 3;
  ship.innerHTML = `<span style="font-size:1.7rem;">🚢</span><span style="font-size:0.7rem;font-weight:800;">MARINE (3)</span>`;
  ship.style.left = (80 + Math.random() * (window.innerWidth - 180)) + "px";
  ship.style.top = (90 + Math.random() * (window.innerHeight - 200)) + "px";

  let sunk = false;
  ship.addEventListener("click", () => {
    hp--;
    playTone(320, 0.08, "square", 0.08);
    if (hp <= 0) {
      sunk = true;
      const reward = Math.max(200, getBaseBps() * 20 + getBaseBpc() * 20);
      state.berries += reward;
      state.lifetimeBerries += reward;
      triggerHakiEffect();
      showToast(`💥 Navire de la Marine coulé ! +${formatNum(reward)} ฿ !`);
      addLog(`💥 Navire de la Marine coulé ! +${formatNum(reward)} ฿`);
      ship.remove();
      updateUI();
    } else {
      ship.innerHTML = `<span style="font-size:1.7rem;">🚢</span><span style="font-size:0.7rem;font-weight:800;">MARINE (${hp})</span>`;
    }
  });

  container.appendChild(ship);
  setTimeout(() => {
    if (!sunk && ship.parentNode) {
      ship.remove();
      const stolen = Math.floor(state.berries * 0.05);
      if (stolen > 0) {
        state.berries = Math.max(0, state.berries - stolen);
        showToast(`⚓ La Marine t'a pillé -${formatNum(stolen)} ฿ !`);
        addLog(`⚓ Navire de la Marine enfui (-${formatNum(stolen)} ฿).`);
        updateUI();
      }
    }
  }, 10000);
}

setInterval(() => {
  if (Math.random() < 0.5) spawnMarineShip();
}, 90000);

function renderAlbum() {
  const list = document.getElementById("album-list");
  if (!list) return;
  list.innerHTML = "";
  ISLANDS.forEach((isl, idx) => {
    const prog = state.islandBossProgress[idx] || 0;
    const cleared = prog >= isl.bosses.length;
    const div = document.createElement("div");
    div.className = "album-island" + (cleared ? " cleared" : "");
    const bossesHtml = isl.bosses.map((b, bIdx) => {
      const done = bIdx < prog;
      return `<div>${done ? "✅" : "🔒"} ${b.name} ${b.isLogia ? "🌀" : ""}</div>`;
    }).join("");
    div.innerHTML = `
      <div><strong>${isl.icon} ${isl.name}</strong> (${prog}/${isl.bosses.length}) ${cleared ? "✨ +5% BPS" : ""}</div>
      <div style="margin-top:6px;color:var(--text-muted);">${bossesHtml}</div>
    `;
    list.appendChild(div);
  });
}

document.getElementById("btn-album")?.addEventListener("click", () => {
  renderAlbum();
  document.getElementById("album-modal").classList.remove("hidden");
});

document.getElementById("btn-close-album")?.addEventListener("click", () => {
  document.getElementById("album-modal").classList.add("hidden");
});

// Arène Corrida (Vagues infinies)
const CORRIDA_FIGHTERS = [
  { name: "Rebecca", baseHp: 200 },
  { name: "Bartolomeo", baseHp: 500 },
  { name: "Cavendish", baseHp: 1200 },
  { name: "Don Chinjao", baseHp: 3000 },
  { name: "Sabo (Flamme)", baseHp: 8000 }
];
let corridaFight = { active: false, hp: 0, maxHp: 0, timeLeft: 0, timer: null };

function updateCorridaHeader() {
  const streak = state.corridaStreak || 0;
  const f = CORRIDA_FIGHTERS[streak % CORRIDA_FIGHTERS.length];
  const titleEl = document.getElementById("corrida-title");
  const streakEl = document.getElementById("corrida-streak");
  if (titleEl) titleEl.textContent = `Vague ${streak + 1} — ${f.name}`;
  if (streakEl) streakEl.textContent = `Série : ${streak}`;
}

document.getElementById("btn-start-corrida")?.addEventListener("click", () => {
  if (corridaFight.active) return;
  const streak = state.corridaStreak || 0;
  const f = CORRIDA_FIGHTERS[streak % CORRIDA_FIGHTERS.length];
  const mult = Math.pow(1.8, streak);
  corridaFight.active = true;
  corridaFight.maxHp = Math.floor(f.baseHp * mult);
  corridaFight.hp = corridaFight.maxHp;
  corridaFight.timeLeft = 10.0;

  document.getElementById("corrida-idle-view").classList.add("hidden");
  document.getElementById("corrida-fight-view").classList.remove("hidden");
  updateCorridaUI();

  corridaFight.timer = setInterval(() => {
    corridaFight.timeLeft -= 0.1;
    if (corridaFight.timeLeft <= 0) {
      clearInterval(corridaFight.timer);
      corridaFight.active = false;
      state.corridaStreak = 0;
      document.getElementById("corrida-fight-view").classList.add("hidden");
      document.getElementById("corrida-idle-view").classList.remove("hidden");
      showToast("🏟️ Éliminé de l'Arène Corrida ! Série remise à 0.");
      updateCorridaHeader();
    } else {
      updateCorridaUI();
    }
  }, 100);
});

document.getElementById("btn-hit-corrida")?.addEventListener("click", (e) => {
  if (!corridaFight.active) return;
  const dmg = Math.max(10, getBaseBpc() * getBossDamageMultiplier());
  corridaFight.hp = Math.max(0, corridaFight.hp - dmg);
  playTone(390 + Math.random() * 100, 0.05, "square", 0.07);
  spawnFloatingText(e.clientX, e.clientY - 10, `-${formatNum(dmg)} PV`, true);

  if (corridaFight.hp <= 0) {
    clearInterval(corridaFight.timer);
    corridaFight.active = false;
    state.corridaStreak = (state.corridaStreak || 0) + 1;
    const reward = Math.max(120, Math.floor(corridaFight.maxHp * 0.6));
    state.berries += reward;
    state.lifetimeBerries += reward;
    triggerHakiEffect();
    document.getElementById("corrida-fight-view").classList.add("hidden");
    document.getElementById("corrida-idle-view").classList.remove("hidden");
    showToast(`🏟️ Vague ${state.corridaStreak} gagnée ! +${formatNum(reward)} ฿ !`);
    addLog(`🏟️ Arène Corrida : Vague ${state.corridaStreak} remportée (+${formatNum(reward)} ฿) !`);
    updateCorridaHeader();
    updateUI();
  } else {
    updateCorridaUI();
  }
});

function updateCorridaUI() {
  document.getElementById("corrida-hp-text").textContent = `${formatNum(corridaFight.hp)} / ${formatNum(corridaFight.maxHp)}`;
  document.getElementById("corrida-timer").textContent = `${corridaFight.timeLeft.toFixed(1)}s`;
  document.getElementById("corrida-hp-bar").style.width = `${Math.max(0, (corridaFight.hp / corridaFight.maxHp) * 100)}%`;
}

// ==========================================
// MULTIJOUEUR, RAID, ALLIANCES & PVP (WebSocket)
// ==========================================
const NAME_KEY = "one_piece_clicker_name";
let socket = null;
let myPlayerId = null;
let pendingChallengerId = null;
let pendingChallengeBet = 0;
let activePvpDuelId = null;
let playerName = localStorage.getItem(NAME_KEY) || "Chapeau de Paille";

const nameInput = document.getElementById("input-player-name");
if (nameInput) nameInput.value = playerName;

function getWsUrl() {
  if (window.location.protocol === "http:" || window.location.protocol === "https:") {
    const proto = window.location.protocol === "https:" ? "wss:" : "ws:";
    return `${proto}//${window.location.host}`;
  }
  return "ws://localhost:3000";
}

function setMultiStatus(online) {
  const el = document.getElementById("multi-status");
  if (!el) return;
  el.textContent = online ? "🟢 En ligne" : "🔴 Hors-ligne";
  el.className = "multi-status " + (online ? "online" : "offline");
}

function sendWs(payload) {
  if (socket && socket.readyState === WebSocket.OPEN) {
    socket.send(JSON.stringify(payload));
  }
}

function syncProfileToServer() {
  const active = PERMANENT_FRUITS.find((f) => f.id === state.activeFruit);
  sendWs({
    type: "update_profile",
    name: playerName,
    bounty: Math.floor(state.lifetimeBerries),
    rank: getRankTitle(),
    island: ISLANDS[state.islandIndex].name,
    fruit: active ? active.name : "Aucun"
  });
}

function appendChatLine(sender, text) {
  const log = document.getElementById("multi-chat-log");
  if (!log) return;
  const div = document.createElement("div");
  div.innerHTML = `<strong style="color: var(--gold)">${escapeHtml(sender)} :</strong> ${escapeHtml(text)}`;
  log.appendChild(div);
  log.scrollTop = log.scrollHeight;
  while (log.children.length > 40) log.removeChild(log.firstChild);
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
}

function getSelectedBet() {
  const val = document.getElementById("select-pvp-bet")?.value || "15pct";
  if (val === "15pct") return Math.floor(state.berries * 0.15);
  return Math.min(Math.floor(state.berries), Number(val) || 0);
}

function renderOnlinePlayers(list) {
  const container = document.getElementById("multi-players-list");
  if (!container) return;
  container.innerHTML = "";

  list.forEach((p, idx) => {
    const isMe = p.id === myPlayerId;
    const row = document.createElement("div");
    row.className = "multi-player-row" + (isMe ? " me" : "");
    row.innerHTML = `
      <div style="cursor:pointer" data-wanted-idx="${idx}" title="Voir l'affiche Wanted">
        <div><strong>#${idx + 1} ${escapeHtml(p.name)}</strong> ${p.alliance ? `[${escapeHtml(p.alliance)}]` : ""} ${isMe ? "(Toi)" : ""}</div>
        <div class="shop-meta">${escapeHtml(p.rank)} • ${escapeHtml(p.island)} • ${formatNum(p.bounty)} ฿</div>
      </div>
      ${isMe ? "" : `
        <div style="display:flex;gap:4px;">
          <button class="btn-small" data-gift="${p.id}" title="Offrir 10% de tes Berries (min 100 ฿)">🎁</button>
          <button class="btn-buy" data-challenge="${p.id}" ${p.inDuel || activePvpDuelId ? "disabled" : ""}>${p.inDuel ? "En duel" : "⚔️ Défier"}</button>
        </div>`}
    `;
    row.querySelector("[data-wanted-idx]").addEventListener("click", () => openWantedModal(p));
    container.appendChild(row);
  });

  container.querySelectorAll("button[data-gift]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = Number(btn.dataset.gift);
      const gift = Math.min(Math.floor(state.berries), Math.max(100, Math.floor(state.berries * 0.1)));
      if (gift <= 0 || state.berries < gift) {
        showToast("Pas assez de Berries pour offrir un cadeau !");
        return;
      }
      state.berries -= gift;
      sendWs({ type: "send_gift", targetId, amount: gift });
      showToast(`🎁 Cadeau de ${formatNum(gift)} ฿ envoyé !`);
      updateUI();
    });
  });

  container.querySelectorAll("button[data-challenge]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = Number(btn.dataset.challenge);
      const bet = getSelectedBet();
      sendWs({ type: "challenge", targetId, bet });
      showToast(`⚔️ Défi PvP envoyé (Mise : ${formatNum(bet)} ฿) !`);
    });
  });
}

function renderPersistentLeaderboard(list) {
  const container = document.getElementById("persistent-leaderboard");
  if (!container || !Array.isArray(list)) return;
  container.innerHTML = "";
  list.forEach((p, idx) => {
    const row = document.createElement("div");
    row.className = "multi-player-row";
    row.style.cursor = "pointer";
    row.innerHTML = `
      <div><strong>#${idx + 1} ${escapeHtml(p.name)}</strong> ${p.alliance ? `[${escapeHtml(p.alliance)}]` : ""}</div>
      <div class="shop-meta">${formatNum(p.bounty)} ฿ • 🏆 ${p.pvpWins || 0}</div>
    `;
    row.addEventListener("click", () => openWantedModal(p));
    container.appendChild(row);
  });
}

function renderAlliances(list) {
  const container = document.getElementById("multi-alliances-list");
  if (!container || !Array.isArray(list)) return;
  container.innerHTML = "";
  list.forEach((a) => {
    const row = document.createElement("div");
    row.className = "multi-player-row" + (myAlliance === a.name ? " me" : "");
    row.innerHTML = `
      <div>
        <div><strong>🏴‍☠️ ${escapeHtml(a.name)}</strong> (${a.count} membre${a.count > 1 ? "s" : ""})</div>
        <div class="shop-meta">Prime totale : ${formatNum(a.totalBounty)} ฿</div>
      </div>
      <button class="btn-buy" data-join-all="${escapeHtml(a.name)}" ${myAlliance === a.name ? "disabled" : ""}>${myAlliance === a.name ? "Membre ✓" : "Rejoindre"}</button>
    `;
    container.appendChild(row);
  });

  container.querySelectorAll("button[data-join-all]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const aName = btn.dataset.joinAll;
      myAlliance = aName;
      sendWs({ type: "alliance_join", name: aName });
      showToast(`🤝 Tu as rejoint l'alliance ${aName} (+10% BPS) !`);
    });
  });
}

function connectMulti() {
  if (socket && (socket.readyState === WebSocket.OPEN || socket.readyState === WebSocket.CONNECTING)) {
    return;
  }
  try {
    socket = new WebSocket(getWsUrl());
  } catch {
    setMultiStatus(false);
    return;
  }

  socket.addEventListener("open", () => {
    setMultiStatus(true);
    syncProfileToServer();
    appendChatLine("🧭 Système", "Connecté au serveur Grand Line !");
  });

  socket.addEventListener("close", () => {
    setMultiStatus(false);
    activePvpDuelId = null;
    document.getElementById("pvp-arena")?.classList.add("hidden");
  });

  socket.addEventListener("error", () => setMultiStatus(false));

  socket.addEventListener("message", (ev) => {
    let msg;
    try {
      msg = JSON.parse(ev.data);
    } catch {
      return;
    }

    if (msg.type === "welcome") {
      myPlayerId = msg.id;
      syncProfileToServer();
    } else if (msg.type === "players_update") {
      renderOnlinePlayers(msg.players);
      renderPersistentLeaderboard(msg.topLeaderboard);
    } else if (msg.type === "alliances_update") {
      renderAlliances(msg.alliances);
    } else if (msg.type === "chat") {
      appendChatLine(msg.sender, msg.text);
    } else if (msg.type === "error") {
      showToast("⚠️ " + msg.message);
    } else if (msg.type === "gift_received") {
      state.berries += msg.amount;
      state.lifetimeBerries += msg.amount;
      playTone(880, 0.2, "sine", 0.12);
      showToast(`🎁 ${msg.fromName} t'a offert +${formatNum(msg.amount)} ฿ !`);
      addLog(`🎁 Cadeau reçu de ${msg.fromName} : +${formatNum(msg.amount)} ฿`);
      updateUI();
    } else if (msg.type === "challenge_received") {
      pendingChallengerId = msg.fromId;
      pendingChallengeBet = msg.bet || 0;
      document.getElementById("pvp-invite-text").textContent =
        `⚔️ ${msg.fromName} (${formatNum(msg.fromBounty)} ฿) te défie ! Mise : ${formatNum(pendingChallengeBet)} ฿`;
      document.getElementById("pvp-invite-box").classList.remove("hidden");
      showToast(`⚔️ Défi PvP reçu de ${msg.fromName} !`);
      playTone(640, 0.18, "triangle", 0.1);
    } else if (msg.type === "challenge_declined") {
      showToast(`✖️ ${msg.byName} a refusé ton défi.`);
    } else if (msg.type === "duel_start") {
      activePvpDuelId = msg.duelId;
      document.getElementById("pvp-invite-box").classList.add("hidden");
      document.getElementById("pvp-opp-name").textContent = msg.opponentName;
      document.getElementById("pvp-my-score").textContent = "0";
      document.getElementById("pvp-opp-score").textContent = "0";
      document.getElementById("pvp-timer").textContent = "10.0s";
      document.getElementById("pvp-bar").style.width = "50%";
      document.getElementById("pvp-arena").classList.remove("hidden");
      showToast(`⚔️ Duel PvP lancé contre ${msg.opponentName} !`);
    } else if (msg.type === "duel_state") {
      document.getElementById("pvp-my-score").textContent = formatNum(msg.myScore);
      document.getElementById("pvp-opp-score").textContent = formatNum(msg.oppScore);
      document.getElementById("pvp-timer").textContent = `${msg.timeLeft.toFixed(1)}s`;
      const total = msg.myScore + msg.oppScore;
      document.getElementById("pvp-bar").style.width = (total > 0 ? (msg.myScore / total) * 100 : 50) + "%";
    } else if (msg.type === "duel_end") {
      activePvpDuelId = null;
      document.getElementById("pvp-arena").classList.add("hidden");
      const opeMult = state.activeFruit === "ope" ? 1.25 : 1;
      const baseStake = msg.bet > 0 ? msg.bet : Math.max(500, Math.floor(state.berries * 0.15));
      if (msg.winnerId === null) {
        showToast(`🤝 Égalité contre ${msg.oppName} !`);
        addLog(`🤝 Duel PvP : égalité contre ${msg.oppName}.`);
      } else if (msg.winnerId === msg.myId) {
        const gain = Math.floor(baseStake * opeMult);
        state.berries += gain;
        state.lifetimeBerries += gain;
        state.pvpWins = (state.pvpWins || 0) + 1;
        playTone(820, 0.25, "triangle", 0.12);
        showToast(`🏆 Victoire PvP contre ${msg.oppName} ! +${formatNum(gain)} ฿`);
        addLog(`🏆 Victoire PvP contre ${msg.oppName} ! +${formatNum(gain)} ฿`);
      } else {
        const loss = Math.min(Math.floor(state.berries), baseStake);
        state.berries = Math.max(0, state.berries - loss);
        playTone(180, 0.25, "sawtooth", 0.1);
        showToast(`💀 Défaite PvP contre ${msg.oppName} ! -${formatNum(loss)} ฿`);
        addLog(`💀 Défaite PvP contre ${msg.oppName} (-${formatNum(loss)} ฿).`);
      }
      updateUI();
    } else if (msg.type === "raid_start") {
      document.getElementById("raid-idle-text").classList.add("hidden");
      document.getElementById("raid-active-view").classList.remove("hidden");
      document.getElementById("raid-boss-name").textContent = msg.name;
      document.getElementById("raid-timer").textContent = `${msg.timeLeft.toFixed(1)}s`;
      document.getElementById("raid-hp-text").textContent = `${formatNum(msg.hp)} / ${formatNum(msg.maxHp)}`;
      document.getElementById("raid-hp-bar").style.width = `${(msg.hp / msg.maxHp) * 100}%`;
    } else if (msg.type === "raid_state") {
      document.getElementById("raid-timer").textContent = `${msg.timeLeft.toFixed(1)}s`;
      document.getElementById("raid-hp-text").textContent = `${formatNum(msg.hp)} / ${formatNum(msg.maxHp)}`;
      document.getElementById("raid-hp-bar").style.width = `${(msg.hp / msg.maxHp) * 100}%`;
    } else if (msg.type === "raid_end") {
      document.getElementById("raid-active-view").classList.add("hidden");
      document.getElementById("raid-idle-text").classList.remove("hidden");
      if (msg.victory) {
        const reward = Math.floor(msg.reward * (1 + state.poneglyphs * 0.10));
        state.berries += reward;
        state.lifetimeBerries += reward;
        playTone(880, 0.25, "triangle", 0.12);
        showToast(`🏆 Raid ${msg.name} vaincu ! +${formatNum(reward)} ฿ !`);
        addLog(`🏆 Raid Mondial : ${msg.name} vaincu ! +${formatNum(reward)} ฿`);
      } else {
        showToast(`💨 Le Raid ${msg.name} s'est échappé...`);
      }
      updateUI();
    }
  });
}

document.getElementById("btn-multi-reconnect")?.addEventListener("click", connectMulti);

document.getElementById("btn-save-name")?.addEventListener("click", () => {
  const val = nameInput.value.trim();
  if (!val) return;
  playerName = val.slice(0, 20);
  localStorage.setItem(NAME_KEY, playerName);
  syncProfileToServer();
  showToast(`🏴‍☠️ Pseudo mis à jour : ${playerName}`);
});

document.getElementById("btn-accept-pvp")?.addEventListener("click", () => {
  if (!pendingChallengerId) return;
  sendWs({ type: "challenge_response", fromId: pendingChallengerId, accept: true, bet: pendingChallengeBet });
  pendingChallengerId = null;
  document.getElementById("pvp-invite-box").classList.add("hidden");
});

document.getElementById("btn-decline-pvp")?.addEventListener("click", () => {
  if (!pendingChallengerId) return;
  sendWs({ type: "challenge_response", fromId: pendingChallengerId, accept: false });
  pendingChallengerId = null;
  document.getElementById("pvp-invite-box").classList.add("hidden");
});

document.getElementById("btn-pvp-hit")?.addEventListener("click", (e) => {
  if (!activePvpDuelId) return;
  const power = Math.max(1, Math.floor(getBaseBpc() * getBossDamageMultiplier()));
  sendWs({ type: "duel_hit", duelId: activePvpDuelId, power });
  playTone(460 + Math.random() * 120, 0.05, "square", 0.07);
  spawnFloatingText(e.clientX, e.clientY - 10, `⚔️ +${formatNum(power)}`, true);
});

document.getElementById("btn-start-raid")?.addEventListener("click", () => {
  sendWs({ type: "raid_start_req" });
});

document.getElementById("btn-raid-hit")?.addEventListener("click", (e) => {
  const power = Math.max(10, Math.floor(getBaseBpc() * getBossDamageMultiplier()));
  sendWs({ type: "raid_hit", power });
  playTone(360 + Math.random() * 100, 0.05, "square", 0.07);
  spawnFloatingText(e.clientX, e.clientY - 10, `💥 -${formatNum(power)}`, true);
});

document.getElementById("btn-join-alliance")?.addEventListener("click", () => {
  const input = document.getElementById("input-alliance-name");
  const val = input.value.trim();
  if (!val) return;
  myAlliance = val.slice(0, 18);
  sendWs({ type: "alliance_join", name: myAlliance });
  showToast(`🤝 Alliance ${myAlliance} rejointe (+10% BPS) !`);
  input.value = "";
});

document.getElementById("btn-leave-alliance")?.addEventListener("click", () => {
  if (!myAlliance) return;
  myAlliance = "";
  sendWs({ type: "alliance_leave" });
  showToast("🚪 Tu as quitté ton alliance.");
});

document.getElementById("btn-send-chat")?.addEventListener("click", () => {
  const input = document.getElementById("input-chat");
  const text = input.value.trim();
  if (!text) return;
  sendWs({ type: "chat", text });
  input.value = "";
});

document.getElementById("input-chat")?.addEventListener("keydown", (e) => {
  if (e.key === "Enter") document.getElementById("btn-send-chat").click();
});

setInterval(syncProfileToServer, 3000);
connectMulti();
