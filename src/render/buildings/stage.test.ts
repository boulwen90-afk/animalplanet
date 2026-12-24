import { describe, expect, it } from 'vitest';
import { buildingCovers, frameOf, lookVariant, stageOf, wallVariant } from './stage';

describe('stageOf', () => {
  it('shows the footing and frame for the first half of the work', () => {
    expect(stageOf(false, 0)).toBe('construction_1');
    expect(stageOf(false, 0.49)).toBe('construction_1');
  });

  it('shows the walls up for the second half', () => {
    expect(stageOf(false, 0.5)).toBe('construction_2');
    expect(stageOf(false, 0.99)).toBe('construction_2');
  });

  it('shows the finished building once it is complete, whatever the count says', () => {
    expect(stageOf(true, 1)).toBe('complete');
    expect(stageOf(true, 0)).toBe('complete');
  });
});

describe('buildingCovers', () => {
  // A building on tiles 10..12 in both directions, as tall on the screen as three tile heights.
  const corner = { x: 10, y: 10 };
  const hidden = (x: number, y: number) => buildingCovers({ x, y }, corner, 3, 3);

  it('hides a unit standing just behind the far corner', () => {
    expect(hidden(9.5, 9.5)).toBe(true);
    expect(hidden(8.5, 8.5)).toBe(true);
  });

  it('hides a unit behind either far side', () => {
    expect(hidden(11.5, 9.5)).toBe(true);
    expect(hidden(9.5, 11.5)).toBe(true);
  });

  it('does not hide a unit further behind than the building is tall', () => {
    expect(hidden(6.5, 6.5)).toBe(false);
  });

  it('does not hide a unit in front of the building or beside it', () => {
    expect(hidden(13.5, 13.5)).toBe(false);
    expect(hidden(13.5, 11.5)).toBe(false);
    expect(hidden(11.5, 13.5)).toBe(false);
    // Level with the building but out to the side on the screen.
    expect(hidden(13.5, 8.5)).toBe(false);
    expect(hidden(8.5, 13.5)).toBe(false);
  });

  it('a lower building hides less', () => {
    expect(buildingCovers({ x: 8.5, y: 8.5 }, corner, 3, 1)).toBe(false);
    expect(buildingCovers({ x: 9.5, y: 9.5 }, corner, 3, 1)).toBe(true);
  });
});

describe('wallVariant', () => {
  it('a piece of palisade in a row runs with the row', () => {
    expect(wallVariant('segment', true, false)).toBe('x');
    expect(wallVariant('segment', false, true)).toBe('y');
  });

  it('at a corner or a crossing, and standing alone, it is a block', () => {
    expect(wallVariant('segment', true, true)).toBe('block');
    expect(wallVariant('segment', false, false)).toBe('block');
  });

  it('a gate turns with the wall it stands in, and stands along x where that does not say', () => {
    expect(wallVariant('gate', true, false)).toBe('x');
    expect(wallVariant('gate', false, true)).toBe('y');
    expect(wallVariant('gate', true, true)).toBe('x');
    expect(wallVariant('gate', false, false)).toBe('x');
  });
});

describe('frameOf', () => {
  it('is the name of the stage for a building with one look', () => {
    expect(frameOf('complete')).toBe('complete');
    expect(frameOf('construction_1')).toBe('construction_1');
    expect(frameOf('shadow')).toBe('shadow');
  });

  it('has the variant first for a building that comes in several', () => {
    expect(frameOf('complete', 'x')).toBe('x_complete');
    expect(frameOf('construction_2', 'block')).toBe('block_construction_2');
    expect(frameOf('shadow', 'y')).toBe('y_shadow');
  });
});

describe('lookVariant', () => {
  it('leaves a building as it is when its side`s upgrades give it no look', () => {
    expect(lookVariant(['stone'], 'x', undefined)).toBe('x');
    expect(lookVariant(['stone'], undefined, undefined)).toBeUndefined();
  });

  it('has the look before the variant for a building that comes in several', () => {
    expect(lookVariant(['stone'], 'x', 'stone')).toBe('stone_x');
    expect(lookVariant(['stone'], 'block', 'stone')).toBe('stone_block');
    expect(frameOf('complete', lookVariant(['stone'], 'y', 'stone'))).toBe('stone_y_complete');
    expect(frameOf('shadow', lookVariant(['stone'], 'y', 'stone'))).toBe('stone_y_shadow');
  });

  it('is the look alone for a building with one set of pictures', () => {
    expect(lookVariant(['stone'], undefined, 'stone')).toBe('stone');
    expect(frameOf('construction_1', lookVariant(['stone'], undefined, 'stone'))).toBe(
      'stone_construction_1',
    );
  });

  it('draws a building that has no pictures of the look as it was', () => {
    expect(lookVariant([], 'x', 'stone')).toBe('x');
    expect(lookVariant([], undefined, 'stone')).toBeUndefined();
    expect(lookVariant(['moss'], 'x', 'stone')).toBe('x');
  });
});
