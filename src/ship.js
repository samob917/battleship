function Ship(length) {
    let ship = {};
    ship.length = length;
    ship.hits = 0
    ship.hit = function () {
        ship.hits++
    }
    ship.isSunk = function () {
        if (ship.length === ship.hits) {
            return true
        } else {
            return false
        }
    }
    return ship
}

module.exports = Ship