"use strict";

const players = [
  { name: "Aymen",   initials: "Grand Gou", color: "#1a3a5c", textColor: "#60a5fa" },
  { name: "Younes",  initials: "Gagu", color: "#1a3a2c", textColor: "#34d399" },
  { name: "Yasmine", initials: "Goutte", color: "#3a1a2c", textColor: "#f472b6" },
  { name: "Yassine", initials: "Gou", color: "#2e1a4a", textColor: "#a78bfa" }
];

const games = [
  { name: "Gang Beast", icon: "" },
  { name: "Mario Kart",        icon: "" },
  { name: "Mario Smash Bros",        icon: "" },
  { name: "Autre",        icon: "" }
];

const scores = games.map(() => players.map(() => 0));

function render() {
  players.forEach((p, pi) => {
    document.getElementById("h" + pi).innerHTML = `
      <div class="player-col">
        <div class="player-avatar" style="background:${p.color}; color:${p.textColor}">${p.initials}</div>
        <span class="player-name">${p.name}</span>
      </div>`;
  });

  const totals = players.map((_, pi) => scores.reduce((sum, row) => sum + row[pi], 0));
  const maxTotal = Math.max(...totals);

  const tbody = document.getElementById("tbody");
  tbody.innerHTML = "";

  games.forEach((g, gi) => {
    const maxInRow = Math.max(...scores[gi]);
    const tr = document.createElement("tr");

    let html = `<td class="game-name">${g.icon} ${g.name}</td>`;

    players.forEach((_, pi) => {
      const isWin = scores[gi][pi] === maxInRow && maxInRow > 0;
      html += `
        <td class="${isWin ? "win-cell" : ""}">
          <div class="score-cell">
            <button class="btn-score btn-sub" onclick="change(${gi},${pi},-1)" aria-label="retirer un point">−</button>
            <span class="score-num">${scores[gi][pi]}</span>
            <button class="btn-score btn-add" onclick="change(${gi},${pi},1)" aria-label="ajouter un point">+</button>
          </div>
        </td>`;
    });

    tr.innerHTML = html;
    tbody.appendChild(tr);
  });

  players.forEach((_, pi) => {
    const isWinner = totals[pi] === maxTotal && maxTotal > 0;
    document.getElementById("t" + pi).innerHTML = isWinner
      ? `<span class="winner-badge">👑 ${totals[pi]}</span>`
      : `<span class="total-score">${totals[pi]}</span>`;
  });
}

function change(gi, pi, delta) {
  scores[gi][pi] = Math.max(0, scores[gi][pi] + delta);
  render();
}

function resetAll() {
  for (let gi = 0; gi < games.length; gi++)
    for (let pi = 0; pi < players.length; pi++)
      scores[gi][pi] = 0;
  render();
}

render();
