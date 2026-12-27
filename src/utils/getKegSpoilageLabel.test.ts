import { KEG_SPOILAGE_RATE_MULTIPLIER } from '../constants.js'

import { getKegSpoilageLabel } from './getKegSpoilageLabel.js'

describe('getKegSpoilageLabel', () => {
  test.each([
    { daysPastReady: 0, expected: 'very low' },
    { daysPastReady: 9, expected: 'very low' },
    { daysPastReady: 10, expected: 'low' },
    { daysPastReady: 29, expected: 'low' },
    { daysPastReady: 30, expected: 'medium' },
    { daysPastReady: 59, expected: 'medium' },
    { daysPastReady: 60, expected: 'high' },
    { daysPastReady: 119, expected: 'high' },
    { daysPastReady: 120, expected: 'very high' },
    { daysPastReady: 500, expected: 'very high' },
  ])(
    'maps a keg $daysPastReady days past ready to "$expected"',
    ({ daysPastReady, expected }) => {
      const spoilageRate = daysPastReady * KEG_SPOILAGE_RATE_MULTIPLIER

      expect(getKegSpoilageLabel(spoilageRate)).toEqual(expected)
    }
  )
})
