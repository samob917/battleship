let Ship = require('./ship')

function Gameboard() {
    let gameboard = {}
    gameboard.board = []
    for (let i = 0; i < 10; i++) {
        gameboard.board[i] = Array(10);
    }
    gameboard.misses = []
    gameboard.place = function (length, coordinates, direction) {
        let ship = Ship(length);
        const i = coordinates[0];
        const j = coordinates[1];
        switch (direction) {
            case 'up': 
                if (j-length < 0) {
                    return false
                }
                for (let d=0; d<length; d++) {
                    gameboard.board[i][j-d] = ship
                }
                break;
            case 'down':
                if (j+length > 10) {
                    return false
                }
                for (let d=0; d<length; d++) {
                    gameboard.board[i][j+d] = ship
                }
                break;
            case 'right':
                if (i+length > 10) {
                    return false
                }
                for (let d=0; d<length; d++) {
                    gameboard.board[i+d][j] = ship
                }
                break;
            case 'left':
                if (i-length<0) {
                    return false
                }
                for (let d=0; d<length; d++) {
                    gameboard.board[i-d][j] = ship
                }
                break;
        }
        return true
    }

    gameboard.receiveAttack = function (coordinates) {
        let x = coordinates[0]
        let y = coordinates[1]
        let potentialShip = gameboard.board[x][y]
        if (potentialShip) {
            potentialShip.hit()
            return true
        } else {
            gameboard.misses.push([x,y])
            return false
        }
    }
    return gameboard
}

module.exports = Gameboard