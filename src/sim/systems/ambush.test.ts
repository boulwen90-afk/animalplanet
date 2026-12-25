import { describe, expect, it } from 'vitest';
import { BUILDING_DEFS, CONSTRUCTION_CONFIG } from '../../data/buildings';
import { RACES } from '../../data/races';
import { SIM_CONFIG } from '../../data/sim';
import { UNIT_DEFS, type UnitType } from '../../data/units';
import { checksum } from '../checksum';
import { applyCommand } from '../commands';
import { createBuilding, createUnit } from '../entities';
import type { GameState, PlayerId, Unit } from '../state';
import { stateFromRows } from '../testUtils';
import { advance } from '../tick';
import { isAttackable } from './combat';
import { shootingTarget } from './shooting';
import {
  exposeUnit,
  hideUnits,
  isEntityVisibleTo,
  isHiddenFrom,
  isInCover,
  isTileVisible,
  updateVisibility,
  visibleEntities,
} from './visibility';

const SECOND = SIM_CONFIG.ticksPerSecond;
const AMBUSH = RACES.tiger.ambush!;

/**
 * A map of 24 by 12 with one tree at (5, 4): side 0 plays the tigers and
 * side 1 the bears. The tile (5, 5) is beside the tree.
 */
function setup(races: readonly ['tiger' | 'bear', 'tiger' | 'bear'] = ['tiger', 'bear']) {
  const rows = Array.from({ length: 12 }, () => '.'.repeat(24));
  rows[4] = '.....T..................';
  const state = stateFromRows(rows);
  state.players[0]!.race = races[0];
  state.players[1]!.race = races[1];
  return state;
}

/** A unit of side 0 on the tile beside the tree. */
function inCover(state: GameState, type: UnitType = 'glodklo'): Unit {
  return createUnit(state, type, 0, 5, 5);
}

const seenBy = (state: GameState, player: PlayerId, unit: Unit) => {
  updateVisibility(state);
  return isEntityVisibleTo(state, player, unit);
};

describe('the data', () => {
  it('the tigers lie in ambush beside trees: seen from 3 tiles, in plain sight 3 s after a blow', () => {
    expect(AMBUSH).toEqual({ cover: 'tree', seenWithin: 3, exposedSeconds: 3 });
  });

  it('the bears do not', () => {
    expect(RACES.bear.ambush).toBeUndefined();
  });

  it('every unit sees further than a hidden unit is seen from, so hiding always matters', () => {
    for (const def of Object.values(UNIT_DEFS)) {
      expect(def.sight).toBeGreaterThan(AMBUSH.seenWithin);
    }
  });
});

describe('standing beside the cover', () => {
  it('is to have a tree among the eight tiles around', () => {
    const state = setup();
    const beside = [
      [4, 3],
      [5, 3],
      [6, 3],
      [4, 4],
      [6, 4],
      [4, 5],
      [5, 5],
      [6, 5],
    ] as const;
    for (const [x, y] of beside) {
      const unit = createUnit(state, 'glodklo', 0, x, y);
      expect(isInCover(state, unit, AMBUSH), `${x},${y}`).toBe(true);
    }
    for (const [x, y] of [
      [5, 6],
      [7, 4],
      [3, 3],
      [5, 2],
      [7, 6],
    ] as const) {
      const unit = createUnit(state, 'glodklo', 0, x, y);
      expect(isInCover(state, unit, AMBUSH), `${x},${y}`).toBe(false);
    }
  });

  it('works at the edge of the map', () => {
    const state = stateFromRows(['T...', '....', '....']);
    state.players[0]!.race = 'tiger';
    expect(isInCover(state, createUnit(state, 'strovare', 0, 1, 0), AMBUSH)).toBe(true);
    expect(isInCover(state, createUnit(state, 'strovare', 0, 3, 2), AMBUSH)).toBe(false);
  });
});

describe('a tiger beside a tree', () => {
  it('is hidden from the other side when none of its units is within 3 tiles', () => {
    const state = setup();
    const tiger = inCover(state);
    const bear = createUnit(state, 'ramkrigare', 1, 9, 5);
    expect(seenBy(state, 1, tiger)).toBe(false);
    expect(isHiddenFrom(tiger, 1)).toBe(true);
    expect(tiger.hiddenFrom).toBe(0b10);
    // 3 tiles away, to the tile: seen.
    bear.x = 8.5;
    expect(seenBy(state, 1, tiger)).toBe(true);
    expect(tiger.hiddenFrom).toBe(0);
    // Slantwise: 2 and 2 is 2.8 tiles, 3 and 2 is 3.6.
    bear.x = 7.5;
    bear.y = 7.5;
    expect(seenBy(state, 1, tiger)).toBe(true);
    bear.x = 8.5;
    expect(seenBy(state, 1, tiger)).toBe(false);
  });

  it('is always seen by its own side', () => {
    const state = setup();
    const tiger = inCover(state);
    expect(seenBy(state, 0, tiger)).toBe(true);
    expect(isHiddenFrom(tiger, 0)).toBe(false);
  });

  it('is hidden whichever of the tigers` units it is', () => {
    for (const type of RACES.tiger.units) {
      const state = setup();
      const tiger = inCover(state, type);
      createUnit(state, 'ramkrigare', 1, 12, 5);
      expect(seenBy(state, 1, tiger), type).toBe(false);
    }
  });

  it('is hidden although the other side sees the tile it stands on', () => {
    const state = setup();
    state.fogEnabled = true;
    const tiger = inCover(state);
    // A Ramkastare sees 8 tiles.
    createUnit(state, 'ramkastare', 1, 10, 5);
    updateVisibility(state);
    expect(isTileVisible(state, 1, 5, 5)).toBe(true);
    expect(isEntityVisibleTo(state, 1, tiger)).toBe(false);
    expect(visibleEntities(state, 1)).not.toContain(tiger);
  });

  it('is hidden from a side that the computer plays, which otherwise sees the whole map', () => {
    const state = setup();
    state.fogEnabled = true;
    state.players[1]!.ai = {
      level: 'medium',
      attackers: [],
      waveTicks: [],
      towersPlaced: 0,
      woodSurplus: false,
    };
    const tiger = inCover(state);
    const open = createUnit(state, 'glodklo', 0, 15, 9);
    createUnit(state, 'ramkrigare', 1, 20, 2);
    updateVisibility(state);
    expect(isEntityVisibleTo(state, 1, open)).toBe(true);
    expect(isEntityVisibleTo(state, 1, tiger)).toBe(false);
  });

  it('is seen by a building within 3 tiles of its middle, and by one being built from as far as that sees', () => {
    const state = setup();
    const tiger = inCover(state);
    // A watchtower on (8, 5) has its middle 3 tiles from the middle of (5, 5).
    const tower = createBuilding(state, 'vakttorn', 1, 8, 5);
    expect(seenBy(state, 1, tiger)).toBe(true);
    tower.x = 9;
    expect(seenBy(state, 1, tiger)).toBe(false);
    // One that is being built sees only what is next to it.
    expect(CONSTRUCTION_CONFIG.sight).toBeLessThan(AMBUSH.seenWithin);
    tower.x = 8;
    tower.complete = false;
    expect(seenBy(state, 1, tiger)).toBe(false);
    expect(BUILDING_DEFS.vakttorn.sight).toBeGreaterThan(AMBUSH.seenWithin);
  });

  it('is not seen by a unit that has surrendered, however near', () => {
    const state = setup();
    const tiger = inCover(state);
    const bear = createUnit(state, 'ramkrigare', 1, 7, 5);
    expect(seenBy(state, 1, tiger)).toBe(true);
    bear.task = { kind: 'flee', caveId: 0 };
    expect(seenBy(state, 1, tiger)).toBe(false);
  });

  it('is in plain sight once it has surrendered itself', () => {
    const state = setup();
    const tiger = inCover(state);
    createUnit(state, 'ramkrigare', 1, 12, 5);
    expect(seenBy(state, 1, tiger)).toBe(false);
    tiger.task = { kind: 'flee', caveId: 0 };
    expect(seenBy(state, 1, tiger)).toBe(true);
  });

  it('is in plain sight when the tree is gone', () => {
    const state = setup();
    const tiger = inCover(state);
    createUnit(state, 'ramkrigare', 1, 12, 5);
    expect(seenBy(state, 1, tiger)).toBe(false);
    state.map.terrain[4 * state.map.width + 5] = 'grass';
    expect(seenBy(state, 1, tiger)).toBe(true);
  });
});

describe('who does not hide', () => {
  it('a tiger out in the open', () => {
    const state = setup();
    const tiger = createUnit(state, 'glodklo', 0, 5, 7);
    createUnit(state, 'ramkrigare', 1, 12, 5);
    expect(seenBy(state, 1, tiger)).toBe(true);
    expect(tiger.hiddenFrom).toBe(0);
  });

  it('a bear beside a tree', () => {
    const state = setup(['bear', 'tiger']);
    const bear = inCover(state, 'ramkrigare');
    createUnit(state, 'glodklo', 1, 12, 5);
    expect(seenBy(state, 1, bear)).toBe(true);
    expect(bear.hiddenFrom).toBe(0);
  });

  it('a building of the tigers beside a tree', () => {
    const state = setup();
    state.fogEnabled = true;
    const tower = createBuilding(state, 'bambutorn', 0, 5, 5);
    createUnit(state, 'ramkrigare', 1, 10, 5);
    updateVisibility(state);
    expect(isEntityVisibleTo(state, 1, tower)).toBe(true);
  });

  it('tigers on both sides hide from each other', () => {
    const state = setup(['tiger', 'tiger']);
    const mine = inCover(state);
    const theirs = createUnit(state, 'glodklo', 1, 12, 5);
    expect(seenBy(state, 1, mine)).toBe(false);
    // Theirs stands in the open.
    expect(seenBy(state, 0, theirs)).toBe(true);
  });
});

describe('a tiger that strikes or throws', () => {
  it('stands in plain sight for 3 seconds from the blow, and is then hidden again', () => {
    const state = setup();
    const tiger = inCover(state, 'strovare');
    createUnit(state, 'samlare', 1, 20, 9);
    advance(state, 1);
    expect(isEntityVisibleTo(state, 1, tiger)).toBe(false);
    exposeUnit(state, tiger);
    expect(tiger.exposedTicks).toBe(3 * SECOND);
    expect(isEntityVisibleTo(state, 1, tiger)).toBe(true);
    // The step of the blow is the first of the sixty.
    advance(state, 3 * SECOND - 1);
    expect(isEntityVisibleTo(state, 1, tiger)).toBe(true);
    advance(state, 1);
    expect(tiger.exposedTicks).toBe(0);
    expect(isEntityVisibleTo(state, 1, tiger)).toBe(false);
  });

  it('a Gnistkastare that throws from beside a tree is seen from the throw on', () => {
    const state = setup();
    const thrower = inCover(state, 'gnistkastare');
    // Within its range of 6, and further off than it is seen from.
    const target = createUnit(state, 'samlare', 1, 10, 5);
    target.hp = 100000;
    // Before the first step it is hidden; in that step it may already throw.
    updateVisibility(state);
    expect(isEntityVisibleTo(state, 1, thrower)).toBe(false);
    let threw = false;
    for (let i = 0; i < 5 * SECOND && !threw; i++) {
      advance(state, 1);
      threw = state.events.some((event) => event.type === 'shot');
    }
    expect(threw).toBe(true);
    expect(isEntityVisibleTo(state, 1, thrower)).toBe(true);
    // It keeps throwing, more often than every third second, so it stays in sight.
    for (let i = 0; i < 10 * SECOND; i++) {
      advance(state, 1);
      expect(isEntityVisibleTo(state, 1, thrower)).toBe(true);
    }
  });

  it('a Glödklo that strikes is seen while it fights', () => {
    const state = setup();
    const claw = inCover(state);
    const hall = createBuilding(state, 'krigshall', 1, 6, 6);
    hall.complete = false;
    hall.hp = 100000;
    applyCommand(state, { type: 'attack', player: 0, unitIds: [claw.id], targetId: hall.id });
    advance(state, 2 * SECOND);
    expect(claw.exposedTicks).toBeGreaterThan(0);
    expect(claw.hiddenFrom).toBe(0);
  });

  it('a bear that strikes is not marked: only a race that lies in ambush is', () => {
    const state = setup(['bear', 'tiger']);
    const bear = inCover(state, 'ramkrigare');
    exposeUnit(state, bear);
    expect(bear.exposedTicks).toBe(0);
  });
});

describe('what the other side can do to a hidden tiger', () => {
  it('cannot attack it: the order is refused', () => {
    const state = setup();
    const tiger = inCover(state);
    const bear = createUnit(state, 'ramkrigare', 1, 12, 5);
    updateVisibility(state);
    expect(isAttackable(state, tiger, 1)).toBe(false);
    expect(
      applyCommand(state, { type: 'attack', player: 1, unitIds: [bear.id], targetId: tiger.id }),
    ).toEqual({ ok: false, reason: 'invalid' });
  });

  it('its soldiers do not turn on it by themselves until they are within 3 tiles', () => {
    const state = setup();
    const tiger = inCover(state, 'strovare');
    // A Ramkrigare notices enemies within 6 tiles.
    const bear = createUnit(state, 'ramkrigare', 1, 10, 5);
    advance(state, 2 * SECOND);
    expect(bear.task.kind).toBe('idle');
    bear.x = 8.5;
    bear.prevX = 8.5;
    advance(state, 2);
    expect(bear.task).toMatchObject({ kind: 'attack', targetId: tiger.id });
  });

  it('its watchtower does not shoot at it within its range, but does at one in the open', () => {
    const state = setup();
    const tiger = inCover(state, 'strovare');
    const tower = createBuilding(state, 'vakttorn', 1, 10, 5);
    updateVisibility(state);
    expect(shootingTarget(state, tower)).toBeUndefined();
    const open = createUnit(state, 'strovare', 0, 10, 9);
    updateVisibility(state);
    expect(shootingTarget(state, tower)).toBe(open);
    // In plain sight after a blow, the hidden one is shot at too: it is the nearer.
    open.x = 20.5;
    exposeUnit(state, tiger);
    expect(shootingTarget(state, tower)).toBe(tiger);
  });

  it('a soldier that is after a tiger loses it when the tiger gets to cover out of its sight', () => {
    const state = setup();
    const tiger = createUnit(state, 'strovare', 0, 5, 8);
    const bear = createUnit(state, 'ramkrigare', 1, 11, 8);
    updateVisibility(state);
    expect(
      applyCommand(state, { type: 'attack', player: 1, unitIds: [bear.id], targetId: tiger.id }),
    ).toEqual({ ok: true });
    advance(state, 1);
    expect(bear.task.kind).toBe('attack');
    // The tiger is beside the tree, more than 3 tiles from the bear.
    tiger.x = 5.5;
    tiger.y = 5.5;
    tiger.prevX = 5.5;
    tiger.prevY = 5.5;
    bear.x = 11.5;
    bear.path = [];
    advance(state, 2);
    expect(bear.task.kind).toBe('idle');
  });
});

describe('the bookkeeping', () => {
  it('is part of the state, so that two players who run the match agree on it', () => {
    const state = setup();
    inCover(state);
    createUnit(state, 'ramkrigare', 1, 12, 5);
    const before = checksum(state);
    updateVisibility(state);
    expect(checksum(state)).not.toBe(before);
  });

  it('leaves every unit seen by all in a match between bears', () => {
    const state = setup(['bear', 'bear']);
    const a = inCover(state, 'ramkrigare');
    const b = createUnit(state, 'ramkastare', 1, 12, 5);
    advance(state, 5);
    hideUnits(state);
    expect([a.hiddenFrom, b.hiddenFrom, a.exposedTicks, b.exposedTicks]).toEqual([0, 0, 0, 0]);
  });
});
