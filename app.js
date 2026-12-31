'use strict'
const $ = s => document.querySelector(s)
const tabs = [...document.querySelectorAll('nav button')]
const countSpecies = entries => new Set(entries.map(p=>p[1])).size
$('#species-total').textContent = countSpecies(plants.filter(p=>p[3]!=='地衣'))
$('#lichen-total').textContent = countSpecies(plants.filter(p=>p[3]==='地衣'))
const key = 'urban-flora.favorites'
const SEASON = 3, LANDSCAPE = 4, FAVORITES = 5
const months = Array.from({length:12}, (_,i)=>i+1)
const periods = {春季:[3,4,5], 夏季:[6,7,8], 秋季:[9,10,11], 冬季:[12,1,2]}
const currentMonth = Number(new Intl.DateTimeFormat('en-US',{month:'numeric',timeZone:'Asia/Shanghai'}).format(new Date()))
let favorites = new Set(), page = 0, category = '', type = '', leaf = '', period = ''

function visibleTags(p){
  if(page!==SEASON) return p[8]
  const calendar = viewingCalendar[p[1]]
  const selectedMonths = periods[period] || [parseInt(period,10)]
  return p[8].filter(tag=>{
    const range = calendar?.[tag[1]]
    return range && selectedMonths.some(m=>inWindow(range,m))
  })
}
function seasonalTags(tags,p){
  return '<span class="tags">'+tags.map(tag=>{
    const range=viewingCalendar[p[1]][tag[1]]
    const label=range==='1-12'?'全年':range.replaceAll('-', '–').replaceAll(',', '、')+'月'
    return `<span data-tag="${tag}">${tag.slice(0,2)} · ${label}</span>`
  }).join('')+'</span>'
}
try { favorites = new Set(JSON.parse(localStorage.getItem(key) || '[]')) } catch {}
const heart = '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 21 3 12C-3 4 7 0 12 6 17 0 27 4 21 12Z"/></svg>'
function favoriteButton(p, detail=false) {
  const b = document.createElement('button')
  function update(){
    const on = favorites.has(p[1])
    b.className = (detail ? 'collect' : 'save') + (on ? ' saved' : '')
    const label = on ? '取消收藏' : '收藏'
    b.innerHTML = heart + (detail ? label : '')
    b.setAttribute('aria-label',label+p[0])
    b.setAttribute('aria-pressed',on)
  }
  b.onclick = () => {
    if(favorites.has(p[1])) favorites.delete(p[1])
    else favorites.add(p[1])
    try { localStorage.setItem(key,JSON.stringify([...favorites])) }
    catch { $('#notice').hidden = false }
    update()
    if(detail || page===FAVORITES) render()
  }
  update()
  return b
}
function filters(id,index,label,change,values=['',...new Set(plants.map(p=>p[index]))]){
  const box = $(id)
  box.replaceChildren()
  for(const value of values){
    const b = document.createElement('button')
    b.textContent = value || label
    b.onclick = () => { change(value); render() }
    b.dataset.value = value
    box.append(b)
  }
}
filters('#types',3,'全部',v=>type=v)
filters('#leaves',4,'全部叶形',v=>leaf=v)
filters('#ornamental',8,'全部',v=>category=v,['赏叶植物','赏花植物','赏果植物',''])
filters('#seasons',null,'',v=>period=v,Object.keys(periods))
filters('#months',null,'',v=>period=v,months.map(m=>m+'月'))
$('#months').children[currentMonth-1].classList.add('today')
function show(content){
  $('article').innerHTML = content
  $('dialog').showModal()
  $('dialog').scrollTop = 0
}
const discovery=setupDiscovery(false,render)
const landscape=setupLandscape(false,render)
if(landscape.initial)page=LANDSCAPE
function reset(index,tag=''){
  landscape.reset()
  discovery.reset()
  page=index
  period=currentMonth+'月'
  type=leaf=$('input').value=''
  category=tag
  render()
}
let cardObserver
function render(){
  tabs.forEach((b,i)=>{
    b.classList.toggle('on',page===i)
    b.setAttribute('aria-pressed',page===i)
  })
  $('.row h2').textContent = page ? tabs[page].textContent : '植物名录'
  $('#types').hidden = page===2 || page===SEASON || page===LANDSCAPE
  landscape.update(page===LANDSCAPE)
  $('#calendar').hidden = page!==SEASON
  $('#ornamental').hidden = page!==2 && page!==SEASON
  const selected={types:type,leaves:leaf,ornamental:category,seasons:period,months:period}
  $('#leaves').hidden = page!==1
  for(const b of document.querySelectorAll('[data-value]')){
    const active=b.dataset.value===selected[b.parentElement.id]
    b.classList.toggle('active',active)
    b.setAttribute('aria-pressed',active)
  }
  syncGuideQuery()
  const matches = guideSearch($('input').value)
  monthly.hidden = !!(page || type || $('input').value.trim() || discovery.active)
  $('#daily').hidden = monthly.hidden || !dailyId
  const list = plants.filter(p=>(page!==FAVORITES || favorites.has(p[1])) &&
    (category ? visibleTags(p).includes(category) : visibleTags(p).length>0) && (!type || type===p[3]) && (!leaf || leaf===p[4]) &&
    matches(p[1]) && discovery.matches(p[1]) && landscape.matches(p[1]))
  discovery.update(list.length)
  if(discovery.newest)list.reverse()
  const sort=$('select').selectedIndex
  if(sort) list.sort((a,b)=>a[sort===1?0:2].localeCompare(b[sort===1?0:2],'zh-CN'))
  $('#count').textContent='共 '+list.length+' 种'
  const grid=$('#grid')
  cardObserver?.disconnect()
  grid.replaceChildren()
  for(const p of list){
    const card=document.createElement('div')
    card.className='card'
    const tags=page===LANDSCAPE ? landscape.tags(p[1]) : page===SEASON ? seasonalTags(visibleTags(p),p) : tagMarkup(p[8])
    card.innerHTML=`<a class="open" href="${plantSlug(p[1])}.html"><img loading="lazy" decoding="async" alt="${p[0]}（${p[1]}）示意图" data-src="${p[7]}"><h3><small>${p[3]}</small>${p[0]}</h3><i>${p[1]}</i>${tags}</a>`
    
    card.append(favoriteButton(p))
    grid.append(card)
  }
  cardObserver=observeGuideImages(grid)
  if(!list.length){
    const empty=page===FAVORITES && !plants.some(p=>favorites.has(p[1]))
    grid.innerHTML=`<div id="empty"><p>${empty?'点击植物卡片右上角的爱心，即可收藏。':'没有找到符合条件的植物。'}</p><button>${empty?'浏览植物图鉴':'清空筛选'}</button></div>`
    $('#empty button').onclick=()=>reset(empty?0:page)
  }
}
tabs.forEach((b,i)=>b.onclick=()=>reset(i))
$('input').oninput=$('select').onchange=render
$('form').onsubmit=e=>{e.preventDefault();render();$('main').scrollIntoView({block:'start'})}
$('#about').onclick=()=>show('<h2 id="title">关于城市植物图鉴</h2><p>从一片叶子开始，认识街巷和公园里的植物。</p><p>在「特征检索」中选择植物类型和叶形，点击卡片查看观察要点。插图为 AI 示意图，请结合实物的花、叶和果实辨认。</p><p>收藏保存在当前浏览器中，清除网站数据会移除收藏。</p>')
$('#close').onclick=()=>$('dialog').close()
$('dialog').onclick=e=>{if(e.target===$('dialog') && !e.target.matches(':hover')) e.target.close()}
$('main').insertAdjacentHTML('afterbegin','<p hidden id="notice" role="status">浏览器未允许本地保存，收藏仅在本次打开期间有效。</p>')
let dailyId = ''
let dailyDate = '', currentPick
async function dailyPick(random = false){
  const today = new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Shanghai'}).format(new Date())
  if(!random && dailyDate === today) return
  dailyDate = today
  const month = Number(today.slice(5,7))
  const all = plants.filter(p=>p[3]!=='地衣')
  const pool = all.filter(p=>p[8].some(t=>{
    const span = viewingCalendar[p[1]]?.[t[1]]
    return span && inWindow(span,month)
  }))
  const p = recommendedPlant(all, pool, today, random && currentPick)
  currentPick = p
  const id = plantSlug(p[1])
  const date = $('#daily time')
  date.dateTime = today
  date.textContent = month+' 月 '+Number(today.slice(-2))+' 日'
  if(dailyId===id) return
  dailyId=id
  const art=$('.daily-art'), copy=$('.daily-copy')
  art.href=id+'.html'
  art.firstElementChild.fetchPriority='high'
  art.firstElementChild.src=p[7]
  art.firstElementChild.alt=p[0]+'水彩示意图'
  copy.innerHTML='<h3>'+p[0]+'</h3><i>'+p[1]+'</i><p>'+p[6]+'</p>'
  const link=document.createElement('a')
  link.className='daily-link'
  link.href=art.href
  link.textContent='查看完整条目 →'
  copy.append(link)
  try {
    let details
    if(location.protocol==='file:'){
      const script=document.createElement('script')
      script.src='daily-local.js'
      if(!window.dailyLocal) await new Promise((resolve,reject)=>{
        script.onload=resolve
        script.onerror=reject
        document.head.append(script)
      })
      details=window.dailyLocal[id]
    }else{
      const response=await fetch(art.href)
      if(!response.ok) return
      const html=await response.text()
      details=html.match(/<div><h1>([\s\S]*?)<h2>实拍图集<\/h2>/)?.[1]
    }
    if(!details || dailyId!==id || /<img|<script|实拍图集/i.test(details)) return
    copy.innerHTML='<h3>'+details.replace('</h1>','</h3>').replaceAll('<h2>','<h4>').replaceAll('</h2>','</h4>')
    copy.append(link)
  } catch { /* Keep the catalog summary if the detail page is unavailable. */ }
}
const monthly=monthlyGuide(currentMonth,false,plants.map(p=>({
  latin:p[1],name:p[0],img:p[7],href:plantSlug(p[1])+'.html',tags:p[8]
})),tag=>reset(SEASON,tag))
setupHomeControls('下一条', '回到顶部', () => dailyPick(true))
dailyPick()
setInterval(dailyPick,60000)
render()
