import { describe, expect, it } from 'vitest';
import { MAP_NAMES, MAPS, type MapName } from '../../data/maps';
import { checksum } from '../checksum';
import { createGame } from '../game';
import { findPath } from '../pathfinding/astar';
import { buildPathGrid } from '../pathfinding/passability';
import type { GameState } from '../state';

/**
 * What each kind of map is like, over forty seeds: the numbers behind the
 * few words the start screen says about it. See GDD section 9.
 */
const SEEDS = Array.from({ length: 40 }, (_, i) => i + 1);

const games = new Map<string, GameState>();
function gameOf(map: MapName, seed: number): GameState {
  const key = `${map}:${seed}`;
  let state = games.get(key);
  if (!state) {
    state = createGame(seed, undefined, MAPS[map], { ai: [], fog: false });
    games.set(key, state);
  }
  return state;
}

const tiles = (map: MapName, seed: number, terrain: string) =>
  gameOf(map, seed).map.terrain.filter((tile) => tile === terrain).length;

/** The middle one of what the forty maps of a kind have of a terrain. */
function median(map: MapName, terrain: string): number {
  const counts = SEEDS.map((seed) => tiles(map, seed, terrain)).sort((a, b) => a - b);
  return counts[Math.floor(counts.length / 2)]!;
}

describe('the four kinds of map', () => {
  it('Granheden is the map every seed gave before there were more to choose from', () => {
    for (const seed of [1, 2, 3, 7, 40]) {
      const before = createGame(seed, undefined, undefined, { ai: [], fog: false });
      expect(checksum(gameOf('granheden', seed)), `seed ${seed}`).toBe(checksum(before));
    }
  });

  it.each(MAP_NAMES)('%s: the generator finds a map with every seed', (map) => {
    // A map it gives up on has only what the start promises: the trees by
    // the two bases. Every one here has more than twice that.
    for (const seed of SEEDS) {
      expect(tiles(map, seed, 'tree'), `seed ${seed}`).toBeGreaterThan(4 * MAPS[map].startTrees);
    }
  });

  it.each(MAP_NAMES)('%s: there is a way on foot from one base to the other', (map) => {
    for (const seed of SEEDS) {
      const state = gameOf(map, seed);
      const [a, b] = state.map.startPositions;
      // From the tile in front of one main building to the one in front of the other.
      const goal = { x: b!.x, y: b!.y - 3 };
      const path = findPath(buildPathGrid(state), { x: a!.x, y: a!.y + 3 }, goal);
      // The path ends on the very tile asked for, not on the nearest it could reach.
      expect(path[path.length - 1], `seed ${seed}`).toEqual(goal);
      // Never more than three times the straight way, however thick the forest.
      expect(path.length, `seed ${seed}`).toBeLessThan(3 * 53);
    }
  });

  it('gives the same map for the same seed, and another for another kind', () => {
    for (const map of MAP_NAMES) {
      const again = createGame(5, undefined, MAPS[map], { ai: [], fog: false });
      expect(checksum(again), map).toBe(checksum(gameOf(map, 5)));
    }
    const sums = MAP_NAMES.map((map) => checksum(gameOf(map, 5)));
    expect(new Set(sums).size).toBe(MAP_NAMES.length);
  });

  it('Vindstäppen has less than half the trees of Granheden, on every map', () => {
    for (const seed of SEEDS) {
      expect(tiles('vindstappen', seed, 'tree'), `seed ${seed}`).toBeLessThan(320);
      // Enough that a long match does not run out: more than 200.
      expect(tiles('vindstappen', seed, 'tree'), `seed ${seed}`).toBeGreaterThan(200);
    }
    expect(median('vindstappen', 'tree')).toBeLessThan(median('granheden', 'tree') / 2);
    // And it is the most open: the most grass to walk and build on.
    for (const other of MAP_NAMES) {
      expect(median('vindstappen', 'grass')).toBeGreaterThanOrEqual(median(other, 'grass'));
    }
  });

  it('Bärnstensdjungeln has about twice the trees of Granheden, on every map', () => {
    for (const seed of SEEDS) {
      expect(tiles('barnstensdjungeln', seed, 'tree'), `seed ${seed}`).toBeGreaterThan(900);
    }
    expect(median('barnstensdjungeln', 'tree')).toBeGreaterThan(1.8 * median('granheden', 'tree'));
  });

  it('Dimsjöarna has several times the water of the others, on every map', () => {
    for (const seed of SEEDS) {
      expect(tiles('dimsjoarna', seed, 'water'), `seed ${seed}`).toBeGreaterThan(500);
    }
    for (const other of MAP_NAMES) {
      if (other === 'dimsjoarna') continue;
      expect(median('dimsjoarna', 'water')).toBeGreaterThan(5 * median(other, 'water'));
    }
  });
});
