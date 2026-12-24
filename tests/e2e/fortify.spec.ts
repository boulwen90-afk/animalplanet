import { expect, test, type Page } from '@playwright/test';
import { BUILDING_DEFS } from '../../src/data/buildings';
import { SIM_CONFIG } from '../../src/data/sim';
import { UNIT_DEFS } from '../../src/data/units';
import { UPGRADE_DEFS } from '../../src/data/upgrades';
import type { Building, GameState } from '../../src/sim/state';
import {
  getSelection,
  getState,
  openBuildTab,
  openGame,
  recordNotices,
  tileToScreen,
  trackConsoleErrors,
} from './helpers';

const FORGE = BUILDING_DEFS.smedja;
const WALL = BUILDING_DEFS.palissad;
const GATE = BUILDING_DEFS.port;
const TOWER = BUILDING_DEFS.vakttorn;
const STONE_WALLS = UPGRADE_DEFS.stoneWalls.levels[0]!;
const STONE_TOWERS = UPGRADE_DEFS.stoneTowers.levels[0]!;
const SECOND = SIM_CONFIG.ticksPerSecond;
/** How many pieces of palisade the wall of the tests is drawn out as. */
const PIECES = 5;

interface Tile {
  x: number;
  y: number;
}

const ownOf = (state: GameState, type: Building['type']) =>
  state.entities.filter(
    (e): e is Building => e.kind === 'building' && e.type === type && e.owner === 0,
  );
const stock = (state: GameState) => state.players[0]!.resources;
const commandPanel = (page: Page) => page.evaluate(() => window.__TEST__!.getCommandPanel());
const hud = (page: Page) => page.evaluate(() => window.__TEST__!.getHud());
const advance = (page: Page, steps: number) =>
  page.evaluate((n) => window.__TEST__!.advance(n), steps);
const sprite = (page: Page, id: number) =>
  page.evaluate((buildingId) => window.__TEST__!.getBuildingSprite(buildingId), id);
const lookAt = (page: Page, x: number, y: number) =>
  page.evaluate(([tx, ty]) => window.__TEST__!.centerCameraOnTile(tx, ty), [x, y] as const);

/**
 * Has the player's Samlare chop until there is `wood` in stock and build a
 * Smedja by the main building. With `wall` they then draw out a palisade of
 * five pieces along x on open ground and put a gate in its middle; with
 * `tower` they build a watchtower on open ground. The game is stepped on
 * until all of it stands, and the Samlare are sent back to the main building.
 *
 * @returns The tile of the first piece of the wall, if one was built.
 */
async function settle(
  page: Page,
  wood: number,
  extra: { wall?: boolean; tower?: boolean },
): Promise<Tile | null> {
  const made = await page.evaluate(
    ([target, wall, tower, pieces]) => {
      const t = window.__TEST__!;
      const first = t.getState();
      const home = first.entities.find((e) => e.kind === 'building' && e.owner === 0)!;
      const ids = first.entities.filter((e) => e.kind === 'unit' && e.owner === 0).map((e) => e.id);
      const map = first.map;
      let tree: { x: number; y: number } | undefined;
      let nearest = Infinity;
      for (let y = 0; y < map.height; y++) {
        for (let x = 0; x < map.width; x++) {
          if (map.terrain[y * map.width + x] !== 'tree') continue;
          const distance = Math.hypot(x - home.x, y - home.y);
          if (distance < nearest) {
            nearest = distance;
            tree = { x, y };
          }
        }
      }
      t.command({ type: 'gather', player: 0, unitIds: ids, x: tree!.x, y: tree!.y });
      for (let i = 0; i < 30000 && t.getState().players[0]!.resources.wood < target; i++) {
        t.advance(1);
      }
      const unfinished = () =>
        t.getState().entities.some((e) => e.kind === 'building' && e.owner === 0 && !e.complete);
      const finish = () => {
        for (let i = 0; i < 8000 && unfinished(); i++) t.advance(1);
        return !unfinished();
      };
      // Grass with nothing on it or near it, `w` by `h` tiles and a tile around it.
      const open = (w: number, h: number) => {
        const state = t.getState();
        const free = (x: number, y: number) =>
          x >= 0 &&
          y >= 0 &&
          x < map.width &&
          y < map.height &&
          state.map.terrain[y * map.width + x] === 'grass' &&
          !map.caves.some((cave) => Math.abs(cave.x - x) < 3 && Math.abs(cave.y - y) < 3) &&
          !state.entities.some(
            (e) =>
              Math.abs(e.x - x) < (e.kind === 'building' ? 5 : 2) &&
              Math.abs(e.y - y) < (e.kind === 'building' ? 5 : 2),
          );
        for (let r = 3; r < 24; r++) {
          for (let dy = -r; dy <= r; dy++) {
            for (let dx = -r; dx <= r; dx++) {
              if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue;
              const x = home.x + dx;
              const y = home.y + dy;
              let clear = true;
              for (let j = -1; j <= h && clear; j++) {
                for (let i = -1; i <= w && clear; i++) clear = free(x + i, y + j);
              }
              if (clear) return { x, y };
            }
          }
        }
        return null;
      };

      // The Smedja on open ground in front of the main building.
      let forge = false;
      for (let r = 5; r < 10 && !forge; r++) {
        for (let dy = 0; dy <= r && !forge; dy++) {
          forge = t.command({
            type: 'build',
            player: 0,
            unitIds: ids,
            building: 'smedja',
            x: home.x + r,
            y: home.y + dy,
          }).ok;
        }
      }
      if (!forge || !finish()) return { ok: false, at: null };

      let at: { x: number; y: number } | null = null;
      if (wall) {
        const ground = open(pieces + 1, 3);
        if (!ground) return { ok: false, at: null };
        at = { x: ground.x, y: ground.y + 1 };
        const line = t.command({
          type: 'buildLine',
          player: 0,
          unitIds: ids,
          building: 'palissad',
          fromX: at.x,
          fromY: at.y,
          toX: at.x + pieces - 1,
          toY: at.y,
        });
        if (!line.ok || !finish()) return { ok: false, at };
        const gate = t.command({
          type: 'build',
          player: 0,
          unitIds: ids,
          building: 'port',
          x: at.x + 2,
          y: at.y,
        });
        if (!gate.ok || !finish()) return { ok: false, at };
      }
      if (tower) {
        const ground = open(3, 3);
        const built =
          ground &&
          t.command({
            type: 'build',
            player: 0,
            unitIds: ids,
            building: 'vakttorn',
            x: ground.x + 1,
            y: ground.y + 1,
          }).ok;
        if (!built || !finish()) return { ok: false, at };
      }
      t.command({ type: 'move', player: 0, unitIds: ids, x: home.x - 1, y: home.y + 4 });
      t.advance(120);
      return { ok: true, at };
    },
    [wood, extra.wall === true, extra.tower === true, PIECES] as const,
  );
  expect(made.ok, 'the Smedja and what stands with it were built').toBe(true);
  return made.at;
}

/** Selects the player's Smedja with a click on its walls and waits for its panel. */
async function selectForge(page: Page): Promise<Building> {
  const [forge] = ownOf(await getState(page), 'smedja');
  await lookAt(page, forge!.x + 1, forge!.y + 1);
  const at = await tileToScreen(page, forge!.x + 1, forge!.y + 1);
  await page.mouse.click(at.x, at.y - 20);
  expect(await getSelection(page)).toEqual([forge!.id]);
  await expect.poll(async () => (await commandPanel(page)).visible).toBe(true);
  return forge!;
}

/** Presses the button of an upgrade in the Smedja's panel. */
async function order(page: Page, label: string): Promise<void> {
  const button = (await commandPanel(page)).buttons.find((b) => b.label === label);
  expect(button, `button "${label}"`).toBeDefined();
  expect(button!.disabled).toBeUndefined();
  await page.mouse.click(button!.x, button!.y);
}

test.describe('the upgrade Stenmur', () => {
  test('is worked out in the Smedja: the palisade and its gate turn to stone, with twice the life and armour', async ({
    page,
  }) => {
    // The base is built by hand first, which takes some 25 seconds with the
    // processor slowed eight times: too near the 30 a test otherwise has.
    test.slow();
    const errors = trackConsoleErrors(page);
    await openGame(page, '&ai=0&fog=0');
    const at = (await settle(
      page,
      FORGE.cost.wood! + (PIECES + 1) * WALL.cost.wood! + GATE.cost.wood! + STONE_WALLS.cost.wood!,
      { wall: true },
    ))!;
    const before = await getState(page);
    const walls = ownOf(before, 'palissad');
    const [gate] = ownOf(before, 'port');
    expect(walls).toHaveLength(PIECES - 1);
    expect(walls.map((piece) => [piece.hp, piece.maxHp])).toEqual(walls.map(() => [250, 250]));
    expect([gate!.hp, gate!.maxHp]).toEqual([400, 400]);
    for (const piece of walls) {
      expect(await sprite(page, piece.id)).toEqual({
        frame: 'x_complete',
        texture: 'building-bear_wall-player-0',
      });
    }
    expect((await sprite(page, gate!.id))!.frame).toBe('x_complete');

    await selectForge(page);
    const notices = await recordNotices(page);
    const stone = (await commandPanel(page)).buttons.find((b) => b.label === 'Stenmur');
    expect([stone?.cost, stone?.info]).toEqual(['150 mat, 200 trä', '+100 % liv, +2 rustning']);
    await order(page, 'Stenmur');
    const paid = stock(await getState(page));
    expect(paid.food).toBe(stock(before).food - STONE_WALLS.cost.food!);
    expect(paid.wood).toBe(stock(before).wood - STONE_WALLS.cost.wood!);
    await expect
      .poll(async () => (await commandPanel(page)).queue.map((q) => q.label))
      .toEqual(['Mu']);

    // Half-way the wall is still of wood. (The game's own clock runs between the steps too.)
    await advance(page, (STONE_WALLS.time * SECOND) / 2);
    expect(ownOf(await getState(page), 'palissad')[0]!.maxHp).toBe(250);
    expect((await sprite(page, walls[0]!.id))!.frame).toBe('x_complete');
    await advance(page, (STONE_WALLS.time * SECOND) / 2 + 2);
    await expect.poll(notices).toEqual(['Stenmur är klar']);
    const after = await getState(page);
    expect(after.players[0]!.upgrades.stoneWalls).toBe(1);
    expect(ownOf(after, 'palissad').map((piece) => [piece.hp, piece.maxHp])).toEqual(
      walls.map(() => [500, 500]),
    );
    expect(ownOf(after, 'port').map((piece) => [piece.hp, piece.maxHp])).toEqual([[800, 800]]);
    // Every piece is drawn from the pictures of stone, turned as it was.
    for (const piece of walls) {
      await expect
        .poll(() => sprite(page, piece.id))
        .toEqual({ frame: 'stone_x_complete', texture: 'building-bear_wall-player-0' });
    }
    await expect
      .poll(() => sprite(page, gate!.id))
      .toEqual({ frame: 'stone_x_complete', texture: 'building-bear_gate-player-0' });
    // There is nothing more of it to buy.
    const done = (await commandPanel(page)).buttons.find((b) => b.label === 'Stenmur')!;
    expect([done.cost, done.info, done.disabled]).toEqual(['', 'Fullt utvecklad', true]);

    // The piece nearest the viewer says what it is now.
    const last = walls.reduce((a, b) => (b.x > a.x ? b : a));
    await lookAt(page, last.x + 0.5, last.y + 0.5);
    const on = await tileToScreen(page, last.x + 0.5, last.y + 0.5);
    await page.mouse.click(on.x, on.y - 14);
    expect(await getSelection(page)).toEqual([last.id]);
    await expect
      .poll(() => hud(page))
      .toMatchObject({ title: 'Palissad', detail: 'Liv 500/500 · Rustning 2' });

    // A piece built now is of stone from its first course, and costs what it did.
    const wood = stock(await getState(page)).wood;
    const worker = after.entities.find((e) => e.kind === 'unit' && e.owner === 0)!;
    const built = await page.evaluate(
      ([id, x, y]) =>
        window.__TEST__!.command({
          type: 'build',
          player: 0,
          unitIds: [id],
          building: 'palissad',
          x,
          y,
        }),
      [worker.id, at.x + PIECES, at.y] as const,
    );
    expect(built).toEqual({ ok: true });
    const state = await getState(page);
    expect(stock(state).wood).toBe(wood - WALL.cost.wood!);
    const site = ownOf(state, 'palissad').find((piece) => !piece.complete)!;
    expect([site.hp, site.maxHp]).toEqual([50, 500]);
    await expect
      .poll(() => sprite(page, site.id))
      .toEqual({ frame: 'stone_x_construction_1', texture: 'building-bear_wall-player-0' });
    expect(errors).toEqual([]);
  });

  test('shows a wall that is being placed in stone too', async ({ page }) => {
    // The base is built by hand first, which takes some 25 seconds with the
    // processor slowed eight times: too near the 30 a test otherwise has.
    test.slow();
    await openGame(page, '&ai=0&fog=0');
    await settle(page, FORGE.cost.wood! + STONE_WALLS.cost.wood! + 2 * WALL.cost.wood!, {});
    const preview = () => page.evaluate(() => window.__TEST__!.getPlacementPreview());
    const place = async () => {
      const state = await getState(page);
      const worker = state.entities.find((e) => e.kind === 'unit' && e.owner === 0)!;
      await lookAt(page, worker.x, worker.y);
      const at = await tileToScreen(page, worker.x, worker.y);
      await page.mouse.click(at.x, at.y - 4);
      await expect.poll(async () => (await commandPanel(page)).visible).toBe(true);
      await openBuildTab(page, 'Försvar');
      const button = (await commandPanel(page)).buttons.find((b) => b.label === 'Bygg Palissad');
      await page.mouse.click(button!.x, button!.y);
      const viewport = page.viewportSize()!;
      await page.mouse.move(viewport.width / 2 + 40, viewport.height / 3);
      await expect.poll(async () => (await preview())?.texture).toBe('building-bear_wall-player-0');
      return (await preview())!.frame;
    };
    expect(await place()).toBe('block_complete');
    await page.keyboard.press('Escape');
    await page.keyboard.press('Escape');

    await selectForge(page);
    await order(page, 'Stenmur');
    await advance(page, STONE_WALLS.time * SECOND + 2);
    expect((await getState(page)).players[0]!.upgrades.stoneWalls).toBe(1);
    await page.keyboard.press('Escape');
    expect(await place()).toBe('stone_block_complete');
  });
});

test.describe('the upgrade Stentorn', () => {
  test('is worked out in the Smedja: the watchtower turns to stone, with 800 life, and shoots harder and further', async ({
    page,
  }) => {
    // The base is built by hand first, which takes some 25 seconds with the
    // processor slowed eight times: too near the 30 a test otherwise has.
    test.slow();
    const errors = trackConsoleErrors(page);
    await openGame(page, '&ai=0&fog=0');
    await settle(page, FORGE.cost.wood! + TOWER.cost.wood! + STONE_TOWERS.cost.wood!, {
      tower: true,
    });
    const before = await getState(page);
    const [tower] = ownOf(before, 'vakttorn');
    expect([tower!.hp, tower!.maxHp]).toEqual([500, 500]);
    expect(await sprite(page, tower!.id)).toEqual({
      frame: 'complete',
      texture: 'building-bear_tower-player-0',
    });
    // A Samlare of the enemy's seven tiles away: one tile out of reach of a wooden tower.
    const enemy = await page.evaluate(
      ([x, y]) => window.__TEST__!.spawnUnit('samlare', 1, x + 7, y),
      [tower!.x, tower!.y] as const,
    );
    const lifeOf = async () => (await getState(page)).entities.find((e) => e.id === enemy)!.hp;

    await selectForge(page);
    const notices = await recordNotices(page);
    const stone = (await commandPanel(page)).buttons.find((b) => b.label === 'Stentorn');
    expect([stone?.cost, stone?.info]).toEqual([
      '100 mat, 150 trä',
      '+60 % liv, +3 skada, +1 räckvidd',
    ]);
    await order(page, 'Stentorn');
    const paid = stock(await getState(page));
    expect(paid.food).toBe(stock(before).food - STONE_TOWERS.cost.food!);
    expect(paid.wood).toBe(stock(before).wood - STONE_TOWERS.cost.wood!);
    await expect
      .poll(async () => (await commandPanel(page)).queue.map((q) => q.label))
      .toEqual(['To']);

    // For as long as the tower is of wood the Samlare is left alone.
    // (The game's own clock runs between the steps too, so this looks half-way.)
    await advance(page, (STONE_TOWERS.time * SECOND) / 2);
    expect(await lifeOf()).toBe(UNIT_DEFS.samlare.hp);
    expect(ownOf(await getState(page), 'vakttorn')[0]!.maxHp).toBe(500);

    await advance(page, (STONE_TOWERS.time * SECOND) / 2 + 2);
    await expect.poll(notices).toEqual(['Stentorn är klar']);
    const after = await getState(page);
    expect(after.players[0]!.upgrades.stoneTowers).toBe(1);
    expect(ownOf(after, 'vakttorn').map((t) => [t.hp, t.maxHp])).toEqual([[800, 800]]);
    await expect
      .poll(() => sprite(page, tower!.id))
      .toEqual({ frame: 'stone_complete', texture: 'building-bear_tower-player-0' });

    // Now it reaches the Samlare, and each arrow takes 12.
    await advance(page, 2 * SECOND);
    const lost = UNIT_DEFS.samlare.hp - (await lifeOf());
    expect(lost).toBeGreaterThan(0);
    expect(lost % (12 - UNIT_DEFS.samlare.armor)).toBe(0);

    await lookAt(page, tower!.x + 0.5, tower!.y + 0.5);
    const at = await tileToScreen(page, tower!.x + 0.5, tower!.y + 0.5);
    await page.mouse.click(at.x, at.y - 40);
    expect(await getSelection(page)).toEqual([tower!.id]);
    await expect
      .poll(() => hud(page))
      .toMatchObject({ title: 'Vakttorn', detail: 'Liv 800/800 · Skada 12 · Räckvidd 7' });
    expect(errors).toEqual([]);
  });
});

test.describe('the Smedja on a phone', () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });

  test('shows its five upgrades in rows that fit the screen, each large enough to tap', async ({
    page,
  }) => {
    const errors = trackConsoleErrors(page);
    await openGame(page, '&ai=0&fog=0');
    await settle(page, FORGE.cost.wood! + STONE_TOWERS.cost.wood!, {});
    const [forge] = ownOf(await getState(page), 'smedja');
    await lookAt(page, forge!.x + 1, forge!.y + 1);
    const at = await tileToScreen(page, forge!.x + 1, forge!.y + 1);
    await page.touchscreen.tap(at.x, at.y - 20);
    await expect.poll(async () => (await commandPanel(page)).visible).toBe(true);
    const buttons = (await commandPanel(page)).buttons;
    expect(buttons.map((b) => b.label)).toEqual([
      'Vapen I',
      'Rustning I',
      'Verktyg I',
      'Stenmur',
      'Stentorn',
    ]);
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
    // A tap on the last one orders it.
    const last = buttons[4]!;
    await page.touchscreen.tap(last.x, last.y);
    await expect
      .poll(async () => (await commandPanel(page)).queue.map((q) => q.label))
      .toEqual(['To']);
    // The queue has its place on the screen too.
    const [queued] = (await commandPanel(page)).queue;
    expect(queued!.x).toBeGreaterThan(22);
    expect(queued!.x).toBeLessThan(390 - 22);
    expect(queued!.y).toBeLessThan(844 - 22);
    expect(errors).toEqual([]);
  });
});
