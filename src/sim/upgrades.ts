import { BUILDING_DEFS, type AttackDef, type BuildingType } from '../data/buildings';
import { UNIT_DEFS, type UnitType } from '../data/units';
import {
  fortifyBonus,
  isBuildingUpgrade,
  UPGRADE_DEFS,
  UPGRADE_TYPES,
  type UpgradeDef,
  type UpgradeStat,
  type UpgradeType,
} from '../data/upgrades';
import type { Building, GameState, PlayerId, Unit } from './state';

/** The level a side has reached of each upgrade. */
export type UpgradeLevels = Readonly<Record<UpgradeType, number>>;

/** Every upgrade at level 0: what a side starts with. */
export function noUpgrades(): Record<UpgradeType, number> {
  return { weapons: 0, armor: 0, gathering: 0, stoneWalls: 0, stoneTowers: 0 };
}

/** The levels a side has reached of every upgrade; none for a side that is not in the game. */
export function upgradesOf(state: GameState, player: PlayerId): UpgradeLevels {
  return state.players[player]?.upgrades ?? noUpgrades();
}

/** The level of an upgrade a side has reached; 0 before it has bought any. */
export function upgradeLevel(state: GameState, player: PlayerId, upgrade: UpgradeType): number {
  return state.players[player]?.upgrades[upgrade] ?? 0;
}

/**
 * What a side's upgrades add to a stat of a unit type: the sum of the
 * bonuses of every level it has reached of every upgrade that changes that
 * stat for that type.
 */
export function upgradeBonus(
  state: GameState,
  player: PlayerId,
  unit: UnitType,
  stat: UpgradeStat,
): number {
  let bonus = 0;
  for (const type of UPGRADE_TYPES) {
    const def: UpgradeDef = UPGRADE_DEFS[type];
    if (isBuildingUpgrade(def) || def.stat !== stat || !def.units.includes(unit)) continue;
    const level = upgradeLevel(state, player, type);
    for (let i = 0; i < level; i++) bonus += def.levels[i]?.bonus ?? 0;
  }
  return bonus;
}

/** Life a unit's strike takes from its target before the target's armour, with its side's upgrades. */
export function unitDamage(state: GameState, unit: Unit): number {
  return UNIT_DEFS[unit.type].damage + upgradeBonus(state, unit.owner, unit.type, 'damage');
}

/**
 * Life a unit's throw takes from its target before the target's armour,
 * with its side's upgrades; 0 for a unit that does not fight from a distance.
 */
export function throwDamage(state: GameState, unit: Unit): number {
  const ranged = UNIT_DEFS[unit.type].ranged;
  if (!ranged) return 0;
  return ranged.damage + upgradeBonus(state, unit.owner, unit.type, 'damage');
}

/** What is taken off every strike against a unit, with its side's upgrades. */
export function unitArmor(state: GameState, unit: Unit): number {
  return UNIT_DEFS[unit.type].armor + upgradeBonus(state, unit.owner, unit.type, 'armor');
}

/** How many times faster than its own pace a unit gathers and works, with its side's upgrades; 1 without any. */
export function gatherSpeed(state: GameState, unit: Unit): number {
  return 1 + upgradeBonus(state, unit.owner, unit.type, 'gatherSpeed');
}

/** What a side's upgrades do to a building type, all of them taken together. */
export interface Fortification {
  /** Its full life is this many times the type's own. */
  hpFactor: number;
  /** Added to its armour. */
  armor: number;
  /** Added to the life each of its shots takes. */
  damage: number;
  /** Added to how far it shoots, in tiles. */
  range: number;
  /** The pictures it is drawn from in place of its own, or undefined for its own. */
  look: string | undefined;
}

/**
 * What the upgrades a side has reached do to a building type: every level
 * of every upgrade that holds for the type, one on top of the other.
 */
export function fortification(levels: UpgradeLevels, type: BuildingType): Fortification {
  const sum: Fortification = { hpFactor: 1, armor: 0, damage: 0, range: 0, look: undefined };
  for (const upgrade of UPGRADE_TYPES) {
    const def: UpgradeDef = UPGRADE_DEFS[upgrade];
    if (!isBuildingUpgrade(def) || !def.buildings.includes(type)) continue;
    const reached = Math.min(levels[upgrade], def.levels.length);
    for (let i = 0; i < reached; i++) {
      const level = def.levels[i];
      if (!level) continue;
      const bonus = fortifyBonus(level, type);
      sum.hpFactor *= bonus.hpFactor;
      sum.armor += bonus.armor;
      sum.damage += bonus.damage;
      sum.range += bonus.range;
      sum.look = def.look;
    }
  }
  return sum;
}

/** The full life of a building type for a side with these upgrades. */
export function buildingMaxHp(levels: UpgradeLevels, type: BuildingType): number {
  return Math.round(BUILDING_DEFS[type].hp * fortification(levels, type).hpFactor);
}

/** What is taken off every strike and shot against a building, with its side's upgrades. */
export function buildingArmor(state: GameState, building: Building): number {
  const levels = upgradesOf(state, building.owner);
  return BUILDING_DEFS[building.type].armor + fortification(levels, building.type).armor;
}

/**
 * How a building type shoots for a side with these upgrades, or undefined
 * for one that does not shoot.
 */
export function attackOf(levels: UpgradeLevels, type: BuildingType): AttackDef | undefined {
  const attack = BUILDING_DEFS[type].attack;
  if (!attack) return undefined;
  const { damage, range } = fortification(levels, type);
  if (damage === 0 && range === 0) return attack;
  return { ...attack, damage: attack.damage + damage, range: attack.range + range };
}

/** How a building shoots, with its side's upgrades, or undefined for one that does not shoot. */
export function buildingAttack(state: GameState, building: Building): AttackDef | undefined {
  return attackOf(upgradesOf(state, building.owner), building.type);
}

/**
 * Gives a side's buildings what an upgrade it has just reached is worth:
 * the full life of each building the upgrade holds for is counted again,
 * and the life it has is changed by as much, so that a building that had
 * half its life still has half. Buildings being built are changed too.
 */
export function refitBuildings(state: GameState, player: PlayerId): void {
  const levels = upgradesOf(state, player);
  for (const entity of state.entities) {
    if (entity.kind !== 'building' || entity.owner !== player) continue;
    const maxHp = buildingMaxHp(levels, entity.type);
    if (maxHp === entity.maxHp) continue;
    const share = maxHp / entity.maxHp;
    // A finished building has whole points of life; one being built grows in fractions.
    entity.hp = entity.complete ? Math.max(1, Math.round(entity.hp * share)) : entity.hp * share;
    // Life already paid for in a repair is worth as much of the building as it was.
    entity.repairCredit *= share;
    entity.maxHp = maxHp;
  }
}
