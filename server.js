const http = require("http");
const fs = require("fs");
const path = require("path");
const { WebSocketServer } = require("ws");

const PORT = process.env.PORT || 3000;
const LEADERBOARD_FILE = path.join(__dirname, "leaderboard.json");

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".json": "application/json; charset=utf-8"
};

const server = http.createServer((req, res) => {
  const urlPath = req.url === "/" ? "/index.html" : req.url.split("?")[0];
  const safePath = path.normalize(urlPath).replace(/^(\.\.[/\\])+/, "");
  const filePath = path.join(__dirname, safePath);

  if (!filePath.startsWith(__dirname)) {
    res.writeHead(403);
    return res.end("Forbidden");
  }

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404);
      return res.end("Not found");
    }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, { "Content-Type": MIME_TYPES[ext] || "application/octet-stream" });
    res.end(data);
  });
});

const wss = new WebSocketServer({ server });

let nextPlayerId = 1;
const players = new Map(); // ws -> player
const duels = new Map();   // duelId -> duel
const alliances = new Map(); // name -> { name, members: Map<playerId, { name, bounty }> }

// Classement persistant
let persistentLeaderboard = [];
try {
  if (fs.existsSync(LEADERBOARD_FILE)) {
    persistentLeaderboard = JSON.parse(fs.readFileSync(LEADERBOARD_FILE, "utf8"));
  }
} catch {
  persistentLeaderboard = [];
}

function saveLeaderboard() {
  try {
    fs.writeFileSync(LEADERBOARD_FILE, JSON.stringify(persistentLeaderboard.slice(0, 20), null, 2));
  } catch {}
}

function updatePersistentEntry(player) {
  if (!player.name || player.bounty <= 0) return;
  const idx = persistentLeaderboard.findIndex((e) => e.name.toLowerCase() === player.name.toLowerCase());
  const entry = {
    name: player.name,
    bounty: Math.floor(player.bounty),
    rank: player.rank,
    pvpWins: player.pvpWins || 0,
    fruit: player.fruit || "Aucun",
    alliance: player.alliance || ""
  };
  if (idx >= 0) {
    entry.pvpWins = Math.max(entry.pvpWins, persistentLeaderboard[idx].pvpWins || 0);
    entry.bounty = Math.max(entry.bounty, persistentLeaderboard[idx].bounty || 0);
    persistentLeaderboard[idx] = entry;
  } else {
    persistentLeaderboard.push(entry);
  }
  persistentLeaderboard.sort((a, b) => b.bounty - a.bounty);
  persistentLeaderboard = persistentLeaderboard.slice(0, 20);
  saveLeaderboard();
}

// Raid Boss Mondial Coopératif
const RAID_BOSSES = [
  { name: "Kaido Dragon Azur", maxHp: 150000, reward: 25000 },
  { name: "Big Mom Enragée", maxHp: 350000, reward: 60000 },
  { name: "Barbe Noire (Double Fruit)", maxHp: 750000, reward: 140000 },
  { name: "Imu-Sama", maxHp: 1500000, reward: 300000 }
];
let raidIndex = 0;
let activeRaid = null; // { name, hp, maxHp, reward, timeLeft, timer, contributors: Map<ws, number> }

function send(ws, payload) {
  if (ws.readyState === 1) ws.send(JSON.stringify(payload));
}

function broadcast(payload) {
  const raw = JSON.stringify(payload);
  for (const ws of players.keys()) {
    if (ws.readyState === 1) ws.send(raw);
  }
}

function broadcastPlayers() {
  const list = Array.from(players.values())
    .map((p) => ({
      id: p.id,
      name: p.name,
      bounty: p.bounty,
      rank: p.rank,
      island: p.island,
      fruit: p.fruit,
      alliance: p.alliance,
      pvpWins: p.pvpWins,
      inDuel: p.inDuel
    }))
    .sort((a, b) => b.bounty - a.bounty);

  broadcast({
    type: "players_update",
    players: list,
    topLeaderboard: persistentLeaderboard.slice(0, 10)
  });
}

function broadcastAlliances() {
  const list = Array.from(alliances.values()).map((a) => {
    let totalBounty = 0;
    const memberNames = [];
    for (const m of a.members.values()) {
      totalBounty += m.bounty || 0;
      memberNames.push(m.name);
    }
    return {
      name: a.name,
      count: a.members.size,
      totalBounty,
      members: memberNames
    };
  }).sort((a, b) => b.totalBounty - a.totalBounty);

  broadcast({ type: "alliances_update", alliances: list });
}

function findWsById(id) {
  for (const [ws, p] of players.entries()) {
    if (p.id === id) return ws;
  }
  return null;
}

function startRaid() {
  if (activeRaid) return;
  const tpl = RAID_BOSSES[raidIndex % RAID_BOSSES.length];
  raidIndex++;
  activeRaid = {
    name: tpl.name,
    hp: tpl.maxHp,
    maxHp: tpl.maxHp,
    reward: tpl.reward,
    timeLeft: 30.0,
    contributors: new Map(),
    timer: null
  };

  broadcast({
    type: "raid_start",
    name: activeRaid.name,
    hp: activeRaid.hp,
    maxHp: activeRaid.maxHp,
    reward: activeRaid.reward,
    timeLeft: activeRaid.timeLeft
  });
  broadcast({ type: "chat", sender: "🚨 BUSTER CALL", text: `Raid Mondial : ${activeRaid.name} attaque ! Tapez ensemble pendant 30s !` });

  activeRaid.timer = setInterval(() => {
    if (!activeRaid) return;
    activeRaid.timeLeft = Math.max(0, activeRaid.timeLeft - 0.2);
    broadcast({
      type: "raid_state",
      name: activeRaid.name,
      hp: activeRaid.hp,
      maxHp: activeRaid.maxHp,
      timeLeft: activeRaid.timeLeft
    });
    if (activeRaid.timeLeft <= 0 || activeRaid.hp <= 0) {
      finishRaid(activeRaid.hp <= 0);
    }
  }, 200);
}

function finishRaid(victory) {
  if (!activeRaid) return;
  clearInterval(activeRaid.timer);
  const raid = activeRaid;
  activeRaid = null;

  if (victory) {
    for (const [ws, dmg] of raid.contributors.entries()) {
      if (dmg > 0) {
        send(ws, { type: "raid_end", victory: true, name: raid.name, reward: raid.reward });
      }
    }
    broadcast({ type: "chat", sender: "🏆 RAID VAINCU", text: `${raid.name} a été terrassé par l'alliance des pirates !` });
  } else {
    broadcast({ type: "raid_end", victory: false, name: raid.name, reward: 0 });
    broadcast({ type: "chat", sender: "💨 RAID ÉCHOUÉ", text: `${raid.name} s'est enfui...` });
  }
}

function startDuel(ws1, ws2, bet) {
  const p1 = players.get(ws1);
  const p2 = players.get(ws2);
  if (!p1 || !p2 || p1.inDuel || p2.inDuel) return;

  p1.inDuel = true;
  p2.inDuel = true;
  const duelId = `duel_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
  const safeBet = Math.max(0, Math.floor(Number(bet) || 0));

  const duel = {
    id: duelId,
    ws1,
    ws2,
    p1Id: p1.id,
    p2Id: p2.id,
    p1Score: 0,
    p2Score: 0,
    bet: safeBet,
    timeLeft: 10.0,
    timer: null
  };

  duels.set(duelId, duel);
  broadcastPlayers();

  send(ws1, { type: "duel_start", duelId, opponentName: p2.name, opponentRank: p2.rank, bet: safeBet });
  send(ws2, { type: "duel_start", duelId, opponentName: p1.name, opponentRank: p1.rank, bet: safeBet });

  duel.timer = setInterval(() => {
    duel.timeLeft = Math.max(0, duel.timeLeft - 0.1);
    send(ws1, { type: "duel_state", duelId, myScore: duel.p1Score, oppScore: duel.p2Score, timeLeft: duel.timeLeft });
    send(ws2, { type: "duel_state", duelId, myScore: duel.p2Score, oppScore: duel.p1Score, timeLeft: duel.timeLeft });

    if (duel.timeLeft <= 0) {
      finishDuel(duelId);
    }
  }, 100);
}

function finishDuel(duelId) {
  const duel = duels.get(duelId);
  if (!duel) return;
  clearInterval(duel.timer);
  duels.delete(duelId);

  const p1 = players.get(duel.ws1);
  const p2 = players.get(duel.ws2);
  if (p1) p1.inDuel = false;
  if (p2) p2.inDuel = false;

  let winnerId = null;
  if (duel.p1Score > duel.p2Score) winnerId = duel.p1Id;
  else if (duel.p2Score > duel.p1Score) winnerId = duel.p2Id;

  if (winnerId && p1 && p2) {
    const winner = winnerId === p1.id ? p1 : p2;
    winner.pvpWins = (winner.pvpWins || 0) + 1;
    updatePersistentEntry(winner);
  }

  if (p1) {
    send(duel.ws1, {
      type: "duel_end",
      winnerId,
      myId: duel.p1Id,
      myScore: duel.p1Score,
      oppScore: duel.p2Score,
      oppName: p2 ? p2.name : "Adversaire",
      bet: duel.bet
    });
  }
  if (p2) {
    send(duel.ws2, {
      type: "duel_end",
      winnerId,
      myId: duel.p2Id,
      myScore: duel.p2Score,
      oppScore: duel.p1Score,
      oppName: p1 ? p1.name : "Adversaire",
      bet: duel.bet
    });
  }

  if (winnerId && p1 && p2) {
    const winName = winnerId === p1.id ? p1.name : p2.name;
    const loseName = winnerId === p1.id ? p2.name : p1.name;
    broadcast({ type: "chat", sender: "⚔️ Arbitre", text: `${winName} a battu ${loseName} en duel PvP !` });
  }
  broadcastPlayers();
}

wss.on("connection", (ws) => {
  const id = nextPlayerId++;
  players.set(ws, {
    id,
    name: `Pirate #${id}`,
    bounty: 0,
    rank: "Moussaillon",
    island: "Île de Fuchsia",
    fruit: "Aucun",
    alliance: "",
    pvpWins: 0,
    inDuel: false
  });

  send(ws, { type: "welcome", id });
  if (activeRaid) {
    send(ws, {
      type: "raid_start",
      name: activeRaid.name,
      hp: activeRaid.hp,
      maxHp: activeRaid.maxHp,
      reward: activeRaid.reward,
      timeLeft: activeRaid.timeLeft
    });
  }
  broadcastPlayers();
  broadcastAlliances();

  ws.on("message", (raw) => {
    let msg;
    try {
      msg = JSON.parse(raw.toString());
    } catch {
      return;
    }

    const player = players.get(ws);
    if (!player) return;

    if (msg.type === "update_profile") {
      if (typeof msg.name === "string" && msg.name.trim()) player.name = msg.name.trim().slice(0, 20);
      if (typeof msg.bounty === "number" && Number.isFinite(msg.bounty)) player.bounty = Math.max(0, msg.bounty);
      if (typeof msg.rank === "string") player.rank = msg.rank;
      if (typeof msg.island === "string") player.island = msg.island;
      if (typeof msg.fruit === "string") player.fruit = msg.fruit;

      if (player.alliance && alliances.has(player.alliance)) {
        alliances.get(player.alliance).members.set(player.id, { name: player.name, bounty: player.bounty });
        broadcastAlliances();
      }
      updatePersistentEntry(player);
      broadcastPlayers();
    }

    if (msg.type === "chat" && typeof msg.text === "string" && msg.text.trim()) {
      const prefix = player.alliance ? `[${player.alliance}] ` : "";
      broadcast({ type: "chat", sender: prefix + player.name, text: msg.text.trim().slice(0, 140) });
    }

    if (msg.type === "challenge" && typeof msg.targetId === "number") {
      const targetWs = findWsById(msg.targetId);
      const target = targetWs ? players.get(targetWs) : null;
      if (!target || target.id === player.id) return;
      if (player.inDuel || target.inDuel) {
        send(ws, { type: "error", message: "L'un des joueurs est déjà en duel." });
        return;
      }
      const bet = Math.max(0, Math.floor(Number(msg.bet) || 0));
      send(targetWs, {
        type: "challenge_received",
        fromId: player.id,
        fromName: player.name,
        fromBounty: player.bounty,
        bet
      });
    }

    if (msg.type === "challenge_response" && typeof msg.fromId === "number") {
      const challengerWs = findWsById(msg.fromId);
      if (!challengerWs) return;
      if (msg.accept) {
        startDuel(challengerWs, ws, msg.bet);
      } else {
        send(challengerWs, { type: "challenge_declined", byName: player.name });
      }
    }

    if (msg.type === "duel_hit" && typeof msg.duelId === "string") {
      const duel = duels.get(msg.duelId);
      if (!duel) return;
      const power = Math.max(1, Number(msg.power) || 1);
      if (player.id === duel.p1Id) duel.p1Score += power;
      else if (player.id === duel.p2Id) duel.p2Score += power;
    }

    if (msg.type === "raid_start_req") {
      startRaid();
    }

    if (msg.type === "raid_hit" && activeRaid) {
      const dmg = Math.max(1, Number(msg.power) || 1);
      activeRaid.hp = Math.max(0, activeRaid.hp - dmg);
      activeRaid.contributors.set(ws, (activeRaid.contributors.get(ws) || 0) + dmg);
      if (activeRaid.hp <= 0) {
        finishRaid(true);
      }
    }

    if (msg.type === "alliance_join" && typeof msg.name === "string" && msg.name.trim()) {
      const aName = msg.name.trim().slice(0, 18);
      if (player.alliance && alliances.has(player.alliance)) {
        const old = alliances.get(player.alliance);
        old.members.delete(player.id);
        if (old.members.size === 0) alliances.delete(player.alliance);
      }
      if (!alliances.has(aName)) {
        alliances.set(aName, { name: aName, members: new Map() });
      }
      alliances.get(aName).members.set(player.id, { name: player.name, bounty: player.bounty });
      player.alliance = aName;
      broadcastAlliances();
      broadcastPlayers();
    }

    if (msg.type === "alliance_leave") {
      if (player.alliance && alliances.has(player.alliance)) {
        const old = alliances.get(player.alliance);
        old.members.delete(player.id);
        if (old.members.size === 0) alliances.delete(player.alliance);
      }
      player.alliance = "";
      broadcastAlliances();
      broadcastPlayers();
    }

    if (msg.type === "send_gift" && typeof msg.targetId === "number") {
      const targetWs = findWsById(msg.targetId);
      const target = targetWs ? players.get(targetWs) : null;
      const amount = Math.floor(Number(msg.amount) || 0);
      if (!target || target.id === player.id || amount <= 0) return;
      send(targetWs, { type: "gift_received", fromName: player.name, amount });
      broadcast({ type: "chat", sender: "🎁 Cadeau", text: `${player.name} a offert ${amount.toLocaleString("fr-FR")} ฿ à ${target.name} !` });
    }
  });

  ws.on("close", () => {
    for (const [duelId, duel] of duels.entries()) {
      if (duel.ws1 === ws || duel.ws2 === ws) finishDuel(duelId);
    }
    const player = players.get(ws);
    if (player && player.alliance && alliances.has(player.alliance)) {
      const old = alliances.get(player.alliance);
      old.members.delete(player.id);
      if (old.members.size === 0) alliances.delete(player.alliance);
    }
    players.delete(ws);
    broadcastAlliances();
    broadcastPlayers();
  });
});

server.listen(PORT, () => {
  console.log(`🏴‍☠️ Serveur One Piece Clicker Multi lancé sur http://localhost:${PORT}`);
});
