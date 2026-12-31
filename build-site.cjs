// Preserve authored Chinese profiles. Refresh only the marked catalog and derived files.
const fs=require('node:fs')
const {sources,verify,plants,plantSlug,tagMarkup}=require('./check-site.cjs')
sources()
let html=fs.readFileSync('index.html','utf8')
function insert(key,value){
  const start='<!-- '+key+':start -->',end='<!-- '+key+':end -->'
  const i=html.indexOf(start),j=html.indexOf(end)
  if(i<0||j<i)throw Error(key)
  html=html.slice(0,i+start.length)+'\n'+value+'\n'+html.slice(j)
}
const lichens=plants.filter(p=>p[3]==='地衣').length
insert('total',plants.length-lichens)
html=html.replace(/id="lichen-total">\d+/, 'id="lichen-total">'+lichens)
insert('cards',plants.map(([zh,latin,,type,,,,img,tags])=>
  `<div class="card"><a class="open" href="${plantSlug(latin)}.html"><img loading="lazy" alt="${zh}（${latin}）植物示意图" decoding="async" data-src="${img}"><noscript><img loading="lazy" alt="${zh}（${latin}）植物示意图" src="${img}"></noscript><h3><small>${type}</small>${zh}</h3><i>${latin}</i>${tagMarkup(tags)}</a></div>`
).join('\n'))
fs.writeFileSync('index.html',html)
require('./build-en.cjs')
require('./build-daily.cjs')
verify()
