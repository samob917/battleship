const Ship = require("./ship")



test('Set ship length to be 7', () => {
    let ship = Ship(7)
    expect(ship.length).toBe(7)
})