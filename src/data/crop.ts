import {
  fieldMode,
  itemType,
  cropFamily as cropFamilyType,
  grapeVariety,
} from '../enums.js'
import { getCropLifecycleDuration } from '../utils/getCropLifecycleDuration.js'

const { freeze } = Object

interface CropArgs extends Partial<farmhand.item> {
  cropTimeline?: number[]
}

// Seeds and non-seeds come out of one factory via a runtime split
// (isSeed = Boolean(growsInto)). The overloads turn that split into the
// return type: calls that pass a growsInto produce a farmhand.seedItem
// (required growsInto), everything else a plain farmhand.item. One
// degenerate case the types can't express: an empty-string growsInto
// typechecks as a seed but routes to the non-seed branch at runtime
// (no non-empty-string type exists) - isSeedItem remains the runtime
// authority for values like that, and no data passes one.
export function crop(
  args: CropArgs & { growsInto: string | string[] }
): farmhand.seedItem
export function crop(args: CropArgs): farmhand.item
export function crop({
  cropTimeline = [],
  growsInto,
  tier = 1,
  isSeed = Boolean(growsInto),
  cropLifecycleDuration = getCropLifecycleDuration({ cropTimeline }),
  id = '',
  name = '',
  ...rest
}: CropArgs): farmhand.item {
  return freeze({
    id,
    name,
    cropTimeline,
    doesPriceFluctuate: true,
    tier,
    type: itemType.CROP,
    value: 10 + cropLifecycleDuration * tier * (isSeed ? 1 : 3),
    ...(isSeed && {
      enablesFieldMode: fieldMode.PLANT,
      growsInto,
      isPlantableCrop: true,
    }),
    ...rest,
  })
}

interface FromSeedConfig {
  variantIdx?: number
  canBeFermented?: boolean
}

export const fromSeed = (
  {
    cropTimeline,
    cropType,
    growsInto,
    tier = 1,
    highDemandSeasons,
    lowDemandSeasons,
  }: farmhand.item,
  { variantIdx = 0, canBeFermented = false }: FromSeedConfig = {}
): Partial<farmhand.item> => {
  const variants = Array.isArray(growsInto) ? growsInto : [growsInto]

  return {
    id: variants[variantIdx] || '',
    cropTimeline: cropTimeline || [],
    cropType,
    doesPriceFluctuate: true,
    tier,
    type: itemType.CROP,
    highDemandSeasons,
    lowDemandSeasons,
    ...(canBeFermented &&
      cropTimeline && {
        daysToFerment: getCropLifecycleDuration({ cropTimeline }) * tier,
      }),
  }
}

export const cropVariety = ({
  imageId,
  cropFamily,
  variety,
  ...cropVarietyProperties
}: {
  imageId: string
  cropFamily: cropFamilyType
  variety: grapeVariety
} & Partial<farmhand.item>): farmhand.cropVariety => {
  return {
    imageId,
    cropFamily,
    variety,
    ...crop({ ...cropVarietyProperties }),
  }
}
