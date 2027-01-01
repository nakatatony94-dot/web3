module.exports=function(profiles,save,root,prefix,section='foliage'){
  const native=section==='native'
  const garden=section==='garden', grouped=native||garden
  const sets=require('./'+section+'.cjs')
  const en=!!prefix,up=en?'../':'',lang=en?'en':'zh-CN',t=(a,b)=>en?b:a
  const plants=new Map(profiles.map(p=>[p.zh,p])),urls=[],back=new Map()
  const titles=garden?{jiangnan:t('江南园林植物','Plants of Jiangnan Gardens'),japanese:t('日本庭院植物','Plants of Japanese Gardens')}:native?{jiangnan:t('中国江南乡土植物','Native Plants of Jiangnan'),south:t('中国华南乡土植物','Native Plants of South China')}:{yellow:t('秋冬黄叶观赏','Golden Foliage'),red:t('秋冬红叶观赏','Red Foliage')}
  const file=k=>k+'-'+section+'.html'
  const month=n=>en?'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ')[n-1]:n+'月'
  const banners=Object.entries(sets).map(([key,groups])=>{
    const gold=key==='yellow',other=Object.keys(sets).find(k=>k!==key),title=titles[key]
    const slug=key+'-'+section,url=root+prefix+slug,art=slug+'.jpg'
    urls.push(url)
    const jiangnan=key==='jiangnan'
    const desc=garden?(jiangnan?t('从粉墙前的竹影走到曲池边，看垂柳如何掩映水面，紫藤如何沿长廊垂下。','Follow bamboo shadows along white walls to a winding pond. Look for willows framing the water and wisteria hanging over the walkway.'):t('沿踏石走入茶庭，从松枝的轮廓看到脚边的隈笹，再循水声寻找花菖蒲。','Follow stepping stones into a tea garden. Trace the outlines of pines, look down at the kuma bamboo and follow the stream to the irises.')):native?(jiangnan?t('沿水乡河岸走入丘陵山林，认识苏南、上海、浙江和皖南的乡土植物。','Explore the rivers and wooded hills of southern Jiangsu, Shanghai, Zhejiang and southern Anhui.'):t('从滨海湿地到常绿山林，认识广东、广西、海南及港澳的乡土植物。','Explore coastal wetlands and evergreen forests in Guangdong, Guangxi, Hainan, Hong Kong and Macao.')):gold?t('从银杏的扇叶到金钱松的细针，寻找秋冬的金黄。','Look for autumn and winter gold in ginkgo fans and the fine needles of golden larch.'):t('从鸡爪槭的绯红到水杉的铜红，再到冬日的南天竹。','Follow the scarlet of autumn maples through coppery dawn redwoods to the winter reds of heavenly bamboo.')
    const ids=new Set(),months=new Set()
    const cards=groups.flatMap(([zh,eng,list],index)=>list.split(' ').map(pair=>{
      const [name,range]=pair.split(':'),p=plants.get(name)
      if(!p||ids.has(p.id))throw Error('Foliage: '+name)
      ids.add(p.id)
      let period,when,detail
      if(grouped){
        period=[index+1]
        when=t(zh,eng)
        detail=en?p.zh+' · '+p.family:p.name
      }else{
        const [a,b=a]=range.split('-').map(Number)
        if(!(a>=1&&a<=12&&b>=1&&b<=12))throw Error(pair)
        period=Array.from({length:(b-a+12)%12+1},(_,i)=>(a+i-1)%12+1)
        period.forEach(n=>months.add(n))
        when=a===b?month(a):en?month(a)+'–'+month(b):a+(a>b?'月至次年':'–')+month(b)
        detail=t(zh,eng)
      }
      const label=garden && key==='japanese' && p.id==='hydrangea-macrophylla'
        ? t('紫阳花（绣球）','Ajisai (Bigleaf hydrangea)') : t(name,p.name)
      back.set(p.id,(back.get(p.id)||'')+'<a href="'+file(key)+'#'+p.id+'">'+title+' · '+when+' →</a>')
      const terms=[p.name,name,p.aliases,p.alias,p.latin,p.family,zh,eng].join(' ').replaceAll('&','&amp;').replaceAll('"','&quot;')
      return `<a class="leaf" href="${p.id}.html" id="${p.id}" data-filter="${period.join(' ')}" data-terms="${terms}">
<img src="${up+p.img}" alt="" loading="lazy" decoding="async"><div><b>${when}</b><h2>${label}</h2><i lang="la">${p.latin}</i><small>${detail}</small></div></a>`
    })).join('\n')
    const total=ids.size+t(' 种植物',' plants')
    const options=grouped?groups.map(([zh,eng],i)=>'<option value="'+(i+1)+'">'+t(zh,eng)+'</option>').join(''):[9,10,11,12,1,2].filter(n=>months.has(n)).map(n=>'<option value="'+n+'">'+month(n)+'</option>').join('')
    const home='index.html'+t('?lang=zh','')+'#'+section
    const schema={'@context':'https://schema.org','@type':'CollectionPage',name:title,url,description:desc,inLanguage:lang,image:root+art,hasPart:[...ids].map(id=>({'@type':'WebPage',url:root+prefix+id}))}
    save(prefix+file(key),`<!doctype html>
<html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title} | City Flora</title><meta name="description" content="${desc}">
<link rel="canonical" href="${url}"><link rel="alternate" hreflang="zh-CN" href="${root+slug}"><link rel="alternate" hreflang="en" href="${root+'en/'+slug}">
<meta property="og:title" content="${title}"><meta property="og:description" content="${desc}"><meta property="og:image" content="${root+art}"><meta property="og:url" content="${url}">
<script type="application/ld+json">${JSON.stringify(schema)}</script><link rel="icon" href="${up}favicon.svg"><link rel="stylesheet" href="${up}red-chamber.css"><link rel="stylesheet" href="${up}foliage.css"><script defer src="${up}foliage.js"></script></head>
<body id="top" class="${key}"><header><a href="${home}">← ${t('城市植物图鉴','City Flora')}</a><a id="switch" href="${t('en/','../')+file(key)}">${t('English','中文')}</a></header>
<main><div class="front"><div><small>${garden?t('园林草木　/　'+(jiangnan?'江南':'日本'),jiangnan?'GARDENS　/　JIANGNAN':'GARDENS　/　JAPAN'):native?t('乡土草木　/　中国','NATIVE FLORA　/　CHINA'):t('四季草木　/　秋冬','AUTUMN & WINTER')}</small><h1>${title}</h1><p>${desc}</p><b>${total}　·　<a href="${file(other)}">${titles[other]} →</a></b></div><img src="${up+art}" alt=""></div>
${garden?require('./'+key+'-guide.cjs')(en):''}<div class="filters" hidden><input type="search" aria-label="${t('搜索植物','Search plants')}" placeholder="${garden?t('搜索名称、学名或园景','Name, scientific name or setting'):native?t('搜索名称、学名或生境','Name, scientific name or habitat'):t('搜索名称、学名或叶色','Name, scientific name or colour')}"><select aria-label="${garden?t('园林场景','Garden setting'):native?t('代表生境','Habitat'):t('观赏月份','Viewing month')}"><option value="">${garden?t('全部园景','All settings'):native?t('全部生境','All habitats'):t('全部月份','All months')}</option>${options}</select><button>${t('重置','Reset')}</button><output aria-live="polite"></output></div>
<p class="note">${garden?t('按代表性园景选编，包含本土及引种植物。每种植物只列在一个场景中，也可用于其他位置。','These selections include native and introduced plants. Each appears under one suggested setting, though it may suit several.'):native?t('本栏选取在上述区域内有自然分布的植物。不同地区的名录可以重叠，单个城市的栽植记录不代表当地有野生种群。按代表生境分组，点击卡片可查看分布与参考资料。','Each species occurs naturally in at least part of this region. Ranges can overlap. A planted specimen alone does not establish local origin. Select a typical habitat or open a profile for distribution and references.'):t('除另注地区外，月份参考长江流域。气温、光照与品种都会影响转色，同种植物可能兼有黄叶和红叶。插图用于辨认植物，未必呈现秋色。','Months refer to the Yangtze region unless noted. Weather, light and cultivar affect colour. Some species turn both yellow and red. Illustrations show plant features and may depict other seasons.')}</p>
<div class="leaves">${cards}</div><p id="empty" hidden>${t('没有匹配的植物，请换个词或重置筛选。','No matching plants. Try another name or reset the filters.')}</p></main>
<footer><a href="${home}">← ${t('返回图鉴','City Flora')}</a><a href="#top">${t('回到顶部','Back to top')} ↑</a></footer></body></html>`)
    return `<a class="${key}" href="${file(key)}"><img loading="lazy" decoding="async" src="${up+art}" alt=""><span><small>${garden?t('园林草木','GARDENS'):native?t('地域草木','NATIVE FLORA'):t('四季草木','AUTUMN & WINTER')}</small><strong>${title}</strong><b>${total}　→</b></span></a>`
  })
  return {urls,banner:'<div id="'+section+'">'+banners.join('')+'</div>',links:id=>back.has(id)?'<div class="novel-links"><h2>'+(garden?t('园林植物','Garden plants'):native?t('乡土植物','Native flora'):t('秋冬叶色','Autumn and winter colour'))+'</h2>'+back.get(id)+'</div>':''}
}
