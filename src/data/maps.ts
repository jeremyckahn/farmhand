import { cropType, recipeType } from '../enums.js'
import { isSeedItem } from '../utils/isSeedItem.js'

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

for (let toolType of Object.keys(upgrades)) {
  for (let upgrade of Object.values(upgrades[toolType])) {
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

export const cropItemIdToSeedItemMap: Record<string, farmhand.seedItem> =
  Object.entries(baseItemsMap).reduce<Record<string, farmhand.seedItem>>(
    (acc, [, item]) => {
      if (isSeedItem(item)) {
        const { growsInto } = item
        const variants = Array.isArray(growsInto) ? growsInto : [growsInto]

        for (const variantId of variants) {
          acc[variantId] = item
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
  [GRAPE]: grapeSeed.growsInto,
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
