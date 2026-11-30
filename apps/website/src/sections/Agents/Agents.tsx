import {createSignal, type JSX, onCleanup, onMount, Show} from 'solid-js';
import {Badge} from '~/components/Badge/Badge';
import {Button} from '~/components/Button/Button';
import {PlayIcon} from '~/components/Icon/icons';
import {Island} from '~/components/Island/Island';
import {Section, sectionHeading} from '~/components/Section/Section';
import {SegmentedControl} from '~/components/SegmentedControl/SegmentedControl';
import {type AgentMode, agentModes, agentsCopy} from '~/content/agents';
import {sectionCopy} from '~/content/copy';
import {prefersReducedMotion} from '~/core/inputModality';
import styles from './Agents.module.css';
import {Facts} from './Facts';
import {Setup} from './Setup';
import {PauseIcon, ReplayIcon} from './icons';
import {createPlayer, type Player, type Playback} from './player';
import {timelines} from './scripts';
import {Stage} from './Stage';
import {Transcript} from './Transcript';

const controls: Readonly<
  Record<
    Playback,
    {label: keyof typeof agentsCopy.control; icon: () => JSX.Element}
  >
> = {
  armed: {label: 'play', icon: () => <PlayIcon />},
  playing: {label: 'pause', icon: PauseIcon},
  paused: {label: 'play', icon: () => <PlayIcon />},
  finished: {label: 'replay', icon: ReplayIcon},
};

function autoplayOnce(player: Player, target: Element) {
  let first = true;
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (first) {
        first = false;
        if (entry.isIntersecting) return observer.disconnect();
        return player.arm();
      }
      if (!entry.isIntersecting || player.state.playback !== 'armed') return;
      observer.disconnect();
      player.play();
    },
    {threshold: 0.35},
  );
  observer.observe(target);
  return () => observer.disconnect();
}

function ModeLabel(props: {mode: AgentMode}) {
  const mode = () => agentsCopy.modes[props.mode];
  return (
    <span class={styles.mode}>
      {mode().label}
      <Badge tone={mode().badge} class={styles.modeBadge} />
    </span>
  );
}

export default function Agents() {
  const [mode, setMode] = createSignal<AgentMode>('agent');
  const [animated, setAnimated] = createSignal(false);
  const timeline = () => timelines[mode()];
  const player = createPlayer({
    length: () => timeline().steps.length,
    timing: index => timeline().steps[index - 1],
    leadIn: () => timeline().leadIn,
  });
  const frames = () => timeline().frames;
  const revealed = () => player.state.cursor.index >= timeline().revealAt;
  const frame = () =>
    frames()[Math.min(player.state.cursor.index, frames().length - 1)];
  const control = () => controls[player.state.playback];
  const modeOptions = agentModes.map(value => ({
    value,
    label: <ModeLabel mode={value} />,
  }));
  let demo: HTMLDivElement | undefined;

  onMount(() => {
    if (prefersReducedMotion() || !demo) return;
    setAnimated(true);
    onCleanup(autoplayOnce(player, demo));
  });

  const changeMode = (next: AgentMode) => {
    setMode(next);
    if (animated()) player.replay();
    else player.finish();
  };

  return (
    <Section {...sectionHeading(sectionCopy.agents)} lead={agentsCopy.lead}>
      <Island class={styles.demo} role="group" aria-label={agentsCopy.demo}>
        <div class={styles.bar}>
          <SegmentedControl
            options={modeOptions}
            value={mode()}
            onChange={changeMode}
            label={agentsCopy.modesLabel}
            size="sm"
            class={styles.modes}
          />
          <Badge
            tone={agentsCopy.modes[mode()].badge}
            class={styles.modeStatus}
          />
          <Show when={animated()}>
            <Button
              size="sm"
              variant="secondary"
              class={styles.control}
              onClick={() => player.toggle()}
            >
              {control().icon()}
              <span>{agentsCopy.control[control().label]}</span>
            </Button>
          </Show>
        </div>
        <div
          ref={demo}
          class={styles.body}
          data-revealed={revealed() ? '' : undefined}
        >
          <Transcript
            mode={mode()}
            steps={timeline().steps}
            sending={
              player.state.playback === 'playing' &&
              player.state.cursor.index === 0
            }
            waiting={player.state.playback === 'armed'}
            cursor={player.state.cursor}
            reached={player.state.reached}
            paused={player.state.playback === 'paused'}
            onJump={index => player.jump(index)}
          />
          <Stage
            state={frame()}
            final={frames()[frames().length - 1]}
            snippets={timeline().snippets}
            run={player.state.run}
          />
        </div>
      </Island>
      <Setup />
      <Facts />
    </Section>
  );
}
