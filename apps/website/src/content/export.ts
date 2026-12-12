export const exportCopy = {
  lead: {
    before: 'CodeImage uses ',
    link: 'Takumi',
    after:
      ' in the editor and the CLI. Use the same preset in both to match the colors, spacing and type.',
  },
  linkHint: 'opens in a new tab',
  figure:
    'The line return res.json(); twice. Once as pixels, as in a PNG. Once as vector outlines, as in the SVG export. Beside each line, the letter o magnified: a staircase of pixels, and a smooth outline with its anchor points and handles.',
  rows: {pixels: 'PNG', outlines: 'SVG'},
  points: [
    {
      title: 'PNG, JPEG, WebP or SVG.',
      body: 'You can also copy the image to the clipboard.',
    },
    {
      title: 'SVG with text as outlines.',
      body: 'The file opens in Figma, Illustrator or Keynote with no missing fonts, and scales to any size.',
    },
    {
      title: 'Automatic fallback.',
      body: 'If Takumi can’t render a snippet, CodeImage switches to the classic exporter.',
    },
  ],
  formats: {
    label: 'Export formats',
    files: ['PNG', 'JPEG', 'WebP', 'SVG'],
    clipboard: 'Clipboard',
  },
  engine: {
    label: 'Takumi draws the image for both the web app and the CLI',
    source: 'Takumi',
    targets: ['Web app', 'CLI'],
  },
} as const;
