import { DEFAULT_RACE, RACES, type RaceDef } from '../data/races';
import type { Building, GameState, PlayerId } from './state';

/** The race a side plays: its units, its buildings and its start. */
export function raceOf(state: GameState, player: PlayerId): RaceDef {
  return RACES[state.players[player]?.race ?? DEFAULT_RACE];
}

/**
 * True for a building that is its side's main building: the one its race
 * starts with. The side that loses it has lost.
 */
export function isMainBuilding(state: GameState, building: Building): boolean {
  return building.type === raceOf(state, building.owner).start.building;
}
