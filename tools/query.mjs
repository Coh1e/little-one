import {DatabaseSync} from 'node:sqlite'
import {topics,read,links} from './notes.mjs'
const [lang,mode,...parts]=process.argv.slice(2)
const term=parts.join(' ').trim()
if(!['zh','en'].includes(lang)||!['get','find','in','out'].includes(mode)||!term)
  throw Error('node tools/query.mjs zh|en get|find|in|out <topic or text>')
// Rebuild from the current checkout. No persistent cache or write access required.
const db=new DatabaseSync(':memory:')
db.exec('CREATE TABLE notes(id TEXT PRIMARY KEY,body TEXT); CREATE TABLE edges(src TEXT,dst TEXT,PRIMARY KEY(src,dst)); CREATE INDEX incoming ON edges(dst,src)')
const note=db.prepare('INSERT INTO notes VALUES(?,?)')
const edge=db.prepare('INSERT INTO edges VALUES(?,?)')
for(const file of topics(lang)){
  const id=lang+'/'+file
  note.run(id,read(id))
  for(const link of links(lang,file)) edge.run(id,link)
}
const id=lang+'/'+term.replace(/\.md$/,'')+'.md'
if(mode==='find'){
  const q=term.toLowerCase()
  for(const {id,body} of db.prepare('SELECT * FROM notes ORDER BY id').all()){
    const lines=body.split('\n')
    const line=lines.findIndex(s=>s.toLowerCase().includes(q))
    if(line>=0||id.includes(q)) console.log(id+':'+(Math.max(0,line)+1),lines[Math.max(0,line)])
  }
}else if(mode==='get'){
  const row=db.prepare('SELECT body FROM notes WHERE id=?').get(id)
  if(row) console.log(id+'\n'+row.body)
  else process.exitCode=1
}else{
  const sql=mode==='in'?'SELECT src AS path FROM edges WHERE dst=? ORDER BY src':'SELECT dst AS path FROM edges WHERE src=? ORDER BY dst'
  for(const {path} of db.prepare(sql).all(id)) console.log(path)
}
db.close()
