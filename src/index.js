const Player = require("./player")

Player1 = Player()
Player1.gameboard.place(3, [1,1], "down")
Player1.gameboard.place(5, [4,4], "right")

Player2 = Player()
Player2.gameboard.place(2, [2,3], "up")
Player2.gameboard.place(6, [9,3], "right")

const p1Div = document.querySelector("#p1Div")
const test = document.createElement("h2")
test.textContent = "Hello World"
p1Div.appendChild(test)
