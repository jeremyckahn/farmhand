import { cowColors, fertilizerType, genders } from '../enums.js'
import { getCowStub } from '../test-utils/stubs/cowStub.js'

import {
  backfillLegacyCow,
  backfillLegacyField,
  backfillLegacyNewDayNotifications,
  backfillLegacyNotificationLog,
} from './backfillLegacyUnits.js'
import { isCow } from './isFarmhandState.js'

describe('backfillLegacyCow', () => {
  test('returns the same reference for a cow that needs no backfill', () => {
    const cow = getCowStub({ id: 'abc' })

    expect(backfillLegacyCow(cow, 'player')).toBe(cow)
  })

  test('returns non-objects untouched', () => {
    expect(backfillLegacyCow('a string', 'player')).toBe('a string')
    expect(backfillLegacyCow(null, 'player')).toBe(null)
  })

  test('fills the trade fields of a cow that predates cow trading', () => {
    const { timesTraded, originalOwnerId, ownerId, ...legacyCow } = getCowStub({
      id: 'abc',
    })

    const backfilledCow = backfillLegacyCow(legacyCow, 'player')

    expect(isCow(backfilledCow)).toBe(true)
    expect(backfilledCow).toMatchObject({
      ownerId: 'player',
      originalOwnerId: 'player',
      timesTraded: 0,
    })
  })

  test('keeps a present ownerId as the original owner', () => {
    const { originalOwnerId, ...legacyCow } = getCowStub({
      id: 'abc',
      ownerId: 'someone',
    })

    expect(backfillLegacyCow(legacyCow, 'player')).toMatchObject({
      ownerId: 'someone',
      originalOwnerId: 'someone',
    })
  })

  test('fills daysSinceProducingFertilizer for a cow that predates it', () => {
    const { daysSinceProducingFertilizer, ...legacyCow } = getCowStub({
      id: 'abc',
    })

    expect(backfillLegacyCow(legacyCow, 'player')).toMatchObject({
      daysSinceProducingFertilizer: 0,
    })
  })

  test('upgrades a pre-2020 cow (weight, no color or breeding fields)', () => {
    const legacyCow = {
      daysOld: 400,
      gender: genders.FEMALE,
      happiness: 0.5,
      happinessBoostsToday: 0,
      id: 'abc',
      name: 'Bessie',
      weight: 1000,
    }

    const backfilledCow = backfillLegacyCow(legacyCow, 'player')

    expect(isCow(backfilledCow)).toBe(true)
    expect(backfilledCow).toMatchObject({
      baseWeight: 1000,
      weightMultiplier: 1,
      color: cowColors.WHITE,
      colorsInBloodline: { [cowColors.WHITE]: true },
      happiness: 0.5,
      name: 'Bessie',
    })
  })

  test('leaves a present field of the wrong type for the guard to reject', () => {
    const { timesTraded, ...legacyCow } = getCowStub({ id: 'abc' })

    const backfilledCow = backfillLegacyCow(
      { ...legacyCow, happiness: 'very' },
      'player'
    )

    expect(backfilledCow).toMatchObject({ happiness: 'very', timesTraded: 0 })
    expect(isCow(backfilledCow)).toBe(false)
  })
})

describe('backfillLegacyField', () => {
  test('returns the same reference for a field that needs no backfill', () => {
    const field = [
      [{ itemId: 'carrot', fertilizerType: fertilizerType.NONE }, null],
    ]

    expect(backfillLegacyField(field)).toBe(field)
  })

  test('converts isFertilized to fertilizerType', () => {
    const field = [
      [
        { itemId: 'carrot', isFertilized: true },
        { itemId: 'pumpkin', isFertilized: false },
        { itemId: 'corn' },
        null,
      ],
    ]

    expect(backfillLegacyField(field)).toEqual([
      [
        {
          itemId: 'carrot',
          isFertilized: true,
          fertilizerType: fertilizerType.STANDARD,
        },
        {
          itemId: 'pumpkin',
          isFertilized: false,
          fertilizerType: fertilizerType.NONE,
        },
        { itemId: 'corn', fertilizerType: fertilizerType.NONE },
        null,
      ],
    ])
  })

  test('returns non-grids untouched', () => {
    expect(backfillLegacyField('garbage')).toBe('garbage')
  })
})

describe('backfillLegacyNewDayNotifications', () => {
  test('returns the same reference when nothing needs backfilling', () => {
    const notifications = [{ message: 'hi', severity: 'success' }]

    expect(backfillLegacyNewDayNotifications(notifications)).toBe(notifications)
  })

  test('converts pre-severity notifications and drops non-notifications', () => {
    expect(
      backfillLegacyNewDayNotifications([
        'It rained',
        { message: 'Crows!' },
        { message: 'Saved', severity: 'success' },
        42,
      ])
    ).toEqual([
      { message: 'It rained', severity: 'info' },
      { message: 'Crows!', severity: 'info' },
      { message: 'Saved', severity: 'success' },
    ])
  })
})

describe('backfillLegacyNotificationLog', () => {
  test('returns the same reference when nothing needs backfilling', () => {
    const log = [
      {
        day: 1,
        notifications: { error: [], info: ['a'], success: [], warning: [] },
      },
    ]

    expect(backfillLegacyNotificationLog(log)).toBe(log)
  })

  test('regroups pre-severity entries and drops entries without a day', () => {
    expect(
      backfillLegacyNotificationLog([
        { day: 3, notifications: ['It rained', { message: 'Crows!' }] },
        {
          day: 2,
          notifications: [
            { message: 'Oops', severity: 'error' },
            { message: 'Yay', severity: 'success' },
          ],
        },
        ['a dayless entry'],
        'garbage',
      ])
    ).toEqual([
      {
        day: 3,
        notifications: {
          error: [],
          info: ['It rained', 'Crows!'],
          success: [],
          warning: [],
        },
      },
      {
        day: 2,
        notifications: {
          error: ['Oops'],
          info: [],
          success: ['Yay'],
          warning: [],
        },
      },
    ])
  })
})
