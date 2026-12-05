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
      redirects: {
        '/manifest.json': '/manifest.webmanifest',
        '/logo192.png': '/icon-192.png',
        '/logo512.png': '/icon-512.png',
        '/favicon-192x192.png': '/icon-192.png',
        '/favicon-512x512.png': '/icon-512.png',
        '/brand/codeimage-logo-blue-svg-v1.svg': '/favicon.svg',
        '/brand/codeimage_logo_final.png': '/icon-512.png',
        '/example-codeimage.png': '/og.png',
        '/img.png': '/og.png',
        '/projects-showcase.png': '/og.png',
        '/projects-showcase.webp': '/og.png',
        '/landing/codeimage_preview.png': '/og.png',
        '/landing/codeimage_preview_lite.png': '/og.png',
        '/landing/codeimage_preview_desktop.webp': '/og.png',
        '/landing/codeimage_preview_mobile.webp': '/og.png',
        '/landing/codeimage_preview_mobile_ultra.webp': '/og.png',
      },
    }),
  ],
});
