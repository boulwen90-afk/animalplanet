import { MAP_GEN_CONFIG } from './map';

/**
 * The maps a match can be played on. Each is named after a part of Klomark
 * and is a set of values for the map generator: the same seed gives a
 * different map on each. All of them are the size of MAP_CONFIG, mirrored
 * through the centre, and give both sides the same start. Counts are per
 * half of the map. See GDD section 9.
 */
export const MAP_NAMES = ['granheden', 'vindstappen', 'barnstensdjungeln', 'dimsjoarna'] as const;

export type MapName = (typeof MAP_NAMES)[number];

/** The map played when nothing else is chosen: the one the game has always had. */
export const DEFAULT_MAP: MapName = 'granheden';

export const MAPS = {
  /** Spruce woods with a couple of lakes: wood and room in fair measure. */
  granheden: MAP_GEN_CONFIG,
  /**
   * Open steppe. Small groves far apart, with a little under half the wood
   * of Granheden: it has to be fetched from further and further off, and
   * there is hardly anything to hide behind or to wall off. With half as
   * many groves two computer players had felled every tree on the map
   * after 36 minutes, and nobody could train a soldier after that.
   */
  vindstappen: {
    ...MAP_GEN_CONFIG,
    forests: { count: 8, minSize: 10, maxSize: 18 },
    berryPatches: { count: 5, minSize: 3, maxSize: 6 },
    rocks: { count: 3, minSize: 3, maxSize: 6 },
    lakes: { count: 1, minSize: 8, maxSize: 14 },
  },
  /**
   * Thick jungle. Wood and berries everywhere, and narrow paths between the
   * trees where an army has to go a few abreast.
   */
  barnstensdjungeln: {
    ...MAP_GEN_CONFIG,
    forests: { count: 18, minSize: 20, maxSize: 40 },
    berryPatches: { count: 6, minSize: 3, maxSize: 6 },
    rocks: { count: 2, minSize: 3, maxSize: 6 },
    lakes: { count: 1, minSize: 8, maxSize: 14 },
  },
  /**
   * Lake country. Water takes up much of the map: the ways between the
   * sides run over necks of land, and there is fish for whoever builds by
   * the shore.
   */
  dimsjoarna: {
    ...MAP_GEN_CONFIG,
    forests: { count: 8, minSize: 10, maxSize: 20 },
    berryPatches: { count: 3, minSize: 3, maxSize: 6 },
    rocks: { count: 3, minSize: 3, maxSize: 6 },
    lakes: { count: 7, minSize: 30, maxSize: 55 },
  },
} as const satisfies Record<MapName, object>;

/** How the map of a match is chosen when no seed is asked for. */
export const MAP_CHOICE = {
  /**
   * A map drawn by lot has a number from 1 to this: short enough to read
   * out and to type into the address (?seed=N).
   */
  largestDrawnSeed: 99999,
} as const;

/** The map with a name, or undefined if there is none with it. */
export function toMapName(name: string | null | undefined): MapName | undefined {
  return MAP_NAMES.find((map) => map === name);
}
