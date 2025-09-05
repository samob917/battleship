const Player = require("./player")
const Style = require("./style.css")
const makeBoard = require("./makeBoard")

Player1 = Player("Player 1")
Player1.gameboard.place(3, [1,1], "down")
Player1.gameboard.place(5, [4,4], "right")
Player1.gameboard.misses.push([0,3])
Player1.gameboard.hits.push([1,1])

Player2 = Player("Player 2")
Player2.gameboard.place(2, [2,3], "up")
Player2.gameboard.place(6, [3,4], "right")

const p1Div = document.querySelector("#p1Div")
const test = document.createElement("h2")
test.textContent = "Hello World"
p1Div.appendChild(test)



const p1Board = document.querySelector("#p1Div .board");
const p2Board = document.querySelector("#p2Div .board");


function gameController(player1 = Player1, player2 = Player2, prevWinner = null) {
    /* 
    The gameController should be able to play a full game. Pick whoever goes first, they 
    make an attack, the attack either hits or misses. If hits check if game over, 
    if not, they attack again, otherwise end. If misses, other players turn

    */
    
    let gameOver = false
    let winner = null

     const getFirstTurn = function () {
        if (prevWinner === null) {
            toSet = Math.random() < 0.5 ? player1 : player2
            return toSet.name
        } else {
            toSet = prevWinner === player1 ? player1 : player2
            return toSet.name
        }
    }

    let playerTurn = getFirstTurn()
    console.log(playerTurn)
    
    const getPlayerTurn = function () {
            return playerTurn
    }
    const setPlayerTurn = function (player) {
        playerTurn = player
    }

   
    const switchPlayer = function () {
        setPlayerTurn(getPlayerTurn() === player1.name ? player2.name : player1.name)
    }

    const setWinner = function (player) {
        winner = player
    }

    const attack = function (coordinates) {
        if (!gameOver) {
            targetPlayer = getPlayerTurn() === player1.name ? player2 : player1
            targetPlayer.gameboard.recieveAttack(coordinates)
            gameOver = targetPlayer.gameboard.checkAllSunk()
            if (gameOver) {
                setWinner(getPlayerTurn())
            } else {
                switchPlayer()
            }
        }
    }

    const getWinner = function() {
        return winner
    }

    const getGameOver = function () {
        return gameOver
    }

    return {
        getWinner,
        getPlayerTurn,
        attack,
        getGameOver
    }
}
const game = gameController() 
console.log(game.getPlayerTurn())
console.log(game.attack([1,2]))


function screenController(p1, p1Board, p2, p2Board, game) {
    const writeScreen = function () {
        makeBoard(p1, p1Board);
        makeBoard(p2, p2Board)
    }

    const displayTurn = function () {
        const turn = document.querySelector(".turn")
        console.log("Player turn is")
        console.log(game.getPlayerTurn())
        turn.textContent = game.getPlayerTurn();
    }

    return {
        writeScreen,
        displayTurn
    }
}


const screen = screenController(Player1, p1Board, Player2, p2Board, game)
screen.writeScreen()
screen.displayTurn()
/* 
Plan:
    Write boards to screen. Say who's turn it is. 
    They click on the other persons board. This triggers an attack.
    The boards are rewritten. Say who's turn it is.
    If game is over, Write game over ___ wins.
*/

