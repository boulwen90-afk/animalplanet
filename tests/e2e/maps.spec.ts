import { expect, test, type Page } from '@playwright/test';
import type { Building, GameState } from '../../src/sim/state';
import { finger, getState, openGame, trackConsoleErrors } from './helpers';

const advance = (page: Page, steps: number) =>
  page.evaluate((n) => window.__TEST__!.advance(n), steps);
const startScreen = (page: Page) => page.evaluate(() => window.__TEST__!.getStartScreen());
const outcome = (page: Page) => page.evaluate(() => window.__TEST__!.getOutcome());
const match = (page: Page) => page.evaluate(() => window.__TEST__!.getMatch());
const levelOf = async (page: Page) => (await getState(page)).players[1]!.ai!.level;
const count = (state: GameState, terrain: string) =>
  state.map.terrain.filter((tile) => tile === terrain).length;
const storideOf = (state: GameState, owner: number) =>
  state.entities.find(
    (e): e is Building => e.kind === 'building' && e.type === 'storide' && e.owner === owner,
  )!;

/** Waits for a page that has loaded itself again to run a match without the start screen. */
async function restarted(page: Page): Promise<void> {
  await page.waitForFunction(() => {
    const t = window.__TEST__;
    return (
      t?.ready === true &&
      !t.getStartScreen().visible &&
      !t.getOutcome().visible &&
      t.getState().tick > 0
    );
  });
}

/** Wins the match for side 0: eight soldiers at the enemy base tear down its Storide. */
async function win(page: Page): Promise<void> {
  const state = await getState(page);
  const enemy = state.map.startPositions[1]!;
  const tiles = [
    [-3, 0],
    [-3, 1],
    [-3, -1],
    [-2, -3],
    [-1, -3],
    [0, -3],
    [1, -3],
    [2, -3],
  ].map(([dx, dy]) => ({ x: enemy.x + dx!, y: enemy.y + dy! }));
  await page.evaluate(
    ([where, targetId]) => {
      const t = window.__TEST__!;
      const unitIds = where.map((tile) => t.spawnUnit('ramkrigare', 0, tile.x, tile.y));
      t.command({ type: 'attack', player: 0, unitIds, targetId });
    },
    [tiles, storideOf(state, 1).id] as const,
  );
  await advance(page, 700);
  await expect.poll(async () => (await outcome(page)).visible).toBe(true);
}

test.describe('maps', () => {
  test('the start screen shows Granheden, and a press on the map goes on to the next of four', async ({
    page,
  }) => {
    const errors = trackConsoleErrors(page);
    await openGame(page, '', { startScreen: true });
    const screen = await startScreen(page);
    expect(screen.map).toMatchObject({
      id: 'granheden',
      title: 'Bana: skog och sjöar',
      label: 'Granheden ›',
    });
    // Between the text and the levels, in the middle, 200 pixels wide.
    expect(screen.map.x).toBe(640);
    expect(screen.map.width).toBe(200);
    expect(screen.map.y + 22).toBeLessThan(screen.levels[0]!.y - 22);

    const seen: string[] = [];
    for (let i = 0; i < 4; i++) {
      await page.mouse.click(screen.map.x, screen.map.y);
      const { map } = await startScreen(page);
      seen.push(`${map.label} / ${map.title}`);
    }
    expect(seen).toEqual([
      'Vindstäppen › / Bana: öppet, ont om trä',
      'Bärnstensdjungeln › / Bana: tät skog, smala stigar',
      'Dimsjöarna › / Bana: sjöar och smala näs',
      'Granheden › / Bana: skog och sjöar',
    ]);
    // Choosing starts nothing, and the level is left as it was.
    expect((await startScreen(page)).visible).toBe(true);
    expect((await getState(page)).tick).toBe(0);
    expect(screen.levels.filter((level) => level.chosen).map((level) => level.label)).toEqual([
      'Medel',
    ]);
    expect(errors).toEqual([]);
  });

  test('"Starta" on the map that is loaded starts the match at once, on Granheden', async ({
    page,
  }) => {
    await openGame(page, '', { startScreen: true });
    const before = await getState(page);
    const { button } = await startScreen(page);
    await page.mouse.click(button.x, button.y);
    await expect.poll(async () => (await getState(page)).tick).toBeGreaterThan(0);
    expect(await match(page)).toEqual({ map: 'granheden', seed: 1 });
    // The very map that waited behind the start screen.
    expect((await getState(page)).map.terrain).toEqual(before.map.terrain);
  });

  test('choosing Vindstäppen and a level, then "Starta", plays that map on that level', async ({
    page,
  }) => {
    test.slow();
    const errors = trackConsoleErrors(page);
    await openGame(page, '', { startScreen: true });
    const granheden = await getState(page);
    const screen = await startScreen(page);
    await page.mouse.click(screen.map.x, screen.map.y);
    const hard = screen.levels.find((level) => level.label === 'Proffs')!;
    await page.mouse.click(hard.x, hard.y);
    await page.mouse.click(screen.button.x, screen.button.y);

    // The page loads itself again, straight into the match.
    await restarted(page);
    expect(await match(page)).toEqual({ map: 'vindstappen', seed: 1 });
    expect(await levelOf(page)).toBe('hard');
    const steppe = await getState(page);
    expect(steppe.winner).toBeNull();
    // Less than half the trees, and the bases where they always are.
    expect(count(granheden, 'tree')).toBeGreaterThan(450);
    expect(count(steppe, 'tree')).toBeLessThan(320);
    expect(steppe.map.startPositions).toEqual(granheden.map.startPositions);

    // Opening the page anew shows the start screen, with that map and that level chosen.
    await page.reload();
    await page.waitForFunction(() => window.__TEST__?.ready === true);
    const again = await startScreen(page);
    expect(again.visible).toBe(true);
    expect(again.map).toMatchObject({ id: 'vindstappen', label: 'Vindstäppen ›' });
    expect(again.levels.filter((l) => l.chosen).map((l) => l.label)).toEqual(['Proffs']);
    expect(await match(page)).toEqual({ map: 'vindstappen', seed: 1 });
    expect(errors).toEqual([]);
  });

  test('?map= names the map, and each of the four is a land of its own', async ({ page }) => {
    test.slow();
    const errors = trackConsoleErrors(page);
    const lands: Record<string, { tree: number; water: number }> = {};
    for (const name of ['granheden', 'vindstappen', 'barnstensdjungeln', 'dimsjoarna']) {
      await openGame(page, `&map=${name}&seed=7`);
      expect(await match(page)).toEqual({ map: name, seed: 7 });
      const state = await getState(page);
      lands[name] = { tree: count(state, 'tree'), water: count(state, 'water') };
    }
    expect(lands.vindstappen!.tree).toBeLessThan(lands.granheden!.tree / 2);
    expect(lands.barnstensdjungeln!.tree).toBeGreaterThan(lands.granheden!.tree * 1.5);
    expect(lands.dimsjoarna!.water).toBeGreaterThan(lands.granheden!.water * 5);

    // A name that is no map gives Granheden, and the start screen says so.
    await openGame(page, '&map=atlantis&seed=7', { startScreen: true });
    expect(await match(page)).toEqual({ map: 'granheden', seed: 7 });
    expect((await startScreen(page)).map.label).toBe('Granheden ›');
    expect(count(await getState(page), 'tree')).toBe(lands.granheden!.tree);
    expect(errors).toEqual([]);
  });

  test('the end screen names the map and its number; "Samma karta" plays it again and "Spela igen" does not', async ({
    page,
  }) => {
    test.slow();
    const errors = trackConsoleErrors(page);
    await openGame(page, '&map=dimsjoarna&seed=4711');
    const first = await getState(page);
    // The address loses its seed, as if the map had been drawn by lot.
    await page.evaluate(() => {
      const url = new URL(window.location.href);
      url.searchParams.delete('seed');
      window.history.replaceState(null, '', url);
    });

    await win(page);
    const end = await outcome(page);
    expect(end).toMatchObject({
      visible: true,
      title: 'Seger',
      detail: 'Dimsjöarna · karta 4711',
      button: { label: 'Spela igen' },
      sameMap: { label: 'Samma karta' },
    });
    // Under "Spela igen", large enough for a finger, and on the screen.
    expect(end.sameMap.x).toBe(end.button.x);
    expect(end.sameMap.y - 26).toBeGreaterThanOrEqual(end.button.y + 26 + 8);
    expect(end.sameMap.y + 26).toBeLessThanOrEqual(720);

    await page.mouse.click(end.sameMap.x, end.sameMap.y);
    await restarted(page);
    expect(await match(page)).toEqual({ map: 'dimsjoarna', seed: 4711 });
    const second = await getState(page);
    expect(second.map.terrain).toEqual(first.map.terrain);
    expect(second.winner).toBeNull();

    // "Spela igen" asks for no map: in test mode that gives the usual seed.
    await win(page);
    const { button } = await outcome(page);
    await page.mouse.click(button.x, button.y);
    await restarted(page);
    expect(await match(page)).toEqual({ map: 'dimsjoarna', seed: 1 });
    expect((await getState(page)).map.terrain).not.toEqual(first.map.terrain);

    // And the seed asked for is used once: a page opened anew is not on map 4711.
    await page.reload();
    await page.waitForFunction(() => window.__TEST__?.ready === true);
    expect(await match(page)).toEqual({ map: 'dimsjoarna', seed: 1 });
    expect(errors).toEqual([]);
  });

  test('the same seed gives the same match on a map, step for step', async ({ page }) => {
    test.slow();
    // Behind the start screen the match stands still until the test steps
    // it, so every game here is read after exactly 600 steps. With the clock
    // running, each would be read at whatever step it had come to.
    const played = async (map: string): Promise<number> => {
      await openGame(page, `&map=${map}&seed=3`, { startScreen: true });
      await advance(page, 600);
      expect((await getState(page)).tick).toBe(600);
      return page.evaluate(() => window.__TEST__!.getChecksum());
    };
    const first = await played('barnstensdjungeln');
    expect(await played('barnstensdjungeln')).toBe(first);
    expect(await played('dimsjoarna')).not.toBe(first);
  });
});

test.describe('maps on a phone', () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });

  test('the map button fits a 390 px wide screen and answers to a finger', async ({ page }) => {
    const errors = trackConsoleErrors(page);
    await openGame(page, '', { startScreen: true });
    const touch = await finger(page);
    const screen = await startScreen(page);
    expect(screen.map.x - screen.map.width / 2).toBeGreaterThanOrEqual(16);
    expect(screen.map.x + screen.map.width / 2).toBeLessThanOrEqual(390 - 16);
    expect(screen.map.y + 22).toBeLessThan(screen.levels[0]!.y - 22);
    expect(screen.button.y + 26).toBeLessThanOrEqual(844);

    await touch.tap(screen.map.x, screen.map.y);
    await touch.tap(screen.map.x, screen.map.y);
    expect((await startScreen(page)).map.label).toBe('Bärnstensdjungeln ›');
    expect((await getState(page)).tick).toBe(0);

    await touch.tap(screen.button.x, screen.button.y);
    await restarted(page);
    expect(await match(page)).toEqual({ map: 'barnstensdjungeln', seed: 1 });
    expect(errors).toEqual([]);
  });
});

test.describe('maps on a phone held sideways', () => {
  test.use({ viewport: { width: 844, height: 390 }, hasTouch: true, isMobile: true });

  test('map, levels and start button stand in one row on a 390 px high screen', async ({
    page,
  }) => {
    const errors = trackConsoleErrors(page);
    await openGame(page, '', { startScreen: true });
    const touch = await finger(page);
    const screen = await startScreen(page);
    expect(screen.map.y).toBe(screen.button.y);
    expect(screen.map.x - screen.map.width / 2).toBeGreaterThanOrEqual(16);
    expect(screen.map.x + screen.map.width / 2).toBeLessThanOrEqual(screen.levels[0]!.x - 56);
    expect(screen.button.y + 26).toBeLessThanOrEqual(390);

    await touch.tap(screen.map.x, screen.map.y);
    expect((await startScreen(page)).map.label).toBe('Vindstäppen ›');
    expect(errors).toEqual([]);
  });

  test('the end screen fits: title, map line and both buttons', async ({ page }) => {
    const errors = trackConsoleErrors(page);
    await openGame(page, '&seed=12');
    await win(page);
    const touch = await finger(page);
    const end = await outcome(page);
    expect(end.detail).toBe('Granheden · karta 12');
    expect(end.sameMap.y + 26).toBeLessThanOrEqual(390);
    await touch.tap(end.sameMap.x, end.sameMap.y);
    await restarted(page);
    expect(await match(page)).toEqual({ map: 'granheden', seed: 12 });
    expect(errors).toEqual([]);
  });
});
