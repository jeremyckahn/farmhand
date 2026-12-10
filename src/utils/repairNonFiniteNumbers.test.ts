import { repairNonFiniteNumbers } from './repairNonFiniteNumbers.js'

describe('repairNonFiniteNumbers', () => {
  test('returns the same reference when nothing needs repairing', () => {
    const state = { money: 5, field: [[null, { daysOld: 1 }]], farmName: 'x' }

    expect(repairNonFiniteNumbers(state)).toBe(state)
  })

  test('replaces NaN and ±Infinity with 0 at any depth', () => {
    expect(
      repairNonFiniteNumbers({
        money: NaN,
        historicalDailyRevenue: [1, Infinity, -Infinity],
        cowInventory: [{ id: 'abc', happiness: NaN }],
        itemsSold: { carrot: NaN },
      })
    ).toEqual({
      money: 0,
      historicalDailyRevenue: [1, 0, 0],
      cowInventory: [{ id: 'abc', happiness: 0 }],
      itemsSold: { carrot: 0 },
    })
  })

  test('leaves null and non-number values alone', () => {
    const state = { activePlayers: null, money: '5', isOnline: false }

    expect(repairNonFiniteNumbers(state)).toBe(state)
  })

  test('does not walk into class instances', () => {
    class Room {
      peers = NaN
    }
    const room = new Room()

    expect(repairNonFiniteNumbers({ peerRoom: room })).toEqual({
      peerRoom: room,
    })
    expect(room.peers).toBeNaN()
  })

  test('does not mutate its input', () => {
    const state = { money: NaN, itemsSold: { carrot: NaN } }

    repairNonFiniteNumbers(state)

    expect(state).toEqual({ money: NaN, itemsSold: { carrot: NaN } })
  })
})
