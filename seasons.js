// 长江流域城市园林常见观赏窗口估计，按学名匹配。月份含首尾，跨年如 11-2，多段以逗号分隔。
// 空对象表示当地观赏期不稳定或不适用，保留在完整图鉴中。
const viewingCalendar = {
  "Ginkgo biloba": {"叶":"10-12"}, // 银杏
  "Magnolia denudata": {"花":"2-3"}, // 白玉兰
  "Cinnamomum camphora": {"叶":"3-5","果":"10-12"}, // 香樟
  "Acer palmatum": {"叶":"4-5,10-12","果":"8-10"}, // 鸡爪槭
  "Osmanthus fragrans": {"花":"9-10"}, // 桂花
  "Rosa chinensis": {"花":"4-11"}, // 月季
  "Hydrangea macrophylla": {"花":"5-7"}, // 绣球
  "Taraxacum mongolicum": {"花":"3-5,9-10","果":"4-6,10-11"}, // 蒲公英
  "Zelkova serrata": {"叶":"10-12"}, // 榉树
  "Celtis sinensis": {"叶":"10-11","果":"9-10"}, // 朴树
  "Triadica sebifera": {"叶":"10-12","果":"10-2"}, // 乌桕
  "Catalpa bungei": {"花":"4-5","果":"9-12"}, // 楸树
  "Taxodium ascendens": {"叶":"11-12"}, // 池杉
  "Pterocarya stenoptera": {"叶":"4-6,10-11","果":"6-10"}, // 枫杨
  "Acer buergerianum": {"叶":"10-12","果":"8-10"}, // 三角枫
  "Liquidambar formosana": {"叶":"10-12","果":"10-2"}, // 枫香
  "Ligustrum lucidum": {"叶":"1-12","花":"6-7","果":"11-2"}, // 大叶女贞
  "Quercus rubra": {"叶":"10-11","果":"9-11"}, // 红栎
  "Salix babylonica": {"叶":"3-5"}, // 垂柳
  "Albizia julibrissin": {"叶":"5-9","花":"6-7"}, // 合欢
  "Metasequoia glyptostroboides": {"叶":"4-5,11-12"}, // 水杉
  "Broussonetia papyrifera": {"叶":"5-9","果":"6-8"}, // 构树
  "Ulmus pumila": {"叶":"3-5","果":"3-4"}, // 榆树
  "Styphnolobium japonicum": {"叶":"5-9","花":"7-8","果":"9-12"}, // 国槐
  "Firmiana simplex": {"叶":"5-10","果":"8-10"}, // 梧桐
  "Platanus x acerifolia": {"叶":"10-12","果":"10-2"}, // 二球悬铃木
  "Pseudocydonia sinensis": {"花":"4","果":"9-10"}, // 木瓜
  "Magnolia grandiflora": {"叶":"1-12","花":"5-7","果":"9-10"}, // 广玉兰
  "Koelreuteria bipinnata": {"叶":"10-11","花":"8-9","果":"9-11"}, // 复羽叶栾树
  "Melia azedarach": {"花":"4-5","果":"10-2"}, // 苦楝树
  "Bombax ceiba": {}, // 木棉
  "Aesculus chinensis": {"叶":"4-6,10-11","花":"4-5","果":"9-10"}, // 七叶树
  "Sapindus mukorossi": {"叶":"10-12","果":"9-12"}, // 无患子
  "Delonix regia": {}, // 凤凰木
  "Nandina domestica": {"叶":"11-3","果":"10-3"}, // 南天竹
  "Ilex cornuta": {"叶":"1-12","果":"10-2"}, // 枸骨
  "Chimonanthus praecox": {"花":"12-2"}, // 蜡梅
  "Prunus mume": {"花":"1-3","果":"5-6"}, // 梅树
  "Ulmus parvifolia": {"叶":"10-12"}, // 榔榆
  "Liriodendron chinense": {"叶":"4-5,10-11","花":"4-5"}, // 鹅掌楸
  "Hibiscus mutabilis": {"花":"9-11"}, // 木芙蓉
  "Camellia japonica": {"叶":"1-12","花":"12-4"}, // 山茶
  "Rhododendron simsii": {"花":"3-5"}, // 杜鹃
  "Lagerstroemia indica": {"花":"6-9"}, // 紫薇
  "Loropetalum chinense var. rubrum": {"叶":"3-11","花":"3-5"}, // 红花檵木
  "Pittosporum tobira": {"叶":"1-12","花":"4-5","果":"10-12"}, // 海桐
  "Gardenia jasminoides": {"花":"5-7","果":"10-12"}, // 栀子
  "Magnolia figo": {"花":"3-5"}, // 含笑
  "Magnolia liliiflora": {"花":"3-4"}, // 紫玉兰
  "Fatsia japonica": {"叶":"1-12","花":"10-12","果":"4-5"}, // 八角金盘
  "Elaeocarpus decipiens": {"叶":"10-3","花":"6-7"}, // 杜英
  "Prunus salicina": {"花":"3-4","果":"6-8"}, // 李树
  "Prunus persica": {"花":"3-4","果":"6-8"}, // 桃树
  "Prunus armeniaca": {"花":"3","果":"5-6"}, // 杏树
  "Cerasus serrulata var. lannesiana": {"花":"4"}, // 晚樱
  "Malus spectabilis": {"花":"3-4","果":"8-10"}, // 海棠
  "Begonia grandis": {"叶":"5-10","花":"7-10"}, // 秋海棠
  "Wisteria sinensis": {"叶":"5-9","花":"4-5"}, // 紫藤
  "Forsythia suspensa": {"花":"3-4"}, // 连翘
  "Jasminum nudiflorum": {"花":"2-3"}, // 迎春
  "Paeonia suffruticosa": {"花":"4-5"}, // 牡丹
  "Campsis grandiflora": {"花":"6-9"}, // 凌霄
  "Rosa multiflora": {"花":"4-5","果":"9-12"}, // 野蔷薇
  "Paeonia lactiflora": {"花":"4-5"}, // 芍药
  "Rosa rugosa": {"花":"5-6","果":"8-9"}, // 玫瑰
  "Tulipa gesneriana": {"花":"3-4"}, // 郁金香
  "Fraxinus chinensis": {"叶":"10-11","果":"9-11"}, // 白蜡
  "Quercus acutissima": {"叶":"10-12","果":"9-10"}, // 麻栎
  "Pistacia chinensis": {"叶":"10-11","果":"9-11"}, // 黄连木
  "Acer truncatum": {"叶":"10-11","果":"9-10"}, // 元宝枫
  "Acer mono": {"叶":"10-11","果":"9-10"}, // 五角枫
  "Tilia tuan": {"花":"6-7","果":"8-10"}, // 椴树
  "Catalpa ovata": {"叶":"5-9","花":"5-6","果":"9-12"}, // 梓树
  "Paulownia tomentosa": {"叶":"5-9","花":"3-4"}, // 毛泡桐
  "Morus alba": {"叶":"4-6","果":"4-5"}, // 桑树
  "Castanea mollissima": {"花":"5-6","果":"9-10"}, // 板栗
  "Photinia serratifolia": {"叶":"3-5","花":"4-5","果":"10-2"}, // 石楠
  "Pinus bungeana": {"叶":"1-12"}, // 白皮松
  "Mangifera indica": {}, // 芒果
  "Ficus virens var. sublanceolata": {}, // 大叶榕
  "Cercis chinensis": {"花":"3-4"}, // 紫荆
  "Bougainvillea spectabilis": {"花":"5-11"}, // 三角梅
  "Taxodium distichum": {"叶":"11-12"}, // 落羽杉
  "Nerium oleander": {"花":"5-10"}, // 夹竹桃
  "Camptotheca acuminata": {"叶":"5-10","果":"9-11"}, // 喜树
  "Populus alba": {"叶":"4-10"}, // 银白杨
  "Populus gansuensis": {"叶":"4-10"}, // 青白杨
  "Populus euphratica": {}, // 胡杨
  "Litchi chinensis": {}, // 荔枝树
  "Eriobotrya japonica": {"叶":"1-12","花":"11-1","果":"5-6"}, // 枇杷树
  "Citrus reticulata": {"花":"4-5","果":"10-1"}, // 柑橘树
  "Citrus maxima": {"花":"4-5","果":"9-11"}, // 柚子树
  "Dimocarpus longan": {}, // 龙眼树
  "Ligustrum quihoui": {"叶":"4-10","花":"5-6","果":"9-12"}, // 小叶女贞
  "Ilex chinensis": {"叶":"1-12","果":"10-2"}, // 冬青
  "Buxus sinica var. parvifolia": {"叶":"1-12"}, // 小叶黄杨
  "Euonymus alatus": {"叶":"10-11","果":"9-11"}, // 卫矛
  "Pyracantha fortuneana": {"花":"4-5","果":"9-2"}, // 火棘
  "Malus domestica": {"花":"4","果":"8-10"}, // 苹果树
  "Ficus religiosa": {}, // 菩提树
  "Nelumbo nucifera": {"叶":"6-9","花":"6-8","果":"8-10"}, // 荷花
  "Alcea rosea": {"花":"5-7"}, // 蜀葵
  "Lonicera japonica": {"花":"5-7"}, // 金银花
  "Miscanthus sinensis": {"叶":"9-12","花":"9-11"}, // 芒
  "Miscanthus sacchariflorus": {"叶":"9-12","花":"9-10"}, // 荻
  "Phragmites australis": {"叶":"9-12","花":"9-11"}, // 芦苇
  "Cortaderia selloana": {"叶":"8-12","花":"8-11"}, // 蒲苇
  "Calliandra haematocephala": {}, // 朱樱花
  "Euphorbia pulcherrima": {"叶":"11-2","花":"12-2"}, // 一品红
  "Jasminum sambac": {"花":"6-9"}, // 茉莉
  "Magnolia × alba": {"花":"6-9"}, // 白兰花
  "Viola tricolor": {"花":"3-5,10-11"}, // 三色堇
  "Salvia splendens": {"花":"5-10"}, // 一串红
  "Helianthus annuus": {"花":"6-9","果":"8-10"}, // 向日葵
  "Narcissus tazetta var. chinensis": {"花":"1-3"}, // 水仙花
  "Canna indica": {"叶":"5-10","花":"6-10"}, // 美人蕉
  "Impatiens balsamina": {"花":"6-9"}, // 凤仙花
  "Juniperus chinensis": {"叶":"1-12"}, // 圆柏
  "Platycladus orientalis": {"叶":"1-12"}, // 侧柏
  "Cedrus deodara": {"叶":"1-12"}, // 雪松
  "Pinus massoniana": {"叶":"1-12"}, // 马尾松
  "Pinus tabuliformis": {"叶":"1-12"}, // 油松
  "Papaver rhoeas": {"花":"4-5"}, // 虞美人
  "Hemerocallis fulva": {"叶":"4-9","花":"5-7"}, // 萱草
  "Zephyranthes candida": {"花":"7-10"}, // 葱兰
  "Lycoris radiata": {"花":"8-9"}, // 石蒜
  "Ipomoea nil": {"花":"6-10"}, // 牵牛花
  "Matthiola incana": {"花":"3-5"}, // 紫罗兰
  "Diospyros kaki": {"叶":"10-11","果":"9-11"}, // 柿树
  "Cotinus coggygria": {"叶":"10-11","花":"5-6"}, // 黄栌
  "Parthenocissus tricuspidata": {"叶":"10-11"}, // 爬山虎
  "Prunus cerasifera f. atropurpurea": {"叶":"3-11","花":"3-4"}, // 紫叶李
  "Rhus typhina": {"叶":"10-11","果":"8-12"}, // 火炬树
  "Prunus × yedoensis": {"花":"3-4"}, // 樱花
  "Acorus calamus": {"叶":"4-10"}, // 菖蒲
  "Ficus pumila": {"叶":"4-11","果":"6-10"}, // 薜荔
  "Xanthium strumarium": {"果":"8-11"}, // 苍耳
  "Typha orientalis": {"叶":"5-9","果":"7-11"}, // 香蒲
  "Usnea longissima": {}, // 松萝
  "Tribulus terrestris": {"花":"6-8","果":"7-10"}, // 蒺藜
  "Thalia dealbata": {"叶":"5-10","花":"6-9"}, // 再力花
  "Lythrum salicaria": {"花":"6-9"}, // 千屈菜
  "Iris laevigata": {"叶":"4-9","花":"5-6"}, // 水生鸢尾
  "Pontederia cordata": {"叶":"5-10","花":"6-10"}, // 梭鱼草
  "Acorus tatarinowii": {"叶":"1-12"}, // 石菖蒲
  "Pieris japonica": {"叶":"3-5","花":"3-4"}, // 马醉木
  "Hamamelis mollis": {"叶":"10-11","花":"1-3"}, // 金缕梅
  "Ophiopogon japonicus": {"叶":"1-12","果":"10-12"}, // 麦冬
  "Chaenomeles speciosa": {"花":"2-4","果":"9-10"}, // 贴梗海棠
  "Polygonum hydropiper": {"花":"7-10"}, // 水蓼
  "Polygonum orientale": {"花":"7-10"}, // 红蓼
  "Bauhinia × blakeana": {}, // 红花羊蹄甲
  "Bauhinia variegata": {}, // 洋紫荆
  "Cymbidium goeringii": {"叶":"1-12","花":"2-3"}, // 兰花
  "Chrysanthemum × morifolium": {"花":"10-11"}, // 菊花
  "Pinus pinea": {"叶":"1-12"}, // 笠松
  "Prunus japonica": {"花":"3-5","果":"6-8"}, // 郁李
  "Salvia rosmarinus": {"叶":"1-12","花":"3-5"}, // 迷迭香
  "Murraya paniculata": {"叶":"1-12","花":"5-9","果":"9-12"}, // 七里香
  "Salvia japonica": {"花":"6-9"}, // 鼠尾草
  "Plantago asiatica": {"叶":"3-6","花":"4-8","果":"6-8"}, // 车前草
  "Tradescantia virginiana": {"花":"5-7"}, // 紫露草
  "Hosta longipes": {"叶":"4-10","花":"8-9"}, // 长柄玉簪
  "Liriope spicata": {"叶":"1-12","花":"7-9","果":"10-12"}, // 山麦冬
  "Lilium lancifolium": {"花":"7-8"}, // 卷丹
  "Narcissus pseudonarcissus": {"花":"2-4"}, // 黄水仙
  "Mirabilis jalapa": {"花":"6-10","果":"8-11"}, // 紫茉莉
  "Portulaca grandiflora": {"花":"5-10"}, // 大花马齿苋
  "Cleome houtteana": {"花":"7-10","果":"8-10"}, // 醉蝶花
  "Anthurium andraeanum": {"叶":"1-12","花":"1-12"}, // 红掌
  "Acer saccharum": {"叶":"10-11","果":"9-10"}, // 糖枫
  "Quercus alba": {"叶":"10-11","果":"9-10"}, // 白栎
  "Quercus virginiana": {"叶":"1-12"}, // 弗吉尼亚栎
  "Yucca brevifolia": {}, // 约书亚树
  "Sequoia sempervirens": {"叶":"1-12"}, // 北美红杉
  "Sequoiadendron giganteum": {"叶":"1-12"}, // 巨杉
  "Pseudotsuga menziesii": {"叶":"1-12"}, // 花旗松
  "Pseudolarix amabilis": {"叶":"10-12"}, // 金钱松
  "Pinus thunbergii": {"叶":"1-12"}, // 黑松
  "Olea europaea": {"叶":"1-12","花":"4-5","果":"6-11"}, // 橄榄树
  "Paubrasilia echinata": {}, // 巴西红木
  "Syringa oblata": {"花":"4-5"}, // 丁香
  "Cymbidium faberi": {"叶":"1-12","花":"3-5"}, // 蕙兰
  "Ficus microcarpa": {"叶":"1-12"}, // 小叶榕
  "Camellia sasanqua": {"花":"10-12","叶":"1-12"}, // 茶梅
  "Ruellia simplex": {"花":"6-10"}, // 翠芦莉
  "Ligustrum × vicaryi": {"叶":"4-10","花":"5-6"}, // 金叶女贞
  "Salvia leucantha": {"花":"9-11"}, // 墨西哥鼠尾草
  "Nassella tenuissima": {"花":"5-7","叶":"4-10"}, // 细叶针茅
  "Musa basjoo": {"叶":"5-10","花":"6-8"}, // 芭蕉
  "Verbena officinalis": {"花":"6-9"}, // 马鞭草
  "Cosmos bipinnatus": {"花":"6-7,9-10"}, // 波斯菊
  "Zinnia elegans": {"花":"6-10"}, // 百日草
  "Tagetes erecta": {"花":"6-10"}, // 万寿菊
  "Hibiscus syriacus": {"花":"6-9"}, // 木槿
  "Muhlenbergia capillaris": {"花":"9-11"}, // 粉黛乱子草
  "Dianthus chinensis": {"花":"4-6"}, // 石竹
  "Verbena × hybrida": {"花":"6-9"}, // 美女樱
  "Berberis thunbergii var. atropurpurea": {"叶":"4-11","果":"9-11","花":"4-5"}, // 紫叶小檗
  "Euonymus japonicus": {"叶":"1-12","果":"9-10"}, // 大叶黄杨
  "Buxus sinica": {"叶":"1-12"}, // 瓜子黄杨
  "Iris germanica": {"花":"4-5","叶":"3-6"}, // 德国鸢尾
  "Lilium brownii var. viridulum": {"花":"6-7"}, // 百合
  "Ficus altissima": {}, // 高山榕
  "Ceiba speciosa": {}, // 美丽异木棉
  "Dracontomelon duperreanum": {}, // 人面子
  "Roystonea regia": {}, // 大王椰子
  "Hibiscus rosa-sinensis": {"花":"5-10","叶":"5-10"}, // 朱槿
  "Pinus sylvestris var. mongolica": {}, // 樟子松
  "Picea asperata": {}, // 云杉
  "Betula platyphylla": {}, // 白桦
  "Salix matsudana": {"叶":"3-5"}, // 旱柳
  "Prunus sibirica": {"花":"3-4","果":"6-7"}, // 山杏
  "Prunus davidiana": {"花":"3"}, // 京桃
  "Syringa amurensis": {"花":"5-6"}, // 暴马丁香
  "Ulmus pumila 'Jinye'": {"叶":"4-10"}, // 金叶榆
  "Ligustrum obtusifolium": {"花":"5-6","叶":"4-10","果":"8-10"}, // 水蜡
  "Cornus alba": {"花":"5-6","叶":"10-11","果":"8-10"}, // 红瑞木
  "Spiraea thunbergii": {"花":"3-4","叶":"4-10"}, // 珍珠绣线菊
  "Forsythia mandshurica": {"花":"3-4"}, // 东北连翘
  "Clivia miniata": {"花":"2-4","叶":"1-12","果":"10-12"}, // 君子兰
  "Phalaenopsis aphrodite": {"花":"3-5","叶":"1-12"}, // 蝴蝶兰
  "Hylotelephium erythrostictum": {"花":"8-10","叶":"4-10"}, // 景天
  "Hosta plantaginea": {"花":"7-9","叶":"4-10"}, // 玉簪
  "Symphyotrichum novi-belgii": {"花":"9-11"}, // 荷兰菊
  "Orychophragmus violaceus": {"花":"3-5"}, // 二月兰
  "Dendrobium nobile": {"花":"3-5"}, // 石斛兰
  "Prunus triloba": {"花":"3-4"}, // 榆叶梅
  "Rosa xanthina": {"花":"4-5","果":"8-10"}, // 黄刺玫
  "Rosa Floribunda Group": {"花":"4-6,9-11"}, // 丰花月季
  "Euonymus japonicus 'Aureomarginatus'": {"叶":"1-12","果":"9-11"}, // 金边黄杨
  "Malus micromalus": {"花":"3-4","果":"8-9"}, // 西府海棠
  "Ixora chinensis": {"花":"5-7"}, // 龙船花
  "Codiaeum variegatum": {"叶":"1-12"}, // 变叶木
  "Schefflera heptaphylla": {}, // 鹅掌柴
  "Ficus microcarpa 'Golden Leaves'": {"叶":"1-12"}, // 黄金榕
  "Ehretia microphylla": {"叶":"1-12"}, // 福建茶
  "Jacaranda mimosifolia": {}, // 蓝花楹
  "Cinnamomum japonicum": {"叶":"1-12","果":"9-10"}, // 天竺桂
  "Celtis tetrandra": {}, // 滇朴
  "Taxus chinensis": {"叶":"1-12","果":"9-11"}, // 红豆杉
  "Podocarpus macrophyllus": {"叶":"1-12","果":"8-10"}, // 罗汉松
  "Araucaria cunninghamii": {"叶":"1-12"}, // 南洋杉
  "Cryptomeria fortunei": {"叶":"1-12","果":"10-11"}, // 柳杉
  "Abies fabri": {}, // 冷杉
  "Larix gmelinii": {}, // 落叶松
  "Chionanthus retusus": {"花":"4-5","果":"9-11"}, // 流苏
  "Liriodendron tulipifera": {"花":"5-6","叶":"10-11","果":"9-10"}, // 北美鹅掌楸
  "Bischofia polycarpa": {"叶":"10-11","果":"10-11"}, // 重阳木
  "Tamarix ramosissima": {}, // 红柳
  "Robinia pseudoacacia": {"花":"4-5","叶":"5-9","果":"9-11"}, // 洋槐
  "Viburnum odoratissimum var. awabuki": {"花":"5-6","叶":"1-12","果":"8-10"}, // 珊瑚树
  "Ailanthus altissima": {"叶":"5-9","果":"8-11"}, // 臭椿
  "Toona sinensis": {"叶":"3-5","果":"10-12"}, // 香椿
  "Eucommia ulmoides": {"叶":"5-10","果":"9-11"}, // 杜仲
  "Eucalyptus globulus": {"叶":"1-12"}, // 桉树
  "Juglans regia": {"叶":"5-9","果":"8-10"}, // 核桃树
  "Morella rubra": {"叶":"1-12","果":"6-7"}, // 杨梅
  "Crataegus pinnatifida": {"花":"4-5","叶":"5-9","果":"9-10"}, // 山楂树
  "Pyrus pyrifolia": {"花":"3-4","果":"7-10"}, // 梨树
  "Ziziphus jujuba": {"叶":"5-9","果":"8-10"}, // 枣树
  "Mahonia fortunei": {"花":"7-9","叶":"1-12","果":"9-11"}, // 十大功劳
  "Distylium racemosum": {"花":"3-5","叶":"1-12"}, // 蚊母树
  "Aucuba japonica 'Variegata'": {"叶":"1-12","果":"11-2"}, // 洒金东瀛珊瑚
  "Ilex crenata 'Convexa'": {"叶":"1-12","果":"10-12"}, // 龟甲冬青
  "Ilex cornuta 'Fortunei'": {"叶":"1-12","果":"10-2"}, // 无刺枸骨
  "Juniperus sabina": {"叶":"1-12"}, // 沙地柏
  "Juniperus procumbens": {"叶":"1-12"}, // 铺地柏
  "Taxus cuspidata var. nana": {"叶":"1-12","果":"9-10"}, // 矮紫杉
  "Yucca gloriosa": {"花":"6-10","叶":"1-12"}, // 凤尾兰
  "Platycladus orientalis 'Sieboldii'": {"叶":"1-12"}, // 千头柏
  "Yucca filamentosa": {"花":"6-8","叶":"1-12"}, // 丝兰
  "Rhododendron × pulchrum": {"花":"4-5"}, // 毛鹃
  "Rhododendron Kurume Group": {"花":"3-5"}, // 春鹃
  "Rhododendron Satsuki Group": {"花":"5-7"}, // 夏鹃
  "Forsythia viridissima": {"花":"3-4"}, // 金钟花
  "Kerria japonica": {"花":"4-5"}, // 棣棠
  "Spiraea salicifolia": {"花":"6-8"}, // 绣线菊
  "Viburnum macrocephalum f. keteleeri": {"花":"4-5","果":"9-11"}, // 琼花
  "Viburnum macrocephalum": {"花":"4-5"}, // 绣球荚蒾
  "Weigela florida": {"花":"4-6"}, // 锦带花
  "Kolkwitzia amabilis": {"花":"5-6","果":"8-9"}, // 猬实
  "Viburnum sargentii": {"花":"5-6","叶":"10-11","果":"8-10"}, // 天目琼花
  "Sorbaria sorbifolia": {"花":"6-8","叶":"4-9"}, // 珍珠梅
  "Punica granatum": {"花":"5-6","果":"9-10"}, // 石榴
  "Dracaena trifasciata": {"叶":"1-12"}, // 虎皮兰
  "Schlumbergera truncata": {"花":"11-3","叶":"1-12"}, // 蟹爪兰
  "Hypericum monogynum": {"花":"5-8"}, // 金丝桃
  "Hypericum patulum": {"花":"5-7"}, // 金丝梅
  "Abelia biflora": {"花":"4-5"}, // 六道木
  "Abelia × grandiflora": {"花":"6-10","叶":"4-11"}, // 大花六道木
  "Buddleja lindleyana": {"花":"5-9"}, // 醉鱼草
  "Adinandra millettii": {"花":"5-7","叶":"1-12","果":"9-11"}, // 黄瑞木
  "Vitex negundo var. cannabifolia": {"花":"6-8","叶":"5-9","果":"9-11"}, // 牡荆
  "Plumbago auriculata": {"花":"5-10","叶":"4-10"}, // 蓝雪花
  "Serissa japonica": {"花":"5-7","叶":"4-11"}, // 六月雪
  "Caryopteris × clandonensis 'Worcester Gold'": {"花":"8-10","叶":"4-9"}, // 金叶莸
  "Callicarpa bodinieri": {"花":"6-8","果":"9-12"}, // 紫珠
  "Clerodendrum trichotomum": {"花":"7-9","果":"9-11"}, // 海州常山
  "Aglaia odorata": {"花":"5-10","叶":"1-12"}, // 米兰
  "Magnolia × soulangeana": {"花":"2-4","叶":"4-10","果":"9-10"}, // 二乔玉兰
  "Lonicera maackii": {"花":"4-6","果":"8-10"}, // 金银木
  "Sambucus williamsii": {"花":"4-5","叶":"4-9","果":"8-10"}, // 接骨木
  "Amorpha fruticosa": {"花":"5-7","叶":"5-9","果":"9-10"}, // 紫穗槐
  "Ficus carica": {"叶":"4-10","果":"7-10"}, // 无花果
  "Nymphaea tetragona": {"花":"6-8","叶":"5-10"}, // 睡莲
  "Photinia × fraseri": {"花":"5-7","叶":"3-5,9-10","果":"9-10"}, // 红叶石楠
  "Koelreuteria paniculata": {"花":"6-8","叶":"10-11","果":"9-10"}, // 栾树
  "Cunninghamia lanceolata": {"叶":"1-12","果":"10-11"}, // 杉木
  "Cycas revoluta": {"叶":"1-12","果":"10-11"}, // 苏铁
  "Archontophoenix alexandrae": {"叶":"1-12"}, // 假槟榔
  "Trachelospermum jasminoides": {"花":"5-6","叶":"1-12","果":"9-10"}, // 络石
  "Euonymus fortunei": {"花":"6","叶":"1-12","果":"10"}, // 扶芳藤
  "Hedera nepalensis var. sinensis": {"花":"9-11","叶":"1-12","果":"3-5"}, // 常春藤
  "Cercidiphyllum japonicum": {"花":"4","叶":"10-11","果":"8-9"}, // 连香树
  "Cornus kousa": {"花":"5-6","叶":"10-11","果":"9-10"}, // 四照花
  "Monstera deliciosa": {"叶":"1-12"}, // 龟背竹
  "Torreya grandis": {"花":"4","叶":"1-12","果":"10"}, // 榧树
  "Juniperus chinensis 'Kaizuka'": {"叶":"1-12"}, // 龙柏
  "Trachycarpus fortunei": {"花":"4-5","叶":"1-12","果":"10-11"}, // 棕榈
  "Livistona chinensis": {"叶":"1-12"}, // 蒲葵
  "Dypsis lutescens": {"叶":"1-12"}, // 散尾葵
  "Caryota maxima": {"叶":"1-12"}, // 鱼尾葵
  "Phoenix canariensis": {"叶":"1-12"}, // 加拿利海枣
  "Rhapis excelsa": {"叶":"1-12"}, // 棕竹
  "Phyllostachys edulis": {"叶":"1-12"}, // 毛竹
  "Bambusa multiplex 'Fernleaf'": {"叶":"1-12"}, // 凤尾竹
  "Phyllostachys nigra": {"叶":"1-12"}, // 紫竹
  "Bambusa ventricosa": {"叶":"1-12"}, // 佛肚竹
  "Acer rubrum": {"花":"3-4","叶":"10-11","果":"4-6"}, // 美国红枫
  "Acer palmatum 'Atropurpureum'": {"花":"4-5","叶":"3-5,10-11","果":"9-10"}, // 红枫
  "Buxus bodinieri": {"叶":"1-12"}, // 雀舌黄杨
  "Pinus parviflora": {"叶":"1-12","果":"9-10"}, // 日本五针松
  "Nageia nagi": {"叶":"1-12"}, // 竹柏
  "Magnolia chapensis": {"花":"3-4","叶":"1-12"}, // 乐昌含笑
  "Plumeria rubra 'Acutifolia'": {"花":"5-10"}, // 鸡蛋花
  "Petunia × hybrida": {"花":"4-6,9-10"}, // 矮牵牛
  "Dahlia pinnata": {"花":"6-7,9-10"}, // 大丽花
  "Rubus rosifolius var. coronarius": {"花":"4-5"}, // 荼蘼花
  "Maclura tricuspidata": {"果":"6-8"}, // 柘树
  "Eupatorium fortunei": {"花":"7-10"}, // 佩兰
  "Angelica dahurica": {"花":"7-9"}, // 白芷
  "Musella lasiocarpa": {"花":"4-10","叶":"4-11"}, // 地涌金莲
  "Curcuma longa": {"花":"7-9"}, // 姜黄花
  "Crinum asiaticum": {"花":"5-9","叶":"1-12"}, // 文殊兰
  "Borassus flabellifer": {"叶":"1-12","果":"5-8"}, // 糖棕
  "Areca catechu": {"叶":"1-12","果":"8-11"}, // 槟榔
  "Corypha umbraculifera": {"叶":"1-12"}, // 贝叶棕
  "Nymphaea nouchali": {"花":"6-9","叶":"5-10"}, // 优钵罗花
  "Epiphyllum oxypetalum": {"花":"6-10"}, // 昙花
  "Shorea robusta": {"叶":"4-11","果":"5-6"}, // 娑罗树
  "Saraca asoca": {"花":"2-5","叶":"1-12"}, // 无忧树
  "Aquilaria sinensis": {"叶":"1-12","果":"7"}, // 沉香
  "Santalum album": {"叶":"1-12"}, // 檀香
  "Washingtonia filifera": {"叶":"1-12"}, // 丝葵
  "Farfugium japonicum": {"叶":"4-11","花":"10-12"}, // 大吴风草
  "Ormosia hosiei": {"花":"4-5","果":"10-11"}, // 红豆
  "Phoebe zhennan": {"叶":"1-12"}, // 楠木
  "Dalbergia odorifera": {"叶":"4-11","果":"7-10"}, // 降香黄檀
  "Heptacodium miconioides": {"花":"6-9","果":"9-11"}, // 七子花
  "Davidia involucrata": {"花":"4-5","叶":"4-10"}, // 珙桐
  "Bretschneidera sinensis": {"花":"4-5","果":"9-10"}, // 伯乐树
  "Pinus densiflora": {"叶":"1-12"}, // 赤松
  "Chamaecyparis obtusa": {"叶":"1-12"}, // 日本扁柏
  "Sciadopitys verticillata": {"叶":"1-12"}, // 日本金松
  "Acer palmatum Dissectum Group": {"叶":"4-6,10-11"}, // 羽毛枫
  "Acer japonicum": {"叶":"4-5,10-11"}, // 日本槭
  "Prunus × subhirtella 'Pendula'": {"花":"3-4","叶":"10-11"}, // 垂枝樱
  "Wisteria floribunda": {"花":"4-5"}, // 日本紫藤
  "Iris ensata": {"花":"5-6"}, // 花菖蒲
  "Hakonechloa macra": {"叶":"4-11"}, // 风知草
  "Sarcandra glabra": {"果":"11-2","叶":"1-12"}, // 千两
  "Ardisia crenata": {"果":"11-3","叶":"1-12"}, // 朱砂根
  "Saxifraga stolonifera": {"花":"5-6","叶":"3-11"}, // 虎耳草
  "Magnolia obovata": {"叶":"5-10","花":"5-6","果":"9-10"}, // 日本厚朴
  "Abies firma": {"叶":"1-12","果":"9-10"}, // 日本冷杉
  "Ardisia crispa": {"叶":"1-12","果":"10-2"}, // 百两金
  "Imperata cylindrica 'Red Baron'": {"叶":"6-11"}, // 日本血草
  "Reineckea carnea": {"花":"8-10","叶":"1-12","果":"10-11"}, // 吉祥草
  "Adiantum japonicum": {"叶":"5-10"}, // 日本铁线蕨
  "Aspidistra elatior": {"叶":"1-12"}, // 一叶兰
  "Pseudosasa japonica": {"叶":"1-12"}, // 矢竹
  "Indocalamus tessellatus": {"叶":"1-12"}, // 箬竹
  "Sasa veitchii": {"叶":"11-3"}, // 隈笹
  "Pleioblastus fortunei": {"叶":"4-11"}, // 菲白竹
  "Phyllostachys aurea": {"叶":"1-12"}, // 黄金竹
  "Pinus koraiensis": {}, // 红松
  "Picea jezoensis": {}, // 鱼鳞云杉
  "Picea koraiensis": {}, // 红皮云杉
  "Abies nephrolepis": {}, // 臭冷杉
  "Larix olgensis": {}, // 长白落叶松
  "Euonymus bungeanus": {"叶":"10-11","果":"10-12"}, // 丝绵木
  "Tetradium ruticarpum": {"叶":"5-10","果":"9-10"}, // 茱萸
  "Salix integra": {"花":"3-4","叶":"4-10"}, // 蒲柳
  "Quercus variabilis": {"叶":"10-11","果":"9-10"}, // 栓皮栎
  "Quercus wutaishanica": {}, // 辽东栎
  "Quercus dentata": {"叶":"10-11","果":"9-10"}, // 槲树
  "Quercus aliena": {"叶":"10-11","果":"9-10"}, // 槲栎
  "Pteroceltis tatarinowii": {"叶":"10-11","果":"8-10"}, // 青檀
  "Tilia mongolica": {}, // 蒙椴
  "Fortunearia sinensis": {"叶":"5-10","果":"7-8"}, // 牛鼻栓
  "Betula davurica": {}, // 黑桦
  "Pyrus betulifolia": {"花":"4","果":"8-9"}, // 杜梨
  "Malus baccata": {}, // 山荆子
  "Xanthoceras sorbifolium": {}, // 文冠果
  "Populus davidiana": {}, // 山杨
  "Quercus mongolica": {}, // 蒙古栎
  "Fraxinus mandshurica": {}, // 水曲柳
  "Juglans mandshurica": {}, // 胡桃楸
  "Phellodendron amurense": {}, // 黄檗
  "Tilia amurensis": {}, // 紫椴
  "Tilia mandshurica": {}, // 糠椴
  "Ulmus japonica": {}, // 春榆
  "Sorbus pohuashanensis": {}, // 花楸树
  "Acer mandshuricum": {}, // 白牛槭
  "Acer ginnala": {}, // 茶条槭
  "Pyrus ussuriensis": {}, // 秋子梨
  "Rhododendron dauricum": {}, // 兴安杜鹃
  "Eleutherococcus senticosus": {}, // 刺五加
  "Lonicera caerulea": {}, // 蓝果忍冬
  "Corylus heterophylla": {}, // 榛子
  "Philadelphus schrenkii": {}, // 东北山梅花
  "Pinus pumila": {}, // 偃松
  "Vitis amurensis": {}, // 山葡萄
  "Actinidia arguta": {}, // 软枣猕猴桃
  "Schisandra chinensis": {}, // 五味子
  "Adonis amurensis": {}, // 冰凌花
  "Lilium distichum": {}, // 东北百合
  "Cypripedium macranthos": {}, // 大花杓兰
}
