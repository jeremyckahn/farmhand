import { KEG_SPOILAGE_RATE_MULTIPLIER } from '../constants.js'
import { kegSpoilageLabel } from '../enums.js'

/**
 * Maps a keg's spoilage rate to a qualitative label so players get a sense of
 * risk ("very low" … "very high") rather than a raw percentage.
 *
 * The rate is `daysPastReady * KEG_SPOILAGE_RATE_MULTIPLIER`, so the buckets
 * below are expressed in the number of days a keg has sat past maturity.
 */
export const getKegSpoilageLabel = (spoilageRate: number) => {
  const daysPastReady = Math.round(spoilageRate / KEG_SPOILAGE_RATE_MULTIPLIER)

  if (daysPastReady < 5) return kegSpoilageLabel.VERY_LOW
  if (daysPastReady < 10) return kegSpoilageLabel.LOW
  if (daysPastReady < 20) return kegSpoilageLabel.MEDIUM
  if (daysPastReady < 40) return kegSpoilageLabel.HIGH

  return kegSpoilageLabel.VERY_HIGH
}
