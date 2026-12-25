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

const MINUTE = 60 * SIM_CONFIG.ticksPerSecond;

/** The buildings of the tigers, and the building of the bears each of them is. */
const COUNTERPARTS: [BuildingType, BuildingType][] = [
  ['glodhov', 'storide'],
  ['djungelgomma', 'visthus'],
  ['klohall', 'krigshall'],
  ['lya', 'ide'],
  ['fruktlund', 'odling'],
  ['fiskebrygga', 'fiskehytta'],
  ['bambutorn', 'vakttorn'],
  ['glodhard', 'smedja'],
  ['kastgard', 'kastbana'],
  ['bambuvall', 'palissad'],
  ['bambuport', 'port'],
  ['balsamhydda', 'ortstuga'],
  ['bytestalt', 'bytesbod'],
];

const buildingsOf = (state: GameState, owner: PlayerId) =>
  state.entities.filter((e): e is Building => isBuilding(e) && e.owner === owner);
const unitsOf = (state: GameState, owner: PlayerId, type?: string) =>
  state.entities.filter(
    (e): e is Unit =>
      isUnit(e) && e.owner === owner && (!type || e.type === type) && !hasSurrendered(e),
  );

describe('the units of the tigers', () => {
  const { strovare, glodklo, gnistkastare } = UNIT_DEFS;
  const { samlare, ramkrigare, ramkastare } = UNIT_DEFS;

  it('Strövare: a worker of 30 life at 3.0 tiles a second, who strikes for 3', () => {
    expect(strovare.hp).toBe(30);
    expect(strovare.speed).toBe(3.0);
    expect(strovare.damage).toBe(3);
    // Faster and frailer than the bears' worker, and otherwise the same.
    expect(strovare.speed).toBeGreaterThan(samlare.speed);
    expect(strovare.hp).toBeLessThan(samlare.hp);
    expect({ ...strovare, hp: 0, speed: 0, builds: [] }).toEqual({
      ...samlare,
      hp: 0,
      speed: 0,
      builds: [],
    });
  });

  it('Glödklo: 70 life at 2.9 tiles a second, 13 a strike every second and no armour', () => {
    expect(glodklo.hp).toBe(70);
    expect(glodklo.speed).toBe(2.9);
    expect(glodklo.damage).toBe(13);
    expect(glodklo.attackCooldown).toBe(1.0);
    expect(glodklo.armor).toBe(0);
    // It strikes harder a second than the bears' soldier, and stands for less.
    expect(glodklo.damage / glodklo.attackCooldown).toBeGreaterThan(
      ramkrigare.damage / ramkrigare.attackCooldown,
    );
    expect(glodklo.hp).toBeLessThan(ramkrigare.hp);
    expect(glodklo.cost).toEqual(ramkrigare.cost);
    expect(glodklo.trainTime).toBe(ramkrigare.trainTime);
  });

  it('Gnistkastare: 50 life at 2.6 tiles a second, throws for 9 from 6 tiles', () => {
    expect(gnistkastare.hp).toBe(50);
    expect(gnistkastare.speed).toBe(2.6);
    expect(gnistkastare.ranged!.damage).toBe(9);
    expect(gnistkastare.ranged!.range).toBe(6);
    // It hits harder than the bears' thrower, from a tile nearer, and is frailer.
    expect(gnistkastare.ranged!.damage).toBeGreaterThan(ramkastare.ranged!.damage);
    expect(gnistkastare.ranged!.range).toBe(ramkastare.ranged!.range - 1);
    expect(gnistkastare.hp).toBeLessThan(ramkastare.hp);
    // What the balance of phase R1b rests on: it stands seven throws of the
    // bears' thrower (six with the 45 life it began with), and still five
    // strikes of their soldier.
    const blows = (damage: number) => Math.ceil(gnistkastare.hp / (damage - gnistkastare.armor));
    expect(blows(ramkastare.ranged!.damage)).toBe(7);
    expect(blows(ramkrigare.damage)).toBe(5);
    expect(gnistkastare.speed).toBeGreaterThan(ramkastare.speed);
    expect({ ...gnistkastare, hp: 0, speed: 0, ranged: undefined }).toEqual({
      ...ramkastare,
      hp: 0,
      speed: 0,
      ranged: undefined,
    });
    expect({ ...gnistkastare.ranged!, damage: 0, range: 0 }).toEqual({
      ...ramkastare.ranged!,
      damage: 0,
      range: 0,
    });
    expect(gnistkastare.cost).toEqual(ramkastare.cost);
    // It still sees as far as it throws.
    expect(gnistkastare.sight).toBeGreaterThanOrEqual(gnistkastare.ranged!.range);
  });

  it('cost what the bears’ units cost, and take as long to train', () => {
    const pairs = [
      [strovare, samlare],
      [glodklo, ramkrigare],
      [gnistkastare, ramkastare],
    ] as const;
    for (const [tiger, bear] of pairs) {
      expect(tiger.cost).toEqual(bear.cost);
      expect(tiger.trainTime).toBe(bear.trainTime);
    }
  });

  it('only the Strövare builds, and it builds the buildings of the tigers', () => {
    const buildable = RACES.tiger.buildings.filter((type) => BUILDING_DEFS[type].buildTime > 0);
    expect([...strovare.builds].sort()).toEqual([...buildable].sort());
    expect(glodklo.builds).toEqual([]);
    expect(gnistkastare.builds).toEqual([]);
  });
});

describe('the buildings of the tigers', () => {
  it('are thirteen, one for each building of the bears', () => {
    expect(COUNTERPARTS.map(([tiger]) => tiger).sort()).toEqual([...RACES.tiger.buildings].sort());
    expect(COUNTERPARTS.map(([, bear]) => bear).sort()).toEqual([...RACES.bear.buildings].sort());
  });

  it.each(COUNTERPARTS)(
    '%s: three quarters of the life of the %s, and the same in all else but how well it defends',
    (tiger, bear) => {
      const mine = BUILDING_DEFS[tiger];
      const theirs = BUILDING_DEFS[bear];
      expect(mine.hp).toBe(Math.round(theirs.hp * 0.75));
      // What it trains and replaces are the tigers' own. How hard a tower
      // shoots and how fast a hut heals are told apart below: the bears are
      // the better at defence. The rest is the same.
      const rest = (def: typeof mine) => ({
        ...def,
        hp: 0,
        trains: [],
        replaces: undefined,
        attack: def.attack && { ...def.attack, damage: 0 },
        heals: def.heals && { ...def.heals, hpPerSecond: 0 },
      });
      expect(rest(mine)).toEqual(rest(theirs));
      expect(mine.trains).toHaveLength(theirs.trains.length);
    },
  );

  it('defend less well than the bears`: the tower takes 9 a shot to their 10, the hut heals 2 a second to their 3', () => {
    expect(BUILDING_DEFS.bambutorn.attack!.damage).toBe(9);
    expect(BUILDING_DEFS.vakttorn.attack!.damage).toBe(10);
    expect(BUILDING_DEFS.balsamhydda.heals!.hpPerSecond).toBe(2);
    expect(BUILDING_DEFS.ortstuga.heals!.hpPerSecond).toBe(3);
  });

  it('have names and descriptions of their own, and so have the units', () => {
    const names = new Set<string>();
    for (const type of [...RACES.tiger.buildings, ...RACES.bear.buildings]) {
      names.add(STRINGS.buildings[type]);
    }
    expect(names.size).toBe(26);
    for (const type of RACES.tiger.units) {
      expect(STRINGS.units[type]).not.toBe('');
      expect(STRINGS.unitInfo[type]).not.toBe('');
    }
    expect(STRINGS.races.tiger).toEqual({ clan: 'Glödklorna', animal: 'Tigrar' });
    expect(STRINGS.races.bear).toEqual({ clan: 'Järnramarna', animal: 'Björnar' });
  });
});

describe('the upgrades', () => {
  it('are the same five for the tigers, and name their units and buildings', () => {
    expect(BUILDING_DEFS.glodhard.researches).toEqual(UPGRADE_TYPES);
    const named = (type: (typeof UPGRADE_TYPES)[number]): readonly string[] => {
      const def = UPGRADE_DEFS[type];
      return 'units' in def ? def.units : def.buildings;
    };
    expect(named('weapons')).toEqual(expect.arrayContaining(['glodklo', 'gnistkastare']));
    expect(named('weapons')).not.toContain('strovare');
    expect(named('armor')).toEqual(expect.arrayContaining(['strovare', 'glodklo', 'gnistkastare']));
    expect(named('gathering')).toContain('strovare');
    expect(named('stoneWalls')).toEqual(expect.arrayContaining(['bambuvall', 'bambuport']));
    expect(named('stoneTowers')).toContain('bambutorn');
  });

  it('make the tigers’ soldiers strike harder and stand for more, as they do the bears’', () => {
    const state = createGame(1, undefined, undefined, { ai: [], races: ['tiger', 'bear'] });
    const claw = createUnit(state, 'glodklo', 0, 10, 10);
    const spark = createUnit(state, 'gnistkastare', 0, 11, 10);
    const bear = createUnit(state, 'ramkrigare', 1, 12, 10);
    expect(unitDamage(state, claw)).toBe(13);
    expect(throwDamage(state, spark)).toBe(9);
    expect(unitArmor(state, claw)).toBe(0);
    const before = unitDamage(state, bear);
    state.players[0]!.upgrades = { ...noUpgrades(), weapons: 2, armor: 2 };
    const weapons = UPGRADE_DEFS.weapons;
    const armor = UPGRADE_DEFS.armor;
    if (!('units' in weapons) || !('units' in armor)) throw new Error('unit upgrades');
    const more = weapons.levels[0]!.bonus + weapons.levels[1]!.bonus;
    expect(unitDamage(state, claw)).toBe(13 + more);
    expect(throwDamage(state, spark)).toBe(9 + more);
    expect(unitArmor(state, claw)).toBe(armor.levels[0]!.bonus + armor.levels[1]!.bonus);
    // The other side's soldiers are as they were.
    expect(unitDamage(state, bear)).toBe(before);
  });

  it('Stenmur and Stentorn do for bamboo what they do for timber', () => {
    const stone = { ...noUpgrades(), stoneWalls: 1, stoneTowers: 1 };
    expect(buildingMaxHp(stone, 'bambuvall')).toBe(2 * 188);
    expect(buildingMaxHp(stone, 'bambuport')).toBe(2 * 300);
    // The tower's life is three quarters of the bears' stone tower's.
    expect(buildingMaxHp(stone, 'bambutorn')).toBe(600);
    expect(buildingMaxHp(stone, 'bambutorn')).toBe(0.75 * buildingMaxHp(stone, 'vakttorn'));
    // In stone it reaches as far as the bears' and takes 12 a shot to their 14.
    expect(attackOf(stone, 'bambutorn')).toEqual({ ...attackOf(stone, 'vakttorn')!, damage: 12 });
    expect(attackOf(stone, 'vakttorn')!.damage).toBe(14);
  });
});

describe('a match with tigers in it', () => {
  it('starts each side with the Glödhov and three Strövare of the tigers', () => {
    const state = createGame(4, undefined, undefined, { ai: [], races: ['tiger', 'tiger'] });
    for (const owner of [0, 1] as const) {
      const [main] = buildingsOf(state, owner);
      expect(buildingsOf(state, owner)).toHaveLength(1);
      expect(main!.type).toBe('glodhov');
      expect(main!.hp).toBe(1125);
      expect(isMainBuilding(state, main!)).toBe(true);
      expect(unitsOf(state, owner, 'strovare')).toHaveLength(3);
      expect(unitsOf(state, owner)).toHaveLength(3);
      expect(state.players[owner]!.resources).toEqual({ food: 200, wood: 100 });
    }
  });

  it('is another game than one between bears, on the same land', () => {
    const bears = createGame(4, undefined, undefined, { ai: [] });
    const mixed = createGame(4, undefined, undefined, { ai: [], races: ['tiger', 'bear'] });
    expect(checksum(mixed)).not.toBe(checksum(bears));
    expect(mixed.map.terrain).toEqual(bears.map.terrain);
    expect(mixed.map.startPositions).toEqual(bears.map.startPositions);
  });

  it('lets a side build and train what its own race has, and nothing of the other', () => {
    const state = createGame(4, undefined, undefined, {
      ai: [],
      races: ['tiger', 'bear'],
      fog: false,
    });
    for (const side of state.players) side.resources = { food: 2000, wood: 2000 };
    const tigers = unitsOf(state, 0).map((unit) => unit.id);
    const bears = unitsOf(state, 1).map((unit) => unit.id);
    /** A place near a side's start where a house of either race can stand. */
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
    expect(build(0, tigers, 'ide')).toEqual({ ok: false, reason: 'invalid' });
    expect(build(1, bears, 'lya')).toEqual({ ok: false, reason: 'invalid' });
    expect(build(0, tigers, 'lya')).toEqual({ ok: true });
    expect(build(1, bears, 'ide')).toEqual({ ok: true });
    expect(buildingsOf(state, 0).map((building) => building.type)).toEqual(['glodhov', 'lya']);

    const [hov] = buildingsOf(state, 0);
    const train = (unit: 'strovare' | 'samlare') =>
      applyCommand(state, { type: 'train', player: 0, buildingId: hov!.id, unit });
    expect(train('samlare')).toEqual({ ok: false, reason: 'invalid' });
    expect(train('strovare')).toEqual({ ok: true });
    advance(state, Math.ceil(UNIT_DEFS.strovare.trainTime * SIM_CONFIG.ticksPerSecond) + 2);
    expect(unitsOf(state, 0, 'strovare')).toHaveLength(4);
  });

  it('is lost by the side whose Glödhov falls', () => {
    const state = createGame(4, undefined, undefined, { ai: [], races: ['tiger', 'bear'] });
    const start = state.map.startPositions[0]!;
    // A hall of the bears on the tigers' side is no main building of theirs.
    const hall = createBuilding(state, 'storide', 0, start.x + 6, start.y - 6);
    expect(isMainBuilding(state, hall)).toBe(false);
    collapse(state, hall);
    tick(state);
    expect(state.winner).toBeNull();
    collapse(
      state,
      buildingsOf(state, 0).find((b) => b.type === 'glodhov')!,
    );
    tick(state);
    expect(state.winner).toBe(1);
  });

  it('a Glödklo wins a duel with a Samlare and loses one with a Ramkrigare', () => {
    const duel = (other: 'samlare' | 'ramkrigare') => {
      const state = createGame(4, undefined, undefined, { ai: [], races: ['tiger', 'bear'] });
      const at = { x: 32, y: 32 };
      const claw = createUnit(state, 'glodklo', 0, at.x, at.y);
      const bear = createUnit(state, other, 1, at.x + 1, at.y);
      applyCommand(state, { type: 'attack', player: 0, unitIds: [claw.id], targetId: bear.id });
      applyCommand(state, { type: 'attack', player: 1, unitIds: [bear.id], targetId: claw.id });
      for (let i = 0; i < 2 * MINUTE && !hasSurrendered(claw) && !hasSurrendered(bear); i++) {
        tick(state);
      }
      return hasSurrendered(bear) ? 'tiger' : 'bear';
    };
    expect(duel('samlare')).toBe('tiger');
    // 13 a second against 1 in armour and 100 life takes 9 strikes; the bear
    // needs 7 strikes of 10, one every 1.2 s.
    expect(duel('ramkrigare')).toBe('bear');
  });
});

describe('the computer player as tigers', () => {
  it('builds a base and an army of the tigers’ own things, and attacks', () => {
    const state = createGame(1, undefined, undefined, {
      ai: [0, 1],
      races: ['tiger', 'bear'],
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
        'glodhov',
        'lya',
        'klohall',
        'kastgard',
        'strovare',
        'glodklo',
        'gnistkastare',
      ]),
    );
    const tigers = new Set<string>([...RACES.tiger.units, ...RACES.tiger.buildings]);
    const bears = new Set<string>([...RACES.bear.units, ...RACES.bear.buildings]);
    expect([...seen[0]].filter((type) => !tigers.has(type))).toEqual([]);
    expect([...seen[1]].filter((type) => !bears.has(type))).toEqual([]);
    expect(state.players[0]!.ai!.waveTicks.length).toBeGreaterThan(0);
  });

  it.each([[['tiger', 'bear']], [['bear', 'tiger']], [['tiger', 'tiger']]] as const)(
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

describe('scripted players as tigers', () => {
  it('have a base of the tigers’ buildings and give orders of every kind', () => {
    const state = prepared(3, ['tiger', 'tiger']);
    const types = new Set(buildingsOf(state, 0).map((building) => building.type));
    expect([...types].sort()).toEqual(
      [
        'glodhov',
        'lya',
        'klohall',
        'glodhard',
        'fruktlund',
        'kastgard',
        'bytestalt',
        'balsamhydda',
      ].sort(),
    );
    expect(unitsOf(state, 0, 'glodklo').length).toBeGreaterThan(0);
    expect(unitsOf(state, 0, 'gnistkastare').length).toBeGreaterThan(0);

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
    // Nothing of the bears has come into a match between tigers.
    const tigers = new Set<string>([...RACES.tiger.units, ...RACES.tiger.buildings]);
    const foreign = state.entities.filter(
      (entity) => (isUnit(entity) || isBuilding(entity)) && !tigers.has(entity.type),
    );
    expect(foreign.map((entity) => entity.type)).toEqual([]);
  });

  it('with bears, the scripted match is the one it was before there were tigers', () => {
    // The scripted bears pick among the bears' types only.
    expect(checksum(prepared(3))).toBe(checksum(prepared(3, ['bear', 'bear'])));
  });
});
