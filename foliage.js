const cards=[...document.querySelectorAll('.leaf')]
const find=document.querySelector('input'),filterSelect=document.querySelector('select')
const langLink=document.querySelector('#switch'),english=document.documentElement.lang==='en'
function update(){
  const words=find.value.trim().toLowerCase().split(/\s+/)
  let n=0
  for(const card of cards){
    card.hidden=!!(filterSelect.value&&!card.dataset.filter.split(' ').includes(filterSelect.value))||!words.every(w=>card.dataset.terms.toLowerCase().includes(w))
    if(!card.hidden)n++
  }
  document.querySelector('output').textContent=english?n+(n===1?' plant':' plants'):'共 '+n+' 种'
  document.querySelector('#empty').hidden=n>0
  langLink.hash=cards.some(c=>'#'+c.id===location.hash&&!c.hidden)?location.hash:''
}
document.querySelector('.filters').hidden=false
find.oninput=filterSelect.onchange=window.onhashchange=update
document.querySelector('button').onclick=()=>{find.value=filterSelect.value='';update();find.focus()}
update()
