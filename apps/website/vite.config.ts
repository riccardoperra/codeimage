import {devtools} from '@tanstack/devtools-vite';

import {tanstackStart} from '@tanstack/solid-start/plugin/vite';
import {defineConfig} from 'vite';

import solidPlugin from 'vite-plugin-solid';
import viteTsConfigPaths from 'vite-tsconfig-paths';
import {withStaticVercelPreview} from '../../scripts/vercel-output-build.ts';

export default defineConfig({
  build: {
    cssCodeSplit: false,
  },
  plugins: [
    devtools(),
    viteTsConfigPaths({
      projects: ['./tsconfig.json'],
    }),
    tanstackStart({
      prerender: {
        enabled: true,
        crawlLinks: true,
      },
    }),
    solidPlugin({ssr: true}),
    withStaticVercelPreview({
      folder: 'dist/client',
    }),
  ],
});
