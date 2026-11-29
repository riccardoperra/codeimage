import {cliPackage} from '~/core/constants';
import type {RichText} from './richText';

export type FaqEntry = {
  readonly id: string;
  readonly question: string;
  readonly answer: RichText;
};

export const faqEntries: readonly FaqEntry[] = [
  {
    id: 'free',
    question: 'Is it free?',
    answer: ['Yes. CodeImage is MIT licensed and free to use.'],
  },
  {
    id: 'account',
    question: 'Do I need an account?',
    answer: [
      'No. You can edit and export without one. An account only adds saved snippets.',
    ],
  },
  {
    id: 'export',
    question: 'What can I export?',
    answer: ['PNG, JPEG, WebP and SVG images, and GIF or MP4 animations.'],
  },
  {
    id: 'automate',
    question: 'Can I automate it?',
    answer: [
      'The ',
      {code: 'codeimage'},
      ' command renders the same images in Node, for CI and docs builds. Run it with ',
      {code: `pnpm dlx ${cliPackage}`},
      '.',
    ],
  },
];

export function plainText(text: RichText): string {
  return text
    .map(part => (typeof part === 'string' ? part : part.code))
    .join('');
}

export const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqEntries.map(entry => ({
    '@type': 'Question',
    name: entry.question,
    acceptedAnswer: {'@type': 'Answer', text: plainText(entry.answer)},
  })),
} as const;
