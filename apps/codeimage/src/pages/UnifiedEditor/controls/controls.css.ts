import {themeVars} from '@codeimage/ui';
import {createVar, fallbackVar, globalStyle, style} from '@vanilla-extract/css';

const c = themeVars.dynamicColors;
/** Same breakpoint as the app's `useModality`. */
const compact = 'screen and (max-width: 768px)';
const reducedMotion = '(prefers-reduced-motion: reduce)';
const easeOut = 'cubic-bezier(0.23, 1, 0.32, 1)';
const focusRing = {
  outline: `2px solid ${c.primary}`,
  outlineOffset: '2px',
} as const;

/** Carries `data-control` for a row without adding a box to the layout. */
export const row = style({display: 'contents'});

export const switchRoot = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'flex-end',
  width: '100%',
});

export const switchInput = style({
  position: 'absolute',
  width: '1px',
  height: '1px',
  clipPath: 'inset(50%)',
  overflow: 'hidden',
  whiteSpace: 'nowrap',
});

export const switchControl = style({
  position: 'relative',
  flexShrink: 0,
  width: '36px',
  height: '22px',
  borderRadius: '11px',
  background: c.button.base.backgroundColor,
  cursor: 'pointer',
  transition: 'background-color 120ms ease',
  selectors: {
    '&[data-checked]': {background: c.primary},
    '&[data-disabled]': {opacity: 0.4, cursor: 'not-allowed'},
    [`${switchRoot}:has(input:focus-visible) &`]: focusRing,
  },
  '@media': {
    [compact]: {width: '44px', height: '26px', borderRadius: '13px'},
    [reducedMotion]: {transition: 'none'},
  },
});

export const switchThumb = style({
  position: 'absolute',
  top: '3px',
  left: '3px',
  width: '16px',
  height: '16px',
  borderRadius: '50%',
  background: '#fff',
  boxShadow: '0 1px 2px rgba(0, 0, 0, 0.3)',
  transition: `transform 120ms ${easeOut}`,
  selectors: {
    '&[data-checked]': {transform: 'translateX(14px)'},
  },
  '@media': {
    [compact]: {
      width: '20px',
      height: '20px',
      selectors: {'&[data-checked]': {transform: 'translateX(18px)'}},
    },
    [reducedMotion]: {transition: 'none'},
  },
});

/** The height a layout gives its segmented controls, when it sets one. */
export const segmentedHeight = createVar('editor-segmented-height');

/*
 * SegmentedField's adapt makes the kit control height: 100%, which falls back
 * to its line height under a parent of auto height. The kit's field heights
 * give that 100% something to resolve against. A layout with its own height
 * sets segmentedHeight.
 */
export const segmented = style({
  width: '100%',
  height: fallbackVar(segmentedHeight, '36px'),
  selectors: {
    '&[data-size="md"]': {height: fallbackVar(segmentedHeight, '40px')},
  },
});

export const windowGrid = style({
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: '10px',
  width: '100%',
  selectors: {'&[data-compact]': {gap: '8px'}},
});

const compactTile = `${windowGrid}[data-compact] &`;

export const windowTile = style({
  position: 'relative',
  height: '84px',
  padding: '6px 12px',
  justifyContent: 'flex-end',
  overflow: 'hidden',
  selectors: {
    [compactTile]: {
      height: 'auto',
      justifyContent: 'flex-start',
      padding: '4px',
    },
  },
});

export const windowTileArt = style({
  position: 'absolute',
  inset: 0,
  height: 'auto',
  marginBottom: 0,
  background: 'transparent',
  selectors: {
    [compactTile]: {
      position: 'relative',
      inset: 'auto',
      height: '52px',
      background: c.panel.background,
    },
  },
});

export const windowTilePreview = style({
  position: 'absolute',
  top: '10px',
  left: '10px',
  width: '230px',
  zoom: 0.5,
  selectors: {
    [compactTile]: {
      top: '16px',
      left: '16px',
      width: '400px',
      maskImage: 'linear-gradient(black 60%, transparent 96%)',
    },
  },
});

/** Two bars standing in for code, so a surface tile shows the window body. */
export const codeLines = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
  padding: '4px 0 6px',
});
globalStyle(`${codeLines} > span`, {
  height: '8px',
  width: '55%',
  borderRadius: '4px',
  background: 'currentColor',
  opacity: 0.35,
});
globalStyle(`${codeLines} > span + span`, {width: '35%'});

export const windowTileCaption = style({
  position: 'relative',
  fontSize: themeVars.fontSize.xs,
});

export const visuallyHidden = style({
  position: 'absolute',
  width: '1px',
  height: '1px',
  padding: 0,
  margin: '-1px',
  overflow: 'hidden',
  clip: 'rect(0, 0, 0, 0)',
  whiteSpace: 'nowrap',
  border: 0,
});

export const ambientBackground = createVar();
export const ambientSwatch = style({
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  width: '100%',
  padding: '8px',
  border: 0,
  borderRadius: '8px',
  background: c.input.backgroundColor,
  color: c.baseText,
  fontSize: '12px',
  cursor: 'pointer',
  ':focus-visible': focusRing,
});
export const ambientSample = style({
  width: '40px',
  height: '28px',
  flexShrink: 0,
  borderRadius: '5px',
  background: ambientBackground,
});
