const Gameboard = require("./gameboard")


test('Place ship of length 3 at coordinate (0,0) going down', () => {
    let gameboard = Gameboard()
    expect(gameboard.place(3, [0,0], 'down')).toBe(true)
})

test('Place ship of length 3 at coordinate (9,9) going right', () => {
    let gameboard = Gameboard()
    expect(gameboard.place(3, [9,9], 'right')).toBe(false)
})

test('Hit a ship with an attack', () => {
    let gameboard = Gameboard()
    gameboard.place(2, [0,0], 'down')
    expect(gameboard.receiveAttack([0,0])).toBe(true)
})

test('Miss a ship with an attack', () => {
    let gameboard = Gameboard()
    gameboard.place(2, [0,0], 'down')
    expect(gameboard.receiveAttack([4,4])).toBe(false)
})

test('Gameboard tracks miss at (4,4)', () => {
    let gameboard = Gameboard()
    gameboard.place(2, [0,0], 'down')
    gameboard.receiveAttack([4,4])
    expect(gameboard.misses).toEqual([[4,4]])
})

test('All ships sunk should be False', () => {
    let gameboard = Gameboard()
    gameboard.place(2, [0,0], 'down')
    gameboard.receiveAttack([4,4])
    expect(gameboard.allSunk).toBe(false)
})

test('All ships sunk should be True', () => {
    let gameboard = Gameboard()
    gameboard.place(2, [0,0], 'down')
    gameboard.receiveAttack([0,0])
    gameboard.receiveAttack([0,1])
    expect(gameboard.allSunk).toBe(true)
})

