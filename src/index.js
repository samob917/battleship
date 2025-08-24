const Player = require("./player")
const Style = require("./style.css")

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
for (let i = 0; i < 10; i++) {
    for (let j = 0; j < 10; j++) {
        let newDiv = document.createElement("div")
        newDiv.style.border = "1px solid black"
        newDiv.addEventListener("click", () => {
            newDiv.style.background = "red"
        })
        if (Player1.gameboard.board[i][j]) {
            newDiv.textContent = "x";
            newDiv.addEventListener("click", () => {
                newDiv.style.background = "green"
            })
        }
        p1Board.appendChild(newDiv)
    }
}

const p2Board = document.querySelector("#p2Div .board");
for (let i = 0; i < 10; i++) {
    for (let j = 0; j < 10; j++) {
        let newDiv = document.createElement("div")
        newDiv.style.border = "1px solid black"
        if (Player2.gameboard.board[i][j]) {
            newDiv.textContent = "x";
        }
        p2Board.appendChild(newDiv)
    }
}


