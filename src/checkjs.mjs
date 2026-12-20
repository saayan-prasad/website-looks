// Checks that every inline script in the built pages parses.
import { readdirSync, readFileSync } from 'node:fs';
import vm from 'node:vm';
let bad = 0;
for (const f of ['index.html', ...readdirSync('looks').filter((x) => x.endsWith('.html')).map((x) => 'looks/' + x)]) {
  const html = readFileSync(f, 'utf8');
  [...html.matchAll(/<script(?![^>]*application\/json)[^>]*>([\s\S]*?)<\/script>/g)].forEach((m, i) => {
    try { new vm.Script(m[1], { filename: f }); } catch (e) { bad++; console.log(f, 'script', i, e.message); }
  });
  [...html.matchAll(/<script type="application\/json"[^>]*>([\s\S]*?)<\/script>/g)].forEach((m) => { try { JSON.parse(m[1]); } catch (e) { bad++; console.log(f, 'json', e.message); } });
}
console.log(bad ? bad + ' broken scripts' : 'All scripts parse.');
process.exitCode = bad ? 1 : 0;
