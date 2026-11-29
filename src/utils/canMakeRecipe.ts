import { maxYieldOfRecipe } from './maxYieldOfRecipe.js'

export const canMakeRecipe = (
  recipe: { ingredients: Record<string, number> },
  inventory: Array<{ id: string; quantity: number }>,
  howMany: number
): boolean => maxYieldOfRecipe(recipe, inventory) >= howMany
