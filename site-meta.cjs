const escapeAttr=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;')
const {labels,uses}=require('./landscape.cjs')
const keys=new Map(Object.entries(labels).map(([key,[zh]])=>[zh,key]))
function landscapeBlock(codes,en){
  if(codes===null)return ''
  const title=en?'Landscape uses':'园林应用'
  const links=[...codes].map(key=>'<a href="index.html?use='+key+'#landscape">'+labels[key][Number(en)]+'</a>')
  const note=en?'Primarily recorded as a wild plant, not recommended for routine planting.':'以野生植物识别为主，不建议作为常规园林植物栽植。'
  return '<div class="landscape-profile"><h2>'+title+'</h2>'+(links.length?links.join(' '):'<p>'+note+'</p>')+'</div>'
}
module.exports=function writeMeta({plants,profiles,root,read,save}){
  const records={},codes={}
  if(Object.keys(uses).length!==profiles.length)throw Error('请同步更新 landscape.cjs 园林应用')
  profiles.forEach((p,i)=>{
    const genus=read(p.id+'.html').match(/<p>[^<>]*?\/\s*([^<>/]+属)\s*\//)?.[1]
    if(!genus)throw Error('Missing genus: '+p.id)
    const tags=uses[p.latin]
    if(p.type==='Lichen'?tags!==null:!Array.isArray(tags)||tags.some(t=>!keys.has(t))||new Set(tags).size!==tags.length)
      throw Error('园林应用分类缺失或无效 '+p.latin)
    codes[p.latin]=tags===null?null:tags.map(t=>keys.get(t)).join('')
    const terms=(tags||[]).flatMap(t=>labels[keys.get(t)])
    records[p.latin]=[...plants[i].slice(0,6),p.name,p.alias,p.family,p.leaf,p.type,...plants[i][8],...terms,genus]
  })
  save('search-index.js','window.landscapeIndex='+JSON.stringify({labels,codes})+';\nwindow.guideNames='+JSON.stringify(records,null,1)+'\n')
  const urls=[]
  for(const prefix of ['','en/']){
    const en=!!prefix,lang=en?'en':'zh-CN'
    const novel=require('./build-red-chamber.cjs')(profiles,save,root,prefix)
    const buddhist=require('./build-buddhist-plants.cjs')(profiles,save,root,prefix)
    const foliage=require('./build-foliage.cjs')(profiles,save,root,prefix)
    const native=require('./build-foliage.cjs')(profiles,save,root,prefix,'native')
    const garden=require('./build-foliage.cjs')(profiles,save,root,prefix,'garden')
    urls.push(novel.url,buddhist.url,...foliage.urls,...native.urls,...garden.urls)
    for(const p of [null,...profiles]){
      const id=p?.id||'index',slug=p?.id||''
      const file=prefix+id+'.html',url=root+prefix+slug
      urls.push(url)
      let html=read(file).replace(/<!-- share:start -->[\s\S]*?<!-- share:end -->\r?\n?/g,'')
      const schema=/<script type="application\/ld\+json">([\s\S]*?)<\/script>/
      const json=JSON.parse(html.match(schema)[1])
      json.url=url
      json.inLanguage=lang
      json.image=root+(p?.img||'hero.jpg')
      json.isPartOf={'@type':'WebSite',name:'City Flora',url:root}
      if(p){
        const entity=json.mainEntity
        entity.alternateName=[...new Set([p.zh,p.name,p.alias,...p.aliases.split(' ')].filter(Boolean))]
        entity.image=json.image
        entity.taxonRank=p.latin.endsWith(' Group')?'cultivar group':p.latin.includes("'")?'cultivar':p.latin.includes(' var. ')?'variety':p.latin.includes(' f. ')?'form':'species'
        entity.parentTaxon={'@type':'Taxon',name:p.latin.split(' ')[0],taxonRank:'genus'}
      }else{
        json.mainEntity={'@type':'ItemList',numberOfItems:profiles.length,itemListElement:profiles.map((item,i)=>({
          '@type':'ListItem',position:i+1,name:en?item.name:item.zh,url:root+prefix+item.id
        }))}
      }
      const og={'og:type':'website','og:site_name':'City Flora','og:title':json.name,'og:description':json.description,
        'og:url':url,'og:image':json.image,'og:image:alt':p?(en?p.name+' botanical illustration':p.zh+'植物示意图'):json.name,
        'og:locale':en?'en_US':'zh_CN','og:locale:alternate':en?'zh_CN':'en_US'}
      const meta=Object.entries(og).map(([key,value])=>'<meta property="'+key+'" content="'+escapeAttr(value)+'">').join('\n')
      const block=['<!-- share:start -->','<link rel="alternate" hreflang="x-default" href="'+root+slug+'">',
        meta,'<meta name="twitter:card" content="summary_large_image">','<!-- share:end -->'].join('\n')
      html=html.replace(schema,()=>block+'\n<script type="application/ld+json">'+JSON.stringify(json).replaceAll('<','\\u003c')+'</script>')
      if(!p){
        html=html.replace(/<a class="novel-entry"[\s\S]*?<\/a>/g,'')
          .replaceAll('<hr class="topic-divider">','')
          .replace(/<div id="(?:foliage|native|garden)">[\s\S]*?<\/div>/g,'')
          .replace('<div class="row">',()=>[novel.banner,buddhist.banner,foliage.banner,native.banner,garden.banner].join('<hr class="topic-divider">')+'<div class="row">')
      }else{
        html=html.replace(/<div class="(?:novel-links|landscape-profile)">[\s\S]*?<\/div>/g,'')
          .replace('<div class="related">',()=>landscapeBlock(codes[p.latin],en)+novel.links(p.id)+buddhist.links(p.id)+foliage.links(p.id)+native.links(p.id)+garden.links(p.id)+'<div class="related">')
        const zhIntro=read(id+'.html').match(/<h2>[^<]*介绍<\/h2><p>(.*?)<\/p>/)?.[1]
        if(!zhIntro)throw Error('Missing introduction: '+id)
        html=html.replace(/<script defer src="(?:\.\.\/|en\/)?media\.js" data-card="[^"]*"><\/script>/g,'')
          .replace('</body>',()=>mediaScript(p,zhIntro,url,en?'../':'')+'</body>')
      }
      save(file,html)
    }
  }
  save('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+
    urls.map(url=>'  <url><loc>'+url+'</loc></url>').join('\n')+'\n</urlset>\n')
}
const QRCode=require('./vendor/QRCode')
function mediaScript(p,zhIntro,url,prefix){
  const qr=new QRCode(-1,0) // automatic version, medium error correction
  qr.addData(url)
  qr.make()
  const bits=Buffer.alloc(Math.ceil(qr.moduleCount**2/8))
  qr.modules.flat().forEach((on,i)=>{if(on)bits[i>>3]|=1<<(i%8)})
  const {zh,name,latin,id,intro}=p
  const data={zh,name,latin,id,intro,zhIntro,size:qr.moduleCount,code:bits.toString('base64')}
  return '<script defer src="'+prefix+'media.js" data-card="'+escapeAttr(JSON.stringify(data))+'"></script>'
}
