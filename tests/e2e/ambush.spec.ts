import { expect, test, type Page } from '@playwright/test';
import { RACES } from '../../src/data/races';
import { SIM_CONFIG } from '../../src/data/sim';
import { UI_CONFIG } from '../../src/data/ui';
import { UNIT_DEFS } from '../../src/data/units';
import { getSelection, getState, openGame, tileToScreen, trackConsoleErrors } from './helpers';

const SECOND = SIM_CONFIG.ticksPerSecond;
const AMBUSH = RACES.tiger.ambush!;

const hud = (page: Page) => page.evaluate(() => window.__TEST__!.getHud());
const advance = (page: Page, steps: number) =>
  page.evaluate((n) => window.__TEST__!.advance(n), steps);
const spriteOf = (page: Page, id: number) =>
  page.evaluate((unit) => window.__TEST__!.getUnitSprite(unit), id);
const unitOf = async (page: Page, id: number) => {
  const unit = (await getState(page)).entities.find((entity) => entity.id === id);
  if (unit?.kind !== 'unit') throw new Error(`no unit ${id}`);
  return unit;
};

/**
 * A grass tile with a tree on the tile above it and open grass for ten
 * tiles to the right and eight down, far from every building: the nearest
 * such tile to the player's base.
 */
async function edgeOfForest(page: Page): Promise<{ x: number; y: number }> {
  const spot = await page.evaluate(() => {
    const state = window.__TEST__!.getState();
    const { map } = state;
    const home = state.entities.find((e) => e.kind === 'building' && e.owner === 0)!;
    const at = (x: number, y: number) =>
      x < 0 || y < 0 || x >= map.width || y >= map.height ? 'edge' : map.terrain[y * map.width + x];
    let best: { x: number; y: number } | null = null;
    let nearest = Infinity;
    for (let y = 2; y < map.height - 12; y++) {
      for (let x = 2; x < map.width - 12; x++) {
        if (at(x, y) !== 'grass' || at(x, y - 1) !== 'tree') continue;
        let open = true;
        for (let j = 0; j <= 8 && open; j++) {
          for (let i = -1; i <= 10 && open; i++) open = at(x + i, y + j) === 'grass';
        }
        if (!open) continue;
        const built = state.entities.some(
          (e) => e.kind === 'building' && Math.abs(e.x - x) < 12 && Math.abs(e.y - y) < 12,
        );
        if (built) continue;
        const distance = Math.hypot(x - home.x, y - home.y);
        if (distance < nearest) {
          nearest = distance;
          best = { x, y };
        }
      }
    }
    return best;
  });
  expect(spot).not.toBeNull();
  return spot!;
}

const lookAt = (page: Page, x: number, y: number) =>
  page.evaluate(([tx, ty]) => window.__TEST__!.centerCameraOnTile(tx, ty), [x, y] as const);

test.describe('the tigers` ambush', () => {
  test('a tiger of the player`s beside trees is marked with a leaf, drawn faint, and "I bakhåll"; one in the open is not', async ({
    page,
  }) => {
    const errors = trackConsoleErrors(page);
    await openGame(page, '&ai=0&fog=0&race=tiger');
    const spot = await edgeOfForest(page);
    const [hidden, open] = await page.evaluate(
      ([x, y]) => {
        const t = window.__TEST__!;
        const ids = [t.spawnUnit('glodklo', 0, x, y), t.spawnUnit('glodklo', 0, x + 3, y + 3)];
        t.advance(2);
        return ids;
      },
      [spot.x, spot.y] as const,
    );
    await lookAt(page, spot.x + 2, spot.y + 2);
    // Hidden from side 1: its bit is set.
    expect((await unitOf(page, hidden!)).hiddenFrom).toBe(0b10);
    expect((await unitOf(page, open!)).hiddenFrom).toBe(0);
    await expect
      .poll(async () => {
        const marked = await page.evaluate(() => window.__TEST__!.getAmbushed());
        return [marked.includes(hidden!), marked.includes(open!)];
      })
      .toEqual([true, false]);
    await expect
      .poll(async () => (await spriteOf(page, hidden!))?.alpha)
      .toBeCloseTo(UI_CONFIG.ambushMark.figureAlpha);
    expect(await spriteOf(page, open!)).toMatchObject({ shown: true, alpha: 1 });

    const at = await tileToScreen(page, spot.x + 0.5, spot.y + 0.5);
    await page.mouse.click(at.x, at.y - 10);
    expect(await getSelection(page)).toEqual([hidden]);
    await expect
      .poll(() => hud(page))
      .toMatchObject({ title: 'Glödklo', detail: `Liv ${UNIT_DEFS.glodklo.hp}/70 · I bakhåll` });

    // Out in the open the leaf is gone and the figure is solid again.
    await page.evaluate(
      ([id, x, y]) => {
        const t = window.__TEST__!;
        t.command({ type: 'move', player: 0, unitIds: [id], x: x + 4, y: y + 5 });
      },
      [hidden!, spot.x, spot.y] as const,
    );
    await advance(page, 5 * SECOND);
    expect((await unitOf(page, hidden!)).hiddenFrom).toBe(0);
    await expect
      .poll(async () =>
        (await page.evaluate(() => window.__TEST__!.getAmbushed())).includes(hidden!),
      )
      .toBe(false);
    await expect.poll(async () => (await spriteOf(page, hidden!))?.alpha).toBe(1);
    await expect.poll(() => hud(page)).toMatchObject({ detail: 'Liv 70/70' });
    expect(errors).toEqual([]);
  });

  test('an enemy tiger beside trees is not drawn and cannot be selected until one of the player`s units is 3 tiles from it', async ({
    page,
  }) => {
    const errors = trackConsoleErrors(page);
    await openGame(page, '&ai=0&fog=0&enemy=tiger');
    const spot = await edgeOfForest(page);
    // A worker of the player's 5 tiles off: it sees 6 tiles, and a hidden tiger from 3.
    expect(UNIT_DEFS.samlare.sight).toBeGreaterThan(5);
    expect(AMBUSH.seenWithin).toBe(3);
    const [hidden, open, mine] = await page.evaluate(
      ([x, y]) => {
        const t = window.__TEST__!;
        const ids = [
          t.spawnUnit('strovare', 1, x, y),
          t.spawnUnit('strovare', 1, x + 3, y + 4),
          t.spawnUnit('samlare', 0, x + 5, y),
        ];
        t.advance(2);
        return ids;
      },
      [spot.x, spot.y] as const,
    );
    await lookAt(page, spot.x + 2, spot.y + 2);
    expect((await unitOf(page, hidden!)).hiddenFrom).toBe(0b01);
    await expect.poll(async () => (await spriteOf(page, open!))?.shown).toBe(true);
    expect((await spriteOf(page, hidden!))?.shown ?? false).toBe(false);
    // The leaf is the owner's to see, not the enemy's.
    expect(await page.evaluate(() => window.__TEST__!.getAmbushed())).not.toContain(hidden);
    const at = await tileToScreen(page, spot.x + 0.5, spot.y + 0.5);
    await page.mouse.click(at.x, at.y - 10);
    expect(await getSelection(page)).toEqual([]);

    // The worker walks up to 3 tiles from it.
    await page.evaluate(
      ([id, x, y]) => {
        window.__TEST__!.command({ type: 'move', player: 0, unitIds: [id], x: x + 3, y });
      },
      [mine!, spot.x, spot.y] as const,
    );
    await advance(page, 3 * SECOND);
    expect((await unitOf(page, hidden!)).hiddenFrom).toBe(0);
    await expect.poll(async () => (await spriteOf(page, hidden!))?.shown).toBe(true);
    expect((await spriteOf(page, hidden!))?.alpha).toBe(1);
    await page.mouse.click(at.x, at.y - 10);
    expect(await getSelection(page)).toEqual([hidden]);
    await expect
      .poll(() => hud(page))
      .toMatchObject({ title: 'Strövare (Fiende)', detail: 'Liv 30/30' });
    expect(errors).toEqual([]);
  });
});
