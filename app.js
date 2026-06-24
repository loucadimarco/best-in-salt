const players = [
  {
    id: "bajh",
    name: "Bajh",
    discord: "bajh2308",
    class: "Priest"
  },
  {
    id: "mumu",
    name: "Mumu",
    discord: "mumu8976",
    class: "Rogue"
  },
  {
    id: "tauroaile",
    name: "Tauroailé",
    discord: "maxime0284",
    class: "Druid"
  },
  {
    id: "altoria",
    name: "Altoria",
    discord: "astionas",
    class: "Druid"
  },
  {
    id: "nosrah",
    name: "Nosräh",
    discord: "nosrah",
    class: "Hunter"
  },
  {
    id: "clamidia",
    name: "Clamidia",
    discord: "dark.hina",
    class: "Warlock"
  },
  {
    id: "arro",
    name: "Arrö",
    discord: "trist6615",
    class: "Shaman"
  },
  {
    id: "pezka",
    name: "Pezka",
    discord: "pezka_",
    class: "Rogue"
  }
];

const matchHistory = [];

const currentMatches = [
  {
    id: 1,
    week: 1,
    player1: "bajh",
    player2: "mumu",
    status: "open",
    winner: null,
    score: null
  },
  {
    id: 2,
    week: 1,
    player1: "tauroaile",
    player2: "nosrah",
    status: "open",
    winner: null,
    score: null
  },
  {
    id: 3,
    week: 1,
    player1: "altoria",
    player2: "pezka",
    status: "open",
    winner: null,
    score: null
  },
  {
    id: 4,
    week: 1,
    player1: "clamidia",
    player2: "arro",
    status: "open",
    winner: null,
    score: null
  }
];

const playersListElement = document.querySelector("#players-list");
const rankingElement = document.querySelector("#ranking");
const matchesElement = document.querySelector("#matches");
const matchHistoryElement = document.querySelector("#match-history");

renderPlayers();
renderRanking();
renderCurrentMatches();
renderMatchHistory();

function renderPlayers() {
  playersListElement.innerHTML = players
    .map((player) => {
      return `
        <div class="player-row">
          <div>
            <strong>${escapeHtml(player.name)}</strong>
            <span>${escapeHtml(player.class)}</span>
          </div>
          <small>@${escapeHtml(player.discord)}</small>
        </div>
      `;
    })
    .join("");
}

function renderRanking() {
  const rankedPlayers = computeRanking();

  rankingElement.innerHTML = `
    <table>
      <thead>
        <tr>
          <th>#</th>
          <th>Joueur</th>
          <th>V</th>
          <th>D</th>
          <th>Pts</th>
        </tr>
      </thead>
      <tbody>
        ${rankedPlayers
          .map((player, index) => {
            return `
              <tr>
                <td>${index + 1}</td>
                <td>${escapeHtml(player.name)}</td>
                <td>${player.wins}</td>
                <td>${player.losses}</td>
                <td><strong>${player.points}</strong></td>
              </tr>
            `;
          })
          .join("")}
      </tbody>
    </table>
  `;
}

function renderCurrentMatches() {
  if (currentMatches.length === 0) {
    matchesElement.innerHTML = `
      <p class="muted">Aucun match officiel en cours pour le moment.</p>
    `;
    return;
  }

  matchesElement.innerHTML = currentMatches
    .map((match) => renderMatchCard(match))
    .join("");
}

function renderMatchHistory() {
  if (matchHistory.length === 0) {
    matchHistoryElement.innerHTML = `
      <p class="muted">Aucun ancien match pour le moment.</p>
    `;
    return;
  }

  const sortedHistory = [...matchHistory].sort((a, b) => {
    return b.week - a.week || b.id - a.id;
  });

  matchHistoryElement.innerHTML = sortedHistory
    .map((match) => renderMatchCard(match))
    .join("");
}

function renderMatchCard(match) {
  const player1 = findPlayerById(match.player1);
  const player2 = findPlayerById(match.player2);
  const winner = match.winner ? findPlayerById(match.winner) : null;

  const statusHtml =
    match.status === "completed" && winner
      ? `
        <span class="status-pill success">
          Terminé - Vainqueur : ${escapeHtml(winner.name)}
        </span>
      `
      : `
        <span class="status-pill">
          À jouer
        </span>
      `;

  const scoreHtml =
    match.status === "completed" && match.score
      ? `<div class="muted">Score : ${escapeHtml(match.score)}</div>`
      : "";

  return `
    <div class="match-row official-match">
      <div>
        <strong>Semaine ${match.week} - Match ${match.id}</strong>
        <div>
          ${escapeHtml(player1.name)}
          <span class="muted">(${escapeHtml(player1.class)})</span>
          vs
          ${escapeHtml(player2.name)}
          <span class="muted">(${escapeHtml(player2.class)})</span>
        </div>
        ${scoreHtml}
      </div>
      <div>
        ${statusHtml}
      </div>
    </div>
  `;
}

function computeRanking() {
  const ranking = new Map();

  for (const player of players) {
    ranking.set(player.id, {
      ...player,
      wins: 0,
      losses: 0,
      points: 0
    });
  }

  const allMatches = [...matchHistory, ...currentMatches];

  for (const match of allMatches) {
    if (match.status !== "completed" || !match.winner) {
      continue;
    }

    const player1 = ranking.get(match.player1);
    const player2 = ranking.get(match.player2);
    const winner = ranking.get(match.winner);

    if (!player1 || !player2 || !winner) {
      continue;
    }

    const loser = match.winner === match.player1 ? player2 : player1;

    winner.wins += 1;
    winner.points += 3;
    loser.losses += 1;
  }

  return [...ranking.values()].sort((a, b) => {
    return (
      b.points - a.points ||
      b.wins - a.wins ||
      a.losses - b.losses ||
      a.name.localeCompare(b.name)
    );
  });
}

function findPlayerById(id) {
  return (
    players.find((player) => player.id === id) || {
      id,
      name: `Joueur inconnu (${id})`,
      discord: "",
      class: ""
    }
  );
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}