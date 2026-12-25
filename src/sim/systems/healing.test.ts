import { describe, expect, it } from 'vitest';
import { BUILDING_DEFS } from '../../data/buildings';
import { RACES } from '../../data/races';
import { SIM_CONFIG } from '../../data/sim';
import { UNIT_DEFS } from '../../data/units';
import { applyCommand } from '../commands';
import { createBuilding, createUnit } from '../entities';
import type { GameState, Unit } from '../state';
import { openState } from '../testUtils';
import { advance } from '../tick';
import { canBeHealed, healingOf, healUnits, pointsThisStep } from './healing';

const SECOND = SIM_CONFIG.ticksPerSecond;
const HUT = BUILDING_DEFS.ortstuga;
const SOLDIER = UNIT_DEFS.ramkrigare;

/** An open map with a finished Örtstuga of side 0 on tiles (10, 10) to (11, 11): its middle is (11, 11). */
function setup() {
  const state = openState(30, 30);
  const hut = createBuilding(state, 'ortstuga', 0, 10, 10);
  return { state, hut };
}

/** A unit on a tile, with the life given. A unit stands in the middle of its tile. */
function hurt(state: GameState, x: number, y: number, hp: number, owner: 0 | 1 = 0): Unit {
  const unit = createUnit(state, 'ramkrigare', owner, x, y);
  unit.hp = hp;
  return unit;
}

describe('the data', () => {
  it('the Örtstuga: 2 by 2 tiles, 110 wood, 350 life, built in 25 s, under the tab for defence', () => {
    expect(HUT).toMatchObject({
      menu: 'defence',
      size: 2,
      cost: { wood: 110 },
      hp: 350,
      buildTime: 25,
      walkable: false,
    });
    // The bears are the race that is best at defence: 3 a second since phase S1, 2 before.
    expect(HUT.heals).toEqual({ hpPerSecond: 3, range: 4 });
    expect(UNIT_DEFS.samlare.builds).toContain('ortstuga');
    expect(RACES.bear.buildings).toContain('ortstuga');
  });

  it('no other building heals, but the Balsamhydda of the tigers and the Salvkoja of the apes, which heal 2 a second as far', () => {
    const healing = Object.entries(BUILDING_DEFS).filter(([, def]) => def.heals);
    expect(healing.map(([type]) => type)).toEqual(['ortstuga', 'balsamhydda', 'salvkoja']);
    expect(BUILDING_DEFS.balsamhydda.heals).toEqual({ hpPerSecond: 2, range: 4 });
    expect(BUILDING_DEFS.salvkoja.heals).toEqual({ hpPerSecond: 2, range: 4 });
  });
});

describe('pointsThisStep', () => {
  const over = (steps: number, perSecond: number, from = 0) => {
    let sum = 0;
    for (let tick = from; tick < from + steps; tick++) sum += pointsThisStep(tick, perSecond);
    return sum;
  };

  it('gives as many whole points in a second as the pace says, whenever the second starts', () => {
    expect(over(SECOND, 2)).toBe(2);
    expect(over(SECOND, 2, 7)).toBe(2);
    expect(over(SECOND, 3, 13)).toBe(3);
    expect(over(60 * SECOND, 2, 5)).toBe(120);
    expect(over(10 * SECOND, 0.5)).toBe(5);
  });

  it('spreads them evenly: at 2 a second, one point in every tenth step', () => {
    const steps = [];
    for (let tick = 0; tick < 30; tick++) if (pointsThisStep(tick, 2) > 0) steps.push(tick);
    expect(steps).toEqual([9, 19, 29]);
  });

  it('gives nothing at no pace', () => {
    expect(over(100, 0)).toBe(0);
  });
});

describe('healing at the Örtstuga', () => {
  it('gives a hurt unit near it 3 life a second', () => {
    const { state } = setup();
    const soldier = hurt(state, 13, 11, 40);
    expect(healingOf(state.entities, soldier)).toBe(3);
    advance(state, 10 * SECOND);
    expect(soldier.hp).toBe(70);
    advance(state, 5 * SECOND);
    expect(soldier.hp).toBe(85);
  });

  it('the Balsamhydda of the tigers gives 2 life a second', () => {
    const state = openState(30, 30);
    createBuilding(state, 'balsamhydda', 0, 10, 10);
    const soldier = createUnit(state, 'glodklo', 0, 13, 11);
    soldier.hp = 20;
    expect(healingOf(state.entities, soldier)).toBe(2);
    advance(state, 10 * SECOND);
    expect(soldier.hp).toBe(40);
  });

  it('stops when the unit is whole, and does nothing for one that is', () => {
    const { state } = setup();
    const soldier = hurt(state, 13, 11, SOLDIER.hp - 3);
    const whole = createUnit(state, 'samlare', 0, 12, 13);
    advance(state, 10 * SECOND);
    expect(soldier.hp).toBe(SOLDIER.hp);
    expect(whole.hp).toBe(UNIT_DEFS.samlare.hp);
    expect(canBeHealed(soldier)).toBe(false);
    expect(healingOf(state.entities, soldier)).toBe(0);
  });

  it('reaches 4 tiles from its middle and no further', () => {
    const { state } = setup();
    // The middle of the hut is (11, 11); a unit on tile (14, 10) stands at (14.5, 10.5).
    const near = hurt(state, 14, 10, 50);
    const edge = hurt(state, 11, 14, 50);
    const far = hurt(state, 15, 10, 50);
    edge.x = 11;
    edge.y = 15;
    expect(Math.hypot(near.x - 11, near.y - 11)).toBeLessThan(4);
    expect(Math.hypot(far.x - 11, far.y - 11)).toBeGreaterThan(4);
    expect(healingOf(state.entities, near)).toBe(3);
    // Exactly 4 tiles away is within reach.
    expect(healingOf(state.entities, edge)).toBe(3);
    expect(healingOf(state.entities, far)).toBe(0);
    healUnits(state);
    for (let i = 0; i < 5 * SECOND; i++) {
      healUnits(state);
      state.tick++;
    }
    expect(near.hp).toBe(65);
    expect(edge.hp).toBe(65);
    expect(far.hp).toBe(50);
  });

  it('heals workers and throwers as well as soldiers', () => {
    const { state } = setup();
    const worker = createUnit(state, 'samlare', 0, 12, 13);
    const thrower = createUnit(state, 'ramkastare', 0, 13, 12);
    worker.hp = 10;
    thrower.hp = 10;
    advance(state, 5 * SECOND);
    expect(worker.hp).toBe(25);
    expect(thrower.hp).toBe(25);
  });

  it('does not heal the other side`s units', () => {
    const { state } = setup();
    const enemy = hurt(state, 13, 11, 40, 1);
    enemy.task = { kind: 'idle' };
    expect(healingOf(state.entities, enemy)).toBe(0);
    for (let i = 0; i < 5 * SECOND; i++) {
      healUnits(state);
      state.tick++;
    }
    expect(enemy.hp).toBe(40);
  });

  it('does not heal before it is finished', () => {
    const state = openState(30, 30);
    const worker = createUnit(state, 'samlare', 0, 12, 12);
    state.players[0]!.resources.wood = 500;
    const soldier = hurt(state, 13, 11, 40);
    expect(
      applyCommand(state, {
        type: 'build',
        player: 0,
        unitIds: [worker.id],
        building: 'ortstuga',
        x: 10,
        y: 10,
      }),
    ).toEqual({ ok: true });
    expect(state.players[0]!.resources.wood).toBe(500 - 110);
    advance(state, (HUT.buildTime * SECOND) / 2);
    expect(soldier.hp).toBe(40);
    // It takes 25 seconds to build; a few seconds after that the soldier has got life back.
    advance(state, (HUT.buildTime * SECOND) / 2 + 5 * SECOND);
    const hut = state.entities.find((e) => e.kind === 'building' && e.type === 'ortstuga')!;
    expect(hut.kind === 'building' && hut.complete).toBe(true);
    expect(soldier.hp).toBeGreaterThan(40);
    expect(soldier.hp).toBeLessThanOrEqual(58);
  });

  it('two huts do not heal faster than one', () => {
    const { state } = setup();
    createBuilding(state, 'ortstuga', 0, 14, 10);
    const soldier = hurt(state, 13, 12, 40);
    expect(healingOf(state.entities, soldier)).toBe(3);
    advance(state, 10 * SECOND);
    expect(soldier.hp).toBe(70);
  });

  it('does not bring back a unit that has given up and is on its way to a cave', () => {
    const { state } = setup();
    const beaten = hurt(state, 13, 11, 0);
    beaten.task = { kind: 'flee', caveId: 0 };
    expect(canBeHealed(beaten)).toBe(false);
    expect(healingOf(state.entities, beaten)).toBe(0);
    for (let i = 0; i < 5 * SECOND; i++) {
      healUnits(state);
      state.tick++;
    }
    expect(beaten.hp).toBe(0);
  });

  it('a unit that is beaten beside the hut gives up all the same', () => {
    const { state } = setup();
    const enemy = createUnit(state, 'ramkrigare', 1, 14, 11);
    enemy.hp = 100000;
    const soldier = hurt(state, 13, 11, 5);
    const events: string[] = [];
    applyCommand(state, { type: 'attack', player: 1, unitIds: [enemy.id], targetId: soldier.id });
    for (let i = 0; i < 20 * SECOND; i++) {
      advance(state, 1);
      events.push(...state.events.map((event) => event.type));
    }
    // There is no cave on this map, so the beaten soldier is gone.
    expect(events).toContain('vanish');
    expect(state.entities).not.toContain(soldier);
  });

  it('heals a unit while it fights, so that it stands longer', () => {
    const fight = (withHut: boolean) => {
      const state = openState(30, 30);
      if (withHut) createBuilding(state, 'ortstuga', 0, 10, 10);
      const mine = createUnit(state, 'ramkrigare', 0, 13, 11);
      const theirs = createUnit(state, 'ramkrigare', 1, 14, 11);
      theirs.hp = 100000;
      applyCommand(state, { type: 'attack', player: 0, unitIds: [mine.id], targetId: theirs.id });
      applyCommand(state, { type: 'attack', player: 1, unitIds: [theirs.id], targetId: mine.id });
      let steps = 0;
      // Until it is beaten: it gives up, and on a map without caves it is then gone.
      while (state.entities.includes(mine) && mine.hp > 0 && steps < 200 * SECOND) {
        advance(state, 1);
        steps++;
      }
      return steps / SECOND;
    };
    const alone = fight(false);
    const healed = fight(true);
    // A soldier takes 9 at a strike; 3 a second back makes the 100 life last clearly longer.
    expect(healed).toBeGreaterThan(alone * 1.2);
  });

  it('keeps life in whole points', () => {
    const { state } = setup();
    const soldier = hurt(state, 13, 11, 41);
    for (let i = 0; i < 77; i++) {
      advance(state, 1);
      expect(Number.isInteger(soldier.hp)).toBe(true);
    }
  });
});
