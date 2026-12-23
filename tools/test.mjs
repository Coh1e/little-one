import {strict as assert} from 'node:assert'
import {mkdtempSync,cpSync,readFileSync,writeFileSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {spawnSync} from 'node:child_process'
import {root} from './notes.mjs'

const dir=mkdtempSync(join(tmpdir(),'wiki-test-'))
function run(script,args=[],ok=true){
  const r=spawnSync(process.execPath,[script,...args],{cwd:dir,encoding:'utf8'})
  if(ok) assert.equal(r.status,0,r.stderr)
  else assert.equal(r.status,1,r.stderr)
  return r.stdout
}
const query=(...args)=>run('tools/query.mjs',args)
function reject(path,change,reason){
  const dest=join(dir,path), original=readFileSync(dest,'utf8')
  try{
    writeFileSync(dest,change(original))
    const r=spawnSync(process.execPath,['check.mjs'],{cwd:dir,encoding:'utf8'})
    assert.equal(r.status,1)
    assert.match(r.stderr,reason)
  } finally {writeFileSync(dest,original)}
}
try {
  for(const name of ['zh','en','tools','shared','check.mjs'])
    cpSync(join(root,name),join(dir,name),{recursive:true})
  run('check.mjs')
  const sample=join(dir,'zh/README.md')
  const original=readFileSync(sample,'utf8')
  try {
    writeFileSync(sample,original+'\n待审稿使用 translationKey。\n')
    run('check.mjs')
  } finally {writeFileSync(sample,original)}
  reject('zh/README.md',s=>s+'\n<!-- local-only -->\n',/zh\/README.md: review local material/)
  reject('en/portable-home.md',s=>s+'\n<!--LOCAL-ONLY-->\n',/en\/portable-home.md: review local material/)
  for(const term of ['local-only','私有来源','本地来源记录','.tools/review/', '.tools\\review\\'])
    reject('zh/README.md',s=>s+'\n'+term+'\n',/review local material/)
  const before=readFileSync(join(dir,'zh/INDEX.md'),'utf8')
  run('tools/index.mjs')
  assert.equal(readFileSync(join(dir,'zh/INDEX.md'),'utf8'),before)
  assert.match(query('zh','find','按键'),/terminal-file-intent/)
  assert.match(query('en','get','portable-home'),/fresh terminal/)
  assert.match(query('zh','in','portable-home'),/zh\/command-shim/)
  assert.match(query('en','out','command-shim'),/shared\/shim.c/)
  assert.equal(query('zh','find','xyz-absent-phi-123'),'')
  reject('zh/INDEX.md',s=>s+'stale',/Stale index/)
  reject('en/command-shim.md',s=>s.replace('shared/shim.c','shared/missing.c'),/missing.c/)
  reject('en/command-shim.md',s=>s+'\n'+String.fromCharCode(96).repeat(3)+'c\nint x;\n'+String.fromCharCode(96).repeat(3)+'\n',/Code block languages differ/)
  run('check.mjs')
  console.log('Index, lookup, graph, missing links and code parity passed')
} finally {
  rmSync(dir,{recursive:true,force:true})
}
