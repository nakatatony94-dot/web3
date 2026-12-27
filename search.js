// Shared by both guides. Scientific names are stable keys for search and favorites.
function createSearch(records) {
  const normalize = text => text.normalize('NFKD').toLowerCase()
    .replace(/\p{M}/gu,'').replace(/[’'‘]/g,'').replace(/×/g,' x ')
    .replace(/池衫/g,'池杉').replace(/[^\p{L}\p{N}]+/gu,' ').trim()
  const index = new Map(Object.entries(records).map(([latin,fields])=>{
    const words = [latin,...fields].map(normalize)
    return [latin,[...words, ...words.map(s=>s.replace(/ /g,'')),
      words[0].replace(/ (x|var|f) /g,' ')].join(' ')]
  }))
  return query=>{
    const terms=normalize(query).split(/\s+/)
    return latin=>index.has(latin) && terms.every(t=>index.get(latin).includes(t))
  }
}
if(typeof module!=='undefined') module.exports=createSearch
else {
  window.guideSearch=createSearch(window.guideNames)
  const input=document.querySelector('input[type=search]')
  const params=new URLSearchParams(location.search)
  input.value=params.get('q')||''
  function syncQuery(){
    const url=new URL(location.href)
    const q=input.value.trim()
    if(q) url.searchParams.set('q',q)
    else url.searchParams.delete('q')
    if(url.href!==location.href){
      try { history.replaceState(history.state,'',url) } catch {}
    }
    const switcher=document.querySelector('.language a')
    const other=new URL(switcher.href)
    if(q) other.searchParams.set('q',q)
    else other.searchParams.delete('q')
    if(switcher.lang==='zh-CN') other.searchParams.set('lang','zh')
    switcher.href=other.href
  }
  window.syncGuideQuery=syncQuery
  syncQuery()
}
