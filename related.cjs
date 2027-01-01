// Build both languages from the same ranked set. Keep authored comparisons first.
const groups=[
  ['七子花 锦带花','同为忍冬科，比较七子花的白花红萼与锦带花的漏斗状花冠','Compare the white flowers and red sepals of seven-son flower with the funnel-shaped blooms of weigela.'],
  ['珙桐 四照花','珙桐通常有两枚下垂的白苞片，四照花有四枚向外展开的白苞片','Dove tree usually has two hanging bracts. Kousa dogwood has four spreading bracts.'],
  ['伯乐树 七叶树','伯乐树的小叶沿叶轴排列，七叶树的小叶从同一点散开','Bretschneidera leaflets line a central axis. Horse chestnut leaflets radiate from one point.'],
  ['丝葵 蒲葵','丝葵裂片边缘卷着白丝，蒲葵裂片末端常下垂','Look for curly white threads on California fan palm and drooping tips on Chinese fan palm.'],
  ['大吴风草 玉簪','比较肾形与心形的基生叶，留意叶脉走向','Compare kidney-shaped and heart-shaped leaves and the course of their veins.'],
  ['红豆 降香黄檀','红豆树的荚果扁圆，降香黄檀的荚果狭长而薄','Compare the round woody pods of the red bean tree with the thin oblong pods of rosewood.'],
  ['楠木 香樟','比较楠木的多对侧脉与香樟的三条主脉','Compare the many side veins of nanmu with the three main veins of camphor.'],
  ['优钵罗花 睡莲','比较蓝紫色的星形花与小型白花','Compare the blue star-shaped flowers with the small white blooms.'],
  ['贝叶棕 糖棕','贝叶棕在树冠顶端开花，糖棕在叶间开花','Talipot blooms above the crown, palmyra among the leaves.'],
  ['槟榔 假槟榔','比较树干基部粗细和成熟果实的大小','Compare the trunk bases and the size of ripe fruits.'],
  ['文殊兰 石蒜','观察花被片形状和花期有无叶片','Compare tepal shape and the presence of leaves at flowering.'],
  ['姜黄花 地涌金莲','从层叠的苞片间寻找真正的小花','Look for the small flowers between overlapping bracts.'],
  ['地涌金莲 芭蕉','比较直立与下垂的花序','Compare upright and hanging inflorescences.'],
  ['娑罗树 七叶树','娑罗树是互生单叶，七叶树是对生掌状复叶','Sal has alternate simple leaves. Chinese horse chestnut has opposite palmate leaves.'],
  ['檀香 沉香','檀香叶对生，沉香叶互生，侧脉细密','Sandalwood has opposite leaves. Chinese agarwood has alternate leaves with fine veins.'],
  ['无忧树 合欢','比较一回和二回羽状复叶','Compare once-pinnate and twice-pinnate leaves.'],
  ['昙花 蟹爪兰','比较扁平枝的长度和边缘形状','Compare the length and edges of the flattened stems.'],
  ['佩兰 白芷','芳香草本，比较佩兰的密集小花头与白芷的复伞形花序','Aromatic herbs. Compare the clustered flower heads of thoroughwort with the compound umbels of angelica.'],
  ['竹柏 罗汉松','同为常绿裸子植物，比较叶宽和中脉','Evergreen conifers. Compare leaf width and the midrib.'],
  ['乐昌含笑 含笑','叶腋开芳香花，比较株高和花色','Fragrant axillary flowers. Compare height and flower colour.'],
  ['鸡蛋花 夹竹桃','枝顶成簇开花，比较叶序和叶宽','Terminal flower clusters. Compare leaf arrangement and width.'],
  ['矮牵牛 牵牛花','花冠呈漏斗状，看看茎是否缠绕','Funnel-shaped flowers. Check whether the stems twine.'],
  ['大丽花 百日草','叶对生，枝顶有头状花序','Opposite leaves and terminal flower heads'],
  ['棕竹 棕榈 蒲葵','叶片呈扇形，比较裂片宽度和尖端','Compare the width and tips of the fan segments'],
  ['毛竹 紫竹','散生竹，观察新老竹秆的色差','Running bamboos. Compare new and mature culm colours.'],
  ['凤尾竹 佛肚竹','竹秆丛生，可比较节间形状','Clumping bamboos. Compare the shape of the internodes.'],
  ['美国红枫 红枫 鸡爪槭','叶对生、掌状分裂，可对照裂片宽度和翅果成熟期','Opposite lobed leaves. Compare lobe width and samara timing.'],
  ['雀舌黄杨 小叶黄杨 瓜子黄杨','常绿小叶对生，比较叶片最宽处的位置','Small opposite evergreen leaves. Compare where each blade is widest.'],
  ['日本五针松 黑松 油松','针叶成束，比较每束针叶的数目','Compare the number of needles in each bundle'],
  ['龙柏 圆柏','鳞叶紧贴小枝，可比较侧枝的扭转程度','Scale leaves hug the twigs. Compare the twist of the branches.'],
  ['棕榈 蒲葵','同为扇形叶，可比较裂片末端是否下垂','Fan leaves. Compare the droop of the segment tips.'],
  ['鱼尾葵 散尾葵','叶片分裂成小叶，可比较小叶形状和茎的数量','Compare the leaflet shapes and number of stems.'],
  ['加拿利海枣 散尾葵 大王椰子 假槟榔','羽状叶向外弯展，可比较叶轴和茎干','Arching feather leaves. Compare the leaf axes and trunks.'],
  ['榧树 红豆杉 矮紫杉','条形叶排成两列，可比较叶尖和假种皮','Two rows of narrow leaves. Compare leaf tips and seed coverings.'],
  ['连香树 紫荆','叶基常呈心形，可对照叶缘的细齿','Heart-shaped leaf bases. Look for teeth along the margin.'],
  ['龟背竹 红掌','肉穗花序外有醒目的佛焰苞','A conspicuous spathe surrounds the spadix'],
  ['四照花 红瑞木','单叶对生，侧脉向叶尖弯曲','Opposite leaves with veins arching toward the tip'],
  ['络石 扶芳藤','叶片对生，可观察叶缘有无细齿','Opposite leaves. Compare the edges for fine teeth.'],
  ['常春藤 爬山虎','攀援枝常见三裂叶，攀附方式不同','Often three-lobed. Compare rootlets with adhesive discs.'],
  ['络石 扶芳藤 常春藤 薜荔','常绿藤本，借气生根攀附','Evergreen climbers that cling by aerial roots'],
  ['银杏 无患子 金钱松 白桦','秋叶转为金黄色','Leaves turn golden yellow in autumn'],
  ['鸡爪槭 黄栌 乌桕 枫香 三角枫','秋季叶片可转为鲜红色','Foliage can turn bright red in autumn'],
  ['白玉兰 紫玉兰 二乔玉兰','早春大花常先于叶片开放','Large spring flowers often open before the leaves'],
  ['芦苇 芒 荻 蒲苇','狭长叶片上方抽出蓬松花序','Feathery plumes above narrow leaves'],
  ['白皮松 马尾松 黑松 油松 樟子松','针叶成束，枝上结球果','Bundled needles and woody cones'],
  ['水杉 落羽杉 池杉 金钱松 落叶松','秋季变色、落叶的针叶树','Deciduous conifers with autumn colour'],
  ['香椿 臭椿 苦楝树 无患子','长叶轴上排列多枚小叶','Many leaflets along a long stalk'],
  ['榉树 榔榆 榆树 朴树 滇朴','叶缘有锯齿，叶基常不对称','Toothed leaves, often with uneven bases'],
  ['楸树 梓树 泡桐','宽大的叶片和钟形花冠','Broad leaves and bell-shaped flowers'],
  ['假槟榔 大王椰子 苏铁','羽状大叶聚生在茎顶','A crown of large feather-like leaves'],
  ['苏铁 凤尾兰 丝兰','硬挺的叶片从中心向外展开','Stiff leaves radiating from the centre'],
  ['荷花 睡莲','叶片近圆，花开在水面或水面上方','Rounded leaves and flowers at or above the water'],
  ['杉木 柳杉 北美红杉 巨杉','常绿，枝上结木质球果','Evergreen foliage and woody cones'],
  ['紫藤 金银花 凌霄 牵牛花','攀援生长，开花时醒目','Climbing plants with conspicuous flowers']
].map(([list,...label])=>[list.split(' '),label])
const hanging={垂柳:['细枝成束下垂，可对照松萝的丝状体','Drooping twigs resemble hanging lichen strands'],
  紫藤:['长花序下垂，可比较悬垂轮廓','Hanging flower clusters give a similar silhouette'],
  爬山虎:['也能附着在树干上，枝条有明显的叶','Also clings to trunks, but has leafy stems']}
const interests={'赏花植物':['赏花','Flowers'],'赏叶植物':['赏叶','Foliage'],'赏果植物':['赏果','Fruit']}
module.exports=function(profiles,plants,read){
  const data=profiles.map((p,i)=>({...p,row:plants[i],genus:p.latin.split(' ')[0],
    compare:read(p.id+'.html').match(/<a href="([a-z0-9-]+)\.html">对照观察/)?.[1]}))
  return p=>{
    const a=data.find(x=>x.id===p.id)
    const picks=data.filter(b=>a!==b&&b.type!=='Lichen').map(b=>{
      if(a.type==='Lichen')return {b,score:hanging[b.zh]?1:0,reason:hanging[b.zh]}
      const group=groups.find(([names])=>names.includes(a.zh)&&names.includes(b.zh))
      const genus=a.genus===b.genus, family=a.family===b.family&&a.row[2]===b.row[2]
      const leaf=a.row[4]===b.row[4],habit=a.type===b.type
      const tags=a.tags.filter(t=>b.tags.includes(t)&&interests[t])
      const score=1000*(a.compare===b.id)+200*(b.compare===a.id)+100*!!group+
        48*genus+22*family+18*leaf+10*habit+3*tags.length
      const reasons=[]
      if(group)reasons.push(group[1])
      else{
        if(genus)reasons.push(['同属 '+a.genus,'Same genus · '+a.genus])
        else if(family)reasons.push(['同为'+a.row[2],'Both in '+a.family])
        if(leaf)reasons.push(['叶形均为'+a.row[4],'Shared leaf form · '+a.leaf])
        if(habit)reasons.push(['同为'+a.row[3],a.type==='Herb'?'Both herbaceous':'Both '+a.type.toLowerCase()+'s'])
        if(tags.length)reasons.push(['均可'+tags.map(t=>interests[t][0]).join('、'),'Shared interest · '+tags.map(t=>interests[t][1]).join(' / ')])
      }
      return {b,score,reason:[0,1].map(i=>reasons.slice(0,2).map(r=>r[i]).join(i?' · ':'，'))}
    }).filter(x=>x.reason?.[0]).sort((x,y)=>y.score-x.score).slice(0,3)
    if(picks.length!==3)throw Error('Missing related entries for '+a.id)
    return [0,1].map(en=>{
      const title=a.type==='Lichen'?['形态对照','Compare growth forms']:['相关植物','Related plants']
      return '<div class="related"><h2>'+title[en]+'</h2><div class="related-grid">'+picks.map(({b,reason})=>
        '<a href="'+b.id+'.html"><img loading="lazy" src="'+(en?'../':'')+b.img+'" alt=""><strong>'+(en?b.name:b.zh)+'</strong><span>'+reason[en]+'</span></a>'
      ).join('')+'</div></div>'
    })
  }
}
