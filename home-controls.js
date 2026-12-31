function setupDiscovery(en,render){
  const bar=document.createElement('div')
  bar.className='discovery'
  const labels=en?['Families & genera','Latest 12','Random plant','All families','All genera','Reset']:
    ['科属目录','最近收录 12 种','随机漫游','全部科','全部属','重置']
  bar.innerHTML=`<button aria-expanded="false" aria-controls="taxonomy">${labels[0]}</button>
    <button aria-pressed="false">${labels[1]}</button><button>${labels[2]} ↗</button>
    <div id="taxonomy" hidden><select aria-label="${labels[3]}"></select><select aria-label="${labels[4]}"></select><button>${labels[5]}</button></div>`
  document.querySelector('#types').before(bar)
  const [toggle,recent,random,clear]=bar.querySelectorAll('button')
  const panel=bar.lastElementChild
  const [family,genus]=panel.querySelectorAll('select')
  const rows=Object.values(window.guideNames)
  const latest=new Set(rows.slice(-12).map(r=>r[1]))
  const familyOf=r=>r[en?8:2]
  const genusOf=r=>(en?'':r.at(-1)+' · ')+r[1].split(' ')[0]
  function options(select,items,key,label){
    const counts=new Map()
    for(const row of items)counts.set(key(row),(counts.get(key(row))||0)+1)
    select.replaceChildren(new Option(label+' ('+counts.size+')',''))
    for(const name of [...counts.keys()].sort((a,b)=>a.localeCompare(b,en?'en':'zh-CN')))
      select.add(new Option(name+' · '+counts.get(name),name))
  }
  options(family,rows,familyOf,labels[3])
  const inFamily=r=>!family.value||familyOf(r)===family.value
  const fill=()=>options(genus,rows.filter(inFamily),genusOf,labels[4])
  fill()
  function expand(open){
    panel.hidden=!open
    toggle.setAttribute('aria-expanded',open)
  }
  toggle.onclick=()=>expand(panel.hidden)
  family.onchange=()=>{fill();render()}
  genus.onchange=()=>render()
  function clearTaxonomy(){family.value='';fill()}
  clear.onclick=()=>{clearTaxonomy();render()}
  const sort=document.querySelector('.row select')
  let newest=false
  function setRecent(on){
    newest=on
    recent.setAttribute('aria-pressed',on)
  }
  recent.onclick=()=>{sort.selectedIndex=0;setRecent(!newest);render()}
  random.onclick=()=>{
    const links=bar.parentElement.querySelectorAll('#grid .card:not([hidden]) a.open')
    if(links.length)links[Math.floor(Math.random()*links.length)].click()
  }
  return {
    reset(){clearTaxonomy();expand(false);setRecent(false)},
    get active(){return newest||family.value||genus.value},
    get newest(){return newest},
    matches(latin){
      const row=window.guideNames[latin]
      return (!newest||latest.has(latin))&&inFamily(row)&&(!genus.value||genusOf(row)===genus.value)
    },
    update(count){
      random.disabled=!count
      toggle.textContent=[labels[0],family.value,genus.value].filter(Boolean).join(' · ')
    }
  }
}

function inWindow(range, month){
  return range.split(',').some(span=>{
    const [start,end=start] = span.split('-').map(Number)
    return start<=end ? month>=start && month<=end : month>=start || month<=end
  })
}

function monthlyGroups(month,entries){
  const used=new Set()
  const groups=['花','叶','果'].map((key,i)=>{
    const tag='赏'+key+'植物'
    const candidates=[]
    for(const item of entries){
      const range=viewingCalendar[item.latin]?.[key]
      if(!range || !item.tags.includes(tag) || !inWindow(range,month)) continue
      let duration=0
      for(let m=1;m<=12;m++) if(inWindow(range,m)) duration++
      candidates.push({item,duration})
    }
    return {tag,zh:'赏'+key,en:['Flowers','Foliage','Fruit'][i],total:candidates.length,candidates}
  })
  // Give scarce seasonal groups first choice without changing display order.
  for(const g of [...groups].sort((a,b)=>a.total-b.total)){
    g.picks=g.candidates.filter(c=>!used.has(c.item.latin))
      .sort((a,b)=>a.duration-b.duration).slice(0,3).map(c=>c.item)
    for(const p of g.picks) used.add(p.latin)
  }
  return groups
}

function monthlyGuide(month,english,entries,open){
  const box=document.createElement('div')
  box.id='monthly'
  box.setAttribute('role','region')
  box.setAttribute('aria-labelledby','monthly-title')
  const label=english?new Intl.DateTimeFormat('en',{month:'long'}).format(new Date(2000,month-1,1)):month+' 月'
  box.innerHTML='<div class="daily-heading"><h2 id="monthly-title">'+
    (english?'In Season This Month':'本月花事')+'</h2><time>'+
    (english?label+' · Yangtze basin':label+' · 长江流域')+'</time></div><div class="month-groups"></div>'
  for(const g of monthlyGroups(month,entries)){
    const panel=document.createElement('div')
    const title=english?g.en:g.zh
    panel.innerHTML='<div class="month-head"><h3>'+title+'</h3></div><div class="month-picks"></div>'
    const head=panel.firstChild
    if(g.total){
      const more=document.createElement('button')
      more.textContent=(english?'View all':'查看全部')+' ('+g.total+') →'
      more.setAttribute('aria-label',english?'View all '+g.en.toLowerCase()+' in '+label:'查看'+month+'月全部'+g.zh+'植物')
      more.onclick=()=>{
        open(english?g.en:g.tag)
        const row=document.querySelector('.row')
        row.querySelector('h2').tabIndex=-1
        row.querySelector('h2').focus({preventScroll:true})
        row.scrollIntoView({block:'start'})
      }
      head.append(more)
    }else panel.lastChild.textContent=english?'No entries this month':'本月暂无记录'
    for(const p of g.picks){
      const link=document.createElement('a')
      link.href=p.href
      const img=document.createElement('img')
      img.src=p.img
      img.alt=''
      img.loading='lazy'
      link.append(img,p.name)
      panel.lastChild.append(link)
    }
    box.lastChild.append(panel)
  }
  document.querySelector('#daily').after(box)
  return box
}

function setupHomeControls(nextLabel, topLabel, onNext) {
  const next = document.createElement('button')
  next.type = 'button'
  next.className = 'daily-next'
  next.textContent = nextLabel
  next.addEventListener('click', onNext)
  document.querySelector('.daily-heading').append(next)
  document.querySelector('.daily-copy').setAttribute('aria-live', 'polite')

  const back = document.createElement('button')
  back.type = 'button'
  back.className = 'back-top'
  back.title = topLabel
  back.setAttribute('aria-label', topLabel)
  back.innerHTML = '<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h14M12 20V8m-6 6 6-6 6 6"/></svg>'
  document.body.append(back)
  function update() { back.hidden = window.scrollY < 180 }
  back.addEventListener('click', () => {
    window.scrollTo({top: 0, behavior: 'instant'})
    update()
  })
  window.addEventListener('scroll', update, {passive: true})
  update()
}

function recommendedPlant(all, seasonal, date, current) {
  const pool = seasonal.length ? seasonal : all
  if (!current) return pool[Math.floor(Date.parse(date) / 86400000) % pool.length]
  const other = pool.filter(item => item !== current)
  const choices = other.length ? other : all.filter(item => item !== current)
  return choices[Math.floor(Math.random() * choices.length)] || current
}
// Keep full-size catalogue images off the network until their cards approach the viewport.
function observeGuideImages(grid){
  if(!('IntersectionObserver' in window)){
    for(const img of grid.querySelectorAll('img[data-src]'))img.src=img.dataset.src
    return
  }
  const observer=new IntersectionObserver(entries=>{
    for(const {target,isIntersecting} of entries){
      if(!isIntersecting)continue
      target.src=target.dataset.src
      observer.unobserve(target)
    }
  },{rootMargin:'600px 0px'})
  for(const img of grid.querySelectorAll('img[data-src]'))observer.observe(img)
  return observer
}
function setupLandscape(en,render){
  const {labels,codes}=window.landscapeIndex
  const all='all',lang=Number(en)
  const titles={all:en?'All':'全部',...Object.fromEntries(Object.entries(labels).map(([k,v])=>[k,v[lang]]))}
  const requested=new URLSearchParams(location.search).get('use')
  const initial=Object.hasOwn(titles,requested)
  let selected=initial?requested:all
  const panel=document.createElement('div')
  panel.id='landscape'
  panel.setAttribute('role','group')
  panel.setAttribute('aria-label',en?'Landscape uses':'园林应用')
  panel.hidden=true
  document.querySelector('#types').before(panel)
  for(const [k,label] of Object.entries(titles)){
    const b=document.createElement('button')
    b.textContent=label
    b.dataset.use=k
    b.onclick=()=>{selected=k;render()}
    panel.append(b)
  }
  const note=document.createElement('p')
  note.textContent=en?'Plants may have several uses. Suitability varies by climate, site and cultivar.':'同一种植物可有多种用途，实际栽植请结合当地气候、场地和品种。'
  panel.append(note)
  function update(active){
    panel.hidden=!active
    if(!active)selected=all
    for(const b of panel.querySelectorAll('button')){
      b.classList.toggle('active',b.dataset.use===selected)
      b.setAttribute('aria-pressed',b.dataset.use===selected)
    }
    const link=document.querySelector('.language a')
    for(const el of [location,link]){
      const url=new URL(el.href)
      if(active)url.searchParams.set('use',selected)
      else{
        url.searchParams.delete('use')
        if(url.hash==='#landscape')url.hash=''
      }
      if(el===link)link.href=url.href
      else if(url.href!==location.href)try{history.replaceState(history.state,'',url)}catch{}
    }
  }
  return {
    initial,update,
    reset(){selected=all},
    matches(latin){return panel.hidden||codes[latin]!==null&&(selected===all||codes[latin].includes(selected))},
    tags(latin){
      const tags=[...(codes[latin]||'')].map(k=>'<span data-use="'+k+'">'+titles[k]+'</span>')
      return '<span class="tags use-tags">'+(tags.join('')||'<span>'+(en?'Wild plant':'野生识别')+'</span>')+'</span>'
    }
  }
}
