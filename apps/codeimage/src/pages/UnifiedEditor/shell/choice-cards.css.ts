import {themeVars, withThemeMode} from '@codeimage/ui';
import {style} from '@vanilla-extract/css';

const c = themeVars.dynamicColors;
const phone = 'screen and (max-width: 768px)';
const desktop = 'screen and (min-width: 769px)';
const reducedMotion = '(prefers-reduced-motion: reduce)';

export const cards = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
  gap: themeVars.spacing['2'],
  '@media': {
    [desktop]: {
      selectors: {
        '&[data-count="4"]': {gridTemplateColumns: 'repeat(4, minmax(0, 1fr))'},
      },
    },
    'screen and (769px <= width <= 900px)': {
      selectors: {
        '&[data-count="4"]': {gridTemplateColumns: 'repeat(2, minmax(0, 1fr))'},
      },
    },
    [phone]: {gridTemplateColumns: 'minmax(0, 1fr)'},
  },
});

export const card = style({position: 'relative', display: 'flex'});

export const cardLabel = style({
  display: 'flex',
  flex: 1,
  flexDirection: 'column',
  gap: themeVars.spacing['1'],
  padding: themeVars.spacing['3'],
  borderRadius: '12px',
  background: c.input.backgroundColor,
  cursor: 'pointer',
  userSelect: 'none',
  transition: 'transform 160ms cubic-bezier(0.23, 1, 0.32, 1)',
  selectors: {
    '&:active': {transform: 'scale(0.98)'},
    [`${card}[data-checked] &`]: {
      outline: `2px solid ${c.primary}`,
      outlineOffset: '-2px',
    },
    'input:focus-visible + &': {
      outline: `2px solid ${c.primary}`,
      outlineOffset: '2px',
    },
    ...withThemeMode({light: {background: themeVars.backgroundColor.white}}),
  },
  '@media': {
    [reducedMotion]: {
      transition: 'none',
      selectors: {'&:active': {transform: 'none'}},
    },
    [phone]: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: themeVars.spacing['3'],
    },
  },
});

export const preview = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  height: '68px',
  marginBottom: themeVars.spacing['1'],
  borderRadius: '8px',
  background: c.panel.background,
  color: c.baseText,
  selectors: {
    ...withThemeMode({light: {background: c.background}}),
  },
  '@media': {
    [phone]: {
      flex: 'none',
      width: '112px',
      marginBottom: 0,
    },
  },
});

export const cardText = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '2px',
  minWidth: 0,
});

export const cardName = style({
  display: 'flex',
  alignItems: 'center',
  gap: themeVars.spacing['2'],
  minHeight: '20px',
  fontSize: themeVars.fontSize.sm,
  fontWeight: themeVars.fontWeight.medium,
  selectors: {
    [`${card}[data-checked] &`]: {fontWeight: themeVars.fontWeight.semibold},
  },
});

export const cardHint = style({
  color: c.descriptionTextColor,
  fontSize: themeVars.fontSize.xs,
  lineHeight: 1.35,
});
