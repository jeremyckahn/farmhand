/**
 * These constant sets deliberately use the `const object + as const + same-
 * name type alias` pattern instead of real `enum` declarations. The `as const`
 * casts in this file are load-bearing: they are the only source of the
 * literal-union types the whole app compiles against.
 *
 * Converting them to real (string) enums was attempted and refuted:
 * - String-enum member types are nominal — a raw literal ('info', 'NONE', ...)
 *   is NOT assignable to the member type, while under the const pattern the
 *   member types are plain string literals. The attempt surfaced ~85 errors
 *   across app code alone (every raw-literal assignment to an enum-typed
 *   field or parameter).
 * - Two separate string enums cannot express a subset relationship: the
 *   `treeLifeStage` ⊇ `cropLifeStage` overlap that life-stage comparisons and
 *   `getTreeLifeStage` rely on disappears (no shared literal types), which is
 *   unfixable without adding casts back into the consumer files.
 * - `randomStream`'s type extends its members with a template-literal union,
 *   and a same-named type alias is illegal alongside an enum (TS2567).
 */
/**
 * @property farmhand.module:enums.cropType
 * @enum
 */
export const cropType = {
  ASPARAGUS: 'ASPARAGUS',
  BLUEBERRY: 'BLUEBERRY',
  CARROT: 'CARROT',
  CORN: 'CORN',
  GARLIC: 'GARLIC',
  GRAPE: 'GRAPE',
  JALAPENO: 'JALAPENO',
  OLIVE: 'OLIVE',
  ONION: 'ONION',
  PEA: 'PEA',
  POTATO: 'POTATO',
  PUMPKIN: 'PUMPKIN',
  SOYBEAN: 'SOYBEAN',
  SPINACH: 'SPINACH',
  SUNFLOWER: 'SUNFLOWER',
  STRAWBERRY: 'STRAWBERRY',
  SUGARCANE: 'SUGARCANE',
  SWEET_POTATO: 'SWEET_POTATO',
  TOMATO: 'TOMATO',
  WATERMELON: 'WATERMELON',
  WHEAT: 'WHEAT',
  WEED: 'WEED',
} as const

export type cropType = (typeof cropType)[keyof typeof cropType]

/**
 * @property farmhand.module:enums.recipeType
 * @enum
 */
export const recipeType = {
  FERMENTATION: 'FERMENTATION',
  FORGE: 'FORGE',
  KITCHEN: 'KITCHEN',
  RECYCLING: 'RECYCLING',
  WINE: 'WINE',
  WOOD_CHIPPER: 'WOOD_CHIPPER',
} as const

export type recipeType = (typeof recipeType)[keyof typeof recipeType]

/**
 * @property farmhand.module:enums.fieldMode
 * @enum
 */
export const fieldMode = {
  CHOP: 'CHOP',
  CLEANUP: 'CLEANUP',
  FERTILIZE: 'FERTILIZE',
  HARVEST: 'HARVEST',
  HARVEST_FRUIT: 'HARVEST_FRUIT',
  MINE: 'MINE',
  OBSERVE: 'OBSERVE',
  PLANT: 'PLANT',
  SET_SPRINKLER: 'SET_SPRINKLER',
  SET_SCARECROW: 'SET_SCARECROW',
  SET_LIGHTNING_ROD: 'SET_LIGHTNING_ROD',
  WATER: 'WATER',
} as const

export type fieldMode = (typeof fieldMode)[keyof typeof fieldMode]

/**
 * @property farmhand.module:enums.stageFocusType
 * @enum
 */
export const stageFocusType = {
  NONE: 'NONE', // Used for testing
  HOME: 'HOME',
  FIELD: 'FIELD',
  FOREST: 'FOREST',
  SHOP: 'SHOP',
  COW_PEN: 'COW_PEN',
  INVENTORY: 'INVENTORY',
  WORKSHOP: 'WORKSHOP',
  CELLAR: 'CELLAR',
  FARMHAND_SHUFFLE: 'FARMHAND_SHUFFLE',
} as const

export type stageFocusType =
  (typeof stageFocusType)[keyof typeof stageFocusType]

/**
 * @property farmhand.module:enums.cropLifeStage
 * @enum
 */
export const cropLifeStage = {
  SEED: 'SEED',
  GROWING: 'GROWING',
  GROWN: 'GROWN',
} as const

export type cropLifeStage = (typeof cropLifeStage)[keyof typeof cropLifeStage]

/**
 * Tree-only extension of cropLifeStage. DEAD is deliberately not part of
 * cropLifeStage itself (shared by crop, fruit, and tree code) since only
 * trees can ever reach it.
 * @property farmhand.module:enums.treeLifeStage
 * @enum
 */
export const treeLifeStage = {
  ...cropLifeStage,
  DEAD: 'DEAD',
} as const

export type treeLifeStage = (typeof treeLifeStage)[keyof typeof treeLifeStage]

/**
 * @property farmhand.module:enums.itemType
 * @enum
 */
export const itemType = {
  COW_FEED: 'COW_FEED',
  CRAFTED_ITEM: 'CRAFTED_ITEM',
  CROP: 'CROP',
  FERTILIZER: 'FERTILIZER',
  FUEL: 'FUEL',
  HUGGING_MACHINE: 'HUGGING_MACHINE',
  LIGHTNING_ROD: 'LIGHTNING_ROD',
  MILK: 'MILK',
  MULCH: 'MULCH',
  ORE: 'ORE',
  SCARECROW: 'SCARECROW',
  SPRINKLER: 'SPRINKLER',
  STONE: 'STONE',
  TOOL_UPGRADE: 'TOOL_UPGRADE',
  TREE: 'TREE',
  WEED: 'WEED',
  WOOD: 'WOOD',
} as const

export type itemType = (typeof itemType)[keyof typeof itemType]

/**
 * @property farmhand.module:enums.treeType
 * @enum
 */
export const treeType = {
  APPLE: 'APPLE',
  BANANA: 'BANANA',
} as const

export type treeType = (typeof treeType)[keyof typeof treeType]

/**
 * @property farmhand.module:enums.fertilizerType
 * @enum
 */
export const fertilizerType = {
  NONE: 'NONE',
  STANDARD: 'STANDARD',
  RAINBOW: 'RAINBOW',
} as const

export type fertilizerType =
  (typeof fertilizerType)[keyof typeof fertilizerType]

/**
 * @property farmhand.module:enums.genders
 * @enum
 */
export const genders = {
  FEMALE: 'FEMALE',
  MALE: 'MALE',
} as const

export type genders = (typeof genders)[keyof typeof genders]

/**
 * @property farmhand.module:enums.cowColors
 * @enum
 */
export const cowColors = {
  BLUE: 'BLUE',
  BROWN: 'BROWN',
  GREEN: 'GREEN',
  ORANGE: 'ORANGE',
  PURPLE: 'PURPLE',
  RAINBOW: 'RAINBOW',
  WHITE: 'WHITE',
  YELLOW: 'YELLOW',
} as const

export type cowColors = (typeof cowColors)[keyof typeof cowColors]

const { RAINBOW, ...standardCowColors } = cowColors

export { standardCowColors }

/**
 * @property farmhand.module:enums.dialogView
 * @enum
 */
export const dialogView = {
  NONE: 'NONE',
  ACCOUNTING: 'ACCOUNTING',
  ACHIEVEMENTS: 'ACHIEVEMENTS',
  FARMERS_LOG: 'FARMERS_LOG',
  KEYBINDINGS: 'KEYBINDINGS',
  ONLINE_PEERS: 'ONLINE_PEERS',
  PRICE_EVENTS: 'PRICE_EVENTS',
  SETTINGS: 'SETTINGS',
  STATS: 'STATS',
} as const

export type dialogView = (typeof dialogView)[keyof typeof dialogView]

/**
 * @property farmhand.module:enums.toolType
 * @enum
 */
export const toolType = {
  AXE: 'AXE',
  PICKER_POLE: 'PICKER_POLE',
  SCYTHE: 'SCYTHE',
  SHOVEL: 'SHOVEL',
  HOE: 'HOE',
  WATERING_CAN: 'WATERING_CAN',
} as const

export type toolType = (typeof toolType)[keyof typeof toolType]

/**
 * @property farmhand.module:enums.toolLevel
 * @enum
 */
export const toolLevel = {
  UNAVAILABLE: 'UNAVAILABLE',
  DEFAULT: 'DEFAULT',
  BRONZE: 'BRONZE',
  IRON: 'IRON',
  SILVER: 'SILVER',
  GOLD: 'GOLD',
} as const

export type toolLevel = (typeof toolLevel)[keyof typeof toolLevel]

/**
 * @property farmhand.module:enums.notificationSeverity
 * @enum
 */
export const notificationSeverity = {
  INFO: 'info',
  SUCCESS: 'success',
  WARNING: 'warning',
  ERROR: 'error',
} as const

export type notificationSeverity =
  (typeof notificationSeverity)[keyof typeof notificationSeverity]

/**
 * @property farmhand.module:enums.cowTradeRejectionReason
 * @enum
 */
export const cowTradeRejectionReason = {
  REQUESTED_COW_UNAVAILABLE: 'REQUESTED_COW_UNAVAILABLE',
} as const

export type cowTradeRejectionReason =
  (typeof cowTradeRejectionReason)[keyof typeof cowTradeRejectionReason]

/**
 * @property farmhand.module:enums.cropFamily
 * @readonly
 * @enum
 */
export const cropFamily = {
  GRAPE: 'GRAPE',
} as const

export type cropFamily = (typeof cropFamily)[keyof typeof cropFamily]

/**
 * @property farmhand.module:enums.grapeVariety
 * @readonly
 * @enum
 */
export const grapeVariety = {
  CHARDONNAY: 'CHARDONNAY',
  SAUVIGNON_BLANC: 'SAUVIGNON_BLANC',
  //PINOT_BLANC: 'PINOT_BLANC',
  //MUSCAT: 'MUSCAT',
  //RIESLING: 'RIESLING',
  //MERLOT: 'MERLOT',
  CABERNET_SAUVIGNON: 'CABERNET_SAUVIGNON',
  //SYRAH: 'SYRAH',
  TEMPRANILLO: 'TEMPRANILLO',
  NEBBIOLO: 'NEBBIOLO',
} as const

export type grapeVariety = (typeof grapeVariety)[keyof typeof grapeVariety]

/**
 * @property farmhand.module:enums.season
 * @enum
 */
export const season = {
  SPRING: 'SPRING',
  SUMMER: 'SUMMER',
  FALL: 'FALL',
  WINTER: 'WINTER',
} as const

export type season = (typeof season)[keyof typeof season]

/**
 * Names of the random number streams that game logic draws from. A stream
 * name identifies where a value is drawn so that it can be forced with
 * RandomNumberService#queueRandomNumbers (e.g. in E2E tests).
 * @property farmhand.module:enums.randomStream
 * @enum
 */
export const randomStream = {
  PRECIPITATION: 'precipitation',
  STORM: 'storm',
  PRICE_EVENT_CHANCE: 'priceEventChance',
  PRICE_EVENT_CROP: 'priceEventCrop',
  PRICE_EVENT_TYPE: 'priceEventType',
} as const

/**
 * The stream for an item's price adjustment (see generateValueAdjustments in
 * src/common/utils.ts). Create one with getValueAdjustmentStream.
 */
export type valueAdjustmentStream = `valueAdjustment:${string}`

export type randomStream =
  (typeof randomStream)[keyof typeof randomStream] | valueAdjustmentStream

/**
 * @property farmhand.module:enums.kegSpoilageLabel
 * @enum
 */
export const kegSpoilageLabel = {
  VERY_LOW: 'very low',
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high',
  VERY_HIGH: 'very high',
} as const

export type kegSpoilageLabel =
  (typeof kegSpoilageLabel)[keyof typeof kegSpoilageLabel]
