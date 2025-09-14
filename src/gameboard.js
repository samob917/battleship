const Ship = require('./ship')

function Gameboard() {
    let gameboard = {}
    gameboard.board = []
    for (let i = 0; i < 10; i++) {
        gameboard.board[i] = Array(10);
    }
    gameboard.misses = []
    gameboard.hits = []
    gameboard.ships = []
    gameboard.allSunk = true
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
                    gameboard.board[j-d][i] = ship
                }
                break;
            case 'down':
                if (j+length > 10) {
                    return false
                }
                for (let d=0; d<length; d++) {
                    gameboard.board[j+d][i] = ship
                }
                break;
            case 'right':
                if (i+length > 10) {
                    return false
                }
                for (let d=0; d<length; d++) {
                    gameboard.board[j][i+d] = ship
                }
                break;
            case 'left':
                if (i-length<0) {
                    return false
                }
                for (let d=0; d<length; d++) {
                    gameboard.board[j][i-d] = ship
                }
                break;
        }
        gameboard.ships.push(ship)
        gameboard.allSunk = false
        return true
    }

    gameboard.recieveAttack = function (coordinates) {
        console.log(coordinates)
        let x = coordinates[0]
        let y = coordinates[1]
        let potentialShip = gameboard.board[x][y]
        if (potentialShip) {
            gameboard.hits.push([x,y])
            potentialShip.hit()
            gameboard.allSunk = gameboard.checkAllSunk()
            return true
        } else {
            gameboard.misses.push([x,y])
            gameboard.allSunk = gameboard.checkAllSunk()
            return false
        }
    }

    gameboard.checkAllSunk = function () {
        console.log("Checking if all are sunk")
        for (ship of gameboard.ships) {
            console.log(ship)
            if (!ship.sunk) {
                return false
            }
        }
        return true
    }

    gameboard.resetData = function () {
        gameboard.misses = []
        gameboard.hits = []
        gameboard.ships = []
        gameboard.allSunk = true
        gameboard.board = []
        for (let i = 0; i < 10; i++) {
            gameboard.board[i] = Array(10);
        }
    }

    return gameboard
}

module.exports = Gameboard