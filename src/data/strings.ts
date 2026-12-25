import type { BuildMenu, BuildingType } from './buildings';
import type { MapName } from './maps';
import type { RaceName } from './races';
import type { ResourceType } from './resources';
import type { UnitType } from './units';
import type { UnitUpgradeType, UpgradeType } from './upgrades';

/** All text shown in the game, in one place so it can be translated later. */
export const STRINGS = {
  units: {
    samlare: 'Samlare',
    ramkrigare: 'Ramkrigare',
    ramkastare: 'Ramkastare',
    strovare: 'Strövare',
    glodklo: 'Glödklo',
    gnistkastare: 'Gnistkastare',
    plockare: 'Plockare',
    stavbroder: 'Stavbroder',
    slungare: 'Slungare',
  } satisfies Record<UnitType, string>,
  /** The units whose names are not the same when there are several of them. */
  unitsPlural: { glodklo: 'Glödklor', stavbroder: 'Stavbröder' } as Partial<
    Record<UnitType, string>
  >,
  /** The races: the name of the clan the player picks, and of the kind of animal. */
  races: {
    bear: { clan: 'Järnramarna', animal: 'Björnar' },
    tiger: { clan: 'Glödklorna', animal: 'Tigrar' },
    ape: { clan: 'Lianbrödraskapet', animal: 'Apor' },
  } satisfies Record<RaceName, { clan: string; animal: string }>,
  buildings: {
    storide: 'Storide',
    visthus: 'Visthus',
    krigshall: 'Krigshall',
    ide: 'Ide',
    odling: 'Odling',
    fiskehytta: 'Fiskehytta',
    vakttorn: 'Vakttorn',
    smedja: 'Smedja',
    kastbana: 'Kastbana',
    palissad: 'Palissad',
    port: 'Port',
    ortstuga: 'Örtstuga',
    bytesbod: 'Bytesbod',
    glodhov: 'Glödhov',
    djungelgomma: 'Djungelgömma',
    klohall: 'Klohall',
    lya: 'Lya',
    fruktlund: 'Fruktlund',
    fiskebrygga: 'Fiskebrygga',
    bambutorn: 'Bambutorn',
    glodhard: 'Glödhärd',
    kastgard: 'Kastgård',
    bambuvall: 'Bambuvall',
    bambuport: 'Bambuport',
    balsamhydda: 'Balsamhydda',
    bytestalt: 'Bytestält',
    krontrad: 'Kronträd',
    korgloft: 'Korgloft',
    stavgard: 'Stavgård',
    tradkoja: 'Trädkoja',
    notlund: 'Nötlund',
    nathydda: 'Näthydda',
    liantorn: 'Liantorn',
    silversmedja: 'Silversmedja',
    slungplan: 'Slungplan',
    flatverk: 'Flätverk',
    flatport: 'Flätport',
    salvkoja: 'Salvkoja',
    byteskoja: 'Byteskoja',
  } satisfies Record<BuildingType, string>,
  /**
   * The buildings whose names take "en" where a sentence names one: the
   * others take "ett".
   */
  commonGender: ['lya', 'tradkoja'] as readonly BuildingType[],
  /** The maps: their names, and a few words on what each is like. */
  maps: {
    granheden: { name: 'Granheden', description: 'skog och sjöar' },
    vindstappen: { name: 'Vindstäppen', description: 'öppet, ont om trä' },
    barnstensdjungeln: { name: 'Bärnstensdjungeln', description: 'tät skog, smala stigar' },
    dimsjoarna: { name: 'Dimsjöarna', description: 'sjöar och smala näs' },
  } satisfies Record<MapName, { name: string; description: string }>,
  /** The tabs of the build menu. */
  menus: {
    economy: 'Ekonomi',
    army: 'Armé',
    defence: 'Försvar',
  } satisfies Record<BuildMenu, string>,
  /** One short line about each building, shown in the build menu. */
  buildingInfo: {
    storide: 'Huvudbyggnad',
    visthus: 'Lämna mat och trä',
    krigshall: 'Tränar Ramkrigare',
    ide: '+5 befolkning',
    odling: 'Oändlig mat, 1 Samlare',
    fiskehytta: 'Vid vatten, 3 Samlare',
    vakttorn: 'Skjuter på fiender',
    smedja: 'Uppgraderar enheter',
    kastbana: 'Tränar Ramkastare',
    palissad: 'Dras ut i en linje',
    port: 'Bara egna går igenom',
    ortstuga: 'Läker egna enheter',
    bytesbod: 'Byter trä och mat',
    glodhov: 'Huvudbyggnad',
    djungelgomma: 'Lämna mat och trä',
    klohall: 'Tränar Glödklor',
    lya: '+5 befolkning',
    fruktlund: 'Oändlig mat, 1 Strövare',
    fiskebrygga: 'Vid vatten, 3 Strövare',
    bambutorn: 'Skjuter på fiender',
    glodhard: 'Uppgraderar enheter',
    kastgard: 'Tränar Gnistkastare',
    bambuvall: 'Dras ut i en linje',
    bambuport: 'Bara egna går igenom',
    balsamhydda: 'Läker egna enheter',
    bytestalt: 'Byter trä och mat',
    krontrad: 'Huvudbyggnad',
    korgloft: 'Lämna mat och trä',
    stavgard: 'Tränar Stavbröder',
    tradkoja: '+5 befolkning',
    notlund: 'Oändlig mat, 1 Plockare',
    nathydda: 'Vid vatten, 3 Plockare',
    liantorn: 'Skjuter på fiender',
    silversmedja: 'Uppgraderar enheter',
    slungplan: 'Tränar Slungare',
    flatverk: 'Dras ut i en linje',
    flatport: 'Bara egna går igenom',
    salvkoja: 'Läker egna enheter',
    byteskoja: 'Byter trä och mat',
  } satisfies Record<BuildingType, string>,
  /** The upgrades worked out at a Smedja: their names, and what a level of each gives. */
  upgrades: {
    weapons: 'Vapen',
    armor: 'Rustning',
    gathering: 'Verktyg',
    stoneWalls: 'Stenmur',
    stoneTowers: 'Stentorn',
  } satisfies Record<UpgradeType, string>,
  /**
   * Each upgrade in two letters, for the queue of a Smedja. Not always the
   * first two: "Vapen" and "Verktyg" begin alike, and so do "Stenmur" and
   * "Stentorn".
   */
  upgradeMarks: {
    weapons: 'Va',
    armor: 'Ru',
    gathering: 'Ve',
    stoneWalls: 'Mu',
    stoneTowers: 'To',
  } satisfies Record<UpgradeType, string>,
  upgradeInfo: {
    weapons: (bonus: number) => `+${bonus} skada, soldater`,
    armor: (bonus: number) => `+${bonus} rustning, alla`,
    gathering: (bonus: number, worker: string) => `+${Math.round(bonus * 100)} % fart, ${worker}`,
  } satisfies Record<UnitUpgradeType, (bonus: number, units: string) => string>,
  /**
   * What a level of an upgrade for buildings gives, a part at a time; the
   * parts that give something are put after one another.
   */
  fortifyInfo: {
    life: (percent: number) => `+${percent} % liv`,
    armor: (armor: number) => `+${armor} rustning`,
    damage: (damage: number) => `+${damage} skada`,
    range: (range: number) => `+${range} räckvidd`,
  },
  /** One short line about each unit, shown on its train button. */
  unitInfo: {
    samlare: 'Samlar och bygger',
    ramkrigare: 'Slåss i närstrid',
    ramkastare: 'Kastar spjut på avstånd',
    strovare: 'Samlar och bygger',
    glodklo: 'Slåss i närstrid',
    gnistkastare: 'Kastar spjut på avstånd',
    plockare: 'Samlar och bygger',
    stavbroder: 'Slåss i närstrid',
    slungare: 'Slungar sten på avstånd',
  } satisfies Record<UnitType, string>,
  resources: {
    food: 'Mat',
    wood: 'Trä',
  } satisfies Record<ResourceType, string>,
  hud: {
    train: (name: string) => `Träna ${name}`,
    build: (name: string) => `Bygg ${name}`,
    underConstruction: (percent: number) => `Byggs ${percent} %`,
    building: (name: string) => `Bygger ${name}`,
    /** The repair button in a worker's menu, and what a repairing worker is doing. */
    repair: 'Laga',
    repairing: (name: string) => `Lagar ${name}`,
    repairWaiting: (name: string) => `Lagar ${name} – väntar på trä`,
    /** On the repair button: what mending the nearest damaged building will cost. */
    repairCost: (wood: number, resource: string) => `ca ${wood} ${resource.toLowerCase()}`,
    /** On the repair button: the building it would mend, and how much life that has left. */
    repairTarget: (name: string, percent: number) => `${name}, ${percent} % liv`,
    /** On the repair button when nothing of the player's is damaged. */
    nothingToRepair: 'Inget är skadat',
    /** Shown when a repair stops for lack of wood. */
    repairPaused: 'Slut på trä – lagningen väntar',
    costPart: (amount: number, resource: string) => `${amount} ${resource.toLowerCase()}`,
    /** The price of something that is bought a piece at a time, such as a wall. */
    costEach: (cost: string) => `${cost} per del`,
    /** By a wall that is being drawn out: how many pieces it is, and what they cost together. */
    wallLine: (pieces: number, cost: string) =>
      pieces === 1 ? `1 del · ${cost}` : `${pieces} delar · ${cost}`,
    population: 'Befolkning',
    populationCount: (current: number, room: number) => `${current}/${room}`,
    /** Shown when a unit cannot be trained for lack of room. */
    housingFull: (housing: string, article: string) => `Ingen plats – bygg ${article} ${housing}`,
    populationCap: (cap: number) => `Befolkningstaket ${cap} är nått`,
    /** Shown by the outline of a building where it cannot be placed: why not. */
    placement: {
      blocked: 'Platsen är upptagen',
      unexplored: 'Outforskad mark',
      needsShore: 'Måste stå intill vatten',
      noWorkPlace: 'Ingen fiskeplats här',
      /** On a touch screen, before a wall has been given a place to start. */
      lineStart: 'Tryck där muren ska börja',
      /** Shown where a fishing hut may stand: how many of its workers get a place on the shore. */
      workPlaces: (count: number) => (count === 1 ? '1 fiskeplats' : `${count} fiskeplatser`),
    },
    gathering: (resource: string, carried: number, capacity: number) =>
      `Samlar ${resource.toLowerCase()} ${carried}/${capacity}`,
    carrying: (resource: string, carried: number) => `Bär ${carried} ${resource.toLowerCase()}`,
    hp: (current: number, max: number) => `Liv ${current}/${max}`,
    attacking: 'Anfaller',
    /** A unit that lies in ambush: the other side does not see it from afar. */
    ambush: 'I bakhåll',
    /** An upgrade with its level in Roman numerals, such as "Vapen II". */
    upgradeLevel: (name: string, level: number) =>
      `${name} ${['I', 'II', 'III'][level - 1] ?? level}`,
    /** On an upgrade's button while that upgrade is being worked out, and when it has no more levels. */
    upgradeInProgress: 'Pågår',
    upgradeDone: 'Fullt utvecklad',
    /** Shown when an upgrade has been worked out. */
    upgradeReady: (name: string) => `${name} är klar`,
    /** What a unit can do, with its side's upgrades: under its life in the selection panel. */
    statDamage: (damage: number) => `Skada ${damage}`,
    /** For a unit that fights from a distance: its throw, how far it reaches in tiles, and its strike at close quarters. */
    statThrow: (damage: number) => `Kast ${damage}`,
    statRange: (range: number) => `Räckvidd ${range}`,
    statStrike: (damage: number) => `Slag ${damage}`,
    statArmor: (armor: number) => `Rustning ${armor}`,
    statGather: (perSecond: string) => `Samlar ${perSecond}/s`,
    /** After a value that an upgrade has raised: by how much. */
    statBonus: (bonus: string) => ` (+${bonus})`,
    /** What a building that shoots can do: the life a shot takes and how far it reaches, in tiles. */
    shoots: (damage: number, range: number) => `Skada ${damage} · Räckvidd ${range}`,
    /** What a building that heals can do: the life a unit near it gets back each second, and how far it reaches. */
    heals: (life: number, range: number) => `Läker ${life} liv/s · Räckvidd ${range}`,
    /** A button that trades for a resource, and what one trade gives. */
    tradeFor: (resource: string) => `Byt till ${resource.toLowerCase()}`,
    tradeGives: (amount: number, resource: string) => `Ger ${amount} ${resource.toLowerCase()}`,
    surrendered: 'Har kapitulerat',
    caveCount: (inside: number, capacity: number) => `${inside}/${capacity}`,
    baseUnderAttack: 'Din bas anfalls!',
    /** Shown while a match between two players stands still because their games have come apart and are being set right. */
    outOfStep: 'Spelen har glidit isär – synkar om',
    victory: 'Seger',
    defeat: 'Nederlag',
    playAgain: 'Spela igen',
    /** On the end-of-game screen: a new match on the very map that was just played. */
    sameMap: 'Samma karta',
    /** On the end-of-game screen: the map that was played, and the number that gives it again. */
    mapPlayed: (name: string, seed: number) => `${name} · karta ${seed}`,
    enemy: 'Fiende',
    unitsSelected: (count: number) => `${count} enheter markerade`,
    countOfType: (name: string, count: number) => `${name} ×${count}`,
    deselect: 'Avmarkera',
    cancelPlacement: 'Avbryt',
    toBase: 'Bas',
  },
  loading: (percent: number) => `Laddar ${percent} %`,
  debug: {
    fps: (fps: number, units: number) => `${fps} bilder/s · ${units} enheter`,
    /** How long a simulation step takes, in milliseconds: on average and the longest of late. */
    step: (averageMs: number, largestMs: number) =>
      `steg ${averageMs.toFixed(1).replace('.', ',')} ms (längst ${largestMs.toFixed(1).replace('.', ',')})`,
  },
  start: {
    title: 'AnimalPlanet',
    button: 'Starta',
    /** Above the choice of how hard the computer opponent plays. */
    levelTitle: 'Svårighetsgrad',
    levels: { easy: 'Nybörjare', medium: 'Medel', hard: 'Proffs' },
    /**
     * Above the button that chooses the map, with what the chosen map is
     * like. A press on the button goes on to the next map.
     */
    mapTitle: (description: string) => `Bana: ${description}`,
    mapButton: (name: string) => `${name} ›`,
    /**
     * Above the buttons that choose the player's own clan and the one the
     * opponent plays: whose it is, and what kind of animal the clan is.
     */
    ownClanTitle: (animal: string) => `Din klan: ${animal.toLowerCase()}`,
    enemyClanTitle: (animal: string) => `Motståndare: ${animal.toLowerCase()}`,
    /** A button that shows the chosen clan. A press on it goes on to the next clan. */
    clanButton: (clan: string) => `${clan} ›`,
    /**
     * What to do, with the names of the player's own barracks and soldier
     * and of the enemy's main building.
     */
    goal: (barracks: string, soldier: string, enemyMain: string) =>
      `Samla mat och trä, bygg en ${barracks} och träna ${soldier}. Förstör fiendens ${enemyMain} för att vinna.`,
    /** The whole text of the start screen: what to do, and how to steer. */
    help: (goal: string) =>
      [
        goal,
        'Mus: vänsterklick markerar, högerklick ger order. Piltangenter eller WASD flyttar kameran, H hoppar till basen.',
        'Pekskärm: tryck för att markera och ge order, dra för att flytta kameran, håll kvar och dra för att markera flera.',
      ].join('\n\n'),
  },
} as const;
