import type { Scene } from 'phaser';
import type { BuildingType } from '../../data/types';
import { parseHexColor, recolorPixels } from '../characters/recolor';
import { BUILDING_ART, type BuildingSource } from './buildings';

/** The part of a building's atlas file the game reads besides the pictures. */
interface AtlasFile {
  frames: Record<string, unknown>;
  meta: {
    /** How many times larger than game pixels the pictures are. */
    scale: number;
    /** The grey the team-coloured parts are rendered in, as "#rrggbb". */
    neutral: string;
    /** The variants the building has pictures of, named <variant>_<stage>; none for most. */
    variants?: string[];
    /** The looks it has pictures of besides its own, named <look>_<variant>_<stage>; none for most. */
    looks?: string[];
    building: {
      /** From the ground to the top of the roof, in game pixels. */
      roofHeight: number;
      /** To the top of the tallest part, a banner or pennant included. */
      height: number;
    };
  };
}

/** A building ready to draw: one texture per player, and how tall it is. */
export interface BuildingSheet {
  name: string;
  /** Scale to draw the pictures at so that they have their size in game pixels. */
  displayScale: number;
  /** From the ground to the top of the roof, in game pixels. */
  roofHeight: number;
  /**
   * The variants the building has pictures of; empty for a building with
   * one look. See `frameOf` for how the pictures are named.
   */
  variants: readonly string[];
  /**
   * The looks the building has pictures of besides its own, such as stone
   * for a side with the upgrade; empty for most. See `lookVariant`.
   */
  looks: readonly string[];
  /** Key of the texture in a player's colour. */
  textureKey(owner: number): string;
}

const key = (source: BuildingSource, part: string) => `building-${source.name}-${part}`;

/**
 * Loads the building atlases and colours them for each player, in the same
 * way as CharacterLibrary does for the figures: one copy of the atlas per
 * player, made once when the game starts.
 */
export class BuildingLibrary {
  private readonly sheets = new Map<BuildingType, BuildingSheet>();

  /**
   * Queues the files of the pictures of these building types: the types of
   * the races in the match. Call from a scene's preload.
   */
  static preload(scene: Scene, types: readonly BuildingType[]): void {
    for (const type of types) {
      const source = BUILDING_ART[type];
      if (!source) continue;
      scene.load.json(key(source, 'atlas'), source.atlasUrl);
      scene.load.image(key(source, 'base'), source.baseUrl);
      scene.load.image(key(source, 'mask'), source.maskUrl);
    }
  }

  /**
   * Builds one coloured texture per player colour for each of the building
   * types that were preloaded. Call from a scene's create, after preload.
   */
  constructor(scene: Scene, playerColors: readonly number[], types: readonly BuildingType[]) {
    for (const type of types) {
      const source = BUILDING_ART[type];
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
        if (!context) throw new Error('No 2D canvas to colour the buildings on');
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

      this.sheets.set(type, {
        name: source.name,
        displayScale: 1 / atlas.meta.scale,
        roofHeight: atlas.meta.building.roofHeight,
        variants: atlas.meta.variants ?? [],
        looks: atlas.meta.looks ?? [],
        textureKey: (owner) => key(source, `player-${owner}`),
      });
    }
  }

  /** The pictures a building type is drawn from, or undefined if it is still a placeholder block. */
  get(type: BuildingType): BuildingSheet | undefined {
    return this.sheets.get(type);
  }
}

function readPixels(image: HTMLImageElement, width: number, height: number): Uint8ClampedArray {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext('2d', { willReadFrequently: true });
  if (!context) throw new Error('No 2D canvas to read the buildings from');
  context.drawImage(image, 0, 0);
  return context.getImageData(0, 0, width, height).data;
}
