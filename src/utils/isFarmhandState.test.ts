import { getCowStub } from '../test-utils/stubs/cowStub.js'

import {
  getInvalidStateMembers,
  isFarmhandState,
  repairStateMembers,
} from './isFarmhandState.js'

describe('isFarmhandState', () => {
  test('accepts an empty blob - absence is the caller pre-fill contract', () => {
    expect(isFarmhandState({})).toBe(true)
  })

  test('rejects a wrong-typed member and names it', () => {
    expect(isFarmhandState({ money: 'a lot' })).toBe(false)
    expect(getInvalidStateMembers({ money: 'a lot' })).toEqual(['money'])
  })

  test('ignores extra (legacy) keys', () => {
    expect(isFarmhandState({ money: 5, ancientKey: true })).toBe(true)
  })

  test('treats a present-undefined member as absent', () => {
    expect(isFarmhandState({ money: undefined })).toBe(true)
  })

  test('checks record values, not keys', () => {
    expect(
      isFarmhandState({ itemsSold: { carrot: 3, 'ancient-item': 1 } })
    ).toBe(true)
    expect(isFarmhandState({ itemsSold: { carrot: 'three' } })).toBe(false)
  })

  test('checks arrays element by element', () => {
    expect(isFarmhandState({ cowInventory: [getCowStub()] })).toBe(true)
    expect(isFarmhandState({ cowInventory: [getCowStub(), 'garbage'] })).toBe(
      false
    )
  })

  test('checks 2d plot arrays cell by cell', () => {
    const validCell = { itemId: 'carrot', fertilizerType: 'NONE' }

    expect(isFarmhandState({ field: [[validCell, null]] })).toBe(true)
    expect(isFarmhandState({ field: [[{ itemId: 123 }]] })).toBe(false)
  })

  test('checks enum members against the enum value set, not prototype keys', () => {
    expect(isFarmhandState({ stageFocus: 'HOME' })).toBe(true)
    expect(isFarmhandState({ stageFocus: 'constructor' })).toBe(false)
  })

  test('checks nested units as whole shapes', () => {
    expect(isFarmhandState({ cowForSale: getCowStub() })).toBe(true)
    expect(isFarmhandState({ cowForSale: { id: 'partial' } })).toBe(false)
  })

  test('a non-object blob is invalid', () => {
    expect(isFarmhandState('nope' as unknown as Record<string, unknown>)).toBe(
      false
    )
  })

  test('accepts a saved farmhandShuffle in the external library wire format', () => {
    // The persisted match format is owned by the external match library and
    // has drifted from the in-memory model: a 0.1.0 save stores matchState
    // as a phase string, and older saves predate the later-added counters.
    expect(
      isFarmhandState({
        farmhandShuffle: {
          isMatchInProgress: true,
          wager: 50,
          serializedMatch: {
            libraryVersion: '0.1.0',
            matchState: 'WAITING_FOR_PLAYER_TURN_ACTION',
            match: { sessionOwnerPlayerId: 'abc' },
            botState: { cropsToPlayDuringTurn: 0 },
            userPlayerId: 'abc',
            opponentPlayerId: 'bot',
          },
        },
      })
    ).toBe(true)

    // A core-era save without the later-added counters must still import.
    expect(
      isFarmhandState({
        farmhandShuffle: { isMatchInProgress: false, wager: 50 },
      })
    ).toBe(true)
  })

  test('does not call prototype members as checkers', () => {
    const blob = JSON.parse(
      '{"__proto__": 1, "constructor": 2, "toString": 3, "money": 5}'
    )

    expect(isFarmhandState(blob)).toBe(true)
    expect(repairStateMembers(blob)).toBe(blob)
  })
})

describe('repairStateMembers', () => {
  test('returns the same reference when nothing needs repairing', () => {
    const blob = {
      money: 5,
      cowInventory: [getCowStub()],
      field: [[{ itemId: 'carrot', fertilizerType: 'NONE' }, null]],
    }

    expect(repairStateMembers(blob)).toBe(blob)
  })

  test.each([null, NaN, Infinity, -Infinity])(
    'repairs %s in a top-level number member to 0',
    value => {
      const repaired = repairStateMembers({ money: value, dayCount: 3 })

      expect(repaired).toEqual({ money: 0, dayCount: 3 })
      expect(isFarmhandState(repaired)).toBe(true)
    }
  )

  test('repairs non-finite numbers inside nested units, arrays and records', () => {
    const cow = getCowStub({ id: 'abc' })
    const blob = {
      cowInventory: [{ ...cow, happiness: null }],
      field: [
        [{ itemId: 'carrot', fertilizerType: 'NONE', daysOld: NaN }, null],
      ],
      forest: [[{ forageableId: 'acorn', daysOld: null }, null]],
      historicalDailyRevenue: [1, null, 3],
      itemsSold: { carrot: null },
      priceCrashes: { carrot: { itemId: 'carrot', daysRemaining: null } },
    }

    const repaired = repairStateMembers(blob)

    expect(repaired).toEqual({
      cowInventory: [{ ...cow, happiness: 0 }],
      field: [[{ itemId: 'carrot', fertilizerType: 'NONE', daysOld: 0 }, null]],
      forest: [[{ forageableId: 'acorn', daysOld: 0 }, null]],
      historicalDailyRevenue: [1, 0, 3],
      itemsSold: { carrot: 0 },
      priceCrashes: { carrot: { itemId: 'carrot', daysRemaining: 0 } },
    })
    expect(isFarmhandState(repaired)).toBe(true)
  })

  test('keeps null in nullable slots', () => {
    const blob = {
      activePlayers: null,
      cowBreedingPen: { cowId1: null, cowId2: null, daysUntilBirth: -1 },
      latestNotification: null,
    }

    expect(repairStateMembers(blob)).toBe(blob)
  })

  test('does not coerce wrong-typed values', () => {
    const repaired = repairStateMembers({ money: 'a lot' })

    expect(repaired).toEqual({ money: 'a lot' })
    expect(isFarmhandState(repaired)).toBe(false)
  })

  test('does not mutate its input', () => {
    const blob = { money: null, itemsSold: { carrot: null } }

    repairStateMembers(blob)

    expect(blob).toEqual({ money: null, itemsSold: { carrot: null } })
  })
})
