/** Where interface elements sit on the screen, in screen pixels. */

export interface ScreenRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

const MARGIN = 12;
/** Room for three lines: the name, the life and what the unit is doing, and what it can do. */
const SELECTION_PANEL = { width: 280, height: 84 };

/** The selection panel sits in the bottom-left corner. */
export function selectionPanelRect(viewWidth: number, viewHeight: number): ScreenRect {
  return {
    x: MARGIN,
    y: viewHeight - MARGIN - SELECTION_PANEL.height,
    width: Math.min(SELECTION_PANEL.width, viewWidth - 2 * MARGIN),
    height: SELECTION_PANEL.height,
  };
}

/** The resource bar runs along the top of the screen. */
export function resourceBarRect(viewWidth: number): ScreenRect {
  return { x: 0, y: 0, width: viewWidth, height: 32 };
}

/**
 * Where the end-of-game screen puts its title, the line that says which map
 * was played, and its two buttons: "play again", and under it "the same map".
 */
export function outcomeLayout(
  viewWidth: number,
  viewHeight: number,
): {
  title: { x: number; y: number };
  detail: { x: number; y: number };
  button: ScreenRect;
  sameMap: ScreenRect;
} {
  const button = { width: 200, height: 52, gap: 12 };
  const x = viewWidth / 2 - button.width / 2;
  const y = viewHeight / 2 + 20;
  return {
    title: { x: viewWidth / 2, y: viewHeight / 2 - 62 },
    detail: { x: viewWidth / 2, y: viewHeight / 2 - 12 },
    button: { x, y, width: button.width, height: button.height },
    sameMap: {
      x,
      y: y + button.height + button.gap,
      width: button.width,
      height: button.height,
    },
  };
}

const HUD_BUTTON = { width: 110, height: 44, gap: 8 };

/**
 * The row of buttons under the right end of the resource bar. The first
 * button is the rightmost. They are 44 px high so a finger can hit them.
 */
export function hudButtonRects(viewWidth: number, count: number): ScreenRect[] {
  const top = resourceBarRect(viewWidth).height + 8;
  return Array.from({ length: count }, (_, i) => ({
    x: viewWidth - MARGIN - HUD_BUTTON.width - i * (HUD_BUTTON.width + HUD_BUTTON.gap),
    y: top,
    width: HUD_BUTTON.width,
    height: HUD_BUTTON.height,
  }));
}

/** Half the width kept free for the warning text in the middle of the screen. */
const ALERT_HALF_WIDTH = 120;

/**
 * Top of the warning text: just under the resource bar, or under the
 * buttons where the screen is too narrow to hold both side by side.
 */
export function alertTop(viewWidth: number): number {
  const leftmost = hudButtonRects(viewWidth, 2)[1] as ScreenRect;
  const fitsBeside = leftmost.x >= viewWidth / 2 + ALERT_HALF_WIDTH;
  return fitsBeside ? resourceBarRect(viewWidth).height + 10 : leftmost.y + leftmost.height + 8;
}

export const START_SCREEN = {
  /** Between the parts of the screen; less, down to `minGap`, where the screen is too low. */
  gap: 20,
  minGap: 8,
  button: { width: 200, minWidth: 120, height: 52 },
  maxTextWidth: 520,
  /**
   * The sizes of the text, in pixels, from the usual one down: on a screen
   * too low for it all, the text is drawn in the largest that fits.
   */
  textSizes: [16, 15, 14, 13, 12],
  /** The buttons for the levels, side by side, under a heading `titleHeight` high. */
  level: { width: 112, minWidth: 90, height: 44, gap: 8, titleHeight: 24 },
  /** The button that chooses the map, under a heading as high as that of the levels. */
  map: { width: 200, minWidth: 180, height: 44 },
  /** The two buttons that choose the clans, side by side: the player's own and the opponent's. */
  clan: { width: 216, minWidth: 140, height: 44, gap: 8 },
};

/** Where the start screen puts its title, its text, its map, its levels and its button. */
export interface StartScreenLayout {
  /** Centre of the title, and its font size in pixels. */
  title: { x: number; y: number; size: number };
  /** Top centre of the text, and the width it wraps at. */
  body: { x: number; y: number; width: number };
  /** Centres of the headings above the two buttons that choose the clans. */
  clanTitles: [{ x: number; y: number }, { x: number; y: number }];
  /**
   * The two buttons that choose the clans, under the text: the player's
   * own to the left and the opponent's to the right. A press goes on to
   * the next clan.
   */
  clans: [ScreenRect, ScreenRect];
  /** Centre of the heading above the button that chooses the map. */
  mapTitle: { x: number; y: number };
  /** The button that shows the chosen map; a press goes on to the next one. */
  map: ScreenRect;
  /** Centre of the heading above the levels. */
  levelTitle: { x: number; y: number };
  /** One button for each level, from left to right. */
  levels: ScreenRect[];
  button: ScreenRect;
  /**
   * How many pixels too high it all is for the screen, with the least room
   * between the parts: 0 where it fits. The text is the part that can be
   * made smaller.
   */
  overflow: number;
}

/**
 * The start screen is centred; `bodyHeight` is the height of the wrapped
 * text. Under the text come the two buttons that choose the clans, side by
 * side, then the button that chooses the map, a row of
 * `levelCount` buttons for the levels, and the start button, each under the
 * one before. The levels are narrower on a screen too narrow for their full
 * width. On a screen too low for all of it, such as a phone held sideways,
 * the map, the levels and the start button stand in one row instead, under
 * the clans, as narrow as they need to be to fit. Where neither fits, the
 * parts are stacked with less room between them, and `overflow` says how
 * much too high they are still.
 */
export function startScreenLayout(
  viewWidth: number,
  viewHeight: number,
  bodyHeight: number,
  levelCount = 3,
): StartScreenLayout {
  const { button, maxTextWidth, level, map, clan } = START_SCREEN;
  // The title shrinks on narrow screens so it never runs off the sides, and
  // on low ones to leave room for the rest.
  const size = Math.min(48, Math.floor(viewWidth / 8), Math.floor(viewHeight / 9));
  const room = viewWidth - 32;
  const height = viewHeight - 2 * MARGIN;
  const levelGaps = (levelCount - 1) * level.gap;
  // A heading with a row of buttons under it: the map, and the levels.
  const chooser = level.titleHeight + level.height;
  /** The room between parts that are `fixed` pixels high together, with `gaps` gaps between them. */
  const gapFor = (fixed: number, gaps: number) =>
    Math.max(START_SCREEN.minGap, Math.min(START_SCREEN.gap, Math.floor((height - fixed) / gaps)));

  // The clans have a heading of their own, as high as the others.
  const clanChooser = level.titleHeight + clan.height;
  const stackedFixed = size + bodyHeight + clanChooser + 2 * chooser + button.height;
  const stackedFits = stackedFixed + 5 * START_SCREEN.gap <= height;
  // In one row everything keeps its full width if there is room for it, and
  // otherwise the levels and the start button are as narrow as they may be.
  const rowGaps = 2 * START_SCREEN.gap + levelGaps;
  const full = map.width + levelCount * level.width + button.width + rowGaps <= room;
  const narrowest = map.minWidth + levelCount * level.minWidth + button.minWidth + rowGaps;
  const beside = !stackedFits && narrowest <= room;

  const levelWidth = beside
    ? full
      ? level.width
      : level.minWidth
    : Math.min(level.width, Math.floor((room - levelGaps) / levelCount));
  const levelsWidth = levelCount * levelWidth + levelGaps;
  const buttonWidth = beside && !full ? button.minWidth : button.width;
  const mapWidth = beside
    ? Math.min(map.width, room - rowGaps + levelGaps - levelsWidth - buttonWidth)
    : Math.min(map.width, room);

  const besideFixed = size + bodyHeight + clanChooser + level.titleHeight + button.height;
  const gap = beside ? gapFor(besideFixed, 3) : gapFor(stackedFixed, 5);
  const total = beside ? besideFixed + 3 * gap : stackedFixed + 5 * gap;
  const top = Math.max(MARGIN, (viewHeight - total) / 2);
  const bodyTop = top + size + gap;
  // The clans: two buttons side by side, as wide as there is room for.
  const clanTop = bodyTop + bodyHeight + gap;
  const clanWidth = Math.max(
    clan.minWidth,
    Math.min(clan.width, Math.floor((room - clan.gap) / 2)),
  );
  const clanLeft = Math.round((viewWidth - (2 * clanWidth + clan.gap)) / 2);
  const clanRect = (index: number): ScreenRect => ({
    x: clanLeft + index * (clanWidth + clan.gap),
    y: clanTop + level.titleHeight,
    width: clanWidth,
    height: clan.height,
  });
  // The heading of the map, and under it the row its button stands on.
  const mapTop = clanTop + clanChooser + gap;
  // The heading of the levels and their row: beside the map, or under it.
  const levelsTop = beside ? mapTop : mapTop + chooser + gap;
  const rowTop = levelsTop + level.titleHeight;
  // In one row the lower buttons are centred on the start button.
  const lift = beside ? (button.height - level.height) / 2 : 0;
  const rowWidth = mapWidth + START_SCREEN.gap + levelsWidth + START_SCREEN.gap + buttonWidth;
  const rowLeft = Math.round((viewWidth - rowWidth) / 2);
  const mapLeft = beside ? rowLeft : Math.round((viewWidth - mapWidth) / 2);
  const levelsLeft = beside
    ? rowLeft + mapWidth + START_SCREEN.gap
    : Math.round((viewWidth - levelsWidth) / 2);
  const levels: ScreenRect[] = [];
  for (let i = 0; i < levelCount; i++) {
    levels.push({
      x: levelsLeft + i * (levelWidth + level.gap),
      y: rowTop + lift,
      width: levelWidth,
      height: level.height,
    });
  }
  const headingY = (rowTopOf: number) => rowTopOf + level.titleHeight / 2 - 2;
  const clanTitle = (index: number) => ({
    x: clanRect(index).x + clanWidth / 2,
    y: headingY(clanTop),
  });
  return {
    title: { x: viewWidth / 2, y: top + size / 2, size },
    body: { x: viewWidth / 2, y: bodyTop, width: Math.min(maxTextWidth, room) },
    clanTitles: [clanTitle(0), clanTitle(1)],
    clans: [clanRect(0), clanRect(1)],
    mapTitle: { x: mapLeft + mapWidth / 2, y: headingY(mapTop) },
    map: {
      x: mapLeft,
      y: mapTop + level.titleHeight + lift,
      width: mapWidth,
      height: map.height,
    },
    levelTitle: { x: levelsLeft + levelsWidth / 2, y: headingY(levelsTop) },
    levels,
    button: {
      x: beside ? levelsLeft + levelsWidth + START_SCREEN.gap : viewWidth / 2 - button.width / 2,
      y: beside ? rowTop : rowTop + level.height + gap,
      width: buttonWidth,
      height: button.height,
    },
    overflow: Math.max(0, total - height),
  };
}

/**
 * How much a line of text is scaled down to fit the room it has: 1 for one
 * that fits as it is, and never less than `least`, below which it would be
 * too small to read.
 *
 * @param width How wide the text is at full size, in pixels.
 * @param room How wide it may be.
 * @param least The smallest scale it is given.
 */
export function fitScale(width: number, room: number, least = 0.75): number {
  if (width <= room || width <= 0) return 1;
  return Math.max(least, room / width);
}

export function rectContains(rect: ScreenRect, x: number, y: number): boolean {
  return x >= rect.x && x <= rect.x + rect.width && y >= rect.y && y <= rect.y + rect.height;
}

/** The loading bar shown before the start screen: the bar itself, and where its text is centred. */
export interface LoadingLayout {
  bar: ScreenRect;
  text: { x: number; y: number };
}

/**
 * The loading bar: 280 pixels wide, or as wide as fits with 24 pixels to
 * spare on each side, 14 high, in the middle of the screen, with its text
 * 26 pixels above.
 */
export function loadingLayout(viewWidth: number, viewHeight: number): LoadingLayout {
  const width = Math.max(40, Math.min(280, viewWidth - 48));
  const bar = {
    x: Math.round((viewWidth - width) / 2),
    y: Math.round(viewHeight / 2),
    width,
    height: 14,
  };
  return { bar, text: { x: viewWidth / 2, y: bar.y - 26 } };
}
