import { describe, expect, it } from 'vitest';
import { BUILDING_DEFS, type BuildingType } from './buildings';
import { buildingTypesOf, DEFAULT_RACE, RACE_NAMES, RACES, toRaceName, unitTypesOf } from './races';
import { START_CONFIG } from './setup';
import { UNIT_DEFS, type UnitType } from './units';

const ALL_UNITS = Object.keys(UNIT_DEFS) as UnitType[];
const ALL_BUILDINGS = Object.keys(BUILDING_DEFS) as BuildingType[];

describe('the races', () => {
  it('are the bears, the tigers and the apes; the bears have the start the game has always had', () => {
    expect(RACE_NAMES).toEqual(['bear', 'tiger', 'ape']);
    expect(Object.keys(RACES)).toEqual([...RACE_NAMES]);
    expect(DEFAULT_RACE).toBe('bear');
    expect(RACES.bear.start).toBe(START_CONFIG);
    expect(RACES.bear.start).toEqual({
      building: 'storide',
      units: [{ type: 'samlare', count: 3 }],
      resources: { food: 200, wood: 100 },
    });
  });

  it.each(RACE_NAMES)('%s: starts with a building and units of its own', (name) => {
    const race = RACES[name];
    expect(race.buildings).toContain(race.start.building);
    for (const { type, count } of race.start.units) {
      expect(race.units, type).toContain(type);
      expect(count).toBeGreaterThan(0);
    }
    // The main building is not one that can be built again.
    expect(BUILDING_DEFS[race.start.building].buildTime).toBe(0);
  });

  it.each(RACE_NAMES)('%s: lists nothing twice', (name) => {
    const race = RACES[name];
    expect(new Set(race.units).size).toBe(race.units.length);
    expect(new Set(race.buildings).size).toBe(race.buildings.length);
  });

  it.each(RACE_NAMES)(
    '%s: its units build only its buildings, and its buildings train only its units',
    (name) => {
      const race = RACES[name];
      for (const unit of race.units) {
        for (const building of UNIT_DEFS[unit].builds) {
          expect(race.buildings, `${unit} builds ${building}`).toContain(building);
        }
      }
      for (const building of race.buildings) {
        for (const unit of BUILDING_DEFS[building].trains) {
          expect(race.units, `${building} trains ${unit}`).toContain(unit);
        }
      }
    },
  );

  it.each(RACE_NAMES)(
    '%s: everything it lists can be had: from the start, by building or by training',
    (name) => {
      const race = RACES[name];
      // What the start gives, and then whatever that can build and train, until nothing is added.
      const units = new Set<UnitType>(race.start.units.map((entry) => entry.type));
      const buildings = new Set<BuildingType>([race.start.building]);
      for (let before = -1; before !== units.size + buildings.size;) {
        before = units.size + buildings.size;
        for (const unit of units) UNIT_DEFS[unit].builds.forEach((b) => buildings.add(b));
        for (const building of buildings)
          BUILDING_DEFS[building].trains.forEach((u) => units.add(u));
      }
      expect([...units].sort()).toEqual([...race.units].sort());
      expect([...buildings].sort()).toEqual([...race.buildings].sort());
    },
  );

  it('between them have every unit and building there is, each in one race', () => {
    const units = RACE_NAMES.flatMap((name) => RACES[name].units);
    const buildings = RACE_NAMES.flatMap((name) => RACES[name].buildings);
    expect([...units].sort()).toEqual([...ALL_UNITS].sort());
    expect([...buildings].sort()).toEqual([...ALL_BUILDINGS].sort());
  });
});

describe('unitTypesOf and buildingTypesOf', () => {
  it('give the types of the races of a match, each once', () => {
    expect(unitTypesOf(['bear', 'bear'])).toEqual(RACES.bear.units);
    expect(buildingTypesOf(['bear', 'bear'])).toEqual(RACES.bear.buildings);
    expect(unitTypesOf([])).toEqual([]);
    expect(buildingTypesOf([])).toEqual([]);
  });
});

describe('toRaceName', () => {
  it('knows the names of the races and nothing else', () => {
    for (const name of RACE_NAMES) expect(toRaceName(name)).toBe(name);
    expect(toRaceName('Bear')).toBeUndefined();
    expect(toRaceName('constructor')).toBeUndefined();
    expect(toRaceName('')).toBeUndefined();
    expect(toRaceName(null)).toBeUndefined();
    expect(toRaceName(undefined)).toBeUndefined();
  });
});
