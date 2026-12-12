import {createMemo, createUniqueId, Show} from 'solid-js';
import {Badge} from '~/components/Badge/Badge';
import {CodeWindow} from '~/components/CodeWindow/CodeWindow';
import {windowMetrics} from '~/components/CodeWindow/metrics';
import {Frame} from '~/components/Frame/Frame';
import {Island} from '~/components/Island/Island';
import {type CliCommand, cliCopy, cliSnippets, cliTheme} from '~/content/cli';
import {socialSizes} from '~/content/sizes';
import {editorThemes} from '~/content/themes';
import styles from './CliOutput.module.css';
import {ImageFileIcon} from '~/components/Icon/icons';

export function CliOutput(props: {command: CliCommand}) {
  const fileId = createUniqueId();
  const theme = editorThemes[cliTheme];
  const output = () => props.command.output;
  const size = () => {
    const id = output().size;
    return id ? socialSizes[id] : undefined;
  };
  const metrics = createMemo(() =>
    windowMetrics(output().snippet, output().windowStyle),
  );

  return (
    <Island as="figure" class={styles.output} aria-labelledby={fileId}>
      <div class={styles.head}>
        <span class={styles.file}>
          <ImageFileIcon class={styles.fileIcon} />
          <span id={fileId} aria-live="polite">
            {output().file}
          </span>
        </span>
        <span class={styles.badges}>
          <Show when={size()}>
            {target => (
              <Badge tone="neutral">
                {cliCopy.pixels(target().width, target().height)}
              </Badge>
            )}
          </Show>
          <Badge tone="neutral">{output().format}</Badge>
        </span>
      </div>
      <div class={styles.stage} data-steps={output().steps ? '' : undefined}>
        <div class={styles.canvas}>
          <Frame
            background={theme.frame}
            content={metrics()}
            size={size()}
            maxScale={1}
            overlay={
              <Show when={output().signature}>
                {handle => (
                  <span class={styles.signature} aria-hidden="true">
                    <span class={styles.avatar}>
                      {handle().slice(1, 2).toUpperCase()}
                    </span>
                    {handle()}
                  </span>
                )}
              </Show>
            }
          >
            <CodeWindow
              snippet={output().snippet}
              steps={cliSnippets}
              theme={theme}
              windowStyle={output().windowStyle}
              surface="solid"
              border="none"
              marks={output().marks}
              focus={output().focus}
              label={cliCopy.preview(output().file)}
            />
          </Frame>
        </div>
        <Show when={output().steps}>
          {steps => (
            <div class={styles.strip} aria-hidden="true">
              <span>{steps()[0]}</span>
              <em>{steps()[1]}</em>
              <span>{steps()[2]}</span>
            </div>
          )}
        </Show>
      </div>
    </Island>
  );
}
