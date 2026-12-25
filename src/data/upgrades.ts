import type { Cost } from './resources';
import type { BuildingType, UnitType } from './types';

/**
 * Upgrades: improvements a side buys once at a Smedja, which then hold for
 * all its units of the kinds named, or all its buildings of the kinds
 * named: those it has and those it trains or builds later. See GDD
 * section 8.
 */
export type UnitUpgradeType = 'weapons' | 'armor' | 'gathering';
export type BuildingUpgradeType = 'stoneWalls' | 'stoneTowers';
export type UpgradeType = UnitUpgradeType | BuildingUpgradeType;

export const UPGRADE_TYPES: readonly UpgradeType[] = [
  'weapons',
  'armor',
  'gathering',
  'stoneWalls',
  'stoneTowers',
];

/** What an upgrade changes. */
export type UpgradeStat =
  /** Life taken from the target per strike: the bonus is added. */
  | 'damage'
  /** Taken off the damage of every strike against the unit: the bonus is added. */
  | 'armor'
  /** How fast the unit gathers and works: the bonus is a share added to its pace, 0.2 for a fifth faster. */
  | 'gatherSpeed';

/** What every level of every upgrade has: what it costs to buy. */
export interface UpgradeStep {
  /** Price of this level. */
  cost: Cost;
  /** Time it takes to work out, in seconds. */
  time: number;
}

/** A level of an upgrade for units. */
export interface UpgradeLevel extends UpgradeStep {
  /** What this level adds, on top of the levels before it. */
  bonus: number;
}

/** An upgrade for units: it changes one thing about the unit types named. */
export interface UnitUpgradeDef {
  stat: UpgradeStat;
  /** The unit types it holds for. */
  units: readonly UnitType[];
  /** The levels, in the order they are bought. */
  levels: readonly UpgradeLevel[];
}

/** What a level of an upgrade for buildings does to a building. */
export interface FortifyBonus {
  /** The building's full life is this many times what it was: 2 for twice as much. */
  hpFactor: number;
  /** Added to what is taken off every strike and shot against the building. */
  armor: number;
  /** Added to the life each of the building's shots takes, for one that shoots. */
  damage: number;
  /** Added to how far the building shoots, in tiles, for one that shoots. */
  range: number;
}

/** A level of an upgrade for buildings: what it does to each building it holds for. */
export interface FortifyLevel extends UpgradeStep, FortifyBonus {
  /**
   * What the level does to a building type in place of the above, for the
   * types it gives something else: only what differs is named.
   */
  for?: Partial<Record<BuildingType, Partial<FortifyBonus>>>;
}

/** What a level of an upgrade for buildings does to a building type. */
export function fortifyBonus(level: FortifyLevel, type: BuildingType): FortifyBonus {
  const { hpFactor, armor, damage, range } = level;
  return { hpFactor, armor, damage, range, ...level.for?.[type] };
}

/**
 * An upgrade for buildings: it makes the building types named sturdier,
 * those that stand, those being built and those built later.
 */
export interface BuildingUpgradeDef {
  /** The building types it holds for. */
  buildings: readonly BuildingType[];
  /**
   * What those buildings are drawn as once the side has the upgrade: the
   * name of a set of pictures that a building may have besides its own.
   */
  look: string;
  /** The levels, in the order they are bought. */
  levels: readonly FortifyLevel[];
}

export type UpgradeDef = UnitUpgradeDef | BuildingUpgradeDef;

/** True for an upgrade that changes buildings, false for one that changes units. */
export function isBuildingUpgrade(def: UpgradeDef): def is BuildingUpgradeDef {
  return 'buildings' in def;
}

export const UPGRADE_DEFS: Record<UnitUpgradeType, UnitUpgradeDef> &
  Record<BuildingUpgradeType, BuildingUpgradeDef> = {
  /** Sharper blades and points: soldiers strike and throw harder. */
  weapons: {
    stat: 'damage',
    units: ['ramkrigare', 'ramkastare', 'glodklo', 'gnistkastare', 'stavbroder', 'slungare'],
    levels: [
      { cost: { food: 100, wood: 50 }, time: 40, bonus: 2 },
      { cost: { food: 175, wood: 100 }, time: 60, bonus: 2 },
    ],
  },
  /** Better armour: every unit takes less from each strike. */
  armor: {
    stat: 'armor',
    units: [
      'samlare',
      'ramkrigare',
      'ramkastare',
      'strovare',
      'glodklo',
      'gnistkastare',
      'plockare',
      'stavbroder',
      'slungare',
    ],
    levels: [
      { cost: { food: 75, wood: 75 }, time: 40, bonus: 1 },
      { cost: { food: 150, wood: 150 }, time: 60, bonus: 1 },
    ],
  },
  /** Better tools: workers gather, till and fish faster. */
  gathering: {
    stat: 'gatherSpeed',
    units: ['samlare', 'strovare', 'plockare'],
    levels: [
      { cost: { food: 100, wood: 50 }, time: 40, bonus: 0.2 },
      { cost: { food: 175, wood: 100 }, time: 60, bonus: 0.2 },
    ],
  },
  /**
   * Walls of stone: the side's palisades and gates are rebuilt in stone,
   * with twice the life, and strikes glance off them.
   */
  stoneWalls: {
    buildings: ['palissad', 'port', 'bambuvall', 'bambuport', 'flatverk', 'flatport'],
    look: 'stone',
    levels: [
      { cost: { food: 150, wood: 200 }, time: 60, hpFactor: 2, armor: 2, damage: 0, range: 0 },
    ],
  },
  /**
   * Towers of stone: the side's watchtowers are rebuilt in stone:
   * sturdier, and they shoot harder and further.
   */
  stoneTowers: {
    buildings: ['vakttorn', 'bambutorn', 'liantorn'],
    look: 'stone',
    levels: [
      {
        cost: { food: 100, wood: 150 },
        time: 50,
        hpFactor: 1.6,
        armor: 0,
        damage: 3,
        range: 1,
        // The bears are best at defence: their tower of stone takes 14 a shot.
        for: { vakttorn: { damage: 4 } },
      },
    ],
  },
};

/** True for the name of an upgrade that changes buildings. */
export function isBuildingUpgradeType(type: UpgradeType): type is BuildingUpgradeType {
  return isBuildingUpgrade(UPGRADE_DEFS[type]);
}
