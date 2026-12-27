import { KEG_SPOILAGE_RATE_MULTIPLIER } from '../constants.js'

export type KegSpoilageLabel =
  'very low' | 'low' | 'medium' | 'high' | 'very high'

/**
 * Maps a keg's spoilage rate to a qualitative label so players get a sense of
 * risk ("very low" … "very high") rather than a raw percentage.
 *
 * The rate is `daysPastReady * KEG_SPOILAGE_RATE_MULTIPLIER`, so the buckets
 * below are expressed in the number of days a keg has sat past maturity.
 *
 * @returns KegSpoilageLabel
 */
export const getKegSpoilageLabel = (spoilageRate: number): KegSpoilageLabel => {
  const daysPastReady = Math.round(spoilageRate / KEG_SPOILAGE_RATE_MULTIPLIER)

  if (daysPastReady < 10) return 'very low'
  if (daysPastReady < 30) return 'low'
  if (daysPastReady < 60) return 'medium'
  if (daysPastReady < 120) return 'high'

  return 'very high'
}
