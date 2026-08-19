const cells = document.querySelectorAll(".cell");
const status = document.getElementById("status");
const restart = document.getElementById("restart");

let currentPlayer = "X";
let gameOver = false;

const winningPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

cells.forEach((cell) => {
    cell.addEventListener("click", () => {

        if (cell.textContent !== "" || gameOver) {
            return;
        }

        cell.textContent = currentPlayer;

        if (checkWinner()) {
            status.textContent = `Player ${currentPlayer} wins!`;
            gameOver = true;
            return;
        }

        if (checkDraw()) {
            status.textContent = "It's a draw!";
            gameOver = true;
            return;
        }

        currentPlayer = currentPlayer === "X" ? "O" : "X";
        status.textContent = `Player ${currentPlayer}'s turn`;
    });
});

function checkWinner() {
    return winningPatterns.some(pattern => {
        const [a, b, c] = pattern;

        return (
            cells[a].textContent !== "" &&
            cells[a].textContent === cells[b].textContent &&
            cells[a].textContent === cells[c].textContent
        );
    });
}

function checkDraw() {
    return [...cells].every(cell => cell.textContent !== "");
}

restart.addEventListener("click", () => {
    cells.forEach(cell => {
        cell.textContent = "";
    });

    currentPlayer = "X";
    gameOver = false;
    status.textContent = "Player X's turn";
});