import {
  cowColors,
  dialogView,
  fieldMode,
  fertilizerType,
  genders,
  notificationSeverity,
  stageFocusType,
  toolLevel,
} from '../enums.js'

type Checker = (value: unknown) => boolean

// ---------------------------------------------------------------------------
// Base checkers
//
// This module is the single source of truth for the runtime shape of
// `farmhand.state` and its nested units, mirroring the model in
// `farmhand.d.ts` so the compiler keeps the two in sync (a member added to
// the model without a checker here fails to build). Checkers are plain
// functions over `unknown`: they never throw (a throw mid-walk would hide
// the actually-offending member), never mutate the blob, and are written so
// no `unknown` value ever reaches a `number`/`string`-typed sink (no casts,
// no `in` operator, no `Object.keys`).
// ---------------------------------------------------------------------------

/** A JSON object: a plain object that is neither an array nor a date. */
export const isPlainObject = (
  value: unknown
): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value)

/** A finite number (rejects NaN, which survives JSON round-trips). */
export const isFiniteNumber = (value: unknown): value is number =>
  typeof value === 'number' && Number.isFinite(value)

const isBoolean = (value: unknown): boolean => typeof value === 'boolean'

const isString = (value: unknown): boolean => typeof value === 'string'

const isFunction = (value: unknown): boolean => typeof value === 'function'

/** A `T | null` model member (d.ts writes these `?`/nullable). */
const isNullable =
  (check: Checker): Checker =>
  value =>
    value === null || check(value)

// Self-mapped enum consts (KEY: 'KEY'): membership is tested against the
// value array, not `in` — inherited keys like 'constructor' can never pass.
const isEnumValue =
  (values: string[]): Checker =>
  value =>
    typeof value === 'string' && values.includes(value)

const isArrayOf =
  (check: Checker): Checker =>
  value =>
    Array.isArray(value) && value.every(check)

// Record members are value-checked, never key-checked: Partial<Record>
// shapes are key-open by definition, and legacy keys inside a full record
// are inert (the same tolerance the state-level walk applies).
const isRecordOf =
  (check: Checker): Checker =>
  value =>
    isPlainObject(value) && Object.values(value).every(check)

// Every `required` member is present and passes; `optional` members pass
// when present. Nested shapes are checked STRICTLY: a unit is the whole
// shape or nothing. Absence tolerance lives only at the top level, in the
// caller pre-fill contract (see isFarmhandState), never in the model.
const isShapeOf = (
  value: unknown,
  required: Record<string, Checker>,
  optional: Record<string, Checker> = {}
): boolean =>
  isPlainObject(value) &&
  Object.entries(required).every(
    ([key, check]) => key in value && check(value[key])
  ) &&
  Object.entries(optional).every(
    ([key, check]) => !(key in value) || check(value[key])
  )

// ---------------------------------------------------------------------------
// Nested unit checkers (mirrors the nested types in farmhand.d.ts)
// ---------------------------------------------------------------------------

const FERTILIZER_VALUES: string[] = Object.values(fertilizerType)
const GENDER_VALUES: string[] = Object.values(genders)
const COW_COLOR_VALUES: string[] = Object.values(cowColors)
const DIALOG_VIEW_VALUES: string[] = Object.values(dialogView)
const FIELD_MODE_VALUES: string[] = Object.values(fieldMode)
const STAGE_FOCUS_VALUES: string[] = Object.values(stageFocusType)
const NOTIFICATION_SEVERITY_VALUES: string[] =
  Object.values(notificationSeverity)
const TOOL_LEVEL_VALUES: string[] = Object.values(toolLevel)

const FOREST_FORAGEABLE_IDS: string[] = ['mushroom', 'acorn']

// plotContent: itemId + fertilizerType are required; the rest are optional
// (the plot reducers leave most of them unset until they apply).
const isPlotContent = (value: unknown): boolean =>
  isShapeOf(
    value,
    { itemId: isString, fertilizerType: isEnumValue(FERTILIZER_VALUES) },
    {
      daysOld: isFiniteNumber,
      daysWatered: isFiniteNumber,
      wasWateredToday: isBoolean,
      isShoveled: isBoolean,
      daysUntilClear: isFiniteNumber,
      oreId: isNullable(isString),
      lightningStrikesSustained: isFiniteNumber,
    }
  )

// A field cell is plotContent, or null for unplanted plots (the field
// runtime fills them with null - createNewField), mirroring the model
// exactly: `field: (plotContent | null)[][]`.
const isFieldCell = (value: unknown): boolean =>
  value === null || isPlotContent(value)

const isPlantedTree = (value: unknown): boolean =>
  isShapeOf(
    value,
    {
      daysOld: isFiniteNumber,
      daysSinceLastHarvest: isFiniteNumber,
      itemId: isString,
    },
    {
      lifespan: isFiniteNumber,
      fertilizerType: isEnumValue(FERTILIZER_VALUES),
      daysGrown: isFiniteNumber,
    }
  )

const isForestForageable = (value: unknown): boolean =>
  isShapeOf(value, {
    daysOld: isFiniteNumber,
    forageableId: id =>
      typeof id === 'string' && FOREST_FORAGEABLE_IDS.includes(id),
  })

// A forest cell is a planted tree, a forageable, or null (bushes are an
// implementation detail, not part of the model): a 2D grid, mirroring the
// model exactly: `forest: (plantedTree | forestForageable | null)[][]`.
const isForestCell = (value: unknown): boolean =>
  value === null || isPlantedTree(value) || isForestForageable(value)

// farmhand.cow: all seventeen model members.
export const isCow = (value: unknown): value is farmhand.cow =>
  isShapeOf(value, {
    baseWeight: isFiniteNumber,
    color: isEnumValue(COW_COLOR_VALUES),
    daysOld: isFiniteNumber,
    daysSinceMilking: isFiniteNumber,
    daysSinceProducingFertilizer: isFiniteNumber,
    gender: isEnumValue(GENDER_VALUES),
    happiness: isFiniteNumber,
    happinessBoostsToday: isFiniteNumber,
    id: isString,
    isBred: isBoolean,
    isUsingHuggingMachine: isBoolean,
    name: isString,
    originalOwnerId: isString,
    ownerId: isString,
    timesTraded: isFiniteNumber,
    weightMultiplier: isFiniteNumber,
    colorsInBloodline: isRecordOf(isBoolean),
  })

// cowBreedingPen: daysUntilBirth required; the two cow ids are nullable
// optionals (a valid empty pen carries both as null).
export const isCowBreedingPen = (
  value: unknown
): value is farmhand.cowBreedingPen =>
  isShapeOf(
    value,
    { daysUntilBirth: isFiniteNumber },
    {
      cowId1: isNullable(isString),
      cowId2: isNullable(isString),
    }
  )

const isKeg = (value: unknown): boolean =>
  isShapeOf(value, {
    id: isString,
    itemId: isString,
    daysUntilMature: isFiniteNumber,
  })

const isPriceEvent = (value: unknown): boolean =>
  isShapeOf(value, { itemId: isString, daysRemaining: isFiniteNumber })

const isInventoryEntry = (value: unknown): boolean =>
  isShapeOf(value, { id: isString, quantity: isFiniteNumber })

const isNotification = (value: unknown): boolean =>
  isShapeOf(
    value,
    {
      severity: isEnumValue(NOTIFICATION_SEVERITY_VALUES),
      message: isString,
    },
    {
      onClick: isFunction,
      actionLabel: isString,
    }
  )

const isNotificationLogEntry = (value: unknown): boolean =>
  isShapeOf(value, {
    day: isFiniteNumber,
    notifications: lists =>
      isShapeOf(lists, {
        error: isArrayOf(isString),
        info: isArrayOf(isString),
        success: isArrayOf(isString),
        warning: isArrayOf(isString),
      }),
  })

const isPeerMessage = (value: unknown): boolean =>
  isShapeOf(value, {
    playerId: isString,
    severity: isEnumValue(NOTIFICATION_SEVERITY_VALUES),
    message: isString,
  })

const isPeerMetadata = (value: unknown): boolean =>
  isShapeOf(
    value,
    {
      cowsSold: isRecordOf(isFiniteNumber),
      cropsHarvested: isRecordOf(isFiniteNumber),
      dayCount: isFiniteNumber,
      experience: isFiniteNumber,
      playerId: isString,
      money: isFiniteNumber,
      pendingPeerMessages: isArrayOf(isPeerMessage),
      version: isString,
    },
    { cowOfferedForTrade: isNullable(isCow) }
  )

// The wire envelope of farmhandShuffle's serializedMatch. The external
// match library owns this format, and its persisted form has drifted
// from the in-memory model the d.ts mirrors — a 0.1.0 save stores
// matchState as a phase string, not a match-state object — so only the
// envelope (a plain object) is validated; nothing inside is (aligning
// the d.ts model with the persisted shape is a separate model PR).
const isSerializedFarmhandShuffleMatch = (value: unknown): boolean =>
  isPlainObject(value)

const isFarmhandShuffle = (value: unknown): boolean =>
  isShapeOf(
    value,
    {
      isMatchInProgress: isBoolean,
      wager: isFiniteNumber,
    },
    {
      // The counters and streaks landed after the core match pair, and
      // pre-shuffle saves have no farmhandShuffle key at all: absence is
      // tolerated at every level here (the app code already reads these
      // option-tolerantly), while a PRESENT member of a wrong type still
      // fails.
      serializedMatch: isNullable(isSerializedFarmhandShuffleMatch),
      totalMatchesPlayed: isFiniteNumber,
      totalWins: isFiniteNumber,
      totalLosses: isFiniteNumber,
      currentWinStreak: isFiniteNumber,
      longestWinStreak: isFiniteNumber,
    }
  )

// toolLevels: values must be tool-level enum members. Keys are not
// checked: a Record is key-open at runtime — legacy keys are inert, and
// the import backfill (transformStateDataForImport) ADDS missing current
// ones, so a valid but incomplete record is repaired, not rejected.
export const isToolLevels = (
  value: unknown
): value is farmhand.state['toolLevels'] =>
  isPlainObject(value) &&
  Object.values(value).every(isEnumValue(TOOL_LEVEL_VALUES))

// ---------------------------------------------------------------------------
// The state member table
//
// The mirror is declared twice, split by job: `stateMemberChecks` carries
// the completeness annotation (a mapped type over the closed model — the
// compiler names any member added to farmhand.d.ts without a checker
// here), while `stateMemberCheckers` is the runtime walk table: the same
// checkers plus a string index signature, so keys the closed model doesn't
// know (legacy saves) resolve to `undefined` and are skipped instead of
// crashing the walk. (A single intersection annotation can't do both: a
// fresh object literal satisfies the named-key side but not the index
// side.)
// ---------------------------------------------------------------------------

const isFunctionOrNullOrNull = (value: unknown): boolean =>
  value === null || isFunction(value)

const stateMemberChecks: Record<keyof farmhand.state, Checker> = {
  activePlayers: isNullable(isFiniteNumber),
  allowCustomPeerCowNames: isBoolean,
  cellarInventory: isArrayOf(isKeg),
  currentDialogView: isEnumValue(DIALOG_VIEW_VALUES),
  completedAchievements: isRecordOf(isBoolean),
  cowBreedingPen: isCowBreedingPen,
  cowForSale: isCow,
  cowIdOfferedForTrade: isString,
  cowsSold: isRecordOf(isFiniteNumber),
  cowsTraded: isFiniteNumber,
  cowTradeTimeoutId: isNullable(isFiniteNumber),
  cowInventory: isArrayOf(isCow),
  cowColorsPurchased: isRecordOf(isFiniteNumber),
  cropsHarvested: isRecordOf(isFiniteNumber),
  dayCount: isFiniteNumber,
  experience: isFiniteNumber,
  farmName: isString,
  farmhandShuffle: isFarmhandShuffle,
  field: isArrayOf(isArrayOf(isFieldCell)),
  fieldMode: isEnumValue(FIELD_MODE_VALUES),
  forest: isArrayOf(isArrayOf(isForestCell)),
  getCowAccept: isFunctionOrNullOrNull,
  getCowReject: isFunctionOrNullOrNull,
  getCowTradeRequest: isFunctionOrNullOrNull,
  getPeerMetadata: isFunctionOrNullOrNull,
  hasBooted: isBoolean,
  hasProducedRainbowFertilizer: isBoolean,
  heartbeatTimeoutId: isNullable(isFiniteNumber),
  historicalDailyLosses: isArrayOf(isFiniteNumber),
  historicalDailyRevenue: isArrayOf(isFiniteNumber),
  historicalValueAdjustments: isArrayOf(isRecordOf(isFiniteNumber)),
  hoveredPlotRangeSize: isFiniteNumber,
  isChatOpen: isBoolean,
  isCombineEnabled: isBoolean,
  isDialogViewOpen: isBoolean,
  isMenuOpen: isBoolean,
  isOnline: isBoolean,
  isAwaitingCowTradeRequest: isBoolean,
  isAwaitingNetworkRequest: isBoolean,
  isWaitingForDayToCompleteIncrementing: isBoolean,
  itemsSold: isRecordOf(isFiniteNumber),
  cellarItemsSold: isRecordOf(isFiniteNumber),
  recipesMade: isRecordOf(isFiniteNumber),
  inventory: isArrayOf(isInventoryEntry),
  inventoryLimit: isFiniteNumber,
  latestNotification: isNullable(isNotification),
  latestPeerMessages: isArrayOf(isPeerMessage),
  learnedRecipes: isRecordOf(isBoolean),
  loanBalance: isFiniteNumber,
  loansTakenOut: isFiniteNumber,
  money: isFiniteNumber,
  mulchApplied: isRecordOf(isFiniteNumber),
  newDayNotifications: isArrayOf(isNotification),
  notificationDuration: isFiniteNumber,
  notificationLog: isArrayOf(isNotificationLogEntry),
  peers: isRecordOf(isNullable(isPeerMetadata)),
  peerRoom: () => true,
  pendingPeerMessages: isArrayOf(isPeerMessage),
  playerId: isString,
  priceCrashes: isRecordOf(isPriceEvent),
  priceSurges: isRecordOf(isPriceEvent),
  purchasedCellar: isFiniteNumber,
  purchasedCombine: isFiniteNumber,
  purchasedComposter: isFiniteNumber,
  purchasedCowPen: isFiniteNumber,
  purchasedField: isFiniteNumber,
  purchasedForest: isFiniteNumber,
  purchasedSmelter: isFiniteNumber,
  purchasedWoodChipper: isFiniteNumber,
  profitabilityStreak: isFiniteNumber,
  record7dayProfitAverage: isFiniteNumber,
  recordProfitabilityStreak: isFiniteNumber,
  recordSingleDayProfit: isFiniteNumber,
  redirect: isString,
  revenue: isFiniteNumber,
  room: isString,
  sendCowAccept: isFunctionOrNullOrNull,
  sendCowReject: isFunctionOrNullOrNull,
  sendCowTradeRequest: isFunctionOrNullOrNull,
  sendPeerMetadata: isFunctionOrNullOrNull,
  selectedCowId: isString,
  selectedForestItemId: isString,
  selectedItemId: isString,
  showHomeScreen: isBoolean,
  showNotifications: isBoolean,
  stageFocus: isEnumValue(STAGE_FOCUS_VALUES),
  todaysLosses: isFiniteNumber,
  todaysNotifications: isArrayOf(isNotification),
  todaysPurchases: isRecordOf(isFiniteNumber),
  todaysRevenue: isFiniteNumber,
  todaysStartingInventory: isRecordOf(isFiniteNumber),
  toolLevels: isToolLevels,
  treeFruitsHarvested: isRecordOf(isFiniteNumber),
  treesChopped: isFiniteNumber,
  useAlternateEndDayButtonPosition: isBoolean,
  valueAdjustments: isRecordOf(isFiniteNumber),
  version: isString,
}

// The runtime walk table: the same checkers, indexed by any string key.
const stateMemberCheckers: Record<string, Checker> = { ...stateMemberChecks }

// ---------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------

/**
 * The members of `blob` that are present but fail their check against the
 * model in farmhand.d.ts. Absent members, extra (legacy) keys, and keys
 * whose value is undefined are all tolerated: production import paths
 * pre-fill the full createInitialState() shape before the guard runs, and
 * old saves carry keys the model no longer has (they are inert).
 */
export const getInvalidStateMembers = (
  blob: Record<string, unknown>
): string[] => {
  if (!isPlainObject(blob)) {
    return ['(a non-object blob)']
  }

  const invalid: string[] = []

  for (const [key, value] of Object.entries(blob)) {
    if (value === undefined) {
      continue
    }

    const checker: Checker | undefined = stateMemberCheckers[key]

    if (checker !== undefined && !checker(value)) {
      invalid.push(key)
    }
  }

  return invalid
}

/**
 * Runtime validation of the full `farmhand.state` model — the guard half
 * of this module's job (transformStateDataForImport holds the fix-forward
 * half: it repairs what it knows how to, then throws on whatever remains,
 * naming the members via getInvalidStateMembers).
 *
 * Present members are checked strictly — including their nested units —
 * while absence is tolerated (pre-fill contract) and extra keys are inert.
 *
 * The predicate is the intersection `Record<string, unknown> &
 * farmhand.state`, not `farmhand.state` alone: a type predicate must be
 * assignable to its parameter type, and the closed `farmhand.state`
 * interface (no index signature) is not assignable to the record the walk
 * operates on. Narrowing to the intersection is what lets the caller
 * return the validated record as `farmhand.state` with no cast.
 */
export const isFarmhandState = (
  blob: Record<string, unknown>
): blob is Record<string, unknown> & farmhand.state =>
  getInvalidStateMembers(blob).length === 0
