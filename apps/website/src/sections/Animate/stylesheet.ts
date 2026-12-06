const sheets = import.meta.glob<string>('./*.module.css', {
  query: '?inline',
  import: 'default',
  eager: true,
});

export function sectionStylesheet(keyframes: string): string {
  return [...Object.values(sheets), keyframes].join('\n');
}
