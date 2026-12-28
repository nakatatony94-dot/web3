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
