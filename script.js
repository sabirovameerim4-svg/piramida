const players = [
  "Jisoo",
  "Minji",
  "Sooah",
  "Yuna",
  "Nari",
  "Hana",
  "Mina",
  "Seoyeon",
  "Ara",
  "Jiyeon",
];

const votes = players.reduce((acc, name) => {
  acc[name] = 0;
  return acc;
}, {});

function renderPlayers() {
  const playersGrid = document.getElementById("playersGrid");
  playersGrid.innerHTML = "";

  players.forEach((player) => {
    const card = document.createElement("div");
    card.className = "player-card";
    card.onclick = () => vote(player);

    card.innerHTML = `
      <div class="avatar"></div>
      <div class="player-name">${player}</div>
      <div class="player-votes">${votes[player]} голосов</div>
      <button class="vote-btn" type="button">Голосовать</button>
    `;

    playersGrid.appendChild(card);
  });
}

function updateRanking() {
  const rankingList = document.getElementById("rankingList");
  rankingList.innerHTML = "";

  const ranking = [...players].sort((a, b) => votes[b] - votes[a]);

  ranking.forEach((player, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <span>#${index + 1} ${player}</span>
      <span>${votes[player]} голосов</span>
    `;

    if (index === 0 && votes[player] > 0) {
      li.classList.add("top-rank");
    }

    rankingList.appendChild(li);
  });

  rankingList.classList.add("rank-glow");
  setTimeout(() => rankingList.classList.remove("rank-glow"), 550);
}

function vote(player) {
  votes[player] += 1;
  renderPlayers();
  updateRanking();
}

function resetVotes() {
  players.forEach((player) => {
    votes[player] = 0;
  });
  renderPlayers();
  updateRanking();
}

window.addEventListener("DOMContentLoaded", () => {
  renderPlayers();
  updateRanking();
});
