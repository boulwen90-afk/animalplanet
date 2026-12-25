import { expect, test, type Page } from '@playwright/test';
import { BUILDING_DEFS } from '../../src/data/buildings';
import { RACES } from '../../src/data/races';
import { SIM_CONFIG } from '../../src/data/sim';
import { UNIT_DEFS } from '../../src/data/units';
import type { Building, GameState, Unit } from '../../src/sim/state';
import {
  buildNearHome,
  getSelection,
  getState,
  openBuildTab,
  openGame,
  stockUp,
  tileToScreen,
  trackConsoleErrors,
} from './helpers';

const SECOND = SIM_CONFIG.ticksPerSecond;
const MINUTE = 60 * SECOND;

const startScreen = (page: Page) => page.evaluate(() => window.__TEST__!.getStartScreen());
const commandPanel = (page: Page) => page.evaluate(() => window.__TEST__!.getCommandPanel());
const hud = (page: Page) => page.evaluate(() => window.__TEST__!.getHud());
const notice = (page: Page) => page.evaluate(() => window.__TEST__!.getNotice());
const projectiles = (page: Page) => page.evaluate(() => window.__TEST__!.getProjectiles());
const unitSprite = (page: Page, id: number) =>
  page.evaluate((unitId) => window.__TEST__!.getUnitSprite(unitId), id);
const advance = (page: Page, steps: number) =>
  page.evaluate((n) => window.__TEST__!.advance(n), steps);
const lookAt = (page: Page, x: number, y: number) =>
  page.evaluate(([tx, ty]) => window.__TEST__!.centerCameraOnTile(tx, ty), [x, y] as const);
const racesOf = async (page: Page) => (await getState(page)).players.map((side) => side.race);
const buildingsOf = (state: GameState, owner: number) =>
  state.entities.filter((e): e is Building => e.kind === 'building' && e.owner === owner);
const unitsOf = (state: GameState, owner: number) =>
  state.entities.filter((e): e is Unit => e.kind === 'unit' && e.owner === owner);
const typesOf = (state: GameState, owner: number) =>
  [...new Set(state.entities.filter((e) => e.owner === owner).map((e) => e.type))].sort();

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

/** Selects a building with a click on it. */
async function select(page: Page, building: Building): Promise<void> {
  const half = BUILDING_DEFS[building.type].size / 2;
  await lookAt(page, building.x + half, building.y + half);
  const at = await tileToScreen(page, building.x + half, building.y + half);
  await page.mouse.click(at.x, at.y - 20);
  expect(await getSelection(page)).toEqual([building.id]);
}

/**
 * A stretch of open ground east of the player's main building: the tile
 * where it starts. The row is `length` tiles of grass with nothing standing
 * on it or beside it, and the camera is put on its middle.
 */
async function openRow(page: Page, length: number): Promise<{ x: number; y: number }> {
  const row = await page.evaluate((tiles) => {
    const state = window.__TEST__!.getState();
    const home = state.entities.find((e) => e.kind === 'building' && e.owner === 0)!;
    const { width, height, terrain } = state.map;
    const free = (x: number, y: number) =>
      x >= 0 &&
      y >= 0 &&
      x < width &&
      y < height &&
      terrain[y * width + x] === 'grass' &&
      !state.entities.some(
        (e) => Math.abs(e.x - x) < 4 && Math.abs(e.y - y) < 4 && e.kind === 'building',
      ) &&
      !state.entities.some(
        (e) => e.kind === 'unit' && Math.abs(e.x - x) < 2 && Math.abs(e.y - y) < 3,
      );
    for (let r = 4; r < 20; r++) {
      for (let dy = -r; dy <= r; dy++) {
        const x = home.x + r;
        const y = home.y + dy;
        let open = true;
        for (let i = 0; i < tiles && open; i++) {
          open = free(x + i, y) && free(x + i, y - 1) && free(x + i, y + 1);
        }
        if (open) return { x, y };
      }
    }
    return null;
  }, length);
  expect(row, 'open ground').not.toBeNull();
  await lookAt(page, row!.x + length / 2, row!.y + 0.5);
  return row!;
}

test.describe('the apes on the start screen', () => {
  test('choosing the apes, then "Starta", plays as apes against bears, and the choice is remembered', async ({
    page,
  }) => {
    test.slow();
    const errors = trackConsoleErrors(page);
    await openGame(page, '', { startScreen: true });
    const bears = await getState(page);
    const screen = await startScreen(page);
    // Two presses: past the tigers.
    await page.mouse.click(screen.clans.own.x, screen.clans.own.y);
    await page.mouse.click(screen.clans.own.x, screen.clans.own.y);
    const chosen = await startScreen(page);
    expect(chosen.clans.own).toMatchObject({
      id: 'ape',
      title: 'Din klan: apor',
      label: 'Lianbrödraskapet ›',
    });
    expect(chosen.help).toContain('bygg en Stavgård och träna Stavbröder');
    expect(chosen.help).toContain('Förstör fiendens Storide');
    await page.mouse.click(screen.button.x, screen.button.y);

    // The page loads itself again, straight into the match.
    await restarted(page);
    expect(await racesOf(page)).toEqual(['ape', 'bear']);
    const state = await getState(page);
    expect(typesOf(state, 0)).toEqual(['krontrad', 'plockare']);
    expect(typesOf(state, 1)).toEqual(expect.arrayContaining(['samlare', 'storide']));
    expect(unitsOf(state, 0)).toHaveLength(3);
    expect(buildingsOf(state, 0)[0]!.maxHp).toBe(BUILDING_DEFS.krontrad.hp);
    // The same land and the same places: only the clan is another.
    expect(state.map.terrain).toEqual(bears.map.terrain);
    expect(state.map.startPositions).toEqual(bears.map.startPositions);

    // The apes are drawn with pictures of their own.
    const [main] = buildingsOf(state, 0);
    const [worker] = unitsOf(state, 0);
    const pictures = await page.evaluate(
      ([buildingId, unitId]) => [
        window.__TEST__!.getBuildingSprite(buildingId)?.texture,
        window.__TEST__!.getUnitSprite(unitId)?.texture,
      ],
      [main!.id, worker!.id] as const,
    );
    expect(pictures).toEqual(['building-ape_main-player-0', 'character-ape_worker-player-0']);

    // Opening the page anew shows the start screen with the apes chosen.
    await page.reload();
    await page.waitForFunction(() => window.__TEST__?.ready === true);
    const again = await startScreen(page);
    expect(again.visible).toBe(true);
    expect(again.clans.own.id).toBe('ape');
    expect(again.clans.enemy.id).toBe('bear');
    expect(errors).toEqual([]);
  });

  test('choosing the apes for the opponent plays bears against a computer that builds as apes', async ({
    page,
  }) => {
    test.slow();
    const errors = trackConsoleErrors(page);
    await openGame(page, '&fog=0', { startScreen: true });
    const screen = await startScreen(page);
    await page.mouse.click(screen.clans.enemy.x, screen.clans.enemy.y);
    await page.mouse.click(screen.clans.enemy.x, screen.clans.enemy.y);
    expect((await startScreen(page)).help).toContain('Förstör fiendens Kronträd');
    await page.mouse.click(screen.button.x, screen.button.y);
    await restarted(page);
    expect(await racesOf(page)).toEqual(['bear', 'ape']);

    await advance(page, 6 * MINUTE);
    const state = await getState(page);
    const theirs = typesOf(state, 1);
    expect(theirs).toEqual(
      expect.arrayContaining(['krontrad', 'tradkoja', 'stavgard', 'plockare']),
    );
    // Nothing of the bears or the tigers is on the apes' side.
    const apes = new Set<string>([...RACES.ape.units, ...RACES.ape.buildings]);
    expect(theirs.filter((type) => !apes.has(type))).toEqual([]);
    // Every one of them is drawn with a picture of the apes.
    const textures = await page.evaluate(() => {
      const t = window.__TEST__!;
      return t
        .getState()
        .entities.filter((e) => e.owner === 1)
        .map((e) =>
          e.kind === 'building'
            ? t.getBuildingSprite(e.id)?.texture
            : t.getUnitSprite(e.id)?.texture,
        );
    });
    expect(textures.length).toBeGreaterThan(5);
    expect(textures.filter((texture) => !/^(building|character)-ape_/.test(texture ?? ''))).toEqual(
      [],
    );
    expect(errors).toEqual([]);
  });

  test('?race=ape and ?enemy=ape name the apes', async ({ page }) => {
    test.slow();
    const errors = trackConsoleErrors(page);
    await openGame(page, '&race=ape&enemy=ape');
    expect(await racesOf(page)).toEqual(['ape', 'ape']);
    await openGame(page, '&race=tiger&enemy=ape', { startScreen: true });
    expect(await racesOf(page)).toEqual(['tiger', 'ape']);
    const named = await startScreen(page);
    expect([named.clans.own.id, named.clans.enemy.id]).toEqual(['tiger', 'ape']);
    expect(named.help).toContain('Förstör fiendens Kronträd');
    expect(errors).toEqual([]);
  });
});

test.describe('playing as the apes', () => {
  test('the build menu has the apes’ buildings under its three tabs', async ({ page }) => {
    const errors = trackConsoleErrors(page);
    await openGame(page, '&ai=0&race=ape');
    const state = await getState(page);
    const [worker] = unitsOf(state, 0);
    await lookAt(page, worker!.x, worker!.y);
    const on = await tileToScreen(page, worker!.x, worker!.y);
    await page.mouse.click(on.x, on.y - 4);
    expect(await getSelection(page)).toEqual([worker!.id]);
    expect(await hud(page)).toMatchObject({ title: 'Plockare', detail: 'Liv 30/30' });
    // The apes' own: a quarter faster than the others' workers.
    await expect
      .poll(() => page.evaluate(() => window.__TEST__!.getHudStats()))
      .toBe('Samlar 1,25/s · Rustning 0');

    const labels = async (tab: string) => {
      await openBuildTab(page, tab);
      return (await commandPanel(page)).buttons.map((button) => button.label);
    };
    expect(await labels('Ekonomi')).toEqual([
      'Bygg Korgloft',
      'Bygg Trädkoja',
      'Bygg Nötlund',
      'Bygg Näthydda',
      'Bygg Byteskoja',
      'Laga',
    ]);
    expect(await labels('Armé')).toEqual([
      'Bygg Stavgård',
      'Bygg Silversmedja',
      'Bygg Slungplan',
      'Laga',
    ]);
    expect(await labels('Försvar')).toEqual([
      'Bygg Liantorn',
      'Bygg Flätverk',
      'Bygg Flätport',
      'Bygg Salvkoja',
      'Laga',
    ]);
    expect(errors).toEqual([]);
  });

  test('a Stavgård is built and trains a Stavbroder for 48 food and 20 wood, drawn with the apes’ pictures', async ({
    page,
  }) => {
    test.slow();
    const errors = trackConsoleErrors(page);
    await openGame(page, '&ai=0&fog=0&race=ape');
    const HALL = BUILDING_DEFS.stavgard;
    const BROTHER = UNIT_DEFS.stavbroder;
    await stockUp(page, HALL.cost.wood! + BROTHER.cost.wood!);
    const { buildingId } = await buildNearHome(page, 'stavgard', 'front');
    let state = await getState(page);
    const hall = buildingsOf(state, 0).find((building) => building.id === buildingId)!;
    expect([hall.hp, hall.maxHp]).toEqual([595, 595]);
    expect(
      await page.evaluate((id) => window.__TEST__!.getBuildingSprite(id), buildingId),
    ).toMatchObject({ texture: 'building-ape_barracks-player-0', frame: 'complete' });

    await select(page, hall);
    expect((await hud(page)).title).toBe('Stavgård');
    const [button] = (await commandPanel(page)).buttons;
    expect(button).toMatchObject({ label: 'Träna Stavbroder', cost: '48 mat, 20 trä' });
    await page.mouse.click(button!.x, button!.y);
    await advance(page, BROTHER.trainTime * SECOND + 2 * SECOND);
    state = await getState(page);
    const brother = unitsOf(state, 0).find((unit) => unit.type === 'stavbroder');
    expect(brother).toBeDefined();
    expect(brother!.hp).toBe(75);
    await lookAt(page, brother!.x, brother!.y);
    await expect
      .poll(async () => (await unitSprite(page, brother!.id))?.texture)
      .toBe('character-ape_brother-player-0');
    expect(errors).toEqual([]);
  });

  test('the Kronträd trains a Plockare for 40 food; when the room is full the message names the Trädkoja', async ({
    page,
  }) => {
    const errors = trackConsoleErrors(page);
    await openGame(page, '&ai=0&race=ape');
    const [main] = buildingsOf(await getState(page), 0);
    await select(page, main!);
    expect(await hud(page)).toMatchObject({ title: 'Kronträd', detail: 'Liv 1275/1275' });
    const train = async () => {
      const [button] = (await commandPanel(page)).buttons;
      expect(button).toMatchObject({ label: 'Träna Plockare', cost: '40 mat' });
      await page.mouse.click(button!.x, button!.y);
    };
    const food = (await getState(page)).players[0]!.resources.food;
    await train();
    expect((await getState(page)).players[0]!.resources.food).toBe(food - 40);
    await train();
    expect(await notice(page)).toBe('');
    await train();
    await expect.poll(() => notice(page)).toBe('Ingen plats – bygg en Trädkoja');
    expect(errors).toEqual([]);
  });

  test('a Slungare slings a stone at an enemy within 7 tiles: it flies, lands with a burst and takes 7 life', async ({
    page,
  }) => {
    const errors = trackConsoleErrors(page);
    // The page's clock is the test's to stop; until it does, time runs as usual.
    await page.clock.install();
    await openGame(page, '&ai=0&fog=0&race=ape');
    const row = await openRow(page, 9);
    expect((await projectiles(page)).projectiles).toEqual([]);
    // Time is held still from here on and let on one frame at a time.
    await page.clock.pauseAt(new Date(Date.now() + 2000));
    await page.clock.runFor(100);

    const [slinger, enemy] = await page.evaluate(
      ([x, y]) => {
        const t = window.__TEST__!;
        // A Samlare of the enemy's six tiles away: it does not fight back.
        return [t.spawnUnit('slungare', 0, x, y), t.spawnUnit('samlare', 1, x + 6, y)];
      },
      [row.x, row.y] as const,
    );
    const drawn: Awaited<ReturnType<typeof projectiles>>['projectiles'] = [];
    const animations = new Set<string>();
    for (let step = 0; step < 16; step++) {
      await advance(page, 1);
      await page.clock.runFor(17);
      const first = drawn[0]?.id;
      const stone = (await projectiles(page)).projectiles.find(
        (candidate) => first === undefined || candidate.id === first,
      );
      if (stone) drawn.push(stone);
      animations.add((await unitSprite(page, slinger!))!.animation);
    }
    const after = await projectiles(page);
    const sprite = await unitSprite(page, slinger!);
    await page.clock.resume();

    expect(drawn.length).toBeGreaterThanOrEqual(6);
    expect(new Set(drawn.map((stone) => stone.id)).size).toBe(1);
    // A stone, not a javelin.
    expect(drawn[0]).toMatchObject({ frame: 'stone', texture: 'scenery-player-0' });
    // East on the map is down to the right on the screen: it flies away from the slinger.
    expect(drawn.at(-1)!.x).toBeGreaterThan(drawn[0]!.x + 60);
    expect(animations).toContain('throw');
    expect(sprite).toMatchObject({
      animation: 'throw',
      direction: 'se',
      texture: 'character-ape_thrower-player-0',
    });
    // It has landed: a burst where it hit, and the Samlare has lost 7.
    expect(after.burstsShown).toBe(1);
    const hit = unitsOf(await getState(page), 1).find((unit) => unit.id === enemy);
    expect(hit!.hp).toBe(UNIT_DEFS.samlare.hp - 7);
    expect(errors).toEqual([]);
  });

  test('a Slungare shows its sling, its range, its strike and its armour when it is selected', async ({
    page,
  }) => {
    await openGame(page, '&ai=0&fog=0&race=ape');
    const row = await openRow(page, 4);
    const slinger = await page.evaluate(
      ([x, y]) => window.__TEST__!.spawnUnit('slungare', 0, x + 1, y),
      [row.x, row.y] as const,
    );
    await advance(page, 2);
    const on = await tileToScreen(page, row.x + 1.5, row.y + 0.5);
    await page.mouse.click(on.x, on.y - 12);
    expect(await getSelection(page)).toEqual([slinger]);
    await expect.poll(() => hud(page)).toMatchObject({ title: 'Slungare', detail: 'Liv 45/45' });
    await expect
      .poll(() => page.evaluate(() => window.__TEST__!.getHudStats()))
      .toBe('Kast 7 · Räckvidd 7 · Slag 3 · Rustning 0');
  });
});
