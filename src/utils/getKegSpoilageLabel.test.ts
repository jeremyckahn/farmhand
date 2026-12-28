import { KEG_SPOILAGE_RATE_MULTIPLIER } from '../constants.js'

import { getKegSpoilageLabel } from './getKegSpoilageLabel.js'

describe('getKegSpoilageLabel', () => {
  test.each([
    { daysPastReady: 0, expected: 'very low' },
    { daysPastReady: 4, expected: 'very low' },
    { daysPastReady: 5, expected: 'low' },
    { daysPastReady: 9, expected: 'low' },
    { daysPastReady: 10, expected: 'medium' },
    { daysPastReady: 19, expected: 'medium' },
    { daysPastReady: 20, expected: 'high' },
    { daysPastReady: 39, expected: 'high' },
    { daysPastReady: 40, expected: 'very high' },
    { daysPastReady: 500, expected: 'very high' },
  ])(
    'maps a keg $daysPastReady days past ready to "$expected"',
    ({ daysPastReady, expected }) => {
      const spoilageRate = daysPastReady * KEG_SPOILAGE_RATE_MULTIPLIER

      expect(getKegSpoilageLabel(spoilageRate)).toEqual(expected)
    }
  )
})
