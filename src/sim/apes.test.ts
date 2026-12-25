import { describe, expect, it, vi } from 'vitest';
import { BUILDING_DEFS, type BuildingType } from '../data/buildings';
import { RACES } from '../data/races';
import { SIM_CONFIG } from '../data/sim';
import { STRINGS } from '../data/strings';
import { UNIT_DEFS } from '../data/units';
import { UPGRADE_DEFS, UPGRADE_TYPES } from '../data/upgrades';
import { checksum } from './checksum';
import { applyCommand } from './commands';
import { createBuilding, createUnit, hasSurrendered, isBuilding, isUnit } from './entities';
import { createGame } from './game';
import { isMainBuilding } from './races';
import type { Building, GameState, PlayerId, Unit } from './state';
import { collapse } from './systems/combat';
import { canPlaceBuilding } from './systems/construction';
import { prepared, scriptedOrder } from './testOrders';
import { createRng } from './rng';
import { advance, tick } from './tick';
import {
  attackOf,
  buildingMaxHp,
  noUpgrades,
  throwDamage,
  unitArmor,
  unitDamage,
} from './upgrades';

// Some of these tests play a good part of a match without a browser.
vi.setConfig({ testTimeout: 180_000 });

const SECOND = SIM_CONFIG.ticksPerSecond;
const MINUTE = 60 * SECOND;

/** The buildings of the apes, and the building of the bears each of them is. */
const COUNTERPARTS: [BuildingType, BuildingType][] = [
  ['krontrad', 'storide'],
  ['korgloft', 'visthus'],
  ['stavgard', 'krigshall'],
  ['tradkoja', 'ide'],
  ['notlund', 'odling'],
  ['nathydda', 'fiskehytta'],
  ['liantorn', 'vakttorn'],
  ['silversmedja', 'smedja'],
  ['slungplan', 'kastbana'],
  ['flatverk', 'palissad'],
  ['flatport', 'port'],
  ['salvkoja', 'ortstuga'],
  ['byteskoja', 'bytesbod'],
];

const buildingsOf = (state: GameState, owner: PlayerId) =>
  state.entities.filter((e): e is Building => isBuilding(e) && e.owner === owner);
const unitsOf = (state: GameState, owner: PlayerId, type?: string) =>
  state.entities.filter(
    (e): e is Unit =>
      isUnit(e) && e.owner === owner && (!type || e.type === type) && !hasSurrendered(e),
  );

describe('the units of the apes', () => {
  const { plockare, stavbroder, slungare } = UNIT_DEFS;
  const { samlare, ramkrigare, ramkastare } = UNIT_DEFS;

  it('Plockare: a worker for 40 food with 30 life, who gathers 1.25 a second and carries 12', () => {
    expect(plockare.cost).toEqual({ food: 40 });
    expect(plockare.hp).toBe(30);
    expect(plockare.gatherRate).toBe(1.25);
    expect(plockare.carryCapacity).toBe(12);
    expect(plockare.speed).toBe(2.5);
    expect(plockare.damage).toBe(3);
    // A quarter faster and a fifth more than the bears' worker, for a fifth less.
    expect(plockare.gatherRate).toBe(samlare.gatherRate * 1.25);
    expect(plockare.carryCapacity).toBe(samlare.carryCapacity * 1.2);
    expect(plockare.cost.food).toBe(samlare.cost.food! * 0.8);
    expect(plockare.hp).toBeLessThan(samlare.hp);
    // Otherwise the same.
    const rest = (def: typeof plockare) => ({
      ...def,
      cost: {},
      hp: 0,
      gatherRate: 0,
      carryCapacity: 0,
      builds: [],
    });
    expect(rest(plockare)).toEqual(rest(samlare));
  });

  it('Stavbroder: 48 food and 20 wood, 75 life at 2.4 tiles a second, 8 a strike and no armour', () => {
    expect(stavbroder.cost).toEqual({ food: 48, wood: 20 });
    expect(stavbroder.hp).toBe(75);
    expect(stavbroder.speed).toBe(2.4);
    expect(stavbroder.damage).toBe(8);
    expect(stavbroder.armor).toBe(0);
    expect(stavbroder.attackCooldown).toBe(1.2);
    // A fifth cheaper than the bears' soldier, and worse at everything but walking.
    expect(stavbroder.cost.food).toBe(ramkrigare.cost.food! * 0.8);
    expect(stavbroder.cost.wood).toBe(ramkrigare.cost.wood! * 0.8);
    expect(stavbroder.damage).toBeLessThan(ramkrigare.damage);
    expect(stavbroder.hp).toBeLessThan(ramkrigare.hp);
    expect(stavbroder.speed).toBeGreaterThan(ramkrigare.speed);
    // The worst of the three soldiers hand to hand: the least a second, and the least life but the tigers'.
    expect(stavbroder.damage / stavbroder.attackCooldown).toBeLessThan(
      UNIT_DEFS.glodklo.damage / UNIT_DEFS.glodklo.attackCooldown,
    );
    const rest = (def: typeof stavbroder) => ({
      ...def,
      cost: {},
      hp: 0,
      speed: 0,
      damage: 0,
      armor: 0,
    });
    expect(rest(stavbroder)).toEqual(rest(ramkrigare));
  });

  it('Slungare: 36 food and 20 wood, 45 life at 2.2 tiles a second, slings a stone for 7 every 1.1 s from 7 tiles', () => {
    expect(slungare.cost).toEqual({ food: 36, wood: 20 });
    expect(slungare.hp).toBe(45);
    expect(slungare.speed).toBe(2.2);
    expect(slungare.ranged).toEqual({
      ...ramkastare.ranged!,
      damage: 7,
      cooldown: 1.1,
      projectile: 'stone',
    });
    expect(slungare.ranged!.range).toBe(7);
    expect(slungare.damage).toBe(3);
    // A lighter throw than the bears' thrower's, more often: more a second.
    expect(slungare.ranged!.damage).toBeLessThan(ramkastare.ranged!.damage);
    expect(slungare.ranged!.damage / slungare.ranged!.cooldown).toBeGreaterThan(
      ramkastare.ranged!.damage / ramkastare.ranged!.cooldown,
    );
    expect(slungare.cost.food).toBe(ramkastare.cost.food! * 0.8);
    expect(slungare.cost.wood).toBe(ramkastare.cost.wood! * 0.8);
    expect(slungare.hp).toBeLessThan(ramkastare.hp);
    const rest = (def: typeof slungare) => ({
      ...def,
      cost: {},
      hp: 0,
      speed: 0,
      ranged: undefined,
    });
    expect(rest(slungare)).toEqual(rest(ramkastare));
    expect(slungare.sight).toBeGreaterThanOrEqual(slungare.ranged!.range);
  });

  it('take as long to train as the bears’ units, and fill as much room', () => {
    const pairs = [
      [plockare, samlare],
      [stavbroder, ramkrigare],
      [slungare, ramkastare],
    ] as const;
    for (const [ape, bear] of pairs) {
      expect(ape.trainTime).toBe(bear.trainTime);
      expect(ape.population).toBe(bear.population);
    }
  });

  it('only the Plockare builds, and it builds the buildings of the apes', () => {
    const buildable = RACES.ape.buildings.filter((type) => BUILDING_DEFS[type].buildTime > 0);
    expect([...plockare.builds].sort()).toEqual([...buildable].sort());
    expect(stavbroder.builds).toEqual([]);
    expect(slungare.builds).toEqual([]);
  });
});

describe('the buildings of the apes', () => {
  it('are thirteen, one for each building of the bears', () => {
    expect(COUNTERPARTS.map(([ape]) => ape).sort()).toEqual([...RACES.ape.buildings].sort());
    expect(COUNTERPARTS.map(([, bear]) => bear).sort()).toEqual([...RACES.bear.buildings].sort());
  });

  it.each(COUNTERPARTS)(
    '%s has 0.85 of the life of the %s, is built in three quarters of the time, and costs the same',
    (ape, bear) => {
      const mine = BUILDING_DEFS[ape];
      const theirs = BUILDING_DEFS[bear];
      // Half a point and half a second are rounded up.
      expect(mine.hp).toBe(Math.round(theirs.hp * 0.85));
      expect(mine.buildTime).toBe(Math.round(theirs.buildTime * 0.75));
      expect(mine.cost).toEqual(theirs.cost);
      // What it trains and replaces are the apes' own. How hard a tower
      // shoots, how fast a hut heals and how fast a field and a fishing hut
      // give food are told apart below. The rest is the same.
      const rest = (def: typeof mine) => ({
        ...def,
        hp: 0,
        buildTime: 0,
        trains: [],
        replaces: undefined,
        attack: def.attack && { ...def.attack, damage: 0 },
        heals: def.heals && { ...def.heals, hpPerSecond: 0 },
        work: def.work && { ...def.work, secondsPerUnit: 0 },
      });
      expect(rest(mine)).toEqual(rest(theirs));
      expect(mine.trains).toHaveLength(theirs.trains.length);
    },
  );

  it('the Nötlund gives a food every 2.0 s and the Näthydda one every 1.3 s: a quarter faster than the bears`', () => {
    expect(BUILDING_DEFS.notlund.work!.secondsPerUnit).toBe(2);
    expect(BUILDING_DEFS.odling.work!.secondsPerUnit).toBe(2.5);
    expect(BUILDING_DEFS.nathydda.work!.secondsPerUnit).toBe(1.3);
    expect(BUILDING_DEFS.fiskehytta.work!.secondsPerUnit).toBe(1.6);
    // 1.25 times the pace, to a tenth of a second.
    expect(2.5 / 1.25).toBe(2);
    expect(Math.round((1.6 / 1.25) * 10) / 10).toBe(1.3);
  });

  it('defend as the tigers` do: the tower takes 9 a shot, the hut heals 2 a second', () => {
    expect(BUILDING_DEFS.liantorn.attack!.damage).toBe(9);
    expect(BUILDING_DEFS.liantorn.attack).toEqual(BUILDING_DEFS.bambutorn.attack);
    expect(BUILDING_DEFS.salvkoja.heals!.hpPerSecond).toBe(2);
    expect(BUILDING_DEFS.salvkoja.heals).toEqual(BUILDING_DEFS.balsamhydda.heals);
  });

  it('have names and descriptions of their own, and so have the units', () => {
    const names = new Set<string>();
    for (const race of ['ape', 'tiger', 'bear'] as const) {
      for (const type of RACES[race].buildings) names.add(STRINGS.buildings[type]);
    }
    expect(names.size).toBe(39);
    const units = new Set<string>();
    for (const race of ['ape', 'tiger', 'bear'] as const) {
      for (const type of RACES[race].units) units.add(STRINGS.units[type]);
    }
    expect(units.size).toBe(9);
    for (const type of RACES.ape.units) expect(STRINGS.unitInfo[type]).not.toBe('');
    for (const type of RACES.ape.buildings) expect(STRINGS.buildingInfo[type]).not.toBe('');
    expect(STRINGS.races.ape).toEqual({ clan: 'Lianbrödraskapet', animal: 'Apor' });
    expect(STRINGS.units).toMatchObject({
      plockare: 'Plockare',
      stavbroder: 'Stavbroder',
      slungare: 'Slungare',
    });
    expect(COUNTERPARTS.map(([ape]) => STRINGS.buildings[ape])).toEqual([
      'Kronträd',
      'Korgloft',
      'Stavgård',
      'Trädkoja',
      'Nötlund',
      'Näthydda',
      'Liantorn',
      'Silversmedja',
      'Slungplan',
      'Flätverk',
      'Flätport',
      'Salvkoja',
      'Byteskoja',
    ]);
  });
});

describe('the upgrades', () => {
  it('are the same five for the apes, and name their units and buildings', () => {
    expect(BUILDING_DEFS.silversmedja.researches).toEqual(UPGRADE_TYPES);
    const named = (type: (typeof UPGRADE_TYPES)[number]): readonly string[] => {
      const def = UPGRADE_DEFS[type];
      return 'units' in def ? def.units : def.buildings;
    };
    expect(named('weapons')).toEqual(expect.arrayContaining(['stavbroder', 'slungare']));
    expect(named('weapons')).not.toContain('plockare');
    expect(named('armor')).toEqual(expect.arrayContaining(['plockare', 'stavbroder', 'slungare']));
    expect(named('gathering')).toContain('plockare');
    expect(named('stoneWalls')).toEqual(expect.arrayContaining(['flatverk', 'flatport']));
    expect(named('stoneTowers')).toContain('liantorn');
  });

  it('make the apes’ soldiers strike harder and stand for more, as they do the bears’', () => {
    const state = createGame(1, undefined, undefined, { ai: [], races: ['ape', 'bear'] });
    const brother = createUnit(state, 'stavbroder', 0, 10, 10);
    const slinger = createUnit(state, 'slungare', 0, 11, 10);
    const bear = createUnit(state, 'ramkrigare', 1, 12, 10);
    expect(unitDamage(state, brother)).toBe(8);
    expect(throwDamage(state, slinger)).toBe(7);
    expect(unitArmor(state, brother)).toBe(0);
    const before = unitDamage(state, bear);
    state.players[0]!.upgrades = { ...noUpgrades(), weapons: 2, armor: 2 };
    const weapons = UPGRADE_DEFS.weapons;
    const armor = UPGRADE_DEFS.armor;
    if (!('units' in weapons) || !('units' in armor)) throw new Error('unit upgrades');
    const more = weapons.levels[0]!.bonus + weapons.levels[1]!.bonus;
    expect(unitDamage(state, brother)).toBe(8 + more);
    expect(throwDamage(state, slinger)).toBe(7 + more);
    expect(unitArmor(state, brother)).toBe(armor.levels[0]!.bonus + armor.levels[1]!.bonus);
    expect(unitDamage(state, bear)).toBe(before);
  });

  it('Stenmur and Stentorn do for wattle what they do for timber', () => {
    const stone = { ...noUpgrades(), stoneWalls: 1, stoneTowers: 1 };
    expect(buildingMaxHp(stone, 'flatverk')).toBe(2 * 213);
    expect(buildingMaxHp(stone, 'flatport')).toBe(2 * 340);
    expect(buildingMaxHp(stone, 'liantorn')).toBe(680);
    expect(buildingMaxHp(stone, 'liantorn')).toBe(0.85 * buildingMaxHp(stone, 'vakttorn'));
    // In stone it reaches as far as the bears' and takes 12 a shot to their 14.
    expect(attackOf(stone, 'liantorn')).toEqual({ ...attackOf(stone, 'vakttorn')!, damage: 12 });
  });
});

describe('a match with apes in it', () => {
  it('starts each side with the Kronträd and three Plockare of the apes', () => {
    const state = createGame(4, undefined, undefined, { ai: [], races: ['ape', 'ape'] });
    for (const owner of [0, 1] as const) {
      const [main] = buildingsOf(state, owner);
      expect(buildingsOf(state, owner)).toHaveLength(1);
      expect(main!.type).toBe('krontrad');
      expect(main!.hp).toBe(1275);
      expect(isMainBuilding(state, main!)).toBe(true);
      expect(unitsOf(state, owner, 'plockare')).toHaveLength(3);
      expect(unitsOf(state, owner)).toHaveLength(3);
      expect(state.players[owner]!.resources).toEqual({ food: 200, wood: 100 });
    }
  });

  it('is another game than one between bears, on the same land', () => {
    const bears = createGame(4, undefined, undefined, { ai: [] });
    const mixed = createGame(4, undefined, undefined, { ai: [], races: ['ape', 'bear'] });
    expect(checksum(mixed)).not.toBe(checksum(bears));
    expect(mixed.map.terrain).toEqual(bears.map.terrain);
    expect(mixed.map.startPositions).toEqual(bears.map.startPositions);
  });

  it('lets a side build and train what its own race has, and nothing of the others', () => {
    const state = createGame(4, undefined, undefined, {
      ai: [],
      races: ['ape', 'tiger'],
      fog: false,
    });
    for (const side of state.players) side.resources = { food: 2000, wood: 2000 };
    const apes = unitsOf(state, 0).map((unit) => unit.id);
    const tigers = unitsOf(state, 1).map((unit) => unit.id);
    /** A place near a side's start where a house of any race can stand. */
    const site = (player: PlayerId) => {
      const start = state.map.startPositions[player]!;
      for (let dy = -8; dy <= 8; dy++) {
        for (let dx = -8; dx <= 8; dx++) {
          const at = { x: start.x + dx, y: start.y + dy };
          if (canPlaceBuilding(state, 'ide', at.x, at.y)) return at;
        }
      }
      throw new Error('no room near the start');
    };
    const build = (player: PlayerId, unitIds: number[], building: BuildingType) =>
      applyCommand(state, { type: 'build', player, unitIds, building, ...site(player) });
    expect(build(0, apes, 'ide')).toEqual({ ok: false, reason: 'invalid' });
    expect(build(0, apes, 'lya')).toEqual({ ok: false, reason: 'invalid' });
    expect(build(1, tigers, 'tradkoja')).toEqual({ ok: false, reason: 'invalid' });
    expect(build(0, apes, 'tradkoja')).toEqual({ ok: true });
    expect(build(1, tigers, 'lya')).toEqual({ ok: true });
    expect(buildingsOf(state, 0).map((building) => building.type)).toEqual([
      'krontrad',
      'tradkoja',
    ]);

    const [tree] = buildingsOf(state, 0);
    const train = (unit: 'plockare' | 'samlare' | 'strovare') =>
      applyCommand(state, { type: 'train', player: 0, buildingId: tree!.id, unit });
    expect(train('samlare')).toEqual({ ok: false, reason: 'invalid' });
    expect(train('strovare')).toEqual({ ok: false, reason: 'invalid' });
    const food = state.players[0]!.resources.food;
    expect(train('plockare')).toEqual({ ok: true });
    expect(state.players[0]!.resources.food).toBe(food - 40);
    advance(state, Math.ceil(UNIT_DEFS.plockare.trainTime * SECOND) + 2);
    expect(unitsOf(state, 0, 'plockare')).toHaveLength(4);
  });

  it('is lost by the side whose Kronträd falls', () => {
    const state = createGame(4, undefined, undefined, { ai: [], races: ['ape', 'bear'] });
    const start = state.map.startPositions[0]!;
    // A hall of the bears on the apes' side is no main building of theirs.
    const hall = createBuilding(state, 'storide', 0, start.x + 6, start.y - 6);
    expect(isMainBuilding(state, hall)).toBe(false);
    collapse(state, hall);
    tick(state);
    expect(state.winner).toBeNull();
    collapse(
      state,
      buildingsOf(state, 0).find((b) => b.type === 'krontrad')!,
    );
    tick(state);
    expect(state.winner).toBe(1);
  });

  it('a Plockare fills its basket with 12 wood in 9.6 s, where a Samlare takes 10 s for 10', () => {
    // How many steps of chopping it takes to fill the basket, standing by the tree.
    const fill = (race: 'ape' | 'bear', worker: 'plockare' | 'samlare') => {
      const state = createGame(4, undefined, undefined, { ai: [], races: [race, 'bear'] });
      const unit = unitsOf(state, 0, worker)[0]!;
      const { map } = state;
      const tree = map.terrain.findIndex((terrain) => terrain === 'tree');
      applyCommand(state, {
        type: 'gather',
        player: 0,
        unitIds: [unit.id],
        x: tree % map.width,
        y: Math.floor(tree / map.width),
      });
      let chopping = 0;
      for (let i = 0; i < 5 * MINUTE; i++) {
        tick(state);
        if (unit.carryAmount >= UNIT_DEFS[worker].carryCapacity) break;
        if (unit.task.kind === 'gather' && unit.path.length === 0 && unit.carryAmount > 0) {
          chopping++;
        }
      }
      return { carried: unit.carryAmount, chopping };
    };
    const ape = fill('ape', 'plockare');
    const bear = fill('bear', 'samlare');
    expect(ape.carried).toBe(12);
    expect(bear.carried).toBe(10);
    // From the first piece to the last: 11 pieces at 0.8 s, and 9 at 1 s.
    expect(ape.chopping).toBe(11 * 0.8 * SECOND);
    expect(bear.chopping).toBe(9 * SECOND);
  });

  it('one Plockare raises a Trädkoja in 11 s, where one Samlare takes 15 s for an Ide', () => {
    // Steps from the first stroke of the hammer until the building stands.
    const raise = (race: 'ape' | 'bear', building: 'tradkoja' | 'ide') => {
      const state = createGame(4, undefined, undefined, {
        ai: [],
        races: [race, 'bear'],
        fog: false,
      });
      const [worker] = unitsOf(state, 0);
      const start = state.map.startPositions[0]!;
      let at: { x: number; y: number } | undefined;
      for (let dy = -8; dy <= 8 && !at; dy++) {
        for (let dx = -8; dx <= 8 && !at; dx++) {
          const tile = { x: start.x + dx, y: start.y + dy };
          if (canPlaceBuilding(state, building, tile.x, tile.y)) at = tile;
        }
      }
      expect(
        applyCommand(state, { type: 'build', player: 0, unitIds: [worker!.id], building, ...at! }),
      ).toEqual({ ok: true });
      const site = buildingsOf(state, 0).find((b) => b.type === building)!;
      const from = site.hp;
      let working = 0;
      for (let i = 0; i < 2 * MINUTE && !site.complete; i++) {
        tick(state);
        if (site.hp > from) working++;
      }
      expect(site.complete).toBe(true);
      return working;
    };
    expect([raise('ape', 'tradkoja'), raise('bear', 'ide')]).toEqual([11 * SECOND, 15 * SECOND]);
  });

  it('a Stavbroder wins a duel with a Samlare and loses one with a Ramkrigare and with a Glödklo', () => {
    const duel = (other: 'samlare' | 'ramkrigare' | 'glodklo') => {
      const state = createGame(4, undefined, undefined, {
        ai: [],
        races: ['ape', other === 'glodklo' ? 'tiger' : 'bear'],
      });
      const at = { x: 32, y: 32 };
      const brother = createUnit(state, 'stavbroder', 0, at.x, at.y);
      const foe = createUnit(state, other, 1, at.x + 1, at.y);
      applyCommand(state, { type: 'attack', player: 0, unitIds: [brother.id], targetId: foe.id });
      applyCommand(state, { type: 'attack', player: 1, unitIds: [foe.id], targetId: brother.id });
      for (let i = 0; i < 2 * MINUTE && !hasSurrendered(brother) && !hasSurrendered(foe); i++) {
        tick(state);
      }
      return hasSurrendered(foe) ? 'ape' : 'other';
    };
    expect(duel('samlare')).toBe('ape');
    // The apes are the worst hand to hand: 8 a strike against 100 life and
    // 1 in armour takes 15 strikes, and the bear needs 8 of 10.
    expect(duel('ramkrigare')).toBe('other');
    expect(duel('glodklo')).toBe('other');
  });

  it('a Slungare slings stones: what flies from it is a stone that takes 7', () => {
    const state = createGame(4, undefined, undefined, {
      ai: [],
      races: ['ape', 'bear'],
      fog: false,
    });
    const slinger = createUnit(state, 'slungare', 0, 30, 32);
    const bear = createUnit(state, 'ramkrigare', 1, 35, 32);
    bear.task = { kind: 'idle' };
    applyCommand(state, { type: 'attack', player: 0, unitIds: [slinger.id], targetId: bear.id });
    let kind: string | undefined;
    for (let i = 0; i < 5 * SECOND && bear.hp === UNIT_DEFS.ramkrigare.hp; i++) {
      tick(state);
      kind ??= state.projectiles[0]?.kind;
    }
    expect(kind).toBe('stone');
    // 7 less the bear's 1 in armour.
    expect(bear.hp).toBe(UNIT_DEFS.ramkrigare.hp - 6);
  });
});

describe('the computer player as apes', () => {
  it('builds a base and an army of the apes’ own things, and attacks', () => {
    const state = createGame(1, undefined, undefined, {
      ai: [0, 1],
      races: ['ape', 'bear'],
      fog: false,
    });
    const seen: [Set<string>, Set<string>] = [new Set(), new Set()];
    while (state.winner === null && state.tick < 12 * MINUTE) {
      advance(state, 20);
      for (const entity of state.entities) {
        if (entity.owner === 0 || entity.owner === 1) seen[entity.owner].add(entity.type);
      }
    }
    expect([...seen[0]]).toEqual(
      expect.arrayContaining([
        'krontrad',
        'tradkoja',
        'stavgard',
        'slungplan',
        'plockare',
        'stavbroder',
        'slungare',
      ]),
    );
    const apes = new Set<string>([...RACES.ape.units, ...RACES.ape.buildings]);
    const bears = new Set<string>([...RACES.bear.units, ...RACES.bear.buildings]);
    expect([...seen[0]].filter((type) => !apes.has(type))).toEqual([]);
    expect([...seen[1]].filter((type) => !bears.has(type))).toEqual([]);
    expect(state.players[0]!.ai!.waveTicks.length).toBeGreaterThan(0);
  });

  it.each([[['ape', 'bear']], [['tiger', 'ape']], [['ape', 'ape']]] as const)(
    'plays the same match twice with the same seed: %j',
    (races) => {
      const play = () => {
        const state = createGame(7, undefined, undefined, { ai: [0, 1], races, fog: false });
        advance(state, 6 * MINUTE);
        return checksum(state);
      };
      expect(play()).toBe(play());
    },
  );
});

describe('scripted players as apes', () => {
  it('have a base of the apes’ buildings and give orders of every kind', () => {
    const state = prepared(3, ['ape', 'ape']);
    const types = new Set(buildingsOf(state, 0).map((building) => building.type));
    expect([...types].sort()).toEqual(
      [
        'krontrad',
        'tradkoja',
        'stavgard',
        'silversmedja',
        'notlund',
        'slungplan',
        'byteskoja',
        'salvkoja',
      ].sort(),
    );
    expect(unitsOf(state, 0, 'stavbroder').length).toBeGreaterThan(0);
    expect(unitsOf(state, 0, 'slungare').length).toBeGreaterThan(0);

    const rng = createRng(99);
    const carriedOut = new Set<string>();
    for (let step = 0; step < 4 * MINUTE && state.winner === null; step++) {
      if (step % 10 === 0) {
        for (const player of [0, 1] as const) {
          const command = scriptedOrder(state, rng, player);
          if (command && applyCommand(state, command).ok) carriedOut.add(command.type);
        }
      }
      tick(state);
    }
    expect([...carriedOut].sort()).toEqual(
      expect.arrayContaining([
        'build',
        'buildLine',
        'gather',
        'move',
        'research',
        'trade',
        'train',
      ]),
    );
    // Nothing of the others has come into a match between apes.
    const apes = new Set<string>([...RACES.ape.units, ...RACES.ape.buildings]);
    const foreign = state.entities.filter(
      (entity) => (isUnit(entity) || isBuilding(entity)) && !apes.has(entity.type),
    );
    expect(foreign.map((entity) => entity.type)).toEqual([]);
  });

  it('with bears and with tigers, the scripted match is the one it was before there were apes', () => {
    expect(checksum(prepared(3))).toBe(checksum(prepared(3, ['bear', 'bear'])));
  });
});
