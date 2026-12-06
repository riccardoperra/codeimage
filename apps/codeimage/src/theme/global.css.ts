import {themeVars} from '@codeimage/ui';
import {tokens} from '@codeui/solid/tokens';
import {globalFontFace, globalStyle} from '@vanilla-extract/css';
import interItalic from 'inter-ui/variable/InterVariable-Italic.woff2?url';
import interNormal from 'inter-ui/variable/InterVariable.woff2?url';

for (const family of ['Inter', 'Inter var']) {
  for (const [fontStyle, url] of [
    ['normal', interNormal],
    ['italic', interItalic],
  ]) {
    globalFontFace(family, {
      fontDisplay: 'swap',
      fontStyle,
      fontWeight: '100 900',
      src: `url("${url}") format("woff2")`,
    });
  }
}

globalStyle('body', {
  fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
  '@supports': {
    '(font-variation-settings: normal)': {
      // Inter var
      fontFamily: 'Inter var, system-ui, -apple-system, sans-serif',
      fontFeatureSettings: '"cv02","cv03","cv04","cv11"',
    },
  },
});

const colors = themeVars.dynamicColors;

globalStyle(':root[data-cui-theme=dark]', {
  vars: {
    [colors.panel.background]: '#151516',
    [colors.background]: '#0f0f10',
  },
});

globalStyle(':root[data-cui-theme=dark][data-cui-palette=obsidian]', {
  vars: {
    [colors.panel.background]: tokens.surface.panel,
    [colors.background]: tokens.surface.canvas,
    [colors.dialog.panelBackgroundColor]: tokens.surface.dialog,
    [colors.dialog.panelShadow]: tokens.shadow.dialog,
    [colors.dialog.titleBorderColor]: tokens.border.dialogTitle,
    [colors.input.backgroundColor]: tokens.surface.input,
    [colors.divider]: tokens.border.divider,
    [colors.scrollBar.backgroundColor]: tokens.surface.scrollThumb,
    [colors.scrollBar.hoverBackgroundColor]: tokens.surface.scrollThumbHover,
  },
});

globalStyle('::-webkit-scrollbar', {
  width: '18px',
  height: '18px',
});

globalStyle('::-webkit-scrollbar-track', {
  backgroundColor: 'transparent',
});

globalStyle('::-webkit-scrollbar-corner', {
  backgroundColor: themeVars.dynamicColors.scrollBar.backgroundColor,
  borderRadius: themeVars.borderRadius.xl,
  backgroundClip: 'content-box',
  border: '4px solid transparent',
});

globalStyle('::-webkit-scrollbar-thumb', {
  backgroundColor: themeVars.dynamicColors.scrollBar.backgroundColor,
  borderRadius: themeVars.borderRadius.full,
  border: '6px solid transparent',
  backgroundClip: 'content-box',
  transition: 'background-color .2s',
});

globalStyle('::-webkit-scrollbar-thumb:hover', {
  backgroundColor: themeVars.dynamicColors.scrollBar.hoverBackgroundColor,
});

globalFontFace('Geist Mono', {
  fontDisplay: 'swap',
  fontWeight: '400 700',
  fontStyle: 'normal',
  src: "url(/assets/fonts/geist_mono/GeistMono[wght].ttf) format('truetype')",
});

(
  [
    ['Regular', 400],
    ['SemiBold', 500],
    ['Bold', 600],
  ] as const
).forEach(([font, weight]) => {
  globalFontFace('IBM Plex Mono', {
    fontDisplay: 'swap',
    fontWeight: weight,
    fontStyle: 'normal',
    src: `url(/assets/fonts/IBM_Plex_Mono/IBMPlexMono-${font}.ttf) format('truetype')`,
  });
});

globalFontFace('Agave', {
  fontDisplay: 'swap',
  fontWeight: 400,
  fontStyle: 'normal',
  src: `url(/assets/fonts/agave/Agave-Regular.ttf) format('truetype')`,
});

(['Argon', 'Krypton', 'Neon', 'Radon', 'Xenon'] as const).forEach(font => {
  globalFontFace(`Monaspace ${font}`, {
    fontDisplay: 'swap',
    fontWeight: '400 700',
    fontStyle: 'normal',
    src: `url(/assets/fonts/monaspace/Monaspace${font}VarVF[wght,wdth,slnt].ttf) format('truetype')`,
  });
});
