import Gameboard from "./gameboard"

function Player() {
    player = {}
    player.gameboard = Gameboard();
    return player
}

module.exports = Player