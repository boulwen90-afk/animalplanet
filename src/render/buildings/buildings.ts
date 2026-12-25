import type { BuildingType } from '../../data/types';
import bearBarracksAtlasUrl from '../../../assets/buildings/bear_barracks/bear_barracks.json?url';
import bearBarracksBaseUrl from '../../../assets/buildings/bear_barracks/bear_barracks.png';
import bearBarracksMaskUrl from '../../../assets/buildings/bear_barracks/bear_barracks_mask.png';
import bearDenAtlasUrl from '../../../assets/buildings/bear_den/bear_den.json?url';
import bearDenBaseUrl from '../../../assets/buildings/bear_den/bear_den.png';
import bearDenMaskUrl from '../../../assets/buildings/bear_den/bear_den_mask.png';
import bearFieldAtlasUrl from '../../../assets/buildings/bear_field/bear_field.json?url';
import bearFieldBaseUrl from '../../../assets/buildings/bear_field/bear_field.png';
import bearFieldMaskUrl from '../../../assets/buildings/bear_field/bear_field_mask.png';
import bearFisheryAtlasUrl from '../../../assets/buildings/bear_fishery/bear_fishery.json?url';
import bearFisheryBaseUrl from '../../../assets/buildings/bear_fishery/bear_fishery.png';
import bearFisheryMaskUrl from '../../../assets/buildings/bear_fishery/bear_fishery_mask.png';
import bearGateAtlasUrl from '../../../assets/buildings/bear_gate/bear_gate.json?url';
import bearGateBaseUrl from '../../../assets/buildings/bear_gate/bear_gate.png';
import bearGateMaskUrl from '../../../assets/buildings/bear_gate/bear_gate_mask.png';
import bearForgeAtlasUrl from '../../../assets/buildings/bear_forge/bear_forge.json?url';
import bearForgeBaseUrl from '../../../assets/buildings/bear_forge/bear_forge.png';
import bearForgeMaskUrl from '../../../assets/buildings/bear_forge/bear_forge_mask.png';
import bearHerbhutAtlasUrl from '../../../assets/buildings/bear_herbhut/bear_herbhut.json?url';
import bearHerbhutBaseUrl from '../../../assets/buildings/bear_herbhut/bear_herbhut.png';
import bearHerbhutMaskUrl from '../../../assets/buildings/bear_herbhut/bear_herbhut_mask.png';
import bearMainAtlasUrl from '../../../assets/buildings/bear_main/bear_main.json?url';
import bearMainBaseUrl from '../../../assets/buildings/bear_main/bear_main.png';
import bearMainMaskUrl from '../../../assets/buildings/bear_main/bear_main_mask.png';
import bearRangeAtlasUrl from '../../../assets/buildings/bear_range/bear_range.json?url';
import bearRangeBaseUrl from '../../../assets/buildings/bear_range/bear_range.png';
import bearRangeMaskUrl from '../../../assets/buildings/bear_range/bear_range_mask.png';
import bearStorageAtlasUrl from '../../../assets/buildings/bear_storage/bear_storage.json?url';
import bearStorageBaseUrl from '../../../assets/buildings/bear_storage/bear_storage.png';
import bearStorageMaskUrl from '../../../assets/buildings/bear_storage/bear_storage_mask.png';
import bearTradeAtlasUrl from '../../../assets/buildings/bear_trade/bear_trade.json?url';
import bearTradeBaseUrl from '../../../assets/buildings/bear_trade/bear_trade.png';
import bearTradeMaskUrl from '../../../assets/buildings/bear_trade/bear_trade_mask.png';
import bearWallAtlasUrl from '../../../assets/buildings/bear_wall/bear_wall.json?url';
import bearWallBaseUrl from '../../../assets/buildings/bear_wall/bear_wall.png';
import bearWallMaskUrl from '../../../assets/buildings/bear_wall/bear_wall_mask.png';
import bearTowerAtlasUrl from '../../../assets/buildings/bear_tower/bear_tower.json?url';
import bearTowerBaseUrl from '../../../assets/buildings/bear_tower/bear_tower.png';
import bearTowerMaskUrl from '../../../assets/buildings/bear_tower/bear_tower_mask.png';
import tigerMainAtlasUrl from '../../../assets/buildings/tiger_main/tiger_main.json?url';
import tigerMainBaseUrl from '../../../assets/buildings/tiger_main/tiger_main.png';
import tigerMainMaskUrl from '../../../assets/buildings/tiger_main/tiger_main_mask.png';
import tigerStorageAtlasUrl from '../../../assets/buildings/tiger_storage/tiger_storage.json?url';
import tigerStorageBaseUrl from '../../../assets/buildings/tiger_storage/tiger_storage.png';
import tigerStorageMaskUrl from '../../../assets/buildings/tiger_storage/tiger_storage_mask.png';
import tigerBarracksAtlasUrl from '../../../assets/buildings/tiger_barracks/tiger_barracks.json?url';
import tigerBarracksBaseUrl from '../../../assets/buildings/tiger_barracks/tiger_barracks.png';
import tigerBarracksMaskUrl from '../../../assets/buildings/tiger_barracks/tiger_barracks_mask.png';
import tigerDenAtlasUrl from '../../../assets/buildings/tiger_den/tiger_den.json?url';
import tigerDenBaseUrl from '../../../assets/buildings/tiger_den/tiger_den.png';
import tigerDenMaskUrl from '../../../assets/buildings/tiger_den/tiger_den_mask.png';
import tigerFieldAtlasUrl from '../../../assets/buildings/tiger_field/tiger_field.json?url';
import tigerFieldBaseUrl from '../../../assets/buildings/tiger_field/tiger_field.png';
import tigerFieldMaskUrl from '../../../assets/buildings/tiger_field/tiger_field_mask.png';
import tigerFisheryAtlasUrl from '../../../assets/buildings/tiger_fishery/tiger_fishery.json?url';
import tigerFisheryBaseUrl from '../../../assets/buildings/tiger_fishery/tiger_fishery.png';
import tigerFisheryMaskUrl from '../../../assets/buildings/tiger_fishery/tiger_fishery_mask.png';
import tigerTowerAtlasUrl from '../../../assets/buildings/tiger_tower/tiger_tower.json?url';
import tigerTowerBaseUrl from '../../../assets/buildings/tiger_tower/tiger_tower.png';
import tigerTowerMaskUrl from '../../../assets/buildings/tiger_tower/tiger_tower_mask.png';
import tigerForgeAtlasUrl from '../../../assets/buildings/tiger_forge/tiger_forge.json?url';
import tigerForgeBaseUrl from '../../../assets/buildings/tiger_forge/tiger_forge.png';
import tigerForgeMaskUrl from '../../../assets/buildings/tiger_forge/tiger_forge_mask.png';
import tigerRangeAtlasUrl from '../../../assets/buildings/tiger_range/tiger_range.json?url';
import tigerRangeBaseUrl from '../../../assets/buildings/tiger_range/tiger_range.png';
import tigerRangeMaskUrl from '../../../assets/buildings/tiger_range/tiger_range_mask.png';
import tigerWallAtlasUrl from '../../../assets/buildings/tiger_wall/tiger_wall.json?url';
import tigerWallBaseUrl from '../../../assets/buildings/tiger_wall/tiger_wall.png';
import tigerWallMaskUrl from '../../../assets/buildings/tiger_wall/tiger_wall_mask.png';
import tigerGateAtlasUrl from '../../../assets/buildings/tiger_gate/tiger_gate.json?url';
import tigerGateBaseUrl from '../../../assets/buildings/tiger_gate/tiger_gate.png';
import tigerGateMaskUrl from '../../../assets/buildings/tiger_gate/tiger_gate_mask.png';
import tigerHerbhutAtlasUrl from '../../../assets/buildings/tiger_herbhut/tiger_herbhut.json?url';
import tigerHerbhutBaseUrl from '../../../assets/buildings/tiger_herbhut/tiger_herbhut.png';
import tigerHerbhutMaskUrl from '../../../assets/buildings/tiger_herbhut/tiger_herbhut_mask.png';
import tigerTradeAtlasUrl from '../../../assets/buildings/tiger_trade/tiger_trade.json?url';
import tigerTradeBaseUrl from '../../../assets/buildings/tiger_trade/tiger_trade.png';
import tigerTradeMaskUrl from '../../../assets/buildings/tiger_trade/tiger_trade_mask.png';
import apeMainAtlasUrl from '../../../assets/buildings/ape_main/ape_main.json?url';
import apeMainBaseUrl from '../../../assets/buildings/ape_main/ape_main.png';
import apeMainMaskUrl from '../../../assets/buildings/ape_main/ape_main_mask.png';
import apeStorageAtlasUrl from '../../../assets/buildings/ape_storage/ape_storage.json?url';
import apeStorageBaseUrl from '../../../assets/buildings/ape_storage/ape_storage.png';
import apeStorageMaskUrl from '../../../assets/buildings/ape_storage/ape_storage_mask.png';
import apeBarracksAtlasUrl from '../../../assets/buildings/ape_barracks/ape_barracks.json?url';
import apeBarracksBaseUrl from '../../../assets/buildings/ape_barracks/ape_barracks.png';
import apeBarracksMaskUrl from '../../../assets/buildings/ape_barracks/ape_barracks_mask.png';
import apeDenAtlasUrl from '../../../assets/buildings/ape_den/ape_den.json?url';
import apeDenBaseUrl from '../../../assets/buildings/ape_den/ape_den.png';
import apeDenMaskUrl from '../../../assets/buildings/ape_den/ape_den_mask.png';
import apeFieldAtlasUrl from '../../../assets/buildings/ape_field/ape_field.json?url';
import apeFieldBaseUrl from '../../../assets/buildings/ape_field/ape_field.png';
import apeFieldMaskUrl from '../../../assets/buildings/ape_field/ape_field_mask.png';
import apeFisheryAtlasUrl from '../../../assets/buildings/ape_fishery/ape_fishery.json?url';
import apeFisheryBaseUrl from '../../../assets/buildings/ape_fishery/ape_fishery.png';
import apeFisheryMaskUrl from '../../../assets/buildings/ape_fishery/ape_fishery_mask.png';
import apeTowerAtlasUrl from '../../../assets/buildings/ape_tower/ape_tower.json?url';
import apeTowerBaseUrl from '../../../assets/buildings/ape_tower/ape_tower.png';
import apeTowerMaskUrl from '../../../assets/buildings/ape_tower/ape_tower_mask.png';
import apeForgeAtlasUrl from '../../../assets/buildings/ape_forge/ape_forge.json?url';
import apeForgeBaseUrl from '../../../assets/buildings/ape_forge/ape_forge.png';
import apeForgeMaskUrl from '../../../assets/buildings/ape_forge/ape_forge_mask.png';
import apeRangeAtlasUrl from '../../../assets/buildings/ape_range/ape_range.json?url';
import apeRangeBaseUrl from '../../../assets/buildings/ape_range/ape_range.png';
import apeRangeMaskUrl from '../../../assets/buildings/ape_range/ape_range_mask.png';
import apeWallAtlasUrl from '../../../assets/buildings/ape_wall/ape_wall.json?url';
import apeWallBaseUrl from '../../../assets/buildings/ape_wall/ape_wall.png';
import apeWallMaskUrl from '../../../assets/buildings/ape_wall/ape_wall_mask.png';
import apeGateAtlasUrl from '../../../assets/buildings/ape_gate/ape_gate.json?url';
import apeGateBaseUrl from '../../../assets/buildings/ape_gate/ape_gate.png';
import apeGateMaskUrl from '../../../assets/buildings/ape_gate/ape_gate_mask.png';
import apeHerbhutAtlasUrl from '../../../assets/buildings/ape_herbhut/ape_herbhut.json?url';
import apeHerbhutBaseUrl from '../../../assets/buildings/ape_herbhut/ape_herbhut.png';
import apeHerbhutMaskUrl from '../../../assets/buildings/ape_herbhut/ape_herbhut_mask.png';
import apeTradeAtlasUrl from '../../../assets/buildings/ape_trade/ape_trade.json?url';
import apeTradeBaseUrl from '../../../assets/buildings/ape_trade/ape_trade.png';
import apeTradeMaskUrl from '../../../assets/buildings/ape_trade/ape_trade_mask.png';

/** The files of one building, as built by tools/blender (npm run build:characters). */
export interface BuildingSource {
  /** Name of the building's pictures: <race>_<building>. */
  name: string;
  /** The JSON file that says where each picture is in the atlas. */
  atlasUrl: string;
  /** The atlas, with the team-coloured parts in a neutral grey. */
  baseUrl: string;
  /** The same layout with only the team-coloured parts. */
  maskUrl: string;
}

/** The building types that are drawn from pictures. Any others are placeholder blocks. */
export const BUILDING_ART: Partial<Record<BuildingType, BuildingSource>> = {
  storide: {
    name: 'bear_main',
    atlasUrl: bearMainAtlasUrl,
    baseUrl: bearMainBaseUrl,
    maskUrl: bearMainMaskUrl,
  },
  visthus: {
    name: 'bear_storage',
    atlasUrl: bearStorageAtlasUrl,
    baseUrl: bearStorageBaseUrl,
    maskUrl: bearStorageMaskUrl,
  },
  krigshall: {
    name: 'bear_barracks',
    atlasUrl: bearBarracksAtlasUrl,
    baseUrl: bearBarracksBaseUrl,
    maskUrl: bearBarracksMaskUrl,
  },
  ide: {
    name: 'bear_den',
    atlasUrl: bearDenAtlasUrl,
    baseUrl: bearDenBaseUrl,
    maskUrl: bearDenMaskUrl,
  },
  fiskehytta: {
    name: 'bear_fishery',
    atlasUrl: bearFisheryAtlasUrl,
    baseUrl: bearFisheryBaseUrl,
    maskUrl: bearFisheryMaskUrl,
  },
  odling: {
    name: 'bear_field',
    atlasUrl: bearFieldAtlasUrl,
    baseUrl: bearFieldBaseUrl,
    maskUrl: bearFieldMaskUrl,
  },
  smedja: {
    name: 'bear_forge',
    atlasUrl: bearForgeAtlasUrl,
    baseUrl: bearForgeBaseUrl,
    maskUrl: bearForgeMaskUrl,
  },
  vakttorn: {
    name: 'bear_tower',
    atlasUrl: bearTowerAtlasUrl,
    baseUrl: bearTowerBaseUrl,
    maskUrl: bearTowerMaskUrl,
  },
  kastbana: {
    name: 'bear_range',
    atlasUrl: bearRangeAtlasUrl,
    baseUrl: bearRangeBaseUrl,
    maskUrl: bearRangeMaskUrl,
  },
  palissad: {
    name: 'bear_wall',
    atlasUrl: bearWallAtlasUrl,
    baseUrl: bearWallBaseUrl,
    maskUrl: bearWallMaskUrl,
  },
  port: {
    name: 'bear_gate',
    atlasUrl: bearGateAtlasUrl,
    baseUrl: bearGateBaseUrl,
    maskUrl: bearGateMaskUrl,
  },
  ortstuga: {
    name: 'bear_herbhut',
    atlasUrl: bearHerbhutAtlasUrl,
    baseUrl: bearHerbhutBaseUrl,
    maskUrl: bearHerbhutMaskUrl,
  },
  bytesbod: {
    name: 'bear_trade',
    atlasUrl: bearTradeAtlasUrl,
    baseUrl: bearTradeBaseUrl,
    maskUrl: bearTradeMaskUrl,
  },
  // The tigers' buildings: the bears' shapes in the tigers' colours.
  glodhov: {
    name: 'tiger_main',
    atlasUrl: tigerMainAtlasUrl,
    baseUrl: tigerMainBaseUrl,
    maskUrl: tigerMainMaskUrl,
  },
  djungelgomma: {
    name: 'tiger_storage',
    atlasUrl: tigerStorageAtlasUrl,
    baseUrl: tigerStorageBaseUrl,
    maskUrl: tigerStorageMaskUrl,
  },
  klohall: {
    name: 'tiger_barracks',
    atlasUrl: tigerBarracksAtlasUrl,
    baseUrl: tigerBarracksBaseUrl,
    maskUrl: tigerBarracksMaskUrl,
  },
  lya: {
    name: 'tiger_den',
    atlasUrl: tigerDenAtlasUrl,
    baseUrl: tigerDenBaseUrl,
    maskUrl: tigerDenMaskUrl,
  },
  fruktlund: {
    name: 'tiger_field',
    atlasUrl: tigerFieldAtlasUrl,
    baseUrl: tigerFieldBaseUrl,
    maskUrl: tigerFieldMaskUrl,
  },
  fiskebrygga: {
    name: 'tiger_fishery',
    atlasUrl: tigerFisheryAtlasUrl,
    baseUrl: tigerFisheryBaseUrl,
    maskUrl: tigerFisheryMaskUrl,
  },
  bambutorn: {
    name: 'tiger_tower',
    atlasUrl: tigerTowerAtlasUrl,
    baseUrl: tigerTowerBaseUrl,
    maskUrl: tigerTowerMaskUrl,
  },
  glodhard: {
    name: 'tiger_forge',
    atlasUrl: tigerForgeAtlasUrl,
    baseUrl: tigerForgeBaseUrl,
    maskUrl: tigerForgeMaskUrl,
  },
  kastgard: {
    name: 'tiger_range',
    atlasUrl: tigerRangeAtlasUrl,
    baseUrl: tigerRangeBaseUrl,
    maskUrl: tigerRangeMaskUrl,
  },
  bambuvall: {
    name: 'tiger_wall',
    atlasUrl: tigerWallAtlasUrl,
    baseUrl: tigerWallBaseUrl,
    maskUrl: tigerWallMaskUrl,
  },
  bambuport: {
    name: 'tiger_gate',
    atlasUrl: tigerGateAtlasUrl,
    baseUrl: tigerGateBaseUrl,
    maskUrl: tigerGateMaskUrl,
  },
  balsamhydda: {
    name: 'tiger_herbhut',
    atlasUrl: tigerHerbhutAtlasUrl,
    baseUrl: tigerHerbhutBaseUrl,
    maskUrl: tigerHerbhutMaskUrl,
  },
  bytestalt: {
    name: 'tiger_trade',
    atlasUrl: tigerTradeAtlasUrl,
    baseUrl: tigerTradeBaseUrl,
    maskUrl: tigerTradeMaskUrl,
  }, // The apes' buildings: the bears' shapes in the apes' colours.
  krontrad: {
    name: 'ape_main',
    atlasUrl: apeMainAtlasUrl,
    baseUrl: apeMainBaseUrl,
    maskUrl: apeMainMaskUrl,
  },
  korgloft: {
    name: 'ape_storage',
    atlasUrl: apeStorageAtlasUrl,
    baseUrl: apeStorageBaseUrl,
    maskUrl: apeStorageMaskUrl,
  },
  stavgard: {
    name: 'ape_barracks',
    atlasUrl: apeBarracksAtlasUrl,
    baseUrl: apeBarracksBaseUrl,
    maskUrl: apeBarracksMaskUrl,
  },
  tradkoja: {
    name: 'ape_den',
    atlasUrl: apeDenAtlasUrl,
    baseUrl: apeDenBaseUrl,
    maskUrl: apeDenMaskUrl,
  },
  notlund: {
    name: 'ape_field',
    atlasUrl: apeFieldAtlasUrl,
    baseUrl: apeFieldBaseUrl,
    maskUrl: apeFieldMaskUrl,
  },
  nathydda: {
    name: 'ape_fishery',
    atlasUrl: apeFisheryAtlasUrl,
    baseUrl: apeFisheryBaseUrl,
    maskUrl: apeFisheryMaskUrl,
  },
  liantorn: {
    name: 'ape_tower',
    atlasUrl: apeTowerAtlasUrl,
    baseUrl: apeTowerBaseUrl,
    maskUrl: apeTowerMaskUrl,
  },
  silversmedja: {
    name: 'ape_forge',
    atlasUrl: apeForgeAtlasUrl,
    baseUrl: apeForgeBaseUrl,
    maskUrl: apeForgeMaskUrl,
  },
  slungplan: {
    name: 'ape_range',
    atlasUrl: apeRangeAtlasUrl,
    baseUrl: apeRangeBaseUrl,
    maskUrl: apeRangeMaskUrl,
  },
  flatverk: {
    name: 'ape_wall',
    atlasUrl: apeWallAtlasUrl,
    baseUrl: apeWallBaseUrl,
    maskUrl: apeWallMaskUrl,
  },
  flatport: {
    name: 'ape_gate',
    atlasUrl: apeGateAtlasUrl,
    baseUrl: apeGateBaseUrl,
    maskUrl: apeGateMaskUrl,
  },
  salvkoja: {
    name: 'ape_herbhut',
    atlasUrl: apeHerbhutAtlasUrl,
    baseUrl: apeHerbhutBaseUrl,
    maskUrl: apeHerbhutMaskUrl,
  },
  byteskoja: {
    name: 'ape_trade',
    atlasUrl: apeTradeAtlasUrl,
    baseUrl: apeTradeBaseUrl,
    maskUrl: apeTradeMaskUrl,
  },
};
