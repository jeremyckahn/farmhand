import { carrot } from '../data/items.js'
import { fertilizerType, toolLevel, toolType } from '../enums.js'
import { getCowStub } from '../test-utils/stubs/cowStub.js'

import { transformStateDataForImport } from './transformStateDataForImport.js'

describe('transformStateDataForImport', () => {
  let state: Partial<farmhand.state>

  beforeEach(() => {
    state = {
      dayCount: 100,
      experience: 10,
      inventoryLimit: 1000,
      loanBalance: 100,
      money: 1234,
      version: '1',
      cowBreedingPen: { cowId1: null, cowId2: null, daysUntilBirth: -1 },
      cowInventory: [],
    }
  })

  test('it returns a sanitized state without version', () => {
    const sanitizedState = transformStateDataForImport(state as any)
    const { version, ...stateWithoutVersion } = state

    expect(sanitizedState).toEqual(stateWithoutVersion)
  })

  test('it does not throw if cowBreedingPen and cowInventory are missing', () => {
    delete state.cowBreedingPen
    delete state.cowInventory

    const sanitizedState = transformStateDataForImport(state as any)

    expect(sanitizedState.cowBreedingPen).toBeUndefined()
  })

  test('it calculates experience from itemsSold if experience is 0', () => {
    state.experience = 0
    state.itemsSold = {
      carrot: 5,
      'carrot-seed': 10,
    }

    const sanitizedState = transformStateDataForImport(state as any)
    const { version, ...stateWithoutVersion } = state

    expect(sanitizedState).toEqual({
      ...stateWithoutVersion,
      experience: 5,
    })
  })

  test.each([
    // Valid state, no cowBreedingPen changes needed
    {
      cowBreedingPen: { cowId1: 'abc', cowId2: null, daysUntilBirth: 2 },
      cowInventory: [getCowStub({ id: 'abc' })],
      expectedCowBreedingPen: {
        cowId1: 'abc',
        cowId2: null,
        daysUntilBirth: 2,
      },
    },

    // Valid state, no cowBreedingPen changes needed
    {
      cowBreedingPen: { cowId1: 'abc', cowId2: 'def', daysUntilBirth: 2 },
      cowInventory: [getCowStub({ id: 'def' }), getCowStub({ id: 'abc' })],
      expectedCowBreedingPen: {
        cowId1: 'abc',
        cowId2: 'def',
        daysUntilBirth: 2,
      },
    },

    // Invalid state, cowBreedingPen needs to be fixed
    {
      cowBreedingPen: { cowId1: 'abc', cowId2: 'def', daysUntilBirth: 2 },
      cowInventory: [],
      expectedCowBreedingPen: {
        cowId1: null,
        cowId2: null,
        daysUntilBirth: -1,
      },
    },

    // Invalid state, cowBreedingPen needs to be fixed
    {
      cowBreedingPen: { cowId1: 'abc', cowId2: null, daysUntilBirth: 2 },
      cowInventory: [],
      expectedCowBreedingPen: {
        cowId1: null,
        cowId2: null,
        daysUntilBirth: -1,
      },
    },
  ])(
    'fixes corrupt cowBreedingPen if needed',
    ({ cowBreedingPen, cowInventory, expectedCowBreedingPen }) => {
      Object.assign(state, { cowBreedingPen, cowInventory })

      const sanitizedState = transformStateDataForImport(state as any)
      const { version, ...stateWithoutVersion } = state

      expect(sanitizedState).toEqual({
        ...stateWithoutVersion,
        cowBreedingPen: expectedCowBreedingPen,
      })
    }
  )

  test('backfills a missing AXE toolLevel to UNAVAILABLE when the player has not reached the unlock level yet', () => {
    state.experience = 10 // well below the level that unlocks the axe
    state.toolLevels = {
      SCYTHE: toolLevel.DEFAULT,
      SHOVEL: toolLevel.DEFAULT,
      HOE: toolLevel.DEFAULT,
      WATERING_CAN: toolLevel.DEFAULT,
    } as farmhand.state['toolLevels']

    const sanitizedState = transformStateDataForImport(state as any)

    expect(sanitizedState.toolLevels).toEqual({
      SCYTHE: toolLevel.DEFAULT,
      SHOVEL: toolLevel.DEFAULT,
      HOE: toolLevel.DEFAULT,
      WATERING_CAN: toolLevel.DEFAULT,
      [toolType.AXE]: toolLevel.UNAVAILABLE,
      [toolType.PICKER_POLE]: toolLevel.UNAVAILABLE,
    })
  })

  test('backfills a missing AXE toolLevel to DEFAULT when the player has already passed the unlock level', () => {
    // A save this far along never gets another chance to unlock the axe
    // retroactively - processLevelUp only fires on a new level-up crossing
    // the threshold, not on load - so it should come back unlocked rather
    // than staying UNAVAILABLE forever.
    state.experience = 20000 // level 15+, past the axe's unlock level
    state.toolLevels = {
      SCYTHE: toolLevel.DEFAULT,
      SHOVEL: toolLevel.DEFAULT,
      HOE: toolLevel.DEFAULT,
      WATERING_CAN: toolLevel.DEFAULT,
    } as farmhand.state['toolLevels']

    const sanitizedState = transformStateDataForImport(state as any)

    expect(sanitizedState.toolLevels).toEqual({
      SCYTHE: toolLevel.DEFAULT,
      SHOVEL: toolLevel.DEFAULT,
      HOE: toolLevel.DEFAULT,
      WATERING_CAN: toolLevel.DEFAULT,
      [toolType.AXE]: toolLevel.DEFAULT,
      [toolType.PICKER_POLE]: toolLevel.DEFAULT,
    })
  })

  test('leaves an already-present AXE toolLevel untouched', () => {
    state.toolLevels = {
      AXE: toolLevel.BRONZE,
      PICKER_POLE: toolLevel.BRONZE,
      SCYTHE: toolLevel.DEFAULT,
      SHOVEL: toolLevel.DEFAULT,
      HOE: toolLevel.DEFAULT,
      WATERING_CAN: toolLevel.DEFAULT,
    } as farmhand.state['toolLevels']

    const sanitizedState = transformStateDataForImport(state as any)

    expect(sanitizedState.toolLevels).toEqual(state.toolLevels)
  })

  test('backfills a missing PICKER_POLE toolLevel to UNAVAILABLE when the player has not reached the unlock level yet', () => {
    state.experience = 10 // well below the level that unlocks the picker pole
    state.toolLevels = {
      AXE: toolLevel.UNAVAILABLE,
      SCYTHE: toolLevel.DEFAULT,
      SHOVEL: toolLevel.DEFAULT,
      HOE: toolLevel.DEFAULT,
      WATERING_CAN: toolLevel.DEFAULT,
    } as farmhand.state['toolLevels']

    const sanitizedState = transformStateDataForImport(state as any)

    expect(sanitizedState.toolLevels).toEqual({
      AXE: toolLevel.UNAVAILABLE,
      SCYTHE: toolLevel.DEFAULT,
      SHOVEL: toolLevel.DEFAULT,
      HOE: toolLevel.DEFAULT,
      WATERING_CAN: toolLevel.DEFAULT,
      [toolType.PICKER_POLE]: toolLevel.UNAVAILABLE,
    })
  })

  test('backfills a missing PICKER_POLE toolLevel to DEFAULT when the player has already passed the unlock level', () => {
    state.experience = 20000 // level 15+, past the picker pole's unlock level
    state.toolLevels = {
      AXE: toolLevel.DEFAULT,
      SCYTHE: toolLevel.DEFAULT,
      SHOVEL: toolLevel.DEFAULT,
      HOE: toolLevel.DEFAULT,
      WATERING_CAN: toolLevel.DEFAULT,
    } as farmhand.state['toolLevels']

    const sanitizedState = transformStateDataForImport(state as any)

    expect(sanitizedState.toolLevels).toEqual({
      AXE: toolLevel.DEFAULT,
      SCYTHE: toolLevel.DEFAULT,
      SHOVEL: toolLevel.DEFAULT,
      HOE: toolLevel.DEFAULT,
      WATERING_CAN: toolLevel.DEFAULT,
      [toolType.PICKER_POLE]: toolLevel.DEFAULT,
    })
  })

  test('leaves an already-present PICKER_POLE toolLevel untouched', () => {
    state.toolLevels = {
      AXE: toolLevel.DEFAULT,
      PICKER_POLE: toolLevel.BRONZE,
      SCYTHE: toolLevel.DEFAULT,
      SHOVEL: toolLevel.DEFAULT,
      HOE: toolLevel.DEFAULT,
      WATERING_CAN: toolLevel.DEFAULT,
    } as farmhand.state['toolLevels']

    const sanitizedState = transformStateDataForImport(state as any)

    expect(sanitizedState.toolLevels).toEqual(state.toolLevels)
  })

  test('repairs a NaN money balance to 0', () => {
    state.money = NaN

    expect(transformStateDataForImport(state as any).money).toBe(0)
  })

  test('recomputes a NaN experience from itemsSold', () => {
    state.experience = NaN
    state.itemsSold = { carrot: 5 }

    expect(transformStateDataForImport(state as any).experience).toBe(5)
  })

  describe('saves with units that predate model fields', () => {
    const getLegacyCow = (id: string) => {
      const { timesTraded, originalOwnerId, ownerId, ...legacyCow } =
        getCowStub({ id })

      return legacyCow
    }

    test("makes cows that predate cow trading the player's", () => {
      state.playerId = 'player'
      state.cowInventory = [
        getLegacyCow('old'),
        getCowStub({ id: 'new' }),
      ] as any

      const sanitizedState = transformStateDataForImport(state as any)

      expect(sanitizedState.cowInventory.map(({ id }) => id)).toEqual([
        'old',
        'new',
      ])
      expect(sanitizedState.cowInventory[0]).toMatchObject({
        ownerId: 'player',
        originalOwnerId: 'player',
        timesTraded: 0,
      })
    })

    test('assigns pre-rename players their legacy id as cow owner', () => {
      ;(state as any).id = 'legacy-player-id'
      state.cowInventory = [getLegacyCow('old')] as any

      const sanitizedState = transformStateDataForImport(state as any)

      expect(sanitizedState.cowInventory[0].ownerId).toBe('legacy-player-id')
    })

    test('backfills a cowForSale that predates cow trading as unowned', () => {
      state.cowForSale = getLegacyCow('for-sale') as any

      expect(
        transformStateDataForImport(state as any).cowForSale
      ).toMatchObject({
        id: 'for-sale',
        ownerId: '',
        originalOwnerId: '',
        timesTraded: 0,
      })
    })

    test('discards an empty cowForSale from early saves', () => {
      state.cowForSale = {} as any

      expect(transformStateDataForImport(state as any)).not.toHaveProperty(
        'cowForSale'
      )
    })

    test('converts plots planted before fertilizerType existed', () => {
      state.field = [[{ itemId: 'carrot', isFertilized: true }, null]] as any

      expect(
        transformStateDataForImport(state as any).field[0][0]
      ).toMatchObject({
        itemId: 'carrot',
        fertilizerType: fertilizerType.STANDARD,
      })
    })

    test('converts notifications persisted before severity levels', () => {
      state.newDayNotifications = ['It rained'] as any
      state.notificationLog = [{ day: 4, notifications: ['It rained'] }] as any

      const sanitizedState = transformStateDataForImport(state as any)

      expect(sanitizedState.newDayNotifications).toEqual([
        { message: 'It rained', severity: 'info' },
      ])
      expect(sanitizedState.notificationLog).toEqual([
        {
          day: 4,
          notifications: {
            error: [],
            info: ['It rained'],
            success: [],
            warning: [],
          },
        },
      ])
    })
  })
})
