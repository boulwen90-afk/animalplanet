import { BUILDING_DEFS } from '../../data/buildings';
import { RESOURCE_TYPES, type ResourceType } from '../../data/resources';
import type { CommandResult } from '../commands';
import { missingResources } from '../economy';
import { isBuilding } from '../entities';
import type { Building, GameState, PlayerId } from '../state';

/**
 * Trades one resource for another at a finished building of the player's
 * that trades: the building's lot of `pay` is taken from the side's stock,
 * and what the building gives for a lot is put in as `receive`. It happens
 * at once.
 */
export function trade(
  state: GameState,
  player: PlayerId,
  buildingId: number,
  pay: ResourceType,
  receive: ResourceType,
): CommandResult {
  const building = state.entities.find(
    (entity): entity is Building =>
      entity.id === buildingId && isBuilding(entity) && entity.owner === player,
  );
  const stock = state.players[player];
  const trades = building ? BUILDING_DEFS[building.type].trades : undefined;
  if (
    !building ||
    !stock ||
    !trades ||
    !building.complete ||
    pay === receive ||
    !RESOURCE_TYPES.includes(pay) ||
    !RESOURCE_TYPES.includes(receive)
  ) {
    return { ok: false, reason: 'invalid' };
  }
  const missing = missingResources(stock, { [pay]: trades.pay });
  if (missing.length > 0) return { ok: false, reason: 'insufficientResources', missing };
  stock.resources[pay] -= trades.pay;
  stock.resources[receive] += trades.receive;
  return { ok: true };
}
