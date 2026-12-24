import { DIFFICULTIES, type Difficulty } from '../data/ai';
import { toMapName, type MapName } from '../data/maps';
import { toRaceName, type RaceName } from '../data/races';
import { parseSeed } from '../sim/rng';

/**
 * Starting a new game reloads the page. A note in the session storage tells
 * the reloaded page that the player asked for it, so it can skip the start
 * screen and go straight into the match.
 */

const RESTART_KEY = 'animalplanet.restart';
const LEVEL_KEY = 'animalplanet.level';
const MAP_KEY = 'animalplanet.map';
const SEED_KEY = 'animalplanet.seed';
const RACE_KEY = 'animalplanet.race';
const ENEMY_KEY = 'animalplanet.enemy';

/** The level with a name, or undefined if there is none with it. */
export function toDifficulty(name: string | null): Difficulty | undefined {
  return DIFFICULTIES.find((level) => level === name);
}

/**
 * Remembers the level the player chose, for as long as the tab is open, so
 * that "play again" and a reloaded page play on the same one.
 */
export function rememberLevel(level: Difficulty): void {
  try {
    window.sessionStorage.setItem(LEVEL_KEY, level);
  } catch {
    // Without session storage the next game starts on the usual level.
  }
}

/** The level the player chose last in this tab, if any. */
export function rememberedLevel(): Difficulty | undefined {
  try {
    return toDifficulty(window.sessionStorage.getItem(LEVEL_KEY));
  } catch {
    return undefined;
  }
}

/**
 * Remembers the map the player chose, for as long as the tab is open, so
 * that the next match and a reloaded page are on the same one.
 */
export function rememberMap(map: MapName): void {
  try {
    window.sessionStorage.setItem(MAP_KEY, map);
  } catch {
    // Without session storage the next game is on the usual map.
  }
}

/** The map the player chose last in this tab, if any. */
export function rememberedMap(): MapName | undefined {
  try {
    return toMapName(window.sessionStorage.getItem(MAP_KEY));
  } catch {
    return undefined;
  }
}

/**
 * Remembers the clans the player chose, their own and the opponent's, for
 * as long as the tab is open, so that the next match is between the same two.
 */
export function rememberRaces(own: RaceName, enemy: RaceName): void {
  try {
    window.sessionStorage.setItem(RACE_KEY, own);
    window.sessionStorage.setItem(ENEMY_KEY, enemy);
  } catch {
    // Without session storage the next game is between the usual clans.
  }
}

/** The clans the player chose last in this tab, if any. */
export function rememberedRaces(): { own: RaceName | undefined; enemy: RaceName | undefined } {
  try {
    return {
      own: toRaceName(window.sessionStorage.getItem(RACE_KEY)),
      enemy: toRaceName(window.sessionStorage.getItem(ENEMY_KEY)),
    };
  } catch {
    return { own: undefined, enemy: undefined };
  }
}

/**
 * Reloads the page into a new game without the start screen. With a seed,
 * the new game is on the map that seed gives; without, on whatever the
 * reloaded page chooses.
 */
export function restartGame(seed?: number): void {
  try {
    window.sessionStorage.setItem(RESTART_KEY, '1');
    if (seed === undefined) window.sessionStorage.removeItem(SEED_KEY);
    else window.sessionStorage.setItem(SEED_KEY, String(seed));
  } catch {
    // Without session storage the start screen simply shows again.
  }
  window.location.reload();
}

/** The seed that `restartGame` asked the reloaded page to use, once, if it asked for one. */
export function takeSeedRequest(): number | undefined {
  try {
    const text = window.sessionStorage.getItem(SEED_KEY);
    window.sessionStorage.removeItem(SEED_KEY);
    const seed = parseSeed(text, -1);
    return seed < 0 ? undefined : seed;
  } catch {
    return undefined;
  }
}

/** True, once, if this page load is a restart asked for by `restartGame`. */
export function takeRestartRequest(): boolean {
  try {
    const requested = window.sessionStorage.getItem(RESTART_KEY) === '1';
    window.sessionStorage.removeItem(RESTART_KEY);
    return requested;
  } catch {
    return false;
  }
}
