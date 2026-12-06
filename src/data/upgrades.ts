import { itemType, toolType, toolLevel } from '../enums.js'

import * as items from './items.js'
import * as recipes from './recipes.js'

const coalNeededForIngots = (ingotId: string, amount = 1) => {
  switch (ingotId) {
    case recipes.bronzeIngot.id:
      return amount * 2

    case recipes.ironIngot.id:
      return Math.round(amount * 3.5)

    case recipes.silverIngot.id:
      return Math.round(amount * 2.5)

    case recipes.goldIngot.id:
      return amount * 3

    default:
      return amount
  }
}

const { bronzeIngot, ironIngot, silverIngot, goldIngot } = recipes
const { coal } = items

// The literal as authored: each entry carries only its own members. The
// loop below injects the five members that make an entry a full
// upgradesMetadatum (toolType, level, value, doesPriceFluctuate, type) via
// in-place Object.assign - a mutation the type system can't see through,
// which is why the export crosses from this authoring shape to
// farmhand.upgradesMetadata with a single assertion. Every entry is
// compiler-checked against the authoring shape here.
const upgrades: Record<
  string,
  Record<
    string,
    Pick<
      farmhand.upgradesMetadatum,
      'id' | 'name' | 'description' | 'ingredients' | 'nextLevel' | 'isMaxLevel'
    >
  >
> = {
  [toolType.HOE]: {
    [toolLevel.DEFAULT]: {
      id: 'hoe-default',
      name: 'Basic Hoe',
      nextLevel: toolLevel.BRONZE,
    },
    [toolLevel.BRONZE]: {
      id: 'hoe-bronze',
      description: 'Gives 25% chance to retrieve seeds when digging up crops',
      name: 'Bronze Hoe',
      ingredients: {
        [bronzeIngot.id]: 8,
        [coal.id]: coalNeededForIngots(bronzeIngot.id, 8),
      },
      nextLevel: toolLevel.IRON,
    },
    [toolLevel.IRON]: {
      id: 'hoe-iron',
      description: 'Gives 50% chance to retrieve seeds when digging up crops',
      name: 'Iron Hoe',
      ingredients: {
        [ironIngot.id]: 8,
        [coal.id]: coalNeededForIngots(ironIngot.id, 8),
      },
      nextLevel: toolLevel.SILVER,
    },
    [toolLevel.SILVER]: {
      id: 'hoe-silver',
      description: 'Gives 75% chance to retrieve seeds when digging up crops',
      name: 'Silver Hoe',
      ingredients: {
        [silverIngot.id]: 8,
        [coal.id]: coalNeededForIngots(silverIngot.id, 8),
      },
      nextLevel: toolLevel.GOLD,
    },
    [toolLevel.GOLD]: {
      id: 'hoe-gold',
      description: 'Gives 100% chance to retrieve seeds when digging up crops',
      name: 'Gold Hoe',
      ingredients: {
        [goldIngot.id]: 8,
        [coal.id]: coalNeededForIngots(goldIngot.id, 8),
      },
      isMaxLevel: true,
    },
  },
  [toolType.SCYTHE]: {
    [toolLevel.DEFAULT]: {
      id: 'scythe-default',
      name: 'Basic Scythe',
      nextLevel: toolLevel.BRONZE,
    },
    [toolLevel.BRONZE]: {
      id: 'scythe-bronze',
      description: 'Increases crop yield by 1 when harvesting',
      name: 'Bronze Scythe',
      ingredients: {
        [bronzeIngot.id]: 10,
        [coal.id]: coalNeededForIngots(bronzeIngot.id, 10),
      },
      nextLevel: toolLevel.IRON,
    },
    [toolLevel.IRON]: {
      id: 'scythe-iron',
      description: 'Increases crop yield by 2 when harvesting',
      name: 'Iron Scythe',
      ingredients: {
        [ironIngot.id]: 10,
        [coal.id]: coalNeededForIngots(ironIngot.id, 10),
      },
      nextLevel: toolLevel.SILVER,
    },
    [toolLevel.SILVER]: {
      id: 'scythe-silver',
      description: 'Increases crop yield by 3 when harvesting',
      name: 'Silver Scythe',
      ingredients: {
        [silverIngot.id]: 10,
        [coal.id]: coalNeededForIngots(silverIngot.id, 10),
      },
      nextLevel: toolLevel.GOLD,
    },
    [toolLevel.GOLD]: {
      id: 'scythe-gold',
      description: 'Increases crop yield by 4 when harvesting',
      name: 'Gold Scythe',
      ingredients: {
        [goldIngot.id]: 10,
        [coal.id]: coalNeededForIngots(goldIngot.id, 10),
      },
      isMaxLevel: true,
    },
  },
  [toolType.SHOVEL]: {
    [toolLevel.DEFAULT]: {
      id: 'shovel-default',
      name: 'Basic Shovel',
      nextLevel: toolLevel.BRONZE,
    },
    [toolLevel.BRONZE]: {
      id: 'shovel-bronze',
      description: 'Increases chance of finding ore',
      name: 'Bronze Shovel',
      ingredients: {
        [bronzeIngot.id]: 15,
        [coal.id]: coalNeededForIngots(bronzeIngot.id, 15),
      },
      nextLevel: toolLevel.IRON,
    },
    [toolLevel.IRON]: {
      id: 'shovel-iron',
      description: 'Increases chance of finding ore',
      name: 'Iron Shovel',
      ingredients: {
        [ironIngot.id]: 15,
        [coal.id]: coalNeededForIngots(ironIngot.id, 15),
      },
      nextLevel: toolLevel.SILVER,
    },
    [toolLevel.SILVER]: {
      id: 'shovel-silver',
      description: 'Increases chance of finding ore',
      name: 'Silver Shovel',
      ingredients: {
        [silverIngot.id]: 15,
        [coal.id]: coalNeededForIngots(silverIngot.id, 15),
      },
      nextLevel: toolLevel.GOLD,
    },
    [toolLevel.GOLD]: {
      id: 'shovel-gold',
      description: 'Increases chance of finding ore',
      name: 'Gold Shovel',
      ingredients: {
        [goldIngot.id]: 15,
        [coal.id]: coalNeededForIngots(goldIngot.id, 15),
      },
      isMaxLevel: true,
    },
  },
  [toolType.AXE]: {
    [toolLevel.DEFAULT]: {
      id: 'axe-default',
      name: 'Basic Axe',
      nextLevel: toolLevel.BRONZE,
    },
    [toolLevel.BRONZE]: {
      id: 'axe-bronze',
      description: 'Increases wood yield when chopping down trees',
      name: 'Bronze Axe',
      ingredients: {
        [bronzeIngot.id]: 12,
        [coal.id]: coalNeededForIngots(bronzeIngot.id, 12),
      },
      nextLevel: toolLevel.IRON,
    },
    [toolLevel.IRON]: {
      id: 'axe-iron',
      description: 'Increases wood yield when chopping down trees',
      name: 'Iron Axe',
      ingredients: {
        [ironIngot.id]: 12,
        [coal.id]: coalNeededForIngots(ironIngot.id, 12),
      },
      nextLevel: toolLevel.SILVER,
    },
    [toolLevel.SILVER]: {
      id: 'axe-silver',
      description: 'Increases wood yield when chopping down trees',
      name: 'Silver Axe',
      ingredients: {
        [silverIngot.id]: 12,
        [coal.id]: coalNeededForIngots(silverIngot.id, 12),
      },
      nextLevel: toolLevel.GOLD,
    },
    [toolLevel.GOLD]: {
      id: 'axe-gold',
      description: 'Increases wood yield when chopping down trees',
      name: 'Gold Axe',
      ingredients: {
        [goldIngot.id]: 12,
        [coal.id]: coalNeededForIngots(goldIngot.id, 12),
      },
      isMaxLevel: true,
    },
  },
  [toolType.PICKER_POLE]: {
    [toolLevel.DEFAULT]: {
      id: 'picker-pole-default',
      name: 'Basic Picker Pole',
      nextLevel: toolLevel.BRONZE,
    },
    [toolLevel.BRONZE]: {
      id: 'picker-pole-bronze',
      description: 'Picks 2 fruit per harvest',
      name: 'Bronze Picker Pole',
      ingredients: {
        [bronzeIngot.id]: 12,
        [coal.id]: coalNeededForIngots(bronzeIngot.id, 12),
      },
      nextLevel: toolLevel.IRON,
    },
    [toolLevel.IRON]: {
      id: 'picker-pole-iron',
      description: 'Picks 3 fruit per harvest',
      name: 'Iron Picker Pole',
      ingredients: {
        [ironIngot.id]: 12,
        [coal.id]: coalNeededForIngots(ironIngot.id, 12),
      },
      nextLevel: toolLevel.SILVER,
    },
    [toolLevel.SILVER]: {
      id: 'picker-pole-silver',
      description: 'Picks 4 fruit per harvest',
      name: 'Silver Picker Pole',
      ingredients: {
        [silverIngot.id]: 12,
        [coal.id]: coalNeededForIngots(silverIngot.id, 12),
      },
      nextLevel: toolLevel.GOLD,
    },
    [toolLevel.GOLD]: {
      id: 'picker-pole-gold',
      description: 'Picks 5 fruit per harvest',
      name: 'Gold Picker Pole',
      ingredients: {
        [goldIngot.id]: 12,
        [coal.id]: coalNeededForIngots(goldIngot.id, 12),
      },
      isMaxLevel: true,
    },
  },
}

// add some defaults to each upgrade object
for (let currentToolType in upgrades) {
  const toolUpgrades = upgrades[currentToolType]

  for (let i in toolUpgrades) {
    Object.assign(toolUpgrades[i], {
      toolType: currentToolType,
      value: 0,
      doesPriceFluctuate: false,
      type: itemType.TOOL_UPGRADE,
      level: i,
    })
  }
}

export default upgrades as farmhand.upgradesMetadata
