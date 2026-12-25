import { describe, expect, it } from 'vitest';
import { AI_LEVELS, DIFFICULTIES } from '../../data/ai';
import { BUILDING_DEFS, CONSTRUCTION_CONFIG, type BuildingType } from '../../data/buildings';
import { SIM_CONFIG } from '../../data/sim';
import { UNIT_DEFS } from '../../data/units';
import { fortifyBonus, isBuildingUpgrade, UPGRADE_DEFS, UPGRADE_TYPES } from '../../data/upgrades';
import { checksum } from '../checksum';
import { applyCommand } from '../commands';
import { createBuilding, createUnit } from '../entities';
import type { Building, GameState, SimEvent } from '../state';
import { openState } from '../testUtils';
import { advance, tick } from '../tick';
import {
  attackOf,
  buildingArmor,
  buildingAttack,
  buildingMaxHp,
  fortification,
  noUpgrades,
  refitBuildings,
} from '../upgrades';
import { strikeDamage } from './combat';
import { costToMend, needsRepair, repairCost } from './repair';
import { shootingTarget, shotDamage } from './shooting';

const SECOND = SIM_CONFIG.ticksPerSecond;
const WALL = BUILDING_DEFS.palissad;
const GATE = BUILDING_DEFS.port;
const TOWER = BUILDING_DEFS.vakttorn;
const STONE_WALLS = UPGRADE_DEFS.stoneWalls;
const STONE_TOWERS = UPGRADE_DEFS.stoneTowers;
const TYPES = Object.keys(BUILDING_DEFS) as BuildingType[];

/** An open map with a finished Smedja of side 0 and plenty in stock for both sides. */
function setup() {
  const state = openState(30, 30);
  const forge = createBuilding(state, 'smedja', 0, 2, 2);
  state.players[0]!.resources = { food: 1000, wood: 1000 };
  state.players[1]!.resources = { food: 1000, wood: 1000 };
  return { state, forge };
}

/** Gives a side an upgrade as if it had just been worked out. */
function give(state: GameState, player: 0 | 1, upgrade: 'stoneWalls' | 'stoneTowers'): void {
  state.players[player]!.upgrades[upgrade] = 1;
  refitBuildings(state, player);
}

const research = (state: GameState, forge: Building, upgrade: 'stoneWalls' | 'stoneTowers') =>
  applyCommand(state, { type: 'research', player: 0, buildingId: forge.id, upgrade });

/** Steps the game and gathers the events of every step. */
function run(state: GameState, steps: number): SimEvent[] {
  const events: SimEvent[] = [];
  for (let i = 0; i < steps; i++) {
    tick(state);
    events.push(...state.events);
  }
  return events;
}

describe('the data', () => {
  it('Stenmur: 150 food and 200 wood, 60 s; twice the life and 2 armour for palisades and gates', () => {
    expect(STONE_WALLS.buildings).toEqual([
      'palissad',
      'port',
      'bambuvall',
      'bambuport',
      'flatverk',
      'flatport',
    ]);
    expect(STONE_WALLS.levels).toEqual([
      { cost: { food: 150, wood: 200 }, time: 60, hpFactor: 2, armor: 2, damage: 0, range: 0 },
    ]);
    expect(buildingMaxHp({ ...noUpgrades(), stoneWalls: 1 }, 'palissad')).toBe(500);
    expect(buildingMaxHp({ ...noUpgrades(), stoneWalls: 1 }, 'port')).toBe(800);
  });

  it('Stentorn: 100 food and 150 wood, 50 s; a watchtower of 800 life that takes 14 at 7 tiles', () => {
    expect(STONE_TOWERS.buildings).toEqual(['vakttorn', 'bambutorn', 'liantorn']);
    expect(STONE_TOWERS.levels[0]!.cost).toEqual({ food: 100, wood: 150 });
    expect(STONE_TOWERS.levels[0]!.time).toBe(50);
    const levels = { ...noUpgrades(), stoneTowers: 1 };
    expect(buildingMaxHp(levels, 'vakttorn')).toBe(800);
    // The bears' tower takes 10 a shot (9 before phase S1) and gains 4 in
    // stone; the tigers' takes 9 and gains 3.
    expect(TOWER.attack!.damage).toBe(10);
    expect(attackOf(levels, 'vakttorn')).toEqual({ ...TOWER.attack!, damage: 14, range: 7 });
    expect(attackOf(levels, 'bambutorn')).toEqual({
      ...BUILDING_DEFS.bambutorn.attack!,
      damage: 12,
      range: 7,
    });
    // The apes' tower is as the tigers': 9 a shot, 12 in stone.
    expect(attackOf(levels, 'liantorn')).toEqual({
      ...BUILDING_DEFS.liantorn.attack!,
      damage: 12,
      range: 7,
    });
    expect(fortifyBonus(STONE_TOWERS.levels[0]!, 'vakttorn')).toEqual({
      hpFactor: 1.6,
      armor: 0,
      damage: 4,
      range: 1,
    });
    expect(fortifyBonus(STONE_TOWERS.levels[0]!, 'bambutorn')).toEqual({
      hpFactor: 1.6,
      armor: 0,
      damage: 3,
      range: 1,
    });
    // It still sees further than it shoots, so it never shoots at what it cannot see.
    expect(TOWER.sight).toBeGreaterThan(attackOf(levels, 'vakttorn')!.range);
  });

  it('every upgrade for buildings names buildings that exist, each in one upgrade, and a look', () => {
    const named: BuildingType[] = [];
    for (const type of UPGRADE_TYPES) {
      const def = UPGRADE_DEFS[type];
      if (!isBuildingUpgrade(def)) continue;
      expect(def.look, type).toBe('stone');
      for (const building of def.buildings) expect(TYPES, type).toContain(building);
      named.push(...def.buildings);
    }
    expect(named).toEqual([
      'palissad',
      'port',
      'bambuvall',
      'bambuport',
      'flatverk',
      'flatport',
      'vakttorn',
      'bambutorn',
      'liantorn',
    ]);
    expect(new Set(named).size).toBe(named.length);
  });

  it('the computer player buys neither: its list of upgrades is the one it had', () => {
    for (const level of DIFFICULTIES) {
      expect(AI_LEVELS[level].research.order, level).toEqual(['weapons', 'armor', 'gathering']);
    }
  });
});

describe('fortification', () => {
  it('changes nothing for a side without the upgrades, and nothing for other buildings with them', () => {
    const none = noUpgrades();
    const all = { ...noUpgrades(), stoneWalls: 1, stoneTowers: 1 };
    for (const type of TYPES) {
      expect(fortification(none, type), type).toEqual({
        hpFactor: 1,
        armor: 0,
        damage: 0,
        range: 0,
        look: undefined,
      });
      expect(buildingMaxHp(none, type), type).toBe(BUILDING_DEFS[type].hp);
      expect(attackOf(none, type), type).toBe(BUILDING_DEFS[type].attack);
      const fortified = [...STONE_WALLS.buildings, ...STONE_TOWERS.buildings];
      if (!fortified.includes(type)) {
        expect(fortification(all, type), type).toEqual(fortification(none, type));
      }
    }
    expect(fortification(all, 'palissad')).toEqual({
      hpFactor: 2,
      armor: 2,
      damage: 0,
      range: 0,
      look: 'stone',
    });
    // One upgrade does nothing for the buildings of the other.
    expect(fortification({ ...none, stoneWalls: 1 }, 'vakttorn').look).toBeUndefined();
    expect(fortification({ ...none, stoneTowers: 1 }, 'palissad').look).toBeUndefined();
  });

  it('counts a level beyond the last as the last', () => {
    expect(buildingMaxHp({ ...noUpgrades(), stoneWalls: 7 }, 'palissad')).toBe(500);
  });
});

describe('working out Stenmur', () => {
  it('is ordered at the Smedja, paid at once, and done after 60 seconds', () => {
    const { state, forge } = setup();
    const wall = createBuilding(state, 'palissad', 0, 10, 10);
    expect(research(state, forge, 'stoneWalls')).toEqual({ ok: true });
    expect(state.players[0]!.resources).toEqual({ food: 850, wood: 800 });
    const before = run(state, 60 * SECOND - 1);
    expect(before.filter((event) => event.type === 'upgradeDone')).toEqual([]);
    expect(wall.maxHp).toBe(250);
    tick(state);
    expect(state.events).toContainEqual({
      type: 'upgradeDone',
      owner: 0,
      upgrade: 'stoneWalls',
      level: 1,
    });
    expect(wall.maxHp).toBe(500);
    // It has one level: there is nothing more to buy.
    expect(research(state, forge, 'stoneWalls')).toEqual({ ok: false, reason: 'invalid' });
  });

  it('doubles the life of every palisade and gate the side has, whole or hurt', () => {
    const { state } = setup();
    const whole = createBuilding(state, 'palissad', 0, 10, 10);
    const hurt = createBuilding(state, 'palissad', 0, 11, 10);
    hurt.hp = 100;
    const gate = createBuilding(state, 'port', 0, 12, 10);
    gate.hp = 399;
    give(state, 0, 'stoneWalls');
    expect([whole.hp, whole.maxHp]).toEqual([500, 500]);
    // A piece with two fifths of its life left still has two fifths.
    expect([hurt.hp, hurt.maxHp]).toEqual([200, 500]);
    expect([gate.hp, gate.maxHp]).toEqual([798, 800]);
    expect(needsRepair(whole)).toBe(false);
    expect(needsRepair(hurt)).toBe(true);
  });

  it('leaves the side`s other buildings and the other side`s walls as they were', () => {
    const { state, forge } = setup();
    const tower = createBuilding(state, 'vakttorn', 0, 14, 14);
    const theirs = createBuilding(state, 'palissad', 1, 20, 20);
    give(state, 0, 'stoneWalls');
    expect([forge.hp, forge.maxHp]).toEqual([BUILDING_DEFS.smedja.hp, BUILDING_DEFS.smedja.hp]);
    expect([tower.hp, tower.maxHp]).toEqual([TOWER.hp, TOWER.hp]);
    expect([theirs.hp, theirs.maxHp]).toEqual([WALL.hp, WALL.hp]);
    expect(buildingArmor(state, theirs)).toBe(0);
    expect(buildingAttack(state, tower)).toBe(TOWER.attack);
  });

  it('a piece that is being built is changed too, and ends with the life of a stone one', () => {
    const { state } = setup();
    const worker = createUnit(state, 'samlare', 0, 10, 11);
    expect(
      applyCommand(state, {
        type: 'build',
        player: 0,
        unitIds: [worker.id],
        building: 'port',
        x: 10,
        y: 10,
      }),
    ).toEqual({ ok: true });
    const site = state.entities.find(
      (e): e is Building => e.kind === 'building' && e.type === 'port',
    )!;
    expect(site.hp).toBe(Math.ceil(GATE.hp * CONSTRUCTION_CONFIG.startHpFraction));
    advance(state, (GATE.buildTime * SECOND) / 2);
    expect(site.complete).toBe(false);
    const share = site.hp / site.maxHp;
    give(state, 0, 'stoneWalls');
    expect(site.maxHp).toBe(800);
    expect(site.hp / site.maxHp).toBeCloseTo(share);
    advance(state, GATE.buildTime * SECOND);
    expect(site.complete).toBe(true);
    expect(site.hp).toBe(800);
  });

  it('pieces built afterwards are of stone from the start, at the same price', () => {
    const { state } = setup();
    give(state, 0, 'stoneWalls');
    const worker = createUnit(state, 'samlare', 0, 10, 11);
    const wood = state.players[0]!.resources.wood;
    applyCommand(state, {
      type: 'build',
      player: 0,
      unitIds: [worker.id],
      building: 'palissad',
      x: 10,
      y: 10,
    });
    expect(state.players[0]!.resources.wood).toBe(wood - WALL.cost.wood!);
    const site = state.entities.find(
      (e): e is Building => e.kind === 'building' && e.type === 'palissad',
    )!;
    expect(site.maxHp).toBe(500);
    expect(site.hp).toBe(Math.ceil(500 * CONSTRUCTION_CONFIG.startHpFraction));
    advance(state, WALL.buildTime * SECOND + 5);
    expect(site.complete).toBe(true);
    expect(site.hp).toBe(500);
    // And a gate put where a piece stands is a stone gate.
    expect(createBuilding(state, 'port', 0, 15, 15).maxHp).toBe(800);
  });

  it('takes 2 off every strike, throw and shot against a wall, but never all of it', () => {
    const { state } = setup();
    const wall = createBuilding(state, 'palissad', 0, 10, 10);
    const soldier = createUnit(state, 'ramkrigare', 1, 10, 11);
    const worker = createUnit(state, 'samlare', 1, 11, 11);
    expect(strikeDamage(state, soldier, wall)).toBe(UNIT_DEFS.ramkrigare.damage);
    expect(shotDamage(state, 8, wall)).toBe(8);
    give(state, 0, 'stoneWalls');
    expect(buildingArmor(state, wall)).toBe(2);
    expect(strikeDamage(state, soldier, wall)).toBe(UNIT_DEFS.ramkrigare.damage - 2);
    expect(shotDamage(state, 8, wall)).toBe(6);
    // A worker's 3 becomes 1, and nothing becomes less than 1.
    expect(strikeDamage(state, worker, wall)).toBe(1);
    expect(shotDamage(state, 2, wall)).toBe(1);
  });

  it('a stone wall stands more than twice as long against a soldier', () => {
    const fall = (stone: boolean) => {
      const { state } = setup();
      const wall = createBuilding(state, 'palissad', 0, 10, 10);
      if (stone) give(state, 0, 'stoneWalls');
      const soldier = createUnit(state, 'ramkrigare', 1, 10, 11);
      applyCommand(state, { type: 'attack', player: 1, unitIds: [soldier.id], targetId: wall.id });
      let steps = 0;
      while (state.entities.includes(wall) && steps < 400 * SECOND) {
        tick(state);
        steps++;
      }
      return steps / SECOND;
    };
    const wood = fall(false);
    const stone = fall(true);
    // 250 life at 10 a strike against 500 at 8: 25 strikes against 63.
    expect(wood).toBeGreaterThan(25);
    expect(wood).toBeLessThan(35);
    expect(stone / wood).toBeGreaterThan(2.4);
    expect(stone / wood).toBeLessThan(2.6);
  });

  it('a full repair costs what it did: half the price, for twice the life', () => {
    const { state } = setup();
    const gate = createBuilding(state, 'port', 0, 10, 10);
    const full = repairCost('port', GATE.hp);
    give(state, 0, 'stoneWalls');
    gate.hp = 400;
    // Half its life is missing: half of a full repair.
    expect(costToMend(gate)).toBe(Math.ceil(full / 2));
    gate.hp = 1;
    expect(costToMend(gate)).toBe(full);
  });

  it('workers mend a stone wall all the way up to its new life', () => {
    const { state } = setup();
    give(state, 0, 'stoneWalls');
    const gate = createBuilding(state, 'port', 0, 10, 10);
    gate.hp = 700;
    const worker = createUnit(state, 'samlare', 0, 10, 11);
    applyCommand(state, { type: 'repair', player: 0, unitIds: [worker.id], buildingId: gate.id });
    advance(state, 60 * SECOND);
    expect(gate.hp).toBe(800);
    expect(needsRepair(gate)).toBe(false);
  });
});

describe('working out Stentorn', () => {
  it('gives every watchtower of the side 800 life, and those hurt as large a share as they had', () => {
    const { state, forge } = setup();
    const tower = createBuilding(state, 'vakttorn', 0, 14, 14);
    const hurt = createBuilding(state, 'vakttorn', 0, 18, 14);
    hurt.hp = 250;
    const theirs = createBuilding(state, 'vakttorn', 1, 25, 25);
    expect(research(state, forge, 'stoneTowers')).toEqual({ ok: true });
    expect(state.players[0]!.resources).toEqual({ food: 900, wood: 850 });
    advance(state, 50 * SECOND);
    expect([tower.hp, tower.maxHp]).toEqual([800, 800]);
    expect([hurt.hp, hurt.maxHp]).toEqual([400, 800]);
    expect([theirs.hp, theirs.maxHp]).toEqual([500, 500]);
    // Walls are another upgrade.
    expect(createBuilding(state, 'palissad', 0, 10, 20).maxHp).toBe(250);
  });

  it('shoots one tile further', () => {
    const { state } = setup();
    const tower = createBuilding(state, 'vakttorn', 0, 14, 14);
    // 7 tiles from the middle of the tower: out of reach for a wooden one.
    const enemy = createUnit(state, 'ramkrigare', 1, 21, 14);
    expect(shootingTarget(state, tower)).toBeUndefined();
    give(state, 0, 'stoneTowers');
    expect(shootingTarget(state, tower)).toBe(enemy);
    enemy.x += 0.2;
    expect(shootingTarget(state, tower)).toBeUndefined();
  });

  it('takes 14 with each shot, less the armour of what it hits', () => {
    const lost = (stone: boolean) => {
      const { state } = setup();
      createBuilding(state, 'vakttorn', 0, 14, 14);
      if (stone) give(state, 0, 'stoneTowers');
      const enemy = createUnit(state, 'ramkrigare', 1, 17, 14);
      const events = run(state, 2 * SECOND);
      const hits = events.filter((event) => event.type === 'projectileHit');
      expect(hits.length).toBeGreaterThan(0);
      return (UNIT_DEFS.ramkrigare.hp - enemy.hp) / hits.length;
    };
    expect(lost(false)).toBe(TOWER.attack!.damage - UNIT_DEFS.ramkrigare.armor);
    expect(lost(true)).toBe(14 - UNIT_DEFS.ramkrigare.armor);
  });

  it('does not change how often a tower shoots', () => {
    const shots = (stone: boolean) => {
      const { state } = setup();
      createBuilding(state, 'vakttorn', 0, 14, 14);
      if (stone) give(state, 0, 'stoneTowers');
      createUnit(state, 'ramkrigare', 1, 17, 14).hp = 100000;
      return run(state, 30 * SECOND).filter((event) => event.type === 'shot').length;
    };
    expect(shots(true)).toBe(shots(false));
  });
});

describe('the game with the upgrades in it', () => {
  it('a building`s full life is part of the game: the same orders give the same sum', () => {
    const play = () => {
      const { state, forge } = setup();
      createBuilding(state, 'palissad', 0, 10, 10).hp = 123;
      createBuilding(state, 'vakttorn', 0, 14, 14);
      createUnit(state, 'ramkrigare', 1, 17, 14);
      research(state, forge, 'stoneTowers');
      research(state, forge, 'stoneWalls');
      advance(state, 115 * SECOND);
      return state;
    };
    const a = play();
    expect(checksum(a)).toBe(checksum(play()));
    expect(a.players[0]!.upgrades).toEqual({ ...noUpgrades(), stoneWalls: 1, stoneTowers: 1 });
    const walls = a.entities.filter((e) => e.kind === 'building' && e.type === 'palissad');
    expect(walls.map((e) => [e.hp, (e as Building).maxHp])).toEqual([[246, 500]]);
  });
});
