const http = require("http");
const fs = require("fs");
const path = require("path");
const { WebSocketServer } = require("ws");

const PORT = process.env.PORT || 3000;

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

function send(ws, payload) {
  if (ws.readyState === 1) {
    ws.send(JSON.stringify(payload));
  }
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
      inDuel: p.inDuel
    }))
    .sort((a, b) => b.bounty - a.bounty);

  broadcast({ type: "players_update", players: list });
}

function findWsById(id) {
  for (const [ws, p] of players.entries()) {
    if (p.id === id) return ws;
  }
  return null;
}

function startDuel(ws1, ws2) {
  const p1 = players.get(ws1);
  const p2 = players.get(ws2);
  if (!p1 || !p2 || p1.inDuel || p2.inDuel) return;

  p1.inDuel = true;
  p2.inDuel = true;
  const duelId = `duel_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;

  const duel = {
    id: duelId,
    ws1,
    ws2,
    p1Id: p1.id,
    p2Id: p2.id,
    p1Score: 0,
    p2Score: 0,
    timeLeft: 10.0,
    timer: null
  };

  duels.set(duelId, duel);
  broadcastPlayers();

  send(ws1, { type: "duel_start", duelId, opponentName: p2.name, opponentRank: p2.rank });
  send(ws2, { type: "duel_start", duelId, opponentName: p1.name, opponentRank: p1.rank });

  duel.timer = setInterval(() => {
    duel.timeLeft = Math.max(0, duel.timeLeft - 0.1);
    const update1 = { type: "duel_state", duelId, myScore: duel.p1Score, oppScore: duel.p2Score, timeLeft: duel.timeLeft };
    const update2 = { type: "duel_state", duelId, myScore: duel.p2Score, oppScore: duel.p1Score, timeLeft: duel.timeLeft };
    send(ws1, update1);
    send(ws2, update2);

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

  if (p1) {
    send(duel.ws1, {
      type: "duel_end",
      winnerId,
      myId: duel.p1Id,
      myScore: duel.p1Score,
      oppScore: duel.p2Score,
      oppName: p2 ? p2.name : "Adversaire"
    });
  }
  if (p2) {
    send(duel.ws2, {
      type: "duel_end",
      winnerId,
      myId: duel.p2Id,
      myScore: duel.p2Score,
      oppScore: duel.p1Score,
      oppName: p1 ? p1.name : "Adversaire"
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
    inDuel: false
  });

  send(ws, { type: "welcome", id });
  broadcastPlayers();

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
      if (typeof msg.name === "string" && msg.name.trim()) {
        player.name = msg.name.trim().slice(0, 20);
      }
      if (typeof msg.bounty === "number" && Number.isFinite(msg.bounty)) {
        player.bounty = Math.max(0, msg.bounty);
      }
      if (typeof msg.rank === "string") player.rank = msg.rank;
      if (typeof msg.island === "string") player.island = msg.island;
      broadcastPlayers();
    }

    if (msg.type === "chat" && typeof msg.text === "string" && msg.text.trim()) {
      broadcast({ type: "chat", sender: player.name, text: msg.text.trim().slice(0, 140) });
    }

    if (msg.type === "challenge" && typeof msg.targetId === "number") {
      const targetWs = findWsById(msg.targetId);
      const target = targetWs ? players.get(targetWs) : null;
      if (!target || target.id === player.id) return;
      if (player.inDuel || target.inDuel) {
        send(ws, { type: "error", message: "L'un des joueurs est déjà en duel." });
        return;
      }
      send(targetWs, {
        type: "challenge_received",
        fromId: player.id,
        fromName: player.name,
        fromBounty: player.bounty
      });
    }

    if (msg.type === "challenge_response" && typeof msg.fromId === "number") {
      const challengerWs = findWsById(msg.fromId);
      if (!challengerWs) return;
      if (msg.accept) {
        startDuel(challengerWs, ws);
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
  });

  ws.on("close", () => {
    for (const [duelId, duel] of duels.entries()) {
      if (duel.ws1 === ws || duel.ws2 === ws) {
        finishDuel(duelId);
      }
    }
    players.delete(ws);
    broadcastPlayers();
  });
});

server.listen(PORT, () => {
  console.log(`🏴‍☠️ Serveur One Piece Clicker Multi lancé sur http://localhost:${PORT}`);
});
