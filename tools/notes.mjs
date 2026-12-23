import {readFileSync,readdirSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {dirname,resolve,relative,sep} from 'node:path'

export const root = dirname(dirname(fileURLToPath(import.meta.url)))
export const read = path => readFileSync(resolve(root,path),'utf8').replace(/\r\n/g,'\n')
export const files = lang => readdirSync(resolve(root,lang)).sort()
export const topics = lang => files(lang).filter(f=>!['README.md','INDEX.md'].includes(f))
export function catalog(lang){
  const lines = topics(lang).map(file=>{
    const title = read(lang+'/'+file).match(/^# (.+)$/m)?.[1]
    if (!title) throw Error('Missing title: '+file)
    return '- ['+title.replace(/[[\]]/g,'\\$&')+']('+file+')'
  })
  return (lang==='zh'?'# 全部问题\n\n[返回图景](README.md)':'# All questions\n\n[Back to trails](README.md)')+'\n\n'+lines.join('\n')+'\n'
}
export function links(lang,file){
  const result = new Set()
  const md = read(lang+'/'+file).replace(/^\x60{3}[^\n]*\n[^]*?^\x60{3}\s*$/gm,'')
  for(const [,href] of md.matchAll(/\]\(([^)#\n]+)(?:#[^)]*)?\)/g)){
    if (/^https:\/\//.test(href)) continue
    const path = resolve(root,lang,decodeURIComponent(href))
    const key = relative(root,path).split(sep).join('/')
    if (!/^(zh|en|shared)\//.test(key) || !files(dirname(key)).includes(key.split('/').at(-1)))
      throw Error(file+' -> '+href)
    result.add(key)
  }
  return [...result].sort()
}
