// 按学名维护。空数组表示无常规园林用途，null 仅用于地衣。
const labels={
  "S": [
    "行道树",
    "Street Trees"
  ],
  "T": [
    "景观树",
    "Ornamental Trees"
  ],
  "R": [
    "果树",
    "Fruit Trees"
  ],
  "H": [
    "绿篱植物",
    "Hedge Plants"
  ],
  "F": [
    "观赏花卉",
    "Ornamental Flowers"
  ],
  "V": [
    "垂直绿化",
    "Vertical Greening"
  ],
  "G": [
    "地被植物",
    "Ground Covers"
  ],
  "W": [
    "水生及湿生植物",
    "Aquatic & Wetland Plants"
  ]
}
const uses={
  "Ginkgo biloba": ["行道树","景观树"], // 银杏
  "Magnolia denudata": ["行道树","景观树"], // 白玉兰
  "Cinnamomum camphora": ["行道树","景观树"], // 香樟
  "Acer palmatum": ["景观树"], // 鸡爪槭
  "Osmanthus fragrans": ["行道树","景观树","绿篱植物"], // 桂花
  "Rosa chinensis": ["绿篱植物","观赏花卉"], // 月季
  "Hydrangea macrophylla": ["观赏花卉"], // 绣球
  "Taraxacum mongolicum": ["地被植物"], // 蒲公英
  "Zelkova serrata": ["行道树","景观树"], // 榉树
  "Celtis sinensis": ["行道树","景观树"], // 朴树
  "Triadica sebifera": ["行道树","景观树"], // 乌桕
  "Catalpa bungei": ["行道树","景观树"], // 楸树
  "Taxodium ascendens": ["景观树","水生及湿生植物"], // 池杉
  "Pterocarya stenoptera": ["行道树","景观树"], // 枫杨
  "Acer buergerianum": ["行道树","景观树"], // 三角枫
  "Liquidambar formosana": ["行道树","景观树"], // 枫香
  "Ligustrum lucidum": ["行道树","景观树","绿篱植物"], // 大叶女贞
  "Quercus rubra": ["行道树","景观树"], // 红栎
  "Salix babylonica": ["行道树","景观树","水生及湿生植物"], // 垂柳
  "Albizia julibrissin": ["行道树","景观树"], // 合欢
  "Metasequoia glyptostroboides": ["行道树","景观树","水生及湿生植物"], // 水杉
  "Broussonetia papyrifera": ["景观树"], // 构树
  "Ulmus pumila": ["行道树","景观树"], // 榆树
  "Styphnolobium japonicum": ["行道树","景观树"], // 国槐
  "Firmiana simplex": ["行道树","景观树"], // 梧桐
  "Platanus x acerifolia": ["行道树","景观树"], // 二球悬铃木
  "Pseudocydonia sinensis": ["果树","景观树"], // 木瓜
  "Magnolia grandiflora": ["行道树","景观树"], // 广玉兰
  "Koelreuteria bipinnata": ["行道树","景观树"], // 复羽叶栾树
  "Melia azedarach": ["行道树","景观树"], // 苦楝树
  "Bombax ceiba": ["行道树","景观树"], // 木棉
  "Aesculus chinensis": ["行道树","景观树"], // 七叶树
  "Sapindus mukorossi": ["行道树","景观树"], // 无患子
  "Delonix regia": ["行道树","景观树"], // 凤凰木
  "Nandina domestica": ["景观树","绿篱植物"], // 南天竹
  "Ilex cornuta": ["景观树","绿篱植物"], // 枸骨
  "Chimonanthus praecox": ["景观树","观赏花卉"], // 蜡梅
  "Prunus mume": ["果树","景观树","观赏花卉"], // 梅树
  "Ulmus parvifolia": ["行道树","景观树"], // 榔榆
  "Liriodendron chinense": ["行道树","景观树"], // 鹅掌楸
  "Hibiscus mutabilis": ["景观树","观赏花卉"], // 木芙蓉
  "Camellia japonica": ["景观树","绿篱植物","观赏花卉"], // 山茶
  "Rhododendron simsii": ["绿篱植物","观赏花卉"], // 杜鹃
  "Lagerstroemia indica": ["行道树","景观树","观赏花卉"], // 紫薇
  "Loropetalum chinense var. rubrum": ["景观树","绿篱植物"], // 红花檵木
  "Pittosporum tobira": ["景观树","绿篱植物"], // 海桐
  "Gardenia jasminoides": ["绿篱植物","观赏花卉"], // 栀子
  "Magnolia figo": ["景观树","绿篱植物","观赏花卉"], // 含笑
  "Magnolia liliiflora": ["景观树","观赏花卉"], // 紫玉兰
  "Fatsia japonica": ["地被植物"], // 八角金盘
  "Elaeocarpus decipiens": ["行道树","景观树"], // 杜英
  "Prunus salicina": ["果树","景观树"], // 李树
  "Prunus persica": ["果树","景观树","观赏花卉"], // 桃树
  "Prunus armeniaca": ["果树","景观树","观赏花卉"], // 杏树
  "Cerasus serrulata var. lannesiana": ["行道树","景观树","观赏花卉"], // 晚樱
  "Malus spectabilis": ["景观树","观赏花卉"], // 海棠
  "Begonia grandis": ["观赏花卉","地被植物"], // 秋海棠
  "Wisteria sinensis": ["垂直绿化","观赏花卉"], // 紫藤
  "Forsythia suspensa": ["绿篱植物","观赏花卉"], // 连翘
  "Jasminum nudiflorum": ["观赏花卉","地被植物"], // 迎春
  "Paeonia suffruticosa": ["观赏花卉"], // 牡丹
  "Campsis grandiflora": ["垂直绿化","观赏花卉"], // 凌霄
  "Rosa multiflora": ["垂直绿化","绿篱植物","观赏花卉"], // 野蔷薇
  "Paeonia lactiflora": ["观赏花卉"], // 芍药
  "Rosa rugosa": ["绿篱植物","观赏花卉"], // 玫瑰
  "Tulipa gesneriana": ["观赏花卉"], // 郁金香
  "Fraxinus chinensis": ["行道树","景观树"], // 白蜡
  "Quercus acutissima": ["行道树","景观树"], // 麻栎
  "Pistacia chinensis": ["行道树","景观树"], // 黄连木
  "Acer truncatum": ["行道树","景观树"], // 元宝枫
  "Acer mono": ["行道树","景观树"], // 五角枫
  "Tilia tuan": ["行道树","景观树"], // 椴树
  "Catalpa ovata": ["行道树","景观树"], // 梓树
  "Paulownia tomentosa": ["景观树"], // 毛泡桐
  "Morus alba": ["果树","景观树"], // 桑树
  "Castanea mollissima": ["果树","景观树"], // 板栗
  "Photinia serratifolia": ["景观树","绿篱植物"], // 石楠
  "Pinus bungeana": ["景观树"], // 白皮松
  "Mangifera indica": ["行道树","果树","景观树"], // 芒果
  "Ficus virens var. sublanceolata": ["行道树","景观树"], // 大叶榕
  "Cercis chinensis": ["景观树","观赏花卉"], // 紫荆
  "Bougainvillea spectabilis": ["垂直绿化","绿篱植物","观赏花卉"], // 三角梅
  "Taxodium distichum": ["景观树","水生及湿生植物"], // 落羽杉
  "Nerium oleander": ["绿篱植物","观赏花卉"], // 夹竹桃
  "Camptotheca acuminata": ["行道树","景观树"], // 喜树
  "Populus alba": ["行道树","景观树"], // 银白杨
  "Populus gansuensis": ["行道树","景观树"], // 青白杨
  "Populus euphratica": ["景观树"], // 胡杨
  "Litchi chinensis": ["果树","景观树"], // 荔枝树
  "Eriobotrya japonica": ["行道树","果树","景观树"], // 枇杷树
  "Citrus reticulata": ["果树","景观树"], // 柑橘树
  "Citrus maxima": ["果树","景观树"], // 柚子树
  "Dimocarpus longan": ["果树","景观树"], // 龙眼树
  "Ligustrum quihoui": ["绿篱植物"], // 小叶女贞
  "Ilex chinensis": ["景观树","绿篱植物"], // 冬青
  "Buxus sinica var. parvifolia": ["绿篱植物"], // 小叶黄杨
  "Euonymus alatus": ["景观树","绿篱植物"], // 卫矛
  "Pyracantha fortuneana": ["景观树","绿篱植物"], // 火棘
  "Malus domestica": ["果树","景观树"], // 苹果树
  "Ficus religiosa": ["行道树","景观树"], // 菩提树
  "Nelumbo nucifera": ["观赏花卉","水生及湿生植物"], // 荷花
  "Alcea rosea": ["观赏花卉"], // 蜀葵
  "Lonicera japonica": ["垂直绿化","观赏花卉","地被植物"], // 金银花
  "Miscanthus sinensis": ["地被植物"], // 芒
  "Miscanthus sacchariflorus": ["水生及湿生植物"], // 荻
  "Phragmites australis": ["水生及湿生植物"], // 芦苇
  "Cortaderia selloana": ["观赏花卉"], // 蒲苇
  "Calliandra haematocephala": ["景观树","观赏花卉"], // 朱樱花
  "Euphorbia pulcherrima": ["观赏花卉"], // 一品红
  "Jasminum sambac": ["观赏花卉"], // 茉莉
  "Magnolia × alba": ["行道树","景观树"], // 白兰花
  "Viola tricolor": ["观赏花卉"], // 三色堇
  "Salvia splendens": ["观赏花卉"], // 一串红
  "Helianthus annuus": ["观赏花卉"], // 向日葵
  "Narcissus tazetta var. chinensis": ["观赏花卉"], // 水仙花
  "Canna indica": ["观赏花卉","水生及湿生植物"], // 美人蕉
  "Impatiens balsamina": ["观赏花卉"], // 凤仙花
  "Juniperus chinensis": ["景观树","绿篱植物"], // 圆柏
  "Platycladus orientalis": ["景观树","绿篱植物"], // 侧柏
  "Cedrus deodara": ["景观树"], // 雪松
  "Pinus massoniana": ["景观树"], // 马尾松
  "Pinus tabuliformis": ["景观树"], // 油松
  "Papaver rhoeas": ["观赏花卉"], // 虞美人
  "Hemerocallis fulva": ["观赏花卉","地被植物"], // 萱草
  "Zephyranthes candida": ["观赏花卉","地被植物"], // 葱兰
  "Lycoris radiata": ["观赏花卉","地被植物"], // 石蒜
  "Ipomoea nil": ["垂直绿化","观赏花卉"], // 牵牛花
  "Matthiola incana": ["观赏花卉"], // 紫罗兰
  "Diospyros kaki": ["果树","景观树"], // 柿树
  "Cotinus coggygria": ["景观树"], // 黄栌
  "Parthenocissus tricuspidata": ["垂直绿化","地被植物"], // 爬山虎
  "Prunus cerasifera f. atropurpurea": ["行道树","景观树"], // 紫叶李
  "Rhus typhina": ["景观树"], // 火炬树
  "Prunus × yedoensis": ["行道树","景观树","观赏花卉"], // 樱花
  "Acorus calamus": ["水生及湿生植物"], // 菖蒲
  "Ficus pumila": ["垂直绿化","地被植物"], // 薜荔
  "Xanthium strumarium": [], // 苍耳
  "Typha orientalis": ["水生及湿生植物"], // 香蒲
  "Usnea longissima": null, // 松萝
  "Tribulus terrestris": [], // 蒺藜
  "Thalia dealbata": ["观赏花卉","水生及湿生植物"], // 再力花
  "Lythrum salicaria": ["观赏花卉","水生及湿生植物"], // 千屈菜
  "Iris laevigata": ["观赏花卉","水生及湿生植物"], // 水生鸢尾
  "Pontederia cordata": ["观赏花卉","水生及湿生植物"], // 梭鱼草
  "Acorus tatarinowii": ["地被植物","水生及湿生植物"], // 石菖蒲
  "Pieris japonica": ["景观树","观赏花卉"], // 马醉木
  "Hamamelis mollis": ["景观树","观赏花卉"], // 金缕梅
  "Ophiopogon japonicus": ["地被植物"], // 麦冬
  "Chaenomeles speciosa": ["绿篱植物","观赏花卉"], // 贴梗海棠
  "Polygonum hydropiper": ["水生及湿生植物"], // 水蓼
  "Polygonum orientale": ["观赏花卉","水生及湿生植物"], // 红蓼
  "Bauhinia × blakeana": ["行道树","景观树","观赏花卉"], // 红花羊蹄甲
  "Bauhinia variegata": ["行道树","景观树","观赏花卉"], // 洋紫荆
  "Cymbidium goeringii": ["观赏花卉"], // 兰花
  "Chrysanthemum × morifolium": ["观赏花卉"], // 菊花
  "Pinus pinea": ["景观树"], // 笠松
  "Prunus japonica": ["绿篱植物","观赏花卉"], // 郁李
  "Salvia rosmarinus": ["绿篱植物","地被植物"], // 迷迭香
  "Murraya paniculata": ["景观树","绿篱植物","观赏花卉"], // 七里香
  "Salvia japonica": ["观赏花卉","地被植物"], // 鼠尾草
  "Plantago asiatica": ["地被植物"], // 车前草
  "Tradescantia virginiana": ["观赏花卉","地被植物"], // 紫露草
  "Hosta longipes": ["观赏花卉","地被植物"], // 长柄玉簪
  "Liriope spicata": ["地被植物"], // 山麦冬
  "Lilium lancifolium": ["观赏花卉"], // 卷丹
  "Narcissus pseudonarcissus": ["观赏花卉"], // 黄水仙
  "Mirabilis jalapa": ["观赏花卉"], // 紫茉莉
  "Portulaca grandiflora": ["观赏花卉","地被植物"], // 大花马齿苋
  "Cleome houtteana": ["观赏花卉"], // 醉蝶花
  "Anthurium andraeanum": ["观赏花卉"], // 红掌
  "Acer saccharum": ["行道树","景观树"], // 糖枫
  "Quercus alba": ["行道树","景观树"], // 白栎
  "Quercus virginiana": ["行道树","景观树"], // 弗吉尼亚栎
  "Yucca brevifolia": ["景观树"], // 约书亚树
  "Sequoia sempervirens": ["景观树"], // 北美红杉
  "Sequoiadendron giganteum": ["景观树"], // 巨杉
  "Pseudotsuga menziesii": ["景观树"], // 花旗松
  "Pseudolarix amabilis": ["景观树"], // 金钱松
  "Pinus thunbergii": ["景观树"], // 黑松
  "Olea europaea": ["果树","景观树"], // 橄榄树
  "Paubrasilia echinata": ["景观树"], // 巴西红木
  "Syringa oblata": ["景观树","观赏花卉"], // 丁香
  "Cymbidium faberi": ["观赏花卉"], // 蕙兰
  "Ficus microcarpa": ["行道树","景观树"], // 小叶榕
  "Camellia sasanqua": ["景观树","绿篱植物","观赏花卉"], // 茶梅
  "Ruellia simplex": ["观赏花卉","地被植物"], // 翠芦莉
  "Ligustrum × vicaryi": ["绿篱植物"], // 金叶女贞
  "Salvia leucantha": ["观赏花卉"], // 墨西哥鼠尾草
  "Nassella tenuissima": ["地被植物"], // 细叶针茅
  "Musa basjoo": ["景观树"], // 芭蕉
  "Verbena officinalis": ["观赏花卉"], // 马鞭草
  "Cosmos bipinnatus": ["观赏花卉"], // 波斯菊
  "Zinnia elegans": ["观赏花卉"], // 百日草
  "Tagetes erecta": ["观赏花卉"], // 万寿菊
  "Hibiscus syriacus": ["景观树","绿篱植物","观赏花卉"], // 木槿
  "Muhlenbergia capillaris": ["观赏花卉"], // 粉黛乱子草
  "Dianthus chinensis": ["观赏花卉","地被植物"], // 石竹
  "Verbena × hybrida": ["观赏花卉","地被植物"], // 美女樱
  "Berberis thunbergii var. atropurpurea": ["绿篱植物"], // 紫叶小檗
  "Euonymus japonicus": ["绿篱植物"], // 大叶黄杨
  "Buxus sinica": ["绿篱植物"], // 瓜子黄杨
  "Iris germanica": ["观赏花卉","地被植物"], // 德国鸢尾
  "Lilium brownii var. viridulum": ["观赏花卉"], // 百合
  "Ficus altissima": ["行道树","景观树"], // 高山榕
  "Ceiba speciosa": ["行道树","景观树","观赏花卉"], // 美丽异木棉
  "Dracontomelon duperreanum": ["行道树","果树","景观树"], // 人面子
  "Roystonea regia": ["行道树","景观树"], // 大王椰子
  "Hibiscus rosa-sinensis": ["景观树","绿篱植物","观赏花卉"], // 朱槿
  "Pinus sylvestris var. mongolica": ["景观树"], // 樟子松
  "Picea asperata": ["景观树"], // 云杉
  "Betula platyphylla": ["行道树","景观树"], // 白桦
  "Salix matsudana": ["行道树","景观树"], // 旱柳
  "Prunus sibirica": ["果树","景观树","观赏花卉"], // 山杏
  "Prunus davidiana": ["行道树","景观树","观赏花卉"], // 京桃
  "Syringa amurensis": ["行道树","景观树","观赏花卉"], // 暴马丁香
  "Ulmus pumila 'Jinye'": ["行道树","景观树"], // 金叶榆
  "Ligustrum obtusifolium": ["绿篱植物"], // 水蜡
  "Cornus alba": ["景观树","绿篱植物"], // 红瑞木
  "Spiraea thunbergii": ["绿篱植物","观赏花卉"], // 珍珠绣线菊
  "Forsythia mandshurica": ["绿篱植物","观赏花卉"], // 东北连翘
  "Clivia miniata": ["观赏花卉"], // 君子兰
  "Phalaenopsis aphrodite": ["观赏花卉"], // 蝴蝶兰
  "Hylotelephium erythrostictum": ["观赏花卉","地被植物"], // 景天
  "Hosta plantaginea": ["观赏花卉","地被植物"], // 玉簪
  "Symphyotrichum novi-belgii": ["观赏花卉"], // 荷兰菊
  "Orychophragmus violaceus": ["观赏花卉","地被植物"], // 二月兰
  "Dendrobium nobile": ["观赏花卉"], // 石斛兰
  "Prunus triloba": ["景观树","观赏花卉"], // 榆叶梅
  "Rosa xanthina": ["绿篱植物","观赏花卉"], // 黄刺玫
  "Rosa Floribunda Group": ["绿篱植物","观赏花卉"], // 丰花月季
  "Euonymus japonicus 'Aureomarginatus'": ["绿篱植物"], // 金边黄杨
  "Malus micromalus": ["景观树","观赏花卉"], // 西府海棠
  "Ixora chinensis": ["绿篱植物","观赏花卉"], // 龙船花
  "Codiaeum variegatum": ["绿篱植物"], // 变叶木
  "Schefflera heptaphylla": ["景观树","绿篱植物"], // 鹅掌柴
  "Ficus microcarpa 'Golden Leaves'": ["景观树","绿篱植物"], // 黄金榕
  "Ehretia microphylla": ["绿篱植物"], // 福建茶
  "Jacaranda mimosifolia": ["行道树","景观树","观赏花卉"], // 蓝花楹
  "Cinnamomum japonicum": ["行道树","景观树"], // 天竺桂
  "Celtis tetrandra": ["行道树","景观树"], // 滇朴
  "Taxus chinensis": ["景观树","绿篱植物"], // 红豆杉
  "Podocarpus macrophyllus": ["景观树","绿篱植物"], // 罗汉松
  "Araucaria cunninghamii": ["景观树"], // 南洋杉
  "Cryptomeria fortunei": ["行道树","景观树"], // 柳杉
  "Abies fabri": ["景观树"], // 冷杉
  "Larix gmelinii": ["景观树"], // 落叶松
  "Chionanthus retusus": ["行道树","景观树","观赏花卉"], // 流苏
  "Liriodendron tulipifera": ["行道树","景观树"], // 北美鹅掌楸
  "Bischofia polycarpa": ["行道树","景观树"], // 重阳木
  "Tamarix ramosissima": ["景观树","绿篱植物"], // 红柳
  "Robinia pseudoacacia": ["行道树","景观树"], // 洋槐
  "Viburnum odoratissimum var. awabuki": ["景观树","绿篱植物"], // 珊瑚树
  "Ailanthus altissima": ["行道树","景观树"], // 臭椿
  "Toona sinensis": ["行道树","景观树"], // 香椿
  "Eucommia ulmoides": ["行道树","景观树"], // 杜仲
  "Eucalyptus globulus": ["行道树","景观树"], // 桉树
  "Juglans regia": ["果树","景观树"], // 核桃树
  "Morella rubra": ["果树","景观树"], // 杨梅
  "Crataegus pinnatifida": ["果树","景观树","观赏花卉"], // 山楂树
  "Pyrus pyrifolia": ["果树","景观树","观赏花卉"], // 梨树
  "Ziziphus jujuba": ["果树","景观树"], // 枣树
  "Mahonia fortunei": ["绿篱植物"], // 十大功劳
  "Distylium racemosum": ["绿篱植物"], // 蚊母树
  "Aucuba japonica 'Variegata'": ["绿篱植物"], // 洒金东瀛珊瑚
  "Ilex crenata 'Convexa'": ["绿篱植物"], // 龟甲冬青
  "Ilex cornuta 'Fortunei'": ["绿篱植物"], // 无刺枸骨
  "Juniperus sabina": ["地被植物"], // 沙地柏
  "Juniperus procumbens": ["地被植物"], // 铺地柏
  "Taxus cuspidata var. nana": ["地被植物","绿篱植物"], // 矮紫杉
  "Yucca gloriosa": ["景观树","观赏花卉"], // 凤尾兰
  "Platycladus orientalis 'Sieboldii'": ["景观树","绿篱植物"], // 千头柏
  "Yucca filamentosa": ["观赏花卉","地被植物"], // 丝兰
  "Rhododendron × pulchrum": ["绿篱植物","观赏花卉"], // 毛鹃
  "Rhododendron Kurume Group": ["绿篱植物","观赏花卉"], // 春鹃
  "Rhododendron Satsuki Group": ["绿篱植物","观赏花卉"], // 夏鹃
  "Forsythia viridissima": ["绿篱植物","观赏花卉"], // 金钟花
  "Kerria japonica": ["绿篱植物","观赏花卉"], // 棣棠
  "Spiraea salicifolia": ["绿篱植物","观赏花卉"], // 绣线菊
  "Viburnum macrocephalum f. keteleeri": ["景观树","观赏花卉"], // 琼花
  "Viburnum macrocephalum": ["景观树","观赏花卉"], // 绣球荚蒾
  "Weigela florida": ["绿篱植物","观赏花卉"], // 锦带花
  "Kolkwitzia amabilis": ["景观树","观赏花卉"], // 猬实
  "Viburnum sargentii": ["景观树"], // 天目琼花
  "Sorbaria sorbifolia": ["景观树","观赏花卉"], // 珍珠梅
  "Punica granatum": ["果树","景观树","观赏花卉"], // 石榴
  "Dracaena trifasciata": ["地被植物"], // 虎皮兰
  "Schlumbergera truncata": ["观赏花卉"], // 蟹爪兰
  "Hypericum monogynum": ["观赏花卉","地被植物"], // 金丝桃
  "Hypericum patulum": ["绿篱植物","观赏花卉"], // 金丝梅
  "Abelia biflora": ["绿篱植物"], // 六道木
  "Abelia × grandiflora": ["绿篱植物","观赏花卉"], // 大花六道木
  "Buddleja lindleyana": ["观赏花卉"], // 醉鱼草
  "Adinandra millettii": ["景观树"], // 黄瑞木
  "Vitex negundo var. cannabifolia": ["景观树","绿篱植物"], // 牡荆
  "Plumbago auriculata": ["垂直绿化","观赏花卉"], // 蓝雪花
  "Serissa japonica": ["绿篱植物","观赏花卉"], // 六月雪
  "Caryopteris × clandonensis 'Worcester Gold'": ["观赏花卉","地被植物"], // 金叶莸
  "Callicarpa bodinieri": ["景观树"], // 紫珠
  "Clerodendrum trichotomum": ["景观树","观赏花卉"], // 海州常山
  "Aglaia odorata": ["景观树","观赏花卉"], // 米兰
  "Magnolia × soulangeana": ["景观树","观赏花卉"], // 二乔玉兰
  "Lonicera maackii": ["景观树","绿篱植物"], // 金银木
  "Sambucus williamsii": ["景观树"], // 接骨木
  "Amorpha fruticosa": ["绿篱植物"], // 紫穗槐
  "Ficus carica": ["果树","景观树"], // 无花果
  "Nymphaea tetragona": ["观赏花卉","水生及湿生植物"], // 睡莲
  "Photinia × fraseri": ["绿篱植物"], // 红叶石楠
  "Koelreuteria paniculata": ["行道树","景观树"], // 栾树
  "Cunninghamia lanceolata": ["景观树"], // 杉木
  "Cycas revoluta": ["景观树"], // 苏铁
  "Archontophoenix alexandrae": ["行道树","景观树"], // 假槟榔
  "Trachelospermum jasminoides": ["垂直绿化","地被植物"], // 络石
  "Euonymus fortunei": ["垂直绿化","地被植物"], // 扶芳藤
  "Hedera nepalensis var. sinensis": ["垂直绿化","地被植物"], // 常春藤
  "Cercidiphyllum japonicum": ["行道树","景观树"], // 连香树
  "Cornus kousa": ["景观树","观赏花卉"], // 四照花
  "Monstera deliciosa": ["垂直绿化"], // 龟背竹
  "Torreya grandis": ["景观树"], // 榧树
  "Juniperus chinensis 'Kaizuka'": ["景观树","绿篱植物"], // 龙柏
  "Trachycarpus fortunei": ["行道树","景观树"], // 棕榈
  "Livistona chinensis": ["行道树","景观树"], // 蒲葵
  "Dypsis lutescens": ["景观树"], // 散尾葵
  "Caryota maxima": ["景观树"], // 鱼尾葵
  "Phoenix canariensis": ["行道树","景观树"], // 加拿利海枣
  "Rhapis excelsa": ["景观树","绿篱植物"], // 棕竹
  "Phyllostachys edulis": ["景观树"], // 毛竹
  "Bambusa multiplex 'Fernleaf'": ["绿篱植物"], // 凤尾竹
  "Phyllostachys nigra": ["景观树"], // 紫竹
  "Bambusa ventricosa": ["景观树"], // 佛肚竹
  "Acer rubrum": ["行道树","景观树"], // 美国红枫
  "Acer palmatum 'Atropurpureum'": ["景观树"], // 红枫
  "Buxus bodinieri": ["绿篱植物"], // 雀舌黄杨
  "Pinus parviflora": ["景观树"], // 日本五针松
  "Nageia nagi": ["景观树"], // 竹柏
  "Magnolia chapensis": ["行道树","景观树"], // 乐昌含笑
  "Plumeria rubra 'Acutifolia'": ["景观树","观赏花卉"], // 鸡蛋花
  "Petunia × hybrida": ["观赏花卉","地被植物"], // 矮牵牛
  "Dahlia pinnata": ["观赏花卉"], // 大丽花
  "Rubus rosifolius var. coronarius": ["观赏花卉","垂直绿化"], // 荼蘼花
  "Maclura tricuspidata": ["景观树","绿篱植物"], // 柘树
  "Eupatorium fortunei": ["观赏花卉","水生及湿生植物"], // 佩兰
  "Angelica dahurica": ["观赏花卉"], // 白芷
  "Musella lasiocarpa": ["观赏花卉"], // 地涌金莲
  "Curcuma longa": ["观赏花卉"], // 姜黄花
  "Crinum asiaticum": ["观赏花卉"], // 文殊兰
  "Borassus flabellifer": ["景观树"], // 糖棕
  "Areca catechu": ["景观树"], // 槟榔
  "Corypha umbraculifera": ["景观树"], // 贝叶棕
  "Nymphaea nouchali": ["观赏花卉","水生及湿生植物"], // 优钵罗花
  "Epiphyllum oxypetalum": ["观赏花卉"], // 昙花
  "Shorea robusta": ["景观树"], // 娑罗树
  "Saraca asoca": ["景观树"], // 无忧树
  "Aquilaria sinensis": ["景观树"], // 沉香
  "Santalum album": ["景观树"], // 檀香
  "Washingtonia filifera": ["行道树","景观树"], // 丝葵
  "Farfugium japonicum": ["地被植物","观赏花卉"], // 大吴风草
  "Ormosia hosiei": ["景观树"], // 红豆
  "Phoebe zhennan": ["景观树"], // 楠木
  "Dalbergia odorifera": ["景观树"], // 降香黄檀
  "Heptacodium miconioides": ["景观树","观赏花卉"], // 七子花
  "Davidia involucrata": ["景观树"], // 珙桐
  "Bretschneidera sinensis": ["景观树"], // 伯乐树
  "Pinus densiflora": ["景观树"], // 赤松
  "Chamaecyparis obtusa": ["景观树","绿篱植物"], // 日本扁柏
  "Sciadopitys verticillata": ["景观树"], // 日本金松
  "Acer palmatum Dissectum Group": ["景观树"], // 羽毛枫
  "Acer japonicum": ["景观树"], // 日本槭
  "Prunus × subhirtella 'Pendula'": ["景观树"], // 垂枝樱
  "Wisteria floribunda": ["垂直绿化","观赏花卉"], // 日本紫藤
  "Iris ensata": ["水生及湿生植物","观赏花卉"], // 花菖蒲
  "Hakonechloa macra": ["地被植物"], // 风知草
  "Sarcandra glabra": ["景观树"], // 千两
  "Ardisia crenata": ["景观树"], // 朱砂根
  "Saxifraga stolonifera": ["地被植物","观赏花卉"], // 虎耳草
  "Magnolia obovata": ["景观树"], // 日本厚朴
  "Abies firma": ["景观树"], // 日本冷杉
  "Ardisia crispa": ["景观树"], // 百两金
  "Imperata cylindrica 'Red Baron'": ["地被植物"], // 日本血草
  "Reineckea carnea": ["地被植物","观赏花卉"], // 吉祥草
  "Adiantum japonicum": ["地被植物"], // 日本铁线蕨
  "Aspidistra elatior": ["地被植物"], // 一叶兰
  "Pseudosasa japonica": ["绿篱植物","景观树"], // 矢竹
  "Indocalamus tessellatus": ["地被植物","绿篱植物"], // 箬竹
  "Sasa veitchii": ["地被植物"], // 隈笹
  "Pleioblastus fortunei": ["地被植物","绿篱植物"], // 菲白竹
  "Phyllostachys aurea": ["景观树","绿篱植物"], // 黄金竹
  "Pinus koraiensis": ["景观树"], // 红松
  "Picea jezoensis": ["景观树"], // 鱼鳞云杉
  "Picea koraiensis": ["景观树"], // 红皮云杉
  "Abies nephrolepis": ["景观树"], // 臭冷杉
  "Larix olgensis": ["景观树"], // 长白落叶松
  "Euonymus bungeanus": ["景观树"], // 丝绵木
  "Tetradium ruticarpum": ["景观树"], // 茱萸
  "Salix integra": ["水生及湿生植物"], // 蒲柳
  "Quercus variabilis": ["景观树"], // 栓皮栎
  "Quercus wutaishanica": ["景观树"], // 辽东栎
  "Quercus dentata": ["景观树"], // 槲树
  "Quercus aliena": ["景观树"], // 槲栎
  "Pteroceltis tatarinowii": ["景观树"], // 青檀
  "Tilia mongolica": ["景观树"], // 蒙椴
  "Fortunearia sinensis": ["景观树"], // 牛鼻栓
  "Betula davurica": ["景观树"], // 黑桦
  "Pyrus betulifolia": ["景观树"], // 杜梨
  "Malus baccata": ["景观树"], // 山荆子
  "Xanthoceras sorbifolium": ["景观树"], // 文冠果
  "Populus davidiana": ["景观树"], // 山杨
  "Quercus mongolica": ["景观树"], // 蒙古栎
  "Fraxinus mandshurica": ["景观树"], // 水曲柳
  "Juglans mandshurica": ["景观树"], // 胡桃楸
  "Phellodendron amurense": ["景观树"], // 黄檗
  "Tilia amurensis": ["景观树"], // 紫椴
  "Tilia mandshurica": ["景观树"], // 糠椴
  "Ulmus japonica": ["景观树"], // 春榆
  "Sorbus pohuashanensis": ["景观树"], // 花楸树
  "Acer mandshuricum": ["景观树"], // 白牛槭
  "Acer ginnala": ["景观树"], // 茶条槭
  "Pyrus ussuriensis": ["景观树","果树"], // 秋子梨
  "Rhododendron dauricum": ["观赏花卉","景观树"], // 兴安杜鹃
  "Eleutherococcus senticosus": ["景观树"], // 刺五加
  "Lonicera caerulea": ["果树","景观树"], // 蓝果忍冬
  "Corylus heterophylla": ["果树"], // 榛子
  "Philadelphus schrenkii": ["观赏花卉","景观树"], // 东北山梅花
  "Pinus pumila": ["景观树","地被植物"], // 偃松
  "Vitis amurensis": ["垂直绿化","果树"], // 山葡萄
  "Actinidia arguta": ["垂直绿化","果树"], // 软枣猕猴桃
  "Schisandra chinensis": ["垂直绿化"], // 五味子
  "Adonis amurensis": ["观赏花卉"], // 冰凌花
  "Lilium distichum": ["观赏花卉"], // 东北百合
  "Cypripedium macranthos": ["观赏花卉"], // 大花杓兰
}
module.exports={labels,uses}
