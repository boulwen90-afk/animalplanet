/**
 * Names of the unit and building types. They are listed here, rather than
 * derived from the definition tables, because units refer to buildings (what
 * they can build) and buildings refer to units (what they can train).
 */
export type BearUnitType = 'samlare' | 'ramkrigare' | 'ramkastare';

/** The tigers' units: their worker, their soldier and their thrower. */
export type TigerUnitType = 'strovare' | 'glodklo' | 'gnistkastare';

export type UnitType = BearUnitType | TigerUnitType;

export type BearBuildingType =
  | 'storide'
  | 'visthus'
  | 'krigshall'
  | 'ide'
  | 'odling'
  | 'fiskehytta'
  | 'vakttorn'
  | 'smedja'
  | 'kastbana'
  | 'palissad'
  | 'port'
  | 'ortstuga'
  | 'bytesbod';

/** The tigers' buildings, in the order of the bears' that they answer to. */
export type TigerBuildingType =
  | 'glodhov'
  | 'djungelgomma'
  | 'klohall'
  | 'lya'
  | 'fruktlund'
  | 'fiskebrygga'
  | 'bambutorn'
  | 'glodhard'
  | 'kastgard'
  | 'bambuvall'
  | 'bambuport'
  | 'balsamhydda'
  | 'bytestalt';

export type BuildingType = BearBuildingType | TigerBuildingType;

/** What flies through the air: what a tower shoots, and what a unit throws. */
export type ProjectileKind = 'arrow' | 'javelin';
