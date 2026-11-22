import {keyframes, style} from '@vanilla-extract/css';
import {curve, ms, showcaseFor} from './motion';

const fadeIn = keyframes({from: {opacity: 0}});

export const title = style({
  color: 'inherit',
  height: 'auto',
  margin: 0,
  padding: 0,
  border: 0,
  font: 'inherit',
});

export const panel = style({
  selectors: {
    '&[data-expanded]': {
      animation: `${fadeIn} ${ms(showcaseFor.sheet)} ${curve.out}`,
    },
  },
});
