function Ship(length) {
    let ship = {};
    ship.sunk = false
    ship.length = length;
    ship.hits = 0
    ship.isSunk = function () {
        if (ship.length <= ship.hits) {
            return true
        } else {
            return false
        }
    }
    ship.hit = function () {
        ship.hits++
        ship.sunk = ship.isSunk()
    }
    return ship
}

module.exports = Ship