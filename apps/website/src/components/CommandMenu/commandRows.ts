import {backgroundFill} from '~/content/backgrounds';
import {
  type Command,
  type CommandGroup,
  type ControlCommand,
  previewedControls,
} from '~/content/commands';
import {editorThemes} from '~/content/themes';
import {
  heroBackgroundIds,
  heroThemeIds,
  heroWindowStyles,
  type HeroControl,
  type HeroControls,
  type HeroEditor,
} from '~/sections/Hero/heroEditor';

export type CommandRow = {
  readonly group: string;
  readonly command: Command;
  readonly startsGroup: boolean;
};

export function filterRows(
  groups: readonly CommandGroup[],
  query: string,
): CommandRow[] {
  const needle = query.trim().toLowerCase();
  return groups.flatMap(group =>
    group.commands
      .filter(command =>
        `${group.label} ${command.label}`.toLowerCase().includes(needle),
      )
      .map((command, index) => ({
        group: group.label,
        command,
        startsGroup: index === 0,
      })),
  );
}

export function committedThemeRow(
  rows: readonly CommandRow[],
  editor: HeroEditor,
) {
  const index = rows.findIndex(
    row =>
      row.command.kind === 'control' &&
      row.command.control === 'theme' &&
      row.command.value === editor.state.committed.theme,
  );
  return Math.max(0, index);
}

export function wrapIndex(index: number, count: number) {
  return count === 0 ? 0 : (index + count) % count;
}

type Send = <K extends HeroControl>(control: K, value: HeroControls[K]) => void;

export function sendControl(command: ControlCommand, send: Send) {
  switch (command.control) {
    case 'theme':
      return send('theme', command.value);
    case 'windowStyle':
      return send('windowStyle', command.value);
    case 'size':
      return send('size', command.value);
    case 'background':
      return send('background', command.value);
  }
}

export function previews(command: Command): command is ControlCommand {
  return command.kind === 'control' && previewedControls.has(command.control);
}

export function isCurrent(command: Command, editor: HeroEditor) {
  return (
    command.kind === 'control' &&
    editor.state.committed[command.control] === command.value
  );
}

function pick<T>(values: readonly T[], not: T): T {
  const options = values.filter(value => value !== not);
  return options[Math.floor(Math.random() * options.length)] ?? not;
}

export function randomize(editor: HeroEditor) {
  const committed = editor.state.committed;
  editor.commit('theme', pick(heroThemeIds, committed.theme));
  editor.commit('windowStyle', pick(heroWindowStyles, committed.windowStyle));
  editor.commit('background', pick(heroBackgroundIds, committed.background));
}

export function swatchOf(command: Command, editor: HeroEditor) {
  if (command.kind !== 'control') return undefined;
  if (command.control === 'theme') return editorThemes[command.value].frame;
  if (command.control !== 'background') return undefined;
  return backgroundFill(
    command.value,
    editorThemes[editor.state.committed.theme],
  );
}
