const stories=require('./buddhist-plants.cjs')
module.exports=function(profiles,save,root,prefix){
  const en=!!prefix,up=en?'../':'',lang=en?'en':'zh-CN',t=(a,b)=>en?b:a
  const slug='buddhist-plants',file=slug+'.html',url=root+prefix+slug
  const title=t('佛教植物','Plants in Buddhist Culture')
  const desc=t('从菩提树下的觉悟，到贝叶上刻下的经文，沿着花木走进佛教文化。','From awakening beneath a sacred fig to the words carved on palm leaves, explore Buddhism through its plants.')
  const groups=t(['佛陀生平','供养与传经','寺院花木','经典花喻'],['Life of the Buddha','Offerings and manuscripts','Temple gardens','Flowers in scripture'])
  const plants=new Map(profiles.map(p=>[p.zh,p])),back=new Map()
  const cover=plants.get('菩提树').img
  const cards=stories.map(([group,name,zh,eng,cn,text,src])=>{
    const p=plants.get(name)
    if(!p||back.has(p.id)||!groups[group]||!cn||!text||!zh||!eng||!src.startsWith('https://'))throw Error(name)
    const head=t(zh,eng),label=t(name,p.name)
    back.set(p.id,`<div class="novel-links"><h2>${title}</h2><a href="${file}#${p.id}">${head} →</a></div>`)
    const terms=[name,p.name,p.aliases,p.alias,p.latin,zh,eng,cn,text].join(' ').replaceAll('&','&amp;').replaceAll('"','&quot;')
    return `<article id="${p.id}" data-chapter="${group}" data-terms="${terms}">
<a class="plate" href="${p.id}.html"><img loading="lazy" decoding="async" src="${up+p.img}" alt="${label}"></a>
<div><small>${groups[group]}</small><h2>${label}</h2><i lang="la">${p.latin}</i>
<h3>${head}</h3><p>${t(cn,text)}</p>
<div class="matches"><a class="botany" href="${p.id}.html">${t('查看图鉴','Plant profile')} →</a><a class="source" href="${src}" target="_blank" rel="noopener">${t('参考资料','Source')} ↗</a></div></div></article>`
  }).join('\n')
  const series=t('文化草木','CULTURAL FLORA')
  const banner=`<a class="novel-entry" href="${file}"><img loading="lazy" decoding="async" src="${up+cover}" alt=""><span><small>${series}</small><strong>${title}</strong><span>${t('一树菩提，一叶经文。','A tree of awakening, a leaf of scripture.')}</span></span><img class="topic-art" loading="lazy" decoding="async" src="${up}buddhist-plants-scroll.jpg" alt=""><b>${t('进入专题','Explore')} →</b></a>`
  const schema={'@context':'https://schema.org','@type':'CollectionPage',name:title,url,description:desc,inLanguage:lang,image:root+cover,hasPart:[...back.keys()].map(id=>({'@type':'WebPage',url:root+prefix+id}))}
  const home='index.html'+t('?lang=zh','')
  save(prefix+file,`<!doctype html>
<html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title} | City Flora</title><meta name="description" content="${desc}">
<link rel="canonical" href="${url}"><link rel="alternate" hreflang="zh-CN" href="${root+slug}"><link rel="alternate" hreflang="en" href="${root+'en/'+slug}">
<meta property="og:title" content="${title}"><meta property="og:description" content="${desc}"><meta property="og:image" content="${root+cover}"><meta property="og:url" content="${url}">
<script type="application/ld+json">${JSON.stringify(schema)}</script><link rel="icon" href="${up}favicon.svg"><link rel="stylesheet" href="${up}red-chamber.css"><script defer src="${up}red-chamber.js"></script>
<style>:root{--red:#826027}.front{background:#f0efdc}h3{font:600 18px/1.5 Georgia,SimSun,serif;color:var(--red);margin:12px 0 0}article div{min-width:0;overflow-wrap:anywhere}article i{font:italic 15px Georgia,serif;color:#596752}.filters input{flex-basis:220px}</style></head>
<body id="top"><header><a href="${home}">← ${t('城市植物图鉴','City Flora')}</a><a id="switch" href="${t('en/','../')+file}" lang="${t('en','zh-CN')}">${t('English','中文')}</a></header>
<main><div class="front"><div><small>${series}</small><h1>${title}</h1><p>${desc}</p><b>${stories.length}${t(' 种植物 · ',' plants · ')}${groups.length}${t(' 个主题',' themes')}</b></div><img src="${up+cover}" alt=""></div>
<div class="filters" hidden><input type="search" aria-label="${t('搜索专题','Search stories')}" placeholder="${t('搜植物或故事，如 贝叶经','Search plants or stories')}"><select aria-label="${t('主题','Theme')}"><option value="">${t('全部主题','All themes')}</option>${groups.map((v,i)=>'<option value="'+i+'">'+v+'</option>').join('')}</select><button>${t('重置','Reset')}</button><output aria-live="polite"></output></div>
<p class="note">${t('佛传、经典譬喻与地方习俗各有来历。“五树六花”是部分南传佛教寺院的种植传统，各地名单有所不同。插图展示现代植物，古籍中的同名花木可能另有所指。','The stories draw on scripture, art and local customs. Lists of the “five trees and six flowers” vary among Theravada gardens. A traditional name may refer to more than one modern species.')}</p>
<div class="stories">${cards}</div><p id="empty" hidden>${t('没有找到相符的故事，请换个词或重置筛选。','No matches. Try a different word or reset the filters.')}</p></main>
<footer><a href="${home}">← ${t('返回图鉴','City Flora')}</a><a href="#top">${t('回到顶部','Back to top')} ↑</a></footer></body></html>`)
  return {url,banner,links:id=>back.get(id)||''}
}
