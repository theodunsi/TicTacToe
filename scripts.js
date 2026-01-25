const gameBoard = (function () {
    //Private array to store the board 9 spots
    const board = ['', '', '', '', '', '', '', '', ''];

    //Place a marker on the board
    const placeMarker = function(index, marker) {
        board[index] = marker;
    };

    //Return board array after marker is placed
    const getBoard = function() {
        return board;
    };

    //Reset board for new game
    const resetBoard = function() {
        board.fill('');
    };

    return { 
        placeMarker,
        getBoard,
        resetBoard 
    }
})();

function createPlayer(name,marker) {
    return { name, marker };
}

const gameController = (function () {
    let currentPlayer = null;
    let gameActive = false;
    let winner = null;

    //Create 2 players
    const player1 = createPlayer("ajayi", "X");
    const player2 = createPlayer("ope", "O");

    const getCurrentPlayer = function() {
        return currentPlayer;
    }

    const startGame = function() {
        //Reset the game
        gameBoard.resetBoard();

        //Set current player
        currentPlayer = player1;

        //Set game as active
        gameActive = true;
    }

    const playTurn = function(index) {
        //Play current player marker
        gameBoard.placeMarker(index, currentPlayer.marker);

        //Check for win
        const hasWon = checkWin()
        if (hasWon) {
            return;
        }
        
        //Check for tie
        const board = gameBoard.getBoard();
        if (!board.includes('')) {
            gameActive = false;
            winner = null;
            return;
        }

        //Switch players
        if (currentPlayer === player1) {
            currentPlayer = player2;
        }
        else { currentPlayer = player1 }
    }

    const winningCombinations = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
        [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
        [0, 4, 8], [2, 4, 6]             // diagonals
    ];

    const checkWin = function() {
        const board = gameBoard.getBoard();

        for (combination of winningCombinations) {
            if (board[combination[0]] === currentPlayer.marker
                && board[combination[1]] === currentPlayer.marker
                && board[combination[2]] === currentPlayer.marker) {
                gameActive = false;
                winner = currentPlayer;
                return true;
            }
        }
        return false;
    }

    const isGameActive = function() {
        return gameActive;
    }

    const getWinner = function() {
        return winner;
    }

    return {
        getCurrentPlayer,
        startGame,
        playTurn,
        isGameActive,
        getWinner
    }
})();
 

const displayController = (function() {
    //Render gameboard
    const renderBoard = function() {
        const board = gameBoard.getBoard();
        const boardDiv = document.querySelector(".gameboard")

        //Clear gameboard before render to prevent duplicates
        boardDiv.innerHTML = "";

        //Display content of gameboard
        for (let i = 0; i < board.length; i++) {
            const div = document.createElement("div");
            div.addEventListener("click", () => {
                if (gameController.isGameActive()) {
                    gameController.playTurn(i);
                }
                renderBoard();
            });
            div.textContent = board[i];
            boardDiv.appendChild(div);
        }
        displayResult();
    }

    //Display winner
    const displayResult = function() {
        if (!gameController.isGameActive()) {
            const winner = gameController.getWinner();
            const gameStatus = document.querySelector(".game-status");

            if (winner !== null) {
                gameStatus.textContent = `${winner.name} wins!`;
            }
            else if (winner === null) {
                gameStatus.textContent = "A tie!"
            }
        }
    }

    return {
        renderBoard,
        displayResult
    }
})();