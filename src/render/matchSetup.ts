import { BUILDING_DEFS } from '../data/buildings';
import { DEFAULT_MAP, MAP_CHOICE, toMapName, type MapName } from '../data/maps';
import { DEFAULT_RACE, RACES, toRaceName, type RaceName } from '../data/races';
import { STRINGS } from '../data/strings';
import { UNIT_DEFS } from '../data/units';
import { parseSeed } from '../sim/rng';

/**
 * The seed of the match about to be played. Every match is on a new map:
 * the seed is drawn by lot, from 1 to MAP_CHOICE.largestDrawnSeed. A seed
 * that was asked for goes before the lot: first the one "the same map" on
 * the end-of-game screen asked for, then ?seed=N in the address. In test
 * mode nothing is drawn: the seed is `defaultSeed` unless one is asked for,
 * so that a test sees the same match every time.
 *
 * `random` gives a number from 0 up to but not including 1. The lot is
 * drawn here and not in the simulation, which gets all its chance from the
 * seed.
 */
export function chooseSeed(options: {
  /** The seed "the same map" asked for, if it did. */
  asked: number | undefined;
  /** What ?seed= says in the address, or null without it. */
  inAddress: string | null;
  testMode: boolean;
  defaultSeed: number;
  random: () => number;
}): number {
  if (options.asked !== undefined) return options.asked;
  const given = parseSeed(options.inAddress, -1);
  if (given >= 0) return given;
  if (options.testMode) return options.defaultSeed;
  return 1 + Math.floor(options.random() * MAP_CHOICE.largestDrawnSeed);
}

/**
 * The clan a side of the match about to be played has: the one named in the
 * address (?race= for the player's own, ?enemy= for the opponent's), or
 * else the one the player chose last in this tab, or else the usual one.
 * After a restart the player's choice goes before the address, as for the map.
 */
export function chooseRace(options: {
  /** Whether the page was loaded by "play again" or by a choice on the start screen. */
  restarted: boolean;
  /** What the address says, or null without it. */
  inAddress: string | null;
  /** The clan the player chose last in this tab, if any. */
  remembered: RaceName | undefined;
}): RaceName {
  const given = toRaceName(options.inAddress);
  const [first, second] = options.restarted
    ? [options.remembered, given]
    : [given, options.remembered];
  return first ?? second ?? DEFAULT_RACE;
}

/**
 * The kind of map of the match about to be played: ?map= with the name of
 * one, or else the one the player chose last in this tab, or else the usual
 * one. After a restart the player's choice goes before the address: a
 * choice made on the start screen restarts the page to take effect.
 */
export function chooseMap(options: {
  /** Whether the page was loaded by "play again" or by a choice on the start screen. */
  restarted: boolean;
  /** What ?map= says in the address, or null without it. */
  inAddress: string | null;
  /** The map the player chose last in this tab, if any. */
  remembered: MapName | undefined;
}): MapName {
  const given = toMapName(options.inAddress);
  const [first, second] = options.restarted
    ? [options.remembered, given]
    : [given, options.remembered];
  return first ?? second ?? DEFAULT_MAP;
}

/**
 * What the start screen says the match is about, for a player of one clan
 * against another: the names of the player's own barracks and soldier, and
 * of the enemy's main building.
 */
export function goalText(own: RaceName, enemy: RaceName): string {
  const soldier = RACES[own].units.find(
    (unit) => UNIT_DEFS[unit].aggroRadius > 0 && UNIT_DEFS[unit].ranged === undefined,
  );
  const barracks = RACES[own].buildings.find(
    (building) => soldier !== undefined && BUILDING_DEFS[building].trains.includes(soldier),
  );
  return STRINGS.start.goal(
    barracks ? STRINGS.buildings[barracks] : '',
    soldier ? (STRINGS.unitsPlural[soldier] ?? STRINGS.units[soldier]) : '',
    STRINGS.buildings[RACES[enemy].start.building],
  );
}
