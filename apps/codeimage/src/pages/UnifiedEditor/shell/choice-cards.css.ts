import {tokens} from '@codeui/solid/tokens';
import {style} from '@vanilla-extract/css';

const phone = 'screen and (max-width: 768px)';
const desktop = 'screen and (min-width: 769px)';

export const cards = style({
  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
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

export const cardLabel = style({
  '@media': {
    [phone]: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: tokens.space[3],
    },
  },
});

export const preview = style({
  '@media': {
    [phone]: {
      flex: 'none',
      width: '112px',
      marginBottom: 0,
    },
  },
});
