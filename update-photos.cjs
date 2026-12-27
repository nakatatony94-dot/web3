const fs = require('node:fs')
const path = require('node:path')
const { randomUUID } = require('node:crypto')
const empty = '<p class="pending">作者尚未上传实拍照片</p>'
const heading = '<h2>实拍图集</h2>'
const gallery = /^<div class="gallery">(?:<a href="[^"]+"><img loading="lazy" src="[^"]+" alt="[^"]*"><\/a>)+<\/div>/
const photos=require('./gallery.cjs')
const check=process.argv.includes('--check')

function update() {
  process.chdir(__dirname)
  const changes = []
  let count = 0
  const dirs = fs.readdirSync('photos', { withFileTypes: true }).filter(d => d.isDirectory())
  const catalog=require('node:vm').runInNewContext(fs.readFileSync('plants.js','utf8')+';plants.map(p=>plantSlug(p[1]))')
  const found=new Set(dirs.map(d=>d.name))
  if(found.size!==catalog.length||catalog.some(id=>!found.has(id)))throw Error('照片目录与植物名录不一致，请先核对 photos。')
  for (const { name: id } of dirs) {
    const images=photos.list(id)
    count += images.length
    plan(id,images,false)
    plan(id,images,true)
  }

  function plan(id,images,english) {
    const file = path.join(english ? 'en' : '.', id + '.html')
    const marker = english ? '<h2>Field photographs</h2>' : heading
    const placeholder = english ? '<p class="pending">No field photographs yet.</p>' : empty
    if (id.toLowerCase() === 'index' || !fs.lstatSync(file).isFile()) throw Error(file)
    const html = fs.readFileSync(file, 'utf8')
    const name = html.match(/<h1>([^<]+)</)?.[1].trim()
    const parts = html.split(marker)
    if (!name || parts.length !== 2 || html.includes('\uFFFD')) throw Error(file + ' 页面结构或编码异常')
    const tail = parts[1].trimStart()
    const old = tail.startsWith(placeholder) ? placeholder : tail.match(gallery)?.[0]
    if (!old) throw Error(file + ' 含自定义图集，请先检查')
    const next=photos.markup(id,name,images,english)
    if (next !== old) {
      const start = html.length - tail.length
      changes.push({ file, name, size: images.length, data: html.slice(0, start) + next + tail.slice(old.length) })
    }
  }
  if(check){
    console.log('只读检查：'+count+' 张照片，'+changes.length+' 页待同步。')
    for(const change of changes) console.log(change.file)
    if(changes.length)process.exitCode=1
    return
  }
  // Validate all pages before writing. Replace each changed page atomically.
  for (const { file, name, size, data } of changes) {
    const temp = file + '.' + randomUUID() + '.tmp'
    try {
      fs.writeFileSync(temp, data, { flag: 'wx' })
      fs.renameSync(temp, file)
    } finally {
      if (fs.existsSync(temp)) fs.unlinkSync(temp)
    }
    console.log(name, size + ' 张', file)
  }
  console.log('已检查 ' + dirs.length + ' 个目录，共 ' + count + ' 张照片，更新 ' + changes.length + ' 个页面。')
}

try { update() } catch (error) {
  console.error('更新中止，请检查后重试。', error.message)
  process.exitCode = 1
}
