// Local file previews cannot fetch adjacent HTML. Cache only the text before each photo gallery.
const fs=require('node:fs')
process.chdir(__dirname)
const read=f=>fs.readFileSync(f,'utf8')
const {plants,plantSlug}=require('node:vm').runInNewContext(read('plants.js')+';({plants,plantSlug})')
const cache={}
for(const [,latin,,habit] of plants){
  if(habit==='地衣') continue
  const id=plantSlug(latin)
  const body=read(id+'.html').match(/<div><h1>([\s\S]*?)<h2>实拍图集<\/h2>/)?.[1]
  if(!body || /<img|<script|photos\//i.test(body)) throw Error(id)
  cache[id]=body
}
fs.writeFileSync('daily-local.js','window.dailyLocal='+JSON.stringify(cache,null,1)+'\n')
