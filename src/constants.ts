import { cowColors, fieldMode, stageFocusType, toolLevel } from './enums.js'

const { freeze } = Object

export const MEMOIZE_CACHE_CLEAR_THRESHOLD = 10

// This MUST be kept in sync with the $break- variables in variables.sass.
export const BREAKPOINTS = {
  XS: 0,
  SM: 600,
  MD: 960,
  LG: 1280,
  XL: 1920,
}

export const STANDARD_LOAN_AMOUNT = 500

export const LOAN_GARNISHMENT_RATE = 0.05
export const LOAN_INTEREST_RATE = 0.02

export const FERTILIZER_BONUS = 0.5

export const SEASON_LENGTH_DAYS = 15
export const SEASON_HIGH_DEMAND_BONUS = 0.2
export const SEASON_LOW_DEMAND_PENALTY = 0.2

// 4 = the number of seasons (see the `season` enum in enums.ts) - a year
// is one full rotation through all of them.
export const ONE_YEAR_LENGTH_DAYS = SEASON_LENGTH_DAYS * 4

export const INITIAL_STORAGE_LIMIT = 100
export const INFINITE_STORAGE_LIMIT = -1
export const STORAGE_EXPANSION_AMOUNT = 100
export const STORAGE_EXPANSION_BASE_PRICE = 500
export const STORAGE_EXPANSION_SCALE_PREMIUM = 50

export const INITIAL_FIELD_WIDTH = 6
export const INITIAL_FIELD_HEIGHT = 10

export const PURCHASEABLE_FIELD_SIZES: Map<
  number,
  farmhand.purchaseableFieldSize
> = freeze(
  new Map([
    [1, { columns: 8, rows: 12, price: 1_000 }],
    [2, { columns: 10, rows: 16, price: 5_000 }],
    [3, { columns: 12, rows: 18, price: 20_000 }],
  ])
)

export const INITIAL_FOREST_WIDTH = 4
export const INITIAL_FOREST_HEIGHT = 1

// How far a staggered row's canopy should overlap the row above it on each
// side (Forest.tsx's columnGap and ForestPlot.tsx's translateX both derive
// from this, so the overlap stays symmetric - see their comments).
export const FOREST_ROW_STAGGER_OVERLAP_PX = 16

export const PURCHASABLE_FOREST_SIZES: Map<
  number,
  farmhand.purchaseableFieldSize
> = freeze(
  new Map([
    [1, { columns: 4, rows: 2, price: 100_000 }],
    [2, { columns: 4, rows: 3, price: 200_000 }],
    [3, { columns: 4, rows: 4, price: 300_000 }],
  ])
)

export const LARGEST_PURCHASABLE_FIELD_SIZE = PURCHASEABLE_FIELD_SIZES.get(
  PURCHASEABLE_FIELD_SIZES.size
)

export const PURCHASEABLE_COMBINES = freeze(
  new Map([[1, { type: 'Basic', price: 250_000 }]])
)

export const PURCHASEABLE_COMPOSTERS = freeze(
  new Map([[1, { type: 'Basic', price: 1_000 }]])
)

export const PURCHASEABLE_SMELTERS = freeze(
  new Map([[1, { type: 'Basic', price: 250_000 }]])
)

export const PURCHASEABLE_WOOD_CHIPPERS = freeze(
  new Map([[1, { type: 'Basic', price: 50_000 }]])
)

export const PURCHASEABLE_COW_PENS = freeze(
  new Map([
    [1, { cows: 10, price: 1_500 }],
    [2, { cows: 20, price: 10_000 }],
    [3, { cows: 30, price: 50_000 }],
  ])
)

export const PURCHASEABLE_CELLARS = freeze(
  new Map([
    [1, { space: 10, price: 250_000 }],
    [2, { space: 20, price: 750_000 }],
    [3, { space: 30, price: 2_000_000 }],
  ])
)

// Buff/nerf chances
export const CROW_CHANCE = 0.4
export const MAX_CROWS = 5
export const PRECIPITATION_CHANCE = 0.1
export const STORM_CHANCE = 0.5

export const SCARECROW_ITEM_ID = 'scarecrow'
export const SPRINKLER_ITEM_ID = 'sprinkler'
export const INITIAL_SPRINKLER_RANGE = 1

export const COW_STARTING_WEIGHT_BASE = 1800
export const COW_STARTING_WEIGHT_VARIANCE = 200

export const MAX_ANIMAL_NAME_LENGTH = 30

export const MALE_COW_WEIGHT_MULTIPLIER = 1.1

export const COW_HUG_BENEFIT = 0.05
export const MAX_DAILY_COW_HUG_BENEFITS = 3

export const COW_WEIGHT_MULTIPLIER_FEED_BENEFIT = 0.1
export const COW_WEIGHT_MULTIPLIER_MINIMUM = 0.5
export const COW_WEIGHT_MULTIPLIER_MAXIMUM = 1.5

export const COW_MILK_RATE_SLOWEST = 7
export const COW_MILK_RATE_FASTEST = 2

export const COW_FERTILIZER_PRODUCTION_RATE_SLOWEST = 7
export const COW_FERTILIZER_PRODUCTION_RATE_FASTEST = 1

export const COW_FEED_ITEM_ID = 'cow-feed'
export const HUGGING_MACHINE_ITEM_ID = 'hugging-machine'

export const COW_MAXIMUM_VALUE_MATURITY_AGE = 100
export const COW_MINIMUM_VALUE_MULTIPLIER = 0
export const COW_MAXIMUM_VALUE_MULTIPLIER = 1

export const COW_GESTATION_PERIOD_DAYS = 3
export const COW_MINIMUM_HAPPINESS_TO_BREED = 0.8

// The test-mode value must stay well clear of 0: it's a real race against
// findBy*'s default polling/timeout window (assertions need the snackbar to
// still be mounted when they check), and React 18's different effect/
// batching timing narrows that window further than it was under React 17.
export const NOTIFICATION_DURATION_TEST = 5000
export const NOTIFICATION_DURATION_MIN = 4000
export const NOTIFICATION_DURATION_MAX = 12000
export const NOTIFICATION_DURATION_DEFAULT = 6000
export const getNotificationDuration = (duration: number) =>
  import.meta.env?.MODE === 'test' ? NOTIFICATION_DURATION_TEST : duration
export const NOTIFICATION_DURATION = getNotificationDuration(
  NOTIFICATION_DURATION_DEFAULT
)
export const NOTIFICATION_LOG_SIZE = 14

// The (only) Farmhand Shuffle bot opponent's player id. Shared by
// FarmhandShuffleView (which seeds the match with it) and
// FarmhandShuffleContextMenu (which settles a forfeit as a win for it).
export const FARMHAND_SHUFFLE_BOT_PLAYER_ID = 'farmhand-shuffle-bot'

export const PRICE_EVENT_CHANCE = 0.2
export const PRICE_EVENT_STANDARD_DURATION_DECREASE = 1

export const STAGE_TITLE_MAP = {
  [stageFocusType.NONE]: 'None',
  [stageFocusType.HOME]: 'Home',
  [stageFocusType.FIELD]: 'Field',
  [stageFocusType.FOREST]: 'Forest',
  [stageFocusType.SHOP]: 'Shop',
  [stageFocusType.COW_PEN]: 'Cows',
  [stageFocusType.INVENTORY]: 'Inventory',
  [stageFocusType.WORKSHOP]: 'Workshop',
  [stageFocusType.CELLAR]: 'Cellar',
  [stageFocusType.FARMHAND_SHUFFLE]: 'Farmhand Shuffle',
}

export const DAILY_FINANCIAL_HISTORY_RECORD_LENGTH = 7

export const RECIPE_INGREDIENT_VALUE_MULTIPLIER = 1.25

export const I_AM_RICH_BONUSES = [0.05, 0.1, 0.25]

/**
 * Prefix of the storage key a persisted save that fails validation at boot is
 * copied to (suffixed with an ISO timestamp) before the fresh game replaces it.
 */
export const INVALID_STATE_BACKUP_KEY_PREFIX = 'invalidStateBackup:'

export const PERSISTED_STATE_KEYS = [
  'allowCustomPeerCowNames',
  'cellarInventory',
  'completedAchievements',
  'cowBreedingPen',
  'cowColorsPurchased',
  'cowForSale',
  'cowInventory',
  'cowsSold',
  'cowsTraded',
  'cropsHarvested',
  'dayCount',
  'experience',
  'farmName',
  'farmhandShuffle',
  'field',
  'forest',
  'hasProducedRainbowFertilizer',
  'historicalDailyLosses',
  'historicalDailyRevenue',
  'historicalValueAdjustments',
  'hoveredPlotRangeSize',
  'playerId',
  'inventory',
  'inventoryLimit',
  'isCombineEnabled',
  'itemsSold',
  'cellarItemsSold',
  'learnedRecipes',
  'loanBalance',
  'loansTakenOut',
  'money',
  'mulchApplied',
  'newDayNotifications',
  'notificationLog',
  'notificationDuration',
  'priceCrashes',
  'priceSurges',
  'profitabilityStreak',
  'purchasedCombine',
  'purchasedComposter',
  'purchasedCowPen',
  'purchasedCellar',
  'purchasedField',
  'purchasedForest',
  'purchasedSmelter',
  'purchasedWoodChipper',
  'recipesMade',
  'record7dayProfitAverage',
  'recordProfitabilityStreak',
  'recordSingleDayProfit',
  'revenue',
  'showHomeScreen',
  'showNotifications',
  'todaysLosses',
  'todaysPurchases',
  'todaysRevenue',
  'todaysStartingInventory',
  'toolLevels',
  'treeFruitsHarvested',
  'treesChopped',
  'useAlternateEndDayButtonPosition',
  'valueAdjustments',
  'version',
]

export const PEER_METADATA_STATE_KEYS = [
  'cowsSold',
  'cropsHarvested',
  'dayCount',
  'experience',
  'playerId',
  'money',
  'pendingPeerMessages',
  'version',
]

export const DEFAULT_ROOM = 'global'

export const MAX_PENDING_PEER_MESSAGES = 5
export const MAX_LATEST_PEER_MESSAGES = 30

export const LEFT = 'left'
export const RIGHT = 'right'

export const TOOLBELT_FIELD_MODES = new Set<fieldMode>([
  fieldMode.CLEANUP,
  fieldMode.HARVEST,
  fieldMode.WATER,
  fieldMode.MINE,
])

// should a resource attempt to spawn when plot is mined?
export const RESOURCE_SPAWN_CHANCE = 0.3

// if a resource is going to spawn, which kind?
// note: these values end up being used relative to each other
// todo: migrate these to an object called RESOURCE_SPAWN_CHANCES once reducers is refactored
export const ORE_SPAWN_CHANCE = 0.25
export const COAL_SPAWN_CHANCE = 0.15
export const STONE_SPAWN_CHANCE = 0.4
export const SALT_ROCK_SPAWN_CHANCE = 0.3

// if spawning ore, which kind?
// note: these values end up being used relative to each other
// todo: migrate these to an object called ORE_SPAWN_CHANCES once reducers is refactored
export const BRONZE_SPAWN_CHANCE = 0.4
export const GOLD_SPAWN_CHANCE = 0.07
export const IRON_SPAWN_CHANCE = 0.33
export const SILVER_SPAWN_CHANCE = 0.2

export const HOE_LEVEL_TO_SEED_RECLAIM_RATE: Partial<
  Record<toolLevel, number>
> = {
  [toolLevel.DEFAULT]: 0,
  [toolLevel.BRONZE]: 0.25,
  [toolLevel.IRON]: 0.5,
  [toolLevel.SILVER]: 0.75,
  [toolLevel.GOLD]: 1,
}

// [min, max] wood yield (inclusive) for chopping down a fully grown tree,
// keyed by the axe's tool level. An immature tree yields half of this
// range instead (see chopForestPlot.ts).
export const AXE_WOOD_YIELD_RANGE: Partial<
  Record<toolLevel, [number, number]>
> = {
  [toolLevel.DEFAULT]: [1, 2],
  [toolLevel.BRONZE]: [2, 4],
  [toolLevel.IRON]: [4, 6],
  [toolLevel.SILVER]: [6, 8],
  [toolLevel.GOLD]: [8, 10],
}

// Flat +1 fruit per tool tier when picking with the Picker Pole (see
// harvestForestPlot.ts) - unlike AXE_WOOD_YIELD_RANGE this isn't a random
// range, just a per-tier constant.
export const PICKER_POLE_LEVEL_TO_FRUIT_YIELD: Partial<
  Record<toolLevel, number>
> = {
  [toolLevel.DEFAULT]: 1,
  [toolLevel.BRONZE]: 2,
  [toolLevel.IRON]: 3,
  [toolLevel.SILVER]: 4,
  [toolLevel.GOLD]: 5,
}

// A planted tree's actual lifespan varies per-instance, rolled once at
// plant time (see getRandomizedLifespan.ts) rather than every species
// sharing one fixed value.
// Max fraction a tree's rolled lifespan can undershoot its species'
// default by (e.g. 0.05 means it can die up to 5% early).
export const TREE_LIFESPAN_VARIANCE_MAX = 0.05
// Chance a tree dies on the first day past its (possibly early-shortened)
// lifespan.
export const TREE_DEATH_CHANCE_BASE = 0.05
// How much that chance climbs per additional day survived past its
// lifespan.
export const TREE_DEATH_CHANCE_INCREMENT_PER_DAY = 0.02
// Ceiling the daily death chance never exceeds.
export const TREE_DEATH_CHANCE_MAX = 0.85

export const COW_COLORS_HEX_MAP = {
  [cowColors.BLUE]: '#8ff0f9',
  [cowColors.BROWN]: '#b45f28',
  [cowColors.GREEN]: '#65f295',
  [cowColors.ORANGE]: '#ff7031',
  [cowColors.PURPLE]: '#d884f2',
  [cowColors.WHITE]: '#ffffff',
  [cowColors.YELLOW]: '#fff931',
}

export const COW_TRADE_TIMEOUT = 10000

export const WEEDS_SPAWN_CHANCE = 0.15

export const KEG_INTEREST_RATE = 0.02
export const KEG_SPOILAGE_RATE_MULTIPLIER = 0.001
export const WINE_INTEREST_RATE = 0.015
export const WINE_GROWTH_TIMELINE_CAP = 100

// NOTE: not all of these are implemented yet, these are for all the currently
// planned experience rewards
export const EXPERIENCE_VALUES = {
  CELLAR_ACQUIRED: 10,
  CELLAR_EXPANDED: 5,
  COMPOSTER_ACQUIRED: 10,
  COW_BRED: 1,
  COW_PEN_ACQUIRED: 10,
  COW_PEN_EXPANDED: 5,
  COW_TRADED: 1,
  FERMENTATION_RECIPE_MADE: 1,
  FIELD_EXPANDED: 5,
  FOREST_EXPANDED: 10,
  FORGE_RECIPE_MADE: 3,
  ITEM_SOLD: 1,
  KEG_SOLD: 2,
  KITCHEN_RECIPE_MADE: 2,
  LOAN_PAID_OFF: 25,
  NEW_YEAR: 5,
  RAINBOW_COW_BRED: 2,
  RECYCLING_RECIPE_MADE: 1,
  SMELTER_ACQUIRED: 10,
  WOOD_CHIPPER_ACQUIRED: 10,
  WOOD_CHIPPER_RECIPE_MADE: 1,
}

export const STANDARD_VIEW_LIST = [stageFocusType.SHOP, stageFocusType.FIELD]

export const Z_INDEX = {
  END_DAY_BUTTON: 1100,
}

export const HEARTBEAT_INTERVAL_PERIOD = 10 * 1000 // 10 seconds

export const GRAPES_REQUIRED_FOR_WINE = 50

export const YEAST_REQUIREMENT_FOR_WINE_MULTIPLIER = 5
