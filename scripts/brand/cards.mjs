import {readFile} from 'node:fs/promises';
import {join} from 'node:path';
import {dataUri, fonts} from './paths.mjs';

const themes = {
  dark: {
    bg: '#0e0e10',
    fg: '#f4f4f5',
    muted: '#a1a1aa',
    accent: '#3b9eff',
    grid: 'rgba(255,255,255,.11)',
    glow: [0.38, 0.3],
    shadow: 0.7,
    logo: 'logo-on-dark.svg',
  },
  light: {
    bg: '#f1f1f1',
    fg: '#18181b',
    muted: '#5f5f66',
    accent: '#0a7ad6',
    grid: 'rgba(0,0,0,.09)',
    glow: [0.38, 0.3],
    shadow: 0.3,
    logo: 'logo-on-light.svg',
  },
};

const frameGradient =
  'linear-gradient(152deg, rgb(222,156,110) 0%, rgb(125,36,242) 100%)';

async function fontFaces() {
  const weights = {Medium: 500, SemiBold: 600};
  const faces = await Promise.all(
    Object.entries(weights).map(async ([name, weight]) => {
      const data = (
        await readFile(join(fonts, `Mona-Sans-${name}.woff2`))
      ).toString('base64');
      return `@font-face{font-family:Mona;font-weight:${weight};src:url(data:font/woff2;base64,${data})}`;
    }),
  );
  return faces.join('');
}

export function terminal(lines) {
  const escape = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const rows = lines
    .map(([kind, text]) =>
      kind === 'comment'
        ? `<div class="t-comment"># ${escape(text)}</div>`
        : `<div><span class="t-prompt">$</span> ${escape(text)}</div>`,
    )
    .join('');
  return `<div class="term"><div class="term-bar"><b style="background:#ff5f57"></b><b style="background:#febc2e"></b><b style="background:#28c840"></b><span>zsh</span></div><div class="term-body">${rows}</div></div>`;
}

export async function social({
  width,
  height,
  theme,
  layout,
  title,
  subtitle,
  url,
  art,
}) {
  const t = themes[theme];
  const logo = await dataUri(t.logo, 'image/svg+xml');
  const l = layout;
  return `<!doctype html><meta charset="utf-8"><style>${await fontFaces()}
*{margin:0;box-sizing:border-box}
html,body{width:${width}px;height:${height}px;overflow:hidden;background:${t.bg};color:${t.fg};font-family:Mona,sans-serif;position:relative}
.grid{position:absolute;inset:0;background-image:linear-gradient(${t.grid} 1px,transparent 1px),linear-gradient(90deg,${t.grid} 1px,transparent 1px);background-size:40px 40px;-webkit-mask-image:radial-gradient(${width * 0.75}px ${height}px at 62% 50%,#000 35%,transparent 85%)}
.glow{position:absolute;inset:0;background:radial-gradient(${l.glowW}px ${l.glowH}px at ${l.glowX}% 100%,rgba(139,60,233,${t.glow[0]}),transparent 70%),radial-gradient(${l.glowW + 40}px ${l.glowH - 20}px at ${l.glowX + 2}% 8%,rgba(223,148,107,${t.glow[1]}),transparent 70%)}
.copy{position:absolute;left:${l.pad}px;top:${l.top}px;width:${l.textWidth}px;z-index:2}
.logo{height:${l.logo}px;display:block}
h1{font-weight:600;font-size:${l.title}px;line-height:1.05;letter-spacing:-.03em;margin-top:${l.gap}px}
h1 em{display:block;font-style:normal;color:${t.accent}}
p{font:500 ${l.sub}px/1.4 Mona;color:${t.muted};margin-top:${l.subGap}px;max-width:${l.textWidth - 60}px}
.url{position:absolute;left:${l.pad}px;bottom:${l.top - 8}px;font:500 22px Mona;color:${t.muted};z-index:2}
.frame{position:absolute;left:${l.frameX}px;top:${l.frameY}px;width:${l.frameW}px;padding:${l.framePad}px;border-radius:24px 0 0 24px;background:${frameGradient};box-shadow:0 40px 100px -30px rgba(0,0,0,${t.shadow});z-index:1}
.frame img{display:block;width:100%;border-radius:10px;box-shadow:0 0 0 1px rgba(209,209,209,.14),0 30px 60px -20px rgba(0,0,0,.55),0 10px 24px -10px rgba(0,0,0,.4)}
.term{background:#16171b;border-radius:12px;overflow:hidden;box-shadow:0 0 0 1px rgba(209,209,209,.14),0 30px 60px -20px rgba(0,0,0,.55)}
.term-bar{display:flex;align-items:center;gap:8px;padding:12px 14px;background:#1d1e23;color:#8b8b93;font:13px ui-monospace,Menlo,monospace}
.term-bar b{width:12px;height:12px;border-radius:50%}.term-bar span{margin-left:auto;margin-right:auto;transform:translateX(-30px)}
.term-body{padding:20px 20px 26px;font:13px/1.75 ui-monospace,Menlo,monospace;color:#e4e4e7;white-space:nowrap}
.t-prompt{color:#7fdbca}.t-comment{color:#71717a;margin-top:10px}.t-comment:first-child{margin-top:0}
</style>
<div class="grid"></div><div class="glow"></div>
<div class="copy"><img class="logo" src="${logo}"><h1>${title}</h1>${subtitle ? `<p>${subtitle}</p>` : ''}</div>
${url ? `<div class="url">${url}</div>` : ''}
<div class="frame">${art}</div>`;
}

export const ogLayout = {
  pad: 72,
  top: 72,
  textWidth: 440,
  logo: 44,
  title: 52,
  gap: 70,
  sub: 22,
  subGap: 20,
  frameX: 612,
  frameY: 70,
  frameW: 620,
  framePad: 44,
  glowX: 50,
  glowW: 420,
  glowH: 360,
};

export const bannerLayout = {
  ...ogLayout,
  top: 64,
  title: 48,
  gap: 40,
  textWidth: 600,
  frameX: 760,
  frameY: 56,
  frameW: 540,
  framePad: 38,
  glowX: 62,
};

export const socialPreviewLayout = {
  ...ogLayout,
  pad: 80,
  top: 80,
  frameX: 660,
  frameY: 80,
  frameW: 640,
};
