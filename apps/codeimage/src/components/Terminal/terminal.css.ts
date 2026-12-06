import {WATERMARK} from '@codeimage/render/watermark';
import {windowVars} from './windowPalette.css';
import {themeVars} from '@codeimage/ui';
import {createTheme, createVar, fallbackVar, style} from '@vanilla-extract/css';

export const [terminalTheme, terminalVars] = createTheme({
  headerHeight: '50px',
  headerHeightLite: '36px',
  radius: '15px',
  headerBackgroundColor: 'unset',
  backgroundColor: themeVars.backgroundColor.white,
  textColor: themeVars.backgroundColor.gray['800'],
  boxShadow: themeVars.boxShadow.lg,
  tabDelta: '10px',
  headerColor: '0, 0, 0',
  headerBackground: 'rgba(0, 0, 0, 0)',
  tabAccentActiveBackground: 'unset',
  tabAccentInactiveBackground: 'unset',
  tabTextColor: 'unset',
});

const glassBorderDark = `0 0 0 1px rgba(0, 0, 0, 0.1), 0 0 0 1px rgba(0,0,0,.90)`;
const glassBorderLight = `0 0 15px rgba(0, 0, 0, 0.2), 0 0 0 1px rgba(0, 0, 0, 0.1), 0 0 0 1px rgb(0,0,0,.05)`;
const glassEdgeDark = `inset 0 0 0 1.5px rgba(255, 255, 255, 0.4)`;
const glassEdgeLight = `inset 0 0 0 1px rgba(255, 255, 255, 0.15)`;

const glassBorderVar = createVar();
const glassEdgeVar = createVar();
const edgeVar = createVar();

export const wrapper = style([
  terminalTheme,
  {
    position: 'relative',
    backgroundColor: terminalVars.backgroundColor,
    color: terminalVars.textColor,
    overflow: 'hidden',
    borderRadius: terminalVars.radius,
    boxShadow: terminalVars.boxShadow,
    transition: 'box-shadow .2s, border-radius .2s',
    selectors: {
      '&[data-lite=true]': {
        vars: {
          [terminalVars.headerHeight]: terminalVars.headerHeightLite,
        },
      },
      '&[data-codeimage-frame-mode=light]': {
        vars: {
          [terminalVars.headerColor]: `255, 255, 255`,
          [glassBorderVar]: glassBorderLight,
          [glassEdgeVar]: glassEdgeLight,
        },
      },
      '&[data-codeimage-frame-mode=dark]': {
        vars: {
          [glassBorderVar]: glassBorderDark,
          [glassEdgeVar]: glassEdgeDark,
          [terminalVars.headerColor]: `0, 0, 0`,
        },
      },
      '&[data-custom-border=hairline]': {
        vars: {[edgeVar]: `inset 0 1px 0 ${windowVars.ink08}`},
        boxShadow: `0 0 0 1px ${windowVars.ink14}, ${terminalVars.boxShadow}`,
      },
      '&[data-custom-border=glass]': {
        vars: {'--codeimage-line-border': '1.5px', [edgeVar]: glassEdgeVar},
        boxShadow: `${glassBorderVar}, ${terminalVars.boxShadow}`,
      },
    },
  },
]);

// The wash lights the whole window, so it lies over the title bar, tabs and
// status bar instead of under their fills, and below the code, which keeps
// its theme colours.
export const wash = style({
  position: 'absolute',
  inset: 0,
  zIndex: 20,
  pointerEvents: 'none',
  backgroundImage: `radial-gradient(120% 90% at 0% 0%, ${windowVars.accent22} 0%, rgba(0, 0, 0, 0) 55%), radial-gradient(90% 80% at 100% 100%, ${windowVars.accent14} 0%, rgba(0, 0, 0, 0) 60%)`,
});

export const edge = style({
  position: 'absolute',
  inset: 0,
  zIndex: 30,
  borderRadius: 'inherit',
  pointerEvents: 'none',
  boxShadow: fallbackVar(edgeVar, 'none'),
});

export const content = style({
  vars: {'--codeimage-content-inset': themeVars.spacing['4']},
  position: 'relative',
  overflow: 'auto',
  fontSize: themeVars.fontSize.base,
  lineHeight: themeVars.lineHeight.normal,
  paddingBottom: themeVars.spacing['4'],
  paddingTop: themeVars.spacing['5'],
  paddingInlineStart: 'var(--codeimage-content-inset)',
  paddingInlineEnd: 'var(--codeimage-content-inset)',

  selectors: {
    [`[data-surface=wash] &`]: {zIndex: 21},
    [`[data-lite=true] &`]: {
      vars: {'--codeimage-content-inset': themeVars.spacing['2']},
      paddingBottom: themeVars.spacing['2'],
      paddingTop: themeVars.spacing['3'],
    },
    [`[data-accent-header=false][data-header-visible=true][data-lite=true] &`]:
      {
        paddingTop: 0,
      },
  },
});

export const header = style({
  fontFamily: '"Inter var", system-ui, -apple-system, sans-serif',
  display: 'flex',
  alignItems: 'center',
  position: 'relative',
  height: terminalVars.headerHeight,
  transition: 'background-color .2s ease-in-out',

  selectors: {
    '[data-codeimage-frame-mode=light] &[data-accent-visible=true]': {
      backgroundColor: fallbackVar(
        terminalVars.headerBackgroundColor,
        `rgba(0, 0, 0, .06)`,
      ),
    },
    '[data-codeimage-frame-mode=dark] &[data-accent-visible=true]': {
      backgroundColor: fallbackVar(
        terminalVars.headerBackgroundColor,
        `rgba(255, 255, 255, .06)`,
      ),
    },
  },
});

export const watermarkTransition = style({
  selectors: {
    '[data-animation-frame] &[data-transition]': {animation: 'none'},
  },
});

export const watermark = style({
  position: 'absolute',
  right: '6px',
  bottom: '-6px',
  opacity: WATERMARK.opacity,
  pointerEvents: 'none',
  backgroundColor: 'inherit',
});

export const title = style({
  flex: 1,
  minWidth: 0,
  padding: '0 16px',
  textAlign: 'center',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
  fontSize: '13px',
  color: terminalVars.textColor,
});
