import type { BuildingType } from './buildings';
import type { ResourceType } from './resources';
import type { UnitType } from './units';

/** What a side has when the game starts. */
export interface StartDef {
  /** Main building, centred on the side's start position. */
  building: BuildingType;
  /** Units placed on the free tiles nearest to the main building. */
  units: readonly { type: UnitType; count: number }[];
  /** Resources in stock at the start. */
  resources: Record<ResourceType, number>;
}

/**
 * What a side of bears has when the game starts: the start of the race in
 * RACES (races.ts), which is where the game reads it. See GDD section 9.
 */
export const START_CONFIG: StartDef = {
  /** Main building, centred on the side's start position. */
  building: 'storide',
  /** Units placed on the free tiles nearest to the main building. */
  units: [{ type: 'samlare', count: 3 }],
  /** Resources in stock at the start. */
  resources: { food: 200, wood: 100 },
};
