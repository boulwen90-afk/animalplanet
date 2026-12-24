import { expect, test, type Page } from '@playwright/test';
import { BUILDING_DEFS } from '../../src/data/buildings';
import { SIM_CONFIG } from '../../src/data/sim';
import { UNIT_DEFS } from '../../src/data/units';
import type { Building, GameState, Unit } from '../../src/sim/state';
import {
  getSelection,
  getState,
  openBuildTab,
  openGame,
  recordFlashes,
  stockUp,
  tileToScreen,
  trackConsoleErrors,
} from './helpers';

const HUT = BUILDING_DEFS.ortstuga;
const BOOTH = BUILDING_DEFS.bytesbod;
const HEALS = HUT.heals!;
const TRADES = BOOTH.trades!;
const SOLDIER = UNIT_DEFS.ramkrigare;
const SECOND = SIM_CONFIG.ticksPerSecond;

const ownOf = (state: GameState, type: Building['type']) =>
  state.entities.filter(
    (e): e is Building => e.kind === 'building' && e.type === type && e.owner === 0,
  );
const unitOf = (state: GameState, id: number) =>
  state.entities.find((e): e is Unit => e.kind === 'unit' && e.id === id)!;
const stock = (state: GameState) => state.players[0]!.resources;
const commandPanel = (page: Page) => page.evaluate(() => window.__TEST__!.getCommandPanel());
const hud = (page: Page) => page.evaluate(() => window.__TEST__!.getHud());
const advance = (page: Page, steps: number) =>
  page.evaluate((n) => window.__TEST__!.advance(n), steps);
const sprite = (page: Page, id: number) =>
  page.evaluate((buildingId) => window.__TEST__!.getBuildingSprite(buildingId), id);
const lookAt = (page: Page, x: number, y: number) =>
  page.evaluate(([tx, ty]) => window.__TEST__!.centerCameraOnTile(tx, ty), [x, y] as const);
const healed = (page: Page) => page.evaluate(() => window.__TEST__!.getHealed());
const rings = (page: Page) => page.evaluate(() => window.__TEST__!.getRangeRings());

/**
 * A free place of 2 by 2 tiles beside the player's main building, inside the
 * tiles kept clear around the start position.
 */
async function freeOrigin(page: Page): Promise<{ x: number; y: number }> {
  const start = (await getState(page)).map.startPositions[0]!;
  return { x: start.x - 3, y: start.y + 1 };
}

/**
 * Builds a building of 2 by 2 tiles the way a player does: selects a Samlare
 * with a click, picks the building under its tab of the build menu and
 * clicks the ground. The game is then stepped on until it stands finished.
 */
async function buildByHand(
  page: Page,
  tab: string,
  label: string,
  type: 'ortstuga' | 'bytesbod',
): Promise<Building> {
  const state = await getState(page);
  const worker = state.entities.find((e) => e.kind === 'unit' && e.owner === 0)!;
  await lookAt(page, worker.x, worker.y);
  const on = await tileToScreen(page, worker.x, worker.y);
  await page.mouse.click(on.x, on.y - 4);
  expect(await getSelection(page)).toEqual([worker.id]);
  await expect.poll(async () => (await commandPanel(page)).visible).toBe(true);
  await openBuildTab(page, tab);
  const button = (await commandPanel(page)).buttons.find((b) => b.label === label);
  expect(button, `button "${label}"`).toBeDefined();
  await page.mouse.click(button!.x, button!.y);

  const origin = await freeOrigin(page);
  const at = await tileToScreen(page, origin.x + 1.5, origin.y + 1.5);
  await page.mouse.move(at.x, at.y);
  await expect
    .poll(() => page.evaluate(() => window.__TEST__!.getPlacement()))
    .toMatchObject({ building: type, x: origin.x, y: origin.y, valid: true });
  await page.mouse.click(at.x, at.y);
  await expect.poll(async () => ownOf(await getState(page), type).length).toBe(1);
  await advance(page, BUILDING_DEFS[type].buildTime * SECOND + 15 * SECOND);
  const [built] = ownOf(await getState(page), type);
  expect(built!.complete).toBe(true);
  return built!;
}

/** Selects a building of 2 by 2 tiles with a click on it. */
async function select(page: Page, building: Building, tap = false): Promise<void> {
  await lookAt(page, building.x + 1, building.y + 1);
  const at = await tileToScreen(page, building.x + 1, building.y + 1);
  if (tap) await page.touchscreen.tap(at.x, at.y - 20);
  else await page.mouse.click(at.x, at.y - 20);
  expect(await getSelection(page)).toEqual([building.id]);
}

test.describe('the Örtstuga', () => {
  test('is built from the tab for defence, costs 110 wood and shows how far it heals', async ({
    page,
  }) => {
    const errors = trackConsoleErrors(page);
    await openGame(page, '&ai=0&fog=0');
    await stockUp(page, HUT.cost.wood!);
    const before = stock(await getState(page)).wood;

    // While it is being placed, it is the hut that is shown under the pointer.
    const state = await getState(page);
    const worker = state.entities.find((e) => e.kind === 'unit' && e.owner === 0)!;
    await lookAt(page, worker.x, worker.y);
    const hut = await buildByHand(page, 'Försvar', 'Bygg Örtstuga', 'ortstuga');
    expect(stock(await getState(page)).wood).toBe(before - HUT.cost.wood!);
    expect([hut.hp, hut.maxHp]).toEqual([HUT.hp, HUT.hp]);
    await expect
      .poll(() => sprite(page, hut.id))
      .toEqual({ frame: 'complete', texture: 'building-bear_herbhut-player-0' });

    // Selected, it says what it does and has its ring on the ground.
    await page.keyboard.press('Escape');
    await select(page, hut);
    await expect
      .poll(() => hud(page))
      .toMatchObject({
        title: 'Örtstuga',
        detail: `Liv ${HUT.hp}/${HUT.hp} · Läker ${HEALS.hpPerSecond} liv/s · Räckvidd ${HEALS.range}`,
      });
    await expect.poll(() => rings(page)).toEqual([hut.id]);
    // It has nothing to order.
    expect((await commandPanel(page)).visible).toBe(false);
    expect(errors).toEqual([]);
  });

  test('gives a hurt unit near it 2 life a second and marks it with a green cross, but not one far off', async ({
    page,
  }) => {
    const errors = trackConsoleErrors(page);
    await openGame(page, '&ai=0&fog=0');
    await stockUp(page, HUT.cost.wood!);
    const hut = await buildByHand(page, 'Försvar', 'Bygg Örtstuga', 'ortstuga');
    await lookAt(page, hut.x + 1, hut.y + 1);

    // One soldier two tiles from the hut's middle, one seven tiles from it.
    const [near, far] = await page.evaluate(
      ([x, y]) => {
        const t = window.__TEST__!;
        const a = t.spawnUnit('ramkrigare', 0, x - 2, y);
        const b = t.spawnUnit('ramkrigare', 0, x - 7, y);
        t.setLife(a, 40);
        t.setLife(b, 40);
        return [a, b];
      },
      [hut.x, hut.y] as const,
    );
    await expect.poll(() => healed(page)).toEqual([near]);

    // What a step gives depends only on the number of the step: one point in every tenth.
    const points = (from: number, to: number) =>
      Math.floor((to * HEALS.hpPerSecond) / SECOND) -
      Math.floor((from * HEALS.hpPerSecond) / SECOND);
    const first = await getState(page);
    await advance(page, 10 * SECOND);
    const second = await getState(page);
    const gained = unitOf(second, near!).hp - unitOf(first, near!).hp;
    expect(gained).toBe(points(first.tick, second.tick));
    expect(gained).toBeGreaterThanOrEqual(10 * HEALS.hpPerSecond);
    expect(unitOf(second, far!).hp).toBe(40);

    // A whole unit gets no more, and its cross is gone.
    await page.evaluate(([id, life]) => window.__TEST__!.setLife(id, life), [
      near!,
      SOLDIER.hp - 1,
    ] as const);
    await advance(page, SECOND);
    expect(unitOf(await getState(page), near!).hp).toBe(SOLDIER.hp);
    await expect.poll(() => healed(page)).toEqual([]);
    expect(errors).toEqual([]);
  });
});

test.describe('the Bytesbod', () => {
  test('is built from the tab for the economy and trades wood for food and food for wood, two for one', async ({
    page,
  }) => {
    const errors = trackConsoleErrors(page);
    await openGame(page, '&ai=0&fog=0');
    await stockUp(page, BOOTH.cost.wood! + 2 * TRADES.pay);
    const booth = await buildByHand(page, 'Ekonomi', 'Bygg Bytesbod', 'bytesbod');
    await expect
      .poll(() => sprite(page, booth.id))
      .toEqual({ frame: 'complete', texture: 'building-bear_trade-player-0' });

    await page.keyboard.press('Escape');
    await select(page, booth);
    await expect.poll(async () => (await commandPanel(page)).visible).toBe(true);
    await expect
      .poll(() => hud(page))
      .toMatchObject({
        title: 'Bytesbod',
        detail: `Liv ${BOOTH.hp}/${BOOTH.hp}`,
      });
    const buttons = (await commandPanel(page)).buttons;
    expect(buttons.map((b) => [b.label, b.cost, b.info])).toEqual([
      ['Byt till mat', `${TRADES.pay} trä`, `Ger ${TRADES.receive} mat`],
      ['Byt till trä', `${TRADES.pay} mat`, `Ger ${TRADES.receive} trä`],
    ]);
    // It neither shoots nor heals: no ring.
    expect(await rings(page)).toEqual([]);

    const start = stock(await getState(page));
    await page.mouse.click(buttons[0]!.x, buttons[0]!.y);
    await expect
      .poll(async () => stock(await getState(page)))
      .toEqual({ food: start.food + TRADES.receive, wood: start.wood - TRADES.pay });
    await page.mouse.click(buttons[1]!.x, buttons[1]!.y);
    await expect
      .poll(async () => stock(await getState(page)))
      .toEqual({
        food: start.food + TRADES.receive - TRADES.pay,
        wood: start.wood - TRADES.pay + TRADES.receive,
      });
    // The booth stays selected, for more trades.
    expect(await getSelection(page)).toEqual([booth.id]);
    expect(errors).toEqual([]);
  });

  test('refuses a trade the side cannot pay for, and flashes what is missing in red', async ({
    page,
  }) => {
    await openGame(page, '&ai=0&fog=0');
    await stockUp(page, BOOTH.cost.wood!);
    const booth = await buildByHand(page, 'Ekonomi', 'Bygg Bytesbod', 'bytesbod');
    await page.keyboard.press('Escape');
    await select(page, booth);
    await expect.poll(async () => (await commandPanel(page)).visible).toBe(true);
    const before = stock(await getState(page));
    expect(before.wood).toBeLessThan(TRADES.pay);
    const flashes = await recordFlashes(page);
    const [forFood] = (await commandPanel(page)).buttons;
    await page.mouse.click(forFood!.x, forFood!.y);
    await expect.poll(flashes).toEqual(['wood']);
    expect(stock(await getState(page))).toEqual(before);
  });
});

test.describe('the new buildings on a phone', () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });

  test('fit in the build menu, and a tap on a trade button trades', async ({ page }) => {
    const errors = trackConsoleErrors(page);
    await openGame(page, '&ai=0&fog=0');
    await stockUp(page, BOOTH.cost.wood! + TRADES.pay);

    // The build menu: one tab has five buildings now, another four, and a button to repair.
    const state = await getState(page);
    const worker = state.entities.find((e) => e.kind === 'unit' && e.owner === 0)!;
    await lookAt(page, worker.x, worker.y);
    const on = await tileToScreen(page, worker.x, worker.y);
    await page.touchscreen.tap(on.x, on.y - 4);
    await expect.poll(async () => (await commandPanel(page)).visible).toBe(true);
    const fits = async (labels: string[]) => {
      const buttons = (await commandPanel(page)).buttons;
      expect(buttons.map((b) => b.label)).toEqual(labels);
      for (const button of buttons) {
        expect(button.x, button.label).toBeGreaterThan(22);
        expect(button.x, button.label).toBeLessThan(390 - 22);
        expect(button.y, button.label).toBeGreaterThan(22);
        expect(button.y, button.label).toBeLessThan(844 - 22);
      }
      // No two share a place: they are at least a button apart one way or the other.
      for (let i = 0; i < buttons.length; i++) {
        for (let j = i + 1; j < buttons.length; j++) {
          const dx = Math.abs(buttons[i]!.x - buttons[j]!.x);
          const dy = Math.abs(buttons[i]!.y - buttons[j]!.y);
          expect(Math.max(dx, dy), `${buttons[i]!.label} and ${buttons[j]!.label}`).toBeGreaterThan(
            44,
          );
        }
      }
    };
    await fits([
      'Bygg Visthus',
      'Bygg Ide',
      'Bygg Odling',
      'Bygg Fiskehytta',
      'Bygg Bytesbod',
      'Laga',
    ]);
    const tab = (await commandPanel(page)).tabs.find((t) => t.label === 'Försvar')!;
    await page.touchscreen.tap(tab.x, tab.y);
    await expect
      .poll(async () => (await commandPanel(page)).tabs.find((t) => t.label === 'Försvar')!.active)
      .toBe(true);
    await fits(['Bygg Vakttorn', 'Bygg Palissad', 'Bygg Port', 'Bygg Örtstuga', 'Laga']);

    // A booth, built by order, and a tap on its first button.
    const origin = await freeOrigin(page);
    const built = await page.evaluate(
      ([id, x, y]) =>
        window.__TEST__!.command({
          type: 'build',
          player: 0,
          unitIds: [id],
          building: 'bytesbod',
          x,
          y,
        }),
      [worker.id, origin.x, origin.y] as const,
    );
    expect(built).toEqual({ ok: true });
    await advance(page, BOOTH.buildTime * SECOND + 15 * SECOND);
    const [booth] = ownOf(await getState(page), 'bytesbod');
    expect(booth!.complete).toBe(true);
    await select(page, booth!, true);
    await expect.poll(async () => (await commandPanel(page)).buttons.length).toBe(2);
    await fits(['Byt till mat', 'Byt till trä']);
    const start = stock(await getState(page));
    const [forFood] = (await commandPanel(page)).buttons;
    await page.touchscreen.tap(forFood!.x, forFood!.y);
    await expect
      .poll(async () => stock(await getState(page)))
      .toEqual({ food: start.food + TRADES.receive, wood: start.wood - TRADES.pay });
    expect(errors).toEqual([]);
  });
});
