import { stageFocusType, toolLevel, toolType } from '../enums.js'
import { STANDARD_VIEW_LIST } from '../constants.js'

import {
  getInvalidStateMembers,
  isCow,
  isCowBreedingPen,
  isFarmhandState,
  isFiniteNumber,
  isPlainObject,
  isToolLevels,
  repairStateMembers,
} from './isFarmhandState.js'

import {
  backfillLegacyCow,
  backfillLegacyField,
  backfillLegacyNewDayNotifications,
  backfillLegacyNotificationLog,
} from './backfillLegacyUnits.js'
import { farmProductsSold } from './farmProductsSold.js'
import { getLevelEntitlements } from './getLevelEntitlements.js'
import { levelAchieved } from './levelAchieved.js'

export const transformStateDataForImport = (state: unknown): farmhand.state => {
  // Imported saves are untrusted JSON blobs, so sanitization operates on a
  // record of unknowns: the dynamic `delete` of rejected/legacy keys below
  // is the part a closed typed object can't express. Instead of asserting
  // the precise types field-by-field (the old `as` casts), this function
  // validates them: the named fields below get guard checks and
  // fix-forward repairs where a repair is knowable (the same pattern the
  // mitigation blocks already used), and the return runs the full-model
  // guard from isFarmhandState — a present member of the wrong type fails
  // the import loudly, naming the members, completing the hard fail the
  // import handlers already do for unparseable files.
  //
  // Absence is tolerated at the top level: the import handlers hand over
  // the raw parsed blob (no pre-fill), then reduce by persisted keys and
  // merge into the live state — members the save lacks are simply filled
  // from the live state. Present members are checked strictly (the
  // fix-forward repairs above handle the known-corrupt cases), extra
  // legacy keys stay inert, and the guard turns anything else into a
  // loud, named import failure.
  if (!isPlainObject(state)) {
    throw new Error(
      `Imported save must be a JSON object, got ${state === null ? 'null' : typeof state}.`
    )
  }

  // A shallow copy, so the deletes and reassignments below never touch the
  // caller's object (the boot path keeps the raw save as a backup if this
  // throws).
  let sanitizedState = { ...state }

  const rejectedKeys = ['version']

  rejectedKeys.forEach(rejectedKey => delete sanitizedState[rejectedKey])

  // NaN/±Infinity (or null, their JSON image) in any number slot of the
  // model becomes 0 - see repairStateMembers. This runs first so the
  // checks below (the experience recompute, the cow filter) see repaired
  // values.
  sanitizedState = repairStateMembers(sanitizedState)

  if (
    sanitizedState.experience === 0 ||
    !isFiniteNumber(sanitizedState.experience)
  ) {
    sanitizedState.experience = farmProductsSold(sanitizedState.itemsSold || {})
  }

  if (
    sanitizedState.showHomeScreen === false &&
    sanitizedState.stageFocus === stageFocusType.HOME
  ) {
    sanitizedState = {
      ...sanitizedState,
      stageFocus: STANDARD_VIEW_LIST[0],
    }
  }

  // NOTE: Legacy data transformation for
  // https://github.com/jeremyckahn/farmhand/issues/387 (the id → playerId
  // rename): pre-rename saves persist `id` and no playerId, so migrate the
  // original id and a returning player keeps their identity. A non-string
  // `id` is left inert: migrating it would fail the guard's string check
  // on playerId.
  if (typeof sanitizedState.id === 'string' && sanitizedState.id) {
    sanitizedState.playerId = sanitizedState.id
    delete sanitizedState.id
  }

  // NOTE: Legacy data transformation for cows, plots and notifications
  // created before some of their model fields existed (see backfillLegacyUnits.ts). This runs
  // before the cow filtering below so a real cow that merely predates a
  // field is upgraded rather than dropped.
  {
    const playerId = sanitizedState.playerId
    const ownerId = typeof playerId === 'string' ? playerId : ''

    if (Array.isArray(sanitizedState.cowInventory)) {
      sanitizedState.cowInventory = sanitizedState.cowInventory.map(cow =>
        backfillLegacyCow(cow, ownerId)
      )
    }

    if (sanitizedState.cowForSale !== undefined) {
      const cowForSale = backfillLegacyCow(sanitizedState.cowForSale, '')

      if (isCow(cowForSale)) {
        sanitizedState.cowForSale = cowForSale
      } else {
        // The cow for sale is regenerated every day and isn't the player's
        // property, so an unusable one is discarded (both import paths then
        // fall back to the initial state's cow) rather than failing the
        // whole save.
        delete sanitizedState.cowForSale
      }
    }

    if (sanitizedState.field !== undefined) {
      sanitizedState.field = backfillLegacyField(sanitizedState.field)
    }

    if (sanitizedState.newDayNotifications !== undefined) {
      sanitizedState.newDayNotifications = backfillLegacyNewDayNotifications(
        sanitizedState.newDayNotifications
      )
    }

    if (sanitizedState.notificationLog !== undefined) {
      sanitizedState.notificationLog = backfillLegacyNotificationLog(
        sanitizedState.notificationLog
      )
    }
  }

  // NOTE: This is a mitigation for
  // https://github.com/jeremyckahn/farmhand/issues/546. There's no expected
  // scenario where a cow would be present in cowBreedingPen but not
  // cowInventory, but at least one player's game somehow got into that state.
  // This block detects such an invalid state and corrects it.
  {
    const rawPen = sanitizedState.cowBreedingPen

    if (rawPen != null && !isCowBreedingPen(rawPen)) {
      // A present-but-malformed pen gets the same empty-pen sentinel the
      // cross-check below applies to a valid pen with a dangling cow id.
      sanitizedState.cowBreedingPen = {
        cowId1: null,
        cowId2: null,
        daysUntilBirth: -1,
      }
    }

    const pen = sanitizedState.cowBreedingPen
    const cowBreedingPen =
      pen != null && isCowBreedingPen(pen)
        ? pen
        : { cowId1: null, cowId2: null }

    const { cowId1, cowId2 } = cowBreedingPen

    const rawCowInventory = sanitizedState.cowInventory
    const cowInventory: farmhand.cow[] = Array.isArray(rawCowInventory)
      ? rawCowInventory.filter(isCow)
      : []

    if (rawCowInventory != null) {
      // Non-cow entries are dropped (and the filtered list written back)
      // so the return guard sees a cow[] instead of the corrupt list.
      sanitizedState.cowInventory = cowInventory
    }

    const cowPenIdMap = cowInventory.reduce(
      (acc: Record<string, farmhand.cow>, cow: farmhand.cow) => {
        acc[cow.id] = cow

        return acc
      },
      {}
    )

    const isCowInBreedingPenMissingFromInventory = [cowId1, cowId2].some(
      cowId => {
        return cowId && !(cowId in cowPenIdMap)
      }
    )

    if (isCowInBreedingPenMissingFromInventory) {
      // Resets cowBreedingPen state
      sanitizedState.cowBreedingPen = {
        cowId1: null,
        cowId2: null,
        daysUntilBirth: -1,
      }
    }
  }

  // NOTE: Legacy data transformation for saves persisted before the AXE and
  // PICKER_POLE tools were added. toolLevels is merged as a whole object on
  // import (see useFarmhand.ts), so an old save's toolLevels has no key at
  // all for a newly-added tool rather than an explicit UNAVAILABLE -
  // leaving Toolbelt.tsx unable to resolve a tool image for it and
  // crashing on tool.level.toLowerCase().
  //
  // A save whose player is already past the level that unlocks a tool (see
  // levels.ts) never gets another chance to unlock it retroactively -
  // processLevelUp only fires on a *new* level-up crossing that threshold,
  // not on load - so backfill straight to DEFAULT for those players rather
  // than leaving them permanently locked out of a tool they should already
  // have.
  const experience = sanitizedState.experience

  for (const backfilledToolType of [toolType.AXE, toolType.PICKER_POLE]) {
    const toolLevels = sanitizedState.toolLevels
    const validToolLevels =
      toolLevels != null && isToolLevels(toolLevels) ? toolLevels : null

    if (validToolLevels !== null && !validToolLevels[backfilledToolType]) {
      const hasUnlockedTool = Boolean(
        getLevelEntitlements(
          levelAchieved(isFiniteNumber(experience) ? experience : 0)
        ).tools[backfilledToolType]
      )

      sanitizedState.toolLevels = {
        ...(validToolLevels ?? {}),
        [backfilledToolType]: hasUnlockedTool
          ? toolLevel.DEFAULT
          : toolLevel.UNAVAILABLE,
      }
    }
  }

  if (!isFarmhandState(sanitizedState)) {
    throw new Error(
      `Imported save failed state validation - invalid member(s): ${getInvalidStateMembers(
        sanitizedState
      ).join(', ')}`
    )
  }

  return sanitizedState
}
