const Gameboard = require("./gameboard")

function Player() {
    let player = {};
    player.gameboard = Gameboard();
    return player
}

module.exports = Player
