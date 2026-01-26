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
    let player1 = null;
    let player2 = null;

    const getCurrentPlayer = function() {
        return currentPlayer;
    }

    const startGame = function() {
        //Create players
        let player1Input = document.getElementById("player1");      
        let player2Input = document.getElementById("player2");
        player1 = createPlayer(player1Input.value, "X");
        player2 = createPlayer(player2Input.value, "O");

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
    const gameStatus = document.querySelector(".game-status");

    // div.addEventListener("click", () => {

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
        //Once a game is over
        if (!gameController.isGameActive()) {
            const winner = gameController.getWinner();

            //Check for win or tie
            if (winner !== null) {
                gameStatus.textContent = `${winner.name} wins!`;
            }
            else if (winner === null) {
                gameStatus.textContent = "A tie!"
            }
        }

        //Display current players's turn
        else {
            gameStatus.textContent = `${gameController.getCurrentPlayer().name}'s turn`
        }
    }

    const resetGame = function() {
        const resetGame = document.querySelector(".reset-game")
        const dialog = document.querySelector(".dialog");
        const form = document.querySelector(".form");
        const newGame = document.querySelector(".new-game");
        
        //Listener: Button Click
        resetGame.addEventListener("click", () => { 
            if (resetGame.textContent === "Start Game") {
                console.log("Opening dialog...");
                dialog.showModal();
                resetGame.textContent = "Play Again";
            }
            else {
                gameController.startGame();
                renderBoard();
                gameStatus.textContent = "";
            }
        });

        //Listener: Form Submit
        form.addEventListener("submit", () => {
            newGame.style.display = "block";
            gameController.startGame();
            renderBoard();
            gameStatus.textContent = "";
            dialog.close();
        });

        //Listener; New Game
        newGame.addEventListener("click", () => {
            dialog.showModal();
        });
    };
    
    resetGame();

    return {
        renderBoard,
        displayResult,
    }
})();
