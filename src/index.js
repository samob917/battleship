const Player = require("./player")
const Style = require("./style.css")
const makeBoard = require("./makeBoard")

Player1 = Player()
Player1.gameboard.place(3, [1,1], "down")
Player1.gameboard.place(5, [4,4], "right")

Player2 = Player()
Player2.gameboard.place(2, [2,3], "up")
Player2.gameboard.place(6, [3,4], "right")

const p1Div = document.querySelector("#p1Div")
const test = document.createElement("h2")
test.textContent = "Hello World"
p1Div.appendChild(test)



const p1Board = document.querySelector("#p1Div .board");
makeBoard(Player1, p1Board)

const p2Board = document.querySelector("#p2Div .board");
makeBoard(Player2, p2Board)


function gameController(player1Name = "P1", player2Name = "p2", prevWinner = null) {
    const getPlayerTurn = function () {
        if (prevWinner === null) {
        playerTurn = Math.random() < 0.5 ? player1Name : player2Name
        } else {
            playerTurn = prevWinner === player1Name ? player1Name : player2Name
        }
        return playerTurn
    }
    

    return {
        getPlayerTurn
    }

}
const game = gameController() 
console.log(game.getPlayerTurn())


function screenController() {

}

