import { KEG_SPOILAGE_RATE_MULTIPLIER } from '../constants.js'
import { kegSpoilageLabel } from '../enums.js'

import { getKegSpoilageLabel } from './getKegSpoilageLabel.js'

describe('getKegSpoilageLabel', () => {
  test.each([
    { daysPastReady: 0, expected: kegSpoilageLabel.VERY_LOW },
    { daysPastReady: 4, expected: kegSpoilageLabel.VERY_LOW },
    { daysPastReady: 5, expected: kegSpoilageLabel.LOW },
    { daysPastReady: 9, expected: kegSpoilageLabel.LOW },
    { daysPastReady: 10, expected: kegSpoilageLabel.MEDIUM },
    { daysPastReady: 19, expected: kegSpoilageLabel.MEDIUM },
    { daysPastReady: 20, expected: kegSpoilageLabel.HIGH },
    { daysPastReady: 39, expected: kegSpoilageLabel.HIGH },
    { daysPastReady: 40, expected: kegSpoilageLabel.VERY_HIGH },
    { daysPastReady: 500, expected: kegSpoilageLabel.VERY_HIGH },
  ])(
    'maps a keg $daysPastReady days past ready to "$expected"',
    ({ daysPastReady, expected }) => {
      const spoilageRate = daysPastReady * KEG_SPOILAGE_RATE_MULTIPLIER

      expect(getKegSpoilageLabel(spoilageRate)).toEqual(expected)
    }
  )
})
