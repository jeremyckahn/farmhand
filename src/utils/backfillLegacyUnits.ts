import {
  COW_STARTING_WEIGHT_BASE,
  MALE_COW_WEIGHT_MULTIPLIER,
} from '../constants.js'
import {
  cowColors,
  fertilizerType,
  genders,
  notificationSeverity,
} from '../enums.js'

import {
  isFiniteNumber,
  isNotification,
  isNotificationLogEntry,
  isPlainObject,
} from './isFarmhandState.js'

// Saves persist nested units (cows, plots, notifications) exactly as they
// were created, so a unit created before a model field existed still lacks
// that field, and the game has never migrated them. These backfills give such units the
// value a unit created today would start with, so the strict nested-unit
// checks in isFarmhandState accept them instead of rejecting a real save.
// Only absent fields are filled: a present field of the wrong type is left
// as-is for the guard to reject. A value that needs no backfill is returned
// as the same reference.

/**
 * Fills the cow fields added after cows first shipped:
 * - weight → baseWeight/weightMultiplier (Jan 2020)
 * - color, colorsInBloodline (Jul/Aug 2020)
 * - daysSinceMilking, isBred, isUsingHuggingMachine (2020)
 * - daysSinceProducingFertilizer (May 2021)
 * - ownerId, originalOwnerId, timesTraded (Mar 2022)
 *
 * @param ownerId The owner to assign a cow that predates cow ownership: the
 * save's player for cows they own, '' for the cow for sale (matching
 * generateCow).
 */
export const backfillLegacyCow = (value: unknown, ownerId: string): unknown => {
  if (!isPlainObject(value)) return value

  const cow: Record<string, unknown> = { ...value }
  let didBackfill = false

  const fill = (key: string, fallback: unknown) => {
    if (cow[key] === undefined) {
      cow[key] = fallback
      didBackfill = true
    }
  }

  fill(
    'baseWeight',
    isFiniteNumber(cow.weight)
      ? cow.weight
      : Math.round(
          COW_STARTING_WEIGHT_BASE *
            (cow.gender === genders.MALE ? MALE_COW_WEIGHT_MULTIPLIER : 1)
        )
  )
  fill('weightMultiplier', 1)
  fill('color', cowColors.WHITE)
  fill(
    'colorsInBloodline',
    typeof cow.color === 'string' ? { [cow.color]: true } : {}
  )
  fill('daysSinceMilking', 0)
  fill('daysSinceProducingFertilizer', 0)
  fill('happiness', 0)
  fill('happinessBoostsToday', 0)
  fill('isBred', false)
  fill('isUsingHuggingMachine', false)
  fill('ownerId', ownerId)
  fill('originalOwnerId', cow.ownerId)
  fill('timesTraded', 0)

  return didBackfill ? cow : value
}

/**
 * Plots planted before May 2021 carry the boolean `isFertilized` instead of
 * `fertilizerType` (only standard fertilizer existed then).
 */
const backfillLegacyPlotContent = (value: unknown): unknown => {
  if (!isPlainObject(value) || value.fertilizerType !== undefined) {
    return value
  }

  return {
    ...value,
    fertilizerType:
      value.isFertilized === true
        ? fertilizerType.STANDARD
        : fertilizerType.NONE,
  }
}

/**
 * Backfills every plot of a field grid. Anything that isn't a 2D array is
 * returned untouched for the guard to judge.
 */
export const backfillLegacyField = (value: unknown): unknown => {
  if (!Array.isArray(value)) return value

  let didBackfill = false

  const field = value.map(row => {
    if (!Array.isArray(row)) return row

    return row.map(cell => {
      const backfilledCell = backfillLegacyPlotContent(cell)

      if (backfilledCell !== cell) didBackfill = true

      return backfilledCell
    })
  })

  return didBackfill ? field : value
}

const isSameList = (a: unknown[], b: unknown[]): boolean =>
  a.length === b.length && a.every((item, i) => item === b[i])

/**
 * A notification in any format the game has persisted: a bare message
 * string (until May 2020), a message without a severity, or the current
 * shape. Pre-severity messages become info notifications. Returns null for
 * anything that isn't a notification.
 */
const toNotification = (value: unknown): farmhand.notification | null => {
  if (isNotification(value)) return value

  if (typeof value === 'string') {
    return { message: value, severity: notificationSeverity.INFO }
  }

  if (
    isPlainObject(value) &&
    typeof value.message === 'string' &&
    value.severity === undefined
  ) {
    return { message: value.message, severity: notificationSeverity.INFO }
  }

  return null
}

/**
 * newDayNotifications in a legacy format become current notifications.
 * Entries that aren't notifications at all are dropped: the list only holds
 * the messages replayed once at boot, so a corrupt entry is not worth
 * failing the save over.
 */
export const backfillLegacyNewDayNotifications = (value: unknown): unknown => {
  if (!Array.isArray(value)) return value

  const notifications = value.flatMap(entry => {
    const notification = toNotification(entry)

    return notification ? [notification] : []
  })

  return isSameList(notifications, value) ? value : notifications
}

/**
 * notificationLog entries persisted before May 2020 hold a list of
 * notifications (in any of the formats above) instead of messages grouped
 * by severity; the earliest ones are the bare list, with no day. Lists that
 * carry a day are regrouped by severity. Anything else that isn't a log
 * entry is dropped: the log is a capped, display-only history, so a corrupt
 * entry is not worth failing the save over.
 */
export const backfillLegacyNotificationLog = (value: unknown): unknown => {
  if (!Array.isArray(value)) return value

  const entries = value.flatMap(entry => {
    if (isNotificationLogEntry(entry)) return [entry]

    if (
      !isPlainObject(entry) ||
      !isFiniteNumber(entry.day) ||
      !Array.isArray(entry.notifications)
    ) {
      return []
    }

    const notifications: farmhand.notificationLogEntry['notifications'] = {
      error: [],
      info: [],
      success: [],
      warning: [],
    }

    for (const legacyNotification of entry.notifications) {
      const notification = toNotification(legacyNotification)

      if (notification) {
        notifications[notification.severity].push(notification.message)
      }
    }

    return [{ day: entry.day, notifications }]
  })

  return isSameList(entries, value) ? value : entries
}
