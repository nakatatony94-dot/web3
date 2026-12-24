const fs=require('fs')
const base='https://cityflora.org/'
const entries=[], cards=[]
const escapeHTML=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;')
function metadata(title,description,url,data){
 const json=JSON.stringify({'@context':'https://schema.org',url,name:title,description,inLanguage:'zh-CN',...data}).replaceAll('<','\\u003c')
 return `<title>${escapeHTML(title)}</title>
<meta name="description" content="${escapeHTML(description)}">
<link rel="canonical" href="${url}">
<script type="application/ld+json">${json}</script>`
}
process.chdir(__dirname)
const plants=require('vm').runInNewContext(fs.readFileSync('plants.js','utf8')+'\nplants')
const treeRefs={
  "zelkova-serrata": "<a href=\"https://www.jaf.ac.cn/index.php?s=%2FMobile%2FShow%2Findex%2Fcid%2F41%2Fid%2F1047.html\">江苏省林业科学研究院 · 榉树</a>",
  "celtis-sinensis": "<a href=\"https://plant.sdut.edu.cn/2023/0801/c11043a492830/page.htm\">山东理工大学 · 朴树</a>",
  "triadica-sebifera": "<a href=\"https://www.jaf.ac.cn/index.php?s=%2FMobile%2FShow%2Findex%2Fcid%2F41%2Fid%2F372.html\">江苏省林业科学研究院 · 乌桕</a>",
  "catalpa-bungei": "<a href=\"https://hbzjj.huaibei.gov.cn/group3/M00/03/88/CqETMmaY7tmAAxJLABwTjYAA6OU017.pdf#page=22\">淮北市住房和城乡建设局 · 树种图册 · 楸树</a>"
}
const notes={
'zelkova-serrata':["榉属","榉树是落叶乔木。树干上的灰褐色老皮会成片脱落，露出深浅不一的斑块。枝上结的小核果几乎没有果梗，常贴在叶腋，远看很难发现。","对光看叶片，两排侧脉像梳齿一样伸向叶缘，每条侧脉通常通向一个带短尖的锯齿。","和朴树比较时，沿着叶缘从叶尖看到叶柄。榉树的齿列通常延伸到叶片下部，朴树的浅齿多集中在上半部。","江苏、浙江、安徽等地有分布，向北可见于山东、辽宁等地。野外可在溪边、河谷疏林中观察。"],
'celtis-sinensis':["朴属","朴树是落叶乔木，树皮灰色，表面较平滑。春季细小的花藏在新枝的叶腋里。核果近球形，单生或两枚并生，成熟时呈红褐色。","从叶柄与叶片交界处往上看，有三条显眼的叶脉向上伸展，叶基左右两侧常不对称。","叶缘下半段通常平滑，浅锯齿集中在中部以上。与榉树相比，朴树的果梗更容易看清。","中国淮河流域、秦岭以南至华南多地有分布，长江中下游也很常见。越南、老挝等地亦有记录。"],
'triadica-sebifera':["乌桕属","乌桕是落叶乔木，枝条向四周舒展。雌花和雄花生在同一株树上，花序长在枝端。秋季同一树冠中常能同时看到绿、黄、红几种颜色。","叶片近菱形，最宽处在中部附近，边缘平滑，叶尖突然拉长，细长的叶柄使叶片容易随风转动。","秋冬看枝梢，深色蒴果成熟后裂开，露出常为三粒的白色种子。白色来自包裹种子的蜡质外层。","中国主要分布于黄河以南，向西北可达陕西和甘肃。喜光、耐水湿，在江南河岸和池塘边容易见到。"],
'catalpa-bungei':["梓属","楸树是原产中国的落叶乔木。春末，枝顶聚着一簇簇淡粉色的花，花冠下部连成筒，上部向外展开。花后结出的细长蒴果从枝头垂下。","叶片多呈三角状卵形，叶尖逐渐收窄，叶柄较长。结果时注意看枝间细长下垂的蒴果。","区分楸树和梓树时，先看花冠底色。楸树常为淡粉色，花喉有两道黄色条纹和暗紫色斑点，梓树的花通常偏黄白。","主要分布于黄河和长江流域，北京、河北、安徽和浙江等地可见。城市中常栽作行道树或庭荫树。"],
'ginkgo-biloba':['银杏属','银杏是落叶乔木，也是银杏属现存的唯一物种。它属于裸子植物，雌雄通常分株。人们常说的“银杏果”其实是种子，外面肉质的部分是外种皮。','长枝上的叶片彼此分开，短枝上的叶片则像一束展开的小扇子。','对着光看，细脉从叶柄顶端向外反复分叉，没有贯穿叶片的中央主脉。','原产中国，华中和东南部有记录。如今在世界多个温带地区都有栽培。街道上成行的银杏多为人工栽植。'],
'magnolia-denudata':['木兰属','白玉兰又称玉兰，是落叶乔木。花芽在上一年就已形成，经过冬天，早春枝头先开花，随后才长出成片的新叶。','冬季先找枝端饱满的花芽，外面的芽鳞密被灰白色长毛。','花朵直立，白色花被片常为九枚。叶片靠近顶端处较宽，向叶柄方向渐窄。','原产中国东部和南部。江南园林、庭院及城市绿地中广泛栽培，其他温带地区也有引种。'],
'cinnamomum-camphora':['樟属','香樟是常绿阔叶乔木，树冠宽大。春季新叶展开时，部分老叶会逐渐变红并脱落。初夏前后开出细小的黄绿色花，果实成熟时呈紫黑色。','叶片互生，叶缘平整或略起伏。主脉和靠近叶基发出的一对侧脉格外明显。','翻看叶背，侧脉与主脉交会处常有小窝。轻揉新鲜落叶，可以闻到樟香。','分布于东亚，中国长江流域以南及日本等地均可见。江南城市常把它栽作行道树和庭荫树。'],
'acer-palmatum':['槭属','鸡爪槭是落叶小乔木，树冠常向两侧舒展。园艺品种的叶色和裂片宽窄变化很大，既有常见的绿叶类型，也有生长季呈紫红色的类型。','沿枝条找成对的叶柄。掌状叶片常深裂成五至七片，裂片尖长，边缘有细锯齿。','果实由两枚带翅的小果组成，展开像一对小翅膀。仅凭秋季叶色难以确定种类。','日本中南部和朝鲜半岛东南部有自然分布。中国江南庭园及世界许多温带地区都有栽培。'],
'osmanthus-fragrans':['木犀属','桂花的植物学名称为木犀，是常绿灌木或小乔木。细小的花在叶腋聚集成簇，花冠通常分成四裂。不同品种的花色从乳白、淡黄到橙红都有。','叶片在枝上两两相对，质地厚实。叶缘有的平滑，有的在上半部带细齿。','顺着叶柄找到它与枝条相接的地方，花簇常藏在这里。秋天靠近树冠往往先闻到香气。','中国、日本及东南亚部分地区有分布。在中国长江流域及其以南栽培广泛，苏州的庭院和公园中很常见。'],
'rosa-chinensis':['蔷薇属','月季花是木本灌木，在适宜条件下可多次开花。它参与了许多现代月季品种的育成。城市花坛里常见的园艺杂交品种，不能仅凭花色归为这个原种。','沿着叶轴观察，一片复叶通常有三至五枚小叶，最顶端单独一枚，小叶边缘有锯齿。','叶柄基部有托叶，枝条上常有弯曲的皮刺。观察时可把枝、叶和花一起拍下。','原产中国中部和南部。月季及其园艺后代已在世界各地广泛栽培，常见于花境、庭院和道路绿带。'],
'hydrangea-macrophylla':['绣球属','绣球是落叶灌木。枝头看似一朵大花的结构，实际是许多小花组成的花序。常见园艺类型有圆球状花序，也有中央小花密集、周围一圈大花的平顶花序。','叶片宽大，成对生长，边缘有明显锯齿，侧脉从中脉向两边伸展。','显眼的彩色部分主要是扩大的萼片。部分品种花色会随土壤条件改变，不能只凭蓝色或粉色判断品种。','东亚有分布，日本有野生种群。中国各地庭院、公园常见栽培，江南地区可在林缘和半阴花境中观察。'],
'taraxacum-mongolicum':['蒲公英属','蒲公英是多年生草本，叶片贴近地面展开。每一朵看似完整的黄色小花，其实是许多舌状花组成的头状花序。果实成熟后，顶端的冠毛聚成白色绒球。','叶缘有深浅不同的裂口，侧裂片常向叶基方向倾斜。花葶从叶丛中抽出，顶端只有一个花序。','翻看花序背面，总苞片尖端常有小角状突起。同属植物外形相似，确认到种还需查看总苞和成熟果实。','《Flora of China》列出的可确认地区包括河北、山西、四川和西藏。江苏省林科院还列有江苏、浙江等地的记录。草地、路边和河滩常见蒲公英属植物。']
}
for(const [name,latin,family,habit,shape,alias,note,img] of plants){
 const id=latin.toLowerCase().replaceAll(' ','-')
 const [genus,intro,a,b,area]=notes[id]
 const url=base+id
 entries.push({'@type':'ListItem',position:entries.length+1,name,url})
 cards.push(`<div class="card"><a class="open" href="${id}.html"><img alt="${name}（${latin}）植物示意图" src="${img}"><h3><small>${habit}</small>${name}</h3><i>${latin}</i></a></div>`)
 const head=metadata(`${name}（${latin}）识别特征与分布｜城市植物图鉴`,
  `${name}（${latin}），${family}${genus}，别名${alias.replaceAll(' ','、')}。${a}${area.split('。')[0]}。`,url,{
   '@type':'WebPage',isPartOf:{'@type':'WebSite',name:'城市植物图鉴',url:base},
   mainEntity:{'@type':'Taxon',name:latin,alternateName:[name,...alias.split(' ')],taxonRank:'species',image:base+img}
  })
 const dir='photos/'+id
 fs.mkdirSync(dir,{recursive:true})
 const photos=fs.readdirSync(dir).filter(f=>/\.(jpe?g|png|webp|avif)$/i.test(f)).sort()
 const refs=treeRefs[id] || (id==='taraxacum-mongolicum'?'<a href="https://www.jaf.ac.cn/index.php?s=%2FShow%2Findex%2Fcid%2F41%2Fid%2F1451.html">江苏省林业科学研究院 · 蒲公英</a>　<a href="https://www.iplant.cn/foc/pdf/Asteraceae.pdf#page=378">Flora of China · 菊科</a>':`<a href="https://plants.ces.ncsu.edu/plants/${id}/">北卡罗来纳州立大学 · Plant Toolbox</a>`)
 fs.writeFileSync(id+'.html',`<!doctype html>
<html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
${head}<link rel="stylesheet" href="style.css">
<body class="profile"><header><div class="wrap"><a class="brand" href="index.html">城市植物图鉴</a><a href="index.html">← 返回名录</a></div></header>
<main class="wrap"><aside><img alt="${name}植物示意图" src="${img}">AI 示意图 · 仅供参考</aside>
<div><h1>${name}</h1><i lang="la">${latin}</i><p>${family}　/　${genus}　/　${habit}<br>别名　${alias}</p>
<h2>植物学介绍</h2><p>${intro}</p><h2>识别特征</h2><ul><li>${a}</li><li>${b}</li></ul>
<h2>分布区域</h2><p>${area}</p>
<h2>实拍图集</h2>${photos.length?'<div class="gallery">'+photos.map((f,n)=>`<a href="${dir}/${encodeURIComponent(f)}"><img loading="lazy" src="${dir}/${encodeURIComponent(f)}" alt="${name}实拍照片 ${n+1}"></a>`).join('')+'</div>':'<p class="pending">作者尚未上传实拍照片</p>'}
<h2>参考资料</h2><p>正文由 AI 根据以下资料整理，非原文转载。</p>${refs}<br><a href="https://www.iplant.cn/info/${encodeURIComponent(latin)}">植物智 · ${latin}</a>
</div></main><footer>城市植物图鉴　·　<a href="index.html">浏览全部植物</a></footer></body></html>`)
}

// Preserve the editable homepage and regenerate only the marked sections.
let home=fs.readFileSync('index.html','utf8')
function insert(key,value){
 const start='<!-- '+key+':start -->', end='<!-- '+key+':end -->'
 const i=home.indexOf(start), j=home.indexOf(end)
 if(i<0 || j<i) throw Error('index.html 缺少标记 '+key)
 home=home.slice(0,i+start.length)+'\n'+value+'\n'+home.slice(j)
}
insert('seo',metadata('城市植物图鉴｜常见乔木、灌木与草本植物识别',
 '按名称、学名或叶形查找城市常见植物。对照银杏、香樟、白玉兰等植物的示意图，了解叶片、花果等识别特征及分布区域。',base,
 {'@type':'CollectionPage',mainEntity:{'@type':'ItemList',numberOfItems:entries.length,itemListElement:entries}}))
insert('cards',cards.join('\n'))
fs.writeFileSync('index.html',home)
const urls=[base,...entries.map(e=>e.url)]
fs.writeFileSync('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u=>'  <url><loc>'+u+'</loc></url>').join('\n')}
</urlset>
`)
