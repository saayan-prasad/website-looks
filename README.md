# 70 looks for Saayan’s site

Three pages show the same looks (double-click one, or drag it into a browser):

- `first-tier.html` is for friends: the first-tier looks in sections by genre. In a look opened from it, ← and → go through all of them, genre by genre.
- `index.html` is also for friends: the first-tier looks in a different order for each person, with no genres.
- `all.html` shows all 70 looks in number order.
- `tiers.html` sorts them into tabs: the first tier split into genres (Professional, Serious, Technical, Scenic, Playful), then Second tier and Discarded.

Discarded looks are never deleted, only left off the friends’ page. To move a look, move its name in `src/tiers.mjs` and rebuild.

## Rating looks

- Rate a look from 1 to 5 in the top left corner of the look, or on its card. **1** remove, **3** doesn’t float my boat but fine, **5** this could be your website for recruiters. Click the number again to clear it.
- ✎ in the dark bar opens a note. **✕** hides the menu on every look; a small **Show menu** button brings it back.
- **Send my ratings** (**My ratings as text** on the other two pages) gathers the ratings and notes to copy or share. Nothing is sent by itself: everything stays in that browser.
- **⌨ vim bindings** are off by default. When on: **h**/**l** previous and next look, **j**/**k** scroll, **1**–**5** rate, **n** note, **b** hide or show the menu, **Esc** back to the gallery. The ← and → arrows always work.
- In a look, previous, next and Gallery follow the page it was opened from.
- To check a look at phone width, use the browser’s phone view (Ctrl+Shift+M in Firefox, or F12 then the phone icon in Chrome).

These tools are only for choosing; they aren’t part of any design.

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
- `src/friends.mjs`: the short descriptions on the friends’ page
- `src/build.mjs`: builds `looks/` and the three pages
- `fonts/`: the fonts, downloaded from Google Fonts so everything works offline
