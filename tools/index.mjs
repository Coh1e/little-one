import {root,catalog,read} from './notes.mjs'
import {writeFileSync,existsSync} from 'node:fs'
import {join} from 'node:path'
for(const lang of ['zh','en']){
  const path = join(root,lang,'INDEX.md')
  const body = catalog(lang)
  if(!existsSync(path)||read(path)!==body) writeFileSync(path,body)
}
