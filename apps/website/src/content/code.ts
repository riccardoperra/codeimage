export type TokenKind =
  | 'keyword'
  | 'string'
  | 'number'
  | 'function'
  | 'type'
  | 'tag'
  | 'attribute'
  | 'property'
  | 'comment'
  | 'punctuation'
  | 'plain';

export type Token = {readonly text: string; readonly kind: TokenKind};

export type CodeLine = readonly Token[];

export type Snippet = {
  readonly name: string;
  readonly language: string;
  readonly lines: readonly CodeLine[];
};

export type LineMark = 'added' | 'removed' | 'highlight' | 'focus';

export type LineMarks = Readonly<Partial<Record<number, LineMark>>>;

export type BandMark = Exclude<LineMark, 'focus'>;

export type BandMarks = Readonly<Partial<Record<number, BandMark>>>;

export type WindowStyle = 'card' | 'editor' | 'terminal';

export type Surface = 'solid' | 'wash';

export type Border = 'none' | 'hairline';
