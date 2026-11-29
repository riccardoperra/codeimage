import {For} from 'solid-js';
import type {RichText} from '~/content/richText';

export function RichTextView(props: {text: RichText; codeClass?: string}) {
  return (
    <For each={props.text}>
      {part =>
        typeof part === 'string' ? (
          part
        ) : (
          <code class={props.codeClass}>{part.code}</code>
        )
      }
    </For>
  );
}
