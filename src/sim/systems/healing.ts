import { BUILDING_DEFS } from '../../data/buildings';
import { SIM_CONFIG } from '../../data/sim';
import { UNIT_DEFS } from '../../data/units';
import { buildingCentre, hasSurrendered } from '../entities';
import { length } from '../math';
import type { Building, Entity, GameState, Unit } from '../state';

/**
 * True for a unit that healing does something for: one that has lost life,
 * and has neither been beaten nor given up.
 */
export function canBeHealed(unit: Unit): boolean {
  return unit.hp > 0 && unit.hp < UNIT_DEFS[unit.type].hp && !hasSurrendered(unit);
}

/** True for a finished building that heals, and has the unit, one of its own side's, within its reach. */
function reaches(building: Building, unit: Unit): boolean {
  const heals = BUILDING_DEFS[building.type].heals;
  if (!heals || !building.complete || building.owner !== unit.owner) return false;
  const centre = buildingCentre(building);
  return length(unit.x - centre.x, unit.y - centre.y) <= heals.range;
}

/**
 * The life per second a unit is given back by its side's buildings: that of
 * the strongest one that reaches it. Two buildings do not heal twice as
 * fast as one. 0 for a unit no building reaches, and for one that cannot be
 * healed.
 */
export function healingOf(entities: readonly Entity[], unit: Unit): number {
  if (!canBeHealed(unit)) return 0;
  let best = 0;
  for (const entity of entities) {
    if (entity.kind !== 'building' || !reaches(entity, unit)) continue;
    best = Math.max(best, BUILDING_DEFS[entity.type].heals?.hpPerSecond ?? 0);
  }
  return best;
}

/**
 * How many whole points of life healing at a pace gives in one step. Life
 * is counted in whole points, so the points of a second are spread evenly
 * over its steps: at 2 a second, one in every tenth step.
 */
export function pointsThisStep(tick: number, perSecond: number): number {
  const perStep = perSecond / SIM_CONFIG.ticksPerSecond;
  return Math.floor((tick + 1) * perStep + 1e-9) - Math.floor(tick * perStep + 1e-9);
}

/**
 * Runs one simulation step of the buildings that heal: every hurt unit of
 * a side that stands within reach of one of the side's finished healing
 * buildings gets life back, up to the life it has when whole. A unit that
 * is fighting is healed like any other.
 */
export function healUnits(state: GameState): void {
  const healers = state.entities.filter(
    (entity): entity is Building =>
      entity.kind === 'building' &&
      entity.complete &&
      BUILDING_DEFS[entity.type].heals !== undefined,
  );
  if (healers.length === 0) return;
  for (const entity of state.entities) {
    if (entity.kind !== 'unit') continue;
    const points = pointsThisStep(state.tick, healingOf(healers, entity));
    if (points > 0) entity.hp = Math.min(UNIT_DEFS[entity.type].hp, entity.hp + points);
  }
}
