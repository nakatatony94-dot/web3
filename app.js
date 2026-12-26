'use strict'
const $ = s => document.querySelector(s)
const tabs = [...document.querySelectorAll('nav button')]
const countSpecies = entries => new Set(entries.map(p=>p[1])).size
$('#species-total').textContent = countSpecies(plants.filter(p=>p[3]!=='地衣'))
$('#lichen-total').textContent = countSpecies(plants.filter(p=>p[3]==='地衣'))
const key = 'urban-flora.favorites'
let favorites = new Set(), page = 0, category = '', type = '', leaf = ''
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
    if(detail || page===3) render()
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
function show(content){
  $('article').innerHTML = content
  $('dialog').showModal()
  $('dialog').scrollTop = 0
}
function reset(index){
  page=index
  category=type=leaf=$('input').value=''
  render()
}
function render(){
  tabs.forEach((b,i)=>{
    b.classList.toggle('on',page===i)
    b.setAttribute('aria-pressed',page===i)
  })
  $('h2').textContent = page ? tabs[page].textContent : '植物名录'
  $('#types').hidden = page===2
  $('#ornamental').hidden = page!==2
  const selected={types:type,leaves:leaf,ornamental:category}
  $('#leaves').hidden = page!==1
  for(const b of document.querySelectorAll('[data-value]')){
    const active=b.dataset.value===selected[b.parentElement.id]
    b.classList.toggle('active',active)
    b.setAttribute('aria-pressed',active)
  }
  const words = $('input').value.trim().replaceAll('池衫','池杉').toLowerCase().split(/\s+/)
  const list = plants.filter(p=>(page!==3 || favorites.has(p[1])) &&
    (!category || p[8].includes(category)) && (!type || type===p[3]) && (!leaf || leaf===p[4]) &&
    words.every(w=>p.slice(0,6).join(' ').toLowerCase().includes(w)))
  const sort=$('select').selectedIndex
  if(sort) list.sort((a,b)=>a[sort===1?0:2].localeCompare(b[sort===1?0:2],'zh-CN'))
  $('#count').textContent='共 '+list.length+' 种'
  const grid=$('#grid')
  grid.replaceChildren()
  for(const p of list){
    const card=document.createElement('div')
    card.className='card'
    card.innerHTML=`<a class="open" href="${plantSlug(p[1])}.html"><img alt="${p[0]}（${p[1]}）示意图" src="${p[7]}"><h3><small>${p[3]}</small>${p[0]}</h3><i>${p[1]}</i>${tagMarkup(p[8])}</a>`
    
    card.append(favoriteButton(p))
    grid.append(card)
  }
  if(!list.length){
    const empty=page===3 && !plants.some(p=>favorites.has(p[1]))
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
render()

