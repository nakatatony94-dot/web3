const escapeAttr=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;')
module.exports=function writeMeta({plants,profiles,root,read,save}){
  const records={}
  profiles.forEach((p,i)=>{
    const genus=read(p.id+'.html').match(/<p>[^<>]*?\/\s*([^<>/]+属)\s*\//)?.[1]
    if(!genus)throw Error('Missing genus: '+p.id)
    records[p.latin]=[...plants[i].slice(0,6),p.name,p.alias,p.family,p.leaf,p.type,...plants[i][8],genus]
  })
  save('search-index.js','window.guideNames='+JSON.stringify(records,null,1)+'\n')
  const urls=[]
  for(const prefix of ['','en/']){
    const en=!!prefix,lang=en?'en':'zh-CN'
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
      if(p){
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
