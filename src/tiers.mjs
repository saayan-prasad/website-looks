// Where each look is, by slug. src/build.mjs turns this into tiers.html, one tab per entry. Move a slug to move a look.
// Entries with first: true are the genres of the first tier.
export default [
  { id: 'professional', title: 'Professional', first: true, slugs: [
    'side-rail', 'product', 'theme-switcher', 'case-study', 'classic-landing',
  ] },
  { id: 'serious', title: 'Serious', first: true, slugs: [
    'letter', 'dictionary', 'quiet-japanese', 'sidenotes',
  ] },
  { id: 'technical', title: 'Technical', first: true, slugs: [
    'blueprint', 'curve', 'contribution-graph',
  ] },
  { id: 'scenic', title: 'Scenic', first: true, slugs: [
    'night-sky', 'dusk-gallery',
  ] },
  { id: 'playful', title: 'Playful', first: true, slugs: [
    'storybook', 'color-bands', 'mid-century', 'trading-card', 'drag-timeline', 'playful', 'riso',
    'thick-lines', 'stickers', 'halftone',
  ] },
  { id: 'second', title: 'Second tier', slugs: [
    'quiet-column', 'bento', 'notebook', 'swiss', 'terminal', 'folder-tabs', 'bracket', 'timeline',
    'one-sentence', 'profile', 'gallery-wall', 'transit-map', 'hills', 'chalkboard', 'docs', 'book',
    'isometric-room', 'three-panes', 'skim-tiles',
  ] },
  { id: 'discarded', title: 'Discarded', slugs: [
    'pool-table', 'front-page', 'index-table', 'paper', 'slides', 'chat', 'big-rows', 'othello-board',
    'arcade', 'desktop', 'code-editor', 'receipt', 'scroll-story', 'periodic-table', 'departures', 'now-page',
    'hats', 'homepage-1999', 'garden', 'work-first', 'cv-page', 'big-type', 'link-in-bio', 'wrapped',
    'command-palette', 'infinite-canvas', 'spreadsheet',
  ] },
];
