/**
 * Runtime seed check for loose farmhand.item values. The crop() factory
 * splits on `isSeed = Boolean(growsInto)`, but farmhand.item declares
 * growsInto optional on every item, so no plain declaration can carry the
 * seed/non-seed split - only a guard can narrow it.
 */
export const isSeedItem = (item: farmhand.item): item is farmhand.seedItem =>
  Boolean(item.growsInto)
