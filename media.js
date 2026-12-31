(() => {
  'use strict'
  const data=JSON.parse(document.currentScript.dataset.card)
  const en=document.documentElement.lang==='en'
  const t=(zh,english)=>en?english:zh
  const art=document.querySelector('aside img')
  const close=t('关闭','Close'), zoom=t('放大查看','Zoom in'), card=t('分享卡片','Share card')
  const actions=document.createElement('div')
  actions.className='media-actions'
  actions.innerHTML='<button>＋ '+zoom+'</button><button>'+card+'</button>'
  art.parentElement.append(actions)
  const modal=document.createElement('dialog')
  modal.className='media-modal'
  document.body.append(modal)
  let dispose=()=>{}
  function cleanup(){dispose();dispose=()=>{};modal.replaceChildren()}
  modal.onclose=()=>{if(!modal.open)cleanup()}
  modal.onclick=e=>{if(e.target===modal)modal.close()}
  function open(title,body){
    cleanup()
    modal.innerHTML='<div class="media-box"><div class="media-head"><strong></strong><button aria-label="'+close+'">×</button></div>'+body+'</div>'
    modal.setAttribute('aria-label',title)
    modal.querySelector('strong').textContent=title
    modal.querySelector('button').onclick=()=>modal.close()
    modal.showModal()
  }
  function inspect(src,alt){
    open(alt,'<div class="lens"><img draggable="false" alt=""></div><div class="media-tools"><button aria-label="'+t('缩小','Zoom out')+'">−</button><output></output><button aria-label="'+zoom+'">＋</button><button>'+t('复位','Reset')+'</button><small>'+t('双指或滚轮缩放，拖动查看','Pinch or scroll to zoom, drag to pan')+'</small></div>')
    const stage=modal.querySelector('.lens'),img=stage.firstChild
    const [minus,plus,reset]=modal.querySelectorAll('.media-tools button')
    const points=new Map()
    let scale=1,x=0,y=0
    function paint(){
      const dx=Math.max(0,(img.width*scale-stage.clientWidth)/2)
      const dy=Math.max(0,(img.height*scale-stage.clientHeight)/2)
      x=Math.max(-dx,Math.min(dx,x));y=Math.max(-dy,Math.min(dy,y))
      img.style.transform='translate('+x+'px,'+y+'px) scale('+scale+')'
      modal.querySelector('output').value=Math.round(scale*100)+'%'
      minus.disabled=scale<=1;plus.disabled=scale>=8
    }
    function change(value,px=0,py=0){
      const next=Math.min(8,Math.max(1,value))
      x=px+(x-px)*next/scale;y=py+(y-py)*next/scale
      scale=next;paint()
    }
    img.alt=alt;img.onload=paint;img.src=src
    minus.onclick=()=>change(scale/1.5)
    plus.onclick=()=>change(scale*1.5)
    reset.onclick=()=>change(1)
    const coord=e=>{
      const r=stage.getBoundingClientRect()
      return [e.clientX-r.left-r.width/2,e.clientY-r.top-r.height/2]
    }
    stage.onwheel=e=>{e.preventDefault();change(scale*Math.exp(-e.deltaY*.002),...coord(e))}
    stage.ondblclick=e=>change(scale>1?1:2.5,...coord(e))
    stage.onpointerdown=e=>{
      if(e.button!==0||points.size>=2)return
      stage.setPointerCapture(e.pointerId)
      points.set(e.pointerId,coord(e))
    }
    stage.onpointermove=e=>{
      const old=points.get(e.pointerId)
      if(!old)return
      const now=coord(e)
      points.set(e.pointerId,now)
      if(points.size===1){x+=now[0]-old[0];y+=now[1]-old[1];paint();return}
      const other=[...points.values()].find(p=>p!==now)
      const dist=p=>Math.hypot(p[0]-other[0],p[1]-other[1])
      if(dist(old)>0)change(scale*dist(now)/dist(old),...other)
    }
    stage.onpointerup=stage.onpointercancel=stage.onlostpointercapture=e=>points.delete(e.pointerId)
    const resize=new ResizeObserver(paint)
    resize.observe(stage)
    modal.onkeydown=e=>{
      const delta={ArrowUp:[0,60],ArrowDown:[0,-60],ArrowLeft:[60,0],ArrowRight:[-60,0]}[e.key]
      if(delta){e.preventDefault();x+=delta[0];y+=delta[1];paint()}
    }
    dispose=()=>{resize.disconnect();modal.onkeydown=null}
    paint()
  }
  actions.firstChild.onclick=art.onclick=()=>inspect(art.src,art.alt)
  for(const link of document.querySelectorAll('.gallery a')){
    link.onclick=e=>{
      if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return
      e.preventDefault();inspect(link.href,link.querySelector('img').alt)
    }
  }

  function draw(){
    const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d')
    const {zh,name,latin,zhIntro,intro,size,code}=data
    const serif='Georgia, "Songti SC", SimSun, serif'
    const sans='Arial, "Microsoft YaHei", sans-serif'
    function wrap(text,font,english){
      ctx.font=font
      const lines=[]
      let line=''
      for(const word of english?text.split(/\s+/):Array.from(text)){
        const next=line+(line&&english?' ':'')+word
        if(line&&ctx.measureText(next).width>940&&!/^[。，；、！？]/.test(word)){
          lines.push(line);line=word
        }else line=next
      }
      return [...lines,line]
    }
    const cnFont='36px '+sans,enFont='34px '+sans
    const cn=wrap(zhIntro,cnFont,false),eng=wrap(intro,enFont,true)
    canvas.width=1080;canvas.height=1460+cn.length*56+eng.length*46
    const h=canvas.height
    ctx.fillStyle='#fbf9ef';ctx.fillRect(0,0,1080,h)
    const ink='#183f31',olive='#516949'
    function label(str,x,y,font,color=ink,width=940){
      ctx.font=font;ctx.fillStyle=color;ctx.fillText(str,x,y,width)
    }
    const rule=y=>{ctx.fillStyle='#bfc9b5';ctx.fillRect(70,y,940,2)}
    label('城市植物图鉴',70,79,'bold 40px '+serif)
    label('CITY  FLORA',790,76,'bold 30px '+sans,olive,220)
    rule(111)
    const ratio=Math.min(934/art.naturalWidth,748/art.naturalHeight)
    const w=art.naturalWidth*ratio,ah=art.naturalHeight*ratio
    ctx.drawImage(art,(1080-w)/2,500-ah/2,w,ah)
    label(zh,70,976,'bold 78px '+serif)
    label(name,70,1044,'bold 50px '+serif)
    label(latin,70,1102,'italic 40px '+serif,olive)
    rule(1138)
    let y=1199
    for(const line of cn){label(line,70,y,cnFont);y+=56}
    y+=9
    for(const line of eng){label(line,70,y,enFont,'#3b5547');y+=46}
    rule(h-260)
    label('cityflora.org',70,h-146,'bold 54px '+serif)
    label('扫码查看图鉴  ·  Scan for the full profile',70,h-79,'30px '+sans,olive,680)
    const bits=atob(code),unit=Math.floor(226/(size+8)),side=unit*(size+8)
    const left=1010-side,top=h-241
    ctx.fillStyle='white';ctx.fillRect(left,top,side,side)
    ctx.fillStyle='#102c22'
    for(let i=0;i<size*size;i++)if(bits.charCodeAt(i>>3)&(1<<(i%8)))
      ctx.fillRect(left+(4+i%size)*unit,top+(4+Math.floor(i/size))*unit,unit,unit)
    return canvas
  }

  actions.lastChild.onclick=async()=>{
    open(t('双语分享卡片','Bilingual share card'),'<div class="card-preview"></div><div class="media-tools"><span role="status">'+t('正在生成…','Creating…')+'</span></div>')
    const preview=modal.querySelector('.card-preview'),tools=modal.querySelector('.media-tools')
    const status=tools.firstChild
    try{
      await art.decode()
      if(!preview.isConnected)return
      const canvas=draw()
      preview.append(canvas)
      const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'))
      if(!blob)throw Error()
      if(!preview.isConnected)return
      const url=URL.createObjectURL(blob)
      dispose=()=>URL.revokeObjectURL(url)
      const image=new Image()
      image.alt=data.zh+' · '+data.name;image.src=url
      preview.replaceChildren(image)
      const save=document.createElement('a')
      save.href=url;save.download='cityflora-'+data.id+'.png'
      save.textContent=t('保存图片','Save PNG')
      tools.prepend(save);status.textContent=''
      const payload={files:[new File([blob],save.download,{type:blob.type})]}
      if(navigator.share&&navigator.canShare?.(payload)){
        const share=document.createElement('button')
        share.textContent=t('分享','Share')
        share.onclick=async()=>{
          try{await navigator.share(payload)}
          catch(e){if(e.name!=='AbortError')status.textContent=t('请保存图片后分享','Save the image to share it.')}
        }
        tools.prepend(share)
      }
    }catch{
      if(location.protocol==='file:'){
        const online=document.createElement('a')
        online.href=document.querySelector('link[rel=canonical]').href
        online.textContent=t('打开在线详情页后保存','Open online profile to save')
        tools.replaceChildren(online)
      }else status.textContent=t('图片生成失败，请刷新重试','Could not create the image. Please reload.')
    }
  }
})()
