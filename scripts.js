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
    }

    return { 
        placeMarker,
        getBoard 
    }
})();