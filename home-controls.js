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
