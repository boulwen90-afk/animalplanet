import type { Cost } from './resources';
import type {
  ApeUnitType,
  BearUnitType,
  BuildingType,
  ProjectileKind,
  TigerUnitType,
  UnitType,
} from './types';

export type { UnitType } from './types';

/** How a unit fights from a distance. */
export interface RangedDef {
  /** Life each throw takes from its target, before the target's armour. */
  damage: number;
  /**
   * How far it throws, in tiles: to an enemy unit, or to the nearest edge of
   * an enemy building.
   */
  range: number;
  /** Seconds between two throws. */
  cooldown: number;
  /** How fast what it throws flies, in tiles per second. */
  projectileSpeed: number;
  /** What it throws. */
  projectile: ProjectileKind;
}

export interface UnitDef {
  /** Price of training one. */
  cost: Cost;
  /** How much of its side's population room one takes up. */
  population: number;
  /** Time to train one, in seconds. */
  trainTime: number;
  /** Hit points. */
  hp: number;
  /** Movement speed in tiles per second. */
  speed: number;
  /** How far the unit sees, in tiles. */
  sight: number;
  /** Most resource units carried at once. 0 for units that cannot gather. */
  carryCapacity: number;
  /** Resource units gathered per second. */
  gatherRate: number;
  /** Building types this unit can construct. */
  builds: readonly BuildingType[];
  /** True for a unit that can repair its side's damaged buildings. */
  repairs: boolean;
  /**
   * Life taken from the target per strike at close quarters, before the
   * target's armour.
   */
  damage: number;
  /**
   * How the unit fights from a distance, if it does. Such a unit throws at
   * whatever it attacks, except at an enemy unit on a tile next to its own:
   * that one it strikes, for `damage`.
   */
  ranged?: RangedDef;
  /** Taken off the damage of every strike against this unit. */
  armor: number;
  /** Time between strikes, in seconds. */
  attackCooldown: number;
  /**
   * How far away, in tiles, the unit notices enemy units and attacks them on
   * its own while standing idle. 0 for units that only fight on order.
   */
  aggroRadius: number;
  /**
   * How much room the unit takes on the ground, in tiles: two units keep
   * their centres at least the sum of their radii apart. It must stay below
   * 0.5, so that units on neighbouring tiles never push each other.
   */
  radius: number;
}

/** The bears' units. See GDD section 7. */
const BEAR_UNITS: Record<BearUnitType, UnitDef> = {
  /** Worker: gathers resources and constructs buildings. */
  samlare: {
    cost: { food: 50 },
    population: 1,
    trainTime: 12,
    hp: 40,
    speed: 2.5,
    sight: 6,
    carryCapacity: 10,
    gatherRate: 1,
    builds: [
      'visthus',
      'krigshall',
      'ide',
      'odling',
      'fiskehytta',
      'vakttorn',
      'smedja',
      'kastbana',
      'palissad',
      'port',
      'ortstuga',
      'bytesbod',
    ],
    repairs: true,
    damage: 3,
    armor: 0,
    attackCooldown: 1.5,
    aggroRadius: 0,
    radius: 0.36,
  },
  /** Soldier: fights hand to hand. */
  ramkrigare: {
    cost: { food: 60, wood: 25 },
    population: 1,
    trainTime: 18,
    hp: 100,
    speed: 2.2,
    sight: 7,
    carryCapacity: 0,
    gatherRate: 0,
    builds: [],
    repairs: false,
    damage: 10,
    armor: 1,
    attackCooldown: 1.2,
    aggroRadius: 6,
    radius: 0.45,
  },
  /**
   * Javelin thrower: fights from a distance. It outranges a watchtower, and
   * loses to a soldier that gets up to it: it has little life, no armour and
   * only a weak thrust at close quarters.
   */
  ramkastare: {
    // No more wood than a soldier: at 40 wood a side that trained throwers
    // lost 15 matches of 16 to one that did not.
    cost: { food: 45, wood: 25 },
    population: 1,
    trainTime: 20,
    hp: 60,
    speed: 2.0,
    sight: 8,
    carryCapacity: 0,
    gatherRate: 0,
    builds: [],
    repairs: false,
    damage: 3,
    ranged: { damage: 8, range: 7, cooldown: 1.4, projectileSpeed: 10, projectile: 'javelin' },
    armor: 0,
    attackCooldown: 1.8,
    aggroRadius: 7,
    radius: 0.4,
  },
};

/**
 * The tigers' units: each is the bears' unit of the same kind with what
 * differs written out. Tigers are fast and strike hard, and have little
 * life and no armour. They cost what the bears' do. See GDD section 5.
 */
const TIGER_UNITS: Record<TigerUnitType, UnitDef> = {
  /** Worker. */
  strovare: {
    ...BEAR_UNITS.samlare,
    hp: 30,
    speed: 3.0,
    builds: [
      'djungelgomma',
      'klohall',
      'lya',
      'fruktlund',
      'fiskebrygga',
      'bambutorn',
      'glodhard',
      'kastgard',
      'bambuvall',
      'bambuport',
      'balsamhydda',
      'bytestalt',
    ],
  },
  /** Soldier: no armour, a harder strike and a quicker one. */
  glodklo: {
    ...BEAR_UNITS.ramkrigare,
    hp: 70,
    speed: 2.9,
    damage: 13,
    armor: 0,
    attackCooldown: 1.0,
  },
  /**
   * Thrower: a harder throw from one tile nearer. Its life was 45 to begin
   * with and is 50 since the balance of phase R1b: it stands seven throws
   * of the bears' thrower rather than six.
   */
  gnistkastare: {
    ...BEAR_UNITS.ramkastare,
    hp: 50,
    speed: 2.6,
    ranged: { ...BEAR_UNITS.ramkastare.ranged!, damage: 9, range: 6 },
  },
};

/**
 * The apes' units: each is the bears' unit of the same kind with what
 * differs written out. The apes are the race that is best at supplies and
 * worst hand to hand: their worker gathers faster and carries more, their
 * units cost a fifth less and have less life, and their thrower slings
 * stones faster than anyone throws. See GDD section 5.
 */
const APE_UNITS: Record<ApeUnitType, UnitDef> = {
  /** Worker: gathers a quarter faster than the others' and carries a fifth more. */
  plockare: {
    ...BEAR_UNITS.samlare,
    cost: { food: 40 },
    hp: 30,
    carryCapacity: 12,
    gatherRate: 1.25,
    builds: [
      'korgloft',
      'stavgard',
      'tradkoja',
      'notlund',
      'nathydda',
      'liantorn',
      'silversmedja',
      'slungplan',
      'flatverk',
      'flatport',
      'salvkoja',
      'byteskoja',
    ],
  },
  /** Soldier: a staff and no armour. It strikes less hard than the others' and stands less. */
  stavbroder: {
    ...BEAR_UNITS.ramkrigare,
    cost: { food: 48, wood: 20 },
    hp: 75,
    speed: 2.4,
    damage: 8,
    armor: 0,
  },
  /** Slinger: a lighter stone than a javelin, thrown as far and more often. */
  slungare: {
    ...BEAR_UNITS.ramkastare,
    cost: { food: 36, wood: 20 },
    hp: 45,
    speed: 2.2,
    ranged: {
      ...BEAR_UNITS.ramkastare.ranged!,
      damage: 7,
      cooldown: 1.1,
      projectile: 'stone',
    },
  },
};

/** Unit types. */
export const UNIT_DEFS: Record<UnitType, UnitDef> = {
  ...BEAR_UNITS,
  ...TIGER_UNITS,
  ...APE_UNITS,
};

export const COMBAT_CONFIG = {
  /** A unit chasing a moving target looks for a new path this often, in seconds. */
  repathInterval: 0.5,
  /**
   * The most units that look for a path to their target in one simulation
   * step. With more who want to, those that have waited longest go first
   * and the rest wait for the next step. 40 a step is 400 in the half
   * second between two looks: every unit a match can have.
   */
  searchesPerStep: 40,
} as const;

/** How units keep apart. See the separation system. */
export const COLLISION_CONFIG = {
  /** The share of an overlap that is pushed away in one second; the rest follows in the next steps. */
  stiffnessPerSecond: 10,
  /** The fastest a unit can be pushed, in tiles per second. Less than walking speed, so nobody gets stuck. */
  maxPushSpeed: 1.2,
  /** A unit that stands still is never pushed closer than this to the edge of its tile, in tiles. */
  tileMargin: 0.08,
  /**
   * A group that is sent somewhere lines up on every other tile, like the
   * dark squares of a chessboard, so that its units stand clear of each other.
   */
  groupsOnEveryOtherTile: true,
} as const;
