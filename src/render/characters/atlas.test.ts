import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { MAP_CONFIG } from '../../data/map';
import type { UnitType } from '../../data/types';
import { UNIT_DEFS } from '../../data/units';
import { CHARACTER_VISUALS } from '../views/visuals';
import { DIRECTIONS } from './animation';

interface Atlas {
  frames: Record<string, { anchor: { x: number; y: number } }>;
  meta: {
    directions: string[];
    figure: { sizeClass: string; height: number; speed?: number };
    animations: Record<string, { frames: number; distance?: number; loopsPerSecond?: number }>;
    loopsPerSecondRange: [number, number];
    layers: string[];
    layerAnimations?: Record<string, string[] | null>;
  };
}

/** An atlas file as built by `npm run build:characters`. */
const read = (name: string) =>
  JSON.parse(readFileSync(`assets/characters/${name}/${name}.json`, 'utf8')) as Atlas;

/** The figures in the game: what each is drawn for, and what the size standard says of it. */
const FIGURES: {
  name: string;
  unit: UnitType;
  sizeClass: string;
  tileWidths: number;
  animations: string[];
  /** The layers the game draws on top of the figure, and the animations each has pictures in. */
  layers: Record<string, string[]>;
}[] = [
  {
    name: 'bear_warrior',
    unit: 'ramkrigare',
    sizeClass: 'warrior',
    tileWidths: 0.55,
    animations: ['idle', 'walk', 'attack', 'defeat'],
    layers: {},
  },
  {
    name: 'bear_worker',
    unit: 'samlare',
    sizeClass: 'worker',
    tileWidths: 0.46,
    animations: ['idle', 'walk', 'chop', 'pick', 'till', 'fish', 'hammer', 'defeat'],
    layers: {
      load_wood: ['idle', 'walk', 'chop'],
      load_berries: ['idle', 'walk', 'pick'],
      load_fish: ['idle', 'walk', 'fish'],
      load_grain: ['idle', 'walk', 'till'],
    },
  },
  {
    name: 'bear_thrower',
    unit: 'ramkastare',
    sizeClass: 'warrior',
    tileWidths: 0.55,
    animations: ['idle', 'walk', 'throw', 'jab', 'defeat'],
    layers: {},
  },
  // The tigers: a tenth taller than a bear of the same kind.
  {
    name: 'tiger_raider',
    unit: 'glodklo',
    sizeClass: 'warrior',
    tileWidths: 0.605,
    animations: ['idle', 'walk', 'attack', 'defeat'],
    layers: {},
  },
  {
    name: 'tiger_worker',
    unit: 'strovare',
    sizeClass: 'worker',
    tileWidths: 0.506,
    animations: ['idle', 'walk', 'chop', 'pick', 'till', 'fish', 'hammer', 'defeat'],
    layers: {
      load_wood: ['idle', 'walk', 'chop'],
      load_berries: ['idle', 'walk', 'pick'],
      load_fish: ['idle', 'walk', 'fish'],
      load_grain: ['idle', 'walk', 'till'],
    },
  },
  {
    name: 'tiger_thrower',
    unit: 'gnistkastare',
    sizeClass: 'warrior',
    tileWidths: 0.605,
    animations: ['idle', 'walk', 'throw', 'jab', 'defeat'],
    layers: {},
  },
  // The apes: 0.92 of the height of a bear of the same kind.
  {
    name: 'ape_brother',
    unit: 'stavbroder',
    sizeClass: 'warrior',
    tileWidths: 0.506,
    animations: ['idle', 'walk', 'attack', 'defeat'],
    layers: {},
  },
  {
    name: 'ape_worker',
    unit: 'plockare',
    sizeClass: 'worker',
    tileWidths: 0.423,
    animations: ['idle', 'walk', 'chop', 'pick', 'till', 'fish', 'hammer', 'defeat'],
    layers: {
      load_wood: ['idle', 'walk', 'chop'],
      load_berries: ['idle', 'walk', 'pick'],
      load_fish: ['idle', 'walk', 'fish'],
      load_grain: ['idle', 'walk', 'till'],
    },
  },
  {
    name: 'ape_thrower',
    unit: 'slungare',
    sizeClass: 'warrior',
    tileWidths: 0.506,
    animations: ['idle', 'walk', 'throw', 'jab', 'defeat'],
    layers: {},
  },
];

describe.each(FIGURES)('the $name atlas', (figure) => {
  const { name, unit, sizeClass, tileWidths, animations, layers } = figure;
  const atlas = read(name);

  it('has every animation the game plays, in all eight directions', () => {
    expect(atlas.meta.directions).toEqual([...DIRECTIONS]);
    for (const animation of animations) {
      const info = atlas.meta.animations[animation];
      expect(info, animation).toBeDefined();
      for (const direction of DIRECTIONS) {
        for (let frame = 0; frame < info!.frames; frame++) {
          expect(
            atlas.frames[`${animation}_${direction}_${frame}`],
            `${animation} ${direction} ${frame}`,
          ).toBeDefined();
        }
      }
    }
  });

  it(`follows the size standard: a ${sizeClass} is ${tileWidths} tile widths tall`, () => {
    expect(atlas.meta.figure.sizeClass).toBe(sizeClass);
    expect(atlas.meta.figure.height / MAP_CONFIG.tileWidth).toBeCloseTo(tileWidths, 2);
  });

  it('matches what the game takes the figure to be', () => {
    // Clicks, the life bar and the selection ring are placed by this height.
    const visual = CHARACTER_VISUALS[unit]!;
    expect(visual.height).toBeGreaterThanOrEqual(atlas.meta.figure.height);
    expect(visual.height).toBeLessThanOrEqual(atlas.meta.figure.height + 10);
  });

  it('gives the run a distance, so that the game can keep the feet from sliding', () => {
    const { distance } = atlas.meta.animations.walk!;
    expect(distance).toBeGreaterThan(0.5);
    expect(distance).toBeLessThan(1.5);
  });

  it("was built for the unit's speed in the game", () => {
    // The pipeline has the speed in its own config; it must not drift from the game's.
    expect(atlas.meta.figure.speed).toBe(UNIT_DEFS[unit].speed);
  });

  it('keeps the legs within the allowed pace at that speed', () => {
    const { distance, loopsPerSecond } = atlas.meta.animations.walk!;
    const [slowest, fastest] = atlas.meta.loopsPerSecondRange;
    // One loop is a step with each foot.
    const inGame = UNIT_DEFS[unit].speed / distance!;
    expect(loopsPerSecond).toBeCloseTo(inGame, 2);
    expect(inGame).toBeGreaterThanOrEqual(slowest - 0.01);
    expect(inGame).toBeLessThanOrEqual(fastest + 0.01);
  });

  it('has its layers as pictures of their own, for the animations each layer is seen in', () => {
    expect(atlas.meta.layers).toEqual(Object.keys(layers));
    const own = Object.keys(atlas.frames).filter((frame) => !frame.includes('.'));
    let layered = 0;
    for (const [layer, shownIn] of Object.entries(layers)) {
      // A load is drawn while the unit stands, walks and does the work that fills the basket.
      expect(atlas.meta.layerAnimations?.[layer]).toEqual(shownIn);
      const wanted = own.filter((frame) =>
        shownIn.some((animation) => frame.startsWith(`${animation}_`)),
      );
      expect(wanted.length).toBeGreaterThan(0);
      for (const frame of wanted)
        expect(atlas.frames[`${layer}.${frame}`], `${layer}.${frame}`).toBeDefined();
      layered += wanted.length;
    }
    // And nothing else: the atlas holds no picture the game never draws.
    expect(Object.keys(atlas.frames)).toHaveLength(own.length + layered);
  });

  it('stands every picture on the same point: between the feet', () => {
    const anchors = new Set(Object.values(atlas.frames).map((f) => `${f.anchor.x},${f.anchor.y}`));
    expect(anchors.size).toBe(1);
  });
});

describe('the figures against each other', () => {
  it('a worker is shorter than a warrior', () => {
    const [warrior, worker] = FIGURES.map((figure) => read(figure.name).meta.figure.height);
    expect(worker).toBeLessThan(warrior!);
  });

  it('a thrower is as tall as a warrior: both are soldiers', () => {
    expect(read('bear_thrower').meta.figure.height).toBe(read('bear_warrior').meta.figure.height);
  });

  it.each([
    ['tiger_worker', 'bear_worker'],
    ['tiger_thrower', 'bear_thrower'],
  ])('%s is a tenth taller than %s, with the same animations and layers', (tiger, bear) => {
    const mine = read(tiger).meta;
    const theirs = read(bear).meta;
    expect(mine.figure.sizeClass).toBe(theirs.figure.sizeClass);
    expect(mine.figure.height / theirs.figure.height).toBeCloseTo(1.1, 2);
    expect(Object.keys(mine.animations)).toEqual(Object.keys(theirs.animations));
    expect(mine.layers).toEqual(theirs.layers);
  });

  it.each([
    ['ape_worker', 'bear_worker'],
    ['ape_thrower', 'bear_thrower'],
    ['ape_brother', 'bear_warrior'],
  ])('%s is 0.92 of the height of %s, in the same size class', (ape, bear) => {
    const mine = read(ape).meta;
    const theirs = read(bear).meta;
    expect(mine.figure.sizeClass).toBe(theirs.figure.sizeClass);
    expect(mine.figure.height / theirs.figure.height).toBeCloseTo(0.92, 2);
    if (ape !== 'ape_brother') {
      expect(Object.keys(mine.animations)).toEqual(Object.keys(theirs.animations));
      expect(mine.layers).toEqual(theirs.layers);
    }
  });

  it('a tiger warrior is a tenth taller than a bear warrior: the same class, another stature', () => {
    const tiger = read('tiger_raider').meta;
    const bear = read('bear_warrior').meta;
    expect(tiger.figure.sizeClass).toBe('warrior');
    expect(tiger.figure.height / bear.figure.height).toBeCloseTo(1.1, 2);
    for (const animation of ['idle', 'walk', 'attack', 'defeat']) {
      expect(tiger.animations[animation], animation).toBeDefined();
    }
    const [slowest, fastest] = tiger.loopsPerSecondRange;
    const pace = tiger.animations.walk!.loopsPerSecond!;
    expect(pace).toBeGreaterThanOrEqual(slowest);
    expect(pace).toBeLessThanOrEqual(fastest);
  });
});
