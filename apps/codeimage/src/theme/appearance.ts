export const COLOUR_MODES = [
  {id: 'dark', name: 'editor.dark', hint: 'editor.darkHint'},
  {id: 'obsidian', name: 'editor.obsidian', hint: 'editor.obsidianHint'},
  {id: 'light', name: 'editor.light', hint: 'editor.lightHint'},
  {id: 'system', name: 'editor.system', hint: 'editor.systemHint'},
] as const;

export type ColourModeId = (typeof COLOUR_MODES)[number]['id'];
