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
} from './isFarmhandState.js'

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

  let sanitizedState = state

  const rejectedKeys = ['version']

  rejectedKeys.forEach(rejectedKey => delete sanitizedState[rejectedKey])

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
