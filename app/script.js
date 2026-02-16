let grid = [];
let score = 0;

const gridElement = document.getElementById("grid");
const scoreElement = document.getElementById("score");

function init() {
  grid = Array(4).fill().map(() => Array(4).fill(0));
  score = 0;
  addRandomTile();
  addRandomTile();
  drawGrid();
}

function drawGrid() {
  gridElement.innerHTML = "";
  grid.forEach(row => {
    row.forEach(cell => {
      const tile = document.createElement("div");
      tile.className = "tile";
      tile.textContent = cell !== 0 ? cell : "";
      gridElement.appendChild(tile);
    });
  });
  scoreElement.textContent = "Score: " + score;
}

function addRandomTile() {
  let empty = [];
  grid.forEach((row, r) => {
    row.forEach((cell, c) => {
      if (cell === 0) empty.push({ r, c });
    });
  });

  if (empty.length === 0) return;

  const { r, c } = empty[Math.floor(Math.random() * empty.length)];
  grid[r][c] = Math.random() > 0.1 ? 2 : 4;
}

function slide(row) {
  row = row.filter(val => val);
  for (let i = 0; i < row.length - 1; i++) {
    if (row[i] === row[i + 1]) {
      row[i] *= 2;
      score += row[i];
      row[i + 1] = 0;
    }
  }
  row = row.filter(val => val);
  while (row.length < 4) row.push(0);
  return row;
}

function rotateGrid() {
  return grid[0].map((_, i) => grid.map(row => row[i]));
}

function move(direction) {
  for (let i = 0; i < direction; i++) {
    grid = rotateGrid();
  }

  grid = grid.map(row => slide(row));

  for (let i = 0; i < (4 - direction) % 4; i++) {
    grid = rotateGrid();
  }

  addRandomTile();
  drawGrid();
}

document.addEventListener("keydown", e => {
  switch (e.key) {
    case "ArrowLeft": move(0); break;
    case "ArrowUp": move(1); break;
    case "ArrowRight": move(2); break;
    case "ArrowDown": move(3); break;
  }
});

function restartGame() {
  init();
}

init();