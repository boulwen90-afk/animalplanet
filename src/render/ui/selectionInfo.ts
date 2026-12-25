import { BUILDING_DEFS } from '../../data/buildings';
import { STRINGS } from '../../data/strings';
import { UNIT_DEFS } from '../../data/units';
import type { Entity, GameState, PlayerId } from '../../sim/state';
import {
  attackOf,
  fortification,
  gatherSpeed,
  noUpgrades,
  throwDamage,
  unitArmor,
  unitDamage,
  type UpgradeLevels,
} from '../../sim/upgrades';
import { buildFraction } from '../../sim/systems/construction';

/** The two lines of text shown in the selection panel. */
export interface SelectionInfo {
  title: string;
  detail: string;
}

function entityName(entity: Entity): string {
  return entity.kind === 'unit' ? STRINGS.units[entity.type] : STRINGS.buildings[entity.type];
}

function maxHp(entity: Entity): number {
  return entity.kind === 'unit' ? UNIT_DEFS[entity.type].hp : entity.maxHp;
}

/**
 * What the selection panel should say about the selected entities, or
 * undefined when nothing is selected. One entity shows its name and hit
 * points; several show how many there are of each kind.
 *
 * @param upgrades The upgrades of each side, in the order of the sides: a
 * building says what it can do with them counted in. Without them it says
 * what its type can do.
 */
export function describeSelection(
  entities: readonly Entity[],
  selected: ReadonlySet<number>,
  player: PlayerId,
  upgrades: readonly UpgradeLevels[] = [],
): SelectionInfo | undefined {
  const chosen = entities.filter((entity) => selected.has(entity.id));
  const [first] = chosen;
  if (!first) return undefined;

  if (chosen.length === 1) {
    const name = entityName(first);
    // Hit points grow in fractions while a building is under construction.
    const hp = STRINGS.hud.hp(Math.round(first.hp), maxHp(first));
    // A white flag is plain for all to see; what else a unit does is its owner's business.
    const surrendered = first.kind === 'unit' && first.task.kind === 'flee';
    const activity =
      first.owner === player || surrendered
        ? describeActivity(first, entities, upgrades[first.owner] ?? noUpgrades())
        : undefined;
    // That it lies in ambush is its owner's business too.
    const hidden = first.kind === 'unit' && first.owner === player && first.hiddenFrom !== 0;
    const parts = [hp, activity, hidden ? STRINGS.hud.ambush : undefined];
    return {
      title: first.owner === player ? name : `${name} (${STRINGS.hud.enemy})`,
      detail: parts.filter((part) => part !== undefined).join(' · '),
    };
  }

  const counts = new Map<string, number>();
  for (const entity of chosen) {
    const name = entityName(entity);
    counts.set(name, (counts.get(name) ?? 0) + 1);
  }
  return {
    title: STRINGS.hud.unitsSelected(chosen.length),
    detail: [...counts].map(([name, count]) => STRINGS.hud.countOfType(name, count)).join(', '),
  };
}

/** A number as it is written in Swedish, with two decimals at most: 1,2 and 1,25. */
function decimal(value: number): string {
  return String(Math.round(value * 100) / 100).replace('.', ',');
}

/**
 * What a single selected unit of the player's own can do, with its side's
 * upgrades counted in: a fighter's damage and armour, or a gatherer's pace
 * and armour. A value an upgrade has raised is followed by how much, such
 * as "Skada 14 (+4)". Undefined for anything else that is selected.
 */
export function describeStats(
  state: GameState,
  selected: ReadonlySet<number>,
  player: PlayerId,
): string | undefined {
  if (selected.size !== 1) return undefined;
  const unit = state.entities.find((entity) => selected.has(entity.id));
  if (!unit || unit.kind !== 'unit' || unit.owner !== player || unit.task.kind === 'flee') {
    return undefined;
  }
  const def = UNIT_DEFS[unit.type];
  const bonus = (amount: number, text: string) => (amount > 0 ? STRINGS.hud.statBonus(text) : '');
  const armorBonus = unitArmor(state, unit) - def.armor;
  const armor = STRINGS.hud.statArmor(unitArmor(state, unit)) + bonus(armorBonus, `${armorBonus}`);
  if (def.carryCapacity > 0) {
    const speed = gatherSpeed(state, unit);
    const faster = Math.round((speed - 1) * 100);
    const pace =
      STRINGS.hud.statGather(decimal(def.gatherRate * speed)) + bonus(faster, `${faster} %`);
    return `${pace} · ${armor}`;
  }
  const damageBonus = unitDamage(state, unit) - def.damage;
  if (def.ranged) {
    // A thrower: its throw with how far it reaches, then its weak strike.
    const thrown =
      STRINGS.hud.statThrow(throwDamage(state, unit)) + bonus(damageBonus, `${damageBonus}`);
    const range = STRINGS.hud.statRange(def.ranged.range);
    const strike = STRINGS.hud.statStrike(unitDamage(state, unit));
    return `${thrown} · ${range} · ${strike} · ${armor}`;
  }
  const damage =
    STRINGS.hud.statDamage(unitDamage(state, unit)) + bonus(damageBonus, `${damageBonus}`);
  return `${damage} · ${armor}`;
}

/** What a unit or building is doing, or undefined if it is nothing worth mentioning. */
function describeActivity(
  entity: Entity,
  entities: readonly Entity[],
  levels: UpgradeLevels,
): string | undefined {
  if (entity.kind === 'building') {
    if (!entity.complete) {
      return STRINGS.hud.underConstruction(Math.floor(buildFraction(entity) * 100));
    }
    // A building that shoots says what it does to those it shoots at, and
    // one with armour how much: both with its side's upgrades.
    const attack = attackOf(levels, entity.type);
    const armor = BUILDING_DEFS[entity.type].armor + fortification(levels, entity.type).armor;
    const parts: string[] = [];
    if (attack) parts.push(STRINGS.hud.shoots(attack.damage, attack.range));
    const heals = BUILDING_DEFS[entity.type].heals;
    if (heals) parts.push(STRINGS.hud.heals(heals.hpPerSecond, heals.range));
    if (armor > 0) parts.push(STRINGS.hud.statArmor(armor));
    return parts.length > 0 ? parts.join(' · ') : undefined;
  }
  const task = entity.task;
  if (task.kind === 'flee') return STRINGS.hud.surrendered;
  if (task.kind === 'attack') return STRINGS.hud.attacking;
  if (task.kind === 'gather') {
    return STRINGS.hud.gathering(
      STRINGS.resources[task.resource],
      entity.carryAmount,
      UNIT_DEFS[entity.type].carryCapacity,
    );
  }
  if (task.kind === 'build') {
    const site = entities.find((other) => other.id === task.buildingId);
    if (site?.kind === 'building') return STRINGS.hud.building(STRINGS.buildings[site.type]);
  }
  if (task.kind === 'repair') {
    const site = entities.find((other) => other.id === task.buildingId);
    if (site?.kind === 'building') {
      const name = STRINGS.buildings[site.type];
      return task.waiting ? STRINGS.hud.repairWaiting(name) : STRINGS.hud.repairing(name);
    }
  }
  if (entity.carryAmount > 0 && entity.carryType) {
    return STRINGS.hud.carrying(STRINGS.resources[entity.carryType], entity.carryAmount);
  }
  return undefined;
}
