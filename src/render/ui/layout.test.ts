import { describe, expect, it } from 'vitest';
import {
  alertTop,
  hudButtonRects,
  rectContains,
  resourceBarRect,
  START_SCREEN,
  startScreenLayout,
  loadingLayout,
} from './layout';

describe('hudButtonRects', () => {
  it('lays the buttons out from the right, under the resource bar, without overlap', () => {
    const [first, second] = hudButtonRects(1280, 2);
    expect(first!.x + first!.width).toBeLessThanOrEqual(1280);
    expect(second!.x + second!.width).toBeLessThanOrEqual(first!.x);
    expect(first!.y).toBeGreaterThanOrEqual(resourceBarRect(1280).height);
    expect(second!.y).toBe(first!.y);
  });

  it.each([320, 390, 1280])('makes buttons at least 44×44 px on a %i px wide screen', (width) => {
    for (const rect of hudButtonRects(width, 2)) {
      expect(rect.width).toBeGreaterThanOrEqual(44);
      expect(rect.height).toBeGreaterThanOrEqual(44);
      expect(rect.x).toBeGreaterThanOrEqual(0);
    }
  });
});

describe('alertTop', () => {
  it('is just under the resource bar on a wide screen', () => {
    expect(alertTop(1280)).toBe(resourceBarRect(1280).height + 10);
  });

  it('moves under the buttons on a narrow screen', () => {
    const buttons = hudButtonRects(390, 2);
    expect(alertTop(390)).toBeGreaterThanOrEqual(buttons[0]!.y + buttons[0]!.height);
  });
});

describe('startScreenLayout', () => {
  it.each([
    [1280, 720, 120],
    [390, 844, 260],
    [844, 390, 140],
  ])('keeps title, text and button in order on a %i×%i screen', (width, height, bodyHeight) => {
    const layout = startScreenLayout(width, height, bodyHeight);
    expect(layout.title.y - layout.title.size / 2).toBeGreaterThanOrEqual(0);
    expect(layout.body.y).toBeGreaterThanOrEqual(layout.title.y + layout.title.size / 2);
    expect(layout.button.y).toBeGreaterThanOrEqual(layout.body.y + bodyHeight);
    expect(layout.button.y + layout.button.height).toBeLessThanOrEqual(height);
    expect(layout.body.width).toBeLessThanOrEqual(width - 32);
    expect(rectContains({ x: 0, y: 0, width, height }, layout.button.x, layout.button.y)).toBe(
      true,
    );
    expect(layout.button.width).toBeGreaterThanOrEqual(44);
    expect(layout.button.height).toBeGreaterThanOrEqual(44);
  });

  it.each([
    [1280, 720, 120],
    [390, 844, 260],
    [320, 568, 180],
  ])(
    'puts the three levels side by side between the text and the button on a %i×%i screen',
    (width, height, bodyHeight) => {
      const layout = startScreenLayout(width, height, bodyHeight);
      expect(layout.levels).toHaveLength(3);
      const [first, second, third] = layout.levels;
      // The heading is below the text and above the levels.
      expect(layout.levelTitle.x).toBe(width / 2);
      expect(layout.button.y + layout.button.height).toBeLessThanOrEqual(height);
      expect(layout.levelTitle.y).toBeGreaterThan(layout.body.y + bodyHeight);
      expect(layout.levelTitle.y).toBeLessThan(first!.y);
      for (const rect of layout.levels) {
        expect(rect.y).toBe(first!.y);
        expect(rect.width).toBeGreaterThanOrEqual(44);
        expect(rect.height).toBeGreaterThanOrEqual(44);
        expect(rect.x).toBeGreaterThanOrEqual(16);
        expect(rect.x + rect.width).toBeLessThanOrEqual(width - 16);
        expect(rect.y + rect.height).toBeLessThanOrEqual(layout.button.y);
      }
      // No two overlap, and the row is centred.
      expect(second!.x).toBeGreaterThanOrEqual(first!.x + first!.width + 8);
      expect(third!.x).toBeGreaterThanOrEqual(second!.x + second!.width + 8);
      const middle = (first!.x + third!.x + third!.width) / 2;
      expect(Math.abs(middle - width / 2)).toBeLessThanOrEqual(1);
    },
  );

  it('narrows the levels on a screen too narrow for their full width', () => {
    expect(startScreenLayout(1280, 720, 120).levels[0]!.width).toBe(112);
    expect(startScreenLayout(320, 568, 180).levels[0]!.width).toBe(90);
  });

  it('puts the start button beside the levels on a screen too low to stack them', () => {
    // A phone held sideways, where the text takes 140 of the 390 pixels.
    const layout = startScreenLayout(844, 390, 140);
    const [first, , third] = layout.levels;
    expect(layout.button.x).toBeGreaterThanOrEqual(third!.x + third!.width + 8);
    expect(layout.button.x + layout.button.width).toBeLessThanOrEqual(844 - 16);
    // The levels are centred on the button's row, and the heading on the levels.
    for (const rect of layout.levels) {
      expect(rect.y + rect.height / 2).toBe(layout.button.y + layout.button.height / 2);
    }
    expect(layout.levelTitle.x).toBe((first!.x + third!.x + third!.width) / 2);
    expect(layout.levelTitle.y).toBeLessThan(first!.y);
    expect(layout.levelTitle.y).toBeGreaterThan(layout.body.y + 140);
    // The map stands first in the row, centred on it like the levels.
    expect(layout.map.x + layout.map.width + 8).toBeLessThanOrEqual(first!.x);
    expect(layout.map.y + layout.map.height / 2).toBe(layout.button.y + layout.button.height / 2);
    expect(layout.mapTitle.x).toBe(layout.map.x + layout.map.width / 2);
    expect(layout.mapTitle.y).toBe(layout.levelTitle.y);
    // Map, levels and button together are centred, and all of it is on the screen.
    expect((layout.map.x + layout.button.x + layout.button.width) / 2).toBe(422);
    expect(layout.map.x).toBeGreaterThanOrEqual(16);
    expect(layout.title.y - layout.title.size / 2).toBeGreaterThanOrEqual(0);
    expect(layout.button.y + layout.button.height).toBeLessThanOrEqual(390);
  });

  it('stacks them again where there is height for it', () => {
    const layout = startScreenLayout(844, 640, 180);
    expect(layout.overflow).toBe(0);
    expect(layout.button.y).toBeGreaterThanOrEqual(layout.levels[0]!.y + 44);
    expect(layout.button.x).toBe(322);
  });

  it.each([
    [1280, 720, 120],
    [390, 844, 260],
    [320, 568, 204],
  ])(
    'puts the map between the text and the levels on a %i×%i screen',
    (width, height, bodyHeight) => {
      const layout = startScreenLayout(width, height, bodyHeight);
      const { map, mapTitle, levels } = layout;
      expect(layout.overflow).toBe(0);
      // Centred, wide enough for the longest name and high enough for a finger.
      expect(map.x + map.width / 2).toBe(width / 2);
      expect(map.width).toBeGreaterThanOrEqual(180);
      expect(map.height).toBeGreaterThanOrEqual(44);
      expect(map.x).toBeGreaterThanOrEqual(16);
      expect(map.x + map.width).toBeLessThanOrEqual(width - 16);
      // Its heading is below the text and above the button; the levels' heading below the button.
      expect(mapTitle.x).toBe(width / 2);
      expect(mapTitle.y).toBeGreaterThan(layout.body.y + bodyHeight);
      expect(mapTitle.y).toBeLessThan(map.y);
      expect(layout.levelTitle.y).toBeGreaterThan(map.y + map.height);
      expect(levels[0]!.y).toBeGreaterThan(layout.levelTitle.y);
      // And all of it is on the screen.
      expect(layout.title.y - layout.title.size / 2).toBeGreaterThanOrEqual(0);
      expect(layout.button.y + layout.button.height).toBeLessThanOrEqual(height);
    },
  );

  it.each([
    [1280, 720, 120],
    [390, 844, 260],
    [320, 568, 204],
    [844, 390, 140],
    [667, 375, 140],
  ])(
    'puts the two clans side by side between the text and the map on a %i×%i screen',
    (width, height, bodyHeight) => {
      const layout = startScreenLayout(width, height, bodyHeight);
      const [own, enemy] = layout.clans;
      expect(layout.overflow).toBe(0);
      // The same size, on one row, the player's own to the left, centred together.
      expect(enemy.y).toBe(own.y);
      expect(enemy.width).toBe(own.width);
      expect(enemy.x).toBe(own.x + own.width + 8);
      // (To the nearest pixel, on a screen an odd number of pixels wide.)
      expect(Math.abs(own.x + (2 * own.width + 8) / 2 - width / 2)).toBeLessThanOrEqual(0.5);
      // Wide enough for the longest name and high enough for a finger, and on the screen.
      expect(own.width).toBeGreaterThanOrEqual(140);
      expect(own.height).toBeGreaterThanOrEqual(44);
      expect(own.x).toBeGreaterThanOrEqual(16);
      expect(enemy.x + enemy.width).toBeLessThanOrEqual(width - 16);
      // Under the text, each under a heading of its own, and above the heading of the map.
      const [ownTitle, enemyTitle] = layout.clanTitles;
      expect(ownTitle.x).toBe(own.x + own.width / 2);
      expect(enemyTitle.x).toBe(enemy.x + enemy.width / 2);
      expect(enemyTitle.y).toBe(ownTitle.y);
      expect(ownTitle.y).toBeGreaterThan(layout.body.y + bodyHeight + 8);
      expect(ownTitle.y).toBeLessThan(own.y);
      expect(own.y).toBeGreaterThanOrEqual(layout.body.y + bodyHeight + 8 + 24);
      expect(layout.mapTitle.y).toBeGreaterThan(own.y + own.height);
      expect(layout.button.y + layout.button.height).toBeLessThanOrEqual(height - 12);
    },
  );

  it('says how much too high it all is, where the text is too long for the screen', () => {
    // The smallest phone held upright, with the text at its usual size: 280 pixels.
    expect(startScreenLayout(320, 568, 280).overflow).toBe(72);
    // The same text in smaller letters fits.
    expect(startScreenLayout(320, 568, 208).overflow).toBe(0);
    expect(startScreenLayout(320, 568, 209).overflow).toBe(1);
    // A phone held sideways.
    expect(startScreenLayout(667, 375, 180).overflow).toBe(38);
    expect(startScreenLayout(667, 375, 142).overflow).toBe(0);
    expect(startScreenLayout(1280, 720, 120).overflow).toBe(0);
    // The text is drawn in the largest size that fits, down to 12 pixels.
    expect(START_SCREEN.textSizes).toEqual([16, 15, 14, 13, 12]);
  });

  it('leaves less room between the parts on a screen too low for the usual 20 pixels', () => {
    // The smallest phone held upright: the text takes 204 of the 568 pixels.
    const roomy = startScreenLayout(390, 844, 260);
    const tight = startScreenLayout(320, 568, 204);
    expect(roomy.button.y - (roomy.levels[0]!.y + 44)).toBe(20);
    const gap = tight.button.y - (tight.levels[0]!.y + 44);
    expect(gap).toBeGreaterThanOrEqual(8);
    expect(gap).toBeLessThan(20);
    expect(tight.button.y + tight.button.height).toBeLessThanOrEqual(568 - 12);
  });

  it('narrows map, levels and start button to fit one row on a narrower phone held sideways', () => {
    const layout = startScreenLayout(667, 375, 140);
    const [first, , third] = layout.levels;
    // The title is smaller on a low screen: a ninth of its height.
    expect(layout.title.size).toBe(41);
    expect(startScreenLayout(1280, 720, 120).title.size).toBe(48);
    expect(first!.width).toBe(90);
    expect(layout.button.width).toBe(120);
    expect(layout.map.width).toBeGreaterThanOrEqual(180);
    expect(layout.map.x).toBeGreaterThanOrEqual(16);
    expect(layout.map.x + layout.map.width + 8).toBeLessThanOrEqual(first!.x);
    expect(third!.x + third!.width + 8).toBeLessThanOrEqual(layout.button.x);
    expect(layout.button.x + layout.button.width).toBeLessThanOrEqual(667 - 16);
    expect(layout.button.y + layout.button.height).toBeLessThanOrEqual(375);
  });
});

describe('loadingLayout', () => {
  it('puts a bar 280 pixels wide in the middle of a wide screen, with its text above', () => {
    const { bar, text } = loadingLayout(1280, 720);
    expect(bar).toEqual({ x: 500, y: 360, width: 280, height: 14 });
    expect(text).toEqual({ x: 640, y: 334 });
  });

  it('narrows the bar on a phone held upright, with 24 pixels to spare on each side', () => {
    const { bar } = loadingLayout(300, 640);
    expect(bar.width).toBe(252);
    expect(bar.x).toBe(24);
  });
});
