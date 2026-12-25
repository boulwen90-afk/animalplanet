import { BUILDING_DEFS, type BuildingType } from '../data/buildings';
import { POPULATION_CONFIG } from '../data/population';
import { UNIT_DEFS, type UnitType } from '../data/units';
import type { Point } from './map/iso';
import type { Building, Entity, GameState, PlayerId, Unit } from './state';
import { buildingMaxHp, upgradesOf } from './upgrades';

/** Adds a unit standing on the centre of a tile. */
export function createUnit(
  state: GameState,
  type: UnitType,
  owner: PlayerId,
  tileX: number,
  tileY: number,
): Unit {
  const unit: Unit = {
    id: state.nextEntityId++,
    kind: 'unit',
    type,
    owner,
    x: tileX + 0.5,
    y: tileY + 0.5,
    prevX: tileX + 0.5,
    prevY: tileY + 0.5,
    hp: UNIT_DEFS[type].hp,
    path: [],
    task: { kind: 'idle' },
    carryType: null,
    carryAmount: 0,
    carryLoad: null,
    attackCooldown: 0,
    exposedTicks: 0,
    hiddenFrom: 0,
  };
  state.entities.push(unit);
  return unit;
}

/** Adds a building whose footprint starts at tile (tileX, tileY). */
export function createBuilding(
  state: GameState,
  type: BuildingType,
  owner: PlayerId,
  tileX: number,
  tileY: number,
): Building {
  const maxHp = buildingMaxHp(upgradesOf(state, owner), type);
  const building: Building = {
    id: state.nextEntityId++,
    kind: 'building',
    type,
    owner,
    x: tileX,
    y: tileY,
    hp: maxHp,
    maxHp,
    complete: true,
    buildProgress: 0,
    queue: [],
    trainTicks: 0,
    research: [],
    researchTicks: 0,
    attackCooldown: 0,
    repairCredit: 0,
  };
  state.entities.push(building);
  return building;
}

export function getEntity(state: GameState, id: number): Entity | undefined {
  return state.entities.find((entity) => entity.id === id);
}

export function isUnit(entity: Entity): entity is Unit {
  return entity.kind === 'unit';
}

export function isBuilding(entity: Entity): entity is Building {
  return entity.kind === 'building';
}

export function units(state: GameState): Unit[] {
  return state.entities.filter(isUnit);
}

export function buildings(state: GameState): Building[] {
  return state.entities.filter(isBuilding);
}

/** The tile a unit currently stands on. */
export function unitTile(unit: Unit): Point {
  return { x: Math.floor(unit.x), y: Math.floor(unit.y) };
}

/** The tile a unit is heading for, or the one it stands on if it is not moving. */
export function unitDestination(unit: Unit): Point {
  return unit.path.at(-1) ?? unitTile(unit);
}

/** Every tile covered by a building. */
export function buildingTiles(building: Building): Point[] {
  const size = BUILDING_DEFS[building.type].size;
  const tiles: Point[] = [];
  for (let y = building.y; y < building.y + size; y++) {
    for (let x = building.x; x < building.x + size; x++) tiles.push({ x, y });
  }
  return tiles;
}

/** Centre of a building's footprint in continuous tile coordinates. */
export function buildingCentre(building: Building): Point {
  const half = BUILDING_DEFS[building.type].size / 2;
  return { x: building.x + half, y: building.y + half };
}

/** Number of tiles between a tile and the nearest tile of a building; 0 inside it, 1 next to it. */
export function tileGapToBuilding(building: Building, tileX: number, tileY: number): number {
  const size = BUILDING_DEFS[building.type].size;
  const dx = Math.max(building.x - tileX, 0, tileX - (building.x + size - 1));
  const dy = Math.max(building.y - tileY, 0, tileY - (building.y + size - 1));
  return Math.max(dx, dy);
}

/** The tile of a building's footprint closest to a tile. */
export function nearestBuildingTile(building: Building, tileX: number, tileY: number): Point {
  const size = BUILDING_DEFS[building.type].size;
  return {
    x: Math.min(Math.max(tileX, building.x), building.x + size - 1),
    y: Math.min(Math.max(tileY, building.y), building.y + size - 1),
  };
}

/** True if a unit has surrendered and is on its way to a cave. */
export function hasSurrendered(unit: Unit): boolean {
  return unit.task.kind === 'flee';
}

/**
 * The population a side's units take up: the sum of what each costs in
 * room. Units that have surrendered no longer count.
 */
export function populationOf(state: GameState, owner: PlayerId): number {
  let total = 0;
  for (const entity of state.entities) {
    if (isUnit(entity) && entity.owner === owner && !hasSurrendered(entity)) {
      total += UNIT_DEFS[entity.type].population;
    }
  }
  return total;
}

/**
 * How many units a side has room for: what its finished buildings give,
 * up to the hard cap. A building under construction gives nothing yet.
 */
export function populationRoom(state: GameState, owner: PlayerId): number {
  let room = 0;
  for (const entity of state.entities) {
    if (isBuilding(entity) && entity.owner === owner && entity.complete) {
      room += BUILDING_DEFS[entity.type].housing;
    }
  }
  return Math.min(room, POPULATION_CONFIG.hardCap);
}

/** Removes an entity from the game. */
export function removeEntity(state: GameState, id: number): void {
  const index = state.entities.findIndex((entity) => entity.id === id);
  if (index >= 0) state.entities.splice(index, 1);
}

/**
 * Population a side has used up: its units plus the units waiting in its
 * production queues, which will need room when they are done.
 */
export function reservedPopulation(state: GameState, owner: PlayerId): number {
  let queued = 0;
  for (const entity of state.entities) {
    if (!isBuilding(entity) || entity.owner !== owner) continue;
    for (const type of entity.queue) queued += UNIT_DEFS[type].population;
  }
  return populationOf(state, owner) + queued;
}

/** The tile diagonally in front of a building, at the bottom of it on screen. */
export function buildingFrontTile(building: Building): Point {
  const size = BUILDING_DEFS[building.type].size;
  return { x: building.x + size, y: building.y + size };
}
