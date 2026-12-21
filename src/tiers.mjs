// Where each look is, by slug. src/build.mjs turns this into tiers.html, one tab per entry. Move a slug to move a look.
// Entries with first: true are the genres of the first tier.
export default [
  { id: 'professional', title: 'Professional', first: true, slugs: [
    'side-rail', 'swiss', 'folder-tabs', 'one-sentence', 'gallery-wall', 'product', 'theme-switcher',
    'skim-tiles',
  ] },
  { id: 'serious', title: 'Serious', first: true, slugs: [
    'letter', 'dictionary', 'quiet-japanese', 'sidenotes',
  ] },
  { id: 'technical', title: 'Technical', first: true, slugs: [
    'terminal', 'blueprint', 'curve',
  ] },
  { id: 'scenic', title: 'Scenic', first: true, slugs: [
    'night-sky', 'hills', 'dusk-gallery',
  ] },
  { id: 'playful', title: 'Playful', first: true, slugs: [
    'storybook', 'bracket', 'chalkboard', 'color-bands', 'mid-century', 'trading-card', 'book',
    'drag-timeline', 'isometric-room',
  ] },
  { id: 'second', title: 'Second tier', slugs: [
    'quiet-column', 'bento', 'playful', 'notebook', 'timeline', 'profile', 'riso', 'transit-map',
    'thick-lines', 'docs', 'stickers', 'contribution-graph', 'halftone', 'case-study', 'three-panes',
    'classic-landing',
  ] },
  { id: 'discarded', title: 'Discarded', slugs: [
    'pool-table', 'front-page', 'index-table', 'paper', 'slides', 'chat', 'big-rows', 'othello-board',
    'arcade', 'desktop', 'code-editor', 'receipt', 'scroll-story', 'periodic-table', 'departures', 'now-page',
    'hats', 'homepage-1999', 'garden', 'work-first', 'cv-page', 'big-type', 'link-in-bio', 'wrapped',
    'command-palette', 'infinite-canvas', 'spreadsheet',
  ] },
];
