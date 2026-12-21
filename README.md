# 70 looks for Saayan’s site

Open `index.html` (double-click it, or drag it into a browser). It shows every look as a preview.

Open `tiers.html` for the same looks sorted into tabs: the first tier split into genres (Professional, Serious, Technical, Scenic, Playful), then Second tier and Discarded. In a look opened from there, **h** and **l** stay within its tab and **Esc** returns to it. To move a look to another tier, move its name in `src/tiers.mjs` and rebuild. Stars and notes are shared by both pages.

- Click a preview to open it full size. Inside a look, **h** and **l** (or **←** and **→**) go to the previous and next look, **j** and **k** scroll, **1**, **2**, **3**… jump to the sections in menu order (`nav` in `src/content.mjs`) and then Contact, **Esc** returns to the gallery, and **b** hides or shows the bar and that button for every look (**n** then opens only the note box). The **⌨ nvim bindings** button at the top (**⌨ Keys** on `index.html`) lists the keys and turns them on or off. The bar is only for choosing; it isn’t part of any design.
- **Star** favorites and write notes in the gallery, or inside any look with the ☆ and ✎ buttons in the dark bar (keys **s** and **n**). Both places share the same stars and notes, saved in that browser. **My picks as text** gathers them so you can paste them to Claude.
- **Phone size** shows every preview at phone width. To check a look properly on a phone, open it in the browser’s phone view (Ctrl+Shift+M in Firefox, or F12 then the phone icon in Chrome).

Every look has the same content. Clicking a placeholder (the photo, email, LinkedIn, Codeforces) shows a note saying it comes later. The writing titles are samples. Research and the ML projects are left out on purpose.

## Changing the content

The text lives in one file, `src/content.mjs`. After changing it, rebuild every look with:

```
node src/build.mjs
```

The build also checks each look: no research terms, phone number or ML projects, every menu link has a target, and placeholders appear only where expected.
`node src/checkjs.mjs` checks that each page’s scripts parse, and `node src/contrast.mjs` checks body text contrast.

## Files

- `src/content.mjs`: everything the looks say
- `src/kit.mjs`: shared drawings (bracket, Othello, Minesweeper, pool balls, photo placeholder) and the page wrapper
- `src/looks1.mjs` … `src/looks13.mjs`: the looks, about six at a time (47–69 each name, in their gallery note, the tutorial or write-up they came from; 70 combines two earlier looks)
- `src/tiers.mjs`: which tier each look is in
- `src/build.mjs`: builds `looks/`, the gallery `index.html` and the tiers page `tiers.html`
- `fonts/`: the fonts, downloaded from Google Fonts so everything works offline
