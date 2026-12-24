import type { Scene } from 'phaser';
import type { LoadKind } from '../../data/resources';
import type { UnitType } from '../../data/types';
import type { AnimationInfo, CharacterAnimations } from './animation';
import { CHARACTERS, type CharacterSource } from './characters';
import { parseHexColor, recolorPixels } from './recolor';

/** The part of an atlas file the game reads besides the pictures. */
interface AtlasFile {
  frames: Record<string, unknown>;
  meta: {
    /** How many times larger than game pixels the pictures are. */
    scale: number;
    /** The grey the team-coloured parts are rendered in, as "#rrggbb". */
    neutral: string;
    animations: Record<string, AnimationInfo>;
    /** Names of the layers: pictures drawn on top of the figure's, named `<layer>.<frame>`. */
    layers?: string[];
  };
}

/** A character ready to draw: one texture per player, and what its animations are. */
export interface CharacterSheet {
  name: string;
  /** Scale to draw the pictures at so that they have their size in game pixels. */
  displayScale: number;
  animations: CharacterAnimations;
  /** The layer that shows the unit's basket filled with a kind of load, if the character has one. */
  loadLayer(load: LoadKind): string | undefined;
  /** Key of the texture in a player's colour. */
  textureKey(owner: number): string;
}

const key = (source: CharacterSource, part: string) => `character-${source.name}-${part}`;

/**
 * Loads the character atlases and colours them for each player.
 *
 * The team colour is put on once, when the game starts: for every player a
 * copy of the atlas is made with the team-coloured parts in that player's
 * colour (see recolor.ts). Each unit is then a single picture from its
 * player's copy, so drawing costs nothing extra however many units there are.
 */
export class CharacterLibrary {
  private readonly sheets = new Map<UnitType, CharacterSheet>();

  /**
   * Queues the files of the characters that these unit types are drawn as:
   * the types of the races in the match. Call from a scene's preload.
   */
  static preload(scene: Scene, types: readonly UnitType[]): void {
    for (const type of types) {
      const source = CHARACTERS[type];
      if (!source) continue;
      scene.load.json(key(source, 'atlas'), source.atlasUrl);
      scene.load.image(key(source, 'base'), source.baseUrl);
      scene.load.image(key(source, 'mask'), source.maskUrl);
    }
  }

  /**
   * Builds one coloured texture per player colour for each of the unit
   * types that were preloaded. Call from a scene's create, after preload.
   */
  constructor(scene: Scene, playerColors: readonly number[], types: readonly UnitType[]) {
    for (const unitType of types) {
      const source = CHARACTERS[unitType];
      if (!source) continue;
      const atlas = scene.cache.json.get(key(source, 'atlas')) as AtlasFile;
      const base = scene.textures.get(key(source, 'base')).getSourceImage() as HTMLImageElement;
      const mask = scene.textures.get(key(source, 'mask')).getSourceImage() as HTMLImageElement;
      const { width, height } = base;
      const basePixels = readPixels(base, width, height);
      const maskPixels = readPixels(mask, width, height);
      const neutral = parseHexColor(atlas.meta.neutral);

      playerColors.forEach((color, owner) => {
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const context = canvas.getContext('2d');
        if (!context) throw new Error('No 2D canvas to colour the characters on');
        const colored = recolorPixels(basePixels, maskPixels, color, neutral);
        context.putImageData(new ImageData(colored, width, height), 0, 0);
        // Phaser takes a canvas wherever it takes an image.
        scene.textures.addAtlas(
          key(source, `player-${owner}`),
          canvas as unknown as HTMLImageElement,
          atlas,
        );
      });

      // The uncoloured pictures are not drawn, so their textures can go.
      scene.textures.remove(key(source, 'base'));
      scene.textures.remove(key(source, 'mask'));

      this.sheets.set(unitType, {
        name: source.name,
        displayScale: 1 / atlas.meta.scale,
        animations: atlas.meta.animations as unknown as CharacterAnimations,
        loadLayer: (load) => {
          const layer = source.loads?.[load];
          return layer && atlas.meta.layers?.includes(layer) ? layer : undefined;
        },
        textureKey: (owner) => key(source, `player-${owner}`),
      });
    }
  }

  /** The character a unit type is drawn as, or undefined if it is still a placeholder shape. */
  get(unitType: UnitType): CharacterSheet | undefined {
    return this.sheets.get(unitType);
  }
}

function readPixels(image: HTMLImageElement, width: number, height: number): Uint8ClampedArray {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext('2d', { willReadFrequently: true });
  if (!context) throw new Error('No 2D canvas to read the characters from');
  context.drawImage(image, 0, 0);
  return context.getImageData(0, 0, width, height).data;
}
