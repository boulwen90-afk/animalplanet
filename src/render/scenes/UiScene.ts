import { Scene, type GameObjects, type Input } from 'phaser';
import { DEFAULT_DIFFICULTY, DIFFICULTIES, type Difficulty } from '../../data/ai';
import { DEFAULT_MAP, MAP_NAMES, type MapName } from '../../data/maps';
import { PRODUCTION_CONFIG } from '../../data/production';
import { DEFAULT_RACE, RACE_NAMES, RACES, type RaceName } from '../../data/races';
import { BUILDING_DEFS } from '../../data/buildings';
import { POPULATION_CONFIG } from '../../data/population';
import { STRINGS } from '../../data/strings';
import { UI_CONFIG } from '../../data/ui';
import type { StepTime } from '../../sim/clock';
import type { CommandResult } from '../../sim/commands';
import { goalText } from '../matchSetup';
import {
  commandPanelHit,
  commandPanelLayout,
  type CommandPanelInfo,
  type CommandPanelLayout,
} from '../ui/commandPanel';
import {
  alertTop,
  fitScale,
  hudButtonRects,
  outcomeLayout,
  rectContains,
  resourceBarRect,
  selectionPanelRect,
  loadingLayout,
  START_SCREEN,
  startScreenLayout,
  type ScreenRect,
} from '../ui/layout';
import type { SelectionInfo } from '../ui/selectionInfo';

/** The numbers shown in the resource bar. */
export interface ResourceBarInfo {
  food: number;
  wood: number;
  /** The population taken up, units in production queues included. */
  population: number;
  /** How many units the side has room for. */
  populationRoom: number;
}

export type HudButtonId = 'base' | 'deselect';

/** A button under the resource bar. */
export interface HudButton {
  id: HudButtonId;
  label: string;
}

/** Where the interface gets what it shows, and where its buttons send their orders. */
export interface HudSource {
  /** Text for the selection panel, or undefined when nothing is selected. */
  getSelectionInfo(): SelectionInfo | undefined;
  /** The third line of the selection panel: what the selected unit can do. Undefined when there is none to show. */
  getSelectionStats(): string | undefined;
  /** The player's stock and population, or undefined before the game has started. */
  getResourceBarInfo(): ResourceBarInfo | undefined;
  /** The command panel for the selected building, or undefined when it should not show. */
  getCommandPanelInfo(): CommandPanelInfo | undefined;
  /** Presses the command panel button at an index: trains a unit or starts placing a building. */
  activateButton(index: number): CommandResult;
  /** Cancels the unit at a position in the selected building's queue. */
  cancelQueuedUnit(index: number): CommandResult;
  /** Shows another tab of the build menu: the one with this number among those the panel has. */
  selectCommandTab(index: number): void;
  /** A warning to show at the top of the screen, or undefined. */
  getAlert(): string | undefined;
  /** How the game ended for the player, or undefined while it is still going. */
  getOutcome(): 'victory' | 'defeat' | undefined;
  /** Starts a new game: on a new map, or on the very map that was just played. */
  restart(sameMap?: boolean): void;
  /** The kind of map the match is on: what the start screen shows as chosen at first. */
  getMap(): MapName;
  /** The race the player plays. */
  getRace(): RaceName;
  /** The race the opponent plays. */
  getEnemyRace(): RaceName;
  /** The number of the map: with the kind of map, it gives the same map again. */
  getSeed(): number;
  /** False while the match waits behind the start screen. */
  isStarted(): boolean;
  /** How hard the computer plays: what the start screen shows as chosen at first. */
  getDifficulty(): Difficulty;
  /**
   * Leaves the start screen and begins the match against a computer that
   * plays this hard, on this kind of map.
   */
  start(difficulty: Difficulty, map: MapName, race: RaceName, enemy: RaceName): void;
  /** The buttons to show under the resource bar; the first is drawn rightmost. */
  getHudButtons(): HudButton[];
  /** Presses one of those buttons. */
  pressHudButton(id: HudButtonId): void;
  /** How much of the game's files have been loaded, from 0 to 1; undefined once all are in. */
  getLoadProgress(): number | undefined;
  /** How many units there are on the map. */
  getUnitCount(): number;
  /** How long the simulation steps since the last call took. */
  takeStepTime(): StepTime;
}

export interface UiSceneOptions {
  /** Show how many frames a second the game draws (on with ?debug=1). */
  debug: boolean;
}

/** What the loading bar shows. */
export interface LoadingDisplay {
  visible: boolean;
  percent: number;
  text: string;
}

/** What the frame counter shows. */
export interface DebugDisplay {
  visible: boolean;
  text: string;
  fps: number;
}

/** One of the start screen's two buttons that choose a clan, for tests. */
export interface ClanChoiceDisplay {
  id: RaceName;
  title: string;
  label: string;
  x: number;
  y: number;
  width: number;
}

/** What the start screen shows, with the screen position of the button's centre. */
export interface StartScreenDisplay {
  visible: boolean;
  title: string;
  help: string;
  button: { label: string; x: number; y: number };
  /** The heading above the choice of level. */
  levelTitle: string;
  /** The levels to choose from, in order, with the centre of each one's button. */
  levels: { id: Difficulty; label: string; chosen: boolean; x: number; y: number }[];
  /**
   * The chosen map: the heading above its button, which says what the map
   * is like, the button's text, and the centre and size of the button.
   */
  map: { id: MapName; title: string; label: string; x: number; y: number; width: number };
  /**
   * The two buttons that choose the clans: the player's own and the
   * opponent's, each with the chosen race, the heading above it, its text
   * and its centre and width.
   */
  clans: { own: ClanChoiceDisplay; enemy: ClanChoiceDisplay };
}

/** A button under the resource bar as it is drawn: its centre and its size. */
export interface HudButtonDisplay {
  id: HudButtonId;
  label: string;
  x: number;
  y: number;
  width: number;
  height: number;
}

/** What the end-of-game screen shows, with the screen position of the button's centre. */
export interface OutcomeDisplay {
  visible: boolean;
  title: string;
  /** The line under the title: the map that was played, and its number. */
  detail: string;
  button: { label: string; x: number; y: number };
  /** The button that starts a new match on the same map. */
  sameMap: { label: string; x: number; y: number };
}

/** What the selection panel currently shows. */
export interface HudDisplay {
  visible: boolean;
  title: string;
  detail: string;
}

/** The texts the resource bar currently shows. */
export interface ResourceBarDisplay {
  food: string;
  wood: string;
  population: string;
}

type BarKey = keyof ResourceBarDisplay;
const BAR_KEYS: readonly BarKey[] = ['food', 'wood', 'population'];

/** What the command panel currently shows, with the screen position of each part's centre. */
export interface CommandPanelDisplay {
  visible: boolean;
  buttons: {
    label: string;
    cost: string;
    info: string;
    x: number;
    y: number;
    /** How wide the button is, and how wide the widest of its three lines is drawn. */
    width: number;
    textWidth: number;
    disabled?: true;
  }[];
  /** The tabs of a build menu, with the one whose buttons show marked; empty for panels without tabs. */
  tabs: { label: string; active: boolean; x: number; y: number }[];
  queue: { label: string; x: number; y: number }[];
  progress: number;
}

/** How far below the warning text the notice is written, in pixels. */
const NOTICE_BELOW_ALERT = 30;

/**
 * The building a side of a race builds to get room for more units: its
 * name, and the article the name takes.
 */
function housingOf(race: RaceName): { name: string; article: string } {
  const type = RACES[race].buildings.find(
    (name) => BUILDING_DEFS[name].housing > 0 && BUILDING_DEFS[name].buildTime > 0,
  );
  return {
    name: type ? STRINGS.buildings[type] : '',
    article: type && STRINGS.commonGender.includes(type) ? 'en' : 'ett',
  };
}

const PANEL_COLOR = 0x10141a;
const PANEL_EDGE = 0x4a5568;
const BUTTON_COLOR = 0x2d3748;
/** How solid a command panel button that can do nothing right now is drawn. */
const DISABLED_ALPHA = 0.45;
/** How far from a command panel button's left edge its texts start, in pixels. */
const BUTTON_TEXT_INSET = 8;

/** The three lines of a command panel button: what it does, its price and a few words about it. */
interface ButtonTexts {
  label: GameObjects.Text;
  cost: GameObjects.Text;
  info: GameObjects.Text;
}

function hideButtonTexts(texts: ButtonTexts): void {
  texts.label.setVisible(false);
  texts.cost.setVisible(false);
  texts.info.setVisible(false);
}
const SLOT_COLOR = 0x1a202c;
/** The tab of the build menu whose buttons are showing. */
const TAB_ACTIVE_COLOR = 0x3b7de0;
const SLOT_FILLED_COLOR = 0x3b7de0;
const PROGRESS_COLOR = 0x35e06a;
const TEXT_COLOR = '#ffffff';
const FLASH_COLOR = '#ff5a5a';
/** The line that says what a unit can do: a little greener than the line above it. */
const STATS_COLOR = '#9ae6b4';
const ALERT_COLOR = '#ffd166';
const BAR_TEXT_SPACING = 130;

/**
 * The interface, drawn on top of the game scene with its own camera so it
 * stays in place when the map scrolls: the resource bar along the top, the
 * selection panel in the bottom-left corner and the command panel beside it.
 */
export class UiScene extends Scene {
  private panel!: GameObjects.Graphics;
  private title!: GameObjects.Text;
  private detail!: GameObjects.Text;
  /** The third line of the selection panel, and what it shows. */
  private stats!: GameObjects.Text;
  private statsShown = '';
  private shown: HudDisplay = { visible: false, title: '', detail: '' };

  private bar!: GameObjects.Graphics;
  private barTexts!: Record<BarKey, GameObjects.Text>;
  private barShown: ResourceBarDisplay = { food: '', wood: '', population: '' };
  /** Frame time until which each resource bar text is shown in the warning colour. */
  private readonly flashUntil: Record<BarKey, number> = { food: 0, wood: 0, population: 0 };
  /**
   * Flashes asked for since the last frame, and how long each is to last in
   * milliseconds. Their time starts with the frame that first shows them: a
   * press is handled between two frames, and counted from the frame before
   * it, a short flash would be over before a slow frame had drawn it once.
   */
  private readonly flashPending: Partial<Record<BarKey, number>> = {};
  /** Whether each resource bar text is currently drawn in the warning colour. */
  private readonly barFlashing: Record<BarKey, boolean> = {
    food: false,
    wood: false,
    population: false,
  };
  /** Frame time of the latest update, in milliseconds. */
  private now = 0;

  private command!: GameObjects.Graphics;
  private readonly buttonTexts: ButtonTexts[] = [];
  private slotTexts: GameObjects.Text[] = [];
  private readonly tabTexts: GameObjects.Text[] = [];
  private commandInfo: CommandPanelInfo | undefined;
  private commandLayout: CommandPanelLayout | undefined;

  private alert!: GameObjects.Text;
  /** A short message that explains a refused order, and when it goes away. */
  private notice!: GameObjects.Text;
  private noticeUntil = 0;
  /** True for a message asked for since the last frame: its time starts with the frame that first shows it, as for the flashes. */
  private noticePending = false;
  private alertShown = '';

  private outcome!: GameObjects.Graphics;
  private outcomeTitle!: GameObjects.Text;
  private outcomeDetail!: GameObjects.Text;
  private outcomeButton!: GameObjects.Text;
  private outcomeSameMap!: GameObjects.Text;
  private outcomeShown: 'victory' | 'defeat' | undefined;

  private hudButtons!: GameObjects.Graphics;
  private readonly hudButtonTexts: GameObjects.Text[] = [];
  private hudButtonsShown: HudButton[] = [];

  private startScreen!: GameObjects.Graphics;
  private startTitle!: GameObjects.Text;
  private startHelp!: GameObjects.Text;
  private startButton!: GameObjects.Text;
  private startLevelTitle!: GameObjects.Text;
  private startLevelTexts: GameObjects.Text[] = [];
  private startShown = false;
  private startButtonRect: ScreenRect = { x: 0, y: 0, width: 0, height: 0 };
  private startLevelRects: ScreenRect[] = [];
  /** The level chosen on the start screen. */
  private startLevel: Difficulty = DEFAULT_DIFFICULTY;
  private startMapTitle!: GameObjects.Text;
  private startMapText!: GameObjects.Text;
  private startMapRect: ScreenRect = { x: 0, y: 0, width: 0, height: 0 };
  /** The clans chosen on the start screen: the player's own and the opponent's. */
  private startRace: RaceName = DEFAULT_RACE;
  private startEnemy: RaceName = DEFAULT_RACE;
  private startClanTexts: GameObjects.Text[] = [];
  private startClanTitles: GameObjects.Text[] = [];
  private startClanRects: ScreenRect[] = [];
  /** The map chosen on the start screen. */
  private startMap: MapName = DEFAULT_MAP;

  private loading!: GameObjects.Graphics;
  private loadingText!: GameObjects.Text;
  /** Whole percent loaded while the loading bar shows; undefined when it does not. */
  private loadingShown: number | undefined;

  private debugText: GameObjects.Text | undefined;
  /** Frames drawn since the counter was last written, and when that was. */
  private debugFrames = 0;
  private debugSince: number | undefined;
  private debugFps = 0;

  constructor(
    private readonly source: HudSource,
    private readonly options: UiSceneOptions = { debug: false },
  ) {
    super({ key: 'Ui', active: true });
  }

  create(): void {
    this.bar = this.add.graphics();
    const barStyle = { fontFamily: 'sans-serif', fontSize: '16px', color: TEXT_COLOR };
    this.barTexts = {
      food: this.add.text(0, 0, '', barStyle),
      wood: this.add.text(0, 0, '', barStyle),
      population: this.add.text(0, 0, '', barStyle),
    };

    this.panel = this.add.graphics();
    this.title = this.add.text(0, 0, '', {
      fontFamily: 'sans-serif',
      fontSize: '18px',
      fontStyle: 'bold',
      color: TEXT_COLOR,
    });
    this.detail = this.add.text(0, 0, '', {
      fontFamily: 'sans-serif',
      fontSize: '14px',
      color: '#cbd5e0',
    });
    this.stats = this.add.text(0, 0, '', {
      fontFamily: 'sans-serif',
      fontSize: '13px',
      color: STATS_COLOR,
    });

    this.command = this.add.graphics();
    this.slotTexts = Array.from({ length: PRODUCTION_CONFIG.maxQueue }, () =>
      this.add
        .text(0, 0, '', {
          fontFamily: 'sans-serif',
          fontSize: '20px',
          fontStyle: 'bold',
          color: TEXT_COLOR,
        })
        .setOrigin(0.5),
    );

    this.notice = this.add
      .text(0, 0, '', {
        fontFamily: 'sans-serif',
        fontSize: '18px',
        fontStyle: 'bold',
        color: FLASH_COLOR,
        stroke: '#10141a',
        strokeThickness: 4,
      })
      .setOrigin(0.5, 0)
      .setVisible(false);

    this.alert = this.add
      .text(0, 0, '', {
        fontFamily: 'sans-serif',
        fontSize: '20px',
        fontStyle: 'bold',
        color: ALERT_COLOR,
        stroke: '#10141a',
        strokeThickness: 4,
      })
      .setOrigin(0.5, 0)
      .setVisible(false);

    this.hudButtons = this.add.graphics();

    // The loading bar covers everything, the start screen too, until the game's files are in.
    this.loading = this.add.graphics().setDepth(110).setVisible(false);
    this.loadingText = this.add
      .text(0, 0, '', { fontFamily: 'sans-serif', fontSize: '18px', color: TEXT_COLOR })
      .setOrigin(0.5)
      .setDepth(111)
      .setVisible(false);

    if (this.options.debug) {
      this.debugText = this.add
        .text(8, 0, '', {
          fontFamily: 'monospace',
          fontSize: '14px',
          color: '#ffe066',
          backgroundColor: '#10141acc',
          padding: { x: 6, y: 3 },
        })
        .setDepth(90);
    }

    // The start screen lies on top of everything else, like the end-of-game screen.
    this.startShown = !this.source.isStarted();
    this.startScreen = this.add.graphics().setDepth(100).setVisible(this.startShown);
    this.startTitle = this.add
      .text(0, 0, STRINGS.start.title, {
        fontFamily: 'sans-serif',
        fontSize: '48px',
        fontStyle: 'bold',
        color: TEXT_COLOR,
      })
      .setOrigin(0.5)
      .setDepth(101)
      .setVisible(this.startShown);
    this.startHelp = this.add
      .text(0, 0, STRINGS.start.help(goalText(this.startRace, this.startEnemy)), {
        fontFamily: 'sans-serif',
        fontSize: '16px',
        color: '#e2e8f0',
        align: 'center',
        lineSpacing: 4,
      })
      .setOrigin(0.5, 0)
      .setDepth(101)
      .setVisible(this.startShown);
    this.startButton = this.add
      .text(0, 0, STRINGS.start.button, {
        fontFamily: 'sans-serif',
        fontSize: '22px',
        fontStyle: 'bold',
        color: TEXT_COLOR,
      })
      .setOrigin(0.5)
      .setDepth(101)
      .setVisible(this.startShown);
    this.startLevel = this.source.getDifficulty();
    this.startLevelTitle = this.add
      .text(0, 0, STRINGS.start.levelTitle, {
        fontFamily: 'sans-serif',
        fontSize: '14px',
        color: '#a0aec0',
      })
      .setOrigin(0.5)
      .setDepth(101)
      .setVisible(this.startShown);
    this.startLevelTexts = DIFFICULTIES.map((level) =>
      this.add
        .text(0, 0, STRINGS.start.levels[level], {
          fontFamily: 'sans-serif',
          fontSize: '16px',
          fontStyle: 'bold',
          color: TEXT_COLOR,
        })
        .setOrigin(0.5)
        .setDepth(101)
        .setVisible(this.startShown),
    );
    this.startRace = this.source.getRace();
    this.startEnemy = this.source.getEnemyRace();
    this.startClanTexts = [0, 1].map(() =>
      this.add
        .text(0, 0, '', {
          fontFamily: 'sans-serif',
          fontSize: '16px',
          fontStyle: 'bold',
          color: TEXT_COLOR,
        })
        .setOrigin(0.5)
        .setDepth(101)
        .setVisible(this.startShown),
    );
    this.startClanTitles = [0, 1].map(() =>
      this.add
        .text(0, 0, '', {
          fontFamily: 'sans-serif',
          fontSize: '14px',
          color: '#a0aec0',
        })
        .setOrigin(0.5)
        .setDepth(101)
        .setVisible(this.startShown),
    );
    this.startMap = this.source.getMap();
    this.startMapTitle = this.add
      .text(0, 0, '', {
        fontFamily: 'sans-serif',
        fontSize: '14px',
        color: '#a0aec0',
      })
      .setOrigin(0.5)
      .setDepth(101)
      .setVisible(this.startShown);
    this.startMapText = this.add
      .text(0, 0, '', {
        fontFamily: 'sans-serif',
        fontSize: '16px',
        fontStyle: 'bold',
        color: TEXT_COLOR,
      })
      .setOrigin(0.5)
      .setDepth(101)
      .setVisible(this.startShown);

    // The end-of-game screen lies on top of everything else.
    this.outcome = this.add.graphics().setDepth(100).setVisible(false);
    this.outcomeTitle = this.add
      .text(0, 0, '', {
        fontFamily: 'sans-serif',
        fontSize: '56px',
        fontStyle: 'bold',
        color: TEXT_COLOR,
      })
      .setOrigin(0.5)
      .setDepth(101)
      .setVisible(false);
    this.outcomeDetail = this.add
      .text(0, 0, this.outcomeDetailText(), {
        fontFamily: 'sans-serif',
        fontSize: '16px',
        color: '#e2e8f0',
      })
      .setOrigin(0.5)
      .setDepth(101)
      .setVisible(false);
    this.outcomeButton = this.add
      .text(0, 0, STRINGS.hud.playAgain, {
        fontFamily: 'sans-serif',
        fontSize: '22px',
        fontStyle: 'bold',
        color: TEXT_COLOR,
      })
      .setOrigin(0.5)
      .setDepth(101)
      .setVisible(false);
    this.outcomeSameMap = this.add
      .text(0, 0, STRINGS.hud.sameMap, {
        fontFamily: 'sans-serif',
        fontSize: '18px',
        fontStyle: 'bold',
        color: TEXT_COLOR,
      })
      .setOrigin(0.5)
      .setDepth(101)
      .setVisible(false);

    this.layout();
    this.scale.on('resize', this.layout, this);
    this.apply({ visible: false, title: '', detail: '' });
    this.input.on('pointerdown', this.onPointerDown, this);
  }

  override update(time: number): void {
    this.now = time;
    for (const key of BAR_KEYS) {
      const lasts = this.flashPending[key];
      if (lasts === undefined) continue;
      this.flashUntil[key] = time + lasts;
      delete this.flashPending[key];
    }
    if (this.noticePending) {
      this.noticeUntil = time + UI_CONFIG.noticeMs;
      this.noticePending = false;
    }
    this.updateLoading();
    this.updateDebug(time);
    this.updateResourceBar();
    this.updateCommandPanel();
    this.updateHudButtons();
    this.updateAlert();
    this.updateOutcome();

    const stats = (this.source.getSelectionInfo() && this.source.getSelectionStats()) ?? '';
    if (stats !== this.statsShown) {
      this.statsShown = stats;
      this.stats.setText(stats).setVisible(stats !== '');
    }

    const info = this.source.getSelectionInfo();
    const next: HudDisplay = info
      ? { visible: true, title: info.title, detail: info.detail }
      : { visible: false, title: '', detail: '' };
    const shown = this.shown;
    if (
      next.visible !== shown.visible ||
      next.title !== shown.title ||
      next.detail !== shown.detail
    ) {
      this.apply(next);
    }
  }

  /** What the selection panel shows right now. */
  getDisplay(): HudDisplay {
    return { ...this.shown };
  }

  /** The texts the resource bar shows right now. */
  getResourceBarDisplay(): ResourceBarDisplay {
    return { ...this.barShown };
  }

  /** The resource bar texts that are flashing in the warning colour right now. */
  getFlashing(): BarKey[] {
    return BAR_KEYS.filter((key) => this.isFlashing(key));
  }

  /** True for a number that is red now, or will be from the next frame. */
  private isFlashing(key: BarKey): boolean {
    return this.flashPending[key] !== undefined || this.now < this.flashUntil[key];
  }

  /** What the command panel shows right now. */
  getCommandPanelDisplay(): CommandPanelDisplay {
    const info = this.commandInfo;
    const layout = this.commandLayout;
    if (!info || !layout) return { visible: false, buttons: [], tabs: [], queue: [], progress: 0 };
    const centre = (rect: { x: number; y: number; width: number; height: number }) => ({
      x: rect.x + rect.width / 2,
      y: rect.y + rect.height / 2,
    });
    return {
      visible: true,
      buttons: info.buttons.map((button, i) => ({
        label: button.label,
        cost: button.cost,
        info: button.info,
        ...centre(layout.buttons[i]!),
        width: layout.buttons[i]!.width,
        textWidth: this.buttonTextWidth(i),
        ...(button.disabled ? { disabled: true as const } : {}),
      })),
      tabs: (info.tabs ?? []).map((tab, i) => ({
        label: tab.label,
        active: tab.active,
        ...centre(layout.tabs[i]!),
      })),
      queue: (info.queue ?? []).map((entry, i) => ({
        label: entry.label,
        ...centre(layout.slots[i]!),
      })),
      progress: info.progress,
    };
  }

  /** How wide the widest of a command button's three lines is drawn, in pixels. */
  private buttonTextWidth(index: number): number {
    const texts = this.buttonTexts[index];
    if (!texts) return 0;
    return Math.max(texts.label.displayWidth, texts.cost.displayWidth, texts.info.displayWidth);
  }

  /** What the warning at the top of the screen says right now; empty when there is none. */
  getAlertDisplay(): string {
    return this.alertShown;
  }

  /** What the end-of-game screen shows right now. */
  getOutcomeDisplay(): OutcomeDisplay {
    const { button, sameMap } = outcomeLayout(this.scale.width, this.scale.height);
    return {
      visible: this.outcomeShown !== undefined,
      title: this.outcomeShown ? STRINGS.hud[this.outcomeShown] : '',
      detail: this.outcomeShown ? this.outcomeDetailText() : '',
      button: {
        label: STRINGS.hud.playAgain,
        x: button.x + button.width / 2,
        y: button.y + button.height / 2,
      },
      sameMap: {
        label: STRINGS.hud.sameMap,
        x: sameMap.x + sameMap.width / 2,
        y: sameMap.y + sameMap.height / 2,
      },
    };
  }

  /** The map that is played and its number, as the end-of-game screen says it. */
  private outcomeDetailText(): string {
    return STRINGS.hud.mapPlayed(STRINGS.maps[this.source.getMap()].name, this.source.getSeed());
  }

  /** What the loading bar shows right now. */
  getLoadingDisplay(): LoadingDisplay {
    const percent = this.loadingShown ?? 100;
    return {
      visible: this.loadingShown !== undefined,
      percent,
      text: this.loadingShown === undefined ? '' : STRINGS.loading(percent),
    };
  }

  /** What the frame counter shows right now. */
  getDebugDisplay(): DebugDisplay {
    return {
      visible: this.debugText !== undefined,
      text: this.debugText?.text ?? '',
      fps: this.debugFps,
    };
  }

  /** What the start screen shows right now. */
  getStartScreenDisplay(): StartScreenDisplay {
    const button = this.startButtonRect;
    const clan = (index: number, id: RaceName) => {
      const rect = this.startClanRects[index] ?? { x: 0, y: 0, width: 0, height: 0 };
      return {
        id,
        title: this.startClanTitles[index]?.text ?? '',
        label: this.startClanTexts[index]?.text ?? '',
        x: rect.x + rect.width / 2,
        y: rect.y + rect.height / 2,
        width: rect.width,
      };
    };
    return {
      visible: this.startShown && this.loadingShown === undefined,
      title: STRINGS.start.title,
      help: STRINGS.start.help(goalText(this.startRace, this.startEnemy)),
      button: {
        label: STRINGS.start.button,
        x: button.x + button.width / 2,
        y: button.y + button.height / 2,
      },
      levelTitle: STRINGS.start.levelTitle,
      levels: DIFFICULTIES.map((level, i) => {
        const rect = this.startLevelRects[i] ?? { x: 0, y: 0, width: 0, height: 0 };
        return {
          id: level,
          label: STRINGS.start.levels[level],
          chosen: level === this.startLevel,
          x: rect.x + rect.width / 2,
          y: rect.y + rect.height / 2,
        };
      }),
      map: {
        id: this.startMap,
        title: STRINGS.start.mapTitle(STRINGS.maps[this.startMap].description),
        label: STRINGS.start.mapButton(STRINGS.maps[this.startMap].name),
        x: this.startMapRect.x + this.startMapRect.width / 2,
        y: this.startMapRect.y + this.startMapRect.height / 2,
        width: this.startMapRect.width,
      },
      clans: { own: clan(0, this.startRace), enemy: clan(1, this.startEnemy) },
    };
  }

  /** The buttons under the resource bar as they are drawn right now. */
  getHudButtonsDisplay(): HudButtonDisplay[] {
    if (this.startShown) return [];
    const rects = hudButtonRects(this.scale.width, this.hudButtonsShown.length);
    return this.hudButtonsShown.map((button, i) => {
      const rect = rects[i] as ScreenRect;
      return {
        ...button,
        x: rect.x + rect.width / 2,
        y: rect.y + rect.height / 2,
        width: rect.width,
        height: rect.height,
      };
    });
  }

  private updateHudButtons(): void {
    const next = this.startShown ? [] : this.source.getHudButtons();
    const shown = this.hudButtonsShown;
    const same =
      next.length === shown.length &&
      next.every((button, i) => button.id === shown[i]?.id && button.label === shown[i]?.label);
    if (same) return;
    this.hudButtonsShown = next;
    this.drawHudButtons();
  }

  private drawHudButtons(): void {
    const buttons = this.hudButtonsShown;
    const rects = hudButtonRects(this.scale.width, buttons.length);
    const g = this.hudButtons;
    g.clear();
    buttons.forEach((button, i) => {
      const rect = rects[i] as ScreenRect;
      g.fillStyle(BUTTON_COLOR, 0.92);
      g.fillRoundedRect(rect.x, rect.y, rect.width, rect.height, 4);
      g.lineStyle(1, PANEL_EDGE, 1);
      g.strokeRoundedRect(rect.x, rect.y, rect.width, rect.height, 4);
      let text = this.hudButtonTexts[i];
      if (!text) {
        text = this.add
          .text(0, 0, '', {
            fontFamily: 'sans-serif',
            fontSize: '15px',
            fontStyle: 'bold',
            color: TEXT_COLOR,
          })
          .setOrigin(0.5);
        this.hudButtonTexts[i] = text;
      }
      text
        .setVisible(true)
        .setText(button.label)
        .setPosition(rect.x + rect.width / 2, rect.y + rect.height / 2);
    });
    this.hudButtonTexts.slice(buttons.length).forEach((text) => text.setVisible(false));
  }

  /** Shows the loading bar while the game's files come in, with how far it has got in percent. */
  private updateLoading(): void {
    const progress = this.source.getLoadProgress();
    const next = progress === undefined ? undefined : Math.floor(progress * 100);
    if (next === this.loadingShown) return;
    this.loadingShown = next;
    const visible = next !== undefined;
    this.loading.setVisible(visible);
    this.loadingText.setVisible(visible);
    if (visible) this.drawLoading();
  }

  private drawLoading(): void {
    const percent = this.loadingShown;
    if (percent === undefined) return;
    const { width, height } = this.scale;
    const { bar, text } = loadingLayout(width, height);
    const g = this.loading;
    g.clear();
    g.fillStyle(PANEL_COLOR, 1);
    g.fillRect(0, 0, width, height);
    g.fillStyle(BUTTON_COLOR, 1);
    g.fillRoundedRect(bar.x, bar.y, bar.width, bar.height, 4);
    g.fillStyle(PROGRESS_COLOR, 1);
    g.fillRoundedRect(bar.x, bar.y, Math.max(8, (bar.width * percent) / 100), bar.height, 4);
    g.lineStyle(2, PANEL_EDGE, 1);
    g.strokeRoundedRect(bar.x, bar.y, bar.width, bar.height, 4);
    this.loadingText.setText(STRINGS.loading(percent)).setPosition(text.x, text.y);
  }

  /** Counts the frames drawn and writes the rate twice a second. */
  private updateDebug(time: number): void {
    if (!this.debugText) return;
    // The count starts with the first frame of the finished game: while the
    // game's files load nothing is drawn, and that is not the game's frame rate.
    if (this.loadingShown !== undefined || this.debugSince === undefined) {
      this.debugFrames = 0;
      this.debugSince = this.loadingShown === undefined ? time : undefined;
      return;
    }
    this.debugFrames++;
    const elapsed = time - this.debugSince;
    if (elapsed < UI_CONFIG.debugIntervalMs) return;
    this.debugFps = Math.round((this.debugFrames * 1000) / elapsed);
    this.debugFrames = 0;
    this.debugSince = time;
    const step = this.source.takeStepTime();
    this.debugText.setText(
      [
        STRINGS.debug.fps(this.debugFps, this.source.getUnitCount()),
        STRINGS.debug.step(step.averageMs, step.largestMs),
      ].join(' · '),
    );
  }

  private hideStartScreen(): void {
    this.startShown = false;
    this.startScreen.setVisible(false);
    this.startTitle.setVisible(false);
    this.startHelp.setVisible(false);
    this.startButton.setVisible(false);
    this.startLevelTitle.setVisible(false);
    for (const text of this.startLevelTexts) text.setVisible(false);
    this.startMapTitle.setVisible(false);
    this.startMapText.setVisible(false);
    for (const text of [...this.startClanTexts, ...this.startClanTitles]) text.setVisible(false);
  }

  private updateAlert(): void {
    const next = this.source.getAlert() ?? '';
    if (next === this.alertShown) return;
    this.alertShown = next;
    this.alert.setText(next).setVisible(next !== '');
  }

  private updateOutcome(): void {
    const next = this.source.getOutcome();
    if (next === this.outcomeShown) return;
    this.outcomeShown = next;
    const visible = next !== undefined;
    this.outcome.setVisible(visible);
    this.outcomeTitle.setVisible(visible).setText(next ? STRINGS.hud[next] : '');
    this.outcomeDetail.setVisible(visible);
    this.outcomeButton.setVisible(visible);
    this.outcomeSameMap.setVisible(visible);
    this.layout();
  }

  private onPointerDown(pointer: Input.Pointer): void {
    const pressed = pointer.wasTouch || pointer.leftButtonDown();

    // Nothing responds while the game is loading.
    if (this.loadingShown !== undefined) return;

    // On the start screen only the map, the levels and the "start" button respond.
    if (this.startShown) {
      const level = this.startLevelRects.findIndex((rect) =>
        rectContains(rect, pointer.x, pointer.y),
      );
      const clan = this.startClanRects.findIndex((rect) =>
        rectContains(rect, pointer.x, pointer.y),
      );
      if (pressed && DIFFICULTIES[level] !== undefined) {
        this.claimPress();
        this.startLevel = DIFFICULTIES[level];
        this.layoutStartScreen();
      } else if (pressed && rectContains(this.startMapRect, pointer.x, pointer.y)) {
        // A press on the map goes on to the next one, and round to the first.
        this.claimPress();
        const next = (MAP_NAMES.indexOf(this.startMap) + 1) % MAP_NAMES.length;
        this.startMap = MAP_NAMES[next] ?? DEFAULT_MAP;
        this.layoutStartScreen();
      } else if (pressed && clan !== -1) {
        // A press on a clan goes on to the next one, and round to the first.
        this.claimPress();
        const next = (race: RaceName) =>
          RACE_NAMES[(RACE_NAMES.indexOf(race) + 1) % RACE_NAMES.length] ?? DEFAULT_RACE;
        if (clan === 0) this.startRace = next(this.startRace);
        else this.startEnemy = next(this.startEnemy);
        this.layoutStartScreen();
      } else if (pressed && rectContains(this.startButtonRect, pointer.x, pointer.y)) {
        this.claimPress();
        this.hideStartScreen();
        this.source.start(this.startLevel, this.startMap, this.startRace, this.startEnemy);
      }
      return;
    }

    // Once the game is over only "play again" and "the same map" respond.
    if (this.outcomeShown !== undefined) {
      const { button, sameMap } = outcomeLayout(this.scale.width, this.scale.height);
      if (pressed && rectContains(button, pointer.x, pointer.y)) this.source.restart();
      else if (pressed && rectContains(sameMap, pointer.x, pointer.y)) this.source.restart(true);
      return;
    }

    if (pressed) {
      const rects = hudButtonRects(this.scale.width, this.hudButtonsShown.length);
      const index = rects.findIndex((rect) => rectContains(rect, pointer.x, pointer.y));
      const button = this.hudButtonsShown[index];
      if (button) {
        this.claimPress();
        this.source.pressHudButton(button.id);
        return;
      }
    }

    const info = this.commandInfo;
    const layout = this.commandLayout;
    if (!info || !layout) return;
    if (!pressed) return;
    const hit = commandPanelHit(layout, pointer.x, pointer.y);
    if (!hit) return;
    this.claimPress();

    if (hit.kind === 'tab') {
      this.source.selectCommandTab(hit.index);
    } else if (hit.kind === 'button') {
      if (hit.index < info.buttons.length) {
        this.showRefusal(this.source.activateButton(hit.index));
      }
    } else if (hit.index < (info.queue?.length ?? 0)) {
      this.source.cancelQueuedUnit(hit.index);
    }
  }

  /**
   * Keeps a press the interface acts on away from the map. Acting on it can
   * take the pressed button off the screen, and the game scene, which sees
   * the press afterwards, would then take it for a press on the ground.
   */
  private claimPress(): void {
    this.input.stopPropagation();
  }

  /** Flashes the resource bar texts that explain why an order was refused. */
  showRefusal(result: CommandResult): void {
    if (result.ok) return;
    if (result.reason === 'insufficientResources') {
      for (const resource of result.missing) {
        this.flashPending[resource] = UI_CONFIG.refusalFlashMs;
      }
    } else if (result.reason === 'housingFull' || result.reason === 'populationCap') {
      // The number stays red as long as the message that explains it shows.
      this.flashPending.population = UI_CONFIG.noticeMs;
      this.showNotice(
        result.reason === 'housingFull'
          ? STRINGS.hud.housingFull(
              housingOf(this.source.getRace()).name,
              housingOf(this.source.getRace()).article,
            )
          : STRINGS.hud.populationCap(POPULATION_CONFIG.hardCap),
      );
    }
  }

  /** Shows a short message under the resource bar for a few seconds: news, not a refusal. */
  showMessage(text: string): void {
    this.showNotice(text);
  }

  /** What the third line of the selection panel says right now; empty when it shows nothing. */
  getStatsDisplay(): string {
    return this.statsShown;
  }

  /** Tells the player that a repair stands still for lack of wood: the wood number turns red under a message. */
  showRepairPaused(): void {
    this.flashPending.wood = UI_CONFIG.noticeMs;
    this.showNotice(STRINGS.hud.repairPaused);
  }

  /** Shows a short message under the resource bar for a few seconds. */
  private showNotice(text: string): void {
    this.noticePending = true;
    this.notice.setText(text).setVisible(true);
  }

  /** The message shown right now, or an empty string. */
  getNoticeDisplay(): string {
    return this.notice.visible ? this.notice.text : '';
  }

  private updateResourceBar(): void {
    if (this.notice.visible && !this.noticePending && this.now >= this.noticeUntil) {
      this.notice.setVisible(false);
    }

    // Changing a text's colour redraws it, so only do it when the flash starts or ends.
    for (const key of BAR_KEYS) {
      const flashing = this.isFlashing(key);
      if (flashing === this.barFlashing[key]) continue;
      this.barFlashing[key] = flashing;
      this.barTexts[key].setColor(flashing ? FLASH_COLOR : TEXT_COLOR);
    }

    const info = this.source.getResourceBarInfo();
    if (!info) return;
    const next: ResourceBarDisplay = {
      food: `${STRINGS.resources.food} ${info.food}`,
      wood: `${STRINGS.resources.wood} ${info.wood}`,
      population: `${STRINGS.hud.population} ${STRINGS.hud.populationCount(
        info.population,
        info.populationRoom,
      )}`,
    };
    for (const key of BAR_KEYS) {
      if (next[key] === this.barShown[key]) continue;
      this.barTexts[key].setText(next[key]);
      this.barShown[key] = next[key];
    }
  }

  private updateCommandPanel(): void {
    const info = this.source.getCommandPanelInfo();
    this.commandInfo = info;
    this.command.clear();
    if (!info) {
      this.commandLayout = undefined;
      for (const text of this.slotTexts) text.setVisible(false);
      for (const text of this.tabTexts) text.setVisible(false);
      for (const texts of this.buttonTexts) hideButtonTexts(texts);
      return;
    }

    const layout = commandPanelLayout(
      this.scale.width,
      this.scale.height,
      info.buttons.length,
      info.queue !== undefined,
      info.tabs?.length ?? 0,
    );
    this.commandLayout = layout;
    const g = this.command;
    const { panel } = layout;
    g.fillStyle(PANEL_COLOR, 0.85);
    g.fillRoundedRect(panel.x, panel.y, panel.width, panel.height, 6);
    g.lineStyle(1, PANEL_EDGE, 1);
    g.strokeRoundedRect(panel.x, panel.y, panel.width, panel.height, 6);

    // The tabs: the one whose buttons show is lit, the others are dark.
    (info.tabs ?? []).forEach((tab, i) => {
      const rect = layout.tabs[i]!;
      g.fillStyle(tab.active ? TAB_ACTIVE_COLOR : SLOT_COLOR, 1);
      g.fillRoundedRect(rect.x, rect.y, rect.width, rect.height, 4);
      g.lineStyle(1, PANEL_EDGE, 1);
      g.strokeRoundedRect(rect.x, rect.y, rect.width, rect.height, 4);
      this.tabTextAt(i)
        .setVisible(true)
        .setAlpha(tab.active ? 1 : 0.7)
        .setText(tab.label)
        .setPosition(rect.x + rect.width / 2, rect.y + rect.height / 2);
    });
    this.tabTexts.slice(info.tabs?.length ?? 0).forEach((text) => text.setVisible(false));

    info.buttons.forEach((button, i) => {
      const rect = layout.buttons[i]!;
      // A button that can do nothing right now is dimmed.
      const alpha = button.disabled ? DISABLED_ALPHA : 1;
      g.fillStyle(BUTTON_COLOR, alpha);
      g.fillRoundedRect(rect.x, rect.y, rect.width, rect.height, 4);
      g.lineStyle(1, PANEL_EDGE, alpha);
      g.strokeRoundedRect(rect.x, rect.y, rect.width, rect.height, 4);
      const texts = this.buttonTextsAt(i);
      texts.label
        .setVisible(true)
        .setAlpha(alpha)
        .setText(button.label)
        .setScale(1)
        .setPosition(rect.x + BUTTON_TEXT_INSET, rect.y + 6);
      texts.cost
        .setVisible(true)
        .setAlpha(alpha)
        .setText(button.cost)
        .setPosition(rect.x + BUTTON_TEXT_INSET, rect.y + 26);
      texts.info
        .setVisible(true)
        .setAlpha(alpha)
        .setText(button.info)
        .setScale(1)
        .setPosition(rect.x + BUTTON_TEXT_INSET, rect.y + 44);
      // A long line, such as all that Stentorn gives or the name Djungelgömma,
      // is drawn a little smaller so that it stays on its button.
      const room = rect.width - 2 * BUTTON_TEXT_INSET;
      texts.label.setScale(fitScale(texts.label.width, room));
      texts.info.setScale(fitScale(texts.info.width, room));
    });
    this.buttonTexts.slice(info.buttons.length).forEach(hideButtonTexts);

    this.slotTexts.slice(layout.slots.length).forEach((text) => text.setVisible(false));
    layout.slots.forEach((rect, i) => {
      const entry = info.queue?.[i];
      g.fillStyle(entry ? SLOT_FILLED_COLOR : SLOT_COLOR, 1);
      g.fillRect(rect.x, rect.y, rect.width, rect.height);
      g.lineStyle(1, PANEL_EDGE, 1);
      g.strokeRect(rect.x, rect.y, rect.width, rect.height);
      this.slotTexts[i]
        ?.setVisible(entry !== undefined)
        .setText(entry?.label ?? '')
        .setPosition(rect.x + rect.width / 2, rect.y + rect.height / 2);
    });

    const bar = layout.progressBar;
    if (bar.width === 0) return;
    g.fillStyle(SLOT_COLOR, 1);
    g.fillRect(bar.x, bar.y, bar.width, bar.height);
    if (info.progress > 0) {
      g.fillStyle(PROGRESS_COLOR, 1);
      g.fillRect(bar.x, bar.y, bar.width * info.progress, bar.height);
    }
  }

  /** The text of the tab at an index, created on first use. */
  private tabTextAt(index: number): GameObjects.Text {
    let text = this.tabTexts[index];
    if (!text) {
      text = this.add
        .text(0, 0, '', {
          fontFamily: 'sans-serif',
          fontSize: '15px',
          fontStyle: 'bold',
          color: TEXT_COLOR,
        })
        .setOrigin(0.5);
      this.tabTexts[index] = text;
    }
    return text;
  }

  /** The texts of the command panel button at an index, created on first use. */
  private buttonTextsAt(index: number): ButtonTexts {
    let texts = this.buttonTexts[index];
    if (!texts) {
      texts = {
        label: this.add.text(0, 0, '', {
          fontFamily: 'sans-serif',
          fontSize: '15px',
          fontStyle: 'bold',
          color: TEXT_COLOR,
        }),
        cost: this.add.text(0, 0, '', {
          fontFamily: 'sans-serif',
          fontSize: '13px',
          color: '#cbd5e0',
        }),
        info: this.add.text(0, 0, '', {
          fontFamily: 'sans-serif',
          fontSize: '12px',
          color: '#9fb0c3',
        }),
      };
      this.buttonTexts[index] = texts;
    }
    return texts;
  }

  private apply(next: HudDisplay): void {
    this.shown = next;
    this.panel.setVisible(next.visible);
    this.title.setVisible(next.visible).setText(next.title);
    this.detail.setVisible(next.visible).setText(next.detail);
  }

  private layout(): void {
    const bar = resourceBarRect(this.scale.width);
    this.bar.clear();
    this.bar.fillStyle(PANEL_COLOR, 0.85);
    this.bar.fillRect(bar.x, bar.y, bar.width, bar.height);
    this.bar.lineStyle(1, PANEL_EDGE, 1);
    this.bar.lineBetween(bar.x, bar.height, bar.width, bar.height);
    BAR_KEYS.forEach((key, i) => {
      this.barTexts[key].setPosition(12 + i * BAR_TEXT_SPACING, 7);
    });

    const rect = selectionPanelRect(this.scale.width, this.scale.height);
    this.panel.clear();
    this.panel.fillStyle(PANEL_COLOR, 0.85);
    this.panel.fillRoundedRect(rect.x, rect.y, rect.width, rect.height, 6);
    this.panel.lineStyle(1, PANEL_EDGE, 1);
    this.panel.strokeRoundedRect(rect.x, rect.y, rect.width, rect.height, 6);
    this.title.setPosition(rect.x + 12, rect.y + 10);
    this.detail.setPosition(rect.x + 12, rect.y + 36);
    this.stats.setPosition(rect.x + 12, rect.y + 58);

    this.alert.setPosition(this.scale.width / 2, alertTop(this.scale.width));
    // Under the warning, so that both can show at once.
    this.notice.setPosition(this.scale.width / 2, alertTop(this.scale.width) + NOTICE_BELOW_ALERT);
    this.drawHudButtons();
    this.layoutStartScreen();
    this.drawLoading();
    this.debugText?.setPosition(8, resourceBarRect(this.scale.width).height + 8);

    const end = outcomeLayout(this.scale.width, this.scale.height);
    this.outcome.clear();
    this.outcome.fillStyle(PANEL_COLOR, 0.7);
    this.outcome.fillRect(0, 0, this.scale.width, this.scale.height);
    this.outcome.fillStyle(BUTTON_COLOR, 1);
    this.outcome.fillRoundedRect(
      end.button.x,
      end.button.y,
      end.button.width,
      end.button.height,
      6,
    );
    this.outcome.lineStyle(2, PANEL_EDGE, 1);
    this.outcome.strokeRoundedRect(
      end.button.x,
      end.button.y,
      end.button.width,
      end.button.height,
      6,
    );
    // "The same map" is the lesser of the two buttons: drawn like a slot.
    this.outcome.fillStyle(SLOT_COLOR, 1);
    this.outcome.fillRoundedRect(
      end.sameMap.x,
      end.sameMap.y,
      end.sameMap.width,
      end.sameMap.height,
      6,
    );
    this.outcome.strokeRoundedRect(
      end.sameMap.x,
      end.sameMap.y,
      end.sameMap.width,
      end.sameMap.height,
      6,
    );
    this.outcomeDetail.setPosition(end.detail.x, end.detail.y);
    this.outcomeSameMap.setPosition(
      end.sameMap.x + end.sameMap.width / 2,
      end.sameMap.y + end.sameMap.height / 2,
    );
    this.outcomeTitle.setPosition(end.title.x, end.title.y);
    this.outcomeButton.setPosition(
      end.button.x + end.button.width / 2,
      end.button.y + end.button.height / 2,
    );
  }

  private layoutStartScreen(): void {
    const { width, height } = this.scale;
    // The text is wrapped first, because the button goes below however many
    // lines that gives. On a screen too low for it all, the text is drawn
    // smaller: in the largest of its sizes that fits.
    const wrapWidth = startScreenLayout(width, height, 0).body.width;
    this.startHelp
      .setText(STRINGS.start.help(goalText(this.startRace, this.startEnemy)))
      .setWordWrapWidth(wrapWidth);
    for (const size of START_SCREEN.textSizes) {
      this.startHelp.setFontSize(size);
      if (startScreenLayout(width, height, this.startHelp.height).overflow === 0) break;
    }
    const layout = startScreenLayout(width, height, this.startHelp.height);
    this.startButtonRect = layout.button;
    this.startLevelRects = layout.levels;
    this.startMapRect = layout.map;
    this.startClanRects = layout.clans;
    const clanLabels = [
      STRINGS.start.clanButton(STRINGS.races[this.startRace].clan),
      STRINGS.start.clanButton(STRINGS.races[this.startEnemy].clan),
    ];
    const clanTitles = [
      STRINGS.start.ownClanTitle(STRINGS.races[this.startRace].animal),
      STRINGS.start.enemyClanTitle(STRINGS.races[this.startEnemy].animal),
    ];
    layout.clanTitles.forEach((at, i) => {
      const text = this.startClanTitles[i];
      if (!text) return;
      // A heading wider than its button is drawn smaller, to keep the two apart.
      text.setScale(1).setText(clanTitles[i] ?? '');
      const room = layout.clans[i]?.width ?? text.width;
      text.setScale(fitScale(text.width, room)).setPosition(at.x, at.y);
    });
    // Names too long for narrow buttons are drawn smaller, to fit: both as
    // small as the longer of them needs, so that the two look alike.
    this.startClanTexts.forEach((text, i) => text.setScale(1).setText(clanLabels[i] ?? ''));
    const clanScale = Math.min(
      ...layout.clans.map((rect, i) =>
        fitScale(this.startClanTexts[i]?.width ?? 0, rect.width - 16),
      ),
    );
    layout.clans.forEach((rect, i) => {
      this.startClanTexts[i]
        ?.setScale(clanScale)
        .setPosition(rect.x + rect.width / 2, rect.y + rect.height / 2);
    });

    this.startTitle.setFontSize(layout.title.size).setPosition(layout.title.x, layout.title.y);
    this.startHelp.setPosition(layout.body.x, layout.body.y);
    this.startLevelTitle.setPosition(layout.levelTitle.x, layout.levelTitle.y);
    const chosenMap = STRINGS.maps[this.startMap];
    this.startMapTitle
      .setText(STRINGS.start.mapTitle(chosenMap.description))
      .setPosition(layout.mapTitle.x, layout.mapTitle.y);
    this.startMapText
      .setText(STRINGS.start.mapButton(chosenMap.name))
      .setPosition(layout.map.x + layout.map.width / 2, layout.map.y + layout.map.height / 2);
    const { button } = layout;
    this.startButton.setPosition(button.x + button.width / 2, button.y + button.height / 2);

    const g = this.startScreen;
    g.clear();
    g.fillStyle(PANEL_COLOR, 0.8);
    g.fillRect(0, 0, width, height);
    g.fillStyle(BUTTON_COLOR, 1);
    g.fillRoundedRect(button.x, button.y, button.width, button.height, 6);
    g.lineStyle(2, PANEL_EDGE, 1);
    g.strokeRoundedRect(button.x, button.y, button.width, button.height, 6);

    // The clans: one button each for the player's own and the opponent's.
    g.fillStyle(SLOT_COLOR, 1);
    for (const rect of layout.clans) {
      g.fillRoundedRect(rect.x, rect.y, rect.width, rect.height, 6);
      g.strokeRoundedRect(rect.x, rect.y, rect.width, rect.height, 6);
    }

    // The map: one button that shows the chosen map.
    g.fillStyle(SLOT_COLOR, 1);
    g.fillRoundedRect(layout.map.x, layout.map.y, layout.map.width, layout.map.height, 6);
    g.strokeRoundedRect(layout.map.x, layout.map.y, layout.map.width, layout.map.height, 6);

    // The levels: the chosen one is lit like the open tab of the build menu.
    layout.levels.forEach((rect, i) => {
      const chosen = DIFFICULTIES[i] === this.startLevel;
      g.fillStyle(chosen ? TAB_ACTIVE_COLOR : SLOT_COLOR, 1);
      g.fillRoundedRect(rect.x, rect.y, rect.width, rect.height, 6);
      g.lineStyle(2, chosen ? 0xffffff : PANEL_EDGE, 1);
      g.strokeRoundedRect(rect.x, rect.y, rect.width, rect.height, 6);
      this.startLevelTexts[i]
        ?.setPosition(rect.x + rect.width / 2, rect.y + rect.height / 2)
        .setAlpha(chosen ? 1 : 0.7);
    });
  }
}
