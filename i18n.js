// Only explicit language choices change the preference. Keep deep links intact.
(() => {
  const key = 'cityflora.language'
  const link = document.querySelector('.language a')
  if (!link) return
  link.addEventListener('click', () => {
    try { localStorage.setItem(key, link.lang) } catch {}
  })
  if (!document.querySelector('.hero')) return
  // A direct /en/ visit always stays in English. Preserve the Chinese switch
  // even in browsers that block local storage.
  if (document.documentElement.lang === 'en') {
    const target = new URL(link.href)
    target.searchParams.set('lang','zh')
    link.href = target.href
    return
  }
  const requested = new URLSearchParams(location.search).get('lang')
  if (requested === 'zh' || requested === 'zh-CN') {
    try { localStorage.setItem(key, 'zh-CN') } catch {}
    return
  }
  if (location.hash) return
  let preference
  try { preference = localStorage.getItem(key) } catch {}
  const languages = navigator.languages?.length ? navigator.languages : [navigator.language]
  const supported = languages.find(tag => /^(zh|en)(-|$)/i.test(tag))
  const english = preference ? preference === 'en' : /^en(-|$)/i.test(supported)
  if (requested === 'en' || english) {
    const target = new URL(link.href)
    target.search = location.search
    location.replace(target.href)
  }
})()
