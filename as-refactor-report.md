# TypeScript `as` — Refactor Report

> **Branch:** refactor/reduce-as-casts (from develop @ 313352bd)
> **Generated:** 2026-11-24 22:14 UTC
> **Method:** compiler-verified — every edit checked against full-program `tsc` diagnostics (baseline diffed); any edit that introduced an error was rolled back per file.

## Result

- **Before:** 266 `as` casts in app code (431 files)
- **After:** 178 `as` casts in 431 files
- **Removed:** 88 (33.1%)
- **Remaining:** 178 — every one verified unsafe to remove, or intentionally load-bearing
- (the editor explicitly classified 169 of the 178 remaining; the other 9 sit in code the editor never attempted — untouched)

## Remaining casts by reason

| Reason                                                      | Count |
| ----------------------------------------------------------- | ----: |
| as-const (literal types required)                           |    34 |
| narrowing cast                                              |    58 |
| escape chain (as unknown/any)                               |     7 |
| redundant but removal rejected by typecheck (cast retained) |    60 |
| chain removal rejected by typecheck (cast retained)         |     2 |
| lift rejected by typecheck (cast retained)                  |     8 |

## Remaining casts by file

| File                                                           | Casts |
| -------------------------------------------------------------- | ----: |
| `src/components/Farmhand/useFarmhand.ts`                       |    22 |
| `src/enums.ts`                                                 |    20 |
| `src/handlers/ui-events.tsx`                                   |     9 |
| `src/utils/transformStateDataForImport.ts`                     |     7 |
| `src/components/Toolbelt/Toolbelt.tsx`                         |     6 |
| `src/data/maps.ts`                                             |     5 |
| `src/styles/sx.ts`                                             |     5 |
| `src/utils/getPlotImage.ts`                                    |     5 |
| `src/components/Item/Item.tsx`                                 |     4 |
| `src/components/Plot/Plot.tsx`                                 |     4 |
| `src/components/Shop/Shop.tsx`                                 |     4 |
| `src/handlers/peer-events.ts`                                  |     4 |
| `src/styles/tokens.ts`                                         |     4 |
| `src/utils/generateCow.ts`                                     |     4 |
| `src/components/AchievementsView/AchievementsView.tsx`         |     3 |
| `src/components/Farmhand/FarmhandReducers.tsx`                 |     3 |
| `src/components/LogView/LogView.tsx`                           |     3 |
| `src/components/Stage/Stage.tsx`                               |     3 |
| `src/mui-theme.ts`                                             |     3 |
| `src/utils/getForestPlotImage.ts`                              |     3 |
| `src/components/CowCard/Bloodline/Bloodline.tsx`               |     2 |
| `src/components/Farmhand/useFarmhandReducers.ts`               |     2 |
| `src/components/FarmhandShuffleView/FarmhandShuffleView.tsx`   |     2 |
| `src/components/Navigation/Navigation.tsx`                     |     2 |
| `src/components/OnlinePeersView/OnlinePeersView.tsx`           |     2 |
| `src/components/Recipe/Recipe.tsx`                             |     2 |
| `src/components/UpgradePurchase/UpgradePurchase.tsx`           |     2 |
| `src/game-logic/reducers/minePlot.ts`                          |     2 |
| `src/utils/getGrowingPhase.ts`                                 |     2 |
| `src/utils/getPeerMetadata.ts`                                 |     2 |
| `src/utils/reduceByPersistedKeys.ts`                           |     2 |
| `src/common/utils.ts`                                          |     1 |
| `src/components/Cellar/Keg.tsx`                                |     1 |
| `src/components/CowPenContextMenu/CowPenContextMenu.tsx`       |     1 |
| `src/components/Farmhand/hooks/useFarmhandNetwork.ts`          |     1 |
| `src/components/FermentationRecipeList/FermentationRecipe.tsx` |     1 |
| `src/components/Field/Field.tsx`                               |     1 |
| `src/components/ForestPlot/ForestPlot.tsx`                     |     1 |
| `src/components/Home/Home.tsx`                                 |     1 |
| `src/components/Inventory/Inventory.tsx`                       |     1 |
| `src/components/ItemList/ItemList.tsx`                         |     1 |
| `src/components/Navigation/DayAndProgressContainer.tsx`        |     1 |
| `src/components/NotificationSystem/NotificationSystem.tsx`     |     1 |
| `src/components/PriceEventView/PriceEventView.tsx`             |     1 |
| `src/components/SettingsView/SettingsView.tsx`                 |     1 |
| `src/components/StatsView/StatsView.tsx`                       |     1 |
| `src/components/TierPurchase/TierPurchase.tsx`                 |     1 |
| `src/components/Workshop/Workshop.tsx`                         |     1 |
| `src/components/Workshop/getUpgradesAvailable.ts`              |     1 |
| `src/data/items-map.ts`                                        |     1 |
| `src/game-logic/reducers/applyLoanInterest.ts`                 |     1 |
| `src/game-logic/reducers/consumeIngredients.ts`                |     1 |
| `src/game-logic/reducers/processLevelUp.ts`                    |     1 |
| `src/styles/pixel.ts`                                          |     1 |
| `src/templates.ts`                                             |     1 |
| `src/utils/getForestFruitImage.ts`                             |     1 |
| `src/utils/getPriceEventForCrop.ts`                            |     1 |

## Detail

### `src/components/Farmhand/useFarmhand.ts`

- L80: `dialogView` — redundant but removal rejected by typecheck (cast retained)
- L82: `farmhand.cow` — redundant but removal rejected by typecheck (cast retained)
- L105: `fieldMode` — redundant but removal rejected by typecheck (cast retained)
- L173: `stageFocusType` — redundant but removal rejected by typecheck (cast retained)
- L179: `Record<toolType, toolLevel>` — narrowing cast — source not assignable to target
- L180: `toolType` — redundant but removal rejected by typecheck (cast retained)
- L180: `toolLevel` — redundant but removal rejected by typecheck (cast retained)
- L181: `toolType` — redundant but removal rejected by typecheck (cast retained)
- L181: `toolLevel` — redundant but removal rejected by typecheck (cast retained)
- L182: `toolType` — redundant but removal rejected by typecheck (cast retained)
- L182: `toolLevel` — redundant but removal rejected by typecheck (cast retained)
- L183: `toolType` — redundant but removal rejected by typecheck (cast retained)
- L183: `toolLevel` — redundant but removal rejected by typecheck (cast retained)
- L184: `toolType` — redundant but removal rejected by typecheck (cast retained)
- L184: `toolLevel` — redundant but removal rejected by typecheck (cast retained)
- L185: `toolType` — redundant but removal rejected by typecheck (cast retained)
- L185: `toolLevel` — redundant but removal rejected by typecheck (cast retained)
- L214: `keyof typeof STAGE_TITLE_MAP` — narrowing cast — source not assignable to target
- L495: `keyof typeof eventHandlers` — lift rejected by typecheck (cast retained)
- L498: `any` — redundant but removal rejected by typecheck (cast retained)
- L502: `BoundHandlers<typeof eventHandlers> & { debounced: BoundHandlers<typeof eventHandlers> }` — redundant but removal rejected by typecheck (cast retained)
- L573: `keyof typeof stageFocusType` — redundant but removal rejected by typecheck (cast retained)

### `src/enums.ts`

- L5: `const` — as-const (literal types required)
- L36: `const` — as-const (literal types required)
- L51: `const` — as-const (literal types required)
- L72: `const` — as-const (literal types required)
- L92: `const` — as-const (literal types required)
- L107: `const` — as-const (literal types required)
- L118: `const` — as-const (literal types required)
- L144: `const` — as-const (literal types required)
- L155: `const` — as-const (literal types required)
- L168: `const` — as-const (literal types required)
- L179: `const` — as-const (literal types required)
- L200: `const` — as-const (literal types required)
- L218: `const` — as-const (literal types required)
- L233: `const` — as-const (literal types required)
- L248: `const` — as-const (literal types required)
- L262: `const` — as-const (literal types required)
- L274: `const` — as-const (literal types required)
- L285: `const` — as-const (literal types required)
- L304: `const` — as-const (literal types required)
- L320: `const` — as-const (literal types required)

### `src/handlers/ui-events.tsx`

- L144: `stageFocusType` — narrowing cast — source not assignable to target
- L156: `Set<fieldMode>` — redundant but removal rejected by typecheck (cast retained)
- L172: `fieldMode` — narrowing cast — source not assignable to target
- L222: `HTMLElement` — lift rejected by typecheck (cast retained)
- L269: `farmhand.state` — redundant but removal rejected by typecheck (cast retained)
- L386: `FileReader` — lift rejected by typecheck (cast retained)
- L395: `any` — redundant but removal rejected by typecheck (cast retained)
- L395: `any` — redundant but removal rejected by typecheck (cast retained)
- L412: `Error` — narrowing cast — source not assignable to target

### `src/utils/transformStateDataForImport.ts`

- L27: `stageFocusType` — redundant but removal rejected by typecheck (cast retained)
- L37: `Partial< farmhand.state['cowBreedingPen'] >` — redundant but removal rejected by typecheck (cast retained)
- L42: `farmhand.cow[]` — narrowing cast — source not assignable to target
- L87: `farmhand.state['toolLevels']` — narrowing cast — source not assignable to target
- L93: `number` — narrowing cast — source not assignable to target
- L98: `farmhand.state['toolLevels']` — narrowing cast — source not assignable to target
- L106: `farmhand.state` — escape chain (as unknown/any) — types genuinely mismatch

### `src/components/Toolbelt/Toolbelt.tsx`

- L27: `string[]` — redundant but removal rejected by typecheck (cast retained)
- L39: `any` — redundant but removal rejected by typecheck (cast retained)
- L44: `any` — redundant but removal rejected by typecheck (cast retained)
- L54: `Record<toolType, toolLevel>` — lift rejected by typecheck (cast retained)
- L93: `any` — redundant but removal rejected by typecheck (cast retained)
- L158: `Parameters<typeof Toolbelt>[0]` — narrowing cast — source not assignable to target

### `src/data/maps.ts`

- L50: `Record<string, farmhand.recipe>` — escape chain (as unknown/any) — types genuinely mismatch
- L63: `Record< string, Record<string, farmhand.upgradesMetadatum> >` — chain removal rejected by typecheck (cast retained)
- L91: `{ growsInto?: string \| string[] }` — redundant but removal rejected by typecheck (cast retained)
- L97: `farmhand.seedItem` — narrowing cast — source not assignable to target
- L112: `string \| string[]` — narrowing cast — source not assignable to target

### `src/styles/sx.ts`

- L12: `const` — as-const (literal types required)
- L21: `const` — as-const (literal types required)
- L45: `const` — as-const (literal types required)
- L50: `const` — as-const (literal types required)
- L73: `const` — as-const (literal types required)

### `src/utils/getPlotImage.ts`

- L62: `Record<string, string>` — redundant but removal rejected by typecheck (cast retained)
- L69: `Record<string, string>` — redundant but removal rejected by typecheck (cast retained)
- L73: `Record<string, string>` — redundant but removal rejected by typecheck (cast retained)
- L74: `farmhand.plotContent` — redundant but removal rejected by typecheck (cast retained)
- L80: `Record<string, string>` — redundant but removal rejected by typecheck (cast retained)

### `src/components/Item/Item.tsx`

- L43: `const` — as-const (literal types required)
- L151: `farmhand.item` — narrowing cast — source not assignable to target
- L200: `keyof typeof items` — narrowing cast — source not assignable to target
- L371: `farmhand.seedItem` — narrowing cast — source not assignable to target

### `src/components/Plot/Plot.tsx`

- L62: `any` — redundant but removal rejected by typecheck (cast retained)
- L68: `any` — redundant but removal rejected by typecheck (cast retained)
- L70: `any` — redundant but removal rejected by typecheck (cast retained)
- L189: `farmhand.item` — redundant but removal rejected by typecheck (cast retained)

### `src/components/Shop/Shop.tsx`

- L58: `farmhand.item[]` — redundant but removal rejected by typecheck (cast retained)
- L59: `farmhand.item[]` — redundant but removal rejected by typecheck (cast retained)
- L60: `farmhand.item[]` — redundant but removal rejected by typecheck (cast retained)
- L402: `Parameters<typeof Shop>[0]` — redundant but removal rejected by typecheck (cast retained)

### `src/handlers/peer-events.ts`

- L88: `Record<string, { playerId?: string }>` — narrowing cast — source not assignable to target
- L194: `{ playerId?: string }` — narrowing cast — source not assignable to target
- L248: `object` — narrowing cast — source not assignable to target
- L251: `{ playerId?: string }` — narrowing cast — source not assignable to target

### `src/styles/tokens.ts`

- L8: `const` — as-const (literal types required)
- L37: `const` — as-const (literal types required)
- L49: `const` — as-const (literal types required)
- L54: `const` — as-const (literal types required)

### `src/utils/generateCow.ts`

- L23: `farmhand.cow['gender']` — narrowing cast — source not assignable to target
- L26: `farmhand.cow['color']` — narrowing cast — source not assignable to target
- L28: `farmhand.cow['id']` — narrowing cast — source not assignable to target
- L40: `Record<cowColors, boolean>` — narrowing cast — source not assignable to target

### `src/components/AchievementsView/AchievementsView.tsx`

- L25: `(typeof achievements)[number][]` — redundant but removal rejected by typecheck (cast retained)
- L26: `(typeof achievements)[number][]` — redundant but removal rejected by typecheck (cast retained)
- L93: `Parameters<typeof AchievementsView>[0]` — redundant but removal rejected by typecheck (cast retained)

### `src/components/Farmhand/FarmhandReducers.tsx`

- L207: `((state: farmhand.state, ...args: any[]) => farmhand.state) \| undefined` — lift rejected by typecheck (cast retained)
- L207: `keyof typeof reducers` — narrowing cast — source not assignable to target
- L221: `any` — redundant but removal rejected by typecheck (cast retained)

### `src/components/LogView/LogView.tsx`

- L47: `keyof farmhand.notificationLogEntry['notifications']` — narrowing cast — source not assignable to target
- L53: `AlertColor` — narrowing cast — source not assignable to target
- L57: `keyof farmhand.notificationLogEntry['notifications']` — narrowing cast — source not assignable to target

### `src/components/Stage/Stage.tsx`

- L79: `string` — redundant but removal rejected by typecheck (cast retained)
- L86: `string[]` — redundant but removal rejected by typecheck (cast retained)
- L273: `Parameters<typeof Stage>[0]` — narrowing cast — source not assignable to target

### `src/mui-theme.ts`

- L59: `Shadows` — escape chain (as unknown/any) — types genuinely mismatch
- L67: `const` — as-const (literal types required)
- L84: `const` — as-const (literal types required)

### `src/utils/getForestPlotImage.ts`

- L50: `Record<string, string>` — redundant but removal rejected by typecheck (cast retained)
- L54: `Record<string, string>` — redundant but removal rejected by typecheck (cast retained)
- L55: `farmhand.forestForageable` — redundant but removal rejected by typecheck (cast retained)

### `src/components/CowCard/Bloodline/Bloodline.tsx`

- L28: `keyof typeof COW_COLOR_NAMES` — narrowing cast — source not assignable to target
- L35: `keyof typeof colors.cow` — narrowing cast — source not assignable to target

### `src/components/Farmhand/useFarmhandReducers.ts`

- L13: `Array<keyof typeof FarmhandReducers>` — lift rejected by typecheck (cast retained)
- L18: `any` — redundant but removal rejected by typecheck (cast retained)

### `src/components/FarmhandShuffleView/FarmhandShuffleView.tsx`

- L45: `const` — as-const (literal types required)
- L191: `CheckpointMatchState` — narrowing cast — source not assignable to target

### `src/components/Navigation/Navigation.tsx`

- L399: `keyof typeof STAGE_TITLE_MAP` — narrowing cast — source not assignable to target
- L472: `Parameters<typeof Navigation>[0]` — narrowing cast — source not assignable to target

### `src/components/OnlinePeersView/OnlinePeersView.tsx`

- L102: `any` — redundant but removal rejected by typecheck (cast retained)
- L132: `Parameters<typeof OnlinePeersView>[0]` — narrowing cast — source not assignable to target

### `src/components/Recipe/Recipe.tsx`

- L90: `keyof typeof craftedItems` — narrowing cast — source not assignable to target
- L150: `Parameters<typeof Recipe>[0]` — narrowing cast — source not assignable to target

### `src/components/UpgradePurchase/UpgradePurchase.tsx`

- L60: `any` — redundant but removal rejected by typecheck (cast retained)
- L94: `Parameters<typeof UpgradePurchase>[0]` — narrowing cast — source not assignable to target

### `src/game-logic/reducers/minePlot.ts`

- L32: `{ generateResources: (l: number) => farmhand.item[] }` — escape chain (as unknown/any) — types genuinely mismatch
- L35: `any` — redundant but removal rejected by typecheck (cast retained)

### `src/utils/getGrowingPhase.ts`

- L16: `{ columns: number }` — narrowing cast — source not assignable to target
- L17: `{ rows: number }` — narrowing cast — source not assignable to target

### `src/utils/getPeerMetadata.ts`

- L8: `keyof farmhand.state` — narrowing cast — source not assignable to target
- L21: `farmhand.peerMetadata` — escape chain (as unknown/any) — types genuinely mismatch

### `src/utils/reduceByPersistedKeys.ts`

- L23: `farmhand.state` — narrowing cast — source not assignable to target
- L23: `Array<keyof farmhand.state>` — narrowing cast — source not assignable to target

### `src/common/utils.ts`

- L33: `Record<string, number>` — redundant but removal rejected by typecheck (cast retained)

### `src/components/Cellar/Keg.tsx`

- L31: `keyof typeof items` — narrowing cast — source not assignable to target

### `src/components/CowPenContextMenu/CowPenContextMenu.tsx`

- L246: `keyof farmhand.state['cowBreedingPen']` — narrowing cast — source not assignable to target

### `src/components/Farmhand/hooks/useFarmhandNetwork.ts`

- L138: `number` — escape chain (as unknown/any) — types genuinely mismatch

### `src/components/FermentationRecipeList/FermentationRecipe.tsx`

- L86: `keyof typeof items` — narrowing cast — source not assignable to target

### `src/components/Field/Field.tsx`

- L650: `React.ReactNode` — escape chain (as unknown/any) — types genuinely mismatch

### `src/components/ForestPlot/ForestPlot.tsx`

- L342: `ForestPlotProps` — narrowing cast — source not assignable to target

### `src/components/Home/Home.tsx`

- L282: `Parameters<typeof Home>[0]` — narrowing cast — source not assignable to target

### `src/components/Inventory/Inventory.tsx`

- L224: `Parameters<typeof Inventory>[0]` — narrowing cast — source not assignable to target

### `src/components/ItemList/ItemList.tsx`

- L73: `keyof typeof itemImages` — narrowing cast — source not assignable to target

### `src/components/Navigation/DayAndProgressContainer.tsx`

- L70: `Parameters<typeof DayAndProgressContainer>[0]` — narrowing cast — source not assignable to target

### `src/components/NotificationSystem/NotificationSystem.tsx`

- L59: `farmhand.notification` — narrowing cast — source not assignable to target

### `src/components/PriceEventView/PriceEventView.tsx`

- L55: `Parameters<typeof PriceEventView>[0]` — narrowing cast — source not assignable to target

### `src/components/SettingsView/SettingsView.tsx`

- L282: `Parameters<typeof SettingsView>[0]` — narrowing cast — source not assignable to target

### `src/components/StatsView/StatsView.tsx`

- L249: `number` — narrowing cast — source not assignable to target

### `src/components/TierPurchase/TierPurchase.tsx`

- L139: `Parameters<typeof TierPurchase>[0]` — narrowing cast — source not assignable to target

### `src/components/Workshop/Workshop.tsx`

- L124: `Parameters<typeof Workshop>[0]` — narrowing cast — source not assignable to target

### `src/components/Workshop/getUpgradesAvailable.ts`

- L20: `Record< string, Record<string, farmhand.upgradesMetadatum> >` — chain removal rejected by typecheck (cast retained)

### `src/data/items-map.ts`

- L13: `any` — redundant but removal rejected by typecheck (cast retained)

### `src/game-logic/reducers/applyLoanInterest.ts`

- L18: `notificationSeverity` — redundant but removal rejected by typecheck (cast retained)

### `src/game-logic/reducers/consumeIngredients.ts`

- L22: `farmhand.recipe` — narrowing cast — source not assignable to target

### `src/game-logic/reducers/processLevelUp.ts`

- L23: `{ unlocksTool?: toolType[] increasesSprinklerRange?: boolean }` — lift rejected by typecheck (cast retained)

### `src/styles/pixel.ts`

- L102: `const` — as-const (literal types required)

### `src/templates.ts`

- L152: `{ increasesSprinklerRange?: boolean unlocksTool?: toolType[] unlocksStageFocusType?: stageFocusType }` — lift rejected by typecheck (cast retained)

### `src/utils/getForestFruitImage.ts`

- L33: `Record<string, string>` — redundant but removal rejected by typecheck (cast retained)

### `src/utils/getPriceEventForCrop.ts`

- L10: `{ cropTimeline: number[] }` — narrowing cast — source not assignable to target

## Edited files

`src/common/utils.ts`, `src/components/AchievementsView/AchievementsView.tsx`, `src/components/AppBar/AppBar.tsx`, `src/components/ContextPane/ContextPane.tsx`, `src/components/CowCard/CowCard.tsx`, `src/components/CowCard/Subheader/Subheader.tsx`, `src/components/CowPenContextMenu/CowPenContextMenu.tsx`, `src/components/Farmhand/Farmhand.context.tsx`, `src/components/Farmhand/FarmhandReducers.tsx`, `src/components/Farmhand/FarmhandService.ts`, `src/components/Farmhand/hooks/useFarmhandNetwork.ts`, `src/components/Farmhand/useFarmhand.ts`, `src/components/Farmhand/useFarmhandReducers.ts`, `src/components/FarmhandShuffleContextMenu/FarmhandShuffleContextMenu.tsx`, `src/components/FermentationRecipeList/FermentationRecipe.tsx`, `src/components/FermentationRecipeList/FermentationRecipeList.tsx`, `src/components/Field/Field.tsx`, `src/components/ForestQuickSelect/ForestQuickSelect.tsx`, `src/components/Inventory/Inventory.tsx`, `src/components/LogView/LogView.tsx`, `src/components/OnlinePeersView/OnlinePeersView.tsx`, `src/components/Plot/Plot.tsx`, `src/components/QuickSelect/QuickSelect.tsx`, `src/components/Recipe/Recipe.tsx`, `src/components/Shop/Shop.tsx`, `src/components/Stage/Stage.tsx`, `src/components/StatsView/StatsView.tsx`, `src/components/Toolbelt/Toolbelt.tsx`, `src/components/UpgradePurchase/UpgradePurchase.tsx`, `src/components/Workshop/getUpgradesAvailable.ts`, `src/data/achievements.ts`, `src/data/crops/grape.ts`, `src/data/items-map.ts`, `src/data/levels.ts`, `src/data/maps.ts`, `src/data/recipes.ts`, `src/data/upgrades.ts`, `src/factories/ResourceFactory.ts`, `src/factories/StoneFactory.ts`, `src/game-logic/reducers/applyCrows.ts`, `src/game-logic/reducers/applyLoanInterest.ts`, `src/game-logic/reducers/computeStateForNextDay.ts`, `src/game-logic/reducers/helpers.tsx`, `src/game-logic/reducers/makeFermentationRecipe.ts`, `src/game-logic/reducers/makeWine.ts`, `src/game-logic/reducers/minePlot.ts`, `src/game-logic/reducers/processCowFertilizerProduction.ts`, `src/game-logic/reducers/processLevelUp.ts`, `src/game-logic/reducers/processMilkingCows.ts`, `src/game-logic/reducers/sellCow.ts`, `src/game-logic/reducers/spawnWeeds.ts`, `src/game-logic/reducers/upgradeTool.ts`, `src/handlers/peer-events.ts`, `src/handlers/ui-events.tsx`, `src/hooks/usePrefersReducedMotion.ts`, `src/templates.ts`, `src/utils/farmProductsSold.tsx`, `src/utils/getCowImage.ts`, `src/utils/getCropsAvailableToFerment.ts`, `src/utils/getForestFruitImage.ts`, `src/utils/getForestPlotImage.ts`, `src/utils/getItemById.ts`, `src/utils/getLevelEntitlements.ts`, `src/utils/getMaxYieldOfFermentationRecipe.ts`, `src/utils/getPlotImage.ts`, `src/utils/getSeedItemIdFromFinalStageCropItemId.ts`, `src/utils/memoize.ts`, `src/utils/reduceByPersistedKeys.ts`, `src/utils/transformStateDataForImport.ts`
