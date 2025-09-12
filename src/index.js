const Player = require("./player")
const Style = require("./style.css")

Player1 = Player("Player 1")
Player2 = Player("Player 2")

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
            let hit = targetPlayer.gameboard.recieveAttack(coordinates)
            gameOver = targetPlayer.gameboard.checkAllSunk()
            if (gameOver) {
                setWinner(getPlayerTurn())
                console.log("Winner is", getWinner())
            } else if (hit) {
                console.log("Nice Hit")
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

    const placeShipsPrompt = function (player, shipLengths) {
        for (let i=0; i < shipLengths.length; i++) {
            let ship1Coords = prompt(`Provide x,y for ship of length ${shipLengths[i]}`).split(",")
            let ship1Direction = prompt("Direction")
            ship1Coords = [Number(ship1Coords[0]), Number(ship1Coords[1])]
            player.gameboard.place(shipLengths[i], ship1Coords, ship1Direction)
        }   
    }

    const placeShipsRandom = function (player, shipLengths) {
        for (let i=0; i < shipLengths.length; i++) {
            placed = false
            while (!placed) {
                let shipCoords = [Math.floor(Math.random()*10), Math.floor(Math.random()*10)]
                let directionDecision = Math.floor(Math.random()*4)
                let direction
                console.log(directionDecision)
                if (directionDecision === 0) {
                    direction = "right"
                } else if (directionDecision === 1) {
                    direction = "left"
                } else if (directionDecision === 2) {
                    direction = "up"
                } else { 
                    direction = "down"
                }
                placed = player.gameboard.place(shipLengths[i], shipCoords, direction)
            }
        }   
    }

    return {
        getWinner,
        getPlayerTurn,
        attack,
        getGameOver,
        placeShipsPrompt,
        placeShipsRandom
    }
}


function screenController(p1, p1Board, p2, p2Board, game) {
    let gameRunner = game
    const arrInList = function (list, arr) {
        for (compArr of list) {
            if (arr[0] === compArr[0] & arr[1] === compArr[1]) {
                return true
            }
        }
        return false
    }

    const makeBoard = function (Player, boardDiv) {
        boardDiv.innerHTML = ""
        for (let i = 0; i < 10; i++) {
            for (let j = 0; j < 10; j++) {
                let newDiv = document.createElement("div")
                newDiv.dataset.row = i;
                newDiv.dataset.column = j;
                newDiv.dataset.name = Player.name
                if (arrInList(Player.gameboard.hits,[i,j])) {
                    newDiv.style.background = "green"
                } else if (arrInList(Player.gameboard.misses,[i,j])) {
                    newDiv.style.background = "red"
                }
                if (Player.gameboard.board[i][j]) {
                    newDiv.textContent = "x"
                }
                console.log(Player.gameboard.board[i][j])
                newDiv.style.border = "1px solid black"
                boardDiv.appendChild(newDiv)
            }
        }
    }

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

    const botTurn = function () {
        while (p2.name === game.getPlayerTurn()) {
            let coords = [Math.floor(Math.random()*10), Math.floor(Math.random()*10)]
            if (!arrInList(p1.gameboard.hits, coords) & !arrInList(p1.gameboard.misses, coords)) {
                game.attack(coords)
            }
            if (game.getGameOver()) {
                displayWinner()
                writeScreen()
                addNewGame()
                break
            } else {
                displayTurn()
                writeScreen()
            }
        }
    }

    const handleClick = function (e) {
        const row = e.target.dataset.row
        const col = e.target.dataset.column
        const playerName = e.target.dataset.name
        if (playerName !== game.getPlayerTurn()) {
            console.log(row, col, playerName)
            game.attack([Number(row), Number(col)])
            if (game.getGameOver()) {
                displayWinner()
                writeScreen()
                addNewGame()
            } else {
                displayTurn()
                writeScreen()
                botTurn()
            }
        }
    }
    p1Board.addEventListener("click", handleClick)
    p2Board.addEventListener("click", handleClick)

    const displayWinner = function () {
        const winner = document.querySelector(".winner")
        const turn = document.querySelector(".turn")
        winner.textContent = `${game.getWinner()} Wins!`
        turn.textContent = ''
    }

    const addNewGame = function () {
        const main = document.querySelector(".main")
        const newGame = document.createElement("button")
        const winner = document.querySelector(".winner")
        newGame.textContent = "Start New Game"
        newGame.addEventListener("click", (e) => {
            p1.gameboard.resetData()
            p2.gameboard.resetData()
            game = gameController(p1, p2, game.getWinner())
            game.placeShipsRandom(p2, [3, 2, 1])
            game.placeShipsPrompt(p1, [3, 2, 1])
            displayTurn()
            writeScreen()
            winner.textContent=""
            e.target.parentNode.removeChild(e.target)
            if (game.getPlayerTurn() === Player2.name) {
                screen.botTurn()
            }
        })
        main.appendChild(newGame)
    }

    return {
        writeScreen,
        displayTurn,
        botTurn
    }
}
const game = gameController() 
game.placeShipsRandom(Player2, [3, 2, 1])
game.placeShipsPrompt(Player1, [3, 2, 1])
const screen = screenController(Player1, p1Board, Player2, p2Board, game)
screen.writeScreen()
screen.displayTurn()
if (game.getPlayerTurn() === Player2.name) {
    screen.botTurn()
}
/* 
Plan:
    Write boards to screen. Say who's turn it is. 
    They click on the other persons board. This triggers an attack.
    The boards are rewritten. Say who's turn it is.
    If game is over, Write game over ___ wins.
*/

