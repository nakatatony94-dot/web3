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
const {plants,tagMarkup}=require('vm').runInNewContext(fs.readFileSync('plants.js','utf8')+'\n({plants,tagMarkup})')
const treeRefs={
  "zelkova-serrata": "<a href=\"https://www.jaf.ac.cn/index.php?s=%2FMobile%2FShow%2Findex%2Fcid%2F41%2Fid%2F1047.html\">江苏省林业科学研究院 · 榉树</a>",
  "celtis-sinensis": "<a href=\"https://plant.sdut.edu.cn/2023/0801/c11043a492830/page.htm\">山东理工大学 · 朴树</a>",
  "triadica-sebifera": "<a href=\"https://www.jaf.ac.cn/index.php?s=%2FMobile%2FShow%2Findex%2Fcid%2F41%2Fid%2F372.html\">江苏省林业科学研究院 · 乌桕</a>",
  "catalpa-bungei": "<a href=\"https://hbzjj.huaibei.gov.cn/group3/M00/03/88/CqETMmaY7tmAAxJLABwTjYAA6OU017.pdf#page=22\">淮北市住房和城乡建设局 · 树种图册 · 楸树</a>"
}
const notes={
'metasequoia-glyptostroboides':["水杉属","水杉是落叶针叶乔木，树干挺直，树冠多呈圆锥形。春季新叶嫩绿，到了深秋，叶片转为红褐色，连同细小的侧枝一起脱落。","取一段落下的小枝观察，柔软扁平的叶片在枝轴两侧近乎成对排列，整个枝条像一根羽毛。","与池杉比较时，先看叶片是否平展。池杉的叶常贴近枝轴。再找水杉枝上的冬芽，它们往往成对出现。","原生种群集中在湖北、重庆和湖南交界一带。如今中国多地均有栽培，在江南的湖岸、河边和公园中常成行种植。"],
'broussonetia-papyrifera':["构属","构树是落叶乔木，雌花和雄花通常长在不同植株上。雄花序细长下垂，雌花序呈球形。成熟时，许多橙红色的小果密集聚在一起。","同一株树上的叶子可能很不一样。有些呈宽卵形，有些深裂成几个大裂片。叶面粗糙，叶背有柔毛。","结果时看果序的轮廓。构树的果序近球形，表面有许多突起，与桑树常见的长圆形桑葚不同。","原产亚洲，中国南北多地均可见。城里可留意向阳的墙边、空地和河堤，常有自然萌生的构树。"],
'ulmus-pumila':["榆属","榆树又称白榆，是落叶乔木。早春枝上先开出一簇簇不起眼的小花，随后长出薄而圆的翅果，俗称榆钱。","叶片互生，叶缘有锯齿。观察叶柄与叶片相接处，左右两侧常有些不对称。","把一枚榆钱对着光看，中间有一粒种子，周围是一圈薄翅。榉树的果实没有这圈薄翅，朴树则结近球形的小核果。","亚洲温带地区有分布，在中国东北、华北和西北较常见。村落周围、道路两侧和防护林中都有栽植。"],
'styphnolobium-japonicum':["槐属","国槐是落叶乔木，旧文献也常使用学名 Sophora japonica。夏季，枝端伸出分枝繁多的花序，乳白色的小花略带黄色。","一片复叶由多枚卵形小叶组成，顶端通常有一枚单独的小叶。沿枝条寻找叶柄基部，国槐没有刺槐常见的成对托叶刺。","果荚在种子之间明显收窄，像一串串珠子。若看到扁平的长荚和春季成串下垂的白花，可再对照刺槐。","原产中国，华北及长江流域均有栽培。老街、庭院和寺庙中常见树冠宽阔的国槐。"],
'firmiana-simplex':["梧桐属","梧桐是落叶乔木，树干和较年轻的枝条常呈青绿色，因而也叫青桐。夏季枝顶开出许多黄绿色小花，随后长出形状特别的果实。","宽大的叶片有长叶柄，通常分成三至五个浅裂片。叶缘大体平滑，叶基常呈心形。","果皮在种子完全成熟前就张开，像几只小船，圆种子沿着船边排列。街上俗称法国梧桐的悬铃木则挂着球形果序。","中国中部、南部和东部多地有分布，日本和越南等地也有记录。庭院和公园中常栽作庭荫树。"],
'platanus-x-acerifolia':["悬铃木属","悬铃木属有多种树木，这里介绍城市街道上常见的二球悬铃木。它是一球悬铃木与三球悬铃木的杂交种，成年树的枝条向两侧伸展，形成宽阔的树冠。","老树皮常呈不规则片状脱落，留下灰、绿、乳白相间的斑块。叶片互生，通常有三至五个裂片，边缘可见粗齿。","果序像小铃铛一样悬挂，一条长柄上常有两个球，也可能只有一个或超过两个。辨认时要结合叶形和树皮，不能只数一根果柄。","作为园艺杂交树种，在世界许多温带城市广泛栽培。中国长江流域的老街、校园及公园大道上常见。"],
'pseudocydonia-sinensis':["木瓜属","这里的木瓜是蔷薇科的落叶小乔木或灌木。春天，粉红色花朵在枝上单朵开放。秋天，椭圆至长圆形的果实转为金黄色，带有香气。","叶片互生，叶缘有细锯齿。树干上的老皮常呈小片状脱落，露出深浅相间的斑纹。","观察果实长在哪里。木瓜的果实长在分枝上，叶片小而完整。热带水果番木瓜的果实常紧贴主干，叶片宽大而深裂。","原产中国，中部和南部多地有栽培。江南园林和庭院中可观花、观果，也能在冬季观察树皮斑纹。"],
'magnolia-grandiflora':["木兰属","广玉兰是常绿乔木。春末到夏季，枝端的大型白花在浓绿的叶丛间开放，花瓣状的花被片厚实，花朵初开时形似荷花。","叶片厚而有光泽，叶缘平滑。翻到背面，许多植株的叶背有一层锈褐色绒毛，也有品种绒毛较少。","白玉兰常在早春先花后叶，广玉兰开花时树上已有浓密的叶片。秋季，形似松塔的聚合果开裂，露出红色种子。","原产美国东南部。中国长江流域及以南多地有引种，公园、校园和道路绿带中都能见到。"],
'taxodium-ascendens':["落羽杉属","池杉是落叶针叶乔木，有些分类资料将它作为落羽杉的变种收录。入秋后，整丛细枝会从鲜绿转为锈褐色，随后带着叶片一起脱落。","找一段向上伸的细枝。短小的叶片像鳞片一样贴近枝轴，重叠排列，远看像一根根绿色细绳。","与落羽杉比较时，观察树冠外侧的成熟枝条。落羽杉的扁平叶常向两侧展开，池杉的叶通常抱住小枝。","原产美国东南部，常见于沼泽和河流沿岸。中国有引种，江南的湿地公园和池岸可见成片栽植的池杉。"],
'pterocarya-stenoptera':["枫杨属","枫杨是落叶乔木，树冠舒展。初夏，许多带翅的小坚果沿着一根细长的轴排列，成串垂在树冠下，入秋后逐渐由绿转褐。","捡起一片完整的复叶，沿中轴能看到多对边缘有细锯齿的小叶。相邻小叶之间的叶轴两侧常有窄翅。","看一串果实中的单个小果，它的两侧各有一片斜伸的翅。整串果序很长，容易与槭树成对的翅果区分。","原产中国，长江流域的河滩、堤岸和溪边常见。城市中也常栽在水岸和开阔绿地。"],
'acer-buergerianum':["槭属","三角枫是落叶乔木，叶片大小和分裂程度在同一棵树上也会变化。春夏叶色浓绿，秋季可转为黄色、橙色或红色。","先看枝条，同一节上有两枚叶片相对生长。再看叶片，常在上部裂成三个尖角，有时也能找到不分裂的叶子。","果实成对，每一枚都带薄翅。遇到同样有三个裂片的枫香，找一找叶子是否对生，枫香的叶片沿枝条交替排列。","中国东部及日本、朝鲜半岛等地有分布。在江南城市的庭园和道路两侧可见，也常用来制作盆景。"],
'liquidambar-formosana':["枫香树属","枫香是落叶乔木，树干受伤后会渗出芳香树脂。秋季叶色从黄到深红不等，落叶后，枝上常留着褐色的球状果序。","叶片互生，常有三个明显的尖裂片，叶缘有连续的细锯齿。三条粗壮的叶脉从靠近叶柄的位置向外伸展。","抬头找细柄悬挂的刺球。一个球由许多小蒴果聚成，这一点能把枫香和结成对翅果的三角枫区分开。","中国中部、南部及台湾等地有分布，越南等地亦有记录。江南低山林地和城市公园都能见到。"],
'ligustrum-lucidum':["女贞属","大叶女贞是常绿乔木，也可呈灌木状。初夏枝顶开出成簇的白色小花，果实成熟后呈蓝黑色，常在冬季仍挂在枝头。","枝条上每节有一对叶，叶片较厚，表面有光泽，叶缘平滑，顶端渐尖。","和桂花比较时注意花序的位置。大叶女贞的花序从枝顶伸出，分枝很多，桂花的小花通常簇生在叶腋里。","中国中部和南部至海南均有分布，朝鲜半岛南部也有记录。常用于道路绿化和庭院遮荫。"],
'quercus-rubra':["栎属","红栎是落叶乔木，这里介绍的是北美红栎。它的树冠宽大，秋叶可由绿色转为红色或红褐色，橡实通常在第二年成熟。","叶片沿中脉两侧分裂，常有七至十一个裂片。仔细看裂片顶端，尖角处还有细短的芒尖。","橡实基部的壳斗宽而浅，像托住橡实的小碟子。与沼生栎相比，红栎的叶片裂口通常较浅，辨认时宜多看几片成熟叶。","原产北美洲东部，分布于加拿大南部和美国东部多地。中国部分城市引种作园林观赏树。"],
'salix-babylonica':["柳属","柳树是柳属多种植物的通称，这里介绍枝条细长下垂的垂柳。它是落叶乔木，春季开柔荑花序，雌株果实开裂后，种子随白色绒毛飘散。","从树冠外缘看，细长的枝条向下垂挂。叶片互生，狭长如披针，边缘有细锯齿，叶尖逐渐收细。","翻开叶片，叶背通常比正面浅，略带灰白色。园林中还有枝条下垂的杂交柳，单凭树形很难确认到种。","原产中国，如今在世界多地栽培。河道两岸、湖滨和园林水榭旁都适合观察垂柳的枝条和叶片。"],
'albizia-julibrissin':["合欢属","合欢是落叶乔木，枝条向侧方舒展，树冠像一把打开的伞。夏季枝头出现的粉色绒球，其实是许多小花聚成的头状花序。","沿一片大叶的主轴看，两侧分出多对羽片，每个羽片上又排列许多成对的小叶。傍晚时，小叶常两两合拢。","花序里最显眼的是一束束细长的雄蕊，基部发白，上端粉红。花后长出扁平的长荚果，成熟后变成浅褐色。","亚洲从伊朗到中国、日本等地都有分布。城市公园、庭院和道路旁常栽作夏季观花树。"],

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
for(const [name,latin,family,habit,shape,alias,note,img,tags] of plants){
 const tagHTML=tagMarkup(tags)
 const id=latin.toLowerCase().replaceAll(' ','-')
 const [genus,intro,a,b,area]=notes[id]
 const url=base+id
 entries.push({'@type':'ListItem',position:entries.length+1,name,url})
 cards.push(`<div class="card"><a class="open" href="${id}.html"><img alt="${name}（${latin}）植物示意图" src="${img}"><h3><small>${habit}</small>${name}</h3><i>${latin}</i>${tagHTML}</a></div>`)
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
<div><h1>${name}</h1><i lang="la">${latin}</i>${tagHTML}<p>${family}　/　${genus}　/　${habit}<br>别名　${alias}</p>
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
insert('total',new Set(plants.map(p=>p[1])).size)
insert('cards',cards.join('\n'))
fs.writeFileSync('index.html',home)
const urls=[base,...entries.map(e=>e.url)]
fs.writeFileSync('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u=>'  <url><loc>'+u+'</loc></url>').join('\n')}
</urlset>
`)
