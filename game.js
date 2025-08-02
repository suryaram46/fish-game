class Game2048 {
    constructor() {
        this.grid = [];
        this.score = 0;
        this.over = false;
        this.won = false;
        this.initializeGame();
        this.setupEventListeners();
    }

    initializeGame() {
        this.grid = Array(4).fill().map(() => Array(4).fill(0));
        this.addNewTile();
        this.addNewTile();
        this.updateTiles();
    }

    setupEventListeners() {
        document.addEventListener('keydown', (e) => this.handleKeyPress(e));
        document.querySelector('.restart-button').addEventListener('click', () => this.restart());
    }

    handleKeyPress(e) {
        if (this.over || this.won) return;

        const moves = {
            37: 'left',
            38: 'up',
            39: 'right',
            40: 'down'
        };

        const direction = moves[e.keyCode];
        if (direction) {
            this.move(direction);
        }
    }

    move(direction) {
        const before = JSON.stringify(this.grid);
        
        switch(direction) {
            case 'left':
                this.moveLeft();
                break;
            case 'right':
                this.moveRight();
                break;
            case 'up':
                this.moveUp();
                break;
            case 'down':
                this.moveDown();
                break;
        }

        const after = JSON.stringify(this.grid);
        if (before !== after) {
            this.addNewTile();
            this.updateTiles();
            this.checkGameStatus();
        }
    }

    moveLeft() {
        for (let i = 0; i < 4; i++) {
            let row = this.grid[i];
            row = row.filter(val => val !== 0);
            row = this.mergeRow(row);
            row = row.concat(Array(4 - row.length).fill(0));
            this.grid[i] = row;
        }
    }

    moveRight() {
        for (let i = 0; i < 4; i++) {
            let row = this.grid[i];
            row = row.filter(val => val !== 0);
            row = this.mergeRow(row.reverse());
            row = Array(4 - row.length).fill(0).concat(row);
            this.grid[i] = row;
        }
    }

    moveUp() {
        for (let i = 0; i < 4; i++) {
            let col = [];
            for (let j = 0; j < 4; j++) {
                col.push(this.grid[j][i]);
            }
            col = col.filter(val => val !== 0);
            col = this.mergeRow(col);
            col = col.concat(Array(4 - col.length).fill(0));
            for (let j = 0; j < 4; j++) {
                this.grid[j][i] = col[j];
            }
        }
    }

    moveDown() {
        for (let i = 0; i < 4; i++) {
            let col = [];
            for (let j = 0; j < 4; j++) {
                col.push(this.grid[j][i]);
            }
            col = col.filter(val => val !== 0);
            col = this.mergeRow(col.reverse());
            col = Array(4 - col.length).fill(0).concat(col);
            for (let j = 0; j < 4; j++) {
                this.grid[j][i] = col[j];
            }
        }
    }

    mergeRow(row) {
        for (let i = 0; i < row.length - 1; i++) {
            if (row[i] === row[i + 1]) {
                row[i] *= 2;
                this.score += row[i];
                row[i + 1] = 0;
                document.getElementById('score').textContent = this.score;
            }
        }
        return row.filter(val => val !== 0);
    }

    addNewTile() {
        const emptyCells = [];
        for (let i = 0; i < 4; i++) {
            for (let j = 0; j < 4; j++) {
                if (this.grid[i][j] === 0) {
                    emptyCells.push({x: i, y: j});
                }
            }
        }

        if (emptyCells.length === 0) return;

        const randomCell = emptyCells[Math.floor(Math.random() * emptyCells.length)];
        const value = Math.random() < 0.9 ? 2 : 4;
        this.grid[randomCell.x][randomCell.y] = value;
    }

    updateTiles() {
        const gridContainer = document.querySelector('.grid-container');
        gridContainer.innerHTML = '';

        for (let i = 0; i < 4; i++) {
            for (let j = 0; j < 4; j++) {
                if (this.grid[i][j] !== 0) {
                    const tile = document.createElement('div');
                    tile.className = `tile tile-${this.grid[i][j]}`;
                    tile.textContent = this.grid[i][j];
                    tile.style.top = `${i * 121.25}px`;
                    tile.style.left = `${j * 121.25}px`;
                    gridContainer.appendChild(tile);
                }
            }
        }
    }

    checkGameStatus() {
        if (this.grid.flat().includes(2048)) {
            this.won = true;
            this.showMessage('You won!');
        } else if (!this.movesAvailable()) {
            this.over = true;
            this.showMessage('Game over!');
        }
    }

    movesAvailable() {
        // Check for empty cells
        if (this.grid.flat().includes(0)) return true;

        // Check for adjacent cells with same value
        for (let i = 0; i < 4; i++) {
            for (let j = 0; j < 4; j++) {
                const value = this.grid[i][j];
                if (
                    (i < 3 && this.grid[i + 1][j] === value) ||
                    (j < 3 && this.grid[i][j + 1] === value)
                ) {
                    return true;
                }
            }
        }
        return false;
    }

    showMessage(message) {
        const gameMessage = document.querySelector('.game-message');
        const messageText = gameMessage.querySelector('p');
        messageText.textContent = message;
        gameMessage.style.display = 'block';
    }

    restart() {
        this.over = false;
        this.won = false;
        this.score = 0;
        document.getElementById('score').textContent = '0';
        this.initializeGame();
        document.querySelector('.game-message').style.display = 'none';
    }
}

// Initialize the game when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new Game2048();
});
