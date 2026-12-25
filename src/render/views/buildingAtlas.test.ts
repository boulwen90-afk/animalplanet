import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { BUILDING_DEFS, type BuildingType } from '../../data/buildings';
import { MAP_CONFIG } from '../../data/map';
import { isBuildingUpgrade, UPGRADE_DEFS, UPGRADE_TYPES } from '../../data/upgrades';
import { UI_CONFIG } from '../../data/ui';
import { noUpgrades } from '../../sim/upgrades';
import { BUILDING_ART } from '../buildings/buildings';
import { SHADOW_FRAME, frameOf, lookVariant, wallVariant } from '../buildings/stage';
import { reachRing } from './visuals';

interface Atlas {
  frames: Record<
    string,
    { anchor: { x: number; y: number }; sourceSize: { w: number; h: number } }
  >;
  meta: {
    stages: string[];
    building: {
      gameBuilding: string;
      sizeClass: string;
      footprint: number;
      roofHeight: number;
      minRoofHeight: number;
    };
  };
}

/** A building atlas as built by `npm run build:characters`. */
const read = (name: string) =>
  JSON.parse(readFileSync(`assets/buildings/${name}/${name}.json`, 'utf8')) as Atlas;

/** The buildings of the bears, the tigers and the apes, and the lowest roof the size standard allows, in tile widths. */
const BUILDINGS: { name: string; building: BuildingType; sizeClass: string; tileWidths: number }[] =
  [
    // A field is ground, not a house: the standard asks no height of it.
    { name: 'bear_field', building: 'odling', sizeClass: 'plot', tileWidths: 0 },
    { name: 'bear_den', building: 'ide', sizeClass: 'small', tileWidths: 1.0 },
    { name: 'bear_fishery', building: 'fiskehytta', sizeClass: 'small', tileWidths: 1.0 },
    { name: 'bear_storage', building: 'visthus', sizeClass: 'small', tileWidths: 1.0 },
    { name: 'bear_forge', building: 'smedja', sizeClass: 'small', tileWidths: 1.0 },
    { name: 'bear_range', building: 'kastbana', sizeClass: 'small', tileWidths: 1.0 },
    { name: 'bear_herbhut', building: 'ortstuga', sizeClass: 'small', tileWidths: 1.0 },
    { name: 'bear_trade', building: 'bytesbod', sizeClass: 'small', tileWidths: 1.0 },
    { name: 'bear_barracks', building: 'krigshall', sizeClass: 'large', tileWidths: 1.4 },
    { name: 'bear_main', building: 'storide', sizeClass: 'main', tileWidths: 1.8 },
    // The tigers' buildings have the shapes of the bears', in the tigers' colours.
    { name: 'tiger_field', building: 'fruktlund', sizeClass: 'plot', tileWidths: 0 },
    { name: 'tiger_den', building: 'lya', sizeClass: 'small', tileWidths: 1.0 },
    { name: 'tiger_fishery', building: 'fiskebrygga', sizeClass: 'small', tileWidths: 1.0 },
    { name: 'tiger_storage', building: 'djungelgomma', sizeClass: 'small', tileWidths: 1.0 },
    { name: 'tiger_forge', building: 'glodhard', sizeClass: 'small', tileWidths: 1.0 },
    { name: 'tiger_range', building: 'kastgard', sizeClass: 'small', tileWidths: 1.0 },
    { name: 'tiger_herbhut', building: 'balsamhydda', sizeClass: 'small', tileWidths: 1.0 },
    { name: 'tiger_trade', building: 'bytestalt', sizeClass: 'small', tileWidths: 1.0 },
    { name: 'tiger_barracks', building: 'klohall', sizeClass: 'large', tileWidths: 1.4 },
    { name: 'tiger_main', building: 'glodhov', sizeClass: 'main', tileWidths: 1.8 },
    // The apes' buildings have the shapes of the bears' too, in the apes' colours.
    { name: 'ape_field', building: 'notlund', sizeClass: 'plot', tileWidths: 0 },
    { name: 'ape_den', building: 'tradkoja', sizeClass: 'small', tileWidths: 1.0 },
    { name: 'ape_fishery', building: 'nathydda', sizeClass: 'small', tileWidths: 1.0 },
    { name: 'ape_storage', building: 'korgloft', sizeClass: 'small', tileWidths: 1.0 },
    { name: 'ape_forge', building: 'silversmedja', sizeClass: 'small', tileWidths: 1.0 },
    { name: 'ape_range', building: 'slungplan', sizeClass: 'small', tileWidths: 1.0 },
    { name: 'ape_herbhut', building: 'salvkoja', sizeClass: 'small', tileWidths: 1.0 },
    { name: 'ape_trade', building: 'byteskoja', sizeClass: 'small', tileWidths: 1.0 },
    { name: 'ape_barracks', building: 'stavgard', sizeClass: 'large', tileWidths: 1.4 },
    { name: 'ape_main', building: 'krontrad', sizeClass: 'main', tileWidths: 1.8 },
  ];

describe.each(BUILDINGS)('the $name atlas', ({ name, building, sizeClass, tileWidths }) => {
  const atlas = read(name);

  it('is built for the building in the game, on a footprint of the same size', () => {
    expect(atlas.meta.building.gameBuilding).toBe(building);
    expect(atlas.meta.building.footprint).toBe(BUILDING_DEFS[building].size);
  });

  it(`follows the size standard: a ${sizeClass} building is at least ${tileWidths} tile widths tall`, () => {
    expect(atlas.meta.building.sizeClass).toBe(sizeClass);
    expect(atlas.meta.building.minRoofHeight / MAP_CONFIG.tileWidth).toBeCloseTo(tileWidths, 2);
    expect(atlas.meta.building.roofHeight).toBeGreaterThanOrEqual(
      atlas.meta.building.minRoofHeight,
    );
  });

  it('has a picture of each stage and of its shadow, all standing on the same point', () => {
    expect(atlas.meta.stages).toEqual(['construction_1', 'construction_2', 'complete']);
    for (const frame of [...atlas.meta.stages, 'shadow']) {
      expect(atlas.frames[frame], frame).toBeDefined();
    }
    const anchors = new Set(Object.values(atlas.frames).map((f) => `${f.anchor.x},${f.anchor.y}`));
    expect(anchors.size).toBe(1);
  });
});

/** The pieces of wall: each comes in variants, with a set of pictures for each. */
const WALLS: { name: string; building: BuildingType; variants: string[] }[] = [
  { name: 'bear_wall', building: 'palissad', variants: ['x', 'y', 'block'] },
  { name: 'bear_gate', building: 'port', variants: ['x', 'y'] },
  { name: 'tiger_wall', building: 'bambuvall', variants: ['x', 'y', 'block'] },
  { name: 'tiger_gate', building: 'bambuport', variants: ['x', 'y'] },
  { name: 'ape_wall', building: 'flatverk', variants: ['x', 'y', 'block'] },
  { name: 'ape_gate', building: 'flatport', variants: ['x', 'y'] },
];

describe.each(WALLS)('the $name atlas', ({ name, building, variants }) => {
  const atlas = read(name) as Atlas & { meta: { variants: string[]; looks: string[] } };

  it('is built for the piece of wall in the game, on one tile', () => {
    expect(atlas.meta.building.gameBuilding).toBe(building);
    expect(atlas.meta.building.footprint).toBe(1);
    expect(BUILDING_DEFS[building].size).toBe(1);
    expect(BUILDING_DEFS[building].wall).toBeDefined();
  });

  it('follows the size standard: a piece of wall is at least 0.45 tile widths tall', () => {
    expect(atlas.meta.building.sizeClass).toBe('wall');
    expect(atlas.meta.building.minRoofHeight / MAP_CONFIG.tileWidth).toBeCloseTo(0.45, 2);
    expect(atlas.meta.building.roofHeight).toBeGreaterThanOrEqual(
      atlas.meta.building.minRoofHeight,
    );
  });

  it('has a picture of each stage and a shadow for every variant the game asks for', () => {
    expect(atlas.meta.variants).toEqual(variants);
    for (const variant of variants) {
      for (const stage of [...atlas.meta.stages, SHADOW_FRAME] as const) {
        const frame = frameOf(stage as Parameters<typeof frameOf>[0], variant);
        expect(atlas.frames[frame], frame).toBeDefined();
      }
    }
    // The same set once more for each look an upgrade gives it: see below.
    expect(Object.keys(atlas.frames)).toHaveLength(
      variants.length * 4 * (1 + atlas.meta.looks.length),
    );
    const anchors = new Set(Object.values(atlas.frames).map((f) => `${f.anchor.x},${f.anchor.y}`));
    expect(anchors.size).toBe(1);
  });

  it('has every variant the game can pick for it', () => {
    const kind = BUILDING_DEFS[building].wall!;
    for (const alongX of [true, false]) {
      for (const alongY of [true, false]) {
        expect(variants).toContain(wallVariant(kind, alongX, alongY));
      }
    }
  });
});

/** The pictures of the buildings an upgrade gives another look, and the variants each comes in. */
const FORTIFIED: { name: string; building: BuildingType; variants: (string | undefined)[] }[] = [
  { name: 'bear_wall', building: 'palissad', variants: ['x', 'y', 'block'] },
  { name: 'bear_gate', building: 'port', variants: ['x', 'y'] },
  { name: 'bear_tower', building: 'vakttorn', variants: [undefined] },
];

describe.each(FORTIFIED)('the $name atlas in stone', ({ name, building, variants }) => {
  const atlas = read(name) as Atlas & { meta: { variants: string[]; looks: string[] } };
  type Frame = Parameters<typeof frameOf>[0];

  it('has pictures of the look the upgrade for the building gives it', () => {
    const looks = UPGRADE_TYPES.map((type) => UPGRADE_DEFS[type])
      .filter(isBuildingUpgrade)
      .filter((def) => def.buildings.includes(building))
      .map((def) => def.look);
    expect(looks).toEqual(['stone']);
    expect(atlas.meta.looks).toEqual(looks);
    expect(atlas.meta.building.gameBuilding).toBe(building);
  });

  it('has a picture of each stage and a shadow in stone for every variant, on the same point', () => {
    for (const variant of variants) {
      const inStone = lookVariant(atlas.meta.looks, variant, 'stone');
      expect(inStone).toBe(variant ? `stone_${variant}` : 'stone');
      for (const stage of [...atlas.meta.stages, SHADOW_FRAME]) {
        const frame = frameOf(stage as Frame, inStone);
        expect(atlas.frames[frame], frame).toBeDefined();
        expect(atlas.frames[frame]!.anchor).toEqual(
          atlas.frames[frameOf(stage as Frame, variant)]!.anchor,
        );
      }
    }
    expect(Object.keys(atlas.frames)).toHaveLength(variants.length * 4 * 2);
  });
});

describe('the buildings without another look', () => {
  it('have pictures of their own look only', () => {
    for (const { name } of BUILDINGS) {
      const atlas = read(name) as Atlas & { meta: { looks: string[] } };
      expect(atlas.meta.looks ?? [], name).toEqual([]);
      expect(Object.keys(atlas.frames), name).toHaveLength(4);
    }
  });
});

describe('the pictures and the building types', () => {
  it('every building type has pictures, and every atlas is for a building type of its own', () => {
    const drawn: { name: string; building: BuildingType }[] = [
      ...BUILDINGS,
      ...WALLS,
      { name: 'bear_tower', building: 'vakttorn' },
      { name: 'tiger_tower', building: 'bambutorn' },
      { name: 'ape_tower', building: 'liantorn' },
    ];
    expect(drawn.map((entry) => entry.building).sort()).toEqual(Object.keys(BUILDING_DEFS).sort());
    expect(Object.keys(BUILDING_ART).sort()).toEqual(Object.keys(BUILDING_DEFS).sort());
    for (const { name, building } of drawn) {
      expect(BUILDING_ART[building]?.name, building).toBe(name);
    }
  });
});

describe('the reach ring', () => {
  it('is as wide as a tower shoots, with its side`s upgrades, in the colour for shooting', () => {
    expect(reachRing(noUpgrades(), 'vakttorn')).toEqual({ range: 6, style: UI_CONFIG.rangeRing });
    expect(reachRing({ ...noUpgrades(), stoneTowers: 1 }, 'vakttorn')?.range).toBe(7);
  });

  it('is as wide as an Örtstuga heals, in the colour for healing', () => {
    expect(reachRing(noUpgrades(), 'ortstuga')).toEqual({ range: 4, style: UI_CONFIG.healRing });
    expect(UI_CONFIG.healRing.color).not.toBe(UI_CONFIG.rangeRing.color);
  });

  it('is not drawn for buildings that neither shoot nor heal', () => {
    for (const type of ['storide', 'bytesbod', 'smedja', 'palissad'] as const) {
      expect(reachRing(noUpgrades(), type), type).toBeUndefined();
    }
  });
});

describe('the walls against the rest', () => {
  const roof = (name: string) => read(name).meta.building.roofHeight;

  it('a palisade is taller than a soldier and lower than the smallest house; a gate stands above the wall', () => {
    const soldier = JSON.parse(
      readFileSync('assets/characters/bear_warrior/bear_warrior.json', 'utf8'),
    ).meta.figure.height as number;
    expect(roof('bear_wall')).toBeGreaterThan(soldier);
    expect(roof('bear_wall')).toBeLessThan(roof('bear_den'));
    expect(roof('bear_gate')).toBeGreaterThan(roof('bear_wall'));
  });
});

describe('the buildings against each other and the figures', () => {
  const roof = (name: string) => read(name).meta.building.roofHeight;
  const warrior = JSON.parse(
    readFileSync('assets/characters/bear_warrior/bear_warrior.json', 'utf8'),
  ) as { meta: { figure: { height: number } } };

  it('even the smallest houses are clearly taller than a warrior', () => {
    for (const house of ['bear_den', 'bear_fishery', 'bear_storage']) {
      expect(roof(house), house).toBeGreaterThan(warrior.meta.figure.height * 1.8);
    }
  });

  it('a field is lower than the house beside it, and its fence no higher than a worker', () => {
    const worker = JSON.parse(
      readFileSync('assets/characters/bear_worker/bear_worker.json', 'utf8'),
    ) as { meta: { figure: { height: number } } };
    expect(roof('bear_field')).toBeLessThan(roof('bear_storage'));
    // The scarecrow is the tallest thing on it: about as tall as the worker.
    expect(roof('bear_field')).toBeLessThan(worker.meta.figure.height * 1.3);
  });

  it('the main building is the tallest, then the barracks, then the storehouse', () => {
    expect(roof('bear_main')).toBeGreaterThan(roof('bear_barracks'));
    expect(roof('bear_barracks')).toBeGreaterThan(roof('bear_storage'));
  });
});
