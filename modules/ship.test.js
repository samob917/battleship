const Ship = require("./ship")



test('Set ship length to be 7', () => {
    let ship = Ship(7)
    expect(ship.length).toBe(7)
})

test('Number of times hit is 1', () => {
    let ship = Ship(7);
    ship.hit();
    expect(ship.hits).toBe(1)
})

test('Ship sunk is True', () => {
    let ship = Ship(2);
    ship.hit();
    ship.hit();
    expect(ship.isSunk()).toBe(true)
})