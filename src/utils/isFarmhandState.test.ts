import { getCowStub } from '../test-utils/stubs/cowStub.js'

import { getInvalidStateMembers, isFarmhandState } from './isFarmhandState.js'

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
})
