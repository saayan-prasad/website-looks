// Which tier each look is in, by slug. src/build.mjs turns this into tiers.html. Move a slug to move a look.
export default [
  { id: 'first', title: 'First tier', slugs: [
    'quiet-column', 'side-rail', 'storybook', 'bento', 'playful', 'notebook', 'swiss', 'terminal', 'letter',
    'folder-tabs', 'bracket', 'timeline', 'one-sentence', 'profile', 'blueprint', 'night-sky', 'riso',
    'gallery-wall', 'transit-map', 'hills', 'thick-lines', 'product', 'dictionary', 'chalkboard',
    'color-bands', 'curve', 'quiet-japanese', 'docs', 'trading-card', 'book', 'theme-switcher', 'stickers',
    'contribution-graph', 'drag-timeline', 'halftone', 'case-study', 'isometric-room', 'three-panes',
    'sidenotes', 'classic-landing', 'skim-tiles', 'dusk-gallery',
  ] },
  { id: 'second', title: 'Second tier', slugs: [
    'mid-century', 'arcade', 'desktop', 'receipt',
  ] },
  { id: 'discarded', title: 'Discarded', slugs: [
    'pool-table', 'front-page', 'index-table', 'paper', 'slides', 'chat', 'big-rows', 'othello-board',
    'code-editor', 'scroll-story', 'periodic-table', 'departures', 'now-page', 'hats', 'homepage-1999',
    'garden', 'work-first', 'cv-page', 'big-type', 'link-in-bio', 'wrapped', 'command-palette',
    'infinite-canvas', 'spreadsheet',
  ] },
];
