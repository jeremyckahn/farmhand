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

type Repair = (value: unknown) => unknown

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
//
// A checker can also carry a repair (see withRepair), which the combinators
// compose so every nested slot of the model is repairable by the same table
// that checks it. Repairs never mutate either: they return a repaired copy,
// or the same reference when nothing needed repairing.
// ---------------------------------------------------------------------------

// Repairs registered per checker. A checker without one repairs to itself.
const repairs = new WeakMap<Checker, Repair>()

const withRepair = (check: Checker, repair: Repair): Checker => {
  repairs.set(check, repair)

  return check
}

const repairFor = (check: Checker, value: unknown): unknown => {
  const repair = repairs.get(check)

  return repair ? repair(value) : value
}

const repairArray = (values: unknown[], repair: Repair): unknown[] => {
  const repaired = values.map(repair)

  return repaired.every((item, i) => item === values[i]) ? values : repaired
}

const repairRecord = (
  record: Record<string, unknown>,
  repairEntry: (key: string, value: unknown) => unknown
): Record<string, unknown> => {
  let didRepair = false

  const repaired = Object.fromEntries(
    Object.entries(record).map(([key, value]) => {
      const repairedValue = repairEntry(key, value)

      if (repairedValue !== value) didRepair = true

      return [key, repairedValue]
    })
  )

  return didRepair ? repaired : record
}

/** A JSON object: a plain object that is neither an array nor a date. */
export const isPlainObject = (
  value: unknown
): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value)

/** A finite number (rejects NaN, which survives JSON round-trips). */
export const isFiniteNumber = (value: unknown): value is number =>
  typeof value === 'number' && Number.isFinite(value)

// A finite-number model slot. NaN and ±Infinity are the one corruption the
// game's own arithmetic can produce, and saves keep it: IndexedDB stores
// NaN as-is and a JSON export turns it into null. Both repair to 0, which
// is also what the game's arithmetic did with a loaded null (null + n is
// n), so a save that loaded before still loads with the same values.
const isFiniteNumberSlot = withRepair(
  value => isFiniteNumber(value),
  value =>
    value === null || (typeof value === 'number' && !Number.isFinite(value))
      ? 0
      : value
)

const isBoolean = (value: unknown): boolean => typeof value === 'boolean'

const isString = (value: unknown): boolean => typeof value === 'string'

const isFunction = (value: unknown): boolean => typeof value === 'function'

/** A `T | null` model member (d.ts writes these `?`/nullable). */
const isNullable = (check: Checker): Checker =>
  withRepair(
    value => value === null || check(value),
    value => (value === null ? value : repairFor(check, value))
  )

// A union of units: the value passes any of the checks, and repairs to the
// first alternative it is valid as once repaired.
const isOneOf = (...checks: Checker[]): Checker =>
  withRepair(
    value => checks.some(check => check(value)),
    value => {
      for (const check of checks) {
        const repaired = repairFor(check, value)

        if (check(repaired)) return repaired
      }

      return value
    }
  )

// Self-mapped enum consts (KEY: 'KEY'): membership is tested against the
// value array, not `in` — inherited keys like 'constructor' can never pass.
const isEnumValue =
  (values: string[]): Checker =>
  value =>
    typeof value === 'string' && values.includes(value)

const isArrayOf = (check: Checker): Checker =>
  withRepair(
    value => Array.isArray(value) && value.every(check),
    value =>
      Array.isArray(value)
        ? repairArray(value, item => repairFor(check, item))
        : value
  )

// Record members are value-checked, never key-checked: Partial<Record>
// shapes are key-open by definition, and legacy keys inside a full record
// are inert (the same tolerance the state-level walk applies).
const isRecordOf = (check: Checker): Checker =>
  withRepair(
    value => isPlainObject(value) && Object.values(value).every(check),
    value =>
      isPlainObject(value)
        ? repairRecord(value, (_, member) => repairFor(check, member))
        : value
  )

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

// The checker form of isShapeOf: repairs every present member it knows.
const shapeOf = (
  required: Record<string, Checker>,
  optional: Record<string, Checker> = {}
): Checker => {
  // A Map, not an object: a blob key like 'constructor' must not resolve
  // to an Object.prototype member.
  const members = new Map(Object.entries({ ...optional, ...required }))

  return withRepair(
    value => isShapeOf(value, required, optional),
    value =>
      isPlainObject(value)
        ? repairRecord(value, (key, member) => {
            const check = members.get(key)

            return check === undefined ? member : repairFor(check, member)
          })
        : value
  )
}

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
const isPlotContent = shapeOf(
  { itemId: isString, fertilizerType: isEnumValue(FERTILIZER_VALUES) },
  {
    daysOld: isFiniteNumberSlot,
    daysWatered: isFiniteNumberSlot,
    wasWateredToday: isBoolean,
    isShoveled: isBoolean,
    daysUntilClear: isFiniteNumberSlot,
    oreId: isNullable(isString),
    lightningStrikesSustained: isFiniteNumberSlot,
  }
)

// A field cell is plotContent, or null for unplanted plots (the field
// runtime fills them with null - createNewField), mirroring the model
// exactly: `field: (plotContent | null)[][]`.
const isFieldCell = isNullable(isPlotContent)

const isPlantedTree = shapeOf(
  {
    daysOld: isFiniteNumberSlot,
    daysSinceLastHarvest: isFiniteNumberSlot,
    itemId: isString,
  },
  {
    lifespan: isFiniteNumberSlot,
    fertilizerType: isEnumValue(FERTILIZER_VALUES),
    daysGrown: isFiniteNumberSlot,
  }
)

const isForestForageable = shapeOf({
  daysOld: isFiniteNumberSlot,
  forageableId: id =>
    typeof id === 'string' && FOREST_FORAGEABLE_IDS.includes(id),
})

// A forest cell is a planted tree, a forageable, or null (bushes are an
// implementation detail, not part of the model): a 2D grid, mirroring the
// model exactly: `forest: (plantedTree | forestForageable | null)[][]`.
const isForestCell = isNullable(isOneOf(isPlantedTree, isForestForageable))

// farmhand.cow: all seventeen model members.
const cowShape = shapeOf({
  baseWeight: isFiniteNumberSlot,
  color: isEnumValue(COW_COLOR_VALUES),
  daysOld: isFiniteNumberSlot,
  daysSinceMilking: isFiniteNumberSlot,
  daysSinceProducingFertilizer: isFiniteNumberSlot,
  gender: isEnumValue(GENDER_VALUES),
  happiness: isFiniteNumberSlot,
  happinessBoostsToday: isFiniteNumberSlot,
  id: isString,
  isBred: isBoolean,
  isUsingHuggingMachine: isBoolean,
  name: isString,
  originalOwnerId: isString,
  ownerId: isString,
  timesTraded: isFiniteNumberSlot,
  weightMultiplier: isFiniteNumberSlot,
  colorsInBloodline: isRecordOf(isBoolean),
})

export const isCow = (value: unknown): value is farmhand.cow => cowShape(value)

// cowBreedingPen: daysUntilBirth required; the two cow ids are nullable
// optionals (a valid empty pen carries both as null).
const cowBreedingPenShape = shapeOf(
  { daysUntilBirth: isFiniteNumberSlot },
  {
    cowId1: isNullable(isString),
    cowId2: isNullable(isString),
  }
)

export const isCowBreedingPen = (
  value: unknown
): value is farmhand.cowBreedingPen => cowBreedingPenShape(value)

const isKeg = shapeOf({
  id: isString,
  itemId: isString,
  daysUntilMature: isFiniteNumberSlot,
})

const isPriceEvent = shapeOf({
  itemId: isString,
  daysRemaining: isFiniteNumberSlot,
})

const isInventoryEntry = shapeOf({ id: isString, quantity: isFiniteNumberSlot })

const notificationShape = shapeOf(
  {
    severity: isEnumValue(NOTIFICATION_SEVERITY_VALUES),
    message: isString,
  },
  {
    onClick: isFunction,
    actionLabel: isString,
  }
)

export const isNotification = (
  value: unknown
): value is farmhand.notification => notificationShape(value)

const notificationLogEntryShape = shapeOf({
  day: isFiniteNumberSlot,
  notifications: shapeOf({
    error: isArrayOf(isString),
    info: isArrayOf(isString),
    success: isArrayOf(isString),
    warning: isArrayOf(isString),
  }),
})

export const isNotificationLogEntry = (
  value: unknown
): value is farmhand.notificationLogEntry => notificationLogEntryShape(value)

const isPeerMessage = shapeOf({
  playerId: isString,
  severity: isEnumValue(NOTIFICATION_SEVERITY_VALUES),
  message: isString,
})

const isPeerMetadata = shapeOf(
  {
    cowsSold: isRecordOf(isFiniteNumberSlot),
    cropsHarvested: isRecordOf(isFiniteNumberSlot),
    dayCount: isFiniteNumberSlot,
    experience: isFiniteNumberSlot,
    playerId: isString,
    money: isFiniteNumberSlot,
    pendingPeerMessages: isArrayOf(isPeerMessage),
    version: isString,
  },
  { cowOfferedForTrade: isNullable(cowShape) }
)

// The wire envelope of farmhandShuffle's serializedMatch. The external
// match library owns this format, and its persisted form has drifted
// from the in-memory model the d.ts mirrors — a 0.1.0 save stores
// matchState as a phase string, not a match-state object — so only the
// envelope (a plain object) is validated; nothing inside is (aligning
// the d.ts model with the persisted shape is a separate model PR).
const isSerializedFarmhandShuffleMatch = (value: unknown): boolean =>
  isPlainObject(value)

const isFarmhandShuffle = shapeOf(
  {
    isMatchInProgress: isBoolean,
    wager: isFiniteNumberSlot,
  },
  {
    // The counters and streaks landed after the core match pair, and
    // pre-shuffle saves have no farmhandShuffle key at all: absence is
    // tolerated at every level here (the app code already reads these
    // option-tolerantly), while a PRESENT member of a wrong type still
    // fails.
    serializedMatch: isNullable(isSerializedFarmhandShuffleMatch),
    totalMatchesPlayed: isFiniteNumberSlot,
    totalWins: isFiniteNumberSlot,
    totalLosses: isFiniteNumberSlot,
    currentWinStreak: isFiniteNumberSlot,
    longestWinStreak: isFiniteNumberSlot,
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
// checkers in a Map keyed by any string, so keys the closed model doesn't
// know (legacy saves) resolve to `undefined` and are skipped instead of
// crashing the walk. A Map rather than an indexed object, so a blob key
// like '__proto__' or 'constructor' can't resolve to an Object.prototype
// member and be called as a checker.
// ---------------------------------------------------------------------------

const isFunctionOrNullOrNull = (value: unknown): boolean =>
  value === null || isFunction(value)

const stateMemberChecks: Record<keyof farmhand.state, Checker> = {
  activePlayers: isNullable(isFiniteNumberSlot),
  allowCustomPeerCowNames: isBoolean,
  cellarInventory: isArrayOf(isKeg),
  currentDialogView: isEnumValue(DIALOG_VIEW_VALUES),
  completedAchievements: isRecordOf(isBoolean),
  cowBreedingPen: cowBreedingPenShape,
  cowForSale: cowShape,
  cowIdOfferedForTrade: isString,
  cowsSold: isRecordOf(isFiniteNumberSlot),
  cowsTraded: isFiniteNumberSlot,
  cowTradeTimeoutId: isNullable(isFiniteNumberSlot),
  cowInventory: isArrayOf(cowShape),
  cowColorsPurchased: isRecordOf(isFiniteNumberSlot),
  cropsHarvested: isRecordOf(isFiniteNumberSlot),
  dayCount: isFiniteNumberSlot,
  experience: isFiniteNumberSlot,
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
  heartbeatTimeoutId: isNullable(isFiniteNumberSlot),
  historicalDailyLosses: isArrayOf(isFiniteNumberSlot),
  historicalDailyRevenue: isArrayOf(isFiniteNumberSlot),
  historicalValueAdjustments: isArrayOf(isRecordOf(isFiniteNumberSlot)),
  hoveredPlotRangeSize: isFiniteNumberSlot,
  isChatOpen: isBoolean,
  isCombineEnabled: isBoolean,
  isDialogViewOpen: isBoolean,
  isMenuOpen: isBoolean,
  isOnline: isBoolean,
  isAwaitingCowTradeRequest: isBoolean,
  isAwaitingNetworkRequest: isBoolean,
  isWaitingForDayToCompleteIncrementing: isBoolean,
  itemsSold: isRecordOf(isFiniteNumberSlot),
  cellarItemsSold: isRecordOf(isFiniteNumberSlot),
  recipesMade: isRecordOf(isFiniteNumberSlot),
  inventory: isArrayOf(isInventoryEntry),
  inventoryLimit: isFiniteNumberSlot,
  latestNotification: isNullable(notificationShape),
  latestPeerMessages: isArrayOf(isPeerMessage),
  learnedRecipes: isRecordOf(isBoolean),
  loanBalance: isFiniteNumberSlot,
  loansTakenOut: isFiniteNumberSlot,
  money: isFiniteNumberSlot,
  mulchApplied: isRecordOf(isFiniteNumberSlot),
  newDayNotifications: isArrayOf(notificationShape),
  notificationDuration: isFiniteNumberSlot,
  notificationLog: isArrayOf(notificationLogEntryShape),
  peers: isRecordOf(isNullable(isPeerMetadata)),
  peerRoom: () => true,
  pendingPeerMessages: isArrayOf(isPeerMessage),
  playerId: isString,
  priceCrashes: isRecordOf(isPriceEvent),
  priceSurges: isRecordOf(isPriceEvent),
  purchasedCellar: isFiniteNumberSlot,
  purchasedCombine: isFiniteNumberSlot,
  purchasedComposter: isFiniteNumberSlot,
  purchasedCowPen: isFiniteNumberSlot,
  purchasedField: isFiniteNumberSlot,
  purchasedForest: isFiniteNumberSlot,
  purchasedSmelter: isFiniteNumberSlot,
  purchasedWoodChipper: isFiniteNumberSlot,
  profitabilityStreak: isFiniteNumberSlot,
  record7dayProfitAverage: isFiniteNumberSlot,
  recordProfitabilityStreak: isFiniteNumberSlot,
  recordSingleDayProfit: isFiniteNumberSlot,
  redirect: isString,
  revenue: isFiniteNumberSlot,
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
  todaysLosses: isFiniteNumberSlot,
  todaysNotifications: isArrayOf(notificationShape),
  todaysPurchases: isRecordOf(isFiniteNumberSlot),
  todaysRevenue: isFiniteNumberSlot,
  todaysStartingInventory: isRecordOf(isFiniteNumberSlot),
  toolLevels: isToolLevels,
  treeFruitsHarvested: isRecordOf(isFiniteNumberSlot),
  treesChopped: isFiniteNumberSlot,
  useAlternateEndDayButtonPosition: isBoolean,
  valueAdjustments: isRecordOf(isFiniteNumberSlot),
  version: isString,
}

// The runtime walk table: the same checkers, indexed by any string key.
const stateMemberCheckers = new Map(Object.entries(stateMemberChecks))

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

    const checker = stateMemberCheckers.get(key)

    if (checker !== undefined && !checker(value)) {
      invalid.push(key)
    }
  }

  return invalid
}

/**
 * `blob` with every present model member passed through its repair: today,
 * a NaN/±Infinity (or its JSON image, null) in any finite-number slot of
 * the model, nested units included, becomes 0. Returns the same reference
 * when nothing needed repairing, and never mutates `blob`.
 */
export const repairStateMembers = (
  blob: Record<string, unknown>
): Record<string, unknown> =>
  repairRecord(blob, (key, value) => {
    const checker = stateMemberCheckers.get(key)

    return checker === undefined || value === undefined
      ? value
      : repairFor(checker, value)
  })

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
