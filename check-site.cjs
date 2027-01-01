const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path')
const assert=require('node:assert/strict')
process.chdir(__dirname)
const read=f=>fs.readFileSync(f,'utf8')
const {plants,plantSlug,viewingCalendar,tagMarkup}=vm.runInNewContext(
  read('plants.js')+'\n'+read('seasons.js')+'\n;({plants,plantSlug,viewingCalendar,tagMarkup})')
const en=require('./plants-en.js')
const rows=read('植物中文名与照片文件夹对照表.csv').trim().split(/\r?\n/).slice(1)
const ids=plants.map(p=>plantSlug(p[1]))
function sources(){
  assert.equal(new Set(ids).size,plants.length,'Duplicate slug')
  assert.equal(Object.keys(en).length,plants.length,'English count')
  assert.equal(rows.length,plants.length,'CSV count')
  const doc=read('照片维护说明.md')
  for(const [zh,latin,,,,,,img] of plants){
    const id=plantSlug(latin)
    assert(en[latin] && viewingCalendar[latin],latin)
    // Catch swapped language fields before generating profiles and share cards.
    assert(/[a-z]{3}/i.test(en[latin].intro),latin+' missing English introduction')
    const distribution=read(id+'.html').match(/<h2>分布区域<\/h2>\s*<p>(.*?)<\/p>/s)?.[1]
    assert(distribution && /\p{Script=Han}/u.test(distribution),id+' missing Chinese distribution')
    assert(read(id+'.html').includes('<h1>'+zh+'</h1>'),id)
    assert(rows.some(line=>line.startsWith('"'+zh+'","'+id+'",')&&/,"[A-Z]"$/.test(line)),id+' CSV')
    assert(doc.includes(zh+' photos/'+id),id+' photo guide')
    assert(fs.existsSync('photos/'+id+'/.gitkeep') && fs.existsSync(img),id+' assets')
  }
}
function verify(){
  sources()
  const records=vm.runInNewContext(read('search-index.js'),{window:{}})
  const matches=require('./search.js')(records)
  const urls=new Set([...read('sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]))
  const root='https://cityflora.org/'
  assert.equal(urls.size,2*(plants.length+9))
  assert(read('robots.txt').includes(root+'sitemap.xml'))
  assert(read('.assetsignore').includes('.git/'))
  const cache=vm.runInNewContext(read('daily-local.js'),{window:{}})
  for(const [zh,latin,family,habit,,aliases] of plants){
    const id=plantSlug(latin),e=en[latin]
    const genus=records[latin].at(-1)
    assert(genus.endsWith('属')&&matches(genus)(latin),latin+' genus index')
    for(const query of [zh,latin,e.name,e.alias,family,e.family,...aliases.split(' ').filter(Boolean)]){
      assert(matches(query)(latin),latin+' search '+query)
    }
    if(habit!=='地衣')assert(cache[id]&&read(id+'.html').includes(cache[id])&&!cache[id].includes('photos/'),id+' daily')
  }
  const relatedIds=new Map()
  const landscape=require('./landscape.cjs')
  const useById=new Map(plants.map(([,latin])=>[plantSlug(latin),landscape.uses[latin]]))
  for(const prefix of ['','en/']){
    const home=read(prefix+'index.html')
    assert.equal(home.split('id="foliage"').length,2)
    assert.equal(home.split('id="native"').length,2)
    assert.equal(home.split('id="garden"').length,2)
    for(const section of ['foliage','native','garden'])for(const [key,groups] of Object.entries(require('./'+section+'.cjs'))){
      const id=key+'-'+section,page=read(prefix+id+'.html')
      assert(urls.has(root+prefix+id)&&home.includes('href="'+id+'.html"')&&fs.existsSync(id+'.jpg'))
      const names=groups.flatMap(group=>group[2].split(' ').map(pair=>pair.split(':')[0]))
      assert.equal(page.split('class="leaf"').length-1,names.length)
      for(const name of names){
        const slug=plantSlug(plants.find(p=>p[0]===name)[1])
        assert(page.includes('id="'+slug+'"')&&page.includes('href="'+slug+'.html"'),name)
        assert.equal(read(prefix+slug+'.html').split('href="'+id+'.html#'+slug+'"').length,2)
      }
    }
    const special=read(prefix+'red-chamber.html')
    const buddhist=read(prefix+'buddhist-plants.html')
    assert(urls.has(root+prefix+'buddhist-plants')&&home.split('href="buddhist-plants.html"').length===2)
    const readings=require('./buddhist-plants.cjs')
    assert.equal(buddhist.split('<article id=').length-1,readings.length)
    for(const [,name,,,cn,eng] of readings){
      const slug=plantSlug(plants.find(p=>p[0]===name)[1])
      assert(buddhist.includes('<article id="'+slug+'"')&&buddhist.includes(prefix?eng:cn)&&buddhist.includes('href="'+slug+'.html"'),name)
      assert.equal(read(prefix+slug+'.html').split('href="buddhist-plants.html#'+slug+'"').length,2,name)
    }
    assert(urls.has(root+prefix+'red-chamber')&&home.includes('href="red-chamber.html"'))
    const stories=[...special.matchAll(/<article id="([^"]+)"/g)]
    assert.equal(new Set(stories.map(m=>m[1])).size,require('./red-chamber.cjs').length)
    for(const [,asset] of special.matchAll(/(?:src|href)="([^"#?]+)(?:\?[^"]*)?"/g)){
      if(!asset.startsWith('https:'))assert(fs.existsSync(path.resolve(prefix,asset)),asset)
    }
    for(const [,slug] of special.matchAll(/class="botany" href="([^"]+).html"/g)){
      assert(read(prefix+slug+'.html').includes('class="novel-links"'),slug)
    }
    assert.equal(home.match(/class="card"/g).length,plants.length)
    for(const slug of ['',...ids]){
      const file=prefix+(slug||'index')+'.html',html=read(file),url=root+prefix+slug
      if(slug){
        for(const [,anchor] of html.matchAll(/href="red-chamber.html#([^"]+)"/g))assert(special.includes('id="'+anchor+'"'),file+' novel link')
        const uses=useById.get(slug)
        const sections=[...html.matchAll(/<div class="landscape-profile">([\s\S]*?)<\/div>/g)]
        assert.equal(sections.length,uses===null?0:1,file+' landscape section')
        if(uses!==null){
          const links=[...sections[0][1].matchAll(/href="index\.html\?use=([A-Z])#landscape">([^<]+)<\/a>/g)]
          assert.deepEqual(links.map(([,key])=>landscape.labels[key][0]),uses,file+' use links')
          for(const [,key,label] of links)assert.equal(label,landscape.labels[key][prefix?1:0],file+' use language')
        }
        const scripts=[...html.matchAll(/<script defer src="(?:\.\.\/)?media\.js" data-card="([^"]+)"/g)]
        assert.equal(scripts.length,1,file+' media script')
        const data=JSON.parse(scripts[0][1].replaceAll('&quot;','"').replaceAll('&lt;','<').replaceAll('&amp;','&'))
        assert(data.id===slug&&data.zh&&data.name&&data.zhIntro&&data.intro,file+' bilingual card')
        const qr=new (require('./vendor/QRCode'))(-1,0)
        qr.addData(url)
        qr.make()
        const bits=Buffer.from(data.code,'base64')
        assert(data.size===qr.moduleCount&&qr.modules.flat().every((dark,i)=>dark===!!(bits[i>>3]&(1<<(i%8)))),file+' QR target')
        const blocks=html.split('<div class="related-grid">')
        assert.equal(blocks.length,2,file+' related section')
        const grid=blocks[1].split('</div>')[0]
        const targets=Array.from(grid.matchAll(/<a href="([^"]+)\.html">/g),m=>m[1])
        assert(targets.length>=3&&targets.length<=5&&new Set(targets).size===targets.length,file+' related count')
        assert(targets.every(t=>t!==slug&&ids.includes(t)),file+' related target')
        assert.equal((grid.match(/<span>[^<]+<\/span>/g)||[]).length,targets.length,file+' related reasons')
        if(prefix)assert.deepEqual(targets,relatedIds.get(slug),file+' bilingual recommendations')
        else relatedIds.set(slug,targets)
      }
      assert(urls.has(url)&&html.includes('rel="canonical" href="'+url+'"'),file+' URL')
      assert(home.includes('href="'+(slug||'index')+'.html"'),file+' card')
      for(const lang of ['zh-CN','en','x-default']){
        assert(html.includes('hreflang="'+lang+'" href="'+root+(lang==='en'?'en/':'')+slug+'"'),file+' '+lang)
      }
      const json=JSON.parse(html.match(/ld\+json">(.*?)<\/script>/)[1])
      assert(json.url===url && json.inLanguage===(prefix?'en':'zh-CN'),file+' JSON-LD')
      assert(html.includes('property="og:url" content="'+url+'"')&&html.includes('name="twitter:card"'),file+' social')
      assert(html.includes('class="language"')&&html.includes('i18n.js'),file+' language')
      for(const [,href] of html.matchAll(/(?:href|src)="([^"]+)"/g)){
        if(/^(?:https?:|mailto:|#)/i.test(href))continue
        const local=decodeURIComponent(href.split(/[?#]/)[0])
        assert(fs.existsSync(path.resolve(path.dirname(file),local)),file+' '+href)
      }
    }
  }
  require('node:child_process').execFileSync(process.execPath,['update-photos.cjs','--check'],{stdio:'inherit'})
  console.log('检查通过：'+plants.length+' 组双语条目，'+urls.size+' 个页面。')
}
module.exports={sources,verify,plants,plantSlug,tagMarkup}
if(require.main===module)verify()
