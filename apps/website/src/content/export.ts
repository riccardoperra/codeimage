export const exportCopy = {
  lead: {
    before: '2.0 adds ',
    link: 'Takumi',
    after:
      ', a new export engine. The same engine draws the image in the web app and in the CLI, so a preset gives the same picture in both places.',
  },
  linkHint: 'opens in a new tab',
  figure:
    'The line return res.json(); twice. Once as pixels, as in a PNG. Once as vector outlines, as in the SVG export. Beside each line, the letter o magnified: a staircase of pixels, and a smooth outline with its anchor points and handles.',
  rows: {pixels: 'PNG', outlines: 'SVG'},
  points: [
    {
      title: 'PNG, JPEG, WebP or SVG.',
      body: 'Or copy the image straight to the clipboard.',
    },
    {
      title: 'SVG with real outlines.',
      body: 'Text is exported as vector paths, so the file opens in Figma, Illustrator or Keynote with no missing fonts and scales to any size.',
    },
    {
      title: 'A safety net.',
      body: 'If Takumi cannot draw a snippet, the classic export takes over.',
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
