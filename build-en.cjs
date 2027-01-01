const fs = require('node:fs')
process.chdir(__dirname)
const read = file => fs.readFileSync(file,'utf8')
const save = (file,text) => {
  if (!fs.existsSync(file) || read(file)!==text) fs.writeFileSync(file,text)
}
const {plants,plantSlug}=require('node:vm').runInNewContext(read('plants.js')+';({plants,plantSlug})')
const photoTools=require('./gallery.cjs')
const root='https://cityflora.org/'
const names={'竹类':'Bamboo','藤本':'Climber','地衣':'Lichen','地衣体观赏':'Thallus','乔木':'Tree','灌木':'Shrub','草本':'Herb','赏花植物':'Flowers','赏叶植物':'Foliage','赏果植物':'Fruit'}
const labels=['Flowers','Foliage','Fruit']
const translations=require('./plants-en.js')
for(const [,latin] of plants){
  const p=translations[latin]
  if(!p?.name || !p.family || !p.leaf || !p.intro || !p.area || !p.alias ||
     !p.features?.length || p.viewing?.length!==(p.leaf==='No true leaves'?1:3)){
    throw Error('Missing English profile data for '+latin)
  }
}
const profiles=plants.map(([zh,latin,,type,,aliases,,img,tags])=>{
  const en=translations[latin]
  return {...en,latin,zh,type:names[type],aliases,img,tags,id:plantSlug(latin)}
})
const lichens=profiles.filter(p=>p.type==='Lichen').length
const countLabel=(profiles.length-lichens)+' plants and '+lichens+' '+(lichens===1?'lichen':'lichens')
const lang=(en,id)=>'<span class="language">'+(en?
  '<a lang="zh-CN" href="../'+id+'.html">中文</a> <b>EN</b>':
  '<b>中文</b> <a lang="en" href="en/'+id+'.html">EN</a>')+'</span>'
const alternates=slug=>'<link rel="alternate" hreflang="zh-CN" href="'+root+slug+'"><link rel="alternate" hreflang="en" href="'+root+'en/'+slug+'">'
const links={ 'plants.ces.ncsu.edu':'NC State Extension','www.iplant.cn':'iPlant China','www.gdaas.cn':'Guangdong Academy of Agricultural Sciences','www.htu.edu.cn':'Henan Normal University' }
const icons=prefix=>['rel="icon" sizes="16x16 32x32 48x48" href="'+prefix+'favicon.ico"',
  'rel="icon" type="image/svg+xml" sizes="any" href="'+prefix+'favicon.svg"',
  'rel="apple-touch-icon" sizes="180x180" href="'+prefix+'apple-touch-icon.png"']
  .map(attrs=>'<link '+attrs+'>').join('\n')
function header(id,title,desc,entity){
  const slug=id==='index'?'':id,url=root+'en/'+slug
  let cn=read(id+'.html')
  if(!cn.includes('class="language"')){
    cn=cn.replace('<title>',alternates(slug)+'\n<title>')
      .replace('</div></header>',lang(false,id)+'</div></header><script defer src="i18n.js"></script>')
  }
  if(!cn.includes('href="favicon.svg"')) cn=cn.replace('<title>',icons('')+'\n<title>')
  save(id+'.html',cn)
  const json={'@context':'https://schema.org','@type':slug?'WebPage':'CollectionPage',url,name:title,description:desc,inLanguage:'en',mainEntity:entity}
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
${icons('../')}
<title>${title}</title><meta name="description" content="${desc}">
<link rel="canonical" href="${url}">${alternates(slug)}
<script type="application/ld+json">${JSON.stringify(json)}</script>
<link rel="stylesheet" href="../style.css"><script defer src="../i18n.js"></script></head>
<body class="english ${slug?'profile':''}"><header><div class="wrap">
<a href="index.html" class="brand">${read('index.html').match(/<svg .*?<\/svg>/)[0]}City Flora</a>
${slug?'<a href="index.html">← Guide</a>':'<nav>'+['Guide','Identify','Features','Seasons','Landscape','Favorites'].map((t,i)=>'<button'+(i?'':' class="on"')+'>'+t+'</button>').join('')+'</nav><button id="about">About</button>'}
${lang(true,id)}</div></header>`
}
const tags=p=>'<span class="tags">'+p.tags.map(t=>'<span data-tag="'+t+'">'+names[t]+'</span>').join('')+'</span>'
function viewingNote(id){
  const region={"nymphaea-nouchali":"Cultivated plants in the Yangtze region","corypha-umbraculifera":"Tropical gardens","areca-catechu":"Hainan","borassus-flabellifer":"Tropical South Asia","crinum-asiaticum":"Southern China","curcuma-longa":"Southern China","musella-lasiocarpa":"Yunnan","santalum-album":"Southern China","aquilaria-sinensis":"Southern China","saraca-asoca":"South Asia","shorea-robusta":"South Asia","epiphyllum-oxypetalum":"Potted plants in the Yangtze region"}[id]
  if(region)return '<p class="viewing-note">'+region+'. Timing varies with climate and growing conditions.</p>'
  if(['phyllostachys-edulis','phyllostachys-nigra','bambusa-multiplex-fernleaf','bambusa-ventricosa'].includes(id))return '<p class="viewing-note">'+(id==='phyllostachys-edulis'?'Look for spring shoots from March to May.':'Look for foliage and culm features year-round, under cover where winters are cold.')+'</p>'
  if(id==='monstera-deliciosa')return '<p class="viewing-note">Indoor plants are grown for foliage. Flowering and fruiting times refer to mature plants in warm climates.</p>'
  const note=read(id+'.html').match(/class="viewing-note">(.*?)<\/p>/)?.[1]
  if(!note)return ''
  const regions=[
    ['西北地区河滩','River flats and sandy habitats of northwestern China.'],
    ['昆明地区','Viewing times for Kunming. Weather and elevation can shift these dates.'],
    ['北方或冷凉山地','Timing for northern China or cool mountain sites. Conditions in the Yangtze lowlands vary.'],
    ['华南','Warm southern China. Outdoor timing is unreliable in the Yangtze basin.'],
    ['西北','Desert poplar forests in northwestern China.'],
    ['地中海','Mediterranean conditions. Cone maturity varies by site.'],
    ['按长江流域越冬','Container plants overwintered under protection in the Yangtze basin. Indoor plants may not fruit.'],
    ['花期参考日本','Flowering times in Japan. Local plantings may differ.'],
    ['按长江流域温暖','Warm indoor or greenhouse conditions. Light and temperature affect flowering.'],
    ['月份为北美','Typical seasons in the native North American range. Timing varies with altitude and tree age.'],
    ['花果期参考莫','Native Mojave Desert conditions. Greenhouse plants may not flower.'],
    ['月份参考巴西','Native Brazilian range. Flowering and fruiting vary in greenhouses.'],
    ['长江流域以观叶为主。','Grown mainly for foliage in the Yangtze basin. In warm cities such as Shenzhen, figs can appear year-round.'],
    ['长江流域以观叶为主，','Cold winters in the Yangtze basin may prevent flowering and fruiting.']
  ]
  const message=regions.find(([prefix])=>note.startsWith(prefix))?.[1] || 'Typical viewing times in the Yangtze basin. Weather, elevation and cultivar can shift these dates.'
  return '<p class="viewing-note">'+message+'</p>'
}
const foot='<footer>City Flora · <a href="index.html">English guide</a> · <a lang="zh-CN" href="../index.html?lang=zh">完整中文图鉴</a></footer></body></html>'
fs.mkdirSync('en',{recursive:true})
let cards=''
const recommendations=require('./related.cjs')(profiles,plants,read)
for(const p of profiles){
  const {id,latin,name,zh,img}=p
  const [zhRelated,enRelated]=recommendations(p)
  const original=read(id+'.html')
  const updated=original.replace(/(?:<div class="related">[\s\S]*?)?<h2>参考资料<\/h2>/,()=>zhRelated+'<h2>参考资料</h2>')
  if(!updated.includes(zhRelated))throw Error('Missing references heading: '+id)
  save(id+'.html',updated)
  const compareId=read(id+'.html').match(/<a href="([a-z0-9-]+)\.html">对照观察/)?.[1]
  const related=compareId && profiles.find(item=>item.id===compareId)
  const comparison=related?'<p><a href="'+related.id+'.html">Compare with '+related.name+'</a></p>':''
  const head=header(id,name+' ('+latin+') | City Flora',p.intro,{'@type':'Taxon',name:latin,alternateName:[name,zh,p.alias],image:root+img})
  const refs=[...read(id+'.html').split('<h2>参考资料</h2>').pop().matchAll(/href="(https:[^"]+)"/g)].map(([,url])=>'<a href="'+url+'">'+(links[new URL(url).hostname]||new URL(url).hostname)+'</a>').join(' · ')
  const gallery=photoTools.markup(id,name,photoTools.list(id),true)
  const lichen=p.type==='Lichen'
  const conifer=['Pinaceae','Cupressaceae','Sciadopityaceae'].includes(p.family)
  const times=id==='adiantum-japonicum'?'<dl class="viewing-times">'+p.viewing.map((v,i)=>'<div data-tag="'+['新叶','赏叶植物','孢子囊群'][i]+'"><dt>'+['New fronds','Foliage','Spore clusters'][i]+'</dt><dd>'+v+'</dd></div>').join('')+'</dl>':lichen?'<p>'+p.viewing[0]+'</p>':'<dl class="viewing-times">'+p.viewing.map((v,i)=>'<div data-tag="'+['赏花植物','赏叶植物','赏果植物'][i]+'"><dt>'+(['torreya-grandis','nageia-nagi'].includes(id)?['Pollen cones','Foliage','Seeds'][i]:id==='cycas-revoluta'?['Reproductive structures','Foliage','Seeds'][i]:['cunninghamia-lanceolata','juniperus-chinensis-kaizuka','pinus-parviflora','pinus-densiflora','chamaecyparis-obtusa','sciadopitys-verticillata','abies-firma'].includes(id)&&i===0?'Pollen cones':i===2&&id==='ginkgo-biloba'?'Seeds':conifer&&i===2?'Cones':labels[i])+'</dt><dd>'+v+'</dd></div>').join('')+'</dl>'
  const body=`<i lang="la">${latin}</i>${tags(p)}<p>${p.family} · ${latin.split(' ')[0]} · ${p.type}<br>Other name · ${p.alias}</p>
<h2>${lichen?'Lichen biology':'Botanical description'}</h2><p>${p.intro}</p>
<h2>How to identify it</h2><ul>${p.features.map(f=>'<li>'+f+'</li>').join('')}</ul>${comparison}
<h2>When to look</h2>${times}${viewingNote(id)}
<h2>Distribution and habitat</h2><p>${p.area}</p>`
  save('en/'+id+'.html',head+`<main class="wrap"><aside><img src="../${img}" alt="${name} illustration">AI illustration for reference</aside>
<div><h1>${name} <small lang="zh-CN">${zh}</small></h1>${body}
<h2>Field photographs</h2>${gallery}
${enRelated}<h2>References</h2>${refs}</div></main>`+foot)
  cards+=`<div class="card" data-latin="${latin}" data-search="${p.alias} ${p.aliases}" data-family="${p.family}" data-type="${p.type}" data-leaf="${p.leaf}"><a class="open" href="${id}.html"><img loading="lazy" decoding="async" data-src="../${img}" alt="${name}"><noscript><img loading="lazy" src="../${img}" alt="${name}"></noscript><h3><small>${p.type}</small>${name} <span lang="zh-CN">${zh}</span></h3><i>${latin}</i>${tags(p)}</a><template><h3>${name} <span lang="zh-CN">${zh}</span></h3>${body.replaceAll('<h2>','<h4>').replaceAll('</h2>','</h4>')}<a class="daily-link" href="${id}.html">Full profile →</a></template></div>\n`
}
const home=header('index','City Flora | An illustrated guide to urban plants','Identify plants in city gardens and streets by their leaves, flowers and fruit. Explore the seasons of the Yangtze basin.',{'@type':'ItemList',numberOfItems:profiles.length,itemListElement:profiles.map((p,i)=>({'@type':'ListItem',position:i+1,name:p.name,url:root+'en/'+p.id}))})
save('en/index.html',home+`
<section class="hero"><div class="wrap">
<div class="collection-total"><strong>${profiles.length-lichens}</strong> plants · <strong>${lichens}</strong> lichen</div>
<h1>City Flora <span lang="zh-CN">城市植物图鉴</span></h1>
<p>Discover the plants along city streets and garden paths.</p>
<form role="search"><input type="search" aria-label="Search plants" placeholder="English, Chinese or scientific name"><button>Search</button></form>
<div class="hero-contact">Submissions &amp; Contact <a href="mailto:contact@cityflora.org">contact@cityflora.org</a></div></div></section>
<main class="wrap">
<div id="daily" hidden><div class="daily-heading"><h2>Plant of the Day</h2><time></time></div><div class="daily-layout"><a class="daily-art"></a><div class="daily-copy"></div></div></div>
<div class="row"><h2>Plant guide</h2><span id="count" aria-live="polite"></span><select aria-label="Sort"><option>Default</option><option>Name</option><option>Family</option></select></div>
<p class="scope"><a href="../index.html?lang=zh">Browse all ${plants.length} entries in Chinese →</a></p>
<div id="types"></div><div id="leaves"></div><div id="calendar" hidden><div id="seasons"></div><div id="months"></div><p>Seasonal guide for the Yangtze basin.</p></div><div id="ornamental"></div>
<noscript><style>#grid img[data-src]{display:none}</style></noscript><div id="grid">${cards}</div><div id="empty" hidden><p>No matching English profiles.</p><button>Show all plants</button></div></main>
<dialog aria-labelledby="title"><button id="close" aria-label="Close">×</button><article><h2 id="title">About City Flora</h2><p>Explore urban plants through botanical illustrations and field notes. The collection includes ${countLabel}. Illustrations are AI-generated and intended as a guide.</p><p>Favorites are shared with the Chinese guide in this browser.</p></article></dialog>
<script src="../seasons.js"></script><script src="../search-index.js"></script><script src="../search.js"></script><script src="../home-controls.js"></script><script src="guide.js"></script>`+foot)
require('./site-meta.cjs')({plants,profiles,root,read,save})
