module.exports = function renderGuide(en, heading, intro, rows, ending) {
  const labels = en ? ['Symbolism','Flowering','In the garden'] : ['寓意','花期','特点与应用']
  const sections = rows.map(([title,...lines],i)=>{
    const items = lines.map((line,j)=>{
      const [label,body] = line.includes('|') ? line.split('|') : [labels[j],line]
      return '<li><strong>'+label+'</strong>'+(en?' — ':'：')+body+'</li>'
    })
    return '<section><h3>'+((rows.length%2 && i===rows.length-1)?'':(i+1)+'. ')+title+'</h3><ul>'+items.join('')+'</ul></section>'
  })
  return '<section class="garden-guide"><a href="#plant-list">'+(en?'Skip to plants':'跳至植物名录')+' ↓</a><h2>'+heading+'</h2><p>'+intro+'</p><div>'+sections.join('\n')+'</div><p>'+ending+'</p></section><h2 id="plant-list" tabindex="-1">'+(en?'Plant directory':'植物名录')+'</h2>'
}
