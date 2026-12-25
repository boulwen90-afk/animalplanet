import { BUILDING_DEFS, CONSTRUCTION_CONFIG } from '../../data/buildings';
import type { AmbushDef } from '../../data/races';
import { SIM_CONFIG } from '../../data/sim';
import { UNIT_DEFS } from '../../data/units';
import { buildingCentre, buildingTiles, hasSurrendered, isUnit, unitTile } from '../entities';
import { inBounds, tileIndex } from '../map/grid';
import type { MapSize } from '../map/iso';
import { raceOf } from '../races';
import {
  EXPLORED,
  UNEXPLORED,
  VISIBLE,
  type Entity,
  type GameState,
  type PlayerId,
  type Unit,
} from '../state';

/**
 * Recomputes what each side sees. Tiles within sight of one of the side's
 * units or buildings are VISIBLE; tiles that were visible before stay
 * EXPLORED. Sight is a circle measured in tiles, and terrain does not block
 * it. A unit that has surrendered no longer sees for its side.
 *
 * Each side's sight is first drawn into a list of marks, a row of tiles at
 * a time, and then written into what the side knows in one pass. Hundreds
 * of units mostly see the same tiles; trying every tile around every unit
 * was most of a simulation step with 400 of them.
 */
export function updateVisibility(state: GameState): void {
  const { map } = state;
  const size = map.width * map.height;
  const seen = state.players.map(() => new Uint8Array(size));

  for (const entity of state.entities) {
    const marks = seen[entity.owner];
    if (!marks) continue;
    if (isUnit(entity)) {
      if (hasSurrendered(entity)) continue;
      const here = unitTile(entity);
      reveal(map, marks, here.x + 0.5, here.y + 0.5, UNIT_DEFS[entity.type].sight);
    } else {
      const centre = buildingCentre(entity);
      const sight = entity.complete ? BUILDING_DEFS[entity.type].sight : CONSTRUCTION_CONFIG.sight;
      reveal(map, marks, centre.x, centre.y, sight);
    }
  }

  state.players.forEach((player, index) => {
    const tiles = player.visibility;
    const marks = seen[index] as Uint8Array;
    for (let i = 0; i < size; i++) {
      if (marks[i] === 1) tiles[i] = VISIBLE;
      else if (tiles[i] === VISIBLE) tiles[i] = EXPLORED;
    }
  });
  hideUnits(state);
}

/** How far an entity sees, in tiles; nothing for a unit that has surrendered. */
function sightOf(entity: Entity): number {
  if (isUnit(entity)) return hasSurrendered(entity) ? 0 : UNIT_DEFS[entity.type].sight;
  return entity.complete ? BUILDING_DEFS[entity.type].sight : CONSTRUCTION_CONFIG.sight;
}

/**
 * True if a unit stands beside the terrain its race hides by: a tile of it
 * is among the eight around the unit's own.
 */
export function isInCover(state: GameState, unit: Unit, ambush: AmbushDef): boolean {
  const { map } = state;
  const here = unitTile(unit);
  for (let dy = -1; dy <= 1; dy++) {
    for (let dx = -1; dx <= 1; dx++) {
      if (dx === 0 && dy === 0) continue;
      const x = here.x + dx;
      const y = here.y + dy;
      if (inBounds(x, y, map) && map.terrain[tileIndex(x, y, map)] === ambush.cover) return true;
    }
  }
  return false;
}

/**
 * Works out which units lie in ambush and whom they are hidden from (see
 * RaceDef.ambush). A unit of such a race is hidden while it stands beside
 * its cover, has not surrendered and has not struck or thrown of late. It
 * is then hidden from every other side that has none of its own units or
 * buildings within `seenWithin` tiles of it, measured as sight is: from the
 * middle of the looker's tile, or of the building, to the middle of the
 * unit's tile, and never further than the looker sees.
 *
 * This holds for a side played by the computer too, and with the fog of
 * war off: an ambush is not a matter of knowing the ground.
 */
export function hideUnits(state: GameState): void {
  const { map } = state;
  // Around what each side has, to as far as it would see a hidden unit; made when asked for.
  const near = new Map<string, Uint8Array>();
  const nearOf = (player: PlayerId, within: number): Uint8Array => {
    const key = `${player}:${within}`;
    let marks = near.get(key);
    if (!marks) {
      marks = new Uint8Array(map.width * map.height);
      for (const entity of state.entities) {
        if (entity.owner !== player) continue;
        const radius = Math.min(sightOf(entity), within);
        if (radius <= 0) continue;
        if (isUnit(entity)) {
          const here = unitTile(entity);
          reveal(map, marks, here.x + 0.5, here.y + 0.5, radius);
        } else {
          const centre = buildingCentre(entity);
          reveal(map, marks, centre.x, centre.y, radius);
        }
      }
      near.set(key, marks);
    }
    return marks;
  };

  for (const unit of state.entities) {
    if (!isUnit(unit)) continue;
    if (unit.exposedTicks > 0) unit.exposedTicks--;
    const ambush = raceOf(state, unit.owner).ambush;
    if (
      !ambush ||
      unit.exposedTicks > 0 ||
      hasSurrendered(unit) ||
      !isInCover(state, unit, ambush)
    ) {
      unit.hiddenFrom = 0;
      continue;
    }
    const here = unitTile(unit);
    const index = tileIndex(here.x, here.y, map);
    let hidden = 0;
    for (let player = 0; player < state.players.length; player++) {
      if (player === unit.owner) continue;
      if (nearOf(player as PlayerId, ambush.seenWithin)[index] !== 1) hidden |= 1 << player;
    }
    unit.hiddenFrom = hidden;
  }
}

/**
 * Brings a unit that has struck or thrown into plain sight for a while, if
 * its race lies in ambush: it cannot fight from hiding.
 */
export function exposeUnit(state: GameState, unit: Unit): void {
  const ambush = raceOf(state, unit.owner).ambush;
  if (!ambush) return;
  unit.exposedTicks = Math.round(ambush.exposedSeconds * SIM_CONFIG.ticksPerSecond);
  unit.hiddenFrom = 0;
}

/** True if a unit lies in ambush and a side cannot see it for that. */
export function isHiddenFrom(unit: Unit, player: PlayerId): boolean {
  return (unit.hiddenFrom & (1 << player)) !== 0;
}

/**
 * Marks every tile whose centre lies within `radius` of a point. Row by row:
 * the tiles of a row that are within the circle lie side by side, so only
 * the two ends of the stretch have to be found.
 */
function reveal(map: MapSize, marks: Uint8Array, x: number, y: number, radius: number): void {
  const within = radius * radius;
  const top = Math.max(0, Math.floor(y - radius));
  const bottom = Math.min(map.height - 1, Math.ceil(y + radius));
  for (let ty = top; ty <= bottom; ty++) {
    const dy = ty + 0.5 - y;
    const room = within - dy * dy;
    if (room < 0) continue;
    // About where the stretch ends, and then exactly: the tile at an end is
    // inside, and the one beyond it is not.
    const half = Math.sqrt(room);
    const inside = (tx: number) => {
      const dx = tx + 0.5 - x;
      return dx * dx <= room;
    };
    let first = Math.ceil(x - 0.5 - half);
    while (inside(first - 1)) first--;
    while (first <= x && !inside(first)) first++;
    let last = Math.floor(x - 0.5 + half);
    while (inside(last + 1)) last++;
    while (last >= first && !inside(last)) last--;
    first = Math.max(first, 0);
    last = Math.min(last, map.width - 1);
    if (first <= last) marks.fill(1, ty * map.width + first, ty * map.width + last + 1);
  }
}

/**
 * What a side knows about a tile. With the fog of war off, and for a side
 * played by the computer, everything is visible.
 */
export function visibilityAt(state: GameState, player: PlayerId, x: number, y: number): number {
  // The computer opponent knows the whole map (GDD section 10).
  if (!state.fogEnabled || state.players[player]?.ai) return VISIBLE;
  if (!inBounds(x, y, state.map)) return UNEXPLORED;
  return state.players[player]?.visibility[tileIndex(x, y, state.map)] ?? UNEXPLORED;
}

export function isTileVisible(state: GameState, player: PlayerId, x: number, y: number): boolean {
  return visibilityAt(state, player, x, y) === VISIBLE;
}

/** True if the side has seen the tile at some point. */
export function isTileExplored(state: GameState, player: PlayerId, x: number, y: number): boolean {
  return visibilityAt(state, player, x, y) !== UNEXPLORED;
}

/**
 * True if a side can see an entity right now: its own always, others when
 * they stand on a visible tile (for a building, when any of its tiles is
 * visible). A unit that lies in ambush is seen by nobody it is hidden from,
 * not even by a side that sees the whole map.
 */
export function isEntityVisibleTo(state: GameState, player: PlayerId, entity: Entity): boolean {
  if (entity.owner === player) return true;
  if (isUnit(entity) && isHiddenFrom(entity, player)) return false;
  if (!state.fogEnabled || state.players[player]?.ai) return true;
  if (isUnit(entity)) {
    const tile = unitTile(entity);
    return isTileVisible(state, player, tile.x, tile.y);
  }
  return buildingTiles(entity).some((tile) => isTileVisible(state, player, tile.x, tile.y));
}

/** Every entity a side can see right now. */
export function visibleEntities(state: GameState, player: PlayerId): Entity[] {
  return state.entities.filter((entity) => isEntityVisibleTo(state, player, entity));
}
