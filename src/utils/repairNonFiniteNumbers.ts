// Only plain data is walked: a class instance (or anything else with a
// custom prototype) is returned as-is.
const isPlainObject = (value: unknown): value is Record<string, unknown> => {
  if (typeof value !== 'object' || value === null) return false

  const prototype = Object.getPrototypeOf(value)

  return prototype === Object.prototype || prototype === null
}

const isSameList = (a: unknown[], b: unknown[]): boolean =>
  a.length === b.length && a.every((item, i) => item === b[i])

/**
 * NaN and ±Infinity are never valid anywhere in the game state, but the
 * game's own arithmetic can produce them (a NaN money balance, say), and
 * IndexedDB persists them as-is, so they never go away. This replaces them
 * with 0 throughout arrays and plain objects, returning the same reference
 * when nothing needed repairing.
 */
export const repairNonFiniteNumbers = (value: unknown): unknown => {
  if (typeof value === 'number') {
    return Number.isFinite(value) ? value : 0
  }

  if (Array.isArray(value)) {
    const repaired = value.map(repairNonFiniteNumbers)

    return isSameList(repaired, value) ? value : repaired
  }

  if (isPlainObject(value)) {
    let didRepair = false

    const repaired = Object.fromEntries(
      Object.entries(value).map(([key, member]) => {
        const repairedMember = repairNonFiniteNumbers(member)

        if (repairedMember !== member) didRepair = true

        return [key, repairedMember]
      })
    )

    return didRepair ? repaired : value
  }

  return value
}
