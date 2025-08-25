function makeBoard(Player, boardDiv) {
    for (let i = 0; i < 10; i++) {
        for (let j = 0; j < 10; j++) {
            let newDiv = document.createElement("div")
            newDiv.dataset.row = i;
            newDiv.dataset.column = j;
            newDiv.style.border = "1px solid black"
            newDiv.addEventListener("click", () => {
                newDiv.style.background = "red"
            })
            if (Player.gameboard.board[i][j]) {
                newDiv.textContent = "x";
                newDiv.addEventListener("click", () => {
                    newDiv.style.background = "green"
                })
            }
            boardDiv.appendChild(newDiv)
        }
    }
}

module.exports = makeBoard