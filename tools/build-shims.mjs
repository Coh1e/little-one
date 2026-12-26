// Build into a NEW directory. Never install or replace live files.
import {mkdirSync, readFileSync, existsSync} from 'node:fs'
import {resolve,join,dirname} from 'node:path'
import {fileURLToPath} from 'node:url'
import {execFileSync} from 'node:child_process'
import assert from 'node:assert/strict'

const [output,compiler='gcc',...names]=process.argv.slice(2)
assert(output,'node tools/build-shims.mjs NEW_DIR [GCC [NAME.exe ...]]')
const src=resolve(dirname(fileURLToPath(import.meta.url)),'../shared')
const entries=JSON.parse(readFileSync(join(src,'shims.json'),'utf8'))
const all=[...entries.map(e=>e.name),'preview.exe']
assert.equal(new Set(all.map(n=>n.toLowerCase())).size,all.length)
for(const name of names) assert(all.includes(name),name)
const selected=name=>!names.length||names.includes(name)
const dir=resolve(output)
const gcc=compiler==='gcc'?compiler:resolve(compiler)
const wide=s=>'L'+JSON.stringify(s)
const flags=['-Os','-s','-Wall','-Wextra','-Wl,--no-insert-timestamp']
assert(!existsSync(dir),'Use a new output directory')
mkdirSync(dir)
for(const e of entries){
  if(!selected(e.name)) continue
  assert(/^[\w+.-]+\.exe$/i.test(e.name))
  assert(/^\.\.\/opt\/(?:[\w+.-]+\/)*[\w+.-]+\.exe$/i.test(e.target)&&!e.target.slice(3).includes('..'))
  const source=['#define ADD_PKG_TARGET '+wide(e.target)]
  if(e.args) source.push('#define ADD_PKG_ARGS '+wide(e.args))
  if(e.variable){
    assert(e.dir)
    source.push('#define ADD_PKG_CONFIG_VAR '+wide(e.variable),'#define ADD_PKG_CONFIG_DIR '+wide(e.dir))
    if(e.cache) source.push('#define ADD_PKG_USE_CACHE')
  }
  source.push('#include "shim.c"','')
  const dest=join(dir,e.name)
  execFileSync(gcc,[...flags,'-x','c','-','-o',dest],{cwd:src,input:source.join('\n'),stdio:['pipe','inherit','inherit']})
  assert(readFileSync(dest).includes(Buffer.from('add-pkg:v1:'+e.target+'\0','utf16le')),e.name)
}
if(selected('preview.exe')) execFileSync(gcc,[...flags,'-municode','preview.c','-o',join(dir,'preview.exe')],{cwd:src,stdio:'inherit'})
console.log('Built '+all.filter(selected).length+' entries in '+dir)
