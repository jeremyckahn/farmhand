# TypeScript `as` Keyword Audit

> **Repo:** jeremyckahn/farmhand · `develop` @ `313352bd` (v1.24.4)
> **Generated:** 2026-11-24 17:44 UTC
> **Method:** exact AST scan of every file with the repo's TypeScript compiler (v6.0.2) — no regex, so comments/strings cannot produce false positives. Line numbers mark the start of the cast expression (for a multi-line object literal, that is the opening brace, not the `as` token).

## Scope

**Application code** = `src/**/*.ts(x)`, excluding: `*.test.ts(x)`, `__mocks__/`, `src/test-utils/` (test infrastructure), `src/scripts/` (build tooling), and `*.d.ts`. Other codebases scanned for context only.

| Group                         | Files | `as` casts | `!` non-null | `satisfies` | import aliases |
| ----------------------------- | ----: | ---------: | -----------: | ----------: | -------------: |
| application (src/)            |   431 |    **266** |           13 |           0 |             29 |
| tests+mocks+test-utils (src/) |   235 |    **249** |            5 |           0 |              7 |
| build scripts (src/scripts)   |     1 |      **1** |            6 |           0 |              0 |
| e2e                           |    40 |      **4** |            3 |           0 |              0 |
| api-src + scripts             |     2 |      **0** |            0 |           0 |              0 |

## Headline numbers (application code)

- **266 `as` assertions** in **93 of 431** files (22% of files contain at least one)
- Average: 0.62 per file; 2.9 per affected file
- **Zero** `satisfies` expressions — the modern, type-safe alternative is unused in this codebase
- 13 non-null (`!`) assertions and 29 `import { x as y }` aliases (semantically different, listed for completeness)
- Top 3 files hold **20.3%** of all app-code casts: `[src/components/Farmhand/useFarmhand.ts](src/components/Farmhand/useFarmhand.ts)` (22), `[src/enums.ts](src/enums.ts)` (20), `[src/components/Farmhand/Farmhand.context.tsx](src/components/Farmhand/Farmhand.context.tsx)` (12)

## Category breakdown

| Category                                                                  | Count | Share |
| ------------------------------------------------------------------------- | ----: | ----: |
| `as const`                                                                |    34 | 12.8% |
| `as any`                                                                  |    22 |  8.3% |
| `as unknown`                                                              |    12 |  4.5% |
| primitive/other built-in (`string`, `number`, `Function`, …)              |    11 |  4.1% |
| type references, unions, generics (`farmhand.*`, `Record<…>`, `keyof`, …) |   187 | 70.3% |

> `as any` / `as unknown` casts (34) are the usual prime suspects when trimming this keyword; the large "type reference" remainder is dominated by the `farmhand` namespace (see below).

## Top cast targets

| Target type                     | Count | Share |
| ------------------------------- | ----: | ----: |
| `const`                         |    34 | 12.8% |
| `any`                           |    22 |  8.3% |
| `unknown`                       |    12 |  4.5% |
| `farmhand.item[]`               |     9 |  3.4% |
| `Record<string, string>`        |     8 |    3% |
| `keyof typeof itemsMap`         |     7 |  2.6% |
| `toolType`                      |     7 |  2.6% |
| `farmhand.item`                 |     7 |  2.6% |
| `toolLevel`                     |     6 |  2.3% |
| `string`                        |     5 |  1.9% |
| `Record<string, farmhand.item>` |     5 |  1.9% |
| `stageFocusType`                |     4 |  1.5% |
| `number`                        |     4 |  1.5% |
| `keyof typeof items`            |     3 |  1.1% |
| `fieldMode`                     |     3 |  1.1% |
| `Record<toolType, toolLevel>`   |     3 |  1.1% |
| `itemType`                      |     3 |  1.1% |
| `{ playerId?: string }`         |     3 |  1.1% |
| `farmhand.state`                |     3 |  1.1% |
| `Record<string, number>`        |     2 |  0.8% |
| (other 103 targets)             |   116 | 43.6% |

> The `farmhand` namespace accounts for **41 casts (15.4%)** — concentrated in `src/enums.ts`, `useFarmhand.ts` and `Farmhand.context.tsx`.

## Top files

| File                                           | Casts | Share |
| ---------------------------------------------- | ----: | ----: |
| `src/components/Farmhand/useFarmhand.ts`       |    22 |  8.3% |
| `src/enums.ts`                                 |    20 |  7.5% |
| `src/components/Farmhand/Farmhand.context.tsx` |    12 |  4.5% |
| `src/handlers/ui-events.tsx`                   |     9 |  3.4% |
| `src/utils/transformStateDataForImport.ts`     |     8 |    3% |
| `src/data/maps.ts`                             |     7 |  2.6% |
| `src/components/Farmhand/FarmhandService.ts`   |     6 |  2.3% |
| `src/components/Toolbelt/Toolbelt.tsx`         |     6 |  2.3% |
| `src/handlers/peer-events.ts`                  |     5 |  1.9% |
| `src/styles/sx.ts`                             |     5 |  1.9% |
| (remaining 83 files)                           |   166 | 62.4% |

## Cast detail — top files

### `src/components/Farmhand/useFarmhand.ts` (22)

- L80: `dialogView` ← `dialogView.NONE as dialogView`
- L82: `farmhand.cow` ← `generateCow() as farmhand.cow`
- L105: `fieldMode` ← `fieldMode.OBSERVE as fieldMode`
- L173: `stageFocusType` ← `stageFocusType.HOME as stageFocusType`
- L179: `Record<toolType, toolLevel>` ← `{ [toolType.AXE as toolType]: toolLevel.UNAVAILABLE as toolLevel, [tool...`
- L180: `toolType` ← `toolType.AXE as toolType`
- L180: `toolLevel` ← `toolLevel.UNAVAILABLE as toolLevel`
- L181: `toolType` ← `toolType.HOE as toolType`
- L181: `toolLevel` ← `toolLevel.DEFAULT as toolLevel`
- L182: `toolType` ← `toolType.PICKER_POLE as toolType`
- L182: `toolLevel` ← `toolLevel.UNAVAILABLE as toolLevel`
- L183: `toolType` ← `toolType.SCYTHE as toolType`
- L183: `toolLevel` ← `toolLevel.DEFAULT as toolLevel`
- L184: `toolType` ← `toolType.SHOVEL as toolType`
- L184: `toolLevel` ← `toolLevel.UNAVAILABLE as toolLevel`
- L185: `toolType` ← `toolType.WATERING_CAN as toolType`
- L185: `toolLevel` ← `toolLevel.DEFAULT as toolLevel`
- L214: `keyof typeof STAGE_TITLE_MAP` ← `state.stageFocus as keyof typeof STAGE_TITLE_MAP`
- L495: `keyof typeof eventHandlers` ← `methodStr as keyof typeof eventHandlers`
- L498: `any` ← `eventHandlers[method] as any`
- L502: `BoundHandlers<typeof eventHandlers> & { debounced: BoundHandlers<typeof eventHandlers> }` ← `bound as BoundHandlers<typeof eventHandlers> & { debounced: BoundHandlers<typeof ...`
- L573: `keyof typeof stageFocusType` ← `viewName as keyof typeof stageFocusType`

### `src/enums.ts` (20)

- L5: `const` ← `{ ASPARAGUS: 'ASPARAGUS', BLUEBERRY: 'BLUEBERRY', CARROT: 'CARROT', CORN: 'CORN...`
- L36: `const` ← `{ FERMENTATION: 'FERMENTATION', FORGE: 'FORGE', KITCHEN: 'KITCHEN', RECYCLING: ...`
- L51: `const` ← `{ CHOP: 'CHOP', CLEANUP: 'CLEANUP', FERTILIZE: 'FERTILIZE', HARVEST: 'HARVEST',...`
- L72: `const` ← `{ NONE: 'NONE', // Used for testing HOME: 'HOME', FIELD: 'FIELD', FOREST: 'FORE...`
- L92: `const` ← `{ SEED: 'SEED', GROWING: 'GROWING', GROWN: 'GROWN', } as const`
- L107: `const` ← `{ ...cropLifeStage, DEAD: 'DEAD', } as const`
- L118: `const` ← `{ COW_FEED: 'COW_FEED', CRAFTED_ITEM: 'CRAFTED_ITEM', CROP: 'CROP', FERTILIZER:...`
- L144: `const` ← `{ APPLE: 'APPLE', BANANA: 'BANANA', } as const`
- L155: `const` ← `{ NONE: 'NONE', STANDARD: 'STANDARD', RAINBOW: 'RAINBOW', } as const`
- L168: `const` ← `{ FEMALE: 'FEMALE', MALE: 'MALE', } as const`
- L179: `const` ← `{ BLUE: 'BLUE', BROWN: 'BROWN', GREEN: 'GREEN', ORANGE: 'ORANGE', PURPLE: 'PU...`
- L200: `const` ← `{ NONE: 'NONE', ACCOUNTING: 'ACCOUNTING', ACHIEVEMENTS: 'ACHIEVEMENTS', FARMERS...`
- L218: `const` ← `{ AXE: 'AXE', PICKER_POLE: 'PICKER_POLE', SCYTHE: 'SCYTHE', SHOVEL: 'SHOVEL', ...`
- L233: `const` ← `{ UNAVAILABLE: 'UNAVAILABLE', DEFAULT: 'DEFAULT', BRONZE: 'BRONZE', IRON: 'IRON...`
- L248: `const` ← `{ INFO: 'info', SUCCESS: 'success', WARNING: 'warning', ERROR: 'error', } as const`
- L262: `const` ← `{ REQUESTED_COW_UNAVAILABLE: 'REQUESTED_COW_UNAVAILABLE', } as const`
- L274: `const` ← `{ GRAPE: 'GRAPE', } as const`
- L285: `const` ← `{ CHARDONNAY: 'CHARDONNAY', SAUVIGNON_BLANC: 'SAUVIGNON_BLANC', //PINOT_BLANC: 'P...`
- L304: `const` ← `{ SPRING: 'SPRING', SUMMER: 'SUMMER', FALL: 'FALL', WINTER: 'WINTER', } as const`
- L320: `const` ← `{ PRECIPITATION: 'precipitation', STORM: 'storm', PRICE_EVENT_CHANCE: 'priceEvent...`

### `src/components/Farmhand/Farmhand.context.tsx` (12)

- L57: `stageFocusType[]` ← `[] as stageFocusType[]`
- L60: `farmhand.item[]` ← `[] as farmhand.item[]`
- L62: `farmhand.item[]` ← `[] as farmhand.item[]`
- L69: `farmhand.item[]` ← `[] as farmhand.item[]`
- L70: `farmhand.item[]` ← `[] as farmhand.item[]`
- L71: `farmhand.item[]` ← `[] as farmhand.item[]`
- L72: `farmhand.item[]` ← `[] as farmhand.item[]`
- L77: `dialogView` ← `'NONE' as dialogView`
- L79: `farmhand.cow` ← `generateCow() as farmhand.cow`
- L141: `fieldMode` ← `'OBSERVE' as fieldMode`
- L205: `stageFocusType` ← `'HOME' as stageFocusType`
- L210: `Record<toolType, toolLevel>` ← `{ AXE: 'UNAVAILABLE', PICKER_POLE: 'UNAVAILABLE', SCYTHE: 'DEFA...`

### `src/handlers/ui-events.tsx` (9)

- L144: `stageFocusType` ← `value as stageFocusType`
- L156: `Set<fieldMode>` ← `TOOLBELT_FIELD_MODES as Set<fieldMode>`
- L172: `fieldMode` ← `enablesFieldMode as fieldMode`
- L222: `HTMLElement` ← `document.activeElement as HTMLElement`
- L269: `farmhand.state` ← `this.state as farmhand.state`
- L386: `FileReader` ← `eImport.target as FileReader`
- L395: `any` ← `this.state as any`
- L395: `any` ← `state as any`
- L412: `Error` ← `e as Error`

### `src/utils/transformStateDataForImport.ts` (8)

- L27: `stageFocusType` ← `STANDARD_VIEW_LIST[0] as stageFocusType`
- L37: `Partial< farmhand.state['cowBreedingPen'] >` ← `(sanitizedState.cowBreedingPen ?? {}) as Partial< farmhand.state['cowBreedingPen'...`
- L42: `farmhand.cow[]` ← `(sanitizedState.cowInventory ?? []) as farmhand.cow[]`
- L87: `farmhand.state['toolLevels']` ← `sanitizedState.toolLevels as farmhand.state['toolLevels']`
- L93: `number` ← `(sanitizedState.experience ?? 0) as number`
- L98: `farmhand.state['toolLevels']` ← `sanitizedState.toolLevels as farmhand.state['toolLevels']`
- L106: `farmhand.state` ← `sanitizedState as unknown as farmhand.state`
- L106: `unknown` ← `sanitizedState as unknown`

### `src/data/maps.ts` (7)

- L50: `Record<string, farmhand.recipe>` ← `recipes as unknown as Record<string, farmhand.recipe>`
- L50: `unknown` ← `recipes as unknown`
- L63: `Record< string, Record<string, farmhand.upgradesMetadatum> >` ← `upgrades as unknown as Record< string, Record<string, farmhand.upgrades...`
- L63: `unknown` ← `upgrades as unknown`
- L91: `{ growsInto?: string \| string[] }` ← `item as { growsInto?: string \| string[] }`
- L97: `farmhand.seedItem` ← `baseItemsMap[itemId] as farmhand.seedItem`
- L112: `string \| string[]` ← `grapeSeed.growsInto as string \| string[]`

### `src/components/Farmhand/FarmhandService.ts` (6)

- L43: `keyof typeof itemsMap` ← `id as keyof typeof itemsMap`
- L53: `keyof typeof itemsMap` ← `id as keyof typeof itemsMap`
- L62: `keyof typeof itemsMap` ← `id as keyof typeof itemsMap`
- L67: `keyof typeof itemsMap` ← `id as keyof typeof itemsMap`
- L76: `keyof typeof itemsMap` ← `id as keyof typeof itemsMap`
- L81: `keyof typeof itemsMap` ← `id as keyof typeof itemsMap`

### `src/components/Toolbelt/Toolbelt.tsx` (6)

- L27: `string[]` ← `tool.screens as string[]`
- L39: `any` ← `toolImages as any`
- L44: `any` ← `craftedItems as any`
- L54: `Record<toolType, toolLevel>` ← `{} as Record<toolType, toolLevel>`
- L93: `any` ← `levelInfo as any`
- L158: `Parameters<typeof Toolbelt>[0]` ← `{ ...gameState, ...handlers, ...props, } ...`

## Excluded groups (context)

Per the audit request, these are **not** part of the application-code total, shown so a follow-up pass can size them:

- **tests+mocks+test-utils (src/):** 249 casts across 235 files
- **build scripts (src/scripts):** 1 casts across 1 files
- **e2e:** 4 casts across 40 files
- **api-src + scripts:** 0 casts across 2 files

## Appendix A — every application-code `as` cast

### `src/common/utils.ts`

- L33: `Record<string, number>` ← `{} as Record<string, number>`

### `src/components/AchievementsView/AchievementsView.tsx`

- L25: `(typeof achievements)[number][]` ← `[] as (typeof achievements)[number][]`
- L26: `(typeof achievements)[number][]` ← `[] as (typeof achievements)[number][]`
- L93: `Parameters<typeof AchievementsView>[0]` ← `{ ...gameState, ...handlers, ...props, } ...`

### `src/components/AppBar/AppBar.tsx`

- L213: `Parameters<typeof AppBar>[0]` ← `{ ...gameState, ...handlers, ...props, } ...`

### `src/components/Cellar/Keg.tsx`

- L31: `keyof typeof items` ← `item.id as keyof typeof items`

### `src/components/ContextPane/ContextPane.tsx`

- L107: `Parameters< typeof ContextPane >[0]` ← `{ ...gameState, ...handlers } as Parameters< typeof ContextPane >[0]`

### `src/components/CowCard/Bloodline/Bloodline.tsx`

- L28: `keyof typeof COW_COLOR_NAMES` ← `color as keyof typeof COW_COLOR_NAMES`
- L35: `keyof typeof colors.cow` ← `color.toLowerCase() as keyof typeof colors.cow`

### `src/components/CowCard/CowCard.tsx`

- L33: `Record<string, typeof FemaleIcon>` ← `{ [genders.FEMALE as string]: FemaleIcon, [genders.MALE as string]: MaleIcon, } as ...`
- L34: `string` ← `genders.FEMALE as string`
- L35: `string` ← `genders.MALE as string`
- L377: `CowCardProps` ← `{ ...gameState, ...handlers, ...props, } ...`

### `src/components/CowCard/Subheader/Subheader.tsx`

- L95: `keyof typeof COW_COLOR_NAMES` ← `cow.color as keyof typeof COW_COLOR_NAMES`
- L183: `any` ← `{ 'aria-label': 'move cow to breeding pen', ...`

### `src/components/CowPenContextMenu/CowPenContextMenu.tsx`

- L246: `keyof farmhand.state['cowBreedingPen']` ← `'cowId${i + 1}' as keyof farmhand.state['cowBreedingPen']`
- L334: `Parameters< typeof CowPenContextMenu >[0]` ← `{ ...gameState, ...handlers } as Parameters< typeof CowPenContextMenu ...`

### `src/components/Farmhand/Farmhand.context.tsx`

- L57: `stageFocusType[]` ← `[] as stageFocusType[]`
- L60: `farmhand.item[]` ← `[] as farmhand.item[]`
- L62: `farmhand.item[]` ← `[] as farmhand.item[]`
- L69: `farmhand.item[]` ← `[] as farmhand.item[]`
- L70: `farmhand.item[]` ← `[] as farmhand.item[]`
- L71: `farmhand.item[]` ← `[] as farmhand.item[]`
- L72: `farmhand.item[]` ← `[] as farmhand.item[]`
- L77: `dialogView` ← `'NONE' as dialogView`
- L79: `farmhand.cow` ← `generateCow() as farmhand.cow`
- L141: `fieldMode` ← `'OBSERVE' as fieldMode`
- L205: `stageFocusType` ← `'HOME' as stageFocusType`
- L210: `Record<toolType, toolLevel>` ← `{ AXE: 'UNAVAILABLE', PICKER_POLE: 'UNAVAILABLE', SCYTHE: 'DEFA...`

### `src/components/Farmhand/FarmhandReducers.tsx`

- L207: `((state: farmhand.state, ...args: any[]) => farmhand.state) \| undefined` ← `reducers[reducerName as keyof typeof reducers] as ((state: farmhand.state, ...a...`
- L207: `keyof typeof reducers` ← `reducerName as keyof typeof reducers`
- L221: `any` ← `this as any`

### `src/components/Farmhand/FarmhandService.ts`

- L43: `keyof typeof itemsMap` ← `id as keyof typeof itemsMap`
- L53: `keyof typeof itemsMap` ← `id as keyof typeof itemsMap`
- L62: `keyof typeof itemsMap` ← `id as keyof typeof itemsMap`
- L67: `keyof typeof itemsMap` ← `id as keyof typeof itemsMap`
- L76: `keyof typeof itemsMap` ← `id as keyof typeof itemsMap`
- L81: `keyof typeof itemsMap` ← `id as keyof typeof itemsMap`

### `src/components/Farmhand/hooks/useFarmhandNetwork.ts`

- L138: `number` ← `cowTradeTimeoutId as unknown as number`
- L138: `unknown` ← `cowTradeTimeoutId as unknown`
- L152: `number` ← `window.setTimeout(() => { setState((previous: farmhand.state) => ({ ...pr...`
- L152: `unknown` ← `window.setTimeout(() => { setState((previous: farmhand.state) => ({ ...pr...`

### `src/components/Farmhand/useFarmhand.ts`

- L80: `dialogView` ← `dialogView.NONE as dialogView`
- L82: `farmhand.cow` ← `generateCow() as farmhand.cow`
- L105: `fieldMode` ← `fieldMode.OBSERVE as fieldMode`
- L173: `stageFocusType` ← `stageFocusType.HOME as stageFocusType`
- L179: `Record<toolType, toolLevel>` ← `{ [toolType.AXE as toolType]: toolLevel.UNAVAILABLE as toolLevel, [tool...`
- L180: `toolType` ← `toolType.AXE as toolType`
- L180: `toolLevel` ← `toolLevel.UNAVAILABLE as toolLevel`
- L181: `toolType` ← `toolType.HOE as toolType`
- L181: `toolLevel` ← `toolLevel.DEFAULT as toolLevel`
- L182: `toolType` ← `toolType.PICKER_POLE as toolType`
- L182: `toolLevel` ← `toolLevel.UNAVAILABLE as toolLevel`
- L183: `toolType` ← `toolType.SCYTHE as toolType`
- L183: `toolLevel` ← `toolLevel.DEFAULT as toolLevel`
- L184: `toolType` ← `toolType.SHOVEL as toolType`
- L184: `toolLevel` ← `toolLevel.UNAVAILABLE as toolLevel`
- L185: `toolType` ← `toolType.WATERING_CAN as toolType`
- L185: `toolLevel` ← `toolLevel.DEFAULT as toolLevel`
- L214: `keyof typeof STAGE_TITLE_MAP` ← `state.stageFocus as keyof typeof STAGE_TITLE_MAP`
- L495: `keyof typeof eventHandlers` ← `methodStr as keyof typeof eventHandlers`
- L498: `any` ← `eventHandlers[method] as any`
- L502: `BoundHandlers<typeof eventHandlers> & { debounced: BoundHandlers<typeof eventHandlers> }` ← `bound as BoundHandlers<typeof eventHandlers> & { debounced: BoundHandlers<typeof ...`
- L573: `keyof typeof stageFocusType` ← `viewName as keyof typeof stageFocusType`

### `src/components/Farmhand/useFarmhandReducers.ts`

- L13: `Array<keyof typeof FarmhandReducers>` ← `Object.getOwnPropertyNames( FarmhandReducers.prototype ).filter(k => k !== 'c...`
- L18: `Function` ← `(reducers as any)[reducerName] as Function`
- L18: `any` ← `reducers as any`
- L23: `string` ← `reducerName as string`

### `src/components/FarmhandShuffleContextMenu/FarmhandShuffleContextMenu.tsx`

- L115: `Parameters< typeof FarmhandShuffleContextMenu >[0]` ← `{ ...gameState, ...handlers } as Parameters< typeof FarmhandShuffleContextM...`

### `src/components/FarmhandShuffleView/FarmhandShuffleView.tsx`

- L45: `const` ← `[ MatchState.WAITING_FOR_PLAYER_SETUP_ACTION, MatchState.WAITING_FOR_PLAYER_TURN_AC...`
- L191: `CheckpointMatchState` ← `serializedMatch.matchState as CheckpointMatchState`

### `src/components/FermentationRecipeList/FermentationRecipe.tsx`

- L86: `keyof typeof items` ← `item.id as keyof typeof items`
- L100: `Record<string, farmhand.item>` ← `itemsMap as Record<string, farmhand.item>`
- L101: `any` ← `item as any`
- L107: `Record<string, farmhand.item>` ← `itemsMap as Record<string, farmhand.item>`

### `src/components/FermentationRecipeList/FermentationRecipeList.tsx`

- L30: `farmhand.item & { name: string }` ← `item as farmhand.item & { name: string }`

### `src/components/Field/Field.tsx`

- L650: `React.ReactNode` ← `((transformProps: any) => ( <FieldContentWrapper {...{ ...`
- L650: `unknown` ← `((transformProps: any) => ( <FieldContentWrapper {...{ ...`
- L694: `FieldProps` ← `{ ...gameState, ...handlers, ...props } as FieldProps`

### `src/components/ForestPlot/ForestPlot.tsx`

- L342: `ForestPlotProps` ← `{ ...gameState, ...handlers, ...props } as ForestPlotProps`

### `src/components/ForestQuickSelect/ForestQuickSelect.tsx`

- L73: `Parameters<typeof ForestQuickSelect>[0]` ← `{ ...gameState, ...handlers, ...props, } ...`

### `src/components/Home/Home.tsx`

- L282: `Parameters<typeof Home>[0]` ← `{ ...gameState, ...handlers, ...props, } ...`

### `src/components/Inventory/Inventory.tsx`

- L113: `[string, farmhand.item[]][]` ← `Array.from(itemCategories.entries()) as [string, farmhand.item[]][]`
- L189: `Map<string, farmhand.item[]>` ← `filteredCategories as Map<string, farmhand.item[]>`
- L224: `Parameters<typeof Inventory>[0]` ← `{ ...gameState, ...handlers, ...props, } ...`

### `src/components/Item/Item.tsx`

- L43: `const` ← `{ marginLeft: '0.5rem' } as const`
- L151: `farmhand.item` ← `{} as farmhand.item`
- L200: `keyof typeof items` ← `id as keyof typeof items`
- L371: `farmhand.seedItem` ← `item as farmhand.seedItem`

### `src/components/ItemList/ItemList.tsx`

- L73: `keyof typeof itemImages` ← `item.id as keyof typeof itemImages`

### `src/components/LogView/LogView.tsx`

- L47: `keyof farmhand.notificationLogEntry['notifications']` ← `severityLevel as keyof farmhand.notificationLogEntry['notifications']`
- L53: `AlertColor` ← `severityLevel as AlertColor`
- L57: `keyof farmhand.notificationLogEntry['notifications']` ← `severityLevel as keyof farmhand.notificationLogEntry['notifications']`
- L83: `Parameters<typeof LogView>[0]` ← `{ ...gameState, ...handlers, ...props, } ...`

### `src/components/Navigation/DayAndProgressContainer.tsx`

- L70: `Parameters<typeof DayAndProgressContainer>[0]` ← `{ ...gameState, ...handlers, ...props, } ...`

### `src/components/Navigation/Navigation.tsx`

- L399: `keyof typeof STAGE_TITLE_MAP` ← `view as keyof typeof STAGE_TITLE_MAP`
- L472: `Parameters<typeof Navigation>[0]` ← `{ ...gameState, ...handlers, ...props, } ...`

### `src/components/NotificationSystem/NotificationSystem.tsx`

- L59: `farmhand.notification` ← `notification as farmhand.notification`

### `src/components/OnlinePeersView/OnlinePeersView.tsx`

- L102: `any` ← `severity as any`
- L132: `Parameters<typeof OnlinePeersView>[0]` ← `{ ...gameState, ...handlers, ...props, } ...`

### `src/components/Plot/Plot.tsx`

- L62: `any` ← `plotContent as any`
- L68: `any` ← `itemsMap[plotContent.itemId] as any`
- L70: `any` ← `plotContent as any`
- L189: `farmhand.item` ← `oreItem as farmhand.item`

### `src/components/PriceEventView/PriceEventView.tsx`

- L55: `Parameters<typeof PriceEventView>[0]` ← `{ ...gameState, ...handlers, ...props, } ...`

### `src/components/QuickSelect/QuickSelect.tsx`

- L70: `Parameters<typeof QuickSelect>[0]` ← `{ ...gameState, ...handlers, ...props, } ...`

### `src/components/Recipe/Recipe.tsx`

- L90: `keyof typeof craftedItems` ← `id as keyof typeof craftedItems`
- L105: `any` ← `recipe as any`
- L150: `Parameters<typeof Recipe>[0]` ← `{ ...gameState, ...handlers, ...props, } ...`

### `src/components/SettingsView/SettingsView.tsx`

- L282: `Parameters<typeof SettingsView>[0]` ← `{ ...gameState, ...handlers, ...props, } ...`

### `src/components/Shop/Shop.tsx`

- L58: `farmhand.item[]` ← `[] as farmhand.item[]`
- L59: `farmhand.item[]` ← `[] as farmhand.item[]`
- L60: `farmhand.item[]` ← `[] as farmhand.item[]`
- L402: `Parameters<typeof Shop>[0]` ← `{ ...gameState, ...handlers, ...props, } ...`

### `src/components/Stage/Stage.tsx`

- L54: `HTMLDivElement` ← `ref.current as HTMLDivElement`
- L79: `string` ← `stageFocus as string`
- L86: `string[]` ← `[ stageFocusType.FIELD, stageFocusType.COW_PEN, stageFocusType.FOREST...`
- L273: `Parameters<typeof Stage>[0]` ← `{ ...gameState, ...handlers, ...props, } ...`

### `src/components/StatsView/StatsView.tsx`

- L249: `number` ← `quantity as number`
- L266: `StatsViewProps` ← `{ ...gameState, ...handlers, ...props, } ...`

### `src/components/TierPurchase/TierPurchase.tsx`

- L139: `Parameters<typeof TierPurchase>[0]` ← `{ ...gameState, ...handlers, ...props, } ...`

### `src/components/Toolbelt/Toolbelt.tsx`

- L27: `string[]` ← `tool.screens as string[]`
- L39: `any` ← `toolImages as any`
- L44: `any` ← `craftedItems as any`
- L54: `Record<toolType, toolLevel>` ← `{} as Record<toolType, toolLevel>`
- L93: `any` ← `levelInfo as any`
- L158: `Parameters<typeof Toolbelt>[0]` ← `{ ...gameState, ...handlers, ...props, } ...`

### `src/components/UpgradePurchase/UpgradePurchase.tsx`

- L60: `any` ← `craftedItems as any`
- L94: `Parameters<typeof UpgradePurchase>[0]` ← `{ ...gameState, ...handlers, ...props, } ...`

### `src/components/Workshop/Workshop.tsx`

- L124: `Parameters<typeof Workshop>[0]` ← `{ ...gameState, ...handlers, ...props, } ...`

### `src/components/Workshop/getUpgradesAvailable.ts`

- L20: `Record< string, Record<string, farmhand.upgradesMetadatum> >` ← `toolUpgrades as unknown as Record< string, Record<string, farmhand.upgradesMeta...`
- L20: `unknown` ← `toolUpgrades as unknown`

### `src/data/achievements.ts`

- L530: `Record<string, farmhand.achievement>` ← `{} as Record<string, farmhand.achievement>`

### `src/data/crops/grape.ts`

- L17: `farmhand.grape` ← `{ ...grapeProps, ...cropVariety({ ...grapeProps, cropFamily: cropFa...`
- L21: `'GRAPE'` ← `cropFamily.GRAPE as 'GRAPE'`

### `src/data/items-map.ts`

- L13: `any` ← `items as any`

### `src/data/levels.ts`

- L149: `Record<string, number>` ← `{} as Record<string, number>`
- L157: `Record<string, string>` ← `{} as Record<string, string>`

### `src/data/maps.ts`

- L50: `Record<string, farmhand.recipe>` ← `recipes as unknown as Record<string, farmhand.recipe>`
- L50: `unknown` ← `recipes as unknown`
- L63: `Record< string, Record<string, farmhand.upgradesMetadatum> >` ← `upgrades as unknown as Record< string, Record<string, farmhand.upgrades...`
- L63: `unknown` ← `upgrades as unknown`
- L91: `{ growsInto?: string \| string[] }` ← `item as { growsInto?: string \| string[] }`
- L97: `farmhand.seedItem` ← `baseItemsMap[itemId] as farmhand.seedItem`
- L112: `string \| string[]` ← `grapeSeed.growsInto as string \| string[]`

### `src/data/recipes.ts`

- L26: `farmhand.recipe` ← `Object.freeze({ type: itemType.CRAFTED_ITEM, value: Object.keys(partialRecipe.i...`

### `src/data/upgrades.ts`

- L268: `any` ← `upgrades as any`
- L281: `farmhand.upgradesMetadata` ← `upgrades as farmhand.upgradesMetadata`

### `src/enums.ts`

- L5: `const` ← `{ ASPARAGUS: 'ASPARAGUS', BLUEBERRY: 'BLUEBERRY', CARROT: 'CARROT', CORN: 'CORN...`
- L36: `const` ← `{ FERMENTATION: 'FERMENTATION', FORGE: 'FORGE', KITCHEN: 'KITCHEN', RECYCLING: ...`
- L51: `const` ← `{ CHOP: 'CHOP', CLEANUP: 'CLEANUP', FERTILIZE: 'FERTILIZE', HARVEST: 'HARVEST',...`
- L72: `const` ← `{ NONE: 'NONE', // Used for testing HOME: 'HOME', FIELD: 'FIELD', FOREST: 'FORE...`
- L92: `const` ← `{ SEED: 'SEED', GROWING: 'GROWING', GROWN: 'GROWN', } as const`
- L107: `const` ← `{ ...cropLifeStage, DEAD: 'DEAD', } as const`
- L118: `const` ← `{ COW_FEED: 'COW_FEED', CRAFTED_ITEM: 'CRAFTED_ITEM', CROP: 'CROP', FERTILIZER:...`
- L144: `const` ← `{ APPLE: 'APPLE', BANANA: 'BANANA', } as const`
- L155: `const` ← `{ NONE: 'NONE', STANDARD: 'STANDARD', RAINBOW: 'RAINBOW', } as const`
- L168: `const` ← `{ FEMALE: 'FEMALE', MALE: 'MALE', } as const`
- L179: `const` ← `{ BLUE: 'BLUE', BROWN: 'BROWN', GREEN: 'GREEN', ORANGE: 'ORANGE', PURPLE: 'PU...`
- L200: `const` ← `{ NONE: 'NONE', ACCOUNTING: 'ACCOUNTING', ACHIEVEMENTS: 'ACHIEVEMENTS', FARMERS...`
- L218: `const` ← `{ AXE: 'AXE', PICKER_POLE: 'PICKER_POLE', SCYTHE: 'SCYTHE', SHOVEL: 'SHOVEL', ...`
- L233: `const` ← `{ UNAVAILABLE: 'UNAVAILABLE', DEFAULT: 'DEFAULT', BRONZE: 'BRONZE', IRON: 'IRON...`
- L248: `const` ← `{ INFO: 'info', SUCCESS: 'success', WARNING: 'warning', ERROR: 'error', } as const`
- L262: `const` ← `{ REQUESTED_COW_UNAVAILABLE: 'REQUESTED_COW_UNAVAILABLE', } as const`
- L274: `const` ← `{ GRAPE: 'GRAPE', } as const`
- L285: `const` ← `{ CHARDONNAY: 'CHARDONNAY', SAUVIGNON_BLANC: 'SAUVIGNON_BLANC', //PINOT_BLANC: 'P...`
- L304: `const` ← `{ SPRING: 'SPRING', SUMMER: 'SUMMER', FALL: 'FALL', WINTER: 'WINTER', } as const`
- L320: `const` ← `{ PRECIPITATION: 'precipitation', STORM: 'storm', PRICE_EVENT_CHANCE: 'priceEvent...`

### `src/factories/ResourceFactory.ts`

- L36: `itemType` ← `itemType.ORE as itemType`
- L39: `itemType` ← `itemType.FUEL as itemType`
- L43: `itemType` ← `itemType.STONE as itemType`

### `src/factories/StoneFactory.ts`

- L30: `farmhand.item` ← `resource as farmhand.item`

### `src/game-logic/reducers/applyCrows.ts`

- L60: `string` ← `CROWS_DESTROYED('', numCropsDestroyed) as string`

### `src/game-logic/reducers/applyLoanInterest.ts`

- L18: `notificationSeverity` ← `'warning' as notificationSeverity`

### `src/game-logic/reducers/computeStateForNextDay.ts`

- L70: `farmhand.notification[]` ← `[] as farmhand.notification[]`

### `src/game-logic/reducers/consumeIngredients.ts`

- L22: `farmhand.recipe` ← `recipe as farmhand.recipe`

### `src/game-logic/reducers/helpers.tsx`

- L22: `farmhand.crop` ← `plotContent as farmhand.crop`

### `src/game-logic/reducers/makeFermentationRecipe.ts`

- L45: `Record<string, farmhand.item>` ← `itemsMap as Record<string, farmhand.item>`

### `src/game-logic/reducers/makeWine.ts`

- L50: `Record<string, farmhand.item>` ← `itemsMap as Record<string, farmhand.item>`

### `src/game-logic/reducers/minePlot.ts`

- L32: `{ generateResources: (l: number) => farmhand.item[] }` ← `ResourceFactory.instance() as unknown as { generateResources: (l: number) => farmha...`
- L32: `unknown` ← `ResourceFactory.instance() as unknown`
- L35: `any` ← `shovelLevel as any`

### `src/game-logic/reducers/processCowFertilizerProduction.ts`

- L28: `any` ← `cow as any`

### `src/game-logic/reducers/processLevelUp.ts`

- L23: `{ unlocksTool?: toolType[] increasesSprinklerRange?: boolean }` ← `(levels[i] \|\| {}) as { unlocksTool?: toolType[] increasesSprinklerRange?: b...`

### `src/game-logic/reducers/processMilkingCows.ts`

- L20: `any` ← `cow as any`

### `src/game-logic/reducers/sellCow.ts`

- L13: `any` ← `cow as any`

### `src/game-logic/reducers/spawnWeeds.ts`

- L15: `farmhand.plotContent` ← `getPlotContentFromItemId( (weed as farmhand.item).id ) as farmhand.plotContent`
- L16: `farmhand.item` ← `weed as farmhand.item`

### `src/game-logic/reducers/upgradeTool.ts`

- L36: `toolType` ← `upgrade.toolType as toolType`

### `src/handlers/peer-events.ts`

- L88: `Record<string, { playerId?: string }>` ← `peers as Record<string, { playerId?: string }>`
- L134: `{ playerId?: string }` ← `peerMetadata as { playerId?: string }`
- L194: `{ playerId?: string }` ← `peer as { playerId?: string }`
- L248: `object` ← `peerMetadata as object`
- L251: `{ playerId?: string }` ← `peerMetadata as { playerId?: string }`

### `src/handlers/ui-events.tsx`

- L144: `stageFocusType` ← `value as stageFocusType`
- L156: `Set<fieldMode>` ← `TOOLBELT_FIELD_MODES as Set<fieldMode>`
- L172: `fieldMode` ← `enablesFieldMode as fieldMode`
- L222: `HTMLElement` ← `document.activeElement as HTMLElement`
- L269: `farmhand.state` ← `this.state as farmhand.state`
- L386: `FileReader` ← `eImport.target as FileReader`
- L395: `any` ← `this.state as any`
- L395: `any` ← `state as any`
- L412: `Error` ← `e as Error`

### `src/hooks/usePrefersReducedMotion.ts`

- L31: `{ addListener: (cb: (e: MediaQueryListEvent) => void) => void }` ← `mediaQueryList as unknown as { addListener: (cb: (e: MediaQueryListEvent) => ...`
- L31: `unknown` ← `mediaQueryList as unknown`
- L42: `{ removeListener: (cb: (e: MediaQueryListEvent) => void) => void }` ← `mediaQueryList as unknown as { removeListener: (cb: (e: MediaQueryListEvent...`
- L42: `unknown` ← `mediaQueryList as unknown`

### `src/mui-theme.ts`

- L59: `Shadows` ← `[ 'none', ...Array<string>(24).fill(pixelShadow), ] as unknown as Shadows`
- L59: `unknown` ← `[ 'none', ...Array<string>(24).fill(pixelShadow), ] as unknown`
- L67: `const` ← `({ ...pixelFrameSx({ outline, shadow: true }), boxShadow: pixelBevel(), '&:...`
- L84: `const` ← `{ body: { overscrollBehavior: 'contain', // The pixel fonts only ship the wei...`

### `src/styles/pixel.ts`

- L102: `const` ← `{ borderStyle: 'solid', borderColor: 'transparent', borderWidth: width, ...`

### `src/styles/sx.ts`

- L12: `const` ← `{ bottom: 0, left: 0, position: 'absolute', right: 0, top: 0, } as const`
- L21: `const` ← `{ backgroundRepeat: 'no-repeat', backgroundSize: 'cover', display: 'block', wid...`
- L45: `const` ← `{ backgroundColor: lighten(colors.cardBackground, 0.4), } as const`
- L50: `const` ← `{ margin: '0 auto', maxWidth: 600, '& .MuiTabs-flexContainer': { justifyConte...`
- L73: `const` ← `{ filter: pixelDropShadowFilter, } as const`

### `src/styles/tokens.ts`

- L8: `const` ← `{ itemBackground: '#f7b459', heart: '#ff4040', error: '#ce0000', success: '#2e7...`
- L37: `const` ← `{ smallPhone: 320, mediumPhone: 400, largePhone: 450, sm: 600, md: 960, lg:...`
- L49: `const` ← `{ display: '"Farmhand Display", sans-serif', body: '"Farmhand Body", sans-serif', }...`
- L54: `const` ← `{ cardMaxWidth: 550, sidebarWidth: '22em', narrowSidebarWidth: 320, fieldSpaceF...`

### `src/templates.ts`

- L152: `{ increasesSprinklerRange?: boolean unlocksTool?: toolType[] unlocksStageFocusType?: stageFocusType }` ← `levels[newLevel] as { increasesSprinklerRange?: boolean unlocksTool?: toolType[...`
- L213: `keyof typeof positions` ← `itemId as keyof typeof positions`
- L224: `farmhand.item` ← `itemsMap[itemId] as farmhand.item`
- L235: `farmhand.item` ← `itemsMap[itemId] as farmhand.item`

### `src/utils/farmProductsSold.tsx`

- L11: `farmhand.item` ← `itemsMap[itemId] as farmhand.item`

### `src/utils/generateCow.ts`

- L23: `farmhand.cow['gender']` ← `options.gender as farmhand.cow['gender']`
- L26: `farmhand.cow['color']` ← `options.color as farmhand.cow['color']`
- L28: `farmhand.cow['id']` ← `options.id as farmhand.cow['id']`
- L40: `Record<cowColors, boolean>` ← `{ [color]: true, } as Record<cowColors, boolean>`

### `src/utils/getCowImage.ts`

- L113: `cowColors` ← `cow.color as cowColors`

### `src/utils/getCropsAvailableToFerment.ts`

- L24: `Array<farmhand.item>` ← `[] as Array<farmhand.item>`

### `src/utils/getForestFruitImage.ts`

- L33: `Record<string, string>` ← `itemImages as Record<string, string>`

### `src/utils/getForestPlotImage.ts`

- L50: `Record<string, string>` ← `itemImages as Record<string, string>`
- L54: `Record<string, string>` ← `itemImages as Record<string, string>`
- L55: `farmhand.forestForageable` ← `plotContents as farmhand.forestForageable`

### `src/utils/getGrowingPhase.ts`

- L16: `{ columns: number }` ← `LARGEST_PURCHASABLE_FIELD_SIZE as { columns: number }`
- L17: `{ rows: number }` ← `LARGEST_PURCHASABLE_FIELD_SIZE as { rows: number }`

### `src/utils/getItemById.ts`

- L7: `keyof typeof itemsMap` ← `id as keyof typeof itemsMap`

### `src/utils/getLevelEntitlements.ts`

- L33: `keyof typeof acc.items` ← `unlocksShopItem as keyof typeof acc.items`
- L38: `keyof typeof acc.tools` ← `tool as keyof typeof acc.tools`
- L44: `keyof typeof acc.stageFocusType` ← `unlocksStageFocusType as keyof typeof acc.stageFocusType`

### `src/utils/getMaxYieldOfFermentationRecipe.ts`

- L15: `Record<string, farmhand.item>` ← `itemsMap as Record<string, farmhand.item>`

### `src/utils/getPeerMetadata.ts`

- L8: `keyof farmhand.state` ← `key as keyof farmhand.state`
- L21: `farmhand.peerMetadata` ← `reducedState as unknown as farmhand.peerMetadata`
- L21: `unknown` ← `reducedState as unknown`

### `src/utils/getPlotImage.ts`

- L62: `Record<string, string>` ← `itemImages as Record<string, string>`
- L69: `Record<string, string>` ← `itemImages as Record<string, string>`
- L73: `Record<string, string>` ← `itemImages as Record<string, string>`
- L74: `farmhand.plotContent` ← `plotContents as farmhand.plotContent`
- L80: `Record<string, string>` ← `itemImages as Record<string, string>`

### `src/utils/getPriceEventForCrop.ts`

- L10: `{ cropTimeline: number[] }` ← `cropItem as { cropTimeline: number[] }`

### `src/utils/getSeedItemIdFromFinalStageCropItemId.ts`

- L8: `Record<string, { id?: string; growsInto?: string \| string[] }>` ← `itemsMap as Record<string, { id?: string; growsInto?: string \| string[] }>`
- L10: `{ growsInto?: string \| string[] }` ← `item as { growsInto?: string \| string[] }`

### `src/utils/memoize.ts`

- L53: `T` ← `fastMemoize(fn, { cache: { create: () => new MemoizeCache<ReturnType<T>>(config) },...`

### `src/utils/reduceByPersistedKeys.ts`

- L23: `farmhand.state` ← `(PERSISTED_STATE_KEYS as Array<keyof farmhand.state>).reduce((acc, key) => { assign...`
- L23: `Array<keyof farmhand.state>` ← `PERSISTED_STATE_KEYS as Array<keyof farmhand.state>`
- L27: `Partial<farmhand.state>` ← `{} as Partial<farmhand.state>`

### `src/utils/transformStateDataForImport.ts`

- L27: `stageFocusType` ← `STANDARD_VIEW_LIST[0] as stageFocusType`
- L37: `Partial< farmhand.state['cowBreedingPen'] >` ← `(sanitizedState.cowBreedingPen ?? {}) as Partial< farmhand.state['cowBreedingPen'...`
- L42: `farmhand.cow[]` ← `(sanitizedState.cowInventory ?? []) as farmhand.cow[]`
- L87: `farmhand.state['toolLevels']` ← `sanitizedState.toolLevels as farmhand.state['toolLevels']`
- L93: `number` ← `(sanitizedState.experience ?? 0) as number`
- L98: `farmhand.state['toolLevels']` ← `sanitizedState.toolLevels as farmhand.state['toolLevels']`
- L106: `farmhand.state` ← `sanitizedState as unknown as farmhand.state`
- L106: `unknown` ← `sanitizedState as unknown`

## Appendix B — full per-file counts (application code)

| File                                                                       | Casts |
| -------------------------------------------------------------------------- | ----: |
| `src/components/Farmhand/useFarmhand.ts`                                   |    22 |
| `src/enums.ts`                                                             |    20 |
| `src/components/Farmhand/Farmhand.context.tsx`                             |    12 |
| `src/handlers/ui-events.tsx`                                               |     9 |
| `src/utils/transformStateDataForImport.ts`                                 |     8 |
| `src/data/maps.ts`                                                         |     7 |
| `src/components/Farmhand/FarmhandService.ts`                               |     6 |
| `src/components/Toolbelt/Toolbelt.tsx`                                     |     6 |
| `src/handlers/peer-events.ts`                                              |     5 |
| `src/styles/sx.ts`                                                         |     5 |
| `src/utils/getPlotImage.ts`                                                |     5 |
| `src/components/CowCard/CowCard.tsx`                                       |     4 |
| `src/components/Farmhand/hooks/useFarmhandNetwork.ts`                      |     4 |
| `src/components/Farmhand/useFarmhandReducers.ts`                           |     4 |
| `src/components/FermentationRecipeList/FermentationRecipe.tsx`             |     4 |
| `src/components/Item/Item.tsx`                                             |     4 |
| `src/components/LogView/LogView.tsx`                                       |     4 |
| `src/components/Plot/Plot.tsx`                                             |     4 |
| `src/components/Shop/Shop.tsx`                                             |     4 |
| `src/components/Stage/Stage.tsx`                                           |     4 |
| `src/hooks/usePrefersReducedMotion.ts`                                     |     4 |
| `src/mui-theme.ts`                                                         |     4 |
| `src/styles/tokens.ts`                                                     |     4 |
| `src/templates.ts`                                                         |     4 |
| `src/utils/generateCow.ts`                                                 |     4 |
| `src/components/AchievementsView/AchievementsView.tsx`                     |     3 |
| `src/components/Farmhand/FarmhandReducers.tsx`                             |     3 |
| `src/components/Field/Field.tsx`                                           |     3 |
| `src/components/Inventory/Inventory.tsx`                                   |     3 |
| `src/components/Recipe/Recipe.tsx`                                         |     3 |
| `src/factories/ResourceFactory.ts`                                         |     3 |
| `src/game-logic/reducers/minePlot.ts`                                      |     3 |
| `src/utils/getForestPlotImage.ts`                                          |     3 |
| `src/utils/getLevelEntitlements.ts`                                        |     3 |
| `src/utils/getPeerMetadata.ts`                                             |     3 |
| `src/utils/reduceByPersistedKeys.ts`                                       |     3 |
| `src/components/CowCard/Bloodline/Bloodline.tsx`                           |     2 |
| `src/components/CowCard/Subheader/Subheader.tsx`                           |     2 |
| `src/components/CowPenContextMenu/CowPenContextMenu.tsx`                   |     2 |
| `src/components/FarmhandShuffleView/FarmhandShuffleView.tsx`               |     2 |
| `src/components/Navigation/Navigation.tsx`                                 |     2 |
| `src/components/OnlinePeersView/OnlinePeersView.tsx`                       |     2 |
| `src/components/StatsView/StatsView.tsx`                                   |     2 |
| `src/components/UpgradePurchase/UpgradePurchase.tsx`                       |     2 |
| `src/components/Workshop/getUpgradesAvailable.ts`                          |     2 |
| `src/data/crops/grape.ts`                                                  |     2 |
| `src/data/levels.ts`                                                       |     2 |
| `src/data/upgrades.ts`                                                     |     2 |
| `src/game-logic/reducers/spawnWeeds.ts`                                    |     2 |
| `src/utils/getGrowingPhase.ts`                                             |     2 |
| `src/utils/getSeedItemIdFromFinalStageCropItemId.ts`                       |     2 |
| `src/common/utils.ts`                                                      |     1 |
| `src/components/AppBar/AppBar.tsx`                                         |     1 |
| `src/components/Cellar/Keg.tsx`                                            |     1 |
| `src/components/ContextPane/ContextPane.tsx`                               |     1 |
| `src/components/FarmhandShuffleContextMenu/FarmhandShuffleContextMenu.tsx` |     1 |
| `src/components/FermentationRecipeList/FermentationRecipeList.tsx`         |     1 |
| `src/components/ForestPlot/ForestPlot.tsx`                                 |     1 |
| `src/components/ForestQuickSelect/ForestQuickSelect.tsx`                   |     1 |
| `src/components/Home/Home.tsx`                                             |     1 |
| `src/components/ItemList/ItemList.tsx`                                     |     1 |
| `src/components/Navigation/DayAndProgressContainer.tsx`                    |     1 |
| `src/components/NotificationSystem/NotificationSystem.tsx`                 |     1 |
| `src/components/PriceEventView/PriceEventView.tsx`                         |     1 |
| `src/components/QuickSelect/QuickSelect.tsx`                               |     1 |
| `src/components/SettingsView/SettingsView.tsx`                             |     1 |
| `src/components/TierPurchase/TierPurchase.tsx`                             |     1 |
| `src/components/Workshop/Workshop.tsx`                                     |     1 |
| `src/data/achievements.ts`                                                 |     1 |
| `src/data/items-map.ts`                                                    |     1 |
| `src/data/recipes.ts`                                                      |     1 |
| `src/factories/StoneFactory.ts`                                            |     1 |
| `src/game-logic/reducers/applyCrows.ts`                                    |     1 |
| `src/game-logic/reducers/applyLoanInterest.ts`                             |     1 |
| `src/game-logic/reducers/computeStateForNextDay.ts`                        |     1 |
| `src/game-logic/reducers/consumeIngredients.ts`                            |     1 |
| `src/game-logic/reducers/helpers.tsx`                                      |     1 |
| `src/game-logic/reducers/makeFermentationRecipe.ts`                        |     1 |
| `src/game-logic/reducers/makeWine.ts`                                      |     1 |
| `src/game-logic/reducers/processCowFertilizerProduction.ts`                |     1 |
| `src/game-logic/reducers/processLevelUp.ts`                                |     1 |
| `src/game-logic/reducers/processMilkingCows.ts`                            |     1 |
| `src/game-logic/reducers/sellCow.ts`                                       |     1 |
| `src/game-logic/reducers/upgradeTool.ts`                                   |     1 |
| `src/styles/pixel.ts`                                                      |     1 |
| `src/utils/farmProductsSold.tsx`                                           |     1 |
| `src/utils/getCowImage.ts`                                                 |     1 |
| `src/utils/getCropsAvailableToFerment.ts`                                  |     1 |
| `src/utils/getForestFruitImage.ts`                                         |     1 |
| `src/utils/getItemById.ts`                                                 |     1 |
| `src/utils/getMaxYieldOfFermentationRecipe.ts`                             |     1 |
| `src/utils/getPriceEventForCrop.ts`                                        |     1 |
| `src/utils/memoize.ts`                                                     |     1 |
