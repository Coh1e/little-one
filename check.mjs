import assert from 'node:assert/strict'
import {files,topics,read,links,catalog} from './tools/notes.mjs'

const codes = md => [...md.matchAll(/^\x60{3}([^\n]*)\n([^]*?)^\x60{3}\s*$/gm)]
  .map(([,lang,body])=>[lang,body])
function inspect(lang){
  const all=files(lang)
  const notes=topics(lang)
  assert.equal(all.length,notes.length+2)
  assert.equal(read(lang+'/INDEX.md'),catalog(lang),'Stale index: '+lang)
  const graph={}
  for(const file of all){
    const md=read(lang+'/'+file)
    assert.match(file,/^(README|INDEX|[a-z0-9-]+)\.md$/)
    assert.match(md,/^# /)
    assert.doesNotMatch(md,/local-only|私有来源|本地来源记录|\.tools[\\/]/i,lang+'/'+file+': review local material')
    const refs=links(lang,file)
    if(file==='README.md'){
      assert.match(md,lang==='zh'?/^## 漫游$/m:/^## Trails$/m)
      assert(refs.includes(lang+'/INDEX.md'))
    }
    const normalized=refs.map(p=>p.startsWith(lang+'/')?p.substring(3):p).sort()
    const related=md.split(lang==='zh'?'\n## 关联\n':'\n## Related\n')[1]||''
    const targets=[...related.matchAll(/\]\(([^)#]+)(?:#[^)]*)?\)/g)].map(m=>m[1]).filter(t=>!t.startsWith('https://')).sort()
    assert.equal(targets.length,new Set(targets).size,file)
    graph[file]={normalized,targets}
  }
  return graph
}
assert.deepEqual(files('zh'),files('en'))
assert.deepEqual(inspect('zh'),inspect('en'),'Different link targets')
import {createHash} from 'node:crypto'
const digest=(...parts)=>createHash('sha256').update(JSON.stringify(parts)).digest('hex')
const legacyExamples=new Set([
  '722d3f7b6a39ab9a3da983e213e42572c2dfd4a252075c5866866be70a41747e',
  '389e41ca4286f63c5bf34ef4a53c6d86a6227a1dad7efe96e2ba09dd614039c4',
  'b961d472f488afb248feb4f27b2f95e033405dc083c2bc4becc4a0fe64be543d',
  'a6b2b7052f37060f25b998df929bf3e05e5da586dbc146039a01d6e611bf99f9',
  '08209be4d78bf4398fb2ce3c32449aa0b4e89d15706ccbeb920618cfc81c2ebc',
  '2dd03d8ad96fc2a40d1a47b91ed616e82725f7885027b3818e11cff681edd5b3',
  '1beb571247e2d824a91fc8f35b524b1f687948b48b8dcb85941c583cd1d39ffa',
  '501eb2385c6d0d21c6e33472829d1e10bd9c005045f9da1807730e00d03330b4',
  'd43b2407d062fa9949106af9ebdad2fdc9c2025d12f978e873082a99f08475ab',
  'b6958e6474573ae40a0a3d4640d3e5371284c02daa720a9183a2de78ed5e4dc1',
  '10fb6e7c8e9febdb0df9d97271887ea1e28d8814d86086551725df5da20b33ee',
  'f51211b8e0f24e60d465f3e535e11d8c3c12b03225ab56a18130cfe3f2ef0eda',
  '6b82bf7835f46385d97c8d5b57a1f59d017adaf60b2346c4c6d85998e5ab18dc'
])
for(const name of topics('zh')){
  const blocks=lang=>codes(read(lang+'/'+name))
  const zh=blocks('zh'), en=blocks('en')
  assert.deepEqual(zh.map(b=>b[0]),en.map(b=>b[0]),'Code block languages differ: '+name)
  // Existing Penn examples have translated arguments. Pin only those exact pairs.
  for(let i=0;i<zh.length;i++){
    if(zh[i][1]===en[i][1]) continue
    assert(legacyExamples.has(digest(name,i,zh[i],en[i])),'Code mismatch: '+name+' '+i)
  }
}
console.log(topics('zh').length+' bilingual topics verified')
