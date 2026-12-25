import type { GameObjects, Scene } from 'phaser';
import { BUILDING_DEFS } from '../../data/buildings';
import type { ResourceType } from '../../data/resources';
import { SIM_CONFIG } from '../../data/sim';
import { UI_CONFIG } from '../../data/ui';
import { UNIT_DEFS } from '../../data/units';
import { buildingCentre, hasSurrendered } from '../../sim/entities';
import { tileToWorld, type Point, type TileSize } from '../../sim/map/iso';
import type { Building, Entity, GameState, Unit } from '../../sim/state';
import { strikeTicks, throwTicks } from '../../sim/systems/combat';
import { buildFraction } from '../../sim/systems/construction';
import { researchFraction } from '../../sim/systems/research';
import { ticksPerUnit, workFocus } from '../../sim/systems/gathering';
import {
  DIRECTIONS,
  BUILD_ACTIVITY,
  activityOf,
  animationFor,
  attackFrame,
  facingOf,
  frameAt,
  frameName,
  progressFrame,
  travelFrame,
  workLoops,
  type CharacterAnimation,
} from '../characters/animation';
import type { BuildingLibrary, BuildingSheet } from '../buildings/BuildingLibrary';
import { damageLevel } from '../effects/damage';
import { groundCircle } from '../effects/projectiles';
import type { DamageInfo, DamageView } from './DamageView';
import {
  SHADOW_FRAME,
  buildingCovers,
  frameOf,
  lookVariant,
  stageOf,
  wallVariant,
} from '../buildings/stage';
import { healingOf } from '../../sim/systems/healing';
import { fortification, noUpgrades, type UpgradeLevels } from '../../sim/upgrades';
import type { CharacterLibrary, CharacterSheet } from '../characters/CharacterLibrary';
import {
  BUILDING_COVER_SHARE,
  BUILDING_VISUALS,
  CHARACTER_SHADOW,
  CHARACTER_VISUALS,
  CONSTRUCTION_START_ALPHA,
  LIFE_BAR,
  WORK_BAR,
  LIFE_BAR_COLORS,
  OUTLINE_COLOR,
  PLAYER_COLORS,
  RESOURCE_COLORS,
  SELECTION_COLOR,
  UNIT_BEHIND_BUILDING_ALPHA,
  UNIT_VISUALS,
  reachRing,
  unitVisualCentre,
} from './visuals';

/** Depth of marks drawn on the ground: above the ground tiles, below everything standing on them. */
const GROUND_MARK_DEPTH = -0.5;
/** Depth of marks drawn on top of units: in front of everything in the world. */
const OVERLAY_DEPTH = 900_000;
/** Depth of the shadows under characters: on the ground, above the selection marks. */
const SHADOW_DEPTH = -0.45;
const SHADOW_TEXTURE = 'character-shadow';
/**
 * Depth of a building that units walk on, such as a field: on the ground,
 * under the selection marks and the shadows of the units on it.
 */
const FLAT_BUILDING_DEPTH = -0.6;
/** Depth of the shadow of such a building: under the building itself. */
const FLAT_SHADOW_DEPTH = -0.62;
/** How far in front of a building a unit behind it is drawn. */
const BEHIND_DEPTH_OFFSET = 0.5;
/** How far in front of its character a load is drawn: less than the gap between any two rows of pixels. */
const LOAD_DEPTH_OFFSET = 0.01;
/** Side of the square shown on a placeholder unit that carries a resource, in pixels. */
const CARRY_MARK_SIZE = 7;

interface EntitySprite {
  image: GameObjects.Image;
  label?: GameObjects.Text;
  kind: Entity['kind'];
  /** Whether the image is currently drawn all white because it was just struck. */
  flashing: boolean;
  /** Set for a unit that is drawn as a character instead of a placeholder shape. */
  character?: CharacterDrawing;
  /** The shadow on the ground under a character. */
  shadow?: GameObjects.Image;
  /** What a character carries, drawn on top of it: its basket filled. Made when first needed. */
  load?: GameObjects.Image;
  /** Set for a building that is drawn from pictures instead of as a placeholder block. */
  building?: BuildingSheet;
}

/** What is remembered about a character between frames. */
interface CharacterDrawing {
  sheet: CharacterSheet;
  /** The way the unit faces, as an index into DIRECTIONS. It keeps facing that way when it stops. */
  direction: number;
  animation: CharacterAnimation;
  /** Name of the picture shown now. */
  frame: string;
  /** Whether the unit had surrendered at the last frame. */
  fleeing: boolean;
  /** How far the unit has moved since it was first drawn, in tiles. It drives the walk animation. */
  travelled: number;
  /** Where the unit was at the last frame, in tiles. */
  last?: Point;
  /** Whether the unit stands behind a building and is drawn faintly on top of it. */
  behind: boolean;
  /** Where and when the unit was beaten, while it kneels there and then catches up with its real place. */
  defeat?: { x: number; y: number; since: number };
}

/** What a building drawn from pictures looks like right now, for tests. */
export interface BuildingSpriteInfo {
  /** The picture shown: one of the construction stages, or the finished building. */
  frame: string;
  texture: string;
}

/** What a character looks like right now, for tests. */
export interface UnitSpriteInfo {
  animation: CharacterAnimation;
  direction: string;
  frame: string;
  texture: string;
  /** The picture of what it carries, drawn on top of it; null when it carries nothing. */
  load: string | null;
  /** True while it stands behind a building and is drawn faintly on top of it. */
  behindBuilding: boolean;
  /** False for a unit the player cannot see: it is not drawn. */
  shown: boolean;
  /** How solid the figure is drawn: 1 for fully, less behind a building or in ambush. */
  alpha: number;
}

interface Lunge {
  /** Frame time when the lunge ends. */
  until: number;
  /** Unit vector from the attacker towards its target, on screen. */
  dx: number;
  dy: number;
}

/**
 * Draws units and buildings with their selection marks, life bars and combat
 * effects. Units are drawn between their previous and current simulation
 * positions, so they move smoothly however often the simulation steps.
 */
export class EntityView {
  private readonly sprites = new Map<number, EntitySprite>();
  /** Images of units that have left the map, fading away. */
  private fading: { image: GameObjects.Image; since: number }[] = [];
  private readonly flashUntil = new Map<number, number>();
  private readonly lunges = new Map<number, Lunge>();
  private readonly marks: GameObjects.Graphics;
  private readonly overlay: GameObjects.Graphics;
  /** Frame time of the latest update, in milliseconds. */
  private now = 0;
  /** The game as of the latest update. */
  private current: GameState | undefined;
  /** How far the work shown in a bar over each building has come this frame, by building id. */
  private readonly progress = new Map<number, number>();
  /** The buildings whose range is shown with a ring this frame. */
  private ringed: number[] = [];
  /** The units that are being healed as of the latest update: they have a green cross drawn over them. */
  private healed = new Set<number>();
  /** The units in sight that lie in ambush as of the latest update: they have a leaf drawn over them. */
  private ambushed = new Set<number>();
  /** What each building in sight covers on the screen this frame. */
  private covers: { corner: Point; side: number; heightTiles: number; depth: number }[] = [];
  /** The owner of the piece of wall on each tile that has one in sight, by tile index. */
  private readonly wallOwners = new Map<number, number>();
  /** How many tiles wide the map is: what the tile indices above are counted with. */
  private mapWidth = 0;
  /** The upgrades of each side as of the latest update: they decide what some buildings look like and how far they shoot. */
  private upgrades: readonly UpgradeLevels[] = [];

  /**
   * @param characters The characters to draw units as. Unit types without
   * one, and all units when it is left out, are placeholder shapes.
   * @param buildingArt The pictures to draw buildings from. Building types
   * without one, and all buildings when it is left out, are placeholder blocks.
   */
  constructor(
    private readonly scene: Scene,
    private readonly size: TileSize,
    private readonly characters?: CharacterLibrary,
    private readonly buildingArt?: BuildingLibrary,
    /** Draws the smoke and fire on damaged buildings; without it damage shows only on the life bar. */
    private readonly damage?: DamageView,
    /** The side that looks on: it sees how far its own buildings have come with their work. */
    private readonly viewer: number = 0,
  ) {
    this.marks = scene.add.graphics().setDepth(GROUND_MARK_DEPTH);
    this.overlay = scene.add.graphics().setDepth(OVERLAY_DEPTH);
  }

  /**
   * Shows a strike: the target turns white for a moment and the attacker
   * lunges a few pixels towards it.
   */
  showHit(state: GameState, attackerId: number, targetId: number): void {
    this.flashUntil.set(targetId, this.now + UI_CONFIG.hitFlashMs);
    const attacker = state.entities.find((entity) => entity.id === attackerId);
    const target = state.entities.find((entity) => entity.id === targetId);
    if (!attacker || !target) return;
    const from = this.groundPoint(attacker);
    const to = this.groundPoint(target);
    const length = Math.hypot(to.x - from.x, to.y - from.y);
    if (length === 0) return;
    this.lunges.set(attackerId, {
      until: this.now + UI_CONFIG.lungeMs,
      dx: (to.x - from.x) / length,
      dy: (to.y - from.y) / length,
    });
  }

  /** Turns a unit or building white for a moment: something has landed on it. */
  flash(targetId: number): void {
    this.flashUntil.set(targetId, this.now + UI_CONFIG.hitFlashMs);
  }

  /**
   * @param alpha How far into the next simulation step the frame is, from 0 to 1.
   * @param now Frame time in milliseconds, for effects that last a set time.
   * @param isShown Whether the player can see an entity; hidden ones are not drawn.
   */
  update(
    state: GameState,
    alpha: number,
    selected: ReadonlySet<number>,
    now: number,
    isShown: (entity: Entity) => boolean,
  ): void {
    this.now = now;
    this.marks.clear();
    this.marks.lineStyle(2, SELECTION_COLOR, 1);
    this.overlay.clear();
    this.ringed = [];
    this.progress.clear();
    this.current = state;
    this.damage?.begin(now);

    const byId = new Map<number, Entity>();
    for (const entity of state.entities) byId.set(entity.id, entity);

    // Where the pieces of wall in sight stand, and whose they are: a piece
    // is drawn joined up with those of its own side beside it.
    this.wallOwners.clear();
    for (const entity of state.entities) {
      if (entity.kind !== 'building' || !BUILDING_DEFS[entity.type].wall || !isShown(entity)) {
        continue;
      }
      this.wallOwners.set(entity.y * state.map.width + entity.x, entity.owner);
    }
    this.mapWidth = state.map.width;
    this.upgrades = state.players.map((side) => side.upgrades);

    // The units that lie in ambush. Only those in sight are drawn at all,
    // and one that is hidden from the viewer is not in sight.
    this.ambushed.clear();
    for (const entity of state.entities) {
      if (entity.kind === 'unit' && entity.hiddenFrom !== 0 && isShown(entity)) {
        this.ambushed.add(entity.id);
      }
    }

    // The units that a building of their side is healing right now.
    this.healed.clear();
    const healers = state.entities.filter(
      (entity) =>
        entity.kind === 'building' &&
        entity.complete &&
        BUILDING_DEFS[entity.type].heals !== undefined,
    );
    if (healers.length > 0) {
      for (const entity of state.entities) {
        if (entity.kind === 'unit' && isShown(entity) && healingOf(healers, entity) > 0) {
          this.healed.add(entity.id);
        }
      }
    }

    // What the buildings in sight cover on the screen, for units to check whether they stand behind one.
    this.covers = [];
    for (const entity of state.entities) {
      if (entity.kind !== 'building' || !isShown(entity)) continue;
      const sheet = this.buildingArt?.get(entity.type);
      // A building that units walk on lies under them. The bare frame of a building just begun hides nothing.
      if (BUILDING_DEFS[entity.type].walkable) continue;
      if (!sheet || stageOf(entity.complete, buildFraction(entity)) === 'construction_1') continue;
      const centre = buildingCentre(entity);
      const side = BUILDING_DEFS[entity.type].size;
      // The roof is measured from the middle of the footprint, and the far
      // corner already lies half the footprint's depth above that on the screen.
      const above = sheet.roofHeight * BUILDING_COVER_SHARE - (side * this.size.tileHeight) / 2;
      this.covers.push({
        corner: { x: entity.x, y: entity.y },
        side,
        heightTiles: Math.max(0, above) / this.size.tileHeight,
        depth: tileToWorld(centre.x, centre.y, this.size).y,
      });
    }

    const seen = new Set<number>();
    for (const entity of state.entities) {
      seen.add(entity.id);
      let sprite = this.sprites.get(entity.id);
      if (!sprite) {
        sprite = this.createSprite(entity);
        this.sprites.set(entity.id, sprite);
      }
      const shown = isShown(entity);
      if (sprite.image.visible !== shown) {
        sprite.image.setVisible(shown);
        sprite.label?.setVisible(shown);
        sprite.shadow?.setVisible(shown);
        if (!shown) sprite.load?.setVisible(false);
      }
      // Nothing more is drawn for an entity lost in the fog: no bars, flags or marks.
      if (!shown) continue;
      this.updateFlash(entity.id, sprite);
      if (entity.kind === 'unit') {
        if (sprite.character) {
          this.updateCharacter(state, entity, sprite, alpha, selected.has(entity.id), byId);
        } else {
          this.updateUnit(entity, sprite, alpha, selected.has(entity.id));
        }
      } else {
        this.updateBuilding(entity, sprite, selected.has(entity.id));
      }
    }

    for (const [id, sprite] of this.sprites) {
      if (seen.has(id)) continue;
      this.sprites.delete(id);
      this.flashUntil.delete(id);
      this.lunges.delete(id);
      sprite.label?.destroy();
      sprite.shadow?.destroy();
      sprite.load?.destroy();
      if (sprite.kind === 'unit' && sprite.image.visible) {
        // A unit that went into a cave or vanished fades away where it stood.
        sprite.image.clearTint();
        this.fading.push({ image: sprite.image, since: now });
      } else {
        sprite.image.destroy();
      }
    }

    this.damage?.end();

    this.fading = this.fading.filter((fade) => {
      const t = (now - fade.since) / UI_CONFIG.fadeOutMs;
      if (t >= 1) {
        fade.image.destroy();
        return false;
      }
      fade.image.setAlpha(1 - t);
      return true;
    });
  }

  /** What a building drawn from pictures looks like right now, or undefined. */
  describeBuilding(id: number): BuildingSpriteInfo | undefined {
    const sprite = this.sprites.get(id);
    if (!sprite?.building) return undefined;
    return {
      frame: sprite.image.frame.name,
      texture: sprite.image.texture.key,
    };
  }

  /** How far the progress bar drawn over a building has come, from 0 to 1, or undefined when it has none. */
  describeProgress(id: number): number | undefined {
    return this.progress.get(id);
  }

  /** Ids of the buildings that have a ring drawn round them this frame, showing how far they shoot or heal. */
  describeRangeRings(): number[] {
    return [...this.ringed];
  }

  /** Ids of the units that have the green cross of healing drawn over them this frame. */
  describeHealed(): number[] {
    return [...this.healed];
  }

  /** Ids of the units that have the leaf of an ambush drawn over them this frame. */
  describeAmbushed(): number[] {
    return [...this.ambushed];
  }

  /** The smoke and fire drawn on a building right now. */
  describeDamage(id: number): DamageInfo {
    return this.damage?.describe(id) ?? { level: 'none', puffs: 0, flames: 0 };
  }

  /** What a unit drawn as a character looks like right now, or undefined. */
  describeUnit(id: number): UnitSpriteInfo | undefined {
    const sprite = this.sprites.get(id);
    const drawing = sprite?.character;
    if (!sprite || !drawing) return undefined;
    return {
      animation: drawing.animation,
      direction: DIRECTIONS[drawing.direction] ?? 's',
      frame: drawing.frame,
      texture: sprite.image.texture.key,
      load: sprite.load?.visible ? sprite.load.frame.name : null,
      behindBuilding: drawing.behind,
      shown: sprite.image.visible,
      alpha: sprite.image.alpha,
    };
  }

  /** World position of the ground point an entity stands on. */
  private groundPoint(entity: Entity): Point {
    const at = entity.kind === 'unit' ? { x: entity.x, y: entity.y } : buildingCentre(entity);
    return tileToWorld(at.x, at.y, this.size);
  }

  private updateFlash(id: number, sprite: EntitySprite): void {
    const flashing = this.now < (this.flashUntil.get(id) ?? 0);
    if (flashing === sprite.flashing) return;
    sprite.flashing = flashing;
    if (flashing) sprite.image.setTintFill(0xffffff);
    else sprite.image.clearTint();
  }

  private updateUnit(unit: Unit, sprite: EntitySprite, alpha: number, selected: boolean): void {
    const tileX = unit.prevX + (unit.x - unit.prevX) * alpha;
    const tileY = unit.prevY + (unit.y - unit.prevY) * alpha;
    const ground = tileToWorld(tileX, tileY, this.size);
    const centre = unitVisualCentre(unit, tileX, tileY, this.size);

    const lunge = this.lunges.get(unit.id);
    const reach = lunge && this.now < lunge.until ? UI_CONFIG.lungePx : 0;
    sprite.image
      .setPosition(centre.x + (lunge?.dx ?? 0) * reach, centre.y + (lunge?.dy ?? 0) * reach)
      .setDepth(ground.y);

    const radius = UNIT_VISUALS[unit.type].radius;
    if (selected) {
      this.marks.strokeEllipse(ground.x, ground.y, radius * 2 + 12, radius + 6);
    }

    if (hasSurrendered(unit)) {
      // A white flag on a pole above the unit.
      const top = centre.y - radius - 14;
      this.overlay.lineStyle(2, OUTLINE_COLOR, 1);
      this.overlay.lineBetween(centre.x, centre.y - radius, centre.x, top);
      this.overlay.fillStyle(0xffffff, 1);
      this.overlay.fillRect(centre.x, top, 10, 7);
      this.overlay.lineStyle(1, OUTLINE_COLOR, 1);
      this.overlay.strokeRect(centre.x, top, 10, 7);
      return;
    }

    this.drawLifeBar(
      centre.x,
      centre.y - radius - 7,
      LIFE_BAR.unitWidth,
      unit.hp,
      UNIT_DEFS[unit.type].hp,
    );
    if (this.healed.has(unit.id)) this.drawHealMark(centre.x, centre.y - radius - 7);
    if (this.ambushed.has(unit.id)) this.drawAmbushMark(centre.x, centre.y - radius - 7);

    // A small square in the resource's colour shows that the unit carries something.
    if (unit.carryAmount > 0 && unit.carryType) {
      this.drawCarryMark(
        centre.x + radius - CARRY_MARK_SIZE / 2,
        centre.y - radius - CARRY_MARK_SIZE / 2,
        unit.carryType,
      );
    }
  }

  /**
   * Draws a unit as a character: the animation that fits what it is doing,
   * facing the way it moves or the target it strikes.
   */
  private updateCharacter(
    state: GameState,
    unit: Unit,
    sprite: EntitySprite,
    alpha: number,
    selected: boolean,
    byId: ReadonlyMap<number, Entity>,
  ): void {
    const drawing = sprite.character as CharacterDrawing;
    const { animations } = drawing.sheet;
    const tileX = unit.prevX + (unit.x - unit.prevX) * alpha;
    const tileY = unit.prevY + (unit.y - unit.prevY) * alpha;
    const ground = tileToWorld(tileX, tileY, this.size);
    let { x, y } = ground;
    if (drawing.last) {
      drawing.travelled += Math.hypot(tileX - drawing.last.x, tileY - drawing.last.y);
    }
    drawing.last = { x: tileX, y: tileY };

    // A unit that has just been beaten kneels where it stood before it leaves.
    const fleeing = hasSurrendered(unit);
    if (fleeing && !drawing.fleeing) drawing.defeat = { x, y, since: this.now };
    drawing.fleeing = fleeing;
    const kneelMs = (animations.defeat.frames / animations.defeat.fps) * 1000;
    const sinceDefeat = drawing.defeat ? this.now - drawing.defeat.since : Infinity;
    if (sinceDefeat >= kneelMs + UI_CONFIG.defeatCatchUpMs) drawing.defeat = undefined;

    let animation: CharacterAnimation;
    let frame: number;
    if (drawing.defeat && sinceDefeat < kneelMs) {
      ({ x, y } = drawing.defeat);
      animation = 'defeat';
      frame = frameAt(animations.defeat, sinceDefeat);
    } else {
      if (drawing.defeat) {
        // Then it runs to catch up with where the simulation has it.
        const t = (sinceDefeat - kneelMs) / UI_CONFIG.defeatCatchUpMs;
        const k = t * t * (3 - 2 * t);
        x = drawing.defeat.x + (ground.x - drawing.defeat.x) * k;
        y = drawing.defeat.y + (ground.y - drawing.defeat.y) * k;
      }
      const task = unit.task;
      // The building the unit works at, if it works at one: a field, say.
      const workSite =
        task.kind === 'gather' && task.siteId !== null ? byId.get(task.siteId) : undefined;
      const site = workSite?.kind === 'building' ? workSite : undefined;
      const activity = activityOf(unit, site?.type);
      animation = animationFor(animations, activity);
      const info = animations[animation] ?? animations.idle;
      const face = (at: Point | undefined) => {
        if (at) drawing.direction = facingOf(at.x - unit.x, at.y - unit.y) ?? drawing.direction;
      };
      if (activity === 'walk') {
        drawing.direction = facingOf(unit.x - unit.prevX, unit.y - unit.prevY) ?? drawing.direction;
        // By distance, not by time, so that the feet do not slide on the ground.
        frame = travelFrame(info, drawing.travelled, unit.id * 3);
      } else if ((activity === 'attack' || activity === 'throw') && task.kind === 'attack') {
        const target = byId.get(task.targetId);
        face(target && (target.kind === 'unit' ? target : buildingCentre(target)));
        const cooldown = Math.max(0, unit.attackCooldown - alpha);
        // The loop starts where the blow lands or the javelin leaves the hand.
        const between = activity === 'throw' ? throwTicks(unit) : strikeTicks(unit);
        frame = attackFrame(info, cooldown, between);
      } else if (task.kind === 'gather' && task.phase === 'gathering') {
        // One swing or one handful for each unit of the resource: it is taken
        // as the loop starts. Slow work, as on a field, takes several strokes.
        // At a building it looks at its work: the field, or the water it fishes in.
        face(
          (site && workFocus(state, unit, site)) ?? { x: task.node.x + 0.5, y: task.node.y + 0.5 },
        );
        const ticks = ticksPerUnit(state, unit, site);
        const loops = workLoops(info, ticks / SIM_CONFIG.ticksPerSecond);
        frame = progressFrame(info, (task.workTicks + alpha) / ticks, loops);
      } else if (activity === BUILD_ACTIVITY && (task.kind === 'build' || task.kind === 'repair')) {
        const site = byId.get(task.buildingId);
        face(site?.kind === 'building' ? buildingCentre(site) : undefined);
        frame = frameAt(info, this.now, unit.id * 3);
      } else {
        frame = frameAt(info, this.now, unit.id * 3);
      }
    }

    const name = frameName(animation, drawing.direction, frame);
    if (name !== drawing.frame) {
      sprite.image.setFrame(name);
      drawing.frame = name;
    }
    drawing.animation = animation;

    // A unit behind a building would be hidden by it. It is drawn faintly on
    // top of the building instead, so the player can still see and follow it.
    const cover = this.covers.find((c) =>
      buildingCovers({ x: tileX, y: tileY }, c.corner, c.side, c.heightTiles),
    );
    drawing.behind = cover !== undefined;

    const lunge = this.lunges.get(unit.id);
    const reach = lunge && this.now < lunge.until ? UI_CONFIG.lungePx : 0;
    sprite.image
      .setPosition(x + (lunge?.dx ?? 0) * reach, y + (lunge?.dy ?? 0) * reach)
      .setDepth(cover ? Math.max(y, cover.depth + BEHIND_DEPTH_OFFSET) : y)
      .setAlpha(
        (cover ? UNIT_BEHIND_BUILDING_ALPHA : 1) *
          (this.ambushed.has(unit.id) ? UI_CONFIG.ambushMark.figureAlpha : 1),
      );
    sprite.shadow?.setPosition(x + CHARACTER_SHADOW.offsetX, y + CHARACTER_SHADOW.offsetY);
    this.updateLoad(unit, sprite, name);

    const visual = CHARACTER_VISUALS[unit.type] ?? {
      height: 48,
      halfWidth: 16,
      selectionWidth: 46,
      shadowScale: 1,
    };
    if (selected) {
      this.marks.strokeEllipse(x, y, visual.selectionWidth, visual.selectionWidth / 2);
    }

    if (fleeing) {
      // A white flag on a pole above the unit.
      const top = y - visual.height - 16;
      this.overlay.lineStyle(2, OUTLINE_COLOR, 1);
      this.overlay.lineBetween(x, y - visual.height + 6, x, top);
      this.overlay.fillStyle(0xffffff, 1);
      this.overlay.fillRect(x, top, 10, 7);
      this.overlay.lineStyle(1, OUTLINE_COLOR, 1);
      this.overlay.strokeRect(x, top, 10, 7);
      return;
    }
    this.drawLifeBar(
      x,
      y - visual.height - 8,
      LIFE_BAR.unitWidth,
      unit.hp,
      UNIT_DEFS[unit.type].hp,
    );
    if (this.healed.has(unit.id)) this.drawHealMark(x, y - visual.height - 8);
    if (this.ambushed.has(unit.id)) this.drawAmbushMark(x, y - visual.height - 8);
  }

  /**
   * Shows what a character carries: a picture of its basket filled, drawn on
   * top of it in the same pose. The atlas has one for every picture of the
   * figure, with the parts of the figure in front of the load already cut out.
   */
  private updateLoad(unit: Unit, sprite: EntitySprite, frame: string): void {
    const drawing = sprite.character as CharacterDrawing;
    const layer =
      unit.carryAmount > 0 && unit.carryLoad ? drawing.sheet.loadLayer(unit.carryLoad) : undefined;
    const name = `${layer}.${frame}`;
    // A load has pictures for the animations it is seen in for long: standing,
    // walking and the work that fills the basket. In the others it is not drawn.
    if (!layer || !sprite.image.texture.has(name)) {
      sprite.load?.setVisible(false);
      return;
    }
    sprite.load ??= this.scene.add
      .image(0, 0, sprite.image.texture.key, name)
      .setScale(drawing.sheet.displayScale);
    if (sprite.load.frame.name !== name) sprite.load.setFrame(name);
    sprite.load
      .setVisible(true)
      .setPosition(sprite.image.x, sprite.image.y)
      .setAlpha(sprite.image.alpha)
      .setDepth(sprite.image.depth + LOAD_DEPTH_OFFSET);
  }

  private drawCarryMark(x: number, y: number, resource: ResourceType): void {
    this.overlay.fillStyle(RESOURCE_COLORS[resource], 1);
    this.overlay.fillRect(x, y, CARRY_MARK_SIZE, CARRY_MARK_SIZE);
    this.overlay.lineStyle(1, OUTLINE_COLOR, 1);
    this.overlay.strokeRect(x, y, CARRY_MARK_SIZE, CARRY_MARK_SIZE);
  }

  private updateBuilding(building: Building, sprite: EntitySprite, selected: boolean): void {
    if (sprite.building) {
      this.updatePictureBuilding(building, sprite, sprite.building, selected);
      return;
    }
    // A building under construction is see-through and turns solid as it is built.
    const solidity =
      CONSTRUCTION_START_ALPHA + (1 - CONSTRUCTION_START_ALPHA) * buildFraction(building);
    sprite.image.setAlpha(solidity);
    sprite.label?.setAlpha(solidity);
    if (selected) this.markBuilding(building);

    // While it is being built its life grows by itself; the bar is for damage.
    if (building.complete) {
      const n = BUILDING_DEFS[building.type].size;
      const top = tileToWorld(building.x, building.y, this.size);
      const roofMiddle =
        top.y - BUILDING_VISUALS[building.type].wallHeight + (n * this.size.tileHeight) / 2;
      this.drawLifeBar(top.x, roofMiddle - 26, LIFE_BAR.buildingWidth, building.hp, building.maxHp);
    }
  }

  /**
   * Draws a building from its pictures: the stage the work has reached, or
   * the finished building.
   */
  private updatePictureBuilding(
    building: Building,
    sprite: EntitySprite,
    sheet: BuildingSheet,
    selected: boolean,
  ): void {
    const variant = this.variantOf(building, sheet);
    const stage = frameOf(stageOf(building.complete, buildFraction(building)), variant);
    if (sprite.image.frame.name !== stage) sprite.image.setFrame(stage);
    const shade = frameOf(SHADOW_FRAME, variant);
    if (sprite.shadow && sprite.shadow.frame.name !== shade) sprite.shadow.setFrame(shade);
    // The shadow belongs to the finished building; a frame casts next to none.
    sprite.shadow?.setAlpha(building.complete ? 1 : 0.4);

    if (selected) this.markBuilding(building);
    // While it is being built its life grows by itself; the bar is for damage.
    if (building.complete) {
      const centre = buildingCentre(building);
      const ground = tileToWorld(centre.x, centre.y, this.size);
      const def = BUILDING_DEFS[building.type];
      this.damage?.show(
        building.id,
        damageLevel(building.hp, building.maxHp, building.complete),
        ground,
        // A field lies under the units; its smoke stands up among them.
        ground.y,
        def.size,
        sheet.roofHeight,
      );
      this.drawLifeBar(
        ground.x,
        ground.y - sheet.roofHeight - 12,
        LIFE_BAR.buildingWidth,
        building.hp,
        building.maxHp,
      );
      // Its owner sees how far the upgrade it is working out has come, and how many wait.
      if (building.owner === this.viewer && building.research.length > 0) {
        this.drawWorkBar(
          building.id,
          ground.x,
          ground.y - sheet.roofHeight - 12 - WORK_BAR.above,
          this.current ? researchFraction(this.current, building) : 0,
          building.research.length - 1,
        );
      }
    }
  }

  /**
   * Which of its looks a building is drawn in, for one that has several: a
   * piece of wall by the pieces of its own side that stand beside it.
   * Undefined for a building with one look.
   */
  private variantOf(building: Building, sheet: BuildingSheet): string | undefined {
    const look = fortification(this.upgrades[building.owner] ?? noUpgrades(), building.type).look;
    const kind = BUILDING_DEFS[building.type].wall;
    if (!kind || sheet.variants.length === 0) {
      return lookVariant(sheet.looks, sheet.variants[0], look);
    }
    const mine = (dx: number, dy: number) =>
      this.wallOwners.get((building.y + dy) * this.mapWidth + building.x + dx) === building.owner;
    // Not across the edge of the map, where the next row of tiles begins.
    const alongX =
      (building.x > 0 && mine(-1, 0)) || (building.x < this.mapWidth - 1 && mine(1, 0));
    const variant = wallVariant(kind, alongX, mine(0, -1) || mine(0, 1));
    return lookVariant(sheet.looks, variant, look);
  }

  /**
   * Draws a bar over a building that shows how far its work has come, with
   * a dot after it for each piece of work that waits its turn.
   */
  private drawWorkBar(id: number, x: number, y: number, fraction: number, waiting: number): void {
    const { width, height, color, dot } = WORK_BAR;
    this.progress.set(id, fraction);
    this.overlay.fillStyle(OUTLINE_COLOR, 1);
    this.overlay.fillRect(x - width / 2 - 1, y - 1, width + 2, height + 2);
    this.overlay.fillStyle(color, 1);
    this.overlay.fillRect(x - width / 2, y, width * Math.min(1, Math.max(0, fraction)), height);
    for (let i = 0; i < waiting; i++) {
      this.overlay.fillStyle(OUTLINE_COLOR, 1);
      this.overlay.fillRect(x + width / 2 + 3 + i * (dot + 2), y - 1, dot + 2, height + 2);
      this.overlay.fillStyle(color, 1);
      this.overlay.fillRect(x + width / 2 + 4 + i * (dot + 2), y, dot, height);
    }
  }

  /** Draws a life bar centred on x, unless life is full. */
  private drawLifeBar(x: number, y: number, width: number, life: number, max: number): void {
    if (life >= max) return;
    const fraction = Math.max(0, life / max);
    const color =
      fraction > 0.5
        ? LIFE_BAR_COLORS.high
        : fraction > 0.25
          ? LIFE_BAR_COLORS.medium
          : LIFE_BAR_COLORS.low;
    this.overlay.fillStyle(OUTLINE_COLOR, 1);
    this.overlay.fillRect(x - width / 2 - 1, y - 1, width + 2, LIFE_BAR.height + 2);
    this.overlay.fillStyle(color, 1);
    this.overlay.fillRect(x - width / 2, y, width * fraction, LIFE_BAR.height);
  }

  /** Draws the green cross of a unit that is being healed, above its life bar, whose top is at y. */
  private drawHealMark(x: number, y: number): void {
    const { color, size, thickness, above } = UI_CONFIG.healMark;
    const middle = y - above;
    const half = size / 2;
    const thin = thickness / 2;
    this.overlay.fillStyle(OUTLINE_COLOR, 1);
    this.overlay.fillRect(x - half - 1, middle - thin - 1, size + 2, thickness + 2);
    this.overlay.fillRect(x - thin - 1, middle - half - 1, thickness + 2, size + 2);
    this.overlay.fillStyle(color, 1);
    this.overlay.fillRect(x - half, middle - thin, size, thickness);
    this.overlay.fillRect(x - thin, middle - half, thickness, size);
  }

  /**
   * Draws the leaf of a unit that lies in ambush: a green lozenge to the
   * left above its life bar, whose top is at y.
   */
  private drawAmbushMark(x: number, y: number): void {
    const { color, width, height, above, aside } = UI_CONFIG.ambushMark;
    const cx = x - aside;
    const cy = y - above;
    const lozenge = (grow: number) => [
      { x: cx - width / 2 - grow, y: cy },
      { x: cx, y: cy - height / 2 - grow },
      { x: cx + width / 2 + grow, y: cy },
      { x: cx, y: cy + height / 2 + grow },
    ];
    this.overlay.fillStyle(OUTLINE_COLOR, 1);
    this.overlay.fillPoints(lozenge(1.5), true);
    this.overlay.fillStyle(color, 1);
    this.overlay.fillPoints(lozenge(0), true);
  }

  private markBuilding(building: Building): void {
    const n = BUILDING_DEFS[building.type].size;
    this.marks.strokePoints(
      [
        tileToWorld(building.x, building.y, this.size),
        tileToWorld(building.x + n, building.y, this.size),
        tileToWorld(building.x + n, building.y + n, this.size),
        tileToWorld(building.x, building.y + n, this.size),
      ],
      true,
    );
    // A building that shoots or heals shows how far: a ring on the ground round it.
    const reach = reachRing(this.upgrades[building.owner] ?? noUpgrades(), building.type);
    if (reach && building.complete) {
      this.ringed.push(building.id);
      const centre = buildingCentre(building);
      const at = tileToWorld(centre.x, centre.y, this.size);
      const { rx, ry } = groundCircle(reach.range, this.size);
      const { color, alpha, width } = reach.style;
      this.marks.lineStyle(width, color, alpha);
      this.marks.strokeEllipse(at.x, at.y, rx * 2, ry * 2);
      this.marks.lineStyle(2, SELECTION_COLOR, 1);
    }
  }

  private createSprite(entity: Entity): EntitySprite {
    return entity.kind === 'unit'
      ? this.createUnitSprite(entity)
      : this.createBuildingSprite(entity);
  }

  private createUnitSprite(unit: Unit): EntitySprite {
    const sheet = this.characters?.get(unit.type);
    if (sheet) {
      const frame = frameName('idle', 0, 0);
      const image = this.scene.add
        .image(0, 0, sheet.textureKey(unit.owner), frame)
        .setScale(sheet.displayScale);
      const shadow = this.scene.add
        .image(0, 0, this.shadowTexture())
        .setScale(CHARACTER_VISUALS[unit.type]?.shadowScale ?? 1)
        .setDepth(SHADOW_DEPTH);
      return {
        image,
        shadow,
        kind: 'unit',
        flashing: false,
        character: {
          sheet,
          direction: 0,
          animation: 'idle',
          frame,
          fleeing: false,
          travelled: 0,
          behind: false,
        },
      };
    }

    const key = `unit-${unit.type}-${unit.owner}`;
    if (!this.scene.textures.exists(key)) {
      const { radius, shape } = UNIT_VISUALS[unit.type];
      const side = radius * 2 + 4;
      const g = this.scene.make.graphics({}, false);
      g.fillStyle(PLAYER_COLORS[unit.owner], 1);
      g.lineStyle(2, OUTLINE_COLOR, 1);
      if (shape === 'square') {
        g.fillRect(2, 2, radius * 2, radius * 2);
        g.strokeRect(2, 2, radius * 2, radius * 2);
      } else {
        g.fillCircle(side / 2, side / 2, radius);
        g.strokeCircle(side / 2, side / 2, radius);
      }
      g.generateTexture(key, side, side);
      g.destroy();
    }
    return { image: this.scene.add.image(0, 0, key), kind: 'unit', flashing: false };
  }

  /** The picture of a shadow: a dark ellipse that fades out towards its edge. Made on first use. */
  private shadowTexture(): string {
    if (!this.scene.textures.exists(SHADOW_TEXTURE)) {
      const { width, height, alpha, color } = CHARACTER_SHADOW;
      const canvas = this.scene.textures.createCanvas(SHADOW_TEXTURE, width, height);
      const context = canvas?.getContext();
      if (canvas && context) {
        // A round fade, squeezed to the flat shape of a shadow on the ground.
        context.scale(1, height / width);
        const fade = context.createRadialGradient(
          width / 2,
          width / 2,
          0,
          width / 2,
          width / 2,
          width / 2,
        );
        fade.addColorStop(0, `rgba(${color}, ${alpha})`);
        fade.addColorStop(0.6, `rgba(${color}, ${alpha * 0.8})`);
        fade.addColorStop(1, `rgba(${color}, 0)`);
        context.fillStyle = fade;
        context.fillRect(0, 0, width, width);
        canvas.refresh();
      }
    }
    return SHADOW_TEXTURE;
  }

  private createBuildingSprite(building: Building): EntitySprite {
    const sheet = this.buildingArt?.get(building.type);
    if (sheet) {
      // Every picture of a building stands on the middle of its footprint.
      const centre = buildingCentre(building);
      const ground = tileToWorld(centre.x, centre.y, this.size);
      const texture = sheet.textureKey(building.owner);
      const variant = this.variantOf(building, sheet);
      const stage = frameOf(stageOf(building.complete, buildFraction(building)), variant);
      // A building that units walk on is part of the ground under them.
      const flat = BUILDING_DEFS[building.type].walkable;
      const image = this.scene.add
        .image(ground.x, ground.y, texture, stage)
        .setScale(sheet.displayScale)
        .setDepth(flat ? FLAT_BUILDING_DEPTH : ground.y);
      const shadow = this.scene.add
        .image(ground.x, ground.y, texture, frameOf(SHADOW_FRAME, variant))
        .setScale(sheet.displayScale)
        .setDepth(flat ? FLAT_SHADOW_DEPTH : SHADOW_DEPTH);
      return { image, shadow, kind: 'building', flashing: false, building: sheet };
    }

    const n = BUILDING_DEFS[building.type].size;
    const { wallHeight, label } = BUILDING_VISUALS[building.type];
    const w = n * this.size.tileWidth;
    const h = n * this.size.tileHeight;

    const key = `building-${building.type}-${building.owner}`;
    if (!this.scene.textures.exists(key)) {
      const color = PLAYER_COLORS[building.owner];
      const g = this.scene.make.graphics({}, false);
      g.fillStyle(shade(color, 0.7), 1);
      g.fillPoints(
        [
          { x: 0, y: h / 2 },
          { x: w / 2, y: h },
          { x: w / 2, y: h + wallHeight },
          { x: 0, y: h / 2 + wallHeight },
        ],
        true,
      );
      g.fillStyle(shade(color, 0.5), 1);
      g.fillPoints(
        [
          { x: w / 2, y: h },
          { x: w, y: h / 2 },
          { x: w, y: h / 2 + wallHeight },
          { x: w / 2, y: h + wallHeight },
        ],
        true,
      );
      const roof = [
        { x: w / 2, y: 0 },
        { x: w, y: h / 2 },
        { x: w / 2, y: h },
        { x: 0, y: h / 2 },
      ];
      g.fillStyle(color, 1);
      g.fillPoints(roof, true);
      g.lineStyle(2, OUTLINE_COLOR, 1);
      g.strokePoints(roof, true);
      g.generateTexture(key, w, h + wallHeight);
      g.destroy();
    }

    // The roof is the footprint lifted by the wall height.
    const top = tileToWorld(building.x, building.y, this.size);
    const centre = buildingCentre(building);
    const depth = tileToWorld(centre.x, centre.y, this.size).y;
    const image = this.scene.add
      .image(top.x - w / 2, top.y - wallHeight, key)
      .setOrigin(0, 0)
      .setDepth(depth);
    const text = this.scene.add
      .text(top.x, top.y - wallHeight + h / 2, label, {
        fontFamily: 'sans-serif',
        fontSize: '32px',
        fontStyle: 'bold',
        color: '#ffffff',
      })
      .setOrigin(0.5)
      .setDepth(depth + 0.01);
    return { image, label: text, kind: 'building', flashing: false };
  }
}

/** Darkens a colour; 1 leaves it unchanged, 0 gives black. */
function shade(color: number, factor: number): number {
  const r = Math.round(((color >> 16) & 0xff) * factor);
  const g = Math.round(((color >> 8) & 0xff) * factor);
  const b = Math.round((color & 0xff) * factor);
  return (r << 16) | (g << 8) | b;
}
