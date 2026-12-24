import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { BUILDING_DEFS } from '../data/buildings';
import { RACES, type RaceDef, type RaceName } from '../data/races';
import { SIM_CONFIG } from '../data/sim';
import { checksum } from './checksum';
import { createBuilding, hasSurrendered, isBuilding, isUnit } from './entities';
import { createGame } from './game';
import { isMainBuilding, raceOf } from './races';
import type { Building, GameState, PlayerId } from './state';
import { stressUnits } from './stress';
import { collapse } from './systems/combat';
import { advance } from './tick';

// Some of these tests play a good part of a match without a browser.
vi.setConfig({ testTimeout: 120_000 });

const MINUTE = 60 * SIM_CONFIG.ticksPerSecond;

/**
 * Two made-up races, for as long as the bears are the only real one. They
 * are put together from the bears' units and buildings, so that what the
 * tests see is the race and nothing else.
 *
 * - Woodsmen have no way to fight from a distance and build no defences:
 *   fewer units and buildings than the bears, and a richer start.
 * - Keepers start with a storehouse for a main building, and two workers.
 */
const WOODSMEN = 'woodsmen' as RaceName;
const KEEPERS = 'keepers' as RaceName;
const races = RACES as Record<string, RaceDef>;

beforeEach(() => {
  races[WOODSMEN] = {
    units: ['samlare', 'ramkrigare'],
    buildings: ['storide', 'visthus', 'krigshall', 'ide', 'odling', 'fiskehytta'],
    start: {
      building: 'storide',
      units: [{ type: 'samlare', count: 5 }],
      resources: { food: 400, wood: 250 },
    },
  };
  races[KEEPERS] = {
    units: ['samlare'],
    buildings: ['visthus'],
    start: {
      building: 'visthus',
      units: [{ type: 'samlare', count: 2 }],
      resources: { food: 50, wood: 60 },
    },
  };
});

afterEach(() => {
  delete races[WOODSMEN];
  delete races[KEEPERS];
});

const buildingsOf = (state: GameState, owner: PlayerId) =>
  state.entities.filter((e): e is Building => isBuilding(e) && e.owner === owner);
const unitsOf = (state: GameState, owner: PlayerId, type: string) =>
  state.entities.filter(
    (e) => isUnit(e) && e.owner === owner && e.type === type && !hasSurrendered(e),
  );

describe('the race of a side', () => {
  it('is the bears for both sides when nothing else is said, and the game is the one it was', () => {
    const state = createGame(3);
    expect(state.players.map((side) => side.race)).toEqual(['bear', 'bear']);
    expect(raceOf(state, 0)).toBe(RACES.bear);
    expect(raceOf(state, 1)).toBe(RACES.bear);
    const named = createGame(3, undefined, undefined, { races: ['bear', 'bear'] });
    expect(checksum(named)).toBe(checksum(state));
    // A side not named is bears too.
    const one = createGame(3, undefined, undefined, { races: ['bear'] });
    expect(checksum(one)).toBe(checksum(state));
  });

  it('is part of the game: two games that differ only in a race are not the same game', () => {
    const bears = createGame(3, undefined, undefined, { ai: [] });
    const mixed = createGame(3, undefined, undefined, { ai: [], races: ['bear', WOODSMEN] });
    expect(mixed.players.map((side) => side.race)).toEqual(['bear', WOODSMEN]);
    expect(checksum(mixed)).not.toBe(checksum(bears));
    // The map is the same one: a race changes nothing of the land.
    expect(mixed.map.terrain).toEqual(bears.map.terrain);
  });

  it('gives each side the start of its own race', () => {
    const state = createGame(2, undefined, undefined, { ai: [], races: ['bear', WOODSMEN] });
    expect(unitsOf(state, 0, 'samlare')).toHaveLength(3);
    expect(state.players[0]!.resources).toEqual({ food: 200, wood: 100 });
    expect(unitsOf(state, 1, 'samlare')).toHaveLength(5);
    expect(state.players[1]!.resources).toEqual({ food: 400, wood: 250 });
    // The other way round, the sides have changed starts.
    const swapped = createGame(2, undefined, undefined, { ai: [], races: [WOODSMEN, 'bear'] });
    expect(unitsOf(swapped, 0, 'samlare')).toHaveLength(5);
    expect(swapped.players[0]!.resources).toEqual({ food: 400, wood: 250 });
    expect(unitsOf(swapped, 1, 'samlare')).toHaveLength(3);
  });

  it('gives each side the main building of its own race, on its start position', () => {
    const state = createGame(2, undefined, undefined, { ai: [], races: ['bear', KEEPERS] });
    const [bears] = buildingsOf(state, 0);
    const [keepers] = buildingsOf(state, 1);
    expect(buildingsOf(state, 0)).toHaveLength(1);
    expect(buildingsOf(state, 1)).toHaveLength(1);
    expect(bears!.type).toBe('storide');
    expect(keepers!.type).toBe('visthus');
    expect(keepers!.complete).toBe(true);
    // Centred on the start position, whatever its size.
    const start = state.map.startPositions[1]!;
    const offset = Math.floor(BUILDING_DEFS.visthus.size / 2);
    expect({ x: keepers!.x, y: keepers!.y }).toEqual({ x: start.x - offset, y: start.y - offset });
    expect(unitsOf(state, 1, 'samlare')).toHaveLength(2);
    expect(isMainBuilding(state, bears!)).toBe(true);
    expect(isMainBuilding(state, keepers!)).toBe(true);
  });
});

describe('the main building', () => {
  it('is the one a side loses the game with: its own race decides which', () => {
    const state = createGame(2, undefined, undefined, { ai: [], races: ['bear', KEEPERS] });
    const start = state.map.startPositions[0]!;
    // A storehouse of the bears is no main building, and neither is a
    // building of the keepers that happens to be the bears' main building.
    const storehouse = createBuilding(state, 'visthus', 0, start.x + 6, start.y - 6);
    const theirs = state.map.startPositions[1]!;
    const hall = createBuilding(state, 'storide', 1, theirs.x - 8, theirs.y + 6);
    expect(isMainBuilding(state, storehouse)).toBe(false);
    expect(isMainBuilding(state, hall)).toBe(false);
    collapse(state, storehouse);
    collapse(state, hall);
    expect(state.winner).toBeNull();

    // The keepers' storehouse is theirs: when it falls, the bears have won.
    const main = buildingsOf(state, 1).find((b) => b.type === 'visthus')!;
    collapse(state, main);
    expect(state.winner).toBe(0);
  });

  it('of the other side is what the computer player goes for, whatever it is', () => {
    // The keepers stand still on side 0; the computer plays the bears on side 1.
    const state = createGame(1, undefined, undefined, { races: [KEEPERS, 'bear'], fog: false });
    const main = buildingsOf(state, 0)[0]!;
    expect(main.type).toBe('visthus');
    while (state.winner === null && state.tick < 15 * MINUTE) advance(state, 20);
    expect(state.winner).toBe(1);
    expect(buildingsOf(state, 0).some((b) => b.id === main.id)).toBe(false);
    expect(state.players[1]!.ai!.waveTicks.length).toBeGreaterThan(0);
  });
});

describe('the computer player', () => {
  it('builds and trains what its own race has, and nothing else', () => {
    // Bears on side 0 and woodsmen on side 1, both played by the computer.
    // The woodsmen's workers are the bears' Samlare, who know how to build
    // every building of the bears: it is the race that holds them back.
    const state = createGame(1, undefined, undefined, {
      ai: [0, 1],
      races: ['bear', WOODSMEN],
      fog: false,
    });
    const seen: [Set<string>, Set<string>] = [new Set(), new Set()];
    while (state.winner === null && state.tick < 12 * MINUTE) {
      advance(state, 20);
      for (const entity of state.entities) {
        if (entity.owner === 0 || entity.owner === 1) seen[entity.owner].add(entity.type);
      }
    }
    // The bears have by now built a throwing range and trained throwers.
    expect([...seen[0]]).toEqual(expect.arrayContaining(['kastbana', 'ramkastare', 'krigshall']));
    // The woodsmen have a base and an army too, of their own things only.
    expect([...seen[1]]).toEqual(
      expect.arrayContaining(['storide', 'krigshall', 'ide', 'samlare', 'ramkrigare']),
    );
    const allowed = new Set<string>([...races[WOODSMEN]!.units, ...races[WOODSMEN]!.buildings]);
    expect([...seen[1]].filter((type) => !allowed.has(type))).toEqual([]);
    expect(state.players[1]!.ai!.waveTicks.length).toBeGreaterThan(0);
  });
});

describe('stressUnits', () => {
  it('gives each side units of its own race', () => {
    // Woodsmen have nobody who throws: all their soldiers fight hand to hand.
    expect(stressUnits(12, 'fight', ['bear', WOODSMEN])).toEqual([
      { owner: 0, type: 'ramkrigare', count: 4 },
      { owner: 0, type: 'ramkastare', count: 2 },
      { owner: 1, type: 'ramkrigare', count: 6 },
    ]);
    // Keepers have no soldiers at all, but they have workers.
    expect(stressUnits(12, 'fight', ['bear', KEEPERS]).filter((lot) => lot.owner === 1)).toEqual(
      [],
    );
    expect(stressUnits(12, 'gather', ['bear', KEEPERS])).toEqual([
      { owner: 0, type: 'samlare', count: 6 },
      { owner: 1, type: 'samlare', count: 6 },
    ]);
    // With no races named it is as it was: bears on both sides.
    expect(stressUnits(12, 'fight')).toEqual(stressUnits(12, 'fight', ['bear', 'bear']));
  });
});
