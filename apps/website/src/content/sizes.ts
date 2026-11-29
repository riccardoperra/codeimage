export type SocialSizeId = 'x' | 'linkedin' | 'square' | 'og';

export type SocialSize = {
  readonly id: SocialSizeId;
  readonly label: string;
  readonly width: number;
  readonly height: number;
};

export const socialSizes: Readonly<Record<SocialSizeId, SocialSize>> = {
  x: {id: 'x', label: 'X landscape', width: 1600, height: 900},
  linkedin: {
    id: 'linkedin',
    label: 'LinkedIn portrait',
    width: 1080,
    height: 1350,
  },
  square: {id: 'square', label: 'Square', width: 1080, height: 1080},
  og: {id: 'og', label: 'Open Graph', width: 1200, height: 630},
};
