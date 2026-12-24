import { describe, expect, it } from 'vitest';
import { MAP_GEN_CONFIG } from './map';
import { DEFAULT_MAP, MAP_NAMES, MAPS, toMapName } from './maps';
import { STRINGS } from './strings';

describe('the maps', () => {
  it('are four, and the usual one is the map the game has always had', () => {
    expect(MAP_NAMES).toEqual(['granheden', 'vindstappen', 'barnstensdjungeln', 'dimsjoarna']);
    expect(Object.keys(MAPS)).toEqual([...MAP_NAMES]);
    expect(DEFAULT_MAP).toBe('granheden');
    // The very same values: every seed gives the map it gave before there was a choice.
    expect(MAPS.granheden).toBe(MAP_GEN_CONFIG);
  });

  it('differ only in what grows and lies on them: the start is the same on all', () => {
    const { forests, berryPatches, rocks, lakes, ...start } = MAP_GEN_CONFIG;
    for (const name of MAP_NAMES) {
      expect(MAPS[name], name).toMatchObject(start);
    }
    expect([forests, berryPatches, rocks, lakes]).toHaveLength(4);
  });

  it('each have a name and a few words of their own', () => {
    const names = MAP_NAMES.map((name) => STRINGS.maps[name].name);
    const descriptions = MAP_NAMES.map((name) => STRINGS.maps[name].description);
    expect(new Set(names).size).toBe(MAP_NAMES.length);
    expect(new Set(descriptions).size).toBe(MAP_NAMES.length);
    for (const text of [...names, ...descriptions]) expect(text.length).toBeGreaterThan(0);
  });
});

describe('toMapName', () => {
  it('knows the names of the maps and nothing else', () => {
    for (const name of MAP_NAMES) expect(toMapName(name)).toBe(name);
    expect(toMapName('Granheden')).toBeUndefined();
    expect(toMapName('toString')).toBeUndefined();
    expect(toMapName('')).toBeUndefined();
    expect(toMapName(null)).toBeUndefined();
    expect(toMapName(undefined)).toBeUndefined();
  });
});
