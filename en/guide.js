'use strict'
const $=s=>document.querySelector(s)
const cards=Array.from(document.querySelectorAll('.card'))
const tabs=Array.from(document.querySelectorAll('nav button'))
const key='urban-flora.favorites'
const date=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Shanghai'}).format(new Date())
const month=Number(date.slice(5,7))
let saved=new Set(),page=0,type='',leaf='',feature='',period=String(month)
try{saved=new Set(JSON.parse(localStorage.getItem(key)||'[]'))}catch{}
const seasons={Spring:[3,4,5],Summer:[6,7,8],Autumn:[9,10,11],Winter:[12,1,2]}
const months='Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ')
function active(c,m,tag=''){
  return Array.from(c.querySelectorAll('.tags [data-tag]')).some(t=>{
    if(t.textContent==='Thallus')return !tag||tag==='Thallus'
    const range=viewingCalendar[c.dataset.latin]?.[t.dataset.tag[1]]
    return (!tag||tag===t.textContent)&&range&&inWindow(range,m)
  })
}
function filters(selector,items,change){
  for(const item of items){
    const b=document.createElement('button')
    b.textContent=item
    b.onclick=()=>{change(item.startsWith('All ')?'':item);render()}
    $(selector).append(b)
  }
}
filters('#types',['All types',...new Set(cards.map(c=>c.dataset.type))],v=>type=v)
filters('#leaves',['All leaves',...new Set(cards.map(c=>c.dataset.leaf))],v=>leaf=v)
filters('#ornamental',['All features','Foliage','Flowers','Fruit','Thallus'],v=>feature=v)
filters('#seasons',Object.keys(seasons),v=>period=v)
filters('#months',months,v=>period=String(months.indexOf(v)+1))
for(const card of cards){
  const b=document.createElement('button')
  b.innerHTML='<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 21 3 12C-3 4 7 0 12 6 17 0 27 4 21 12Z"/></svg>'
  b.onclick=()=>{
    const id=card.dataset.latin
    if(saved.has(id))saved.delete(id)
    else saved.add(id)
    try{localStorage.setItem(key,JSON.stringify([...saved]))}catch{}
    render()
  }
  b.className='save'
  card.append(b)
}
const discovery=setupDiscovery(true,render)
const landscape=setupLandscape(true,render)
const LANDSCAPE=4,FAVORITES=5
if(landscape.initial)page=LANDSCAPE
function reset(i,tag=''){
  landscape.reset()
  discovery.reset()
  page=i
  $('input').value=type=leaf=''
  feature=tag
  period=String(month)
  render()
}
let previousSort=0
function render(){
  syncGuideQuery()
  const matches=guideSearch($('input').value)
  const q=$('input').value.trim().toLowerCase()
  monthly.hidden=!!(page||q||type||discovery.active)
  $('#daily').hidden=monthly.hidden
  $('.row h2').textContent=page===LANDSCAPE?'Landscape uses':tabs[page].textContent
  landscape.update(page===LANDSCAPE)
  tabs.forEach((b,i)=>{b.classList.toggle('on',page===i);b.setAttribute('aria-pressed',page===i)})
  $('#types').hidden=page===2||page===3||page===LANDSCAPE
  $('#leaves').hidden=page!==1
  $('#calendar').hidden=page!==3
  $('#ornamental').hidden=page!==2&&page!==3
  for(const [id,value] of Object.entries({types:type,leaves:leaf,ornamental:feature,seasons:period,months:months[Number(period)-1]})){
    for(const b of $('#'+id).children){
      const on=(b.textContent===value||(!value&&b.textContent.startsWith('All ')))
      b.classList.toggle('active',on)
      b.setAttribute('aria-pressed',on)
    }
  }
  let count=0
  const sort=$('select').selectedIndex
  const list=cards.slice()
  const order=discovery.newest?-1-sort:sort
  if(discovery.newest)list.reverse()
  if(sort)list.sort((a,b)=>(sort===1?a.querySelector('img').alt:a.dataset.family).localeCompare(sort===1?b.querySelector('img').alt:b.dataset.family))
  for(const c of list){
    const d=c.dataset,on=saved.has(d.latin),b=c.querySelector('.save')
    b.classList.toggle('saved',on)
    b.setAttribute('aria-label',(on?'Remove from favorites: ':'Save: ')+d.latin)
    b.setAttribute('aria-pressed',on)
    const ms=seasons[period]||[Number(period)]
    c.hidden=!!(!landscape.matches(d.latin)||!discovery.matches(d.latin)||(page===FAVORITES&&!on)||(type&&type!==d.type)||(leaf&&leaf!==d.leaf)||
       (feature&&!c.querySelector('.tags').textContent.includes(feature))||
       (page===3&&!ms.some(m=>active(c,m,feature)))||!matches(d.latin))
    const tags=c.querySelector('.tags')
    tags.hidden=page===LANDSCAPE
    const useTags=c.querySelector('.use-tags')
    if(page===LANDSCAPE&&!c.hidden){
      if(!useTags)tags.insertAdjacentHTML('afterend',landscape.tags(d.latin))
    }else useTags?.remove()
    for(const t of tags.children)t.hidden=page===3&&!ms.some(m=>active(c,m,t.textContent))
    if(!c.hidden)count++
    if(order!==previousSort) $('#grid').append(c)
  }
  previousSort=order
  discovery.update(count)
  $('#count').textContent=count+(count===1?' entry':' entries')
  $('#empty').hidden=!!count
}
observeGuideImages($('#grid'))
const allPlants=cards.filter(c=>c.dataset.type!=='Lichen')
const monthly=monthlyGuide(month,true,allPlants.map(c=>({
  latin:c.dataset.latin,name:window.guideNames[c.dataset.latin][6],
  img:c.querySelector('img').dataset.src,href:c.querySelector('a').getAttribute('href'),
  tags:Array.from(c.querySelectorAll('.tags span'),t=>t.dataset.tag)
})),tag=>reset(3,tag))
const pool=allPlants.filter(c=>active(c,month))
let pick
function showPick(){
  pick=recommendedPlant(allPlants,pool,date,pick)
  $('.daily-art').href=pick.querySelector('a').href
  const art=pick.querySelector('img').cloneNode()
  art.loading='eager'
  art.fetchPriority='high'
  art.src=art.dataset.src
  $('.daily-art').replaceChildren(art)
  $('.daily-copy').replaceChildren(pick.querySelector('template').content.cloneNode(true))
}
setupHomeControls('Next', 'Back to top', showPick)
showPick()
$('#daily time').dateTime=date
$('#daily time').textContent=months[month-1]+' '+Number(date.slice(-2))
tabs.forEach((b,i)=>b.onclick=()=>reset(i))
$('input').oninput=$('select').onchange=render
$('form').onsubmit=e=>{e.preventDefault();render();$('.row').scrollIntoView()}
$('#empty button').onclick=()=>reset(0)
$('#about').onclick=()=>$('dialog').showModal()
$('#close').onclick=()=>$('dialog').close()
window.addEventListener('pageshow',()=>{try{saved=new Set(JSON.parse(localStorage.getItem(key)||'[]'))}catch{}render()})
render()
