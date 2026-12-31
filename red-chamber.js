const articles=[...document.querySelectorAll('article')]
const input=document.querySelector('input'),select=document.querySelector('select')
const english=document.documentElement.lang==='en'
const other=document.querySelector('#switch')
const index=articles.map(a=>(a.dataset.terms+' '+a.textContent).toLowerCase())
function showStories(){
  const query=input.value.trim().toLowerCase().split(/\s+/)
  let count=0
  articles.forEach((a,i)=>{
    a.hidden=!!((select.value&&a.dataset.chapter!==select.value)||!query.every(q=>index[i].includes(q)))
    if(!a.hidden)count++
  })
  document.querySelector('output').textContent=english?count+(count===1?' story':' stories'):'共 '+count+' 则'
  document.querySelector('#empty').hidden=count>0
  const target=document.getElementById(location.hash.slice(1))
  other.hash=target&&!target.hidden?location.hash:''
}
document.querySelector('.filters').hidden=false
input.oninput=select.onchange=showStories
document.querySelector('button').onclick=()=>{input.value=select.value='';showStories();input.focus()}
window.onhashchange=showStories
showStories()
