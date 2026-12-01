import { cropItemIdToSeedItemMap } from '../data/maps.js'
import { items as itemImages } from '../img/index.js'
import { itemType, cropLifeStage } from '../enums.js'

import { getCropLifeStage } from './getCropLifeStage.js'
import { getGrowingPhase } from './getGrowingPhase.js'
import { getPlotContentType } from './getPlotContentType.js'

const { SEED, GROWING, GROWN } = cropLifeStage

const isPlotContent = (obj: unknown = {}): obj is farmhand.plotContent =>
  Boolean(
    obj &&
    typeof obj === 'object' &&
    'itemId' in obj &&
    'fertilizerType' in obj &&
    obj.itemId &&
    obj.fertilizerType
  )

const isShoveledPlot = (obj: unknown = {}): obj is farmhand.shoveledPlot =>
  Boolean(
    obj &&
    typeof obj === 'object' &&
    'isShoveled' in obj &&
    'daysUntilClear' in obj &&
    obj.isShoveled &&
    obj.daysUntilClear
  )

// Deliberately a plain predicate, not a type guard: while `crop` is a
// zero-member extension of `plotContent` (see farmhand.d.ts) the two are
// mutually assignable, and a guard's negation would subtract the whole
// base type, leaving `never` below. If `crop` ever gains members,
// convert back to `plotContents is farmhand.crop` in the SAME change —
// the positive narrowing becomes meaningful and the negation safe.
const isPlotContentACrop = (plotContents: farmhand.plotContent): boolean =>
  getPlotContentType(plotContents) === itemType.CROP

export const getPlotImage = (
  plotContents: farmhand.plotContent | farmhand.shoveledPlot | null,
  x: number,
  y: number
): string | null => {
  if (isPlotContent(plotContents)) {
    if (isPlotContentACrop(plotContents)) {
      let itemImageId

      switch (getCropLifeStage(plotContents)) {
        case GROWN:
          itemImageId = plotContents.itemId
          break

        case GROWING:
          const phase = getGrowingPhase(plotContents)

          itemImageId = `${plotContents.itemId}-growing-${phase}`
          break

        default:
          const seedItem = cropItemIdToSeedItemMap[plotContents.itemId]

          itemImageId = seedItem.id
      }

      return itemImages[itemImageId]
    }

    if (getPlotContentType(plotContents) === itemType.WEED) {
      const weedColors = ['yellow', 'orange', 'pink']
      const color = weedColors[Math.abs(x * y) % weedColors.length]

      return itemImages[`weed-${color}`]
    }

    // Handle other plot content (non-crop, non-weed)
    return itemImages[plotContents.itemId]
  }

  if (isShoveledPlot(plotContents)) {
    if (plotContents?.oreId) {
      return itemImages[plotContents.oreId]
    }
  }

  return null
}
