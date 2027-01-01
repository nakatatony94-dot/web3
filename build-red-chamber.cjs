const readings=require('./red-chamber.cjs')
const chapters={17:'十七',23:'二十三',37:'三十七',38:'三十八',40:'四十',49:'四十九',50:'五十',62:'六十二',63:'六十三',70:'七十'}
const chapterTitles={49:'第四十九回　瑠璃世界白雪紅梅　𮌖粉香娃割腥啖膻'}
const scenes={17:['初游大观园','First walk through the garden'],23:['花下共读','Reading under the blossoms'],37:['海棠结社','The poetry club'],38:['蟹宴咏菊','The chrysanthemum poems'],40:['秋日行舟','An autumn boat ride'],49:['白雪红梅','Red plum blossoms in the snow'],50:['踏雪寻梅','Plum blossom in snow'],62:['醉眠花下','Asleep among flowers'],63:['夜宴花签','Flower lots at the feast'],70:['柳絮填词','Verses on willow down']}
module.exports=function build(profiles,save,root,prefix){
  const en=!!prefix,lang=en?'en':'zh-CN',up=en?'../':'',t=(a,b)=>en?b:a
  const title=t('红楼梦植物','Plants of Dream of the Red Chamber')
  const desc=t('循着小说里的花木，从潇湘馆的翠竹，走到怡红院的花签。','From the bamboo outside Daiyu’s rooms to the flower lots at Baoyu’s feast.')
  const chapter=n=>t('第'+chapters[n]+'回','Chapter '+n)
  const file='red-chamber.html',url=root+prefix+'red-chamber'
  const byName=new Map(profiles.map(p=>[p.zh,p]))
  const cover=byName.get('芍药').img
  const back=new Map()
  const cards=readings.map(([n,word,names,level,quote,zh,eng])=>{
    const list=names.split(',').map(name=>byName.get(name))
    if(!chapters[n]||list.some(p=>!p)||!eng)throw Error('Red Chamber: '+word)
    const id='ch'+n+'-'+list[0].id
    const source='https://zh.wikisource.org/wiki/紅樓夢（程甲本）/'+chapters[n]
    const links=list.map(p=>{
      const link='<a href="'+file+'#'+id+'">'+chapter(n)+' · '+word+'　「'+quote+'」 ↗</a>'
      back.set(p.id,[...(back.get(p.id)||[]),link])
      return '<a class="botany" href="'+p.id+'.html">'+t(p.zh,p.name)+' →</a>'
    }).join(' ')
    const tag=t(['同名对照','类群参考','多种解读'],['Named plant','Group example','Open reading'])[level]
    return `<article id="${id}" data-chapter="${n}" data-terms="${n} ${n==="49"?"琉璃世界白雪红梅 脂粉香娃割腥啖膻":""} ${list.map(p=>[p.zh,p.name,p.latin].join(' ')).join(' ')} ${zh}">
<a class="plate" href="${list[0].id}.html"><img loading="lazy" decoding="async" src="${up+list[0].img}" alt="${t(list[0].zh,list[0].name)}"></a>
<div><a class="source" href="${source}" target="_blank" rel="noopener">${chapter(n)} · ${scenes[n][+en]} ↗</a>
<h2><span lang="zh-CN">${word}</span>${en?' · '+(level==='2'?'Furong':list[0].name):''}</h2>
${chapterTitles[n]?'<small lang="zh-Hant">'+chapterTitles[n]+'</small>':''}<blockquote lang="zh-CN">${quote}</blockquote><p>${t(zh,eng)}</p>
<div class="matches"><small>${tag}</small> ${links}</div></div></article>`
  }).join('\n')
  const banner=`<a class="novel-entry" href="${file}"><img loading="lazy" decoding="async" src="${up+cover}" alt=""><span><small>${t('文学草木 · 壹','LITERARY FLORA · 01')}</small><strong>${title}</strong><span>${t('四面芍药花飞了一身。','Peony petals fell all over her.')}</span></span><img class="topic-art" loading="lazy" decoding="async" src="${up}red-chamber-scroll.jpg" alt=""><b>${t('进入专题','Explore')} →</b></a>`
  const count=t(readings.length+' 则草木故事',readings.length+' botanical stories')
  const options=Object.keys(chapters).map(n=>'<option value="'+n+'">'+chapter(n)+' · '+scenes[n][+en]+'</option>').join('')
  const schema={'@context':'https://schema.org','@type':'CollectionPage',name:title,url,description:desc,inLanguage:lang,image:root+cover}
  save(prefix+file,`<!doctype html>
<html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title} | City Flora</title><meta name="description" content="${desc}">
<link rel="canonical" href="${url}"><link rel="alternate" hreflang="zh-CN" href="${root}red-chamber"><link rel="alternate" hreflang="en" href="${root}en/red-chamber">
<meta property="og:image" content="${root+cover}"><meta property="og:title" content="${title}"><meta property="og:url" content="${url}">
<script type="application/ld+json">${JSON.stringify(schema)}</script><link rel="icon" href="${up}favicon.svg"><link rel="stylesheet" href="${up}red-chamber.css"><script defer src="${up}red-chamber.js"></script></head>
<body id="top"><header><a href="index.html${en?'':'?lang=zh'}">← ${t('城市植物图鉴','City Flora')}</a><a id="switch" href="${en?'../':'en/'}${file}" lang="${en?'zh-CN':'en'}">${t('English','中文')}</a></header>
<main><div class="front"><div><small>${t('文学草木　/　第一辑','LITERARY FLORA　/　01')}</small>
<h1>${title}</h1><p>${desc}</p><b>${count}　·　${t('程甲本选读','Chengjia edition')}</b></div><img src="${up+cover}" alt=""></div>
<div class="filters" hidden><input type="search" aria-label="${t('搜索专题','Search stories')}" placeholder="${t('搜花木、人物或诗句，如 湘云','Plant, character or quotation')}"><select aria-label="${t('回目','Chapter')}"><option value="">${t('全部回目','All chapters')}</option>${options}</select><button>${t('重置','Reset')}</button><output aria-live="polite"></output></div>
<p class="note">${t('点回目读原文，点植物名看图鉴。引文据维基文库《红楼梦》程甲本，转为简体，标点略作调整。插图为现代植物对照，不据此认定书中物种或品种。','Chapter links open the Chinese text of the Chengjia edition on Wikisource. Quotations use simplified characters. Modern illustrations are comparisons, not definitive identifications. Plant names link to the field guide.')}</p>
<div class="stories">${cards}</div><p id="empty" hidden>${t('没有找到相符的故事，请换个词或重置回目。','No matches. Try a different word or reset the filters.')}</p></main>
<footer><a href="index.html${en?'':'?lang=zh'}">← ${t('返回图鉴','City Flora')}</a><a href="#top">${t('回到顶部','Back to top')} ↑</a></footer></body></html>`)
  return {url,banner,links:id=>back.has(id)?'<div class="novel-links"><h2>'+t('《红楼梦》里的它','In Dream of the Red Chamber')+'</h2>'+back.get(id).join('')+'</div>':''}
}
