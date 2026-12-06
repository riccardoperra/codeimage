export const exportCopy = {
  lead: {
    before: '2.0 adds ',
    link: 'Takumi',
    after:
      '. It draws the image in both the web app and the CLI, so one preset gives the same picture in each.',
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
      title: 'The classic export as a fallback.',
      body: 'If Takumi cannot draw a snippet, the classic export draws it instead.',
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
