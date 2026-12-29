/**
 * NOTE: Members with explicit string values are stored in players' save data,
 * sent to online peers, or otherwise used as strings, so changing one can break
 * existing saves. Only omit the values for enums that are purely compared or
 * used as lookup keys in memory. Omitting them makes the values numbers
 * starting at 0, which is falsy.
 */

/**
 * @property farmhand.module:enums.cropType
 * @enum
 */
export enum cropType {
  ASPARAGUS = 'ASPARAGUS',
  BLUEBERRY = 'BLUEBERRY',
  CARROT = 'CARROT',
  CORN = 'CORN',
  GARLIC = 'GARLIC',
  GRAPE = 'GRAPE',
  JALAPENO = 'JALAPENO',
  OLIVE = 'OLIVE',
  ONION = 'ONION',
  PEA = 'PEA',
  POTATO = 'POTATO',
  PUMPKIN = 'PUMPKIN',
  SOYBEAN = 'SOYBEAN',
  SPINACH = 'SPINACH',
  SUNFLOWER = 'SUNFLOWER',
  STRAWBERRY = 'STRAWBERRY',
  SUGARCANE = 'SUGARCANE',
  SWEET_POTATO = 'SWEET_POTATO',
  TOMATO = 'TOMATO',
  WATERMELON = 'WATERMELON',
  WHEAT = 'WHEAT',
  WEED = 'WEED',
}

/**
 * @property farmhand.module:enums.recipeType
 * @enum
 */
export enum recipeType {
  FERMENTATION,
  FORGE,
  KITCHEN,
  RECYCLING,
  WINE,
  WOOD_CHIPPER,
}

/**
 * @property farmhand.module:enums.fieldMode
 * @enum
 */
export enum fieldMode {
  CHOP = 'CHOP',
  CLEANUP = 'CLEANUP',
  FERTILIZE = 'FERTILIZE',
  HARVEST = 'HARVEST',
  HARVEST_FRUIT = 'HARVEST_FRUIT',
  MINE = 'MINE',
  OBSERVE = 'OBSERVE',
  PLANT = 'PLANT',
  SET_SPRINKLER = 'SET_SPRINKLER',
  SET_SCARECROW = 'SET_SCARECROW',
  SET_LIGHTNING_ROD = 'SET_LIGHTNING_ROD',
  WATER = 'WATER',
}

/**
 * @property farmhand.module:enums.stageFocusType
 * @enum
 */
export enum stageFocusType {
  NONE = 'NONE', // Used for testing
  HOME = 'HOME',
  FIELD = 'FIELD',
  FOREST = 'FOREST',
  SHOP = 'SHOP',
  COW_PEN = 'COW_PEN',
  INVENTORY = 'INVENTORY',
  WORKSHOP = 'WORKSHOP',
  CELLAR = 'CELLAR',
  FARMHAND_SHUFFLE = 'FARMHAND_SHUFFLE',
}

/**
 * Every stage a tree can be in. This is the parent set of cropLifeStage.
 * @property farmhand.module:enums.treeLifeStage
 * @enum
 */
export enum treeLifeStage {
  SEED = 'SEED',
  GROWING = 'GROWING',
  GROWN = 'GROWN',
  DEAD = 'DEAD',
}

const { DEAD, ...cropLifeStage } = treeLifeStage

/**
 * The stages shared by crops, fruit, and trees. DEAD is deliberately left out
 * since only trees can ever reach it. This is a subset of treeLifeStage
 * rather than its own enum because members of separate enums can't be
 * compared or assigned to each other.
 * @property farmhand.module:enums.cropLifeStage
 */
export { cropLifeStage }

export type cropLifeStage = Exclude<treeLifeStage, treeLifeStage.DEAD>

/**
 * @property farmhand.module:enums.itemType
 * @enum
 */
export enum itemType {
  COW_FEED = 'COW_FEED',
  CRAFTED_ITEM = 'CRAFTED_ITEM',
  CROP = 'CROP',
  FERTILIZER = 'FERTILIZER',
  FUEL = 'FUEL',
  HUGGING_MACHINE = 'HUGGING_MACHINE',
  LIGHTNING_ROD = 'LIGHTNING_ROD',
  MILK = 'MILK',
  MULCH = 'MULCH',
  ORE = 'ORE',
  SCARECROW = 'SCARECROW',
  SPRINKLER = 'SPRINKLER',
  STONE = 'STONE',
  TOOL_UPGRADE = 'TOOL_UPGRADE',
  TREE = 'TREE',
  WEED = 'WEED',
  WOOD = 'WOOD',
}

/**
 * @property farmhand.module:enums.treeType
 * @enum
 */
export enum treeType {
  APPLE,
  BANANA,
}

/**
 * @property farmhand.module:enums.fertilizerType
 * @enum
 */
export enum fertilizerType {
  NONE = 'NONE',
  STANDARD = 'STANDARD',
  RAINBOW = 'RAINBOW',
}

/**
 * @property farmhand.module:enums.genders
 * @enum
 */
export enum genders {
  FEMALE = 'FEMALE',
  MALE = 'MALE',
}

/**
 * @property farmhand.module:enums.cowColors
 * @enum
 */
export enum cowColors {
  BLUE = 'BLUE',
  BROWN = 'BROWN',
  GREEN = 'GREEN',
  ORANGE = 'ORANGE',
  PURPLE = 'PURPLE',
  RAINBOW = 'RAINBOW',
  WHITE = 'WHITE',
  YELLOW = 'YELLOW',
}

const { RAINBOW, ...standardCowColors } = cowColors

export { standardCowColors }

/**
 * @property farmhand.module:enums.dialogView
 * @enum
 */
export enum dialogView {
  NONE = 'NONE',
  ACCOUNTING = 'ACCOUNTING',
  ACHIEVEMENTS = 'ACHIEVEMENTS',
  FARMERS_LOG = 'FARMERS_LOG',
  KEYBINDINGS = 'KEYBINDINGS',
  ONLINE_PEERS = 'ONLINE_PEERS',
  PRICE_EVENTS = 'PRICE_EVENTS',
  SETTINGS = 'SETTINGS',
  STATS = 'STATS',
}

/**
 * @property farmhand.module:enums.toolType
 * @enum
 */
export enum toolType {
  AXE = 'AXE',
  PICKER_POLE = 'PICKER_POLE',
  SCYTHE = 'SCYTHE',
  SHOVEL = 'SHOVEL',
  HOE = 'HOE',
  WATERING_CAN = 'WATERING_CAN',
}

/**
 * @property farmhand.module:enums.toolLevel
 * @enum
 */
export enum toolLevel {
  UNAVAILABLE = 'UNAVAILABLE',
  DEFAULT = 'DEFAULT',
  BRONZE = 'BRONZE',
  IRON = 'IRON',
  SILVER = 'SILVER',
  GOLD = 'GOLD',
}

/**
 * @property farmhand.module:enums.notificationSeverity
 * @enum
 */
export enum notificationSeverity {
  INFO = 'info',
  SUCCESS = 'success',
  WARNING = 'warning',
  ERROR = 'error',
}

/**
 * @property farmhand.module:enums.cowTradeRejectionReason
 * @enum
 */
export enum cowTradeRejectionReason {
  REQUESTED_COW_UNAVAILABLE = 'REQUESTED_COW_UNAVAILABLE',
}

/**
 * @property farmhand.module:enums.cropFamily
 * @readonly
 * @enum
 */
export enum cropFamily {
  GRAPE,
}

/**
 * @property farmhand.module:enums.grapeVariety
 * @readonly
 * @enum
 */
export enum grapeVariety {
  CHARDONNAY = 'CHARDONNAY',
  SAUVIGNON_BLANC = 'SAUVIGNON_BLANC',
  //PINOT_BLANC = 'PINOT_BLANC',
  //MUSCAT = 'MUSCAT',
  //RIESLING = 'RIESLING',
  //MERLOT = 'MERLOT',
  CABERNET_SAUVIGNON = 'CABERNET_SAUVIGNON',
  //SYRAH = 'SYRAH',
  TEMPRANILLO = 'TEMPRANILLO',
  NEBBIOLO = 'NEBBIOLO',
}

/**
 * @property farmhand.module:enums.season
 * @enum
 */
export enum season {
  SPRING,
  SUMMER,
  FALL,
  WINTER,
}

/**
 * Names of the random number streams that game logic draws from. A stream
 * name identifies where a value is drawn so that it can be forced with
 * RandomNumberService#queueRandomNumbers (e.g. in E2E tests).
 * @property farmhand.module:enums.randomStream
 * @enum
 */
export enum randomStream {
  PRECIPITATION = 'precipitation',
  STORM = 'storm',
  PRICE_EVENT_CHANCE = 'priceEventChance',
  PRICE_EVENT_CROP = 'priceEventCrop',
  PRICE_EVENT_TYPE = 'priceEventType',
}

/**
 * The stream for an item's price adjustment (see generateValueAdjustments in
 * src/common/utils.ts). Create one with getValueAdjustmentStream.
 */
export type valueAdjustmentStream = `valueAdjustment:${string}`

/**
 * Any stream that a value can be drawn from: a fixed one or a per-item one.
 */
export type randomStreamName = randomStream | valueAdjustmentStream

/**
 * @property farmhand.module:enums.kegSpoilageLabel
 * @enum
 */
export enum kegSpoilageLabel {
  VERY_LOW = 'very low',
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
  VERY_HIGH = 'very high',
}
