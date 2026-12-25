import { describe, expect, it } from 'vitest';
import { BUILDING_DEFS } from '../../data/buildings';
import { RACES } from '../../data/races';
import type { ResourceType } from '../../data/resources';
import { UNIT_DEFS } from '../../data/units';
import { applyCommand, checkCommand } from '../commands';
import { createBuilding } from '../entities';
import { openState } from '../testUtils';
import { advance } from '../tick';

const BOOTH = BUILDING_DEFS.bytesbod;

/** An open map with a finished Bytesbod of side 0 and 300 of each resource for both sides. */
function setup() {
  const state = openState(30, 30);
  const booth = createBuilding(state, 'bytesbod', 0, 10, 10);
  state.players[0]!.resources = { food: 300, wood: 300 };
  state.players[1]!.resources = { food: 300, wood: 300 };
  const trade = (
    pay: ResourceType,
    receive: ResourceType,
    buildingId = booth.id,
    player: 0 | 1 = 0,
  ) => applyCommand(state, { type: 'trade', player, buildingId, pay, receive });
  return { state, booth, trade };
}

describe('the data', () => {
  it('the Bytesbod: 2 by 2 tiles, 100 wood, 350 life, built in 25 s, under the tab for the economy', () => {
    expect(BOOTH).toMatchObject({
      menu: 'economy',
      size: 2,
      cost: { wood: 100 },
      hp: 350,
      buildTime: 25,
      dropoff: false,
    });
    expect(BOOTH.trades).toEqual({ pay: 100, receive: 50 });
    expect(UNIT_DEFS.samlare.builds).toContain('bytesbod');
    expect(RACES.bear.buildings).toContain('bytesbod');
  });

  it('no other building trades but the Bytestält of the tigers and the Byteskoja of the apes, and a trade always gives less than it takes', () => {
    const trading = Object.entries(BUILDING_DEFS).filter(([, def]) => def.trades);
    expect(trading.map(([type]) => type)).toEqual(['bytesbod', 'bytestalt', 'byteskoja']);
    expect(BUILDING_DEFS.bytestalt.trades).toEqual(BOOTH.trades);
    expect(BUILDING_DEFS.byteskoja.trades).toEqual(BOOTH.trades);
    expect(BOOTH.trades!.receive).toBeLessThan(BOOTH.trades!.pay);
  });
});

describe('trading at the Bytesbod', () => {
  it('gives 50 food for 100 wood, at once', () => {
    const { state, trade } = setup();
    expect(trade('wood', 'food')).toEqual({ ok: true });
    expect(state.players[0]!.resources).toEqual({ food: 350, wood: 200 });
  });

  it('gives 50 wood for 100 food', () => {
    const { state, trade } = setup();
    expect(trade('food', 'wood')).toEqual({ ok: true });
    expect(state.players[0]!.resources).toEqual({ food: 200, wood: 350 });
  });

  it('can be done again and again, for as long as there is a lot to pay with', () => {
    const { state, trade } = setup();
    expect(trade('wood', 'food')).toEqual({ ok: true });
    expect(trade('wood', 'food')).toEqual({ ok: true });
    expect(trade('wood', 'food')).toEqual({ ok: true });
    expect(state.players[0]!.resources).toEqual({ food: 450, wood: 0 });
    expect(trade('wood', 'food')).toEqual({
      ok: false,
      reason: 'insufficientResources',
      missing: ['wood'],
    });
    expect(state.players[0]!.resources).toEqual({ food: 450, wood: 0 });
  });

  it('is refused when the side has less than a lot of what it pays with, however much it has of the other', () => {
    const { state, trade } = setup();
    state.players[0]!.resources = { food: 99, wood: 5000 };
    expect(trade('food', 'wood')).toEqual({
      ok: false,
      reason: 'insufficientResources',
      missing: ['food'],
    });
    expect(state.players[0]!.resources).toEqual({ food: 99, wood: 5000 });
    state.players[0]!.resources.food = 100;
    expect(trade('food', 'wood')).toEqual({ ok: true });
    expect(state.players[0]!.resources).toEqual({ food: 0, wood: 5050 });
  });

  it('does not touch the other side`s stock, and the other side cannot trade at it', () => {
    const { state, booth, trade } = setup();
    expect(trade('wood', 'food', booth.id, 1)).toEqual({ ok: false, reason: 'invalid' });
    trade('wood', 'food');
    expect(state.players[1]!.resources).toEqual({ food: 300, wood: 300 });
  });

  it('is refused at a booth that is not finished, at other buildings and at nothing', () => {
    const { state, booth, trade } = setup();
    const forge = createBuilding(state, 'smedja', 0, 14, 14);
    expect(trade('wood', 'food', forge.id)).toEqual({ ok: false, reason: 'invalid' });
    expect(trade('wood', 'food', 9999)).toEqual({ ok: false, reason: 'invalid' });
    booth.complete = false;
    expect(trade('wood', 'food')).toEqual({ ok: false, reason: 'invalid' });
    expect(state.players[0]!.resources).toEqual({ food: 300, wood: 300 });
  });

  it('is refused for a resource against itself, and for what is not a resource', () => {
    const { state, trade } = setup();
    expect(trade('wood', 'wood')).toEqual({ ok: false, reason: 'invalid' });
    expect(trade('gold' as ResourceType, 'food')).toEqual({ ok: false, reason: 'invalid' });
    expect(trade('wood', 'gold' as ResourceType)).toEqual({ ok: false, reason: 'invalid' });
    expect(state.players[0]!.resources).toEqual({ food: 300, wood: 300 });
  });

  it('can be asked about without being done', () => {
    const { state, booth } = setup();
    const command = {
      type: 'trade',
      player: 0,
      buildingId: booth.id,
      pay: 'wood',
      receive: 'food',
    } as const;
    expect(checkCommand(state, command)).toEqual({ ok: true });
    expect(state.players[0]!.resources).toEqual({ food: 300, wood: 300 });
  });

  it('a booth that is torn down trades no more; what was traded stays', () => {
    const { state, booth, trade } = setup();
    trade('wood', 'food');
    state.entities.splice(state.entities.indexOf(booth), 1);
    advance(state, 5);
    expect(trade('wood', 'food')).toEqual({ ok: false, reason: 'invalid' });
    expect(state.players[0]!.resources).toEqual({ food: 350, wood: 200 });
  });
});
