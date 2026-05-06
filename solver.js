let rows = 5;
let cols = 5;
let grid = [];

function createGrid() {
    rows = parseInt(document.getElementById("rows").value);
    cols = parseInt(document.getElementById("cols").value);

    const gridDiv = document.getElementById("grid");
    gridDiv.innerHTML = "";
    gridDiv.style.gridTemplateColumns = `repeat(${cols}, 50px)`;

    grid = [];

    for (let r = 0; r < rows; r++) {
        grid[r] = [];
        for (let c = 0; c < cols; c++) {
            const cell = document.createElement("div");
            cell.className = "cell";

            const input = document.createElement("input");
            input.type = "number";

            cell.appendChild(input);
            gridDiv.appendChild(cell);

            grid[r][c] = { element: cell, input: input };
        }
    }
}

function readGrid() {
    let clues = [];

    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            let val = parseInt(grid[r][c].input.value);
            if (!isNaN(val)) {
                clues.push({ r, c, value: val });
            }
        }
    }

    return clues;
}

function solve() {
    clearBoard();

    const clues = readGrid();
    let board = Array(rows).fill().map(() => Array(cols).fill(false));
    let solution = [];

    if (backtrack(clues, 0, board, solution)) {
        draw(solution);
    } else {
        alert("No hay solución");
    }
}

function backtrack(clues, index, board, solution) {
    if (index === clues.length) return true;

    const clue = clues[index];
    let factors = getFactors(clue.value);

    for (let [h, w] of factors) {
        for (let sr = clue.r - h + 1; sr <= clue.r; sr++) {
            for (let sc = clue.c - w + 1; sc <= clue.c; sc++) {

                if (isValid(sr, sc, h, w, clue, board)) {
                    fill(board, sr, sc, h, w, true);
                    solution.push({ sr, sc, h, w });

                    if (backtrack(clues, index + 1, board, solution))
                        return true;

                    solution.pop();
                    fill(board, sr, sc, h, w, false);
                }
            }
        }
    }

    return false;
}

function getFactors(n) {
    let factors = [];
    for (let i = 1; i <= n; i++) {
        if (n % i === 0) {
            factors.push([i, n / i]);
        }
    }
    return factors;
}

function isValid(sr, sc, h, w, clue, board) {
    if (sr < 0 || sc < 0 || sr + h > rows || sc + w > cols)
        return false;

    let containsClue = false;

    for (let r = sr; r < sr + h; r++) {
        for (let c = sc; c < sc + w; c++) {
            if (board[r][c]) return false;
            if (r === clue.r && c === clue.c) containsClue = true;
        }
    }

    return containsClue;
}

function fill(board, sr, sc, h, w, val) {
    for (let r = sr; r < sr + h; r++) {
        for (let c = sc; c < sc + w; c++) {
            board[r][c] = val;
        }
    }
}

function draw(solution) {
    solution.forEach(region => {
        for (let r = region.sr; r < region.sr + region.h; r++) {
            for (let c = region.sc; c < region.sc + region.w; c++) {
                grid[r][c].element.style.background = "#bde0fe";
            }
        }
    });
}

function clearBoard() {
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            grid[r][c].element.style.background = "white";
        }
    }
}

function resetGrid() {
    createGrid();
}

createGrid();