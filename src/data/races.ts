import { START_CONFIG, type StartDef } from './setup';
import type { BuildingType, UnitType } from './types';

/**
 * The races. A race is what a side plays: which units and buildings it can
 * have, and what it starts with. Each side of a match has one. Everything a
 * unit or a building is and costs stays in the tables of units.ts and
 * buildings.ts; a race only says which of them are its own. See GDD
 * section 5.
 */
export const RACE_NAMES = ['bear', 'tiger'] as const;

export type RaceName = (typeof RACE_NAMES)[number];

/** The race a side has when nothing else is said. */
export const DEFAULT_RACE: RaceName = 'bear';

export interface RaceDef {
  /** The unit types of the race. */
  units: readonly UnitType[];
  /**
   * The building types of the race: the one it starts with, and those its
   * units can build.
   */
  buildings: readonly BuildingType[];
  /**
   * What a side of the race has when the game starts. Its building is the
   * race's main building: the side that loses it has lost.
   */
  start: StartDef;
}

export const RACES: Record<RaceName, RaceDef> = {
  /** The bears of Granheden: Järnramarna. */
  bear: {
    units: ['samlare', 'ramkrigare', 'ramkastare'],
    buildings: [
      'storide',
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
    start: START_CONFIG,
  },
  /** The tigers of Bärnstensdjungeln: Glödklorna. */
  tiger: {
    units: ['strovare', 'glodklo', 'gnistkastare'],
    buildings: [
      'glodhov',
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
    start: {
      building: 'glodhov',
      units: [{ type: 'strovare', count: 3 }],
      resources: { ...START_CONFIG.resources },
    },
  },
};

/** The unit types the sides of a match can have between them, given the race of each side. */
export function unitTypesOf(races: readonly RaceName[]): UnitType[] {
  return [...new Set(races.flatMap((race) => RACES[race].units))];
}

/** The building types the sides of a match can have between them, given the race of each side. */
export function buildingTypesOf(races: readonly RaceName[]): BuildingType[] {
  return [...new Set(races.flatMap((race) => RACES[race].buildings))];
}

/** The race that has a building type, or undefined for a type no race has. */
export function raceWithBuilding(type: BuildingType): RaceName | undefined {
  return RACE_NAMES.find((race) => RACES[race].buildings.includes(type));
}

/** The race with a name, or undefined if there is none with it. */
export function toRaceName(name: string | null | undefined): RaceName | undefined {
  return RACE_NAMES.find((race) => race === name);
}
