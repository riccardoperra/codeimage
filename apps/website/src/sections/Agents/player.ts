import {onCleanup} from 'solid-js';
import {createStore} from 'solid-js/store';
import type {Cursor, StepTiming} from './model';

export type Playback = 'armed' | 'playing' | 'paused' | 'finished';

export type PlayerState = {
  cursor: Cursor;
  playback: Playback;
  reached: number;
  run: number;
};

export type PlayerOptions = {
  length: () => number;
  timing: (index: number) => StepTiming;
  leadIn: () => number;
};

export type Player = {
  readonly state: PlayerState;
  play(): void;
  pause(): void;
  toggle(): void;
  replay(): void;
  arm(): void;
  finish(): void;
  jump(index: number): void;
};

const start: Cursor = {index: 0, settled: true};

export function createPlayer(options: PlayerOptions): Player {
  const ended = (run: number): PlayerState => ({
    cursor: {index: options.length(), settled: true},
    playback: 'finished',
    reached: options.length(),
    run,
  });
  const [state, setState] = createStore<PlayerState>(ended(0));
  let timer: ReturnType<typeof setTimeout> | undefined;
  onCleanup(() => clearTimeout(timer));

  const delay = ({index, settled}: Cursor) => {
    if (index === 0) return options.leadIn();
    const timing = options.timing(index);
    return settled ? timing.rest : timing.run;
  };

  const tick = () => {
    const {index, settled} = state.cursor;
    if (settled) {
      const next = index + 1;
      setState({
        cursor: {index: next, settled: options.timing(next).run === 0},
        reached: Math.max(state.reached, next),
      });
    } else {
      setState('cursor', {index, settled: true});
    }
    const now = state.cursor;
    if (now.settled && now.index >= options.length()) {
      setState('playback', 'finished');
    }
    schedule();
  };

  const schedule = () => {
    clearTimeout(timer);
    if (state.playback !== 'playing') return;
    timer = setTimeout(tick, delay(state.cursor));
  };

  const replay = () => {
    setState({
      cursor: start,
      reached: 0,
      playback: 'playing',
      run: state.run + 1,
    });
    schedule();
  };

  const play = () => {
    if (state.playback === 'finished') return replay();
    setState('playback', 'playing');
    schedule();
  };

  const pause = () => {
    clearTimeout(timer);
    if (state.playback === 'playing') setState('playback', 'paused');
  };

  return {
    state,
    play,
    pause,
    replay,
    toggle: () => (state.playback === 'playing' ? pause() : play()),
    arm: () => {
      clearTimeout(timer);
      setState({
        cursor: start,
        reached: 0,
        playback: 'armed',
        run: state.run + 1,
      });
    },
    finish: () => {
      clearTimeout(timer);
      setState(ended(state.run + 1));
    },
    jump: index => {
      clearTimeout(timer);
      const last = options.length();
      setState({
        cursor: {index, settled: true},
        reached: Math.max(state.reached, index),
        playback: index >= last ? 'finished' : 'paused',
      });
    },
  };
}
