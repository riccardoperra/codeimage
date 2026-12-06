import {Show} from 'solid-js';
import {NoHydration} from 'solid-js/web';

export function UmamiScript() {
  const websiteId = import.meta.env.VITE_UMAMI_WEBSITE_ID;
  const scriptSrc = import.meta.env.VITE_UMAMI_SCRIPT_SRC;

  return (
    <Show when={websiteId && scriptSrc}>
      <NoHydration>
        <script async defer data-website-id={websiteId} src={scriptSrc} />
      </NoHydration>
    </Show>
  );
}
