import { cropType, recipeType } from '../enums.js'

import * as recipesModule from './recipes.js'
import upgrades from './upgrades.js'

import baseItemsMap from './items-map.js'

import { grapeSeed } from './crops/index.js'

const {
  ASPARAGUS,
  BLUEBERRY,
  CARROT,
  CORN,
  GARLIC,
  GRAPE,
  JALAPENO,
  OLIVE,
  ONION,
  PEA,
  POTATO,
  PUMPKIN,
  SOYBEAN,
  SPINACH,
  SUNFLOWER,
  STRAWBERRY,
  SUGARCANE,
  SWEET_POTATO,
  TOMATO,
  WATERMELON,
  WHEAT,
  WEED,
} = cropType

export const recipeCategories: Record<
  string,
  Record<string, farmhand.recipe>
> = {
  [recipeType.KITCHEN]: {},
  [recipeType.FORGE]: {},
  [recipeType.FERMENTATION]: {},
  [recipeType.RECYCLING]: {},
  [recipeType.WINE]: {},
  [recipeType.WOOD_CHIPPER]: {},
}

export const recipesMap: Record<string, farmhand.recipe> = {}

// All exports of the recipes module are farmhand.recipe values (each is a
// convertToRecipe result), so the module namespace binds straight to a
// string-keyed record: Object.keys over a namespace yields plain strings,
// which is what the id index below needs.
const recipes: Record<string, farmhand.recipe> = recipesModule

for (const recipeId of Object.keys(recipes)) {
  const recipe = recipes[recipeId]

  recipeCategories[recipe.recipeType][recipe.id] = recipe
  recipesMap[recipe.id] = recipe
}

export const upgradesMap: Record<string, farmhand.upgradesMetadatum> = {}

// The `as` in the loop below is the visible marker of one unverifiable
// belief: `upgrades` is the module-root `const upgrades: any`
// (src/data/upgrades.ts) — a bare annotation over any (local or at the
// root) would be a faith-assertion the compiler accepts without checking,
// and true avoidance is the queued upgrades data project (type the root
// Record, validating every entry) — its own branch. The #838
// namespace-annotation mechanism doesn't apply: a namespace has a real
// shape to verify against, any has none.
for (let toolType of Object.keys(upgrades)) {
  for (let upgrade of Object.values(
    (upgrades as Record<string, Record<string, farmhand.upgradesMetadatum>>)[
      toolType
    ]
  )) {
    upgradesMap[upgrade.id] = upgrade
  }
}

export const itemsMap: Record<string, farmhand.item> = {
  ...baseItemsMap,
  ...recipesMap,
  ...upgradesMap,
}

export const fermentableItemsMap: Record<string, farmhand.item> =
  Object.fromEntries(
    Object.entries(itemsMap).filter(([itemId]) => {
      const item = itemsMap[itemId]

      return 'daysToFerment' in item
    })
  )

// The `as farmhand.seedItem` below is load-bearing: baseItemsMap's element
// is the loose farmhand.item, and seed-ness is runtime-only (presence of
// growsInto - the crop() factory returns a flat item whose isSeed split the
// model never encodes), so no declaration can narrow the lookup yet.
export const cropItemIdToSeedItemMap: Record<string, farmhand.seedItem> =
  Object.entries(baseItemsMap).reduce<Record<string, farmhand.seedItem>>(
    (acc, [itemId, item]) => {
      const { growsInto } = item

      if (growsInto) {
        const variants = Array.isArray(growsInto) ? growsInto : [growsInto]

        for (const variantId of variants) {
          acc[variantId] = baseItemsMap[itemId] as farmhand.seedItem
        }
      }

      return acc
    },
    {}
  )

export const cropTypeToIdMap: Record<string, string | Array<string>> = {
  [ASPARAGUS]: 'asparagus',
  [BLUEBERRY]: 'blueberry',
  [CARROT]: 'carrot',
  [CORN]: 'corn',
  [GARLIC]: 'garlic',
  // grapeSeed is declared farmhand.item (the crop() factory returns a flat
  // item; the seed split is runtime-only, so the annotation can't be
  // farmhand.seedItem without an undefined-vs-required growsInto gap), which
  // leaves growsInto optional - the cast only drops the undefined this
  // non-optional map slot can't hold.
  [GRAPE]: grapeSeed.growsInto as string | string[],
  [JALAPENO]: 'jalapeno',
  [OLIVE]: 'olive',
  [ONION]: 'onion',
  [PEA]: 'pea',
  [POTATO]: 'potato',
  [PUMPKIN]: 'pumpkin',
  [SOYBEAN]: 'soybean',
  [SPINACH]: 'spinach',
  [STRAWBERRY]: 'strawberry',
  [SUGARCANE]: 'sugarcane',
  [SUNFLOWER]: 'sunflower',
  [SWEET_POTATO]: 'sweet-potato',
  [TOMATO]: 'tomato',
  [WATERMELON]: 'watermelon',
  [WHEAT]: 'wheat',
  [WEED]: 'weed',
}
