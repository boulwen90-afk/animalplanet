import type { LoadKind } from '../../data/resources';
import type { UnitType } from '../../data/types';
import apeBrotherAtlasUrl from '../../../assets/characters/ape_brother/ape_brother.json?url';
import apeBrotherBaseUrl from '../../../assets/characters/ape_brother/ape_brother.png';
import apeBrotherMaskUrl from '../../../assets/characters/ape_brother/ape_brother_mask.png';
import apeThrowerAtlasUrl from '../../../assets/characters/ape_thrower/ape_thrower.json?url';
import apeThrowerBaseUrl from '../../../assets/characters/ape_thrower/ape_thrower.png';
import apeThrowerMaskUrl from '../../../assets/characters/ape_thrower/ape_thrower_mask.png';
import apeWorkerAtlasUrl from '../../../assets/characters/ape_worker/ape_worker.json?url';
import apeWorkerBaseUrl from '../../../assets/characters/ape_worker/ape_worker.png';
import apeWorkerMaskUrl from '../../../assets/characters/ape_worker/ape_worker_mask.png';
import bearThrowerAtlasUrl from '../../../assets/characters/bear_thrower/bear_thrower.json?url';
import bearThrowerBaseUrl from '../../../assets/characters/bear_thrower/bear_thrower.png';
import bearThrowerMaskUrl from '../../../assets/characters/bear_thrower/bear_thrower_mask.png';
import bearWarriorAtlasUrl from '../../../assets/characters/bear_warrior/bear_warrior.json?url';
import bearWarriorBaseUrl from '../../../assets/characters/bear_warrior/bear_warrior.png';
import bearWarriorMaskUrl from '../../../assets/characters/bear_warrior/bear_warrior_mask.png';
import bearWorkerAtlasUrl from '../../../assets/characters/bear_worker/bear_worker.json?url';
import bearWorkerBaseUrl from '../../../assets/characters/bear_worker/bear_worker.png';
import bearWorkerMaskUrl from '../../../assets/characters/bear_worker/bear_worker_mask.png';
import tigerRaiderAtlasUrl from '../../../assets/characters/tiger_raider/tiger_raider.json?url';
import tigerRaiderBaseUrl from '../../../assets/characters/tiger_raider/tiger_raider.png';
import tigerRaiderMaskUrl from '../../../assets/characters/tiger_raider/tiger_raider_mask.png';
import tigerThrowerAtlasUrl from '../../../assets/characters/tiger_thrower/tiger_thrower.json?url';
import tigerThrowerBaseUrl from '../../../assets/characters/tiger_thrower/tiger_thrower.png';
import tigerThrowerMaskUrl from '../../../assets/characters/tiger_thrower/tiger_thrower_mask.png';
import tigerWorkerAtlasUrl from '../../../assets/characters/tiger_worker/tiger_worker.json?url';
import tigerWorkerBaseUrl from '../../../assets/characters/tiger_worker/tiger_worker.png';
import tigerWorkerMaskUrl from '../../../assets/characters/tiger_worker/tiger_worker_mask.png';

/** The files of one character, as built by tools/blender (npm run build:characters). */
export interface CharacterSource {
  /** Name of the figure: <race>_<unit>. */
  name: string;
  /** The JSON file that says where each picture is in the atlas. */
  atlasUrl: string;
  /** The atlas, with the team-coloured parts in a neutral grey. */
  baseUrl: string;
  /** The same layout with only the team-coloured parts. */
  maskUrl: string;
  /** The layer of the atlas that shows the unit's basket filled with each kind of load, for units that carry. */
  loads?: Partial<Record<LoadKind, string>>;
}

/** The unit types that are drawn as characters. Any others are placeholder shapes. */
export const CHARACTERS: Partial<Record<UnitType, CharacterSource>> = {
  samlare: {
    name: 'bear_worker',
    atlasUrl: bearWorkerAtlasUrl,
    baseUrl: bearWorkerBaseUrl,
    maskUrl: bearWorkerMaskUrl,
    loads: {
      wood: 'load_wood',
      berries: 'load_berries',
      fish: 'load_fish',
      grain: 'load_grain',
    },
  },
  ramkrigare: {
    name: 'bear_warrior',
    atlasUrl: bearWarriorAtlasUrl,
    baseUrl: bearWarriorBaseUrl,
    maskUrl: bearWarriorMaskUrl,
  },
  ramkastare: {
    name: 'bear_thrower',
    atlasUrl: bearThrowerAtlasUrl,
    baseUrl: bearThrowerBaseUrl,
    maskUrl: bearThrowerMaskUrl,
  },
  strovare: {
    name: 'tiger_worker',
    atlasUrl: tigerWorkerAtlasUrl,
    baseUrl: tigerWorkerBaseUrl,
    maskUrl: tigerWorkerMaskUrl,
    loads: {
      wood: 'load_wood',
      berries: 'load_berries',
      fish: 'load_fish',
      grain: 'load_grain',
    },
  },
  glodklo: {
    name: 'tiger_raider',
    atlasUrl: tigerRaiderAtlasUrl,
    baseUrl: tigerRaiderBaseUrl,
    maskUrl: tigerRaiderMaskUrl,
  },
  gnistkastare: {
    name: 'tiger_thrower',
    atlasUrl: tigerThrowerAtlasUrl,
    baseUrl: tigerThrowerBaseUrl,
    maskUrl: tigerThrowerMaskUrl,
  },
  plockare: {
    name: 'ape_worker',
    atlasUrl: apeWorkerAtlasUrl,
    baseUrl: apeWorkerBaseUrl,
    maskUrl: apeWorkerMaskUrl,
    loads: {
      wood: 'load_wood',
      berries: 'load_berries',
      fish: 'load_fish',
      grain: 'load_grain',
    },
  },
  stavbroder: {
    name: 'ape_brother',
    atlasUrl: apeBrotherAtlasUrl,
    baseUrl: apeBrotherBaseUrl,
    maskUrl: apeBrotherMaskUrl,
  },
  slungare: {
    name: 'ape_thrower',
    atlasUrl: apeThrowerAtlasUrl,
    baseUrl: apeThrowerBaseUrl,
    maskUrl: apeThrowerMaskUrl,
  },
};
