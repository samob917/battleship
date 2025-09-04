
function arrInList(list, arr) {
    for (compArr of list) {
        if (arr[0] === compArr[0] & arr[1] === compArr[1]) {
            return true
        }
    }
    return false
}


function makeBoard(Player, boardDiv) {
    console.log(Player.gameboard.hits)
    console.log(arrInList(Player.gameboard.hits, [1,1]))
    for (let i = 0; i < 10; i++) {
        for (let j = 0; j < 10; j++) {
            let newDiv = document.createElement("div")
            newDiv.dataset.row = i;
            newDiv.dataset.column = j;
            if (arrInList(Player.gameboard.hits,[i,j])) {
                newDiv.style.background = "green"
            } else if (arrInList(Player.gameboard.misses,[i,j])) {
                newDiv.style.background = "red"
            }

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