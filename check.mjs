import {readFileSync, readdirSync} from 'node:fs';
import assert from 'node:assert/strict';
const files = lang => readdirSync(lang).sort();
assert.deepEqual(files('zh'), files('en'));
for (const lang of ['zh','en']) {
  const names = files(lang);
  const index = readFileSync(lang+'/README.md','utf8');
  for (const name of names) {
    const md = readFileSync(lang+'/'+name,'utf8');
    assert.match(name, /^(README|[a-z0-9-]+)\.md$/);
    assert.match(md,/^# /);
    assert.doesNotMatch(md,/local-only|私有来源|待审稿|本地来源记录|translationKey|\.tools[\\/]/i);
    if(name !== 'README.md') assert(index.includes(']('+name+')'),name);
    for (const [,target] of md.matchAll(/\]\(([^)#]+)(?:#[^)]*)?\)/g))
      if(!target.startsWith('https://')) assert(names.includes(target),name+' -> '+target);
  }
}
console.log(files('zh').length-1,'bilingual topics verified');
