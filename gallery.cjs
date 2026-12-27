const fs=require('node:fs')
const order=new Intl.Collator('zh-CN',{numeric:true})
function list(id,warn=console.warn){
  if(!/^[a-z0-9.-]+$/.test(id)||id==='.'||id==='..')throw Error('无效照片目录 '+id)
  const dir='photos/'+id
  if(!fs.lstatSync(dir).isDirectory())throw Error('照片目录异常 '+dir)
  const images=[]
  for(const f of fs.readdirSync(dir,{withFileTypes:true})){
    if(f.name.startsWith('.')||f.name==='Thumbs.db')continue
    const file=dir+'/'+f.name
    if(!f.isFile()||!/\.(jpe?g|png|webp|avif)$/i.test(f.name)){
      warn('跳过不支持的文件或子目录 '+file)
      continue
    }
    const size=fs.statSync(file).size
    if(!size || size>25*1024*1024)throw Error('照片为空或超过 25 MiB，未写入图集 '+file)
    images.push(f.name)
  }
  return images.sort(order.compare)
}
function markup(id,name,images,en){
  if(!images.length)return en?'<p class="pending">No field photographs yet.</p>':'<p class="pending">作者尚未上传实拍照片</p>'
  return '<div class="gallery">'+images.map((f,i)=>{
    const url=(en?'../':'')+'photos/'+id+'/'+encodeURIComponent(f)
    const alt=name.replaceAll('"','&quot;')+(en?' photograph ':'实拍照片 ')+(i+1)
    return '<a href="'+url+'"><img loading="lazy" src="'+url+'" alt="'+alt+'"></a>'
  }).join('')+'</div>'
}
module.exports={list,markup}
