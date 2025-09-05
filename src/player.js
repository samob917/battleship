const Gameboard = require("./gameboard")

function Player(name) {
    let player = {};
    player.gameboard = Gameboard();
    player.name = name;
    return player
}

module.exports = Player
