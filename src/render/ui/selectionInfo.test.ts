import { describe, expect, it } from 'vitest';
import { createBuilding, createUnit } from '../../sim/entities';
import { openState, stateFromRows } from '../../sim/testUtils';
import { applyCommand } from '../../sim/commands';
import { advance } from '../../sim/tick';
import { noUpgrades } from '../../sim/upgrades';
import {
  fitScale,
  outcomeLayout,
  rectContains,
  resourceBarRect,
  selectionPanelRect,
} from './layout';
import { describeSelection, describeStats } from './selectionInfo';

describe('describeSelection', () => {
  it('is undefined when nothing is selected', () => {
    const state = openState(8, 8);
    createUnit(state, 'samlare', 0, 1, 1);
    expect(describeSelection(state.entities, new Set(), 0)).toBeUndefined();
    expect(describeSelection(state.entities, new Set([999]), 0)).toBeUndefined();
  });

  it('shows the name and hit points of a single unit', () => {
    const state = openState(8, 8);
    const unit = createUnit(state, 'samlare', 0, 1, 1);
    expect(describeSelection(state.entities, new Set([unit.id]), 0)).toEqual({
      title: 'Samlare',
      detail: 'Liv 40/40',
    });
  });

  it('shows current hit points when damaged', () => {
    const state = openState(8, 8);
    const unit = createUnit(state, 'samlare', 0, 1, 1);
    unit.hp = 17;
    expect(describeSelection(state.entities, new Set([unit.id]), 0)?.detail).toBe('Liv 17/40');
  });

  it('shows the name and hit points of a building', () => {
    const state = openState(8, 8);
    const building = createBuilding(state, 'storide', 0, 2, 2);
    expect(describeSelection(state.entities, new Set([building.id]), 0)).toEqual({
      title: 'Storide',
      detail: 'Liv 1500/1500',
    });
  });

  it('marks enemy entities', () => {
    const state = openState(8, 8);
    const enemy = createUnit(state, 'samlare', 1, 1, 1);
    expect(describeSelection(state.entities, new Set([enemy.id]), 0)?.title).toBe(
      'Samlare (Fiende)',
    );
  });

  it('counts several selected units', () => {
    const state = openState(8, 8);
    const selected = new Set([0, 1, 2].map((i) => createUnit(state, 'samlare', 0, 1 + i, 1).id));
    expect(describeSelection(state.entities, selected, 0)).toEqual({
      title: '3 enheter markerade',
      detail: 'Samlare ×3',
    });
  });
});

describe('describeSelection for a working unit', () => {
  function gatheringWorker() {
    const state = stateFromRows(['.......', '.......', '.....B.', '.......', '.......']);
    createBuilding(state, 'storide', 0, 1, 1);
    const worker = createUnit(state, 'samlare', 0, 4, 2);
    applyCommand(state, { type: 'gather', player: 0, unitIds: [worker.id], x: 5, y: 2 });
    return { state, worker };
  }

  it('shows what is being gathered and how much is carried', () => {
    const { state, worker } = gatheringWorker();
    advance(state, 60);
    expect(describeSelection(state.entities, new Set([worker.id]), 0)).toEqual({
      title: 'Samlare',
      detail: 'Liv 40/40 · Samlar mat 3/10',
    });
  });

  it('shows the load of a unit that has stopped gathering', () => {
    const { state, worker } = gatheringWorker();
    advance(state, 60);
    applyCommand(state, { type: 'move', player: 0, unitIds: [worker.id], x: 6, y: 4 });
    expect(describeSelection(state.entities, new Set([worker.id]), 0)?.detail).toBe(
      'Liv 40/40 · Bär 3 mat',
    );
  });

  it('does not reveal what an enemy unit is doing', () => {
    const { state, worker } = gatheringWorker();
    advance(state, 60);
    expect(describeSelection(state.entities, new Set([worker.id]), 1)).toEqual({
      title: 'Samlare (Fiende)',
      detail: 'Liv 40/40',
    });
  });
});

describe('describeSelection during construction', () => {
  function site() {
    const state = openState(10, 10);
    const worker = createUnit(state, 'samlare', 0, 3, 4);
    applyCommand(state, {
      type: 'build',
      player: 0,
      unitIds: [worker.id],
      building: 'visthus',
      x: 4,
      y: 4,
    });
    const building = state.entities.find((e) => e.kind === 'building')!;
    return { state, worker, building };
  }

  it('shows how far a building under construction has come', () => {
    const { state, building } = site();
    expect(describeSelection(state.entities, new Set([building.id]), 0)).toEqual({
      title: 'Visthus',
      detail: 'Liv 40/400 · Byggs 0 %',
    });
    advance(state, 100);
    // A quarter built: 10 % of the hit points plus a quarter of the other 90 %.
    expect(describeSelection(state.entities, new Set([building.id]), 0)?.detail).toBe(
      'Liv 130/400 · Byggs 25 %',
    );
  });

  it('shows only hit points once the building is finished', () => {
    const { state, building } = site();
    advance(state, 400);
    expect(describeSelection(state.entities, new Set([building.id]), 0)).toEqual({
      title: 'Visthus',
      detail: 'Liv 400/400',
    });
  });

  it('shows what a builder is building', () => {
    const { state, worker } = site();
    expect(describeSelection(state.entities, new Set([worker.id]), 0)?.detail).toBe(
      'Liv 40/40 · Bygger Visthus',
    );
    advance(state, 400);
    expect(describeSelection(state.entities, new Set([worker.id]), 0)?.detail).toBe('Liv 40/40');
  });
});

describe('describeSelection during a repair', () => {
  function damaged() {
    const state = openState(12, 12);
    const store = createBuilding(state, 'visthus', 0, 5, 5);
    store.hp = 100;
    const worker = createUnit(state, 'samlare', 0, 4, 5);
    applyCommand(state, { type: 'repair', player: 0, unitIds: [worker.id], buildingId: store.id });
    return { state, store, worker };
  }

  it('shows what a repairer is repairing', () => {
    const { state, worker } = damaged();
    state.players[0]!.resources.wood = 100;
    advance(state, 20);
    expect(describeSelection(state.entities, new Set([worker.id]), 0)?.detail).toBe(
      'Liv 40/40 · Lagar Visthus',
    );
  });

  it('says that the repair waits for wood when there is none', () => {
    const { state, worker } = damaged();
    state.players[0]!.resources.wood = 0;
    advance(state, 20);
    expect(describeSelection(state.entities, new Set([worker.id]), 0)?.detail).toBe(
      'Liv 40/40 · Lagar Visthus – väntar på trä',
    );
  });

  it('shows the life of the building as it grows, in whole numbers', () => {
    const { state, store } = damaged();
    state.players[0]!.resources.wood = 100;
    advance(state, 21);
    expect(store.hp).toBeGreaterThan(100);
    expect(describeSelection(state.entities, new Set([store.id]), 0)?.detail).toMatch(
      /^Liv \d+\/400$/,
    );
  });
});

describe('describeSelection for a building that shoots', () => {
  it('shows what a finished watchtower does to those it shoots at', () => {
    const state = openState(12, 12);
    const tower = createBuilding(state, 'vakttorn', 0, 5, 5);
    expect(describeSelection(state.entities, new Set([tower.id]), 0)).toEqual({
      title: 'Vakttorn',
      detail: 'Liv 500/500 · Skada 10 · Räckvidd 6',
    });
  });

  it('shows only how far the building has come while it is being built', () => {
    const state = openState(12, 12);
    const tower = createBuilding(state, 'vakttorn', 0, 5, 5);
    tower.complete = false;
    tower.hp = 50;
    expect(describeSelection(state.entities, new Set([tower.id]), 0)?.detail).toBe(
      'Liv 50/500 · Byggs 0 %',
    );
  });

  it('shows a stone tower`s life, what it takes and how far it reaches', () => {
    const state = openState(12, 12);
    state.players[0]!.upgrades.stoneTowers = 1;
    const tower = createBuilding(state, 'vakttorn', 0, 5, 5);
    const levels = state.players.map((side) => side.upgrades);
    expect(describeSelection(state.entities, new Set([tower.id]), 0, levels)).toEqual({
      title: 'Vakttorn',
      detail: 'Liv 800/800 · Skada 14 · Räckvidd 7',
    });
    // The other side's towers are as they were.
    const theirs = createBuilding(state, 'vakttorn', 1, 9, 9);
    expect(describeSelection(state.entities, new Set([theirs.id]), 1, levels)?.detail).toBe(
      'Liv 500/500 · Skada 10 · Räckvidd 6',
    );
  });

  it('shows the tigers` tower and hut with their own, lesser values', () => {
    const state = openState(12, 12);
    const tower = createBuilding(state, 'bambutorn', 0, 5, 5);
    const hut = createBuilding(state, 'balsamhydda', 0, 8, 8);
    const detail = (id: number) =>
      describeSelection(
        state.entities,
        new Set([id]),
        0,
        state.players.map((side) => side.upgrades),
      )?.detail;
    expect(detail(tower.id)).toBe('Liv 375/375 · Skada 9 · Räckvidd 6');
    expect(detail(hut.id)).toBe('Liv 263/263 · Läker 2 liv/s · Räckvidd 4');
    // One built once the side has Stentorn.
    state.players[0]!.upgrades.stoneTowers = 1;
    const stone = createBuilding(state, 'bambutorn', 0, 2, 2);
    expect(detail(stone.id)).toBe('Liv 600/600 · Skada 12 · Räckvidd 7');
  });

  it('shows the armour of a stone wall and a stone gate, and none for those of wood', () => {
    const state = openState(12, 12);
    const wood = createBuilding(state, 'palissad', 1, 2, 2);
    state.players[0]!.upgrades.stoneWalls = 1;
    const wall = createBuilding(state, 'palissad', 0, 5, 5);
    const gate = createBuilding(state, 'port', 0, 6, 5);
    gate.hp = 300;
    const levels = state.players.map((side) => side.upgrades);
    const detail = (id: number, player: 0 | 1) =>
      describeSelection(state.entities, new Set([id]), player, levels)?.detail;
    expect(detail(wall.id, 0)).toBe('Liv 500/500 · Rustning 2');
    expect(detail(gate.id, 0)).toBe('Liv 300/800 · Rustning 2');
    expect(detail(wood.id, 1)).toBe('Liv 250/250');
    // An enemy's stone wall shows its life, as other buildings of the enemy's do.
    expect(detail(wall.id, 1)).toBe('Liv 500/500');
  });

  it('shows how much a finished Örtstuga heals and how far it reaches', () => {
    const state = openState(12, 12);
    const hut = createBuilding(state, 'ortstuga', 0, 5, 5);
    expect(describeSelection(state.entities, new Set([hut.id]), 0)).toEqual({
      title: 'Örtstuga',
      detail: 'Liv 350/350 · Läker 3 liv/s · Räckvidd 4',
    });
    hut.complete = false;
    hut.hp = 35;
    expect(describeSelection(state.entities, new Set([hut.id]), 0)?.detail).toBe(
      'Liv 35/350 · Byggs 0 %',
    );
    const theirs = createBuilding(state, 'ortstuga', 1, 9, 9);
    expect(describeSelection(state.entities, new Set([theirs.id]), 0)).toEqual({
      title: 'Örtstuga (Fiende)',
      detail: 'Liv 350/350',
    });
  });

  it('shows only the life of a Bytesbod', () => {
    const state = openState(12, 12);
    const booth = createBuilding(state, 'bytesbod', 0, 5, 5);
    expect(describeSelection(state.entities, new Set([booth.id]), 0)).toEqual({
      title: 'Bytesbod',
      detail: 'Liv 350/350',
    });
  });

  it('does not tell what an enemy tower can do', () => {
    const state = openState(12, 12);
    const tower = createBuilding(state, 'vakttorn', 1, 5, 5);
    expect(describeSelection(state.entities, new Set([tower.id]), 0)).toEqual({
      title: 'Vakttorn (Fiende)',
      detail: 'Liv 500/500',
    });
  });
});

describe('fitScale', () => {
  it('leaves a text that fits at its full size', () => {
    expect(fitScale(120, 144)).toBe(1);
    expect(fitScale(144, 144)).toBe(1);
    expect(fitScale(0, 144)).toBe(1);
  });

  it('draws a text that is too wide just small enough to fit', () => {
    expect(fitScale(172, 144)).toBeCloseTo(144 / 172);
    expect(172 * fitScale(172, 144)).toBeCloseTo(144);
  });

  it('never makes a text smaller than three quarters, or than it is told', () => {
    expect(fitScale(400, 144)).toBe(0.75);
    expect(fitScale(400, 144, 0.9)).toBe(0.9);
  });
});

describe('describeStats', () => {
  const stats = (state: ReturnType<typeof openState>, id: number) =>
    describeStats(state, new Set([id]), 0);

  it('shows what a fighter does: its damage and its armour', () => {
    const state = openState(8, 8);
    const soldier = createUnit(state, 'ramkrigare', 0, 2, 2);
    expect(stats(state, soldier.id)).toBe('Skada 10 · Rustning 1');
  });

  it('shows what a gatherer does: its pace and its armour', () => {
    const state = openState(8, 8);
    const worker = createUnit(state, 'samlare', 0, 2, 2);
    expect(stats(state, worker.id)).toBe('Samlar 1/s · Rustning 0');
  });

  it('shows the apes` worker`s pace with both its decimals: 1,25 a second, not 1,3', () => {
    const state = openState(8, 8);
    const worker = createUnit(state, 'plockare', 0, 2, 2);
    expect(stats(state, worker.id)).toBe('Samlar 1,25/s · Rustning 0');
    state.players[0]!.upgrades = { ...noUpgrades(), gathering: 1 };
    expect(stats(state, worker.id)).toBe('Samlar 1,5/s (+20 %) · Rustning 0');
    state.players[0]!.upgrades.gathering = 2;
    expect(stats(state, worker.id)).toBe('Samlar 1,75/s (+40 %) · Rustning 0');
    // The apes' slinger and soldier, as the others'.
    const slinger = createUnit(state, 'slungare', 0, 3, 2);
    const brother = createUnit(state, 'stavbroder', 0, 4, 2);
    expect(stats(state, slinger.id)).toBe('Kast 7 · Räckvidd 7 · Slag 3 · Rustning 0');
    expect(stats(state, brother.id)).toBe('Skada 8 · Rustning 0');
  });

  it('counts the upgrades in, and says how much each has added', () => {
    const state = openState(8, 8);
    const soldier = createUnit(state, 'ramkrigare', 0, 2, 2);
    const worker = createUnit(state, 'samlare', 0, 3, 2);
    state.players[0]!.upgrades = { ...noUpgrades(), weapons: 2, armor: 1, gathering: 1 };
    expect(stats(state, soldier.id)).toBe('Skada 14 (+4) · Rustning 2 (+1)');
    expect(stats(state, worker.id)).toBe('Samlar 1,2/s (+20 %) · Rustning 1 (+1)');
    state.players[0]!.upgrades.gathering = 2;
    expect(stats(state, worker.id)).toBe('Samlar 1,4/s (+40 %) · Rustning 1 (+1)');
  });

  it('shows what a thrower does: its throw, how far it reaches, its strike and its armour', () => {
    const state = openState(8, 8);
    const thrower = createUnit(state, 'ramkastare', 0, 2, 2);
    expect(stats(state, thrower.id)).toBe('Kast 8 · Räckvidd 7 · Slag 3 · Rustning 0');
    state.players[0]!.upgrades = { ...noUpgrades(), weapons: 1, armor: 2, gathering: 0 };
    expect(stats(state, thrower.id)).toBe('Kast 10 (+2) · Räckvidd 7 · Slag 5 · Rustning 2 (+2)');
  });

  it('shows nothing for a building, several units, an enemy unit or one that has surrendered', () => {
    const state = openState(8, 8);
    const a = createUnit(state, 'ramkrigare', 0, 2, 2);
    const b = createUnit(state, 'ramkrigare', 0, 3, 2);
    const enemy = createUnit(state, 'ramkrigare', 1, 4, 2);
    const store = createBuilding(state, 'visthus', 0, 5, 5);
    expect(describeStats(state, new Set([a.id, b.id]), 0)).toBeUndefined();
    expect(stats(state, enemy.id)).toBeUndefined();
    expect(stats(state, store.id)).toBeUndefined();
    expect(describeStats(state, new Set(), 0)).toBeUndefined();
    a.task = { kind: 'flee', caveId: 1 };
    expect(stats(state, a.id)).toBeUndefined();
  });

  it('does not show the enemy`s upgrades on the player`s units', () => {
    const state = openState(8, 8);
    const soldier = createUnit(state, 'ramkrigare', 0, 2, 2);
    state.players[1]!.upgrades = { ...noUpgrades(), weapons: 2, armor: 2, gathering: 2 };
    expect(stats(state, soldier.id)).toBe('Skada 10 · Rustning 1');
  });
});

describe('describeSelection in combat', () => {
  it('shows that a unit is attacking', () => {
    const state = openState(10, 10);
    const soldier = createUnit(state, 'ramkrigare', 0, 2, 2);
    const enemy = createUnit(state, 'samlare', 1, 7, 2);
    applyCommand(state, { type: 'attack', player: 0, unitIds: [soldier.id], targetId: enemy.id });
    expect(describeSelection(state.entities, new Set([soldier.id]), 0)).toEqual({
      title: 'Ramkrigare',
      detail: 'Liv 100/100 · Anfaller',
    });
  });

  it('shows that a unit has surrendered, whoever it belongs to', () => {
    const state = openState(10, 10);
    const mine = createUnit(state, 'samlare', 0, 2, 2);
    const theirs = createUnit(state, 'samlare', 1, 7, 2);
    for (const unit of [mine, theirs]) {
      unit.hp = 0;
      unit.task = { kind: 'flee', caveId: 1 };
    }
    expect(describeSelection(state.entities, new Set([mine.id]), 0)?.detail).toBe(
      'Liv 0/40 · Har kapitulerat',
    );
    expect(describeSelection(state.entities, new Set([theirs.id]), 0)).toEqual({
      title: 'Samlare (Fiende)',
      detail: 'Liv 0/40 · Har kapitulerat',
    });
  });
});

describe('describeSelection for a unit that lies in ambush', () => {
  it('says "I bakhåll" for the player`s own unit, after what it does, and nothing of it for an enemy`s', () => {
    const state = openState(12, 12);
    const mine = createUnit(state, 'glodklo', 0, 3, 3);
    const worker = createUnit(state, 'strovare', 0, 4, 4);
    const theirs = createUnit(state, 'glodklo', 1, 8, 8);
    expect(describeSelection(state.entities, new Set([mine.id]), 0)?.detail).toBe('Liv 70/70');
    mine.hiddenFrom = 0b10;
    worker.hiddenFrom = 0b10;
    worker.carryType = 'wood';
    worker.carryAmount = 4;
    theirs.hiddenFrom = 0b100;
    expect(describeSelection(state.entities, new Set([mine.id]), 0)).toEqual({
      title: 'Glödklo',
      detail: 'Liv 70/70 · I bakhåll',
    });
    expect(describeSelection(state.entities, new Set([worker.id]), 0)?.detail).toBe(
      'Liv 30/30 · Bär 4 trä · I bakhåll',
    );
    expect(describeSelection(state.entities, new Set([theirs.id]), 0)).toEqual({
      title: 'Glödklo (Fiende)',
      detail: 'Liv 70/70',
    });
  });
});

describe('outcomeLayout', () => {
  it('centres the title and puts a button large enough to tap below it', () => {
    const { title, button } = outcomeLayout(1280, 720);
    expect(title.x).toBe(640);
    expect(button.x + button.width / 2).toBe(640);
    expect(button.y).toBeGreaterThan(title.y);
    expect(button.height).toBeGreaterThanOrEqual(44);
    expect(button.y + button.height).toBeLessThan(720);
  });

  it.each([
    [1280, 720],
    [390, 844],
    [844, 390],
    [320, 568],
  ])(
    'puts the map line under the title and "the same map" under the button on a %i×%i screen',
    (width, height) => {
      const { title, detail, button, sameMap } = outcomeLayout(width, height);
      expect(detail.x).toBe(width / 2);
      // The title is 56 pixels high and the line 16: neither touches the other or the button.
      expect(detail.y - 8).toBeGreaterThanOrEqual(title.y + 28);
      expect(detail.y + 8).toBeLessThanOrEqual(button.y);
      expect(title.y - 28).toBeGreaterThanOrEqual(0);
      expect(sameMap.x).toBe(button.x);
      expect(sameMap.width).toBe(button.width);
      expect(sameMap.height).toBeGreaterThanOrEqual(44);
      expect(sameMap.y).toBeGreaterThanOrEqual(button.y + button.height + 8);
      expect(sameMap.y + sameMap.height).toBeLessThanOrEqual(height);
      expect(sameMap.x).toBeGreaterThanOrEqual(16);
    },
  );
});

describe('resourceBarRect', () => {
  it('runs along the whole top edge', () => {
    const rect = resourceBarRect(1280);
    expect(rect).toMatchObject({ x: 0, y: 0, width: 1280 });
    expect(rectContains(rect, 640, 10)).toBe(true);
    expect(rectContains(rect, 640, rect.height + 5)).toBe(false);
  });
});

describe('selectionPanelRect', () => {
  it('sits in the bottom-left corner inside the view', () => {
    const rect = selectionPanelRect(1280, 720);
    expect(rect.x).toBeGreaterThanOrEqual(0);
    expect(rect.y + rect.height).toBeLessThanOrEqual(720);
    expect(rect.x + rect.width).toBeLessThan(1280 / 2);
    expect(rect.y).toBeGreaterThan(720 / 2);
  });

  it('shrinks to fit a narrow screen', () => {
    const rect = selectionPanelRect(200, 400);
    expect(rect.x + rect.width).toBeLessThanOrEqual(200);
  });

  it('rectContains tells inside from outside', () => {
    const rect = selectionPanelRect(1280, 720);
    expect(rectContains(rect, rect.x + 5, rect.y + 5)).toBe(true);
    expect(rectContains(rect, rect.x - 5, rect.y + 5)).toBe(false);
    expect(rectContains(rect, 640, 360)).toBe(false);
  });
});
