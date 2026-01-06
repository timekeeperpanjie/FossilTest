// 题库数据：可从 CSV 解析，也可以直接写成 JS 数组。
// 这里直接根据 quest.csv 写成结构化数据，避免异步加载问题。

const QUESTIONS = [
  { id: 1, q: "最常见的化石类型是什么？", a: "实体化石", b: "遗迹化石", c: "铸模化石", d: "化学化石", ans: "A" },
  { id: 2, q: "下列哪种岩石中最容易发现化石？", a: "花岗岩", b: "玄武岩", c: "页岩", d: "大理岩", ans: "C" },
  { id: 3, q: "“寒武纪生命大爆发”发生在哪个地质年代？", a: "元古代", b: "古生代", c: "中生代", d: "新生代", ans: "B" },
  { id: 4, q: "地质锤的正确握持位置是？", a: "锤头附近", b: "锤柄末端", c: "锤柄中部", d: "任意位置", ans: "C" },
  { id: 5, q: "下列哪项工具主要用于化石的精细修复？", a: "地质锤", b: "软毛刷", c: "气动刻笔", d: "凿子", ans: "C" },
  { id: 6, q: "长期保存化石时，最关键的环境因素是？", a: "高温", b: "低温", c: "恒温恒湿", d: "强光照射", ans: "C" },
  { id: 7, q: "在中国，个人可以随意挖掘并永久收藏哪种化石？", a: "任何自己发现的化石", b: "在自家宅基地下发现的", c: "被认定为“重点保护”的化石", d: "法律允许的非重点保护化石", ans: "D" },
  { id: 8, q: "野外工作时，首要的安全原则是？", a: "找到稀有化石", b: "记录数据", c: "人身安全", d: "保护化石", ans: "C" },
  { id: 9, q: "哪种行为在野外采集时是正确的？", a: "单独行动", b: "在悬崖边冒险挖掘", c: "提前告知他人行程", d: "在雷雨天气工作", ans: "C" },
  { id: 10, q: "为易碎化石打包时，应该先做什么？", a: "直接放入背包", b: "用软纸包裹并固定", c: "用锤子修整形状", d: "用水清洗", ans: "B" },
  { id: 11, q: "三叶虫化石属于哪一类生物？", a: "脊椎动物", b: "节肢动物", c: "软体动物", d: "植物", ans: "B" },
  { id: 12, q: "用于加固脆弱化石的常用材料是？", a: "普通胶水", b: "石膏", c: "稀释的丙烯酸树脂", d: "水泥", ans: "C" },
  { id: 13, q: "用来判断岩石相对年龄的主要原理是？", a: "放射性定年法", b: "地层层序律", c: "化学分析", d: "古地磁", ans: "B" },
  { id: 14, q: "植物叶片通常形成哪种化石？", a: "实体化石", b: "印痕化石", c: "遗迹化石", d: "琥珀化石", ans: "B" },
  { id: 15, q: "发掘大型化石时，常用什么方法整体取出？", a: "直接撬出", b: "分解成小块", c: "制作石膏包", d: "现场复原", ans: "C" },
  { id: 16, q: "琥珀化石属于哪种保存类型？", a: "矿化", b: "碳化", c: "树脂包裹", d: "冰冻", ans: "C" },
  { id: 17, q: "“恐龙”一词在分类学上意指？", a: "恐怖的蜥蜴", b: "巨大的爬虫", c: "古代的巨兽", d: "史前的鸟类", ans: "A" },
  { id: 18, q: "显生宙的开始以什么为标志？", a: "恐龙出现", b: "大量硬壳生物出现", c: "哺乳动物出现", d: "人类出现", ans: "B" },
  { id: 19, q: "在野外看到裸露化石，第一步应该？", a: "立即挖掘", b: "拍照记录原位", c: "取走化石", d: "用锤子敲下", ans: "B" },
  { id: 20, q: "中国著名的“热河生物群”化石产自哪个省？", a: "云南", b: "辽宁", c: "贵州", d: "四川", ans: "B" },
  { id: 21, q: "用于研究微体化石的关键工具是？", a: "放大镜", b: "地质罗盘", c: "显微镜", d: "GPS", ans: "C" },
  { id: 22, q: "化石能为我们提供的最直接信息是？", a: "古代DNA序列", b: "古生物形态与结构", c: "古生物的准确颜色", d: "古生物的叫声", ans: "B" },
  { id: 23, q: "哪种现象是化石被后期矿物填充形成的？", a: "印痕", b: "铸型", c: "核", d: "模型", ans: "B" },
  { id: 24, q: "中生代不包括哪个纪？", a: "三叠纪", b: "侏罗纪", c: "白垩纪", d: "石炭纪", ans: "D" },
  { id: 25, q: "历史上最早被科学描述的中国恐龙是？", a: "马门溪龙", b: "禄丰龙", c: "青岛龙", d: "中华龙鸟", ans: "B" },
  { id: 26, q: "野外记录标签上不必写明？", a: "化石编号", b: "采集者心情", c: "地层名称", d: "岩石类型", ans: "B" },
  { id: 27, q: "恐龙灭绝事件发生在哪个地质时期末？", a: "三叠纪", b: "侏罗纪", c: "白垩纪", d: "古近纪", ans: "C" },
  { id: 28, q: "搬运化石时，标本箱内应放置？", a: "填充物缓冲", b: "直接堆放", c: "其他杂物", d: "尖锐工具", ans: "A" },
  { id: 29, q: "下列哪项是“遗迹化石”？", a: "恐龙骨骼", b: "三叶虫外壳", c: "恐龙蛋", d: "恐龙足迹", ans: "D" },
  { id: 30, q: "通过放射性同位素测定的是化石的？", a: "相对年龄", b: "绝对年龄", c: "地层顺序", d: "古环境", ans: "B" },
  { id: 31, q: "化石修复中，使用稀醋酸通常是为了？", a: "加固化石", b: "溶解围岩", c: "清洁表面", d: "增加光泽", ans: "B" },
  { id: 32, q: "在地质图上，通常用什么颜色代表最古老的岩层？", a: "暖色（如红）", b: "冷色（如蓝绿）", c: "深色（如黑）", d: "黄色", ans: "B" },
  { id: 33, q: "哪类古生物化石能很好地指示古代气候？", a: "大型恐龙", b: "珊瑚", c: "三叶虫", d: "哺乳动物", ans: "B" },
  { id: 34, q: "发现疑似重要化石后，业余爱好者应优先？", a: "秘密收藏", b: "联系科研机构", c: "高价出售", d: "自行深入研究", ans: "B" },
  { id: 35, q: "处理含铁矿物较多的化石时，容易发生什么问题？", a: "膨胀碎裂", b: "颜色褪去", c: "吸引磁铁", d: "释放毒气", ans: "A" },
  { id: 36, q: "化石收藏品展示时，应避免？", a: "使用标签", b: "稳定温湿度", c: "阳光直射", d: "置于展柜", ans: "C" },
  { id: 37, q: "哺乳动物在中生代处于什么状态？", a: "占统治地位", b: "与恐龙竞争", c: "体型巨大", d: "小型且不占优势", ans: "D" },
  { id: 38, q: "野外敲击岩石时，眼睛的防护主要为了防？", a: "风沙", b: "飞溅碎石", c: "强光", d: "昆虫", ans: "B" },
  { id: 39, q: "灰岩中的化石常通过什么酸来揭露？", a: "硝酸", b: "盐酸（稀）", c: "硫酸", d: "醋酸", ans: "B" },
  { id: 40, q: "地质年代“纪”的划分主要依据是？", a: "岩石硬度", b: "化石组合变化", c: "绝对年龄", d: "岩层颜色", ans: "B" },
  { id: 41, q: "哪类化石对研究早期生命演化至关重要？", a: "恐龙化石", b: "埃迪卡拉生物群化石", c: "鱼类化石", d: "鸟类化石", ans: "B" },
  { id: 42, q: "保存化石的抽屉或柜子，内部最好使用什么材质？", a: "普通木材", b: "未处理的纸板", c: "无酸材料", d: "塑料薄膜", ans: "C" },
  { id: 43, q: "翼龙属于哪一类动物？", a: "会飞的恐龙", b: "爬行动物", c: "鸟类祖先", d: "哺乳动物", ans: "B" },
  { id: 44, q: "“活化石”的例子是？", a: "恐龙", b: "三叶虫", c: "银杏", d: "猛犸象", ans: "C" },
  { id: 45, q: "在页岩中寻找化石时，常用的分离方法是？", a: "用锤子猛敲", b: "沿层理面劈开", c: "用酸溶解", d: "用水冲刷", ans: "B" },
  { id: 46, q: "哪项不是化石仿制品（模型）的常见用途？", a: "替代易损标本展示", b: "用于研究", c: "充当真品出售", d: "教学道具", ans: "C" },
  { id: 47, q: "古生物学研究最重要的原则之一是？", a: "收藏至上", b: "经济利益", c: "科学记录与共享", d: "个人名誉", ans: "C" },
  { id: 48, q: "在“澄江动物群”中发现的奇虾（Anomalocaris），其最显著的特征是？", a: "巨大的复眼和捕食附肢", b: "坚硬的外骨骼", c: "类似现代虾的体型", d: "滤食性生活方式", ans: "A" },
  { id: 49, q: "使用醋酸（乙酸）替代盐酸处理磷酸盐化石（如小壳化石）的主要优点是？", a: "溶解能力更强", b: "对碳酸盐围岩选择性溶解，保护磷酸盐成分", c: "操作更安全", d: "价格更便宜", ans: "B" },
  { id: 50, q: "在古植物学中，孢粉分析主要用于重建什么？", a: "古大气成分", b: "古气候与古植被", c: "古土壤酸碱性", d: "古地磁极性", ans: "B" },
  { id: 51, q: "“斯特诺法则”（Steno's laws）中，“原始水平律”指沉积物最初沉积时岩层是？", a: "垂直的", b: "水平的", c: "倾斜的", d: "弯曲的", ans: "B" },
  { id: 52, q: "下列哪种微量元素分析方法常用于测定恐龙牙齿釉质，以推断其食性和迁徙？", a: "碳14测年法", b: "锶同位素比值分析", c: "X射线荧光光谱", d: "古地磁测年", ans: "B" },
  { id: 53, q: "化石的“结核”成因通常涉及？", a: "岩浆包裹", b: "地下水化学物质围绕核心沉淀", c: "生物自身分泌", d: "风成堆积", ans: "B" },
  { id: 54, q: "菊石缝合线的复杂化在其演化史上的主要意义是？", a: "增加外壳强度", b: "提升游泳速度", c: "扩大气体交换面积，适应深水或低氧环境", d: "增强防御能力", ans: "C" },
  { id: 55, q: "利用 CT 扫描技术研究化石内部结构，相较于传统剖开法的最大优势是？", a: "成本更低", b: "速度更快", c: "无损获取三维信息", d: "分辨率更高", ans: "C" },
  { id: 56, q: "“伯吉斯页岩型保存”是一种特殊的化石保存方式，其最关键的环境条件是？", a: "高温", b: "快速掩埋和缺氧", c: "高压", d: "高盐度", ans: "B" },
  { id: 57, q: "牙形石（Conodont）的矿物成分主要是？", a: "方解石", b: "磷酸钙", c: "二氧化硅", d: "黄铁矿", ans: "B" },
  { id: 58, q: "在古生态学中，“指相化石”是指能够指示特定沉积环境的化石，下列哪个是典型深水相指相化石？", a: "珊瑚", b: "笔石", c: "恐龙脚印", d: "硅化木", ans: "B" },
  { id: 59, q: "用于提取微体化石的重液浮选法，其原理是利用什么差异？", a: "化石与围岩的磁性差异", b: "化石与围岩的密度差异", c: "化石与围岩的导电性差异", d: "化石与围岩的颜色差异", ans: "B" },
  { id: 60, q: "“拉马克鹿”的角每年脱落，其角化石的发现证明了什么演化现象？", a: "用进废退", b: "获得性遗传", c: "性状的渐进演化（从简单到复杂）", d: "突变", ans: "C" },
  { id: 61, q: "稳定同位素氧-18（δ¹⁸O）在海洋有孔虫化石壳体中的比值，主要反映古海洋的什么信息？", a: "盐度", b: "温度", c: "酸碱度", d: "生产力", ans: "B" },
  { id: 62, q: "著名的“恐龙高原”或“化石富集层”的形成，通常与什么古事件最相关？", a: "火山喷发", b: "河流改道或季节性干旱导致集群死亡", c: "地震", d: "海啸", ans: "B" },
  { id: 63, q: "化石的“假晶”现象是指？", a: "化石的晶体结构", b: "一种矿物被另一种矿物置换但保留原外形", c: "化石的荧光现象", d: "人工制作的仿品", ans: "B" },
  { id: 64, q: "叠层石（Stromatolite）主要是由什么生物活动形成的？", a: "珊瑚", b: "海绵", c: "蓝细菌等微生物", d: "藻类", ans: "C" },
  { id: 65, q: "在野外，如何区分生物扰动构造（如潜穴）与无机成因的构造？", a: "看颜色", b: "观察其形态是否具有生物学规律（如重复性、形态特异性）", c: "测硬度", d: "闻气味", ans: "B" },
  { id: 66, q: "“分子古生物学”通过分析化石中的什么来研究进化关系？", a: "完整的 DNA", b: "古蛋白质、脂类等生物标志化合物", c: "氨基酸序列", d: "RNA 片段", ans: "B" },
  { id: 67, q: "利用同步辐射技术研究化石，可以高分辨率揭示哪方面信息？", a: "主要化学成分", b: "微观结构、元素分布及内部构造", c: "绝对年龄", d: "磁性", ans: "B" },
  { id: 68, q: "“埃迪卡拉生物群”中的狄更逊水母（Dickinsonia），其分类地位目前最倾向于是？", a: "巨大的原生动物", b: "早期动物（或独立的绝灭门类）", c: "地衣", d: "真菌", ans: "B" },
  { id: 69, q: "用于精细修复的气动刻笔（气动雕刻机），其工作原理类似于？", a: "电钻", b: "微型手提钻", c: "超声波清洗机", d: "激光雕刻机", ans: "B" },
  { id: 70, q: "在含黄铁矿的化石保存中，常见的“黄铁矿病”是指什么有害过程？", a: "黄铁矿生长撑裂化石", b: "黄铁矿氧化成硫酸和硫酸盐，导致化石酥解", c: "黄铁矿吸引害虫", d: "黄铁矿褪色", ans: "B" },
  { id: 71, q: "磁性地层学是通过测量岩石的什么来对比地层和确定相对年代的？", a: "重力", b: "剩余磁性方向", c: "导电率", d: "放射性", ans: "B" },
  { id: 72, q: "小壳化石（Small Shelly Fossils）的大量出现标志着哪个地质时期的开始？", a: "埃迪卡拉纪", b: "寒武纪", c: "奥陶纪", d: "泥盆纪", ans: "B" },
  { id: 73, q: "研究恐龙骨组织显微结构（如生长线）可以推断什么？", a: "确切颜色", b: "叫声频率", c: "生长速率、代谢水平和死亡年龄", d: "奔跑速度", ans: "C" },
  { id: 74, q: "“痕迹化石”（遗迹化石）的分类主要依据什么？", a: "造迹生物的类别", b: "遗迹的形态、行为学和沉积环境", c: "化石大小", d: "岩石类型", ans: "B" },
  { id: 75, q: "碳-14 测年法通常不适用于恐龙化石，因为其半衰期太短，有效测年范围一般不超过？", a: "1 万年", b: "5 万年", c: "100 万年", d: "1000 万年", ans: "B" },
  { id: 76, q: "古生物学家通过分析粪化石（Coprolite）可以了解古代生物的什么信息？", a: "确切体重", b: "体表颜色", c: "食性、肠道寄生虫和生态系统关系", d: "交配行为", ans: "C" },
  { id: 77, q: "著名的始祖鸟（Archaeopteryx）化石显示它拥有什么混合特征？", a: "爬行动物的羽毛和鸟类的牙齿", b: "爬行动物的牙齿、尾巴和鸟类的羽毛、翅膀", c: "哺乳动物的毛发和鸟类的喙", d: "鱼类的鳞片和鸟类的骨骼", ans: "B" },
  { id: 78, q: "“趋同演化”在化石记录中表现为？", a: "亲缘关系近的生物形态差异大", b: "亲缘关系远的生物因适应相似环境而形态相似", c: "生物体型随时间增大", d: "生物从简单到复杂", ans: "B" },
  { id: 79, q: "在化石准备中，使用加固剂（consolidant）的首要原则是？", a: "浓度越高越好", b: "可逆性，即将来必要时可用溶剂安全去除", c: "快速固化", d: "完全透明", ans: "B" },
  { id: 80, q: "放射性同位素钾-氩法（K-Ar）特别适用于对什么类型的岩石定年？", a: "沉积岩", b: "火山岩（如凝灰岩）", c: "变质岩", d: "化石本身", ans: "B" },
  { id: 81, q: "古生物学家如何从恐龙足迹推断造迹者的运动速度？", a: "测量足迹大小", b: "测量步幅长度并结合髋高估算公式", c: "测量足迹深度", d: "观察足迹形态", ans: "B" },
  { id: 82, q: "“异时发育”是解释某些演化现象的理论，例如鸟类头骨幼态持续（Neoteny）是指？", a: "个体发育加速", b: "成体保留幼体特征", c: "发育阶段增加", d: "发育停滞", ans: "B" },
  { id: 83, q: "处理页岩中的化石时，除了机械劈开，有时会用什么化学方法辅助松解页岩？", a: "盐酸", b: "氢氟酸（需极端谨慎）", c: "硝酸", d: "草酸", ans: "B" },
  { id: 84, q: "笔石（Graptolite）动物通常被归入哪个门类？", a: "腔肠动物门", b: "软体动物门", c: "半索动物门（或已独立的笔石纲）", d: "节肢动物门", ans: "C" },
  { id: 85, q: "“集群绝灭”事件后，生态系统的恢复通常表现出什么规律？", a: "立即由新物种填满", b: "先由机会性物种（灾变先驱）占据，再逐步复杂化", c: "永远无法恢复到原来水平", d: "由植物率先恢复", ans: "B" },
  { id: 86, q: "通过分析恐龙蛋窝的排列方式，可以推断亲代恐龙的什么行为？", a: "奔跑速度", b: "孵卵行为和育幼策略", c: "食物种类", d: "迁徙路线", ans: "B" },
  { id: 87, q: "植物化石的角质层分析可以揭示什么古环境信息？", a: "土壤类型", b: "大气二氧化碳浓度", c: "降雨量", d: "光照强度", ans: "B" },
  { id: 88, q: "在古生物分类中，支序系统学（Cladistics）主要依据什么特征进行分类？", a: "形态相似程度", b: "共有衍征（最近共同祖先获得的新特征）", c: "生存年代", d: "地理分布", ans: "B" },
  { id: 89, q: "“热河生物群”以保存丰富的什么而闻名于世？", a: "恐龙骨骼", b: "带羽毛的恐龙和早期鸟类等", c: "三叶虫", d: "鱼类", ans: "B" },
  { id: 90, q: "利用激光剥蚀电感耦合等离子体质谱（LA-ICP-MS）分析化石，主要优势在于？", a: "快速测定年龄", b: "微区原位高精度元素和同位素分析", c: "观测微观形貌", d: "测定有机物成分", ans: "B" },
  { id: 91, q: "哪类化石是重建古洋流方向和强度的良好指标？", a: "底栖双壳类", b: "浮游有孔虫", c: "珊瑚", d: "海百合", ans: "B" },
  { id: 92, q: "在博物馆中，为大型化石骨架制作支撑钢架时，设计核心原则是？", a: "完全隐藏", b: "安全支撑且力学合理，同时尽可能美观", c: "使用最少的材料", d: "可快速拆卸", ans: "B" },
  { id: 93, q: "“托莫特”（Tommotian）是寒武纪早期的一个重要阶段，以其丰富的什么化石命名？", a: "三叶虫", b: "小壳化石", c: "笔石", d: "腕足动物", ans: "B" },
  { id: 94, q: "研究古病理学（Paleopathology）通过化石可以识别史前生物的什么？", a: "食物组成", b: "疾病、创伤和发育异常", c: "社会结构", d: "寿命极限", ans: "B" },
  { id: 95, q: "硅化木的形成过程中，木质纤维主要被什么矿物交代？", a: "方解石", b: "二氧化硅（石英、蛋白石等）", c: "黄铁矿", d: "磷酸钙", ans: "B" },
  { id: 96, q: "“间断平衡”理论认为物种演化模式主要是？", a: "匀速渐进变化", b: "长期稳定与短期快速变化交替", c: "循环往复", d: "完全随机", ans: "B" },
  { id: 97, q: "古生物研究中，“拉哥斯塔坦”（Lagerstätten）特指什么？", a: "普通化石点", b: "保存异常完好的化石宝库（特异埋藏）", c: "化石交易市场", d: "化石修复实验室", ans: "B" },
];

// DOM
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const startBtn = document.getElementById("start-btn");
const nextBtn = document.getElementById("next-btn");
const retryBtn = document.getElementById("retry-btn");
const shareBtn = document.getElementById("share-btn");

const progressText = document.getElementById("progress-text");
const scoreText = document.getElementById("score-text");
const progressBarInner = document.getElementById("progress-bar-inner");

const questionNumberEl = document.getElementById("question-number");
const questionTextEl = document.getElementById("question-text");
const optionsListEl = document.getElementById("options-list");

const resultCorrectCountEl = document.getElementById("result-correct-count");
const resultPercentEl = document.getElementById("result-percent");
const resultRankTextEl = document.getElementById("result-rank-text");
const resultCommentEl = document.getElementById("result-comment");
const shareTipEl = document.getElementById("share-tip");

const TOTAL_QUESTIONS = 10;

let quizQuestions = [];
let currentIndex = 0;
let correctCount = 0;
let answeredThisQuestion = false;

function shuffle(array) {
  const arr = array.slice();
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function pickRandomQuestions() {
  const shuffled = shuffle(QUESTIONS);
  return shuffled.slice(0, TOTAL_QUESTIONS);
}

function startQuiz() {
  quizQuestions = pickRandomQuestions();
  currentIndex = 0;
  correctCount = 0;
  answeredThisQuestion = false;
  shareTipEl.classList.add("hidden");

  startScreen.classList.add("hidden");
  resultScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");

  renderQuestion();
  updateProgress();
}

function renderQuestion() {
  const q = quizQuestions[currentIndex];
  if (!q) return;

  answeredThisQuestion = false;

  questionNumberEl.textContent = `第 ${currentIndex + 1} 题`;
  questionTextEl.textContent = q.q;

  const options = [
    { key: "A", text: q.a },
    { key: "B", text: q.b },
    { key: "C", text: q.c },
    { key: "D", text: q.d },
  ];

  optionsListEl.innerHTML = "";

  options.forEach((opt) => {
    const li = document.createElement("li");
    li.className = "option-item";
    li.dataset.key = opt.key;

    const label = document.createElement("span");
    label.className = "option-label";
    label.textContent = opt.key;

    const text = document.createElement("span");
    text.className = "option-text";
    text.textContent = opt.text;

    li.appendChild(label);
    li.appendChild(text);

    li.addEventListener("click", () => handleOptionClick(opt.key));

    optionsListEl.appendChild(li);
  });
}

function handleOptionClick(key) {
  if (answeredThisQuestion) {
    return;
  }

  const q = quizQuestions[currentIndex];
  if (!q) return;

  const optionItems = Array.from(optionsListEl.children);

  optionItems.forEach((li) => {
    li.classList.remove("selected", "correct", "wrong");
  });

  answeredThisQuestion = true;
  if (key === q.ans) {
    // 选择正确：高亮当前选项为正确
    const chosen = optionItems.find((li) => li.dataset.key === key);
    if (chosen) {
      chosen.classList.add("selected", "correct");
    }
    correctCount += 1;
  } else {
    // 选择错误：当前选项标红，正确答案标绿
    const chosen = optionItems.find((li) => li.dataset.key === key);
    const right = optionItems.find((li) => li.dataset.key === q.ans);
    if (chosen) {
      chosen.classList.add("selected", "wrong");
    }
    if (right) {
      right.classList.add("correct");
    }
  }

  // 稍作停顿，让玩家看到自己的选择，再自动跳转
  setTimeout(() => {
    gotoNext();
  }, 600);
}

function updateProgress() {
  progressText.textContent = `第 ${currentIndex + 1} / ${TOTAL_QUESTIONS} 题`;
  scoreText.textContent = `当前正确：${correctCount} 题`;
  const percent = ((currentIndex) / TOTAL_QUESTIONS) * 100;
  progressBarInner.style.width = `${Math.max(5, percent)}%`;
}

function gotoNext() {
  if (!answeredThisQuestion) return;

  if (currentIndex < TOTAL_QUESTIONS - 1) {
    currentIndex += 1;
    renderQuestion();
    updateProgress();
  } else {
    showResult();
  }
}

function getRank(correct) {
  const rate = correct / TOTAL_QUESTIONS;
  if (rate >= 0.9) {
    return { name: "夯", badge: "SSS", className: "sss", comment: "化石界的百科全书，尊称一声“老师”不过分。" };
  } else if (rate >= 0.8) {
    return { name: "顶级", badge: "S", className: "s", comment: "已经是化石圈的大神水平，再多刷几次就是夯级选手。" };
  } else if (rate >= 0.6) {
    return { name: "人上人", badge: "A", className: "a", comment: "基础扎实，再补点细节知识，很快就能进阶顶级。" };
  } else if (rate >= 0.4) {
    return { name: "NPC", badge: "B", className: "b", comment: "说明你是合格路人，建议多逛逛博物馆提升一下。" };
  } else {
    return { name: "拉完了", badge: "C", className: "c", comment: "没关系，化石知识从零开始也很正常，再测几次就不拉了。" };
  }
}

function showResult() {
  quizScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");

  const percent = Math.round((correctCount / TOTAL_QUESTIONS) * 100);
  const rank = getRank(correctCount);

  resultCorrectCountEl.textContent = String(correctCount);
  resultPercentEl.textContent = String(percent);
  // 展示中文等级 + 括号内英文评分（SSS/S/A/B/C）
  resultRankTextEl.textContent = `${rank.name}（${rank.badge}）`;
  // 根据等级名称设置对应的纯色背景
  const rankColors = {
    夯: "#e63825",
    顶级: "#f7ca47",
    人上人: "#ffff00",
    NPC: "#f9f2ce",
    拉完了: "#fffffb",
  };
  const bgColor = rankColors[rank.name] || "#ffffff";
  resultRankTextEl.style.backgroundColor = bgColor;

  resultCommentEl.textContent = rank.comment;
}

function retryQuiz() {
  startQuiz();
}

async function shareResult() {
  const percent = Math.round((correctCount / TOTAL_QUESTIONS) * 100);
  const rank = getRank(correctCount);
  const text = `【化石知识测试】我答对了 ${correctCount} / ${TOTAL_QUESTIONS} 题，正确率 ${percent}%\n评级：${rank.name}（${rank.badge}）\n一起来测测你是不是“化石夯”吧！`;

  shareTipEl.classList.add("hidden");

  if (navigator.share) {
    try {
      await navigator.share({
        title: "化石知识测试",
        text,
      });
    } catch (e) {
      // 用户取消分享等情况不额外提示
    }
  } else if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      shareTipEl.classList.remove("hidden");
    } catch (e) {
      alert("复制失败，可以手动截图或复制结果分享。");
    }
  } else {
    // 非安全上下文（直接 file:// 打开），退化为 prompt
    window.prompt("复制下面的文字分享给好友：", text);
  }
}

startBtn.addEventListener("click", startQuiz);
nextBtn.addEventListener("click", gotoNext);
retryBtn.addEventListener("click", retryQuiz);
shareBtn.addEventListener("click", shareResult);


