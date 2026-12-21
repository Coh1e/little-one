import {readFileSync, readdirSync} from 'node:fs';
import assert from 'node:assert/strict';

const files = lang => readdirSync(lang).sort();
const read = path => readFileSync(path, 'utf8').replaceAll('\r', '');
const names = files('zh');
assert.deepEqual(names, files('en'));
const topics = names.filter(name => name !== 'README.md');

function targets(text) {
  return [...text.matchAll(/\]\(([^)#]+)(?:#[^)]*)?\)/g)]
    .map(match => match[1]).filter(path => !path.startsWith('https://'));
}

function uniqueTargets(text, label) {
  const paths = targets(text);
  assert.equal(new Set(paths).size, paths.length, label + ': duplicate entry');
  return paths.sort();
}

function inspect(lang, trailsHeading, questionsHeading, relatedHeading) {
  const index = read(lang + '/README.md');
  const sections = index.split(/^## /m);
  assert(sections[1]?.startsWith(trailsHeading + '\n'), lang + ': missing trails');
  assert(sections[2]?.startsWith(questionsHeading + '\n'), lang + ': missing questions');
  const trails = uniqueTargets(sections[1], lang + '/trails');
  const questions = uniqueTargets(sections[2], lang + '/questions');
  assert.deepEqual(questions, topics, lang + ': index must list each topic once');
  const links = {};
  for (const name of names) {
    const path = lang + '/' + name;
    const md = read(path);
    assert.match(name, /^(README|[a-z0-9-]+)\.md$/);
    assert.match(md, /^# /);
    assert.doesNotMatch(md, /local-only|私有来源|待审稿|本地来源记录|translationKey|\.tools[\\/]/i);
    const paths = targets(md);
    for (const target of paths) assert(names.includes(target), path + ' -> ' + target);
    if (name === 'README.md') continue;
    // Tutorials may link to the same note at different steps.
    const related = md.split('\n## ' + relatedHeading + '\n')[1];
    links[name] = {
      related: related ? uniqueTargets(related, path) : [],
      all: [...new Set(paths)].sort()
    };
  }
  return {trails, links};
}

assert.deepEqual(inspect('zh', '漫游', '按问题查找', '关联'),
  inspect('en', 'Trails', 'Questions', 'Related'), 'Bilingual link targets differ');
console.log(topics.length, 'bilingual topics verified');
