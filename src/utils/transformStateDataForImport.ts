import { stageFocusType, toolLevel, toolType } from '../enums.js'
import { STANDARD_VIEW_LIST } from '../constants.js'

import {
  backfillLegacyCow,
  backfillLegacyField,
  backfillLegacyNewDayNotifications,
  backfillLegacyNotificationLog,
  repairNonFiniteNumbers,
} from './backfillLegacyUnits.js'
import { farmProductsSold } from './farmProductsSold.js'
import { getLevelEntitlements } from './getLevelEntitlements.js'
import { levelAchieved } from './levelAchieved.js'

export const transformStateDataForImport = (
  state: farmhand.state
): farmhand.state => {
  // Imported saves are untrusted JSON blobs, so sanitizing works on a
  // record of unknowns: the dynamic `delete` of rejected/legacy keys below
  // is the part a closed typed object can't express. The casts further
  // down re-assert the precise types field by field; a fully cast-free
  // version would mean validating/coercing every state field from unknown
  // (a data-typing project, not a pure refactor). The `as unknown as` in
  // the return is the only form that compiles: `farmhand.state` and
  // `Record<string, unknown>` sufficiently overlap in neither direction,
  // so a single `as` is rejected (TS2352).
  let sanitizedState: Record<string, unknown> = { ...state }

  const rejectedKeys = ['version']

  rejectedKeys.forEach(rejectedKey => delete sanitizedState[rejectedKey])

  // NaN/±Infinity anywhere in the save becomes 0 (see
  // repairNonFiniteNumbers). This runs first so the experience check below
  // sees a repaired value.
  sanitizedState = Object.fromEntries(
    Object.entries(sanitizedState).map(([key, value]) => [
      key,
      repairNonFiniteNumbers(value),
    ])
  )

  if (sanitizedState.experience === 0) {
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
  // https://github.com/jeremyckahn/farmhand/issues/387. This runs before the
  // cow backfill below, which makes pre-ownership cows the player's.
  if (sanitizedState.id) {
    sanitizedState.playerId = sanitizedState.id
    delete sanitizedState.id
  }

  // NOTE: Legacy data transformation for cows, plots and notifications
  // created before some of their model fields existed (see
  // backfillLegacyUnits.ts).
  {
    const { playerId } = sanitizedState
    const ownerId = typeof playerId === 'string' ? playerId : ''

    if (Array.isArray(sanitizedState.cowInventory)) {
      sanitizedState.cowInventory = sanitizedState.cowInventory.map(cow =>
        backfillLegacyCow(cow, ownerId)
      )
    }

    if (sanitizedState.cowForSale !== undefined) {
      const { cowForSale } = sanitizedState

      if (
        typeof cowForSale === 'object' &&
        cowForSale !== null &&
        'id' in cowForSale &&
        typeof cowForSale.id === 'string'
      ) {
        sanitizedState.cowForSale = backfillLegacyCow(cowForSale, '')
      } else {
        // Early saves persisted an empty object here. The cow for sale is
        // regenerated every day, so an unusable one is discarded and both
        // import paths fall back to the initial state's cow.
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
    const { cowId1, cowId2 } = (sanitizedState.cowBreedingPen ?? {}) as Partial<
      farmhand.state['cowBreedingPen']
    >

    const cowPenIdMap = (
      (sanitizedState.cowInventory ?? []) as farmhand.cow[]
    ).reduce((acc: Record<string, farmhand.cow>, cow: farmhand.cow) => {
      acc[cow.id] = cow

      return acc
    }, {})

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
  for (const backfilledToolType of [toolType.AXE, toolType.PICKER_POLE]) {
    if (
      sanitizedState.toolLevels &&
      !(sanitizedState.toolLevels as farmhand.state['toolLevels'])[
        backfilledToolType
      ]
    ) {
      const hasUnlockedTool = Boolean(
        getLevelEntitlements(
          levelAchieved((sanitizedState.experience ?? 0) as number)
        ).tools[backfilledToolType]
      )

      sanitizedState.toolLevels = {
        ...(sanitizedState.toolLevels as farmhand.state['toolLevels']),
        [backfilledToolType]: hasUnlockedTool
          ? toolLevel.DEFAULT
          : toolLevel.UNAVAILABLE,
      }
    }
  }

  return sanitizedState as unknown as farmhand.state
}
