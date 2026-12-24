import { expect, test, type Page } from '@playwright/test';
import { BUILDING_DEFS } from '../../src/data/buildings';
import { RACES } from '../../src/data/races';
import { STRINGS } from '../../src/data/strings';
import type { Unit } from '../../src/sim/state';
import { UNIT_DEFS } from '../../src/data/units';
import {
  getSelection,
  getState,
  openBuildTab,
  openGame,
  tileToScreen,
  trackConsoleErrors,
} from './helpers';

const commandPanel = (page: Page) => page.evaluate(() => window.__TEST__!.getCommandPanel());

test('both sides are bears, each with the start of its race', async ({ page }) => {
  const errors = trackConsoleErrors(page);
  // Behind the start screen the match has not begun: nothing has been built or trained yet.
  await openGame(page, '&seed=4', { startScreen: true });
  const state = await getState(page);
  expect(state.tick).toBe(0);
  expect(state.players.map((side) => side.race)).toEqual(['bear', 'bear']);
  const { start } = RACES.bear;
  for (const owner of [0, 1]) {
    const mine = state.entities.filter((entity) => entity.owner === owner);
    expect(mine.filter((e) => e.kind === 'building').map((e) => e.type)).toEqual([start.building]);
    for (const { type, count } of start.units) {
      expect(mine.filter((e) => e.kind === 'unit' && e.type === type)).toHaveLength(count);
    }
  }
  expect(state.players[0]!.resources).toEqual(start.resources);
  expect(errors).toEqual([]);
});

test('everything a side of bears starts with is drawn from pictures of its race', async ({
  page,
}) => {
  await openGame(page, '&seed=4&fog=0');
  const state = await getState(page);
  for (const entity of state.entities) {
    const sprite = await page.evaluate(
      ({ id, kind }) =>
        kind === 'unit'
          ? window.__TEST__!.getUnitSprite(id)
          : window.__TEST__!.getBuildingSprite(id),
      { id: entity.id, kind: entity.kind },
    );
    expect(sprite, `${entity.type} of side ${entity.owner}`).not.toBeNull();
    expect(sprite!.texture).toContain('bear_');
    expect(sprite!.texture).toContain(`player-${entity.owner}`);
  }
});

test('the build menu of a worker holds the buildings of its race, and no others', async ({
  page,
}) => {
  await openGame(page, '&seed=4');
  const state = await getState(page);
  const worker = state.entities.find((e): e is Unit => e.kind === 'unit' && e.owner === 0)!;
  const at = await tileToScreen(page, worker.x, worker.y);
  await page.mouse.click(at.x, at.y - 4);
  expect(await getSelection(page)).toEqual([worker.id]);

  // Every tab of the menu, one after the other.
  const offered: string[] = [];
  const panel = await commandPanel(page);
  const tabs = panel.tabs.length > 0 ? panel.tabs.map((tab) => tab.label) : [''];
  for (const tab of tabs) {
    if (tab) await openBuildTab(page, tab);
    offered.push(...(await commandPanel(page)).buttons.map((button) => button.label));
  }
  // Every tab also has the button for mending, which builds nothing.
  const builds = offered.filter((label) => label !== STRINGS.hud.repair);
  const race = RACES.bear;
  const buildable = race.buildings.filter((type) => BUILDING_DEFS[type].buildTime > 0);
  expect(buildable).toEqual(expect.arrayContaining([...UNIT_DEFS[worker.type].builds]));
  expect(builds.sort()).toEqual(
    buildable.map((type) => STRINGS.hud.build(STRINGS.buildings[type])).sort(),
  );
});
