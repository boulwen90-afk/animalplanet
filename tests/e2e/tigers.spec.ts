import { expect, test, type Page } from '@playwright/test';
import { BUILDING_DEFS } from '../../src/data/buildings';
import { SIM_CONFIG } from '../../src/data/sim';
import { UNIT_DEFS } from '../../src/data/units';
import type { Building, GameState, Unit } from '../../src/sim/state';
import {
  buildNearHome,
  finger,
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

test.describe('the choice of clan on the start screen', () => {
  test('shows the bears on both sides, and a press goes on to the tigers, the apes and round again', async ({
    page,
  }) => {
    const errors = trackConsoleErrors(page);
    await openGame(page, '', { startScreen: true });
    const screen = await startScreen(page);
    expect(screen.visible).toBe(true);
    expect(screen.clans.own).toMatchObject({
      id: 'bear',
      title: 'Din klan: björnar',
      label: 'Järnramarna ›',
    });
    expect(screen.clans.enemy).toMatchObject({
      id: 'bear',
      title: 'Motståndare: björnar',
      label: 'Järnramarna ›',
    });
    expect(screen.help).toContain('bygg en Krigshall och träna Ramkrigare');
    expect(screen.help).toContain('Förstör fiendens Storide');
    // Side by side under the text and above the map, each wide and high enough to press.
    expect(screen.clans.enemy.y).toBe(screen.clans.own.y);
    expect(screen.clans.own.x + screen.clans.own.width / 2).toBeLessThan(
      screen.clans.enemy.x - screen.clans.enemy.width / 2,
    );
    expect(screen.clans.own.y + 22).toBeLessThan(screen.map.y - 22);
    expect(screen.clans.own.width).toBeGreaterThanOrEqual(140);

    // The player's own clan: the text follows it.
    await page.mouse.click(screen.clans.own.x, screen.clans.own.y);
    let now = await startScreen(page);
    expect(now.clans.own).toMatchObject({
      id: 'tiger',
      title: 'Din klan: tigrar',
      label: 'Glödklorna ›',
    });
    expect(now.clans.enemy.id).toBe('bear');
    expect(now.help).toContain('bygg en Klohall och träna Glödklor');
    expect(now.help).toContain('Förstör fiendens Storide');

    // The opponent's clan: the main building to tear down is theirs.
    await page.mouse.click(screen.clans.enemy.x, screen.clans.enemy.y);
    now = await startScreen(page);
    expect(now.clans.enemy).toMatchObject({
      id: 'tiger',
      title: 'Motståndare: tigrar',
      label: 'Glödklorna ›',
    });
    expect(now.help).toContain('Förstör fiendens Glödhov');

    // On to the apes, the third clan.
    await page.mouse.click(screen.clans.own.x, screen.clans.own.y);
    await page.mouse.click(screen.clans.enemy.x, screen.clans.enemy.y);
    now = await startScreen(page);
    expect(now.clans.own).toMatchObject({
      id: 'ape',
      title: 'Din klan: apor',
      label: 'Lianbrödraskapet ›',
    });
    expect(now.clans.enemy).toMatchObject({
      id: 'ape',
      title: 'Motståndare: apor',
      label: 'Lianbrödraskapet ›',
    });
    expect(now.help).toContain('bygg en Stavgård och träna Stavbröder');
    expect(now.help).toContain('Förstör fiendens Kronträd');

    // Round to the bears again. Nothing has started meanwhile.
    await page.mouse.click(screen.clans.own.x, screen.clans.own.y);
    await page.mouse.click(screen.clans.enemy.x, screen.clans.enemy.y);
    now = await startScreen(page);
    expect([now.clans.own.id, now.clans.enemy.id]).toEqual(['bear', 'bear']);
    expect(now.visible).toBe(true);
    expect((await getState(page)).tick).toBe(0);
    expect(errors).toEqual([]);
  });

  test('"Starta" with the bears on both sides starts the match at once, as before', async ({
    page,
  }) => {
    const errors = trackConsoleErrors(page);
    await openGame(page, '', { startScreen: true });
    const before = await getState(page);
    const { button } = await startScreen(page);
    await page.mouse.click(button.x, button.y);
    await expect.poll(async () => (await getState(page)).tick).toBeGreaterThan(0);
    const state = await getState(page);
    expect(state.players.map((side) => side.race)).toEqual(['bear', 'bear']);
    // The very match that waited behind the start screen.
    expect(state.map.terrain).toEqual(before.map.terrain);
    expect(typesOf(state, 0)).toEqual(['samlare', 'storide']);
    expect(errors).toEqual([]);
  });

  test('choosing the tigers, then "Starta", plays as tigers against bears, and the choice is remembered', async ({
    page,
  }) => {
    test.slow();
    const errors = trackConsoleErrors(page);
    await openGame(page, '', { startScreen: true });
    const bears = await getState(page);
    const screen = await startScreen(page);
    await page.mouse.click(screen.clans.own.x, screen.clans.own.y);
    await page.mouse.click(screen.button.x, screen.button.y);

    // The page loads itself again, straight into the match.
    await restarted(page);
    expect(await racesOf(page)).toEqual(['tiger', 'bear']);
    const state = await getState(page);
    expect(typesOf(state, 0)).toEqual(['glodhov', 'strovare']);
    // The match is running: the computer may have built something of the bears' by now.
    expect(typesOf(state, 1)).toEqual(expect.arrayContaining(['samlare', 'storide']));
    expect(typesOf(state, 1)).not.toEqual(expect.arrayContaining(['glodhov']));
    expect(typesOf(state, 1)).not.toEqual(expect.arrayContaining(['strovare']));
    expect(unitsOf(state, 0)).toHaveLength(3);
    expect(buildingsOf(state, 0)[0]!.maxHp).toBe(BUILDING_DEFS.glodhov.hp);
    // The same land and the same places: only the clan is another.
    expect(state.map.terrain).toEqual(bears.map.terrain);
    expect(state.map.startPositions).toEqual(bears.map.startPositions);

    // The tigers are drawn with pictures of their own.
    const [main] = buildingsOf(state, 0);
    const [worker] = unitsOf(state, 0);
    const pictures = await page.evaluate(
      ([buildingId, unitId]) => [
        window.__TEST__!.getBuildingSprite(buildingId)?.texture,
        window.__TEST__!.getUnitSprite(unitId)?.texture,
      ],
      [main!.id, worker!.id] as const,
    );
    expect(pictures).toEqual(['building-tiger_main-player-0', 'character-tiger_worker-player-0']);

    // Opening the page anew shows the start screen with the tigers chosen.
    await page.reload();
    await page.waitForFunction(() => window.__TEST__?.ready === true);
    const again = await startScreen(page);
    expect(again.visible).toBe(true);
    expect(again.clans.own).toMatchObject({
      id: 'tiger',
      title: 'Din klan: tigrar',
      label: 'Glödklorna ›',
    });
    expect(again.clans.enemy.id).toBe('bear');
    expect(await racesOf(page)).toEqual(['tiger', 'bear']);
    expect(errors).toEqual([]);
  });

  test('choosing the tigers for the opponent plays bears against a computer that builds as tigers', async ({
    page,
  }) => {
    test.slow();
    const errors = trackConsoleErrors(page);
    await openGame(page, '&fog=0', { startScreen: true });
    const screen = await startScreen(page);
    await page.mouse.click(screen.clans.enemy.x, screen.clans.enemy.y);
    await page.mouse.click(screen.button.x, screen.button.y);
    await restarted(page);
    expect(await racesOf(page)).toEqual(['bear', 'tiger']);

    await advance(page, 6 * MINUTE);
    const state = await getState(page);
    const theirs = typesOf(state, 1);
    expect(theirs).toEqual(expect.arrayContaining(['glodhov', 'lya', 'klohall', 'strovare']));
    // Nothing of the bears is on the tigers' side.
    const tigers = new Set<string>([
      'glodhov',
      'djungelgomma',
      'klohall',
      'lya',
      'fruktlund',
      'fiskebrygga',
      'bambutorn',
      'glodhard',
      'kastgard',
      'bambuvall',
      'bambuport',
      'balsamhydda',
      'bytestalt',
      'strovare',
      'glodklo',
      'gnistkastare',
    ]);
    expect(theirs.filter((type) => !tigers.has(type))).toEqual([]);
    // Every one of them is drawn with a picture of the tigers.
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
    expect(
      textures.filter((texture) => !/^(building|character)-tiger_/.test(texture ?? '')),
    ).toEqual([]);
    expect(errors).toEqual([]);
  });

  test('?race= and ?enemy= name the clans, and a name that is no clan gives the bears', async ({
    page,
  }) => {
    // The game is opened four times.
    test.slow();
    const errors = trackConsoleErrors(page);
    await openGame(page, '&race=tiger&enemy=tiger');
    expect(await racesOf(page)).toEqual(['tiger', 'tiger']);
    await openGame(page, '&race=bear&enemy=tiger');
    expect(await racesOf(page)).toEqual(['bear', 'tiger']);
    // The start screen shows the clans the match behind it is between.
    await openGame(page, '&race=tiger&enemy=tiger', { startScreen: true });
    const named = await startScreen(page);
    expect([named.clans.own.id, named.clans.enemy.id]).toEqual(['tiger', 'tiger']);
    expect(named.help).toContain('bygg en Klohall');
    await openGame(page, '&race=dragon', { startScreen: true });
    expect(await racesOf(page)).toEqual(['bear', 'bear']);
    expect((await startScreen(page)).clans.own.label).toBe('Järnramarna ›');
    expect(errors).toEqual([]);
  });
});

test.describe('playing as the tigers', () => {
  test('the build menu has the tigers’ buildings under its three tabs', async ({ page }) => {
    const errors = trackConsoleErrors(page);
    await openGame(page, '&ai=0&race=tiger');
    const state = await getState(page);
    const [worker] = unitsOf(state, 0);
    await lookAt(page, worker!.x, worker!.y);
    const on = await tileToScreen(page, worker!.x, worker!.y);
    await page.mouse.click(on.x, on.y - 4);
    expect(await getSelection(page)).toEqual([worker!.id]);
    expect((await hud(page)).title).toBe('Strövare');

    const labels = async (tab: string) => {
      await openBuildTab(page, tab);
      return (await commandPanel(page)).buttons.map((button) => button.label);
    };
    expect(await labels('Ekonomi')).toEqual([
      'Bygg Djungelgömma',
      'Bygg Lya',
      'Bygg Fruktlund',
      'Bygg Fiskebrygga',
      'Bygg Bytestält',
      'Laga',
    ]);
    expect(await labels('Armé')).toEqual([
      'Bygg Klohall',
      'Bygg Glödhärd',
      'Bygg Kastgård',
      'Laga',
    ]);
    expect(await labels('Försvar')).toEqual([
      'Bygg Bambutorn',
      'Bygg Bambuvall',
      'Bygg Bambuport',
      'Bygg Balsamhydda',
      'Laga',
    ]);
    expect(errors).toEqual([]);
  });

  test('a Klohall is built and trains a Glödklo, drawn with the tigers’ pictures', async ({
    page,
  }) => {
    test.slow();
    const errors = trackConsoleErrors(page);
    await openGame(page, '&ai=0&fog=0&race=tiger');
    const HALL = BUILDING_DEFS.klohall;
    const CLAW = UNIT_DEFS.glodklo;
    await stockUp(page, HALL.cost.wood! + CLAW.cost.wood!);
    const { buildingId } = await buildNearHome(page, 'klohall', 'front');
    let state = await getState(page);
    const hall = buildingsOf(state, 0).find((building) => building.id === buildingId)!;
    expect([hall.hp, hall.maxHp]).toEqual([HALL.hp, HALL.hp]);
    expect(
      await page.evaluate((id) => window.__TEST__!.getBuildingSprite(id), buildingId),
    ).toMatchObject({ texture: 'building-tiger_barracks-player-0', frame: 'complete' });

    await select(page, hall);
    expect((await hud(page)).title).toBe('Klohall');
    const [button] = (await commandPanel(page)).buttons;
    expect(button).toMatchObject({ label: 'Träna Glödklo', cost: '60 mat, 25 trä' });
    await page.mouse.click(button!.x, button!.y);
    await advance(page, CLAW.trainTime * SECOND + 2 * SECOND);
    state = await getState(page);
    const claw = unitsOf(state, 0).find((unit) => unit.type === 'glodklo');
    expect(claw).toBeDefined();
    expect(claw!.hp).toBe(CLAW.hp);
    await lookAt(page, claw!.x, claw!.y);
    await expect
      .poll(() => page.evaluate((id) => window.__TEST__!.getUnitSprite(id)?.texture, claw!.id))
      .toBe('character-tiger_raider-player-0');
    expect(errors).toEqual([]);
  });

  test('the tigers defend less well than the bears: their tower, hut and forge show their own values', async ({
    page,
  }) => {
    test.slow();
    const errors = trackConsoleErrors(page);
    await openGame(page, '&ai=0&fog=0&race=tiger');
    const TOWER = BUILDING_DEFS.bambutorn;
    const HUT = BUILDING_DEFS.balsamhydda;
    const FORGE = BUILDING_DEFS.glodhard;
    await stockUp(page, TOWER.cost.wood! + HUT.cost.wood! + FORGE.cost.wood!);
    const built = async (
      type: 'bambutorn' | 'balsamhydda' | 'glodhard',
      side: 'behind' | 'front',
    ) => {
      const { buildingId } = await buildNearHome(page, type, side);
      return buildingsOf(await getState(page), 0).find((building) => building.id === buildingId)!;
    };
    // The hut behind the main building, so that the tall tower does not stand in front of it.
    const hut = await built('balsamhydda', 'behind');
    const forge = await built('glodhard', 'front');
    const tower = await built('bambutorn', 'front');

    // The bears' tower takes 10 a shot and their hut heals 3 a second.
    await select(page, tower);
    expect(await hud(page)).toMatchObject({
      title: 'Bambutorn',
      detail: 'Liv 375/375 · Skada 9 · Räckvidd 6',
    });
    await select(page, hut);
    expect(await hud(page)).toMatchObject({
      title: 'Balsamhydda',
      detail: 'Liv 263/263 · Läker 2 liv/s · Räckvidd 4',
    });
    // The forge tells what the upgrades give the tigers: their own worker, and 3 for the tower.
    await select(page, forge);
    expect((await commandPanel(page)).buttons.map((b) => [b.label, b.info])).toEqual([
      ['Vapen I', '+2 skada, soldater'],
      ['Rustning I', '+1 rustning, alla'],
      ['Verktyg I', '+20 % fart, Strövare'],
      ['Stenmur', '+100 % liv, +2 rustning'],
      ['Stentorn', '+60 % liv, +3 skada, +1 räckvidd'],
    ]);
    expect(errors).toEqual([]);
  });

  test('when the room is full the message names the Lya, and a Lya gives room for five more', async ({
    page,
  }) => {
    const errors = trackConsoleErrors(page);
    await openGame(page, '&ai=0&race=tiger');
    const [main] = buildingsOf(await getState(page), 0);
    await select(page, main!);
    expect((await hud(page)).title).toBe('Glödhov');
    const train = async () => {
      const [button] = (await commandPanel(page)).buttons;
      expect(button!.label).toBe('Träna Strövare');
      await page.mouse.click(button!.x, button!.y);
    };
    await train();
    await train();
    expect(await notice(page)).toBe('');
    await train();
    await expect.poll(() => notice(page)).toBe('Ingen plats – bygg en Lya');

    await buildNearHome(page, 'lya');
    await expect
      .poll(() => page.evaluate(() => window.__TEST__!.getResourceBar().population))
      .toBe('Befolkning 5/10');
    expect(errors).toEqual([]);
  });
});

for (const [width, height] of [
  [1280, 720],
  [390, 844],
  [320, 568],
] as const) {
  test.describe(`the build menu on a ${width}×${height} screen`, () => {
    test.use({ viewport: { width, height } });

    for (const race of ['bear', 'tiger', 'ape'] as const) {
      test(`every button's texts stay on the button, for the ${race}s`, async ({ page }) => {
        const errors = trackConsoleErrors(page);
        await openGame(page, `&ai=0&race=${race}`);
        const [worker] = unitsOf(await getState(page), 0);
        await lookAt(page, worker!.x, worker!.y);
        const on = await tileToScreen(page, worker!.x, worker!.y);
        await page.mouse.click(on.x, on.y - 4);
        expect(await getSelection(page)).toEqual([worker!.id]);

        const tabs = (await commandPanel(page)).tabs.map((tab) => tab.label);
        expect(tabs).toEqual(['Ekonomi', 'Armé', 'Försvar']);
        let seen = 0;
        for (const tab of tabs) {
          await openBuildTab(page, tab);
          for (const button of (await commandPanel(page)).buttons) {
            // Eight pixels of air on each side of the text.
            expect(button.textWidth, `${button.label} on ${button.width} px`).toBeLessThanOrEqual(
              button.width - 16,
            );
            expect(button.textWidth).toBeGreaterThan(0);
            seen++;
          }
        }
        // Thirteen buildings less the main one, and "Laga" under each tab.
        expect(seen).toBe(15);
        expect(errors).toEqual([]);
      });
    }
  });
}

test.describe('the choice of clan on a phone', () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });

  test('both buttons fit a 390 px wide screen and answer to a finger', async ({ page }) => {
    test.slow();
    const errors = trackConsoleErrors(page);
    await openGame(page, '', { startScreen: true });
    const touch = await finger(page);
    const screen = await startScreen(page);
    const { own, enemy } = screen.clans;
    expect(own.x - own.width / 2).toBeGreaterThanOrEqual(16);
    expect(enemy.x + enemy.width / 2).toBeLessThanOrEqual(390 - 16);
    expect(own.x + own.width / 2).toBeLessThan(enemy.x - enemy.width / 2);
    expect(own.y + 22).toBeLessThan(screen.map.y - 22);
    expect(screen.button.y + 26).toBeLessThanOrEqual(844);

    await touch.tap(own.x, own.y);
    await touch.tap(enemy.x, enemy.y);
    const now = await startScreen(page);
    expect([now.clans.own.title, now.clans.enemy.title]).toEqual([
      'Din klan: tigrar',
      'Motståndare: tigrar',
    ]);
    expect([now.clans.own.label, now.clans.enemy.label]).toEqual(['Glödklorna ›', 'Glödklorna ›']);
    expect((await getState(page)).tick).toBe(0);

    await touch.tap(screen.button.x, screen.button.y);
    await restarted(page);
    expect(await racesOf(page)).toEqual(['tiger', 'tiger']);
    expect(errors).toEqual([]);
  });
});

for (const [name, width, height] of [
  ['the smallest phone', 320, 568],
  ['a small phone held sideways', 667, 375],
  ['a phone held sideways', 844, 390],
] as const) {
  test.describe(`the start screen on ${name}`, () => {
    test.use({ viewport: { width, height }, hasTouch: true, isMobile: true });

    test(`fits ${width}×${height} with the clans on it: nothing is off the screen or on top of another part`, async ({
      page,
    }) => {
      const errors = trackConsoleErrors(page);
      await openGame(page, '', { startScreen: true });
      const touch = await finger(page);
      // With the longest names: apes against apes.
      const first = await startScreen(page);
      for (const clan of [first.clans.own, first.clans.enemy]) {
        await touch.tap(clan.x, clan.y);
        await touch.tap(clan.x, clan.y);
      }
      const screen = await startScreen(page);
      expect([screen.clans.own.id, screen.clans.enemy.id]).toEqual(['ape', 'ape']);
      const { own, enemy } = screen.clans;
      expect(own.x - own.width / 2).toBeGreaterThanOrEqual(16);
      expect(enemy.x + enemy.width / 2).toBeLessThanOrEqual(width - 16);
      expect(own.width).toBeGreaterThanOrEqual(140);
      // The clans are above the map, and the start button is on the screen.
      expect(own.y + 22).toBeLessThanOrEqual(screen.map.y - 22);
      expect(screen.button.y + 26).toBeLessThanOrEqual(height);
      for (const level of screen.levels) {
        expect(level.y + 22).toBeLessThanOrEqual(height);
        expect(level.y - 22).toBeGreaterThanOrEqual(own.y + 22);
      }
      expect(errors).toEqual([]);
    });
  });
}
