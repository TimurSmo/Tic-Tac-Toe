const WIN_COMBOS = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6]
];

let board, currentPlayer, gameOver, scores;

const cells = document.querySelectorAll('.cell');
const statusText = document.getElementById('status-text');
const turnToken = document.getElementById('turn-token');
const restartBtn = document.getElementById('restart-btn');
const winsX = document.getElementById('wins-x');
const winsO = document.getElementById('wins-o');
const drawsEl = document.getElementById('draws');
const scoreX = document.getElementById('score-x');
const scoreO = document.getElementById('score-o');

function initGame() {
  board = Array(9).fill(null);
  currentPlayer = 'X';
  gameOver = false;

  cells.forEach(cell => {
    cell.textContent = '';
    cell.className = 'cell';
  });

  updateStatus();
  updateScoreHighlight();
}

function initScores() {
  scores = { X: 0, O: 0, draws: 0 };
}

function updateStatus(message) {
  if (message) {
    statusText.textContent = message;
    turnToken.textContent = currentPlayer;
    turnToken.className = 'turn-token ' + currentPlayer.toLowerCase();
    return;
  }
  statusText.textContent = `Player ${currentPlayer}'s turn`;
  turnToken.textContent = currentPlayer;
  turnToken.className = 'turn-token ' + currentPlayer.toLowerCase();
}

function updateScoreHighlight() {
  scoreX.classList.remove('active-x', 'active-o');
  scoreO.classList.remove('active-x', 'active-o');
  if (!gameOver) {
    if (currentPlayer === 'X') scoreX.classList.add('active-x');
    else scoreO.classList.add('active-o');
  }
}

function checkWinner() {
  for (const combo of WIN_COMBOS) {
    const [a, b, c] = combo;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return combo;
    }
  }
  return null;
}

function checkDraw() {
  return board.every(cell => cell !== null);
}

function highlightWinner(combo) {
  const winSet = new Set(combo);
  cells.forEach((cell, i) => {
    if (winSet.has(i)) {
      setTimeout(() => cell.classList.add('winner'), i * 60);
    } else {
      cell.classList.add('loser');
    }
  });
}

function handleClick(e) {
  const cell = e.currentTarget;
  const index = parseInt(cell.dataset.index);

  if (gameOver || board[index]) return;

  board[index] = currentPlayer;
  cell.textContent = currentPlayer;
  cell.classList.add('taken', currentPlayer.toLowerCase(), 'pop');

  const winCombo = checkWinner();
  if (winCombo) {
    gameOver = true;
    scores[currentPlayer]++;
    updateScoreBoard();
    highlightWinner(winCombo);
    updateStatus(`Player ${currentPlayer} wins! 🎉`);
    scoreX.classList.remove('active-x', 'active-o');
    scoreO.classList.remove('active-x', 'active-o');
    return;
  }

  if (checkDraw()) {
    gameOver = true;
    scores.draws++;
    updateScoreBoard();
    cells.forEach(c => c.classList.add('loser'));
    updateStatus("It's a draw!");
    scoreX.classList.remove('active-x', 'active-o');
    scoreO.classList.remove('active-x', 'active-o');
    return;
  }

  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
  updateStatus();
  updateScoreHighlight();
}

function updateScoreBoard() {
  winsX.textContent = scores.X;
  winsO.textContent = scores.O;
  drawsEl.textContent = scores.draws;
}

cells.forEach(cell => cell.addEventListener('click', handleClick));
restartBtn.addEventListener('click', initGame);

initScores();
initGame();