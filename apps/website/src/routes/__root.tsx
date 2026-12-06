import {
  createRootRouteWithContext,
  HeadContent,
  Outlet,
  Scripts,
} from '@tanstack/solid-router';
import {onCleanup, onMount, Suspense} from 'solid-js';
import {HydrationScript} from 'solid-js/web';
import '~/styles/global.css';
import '@codeui/styles/theme.css';
import '@codeui/styles/text.css';
import '@codeui/styles/button.css';
import '@codeui/styles/iconbutton.css';
import '@codeui/styles/badge.css';
import '@codeui/styles/segmentedcontrol.css';
import '@codeui/styles/select.css';
import '@codeui/styles/popover.css';
import '@codeui/styles/optioncard.css';
import '~/styles/tokens.css';
import '~/styles/codeui-patches.css';
import {UmamiScript} from '~/components/Umami/UmamiScript';
import {colorSchemeScript, themeColors} from '~/core/colorScheme';
import {packageManagerScript} from '~/core/packageManager';
import {trackInputModality} from '~/core/inputModality';
import {publicAsset} from '~/core/publicAsset';

const aboveTheFoldFonts = [
  'Mona-Sans-Regular.woff2',
  'Mona-Sans-Medium.woff2',
  'Mona-Sans-SemiBold.woff2',
];

const fontPreload = (file: string) =>
  ({
    rel: 'preload',
    href: publicAsset(`fonts/${file}`),
    as: 'font',
    type: 'font/woff2',
    crossOrigin: 'anonymous',
  }) as const;

export const Route = createRootRouteWithContext()({
  head: () => ({
    meta: [
      {charSet: 'utf-8'},
      {name: 'viewport', content: 'width=device-width, initial-scale=1'},
      {name: 'color-scheme', content: 'light dark'},
    ],
    links: [
      ...aboveTheFoldFonts.map(fontPreload),
      {rel: 'apple-touch-icon', href: publicAsset('apple-touch-icon.png')},
      {rel: 'manifest', href: publicAsset('manifest.webmanifest')},
      {rel: 'icon', type: 'image/svg+xml', href: publicAsset('favicon.svg')},
      {rel: 'icon', href: publicAsset('favicon.ico')},
    ],
    scripts: [{children: colorSchemeScript}, {children: packageManagerScript}],
  }),
  shellComponent: RootComponent,
});

function RootComponent() {
  onMount(() => onCleanup(trackInputModality()));

  return (
    <html lang="en">
      <head>
        <HeadContent />
        <meta
          name="theme-color"
          media="(prefers-color-scheme: light)"
          content={themeColors.light}
        />
        <meta
          name="theme-color"
          media="(prefers-color-scheme: dark)"
          content={themeColors.dark}
        />
        <HydrationScript />
        <UmamiScript />
      </head>
      <body>
        <Suspense>
          <Outlet />
        </Suspense>
        <Scripts />
      </body>
    </html>
  );
}
