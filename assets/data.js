var CS = {
  meta: {
    title: "潮汕小吃单品热度调研",
    period: "2025-01-01 — 2026-08-16",
    collected: "2026-08-16",
    region: ["潮汕", "汕头", "潮州", "潮阳", "潮南", "汕尾", "揭阳", "峡山"],
    platforms: ["douyin", "xiaohongshu", "weibo", "dianping"],
    weights: { dianping: 0.30, douyin: 0.25, xiaohongshu: 0.25, weibo: 0.20 },
    note: "热度分为 0–100 的相对指数，不是平台官方播放/笔记/评论原值。只计入 2025-01-01 至采集日的公开信号。",
  },

  platforms: {
    douyin: { name: "抖音", short: "抖", href: "platforms/douyin.html" },
    xiaohongshu: { name: "小红书", short: "红", href: "platforms/xiaohongshu.html" },
    weibo: { name: "微博", short: "微", href: "platforms/weibo.html" },
    dianping: { name: "大众点评", short: "评", href: "platforms/dianping.html" },
  },

  dishes: [
    {
      id: "beef-hotpot",
      name: "牛肉火锅",
      aka: "潮汕鲜牛肉火锅",
      scores: { douyin: 98, xiaohongshu: 96, weibo: 88, dianping: 100 },
      cities: ["汕头", "潮州", "揭阳", "汕尾"],
      scene: "正餐 / 聚餐",
      price: "80–120",
      one: "四平台共识第一。行业规模与必吃榜店铺密度同时最高。",
      signals: {
        douyin: "品牌节庆直播、部位教学、全国开店内容密度最高。",
        xiaohongshu: "几乎每条潮汕行程必写。吊龙/五花趾/胸口朥成为固定话术。",
        weibo: "常作为城市符号出现，讨论稳，争议少。",
        dianping: "汕头必吃榜牛肉火锅店占比最高；潮州高德状元榜前排几乎被官塘系占据。",
      },
      sources: [
        { date: "2026-03", plat: "行业", title: "NCBD：2025年潮汕牛肉火锅市场规模预计超500亿", url: "https://static.nfnews.com/content/202603/28/c12285480.html", use: "热度" },
        { date: "2026-03", plat: "行业", title: "潮汕地区牛肉火锅店超4000家，广东占全国门店45.1%", url: "https://static.nfnews.com/content/202603/28/c12285480.html", use: "热度" },
        { date: "2026", plat: "点评", title: "福合埕 / 八合里 / 杏花吴记等连续或新上必吃榜", url: "https://m.dianping.com/an/ranklist/musteat2023/page/index?cityid=207", use: "热度" },
        { date: "2025", plat: "高德", title: "潮州状元榜：阿彬、官塘弟少坚、官塘兄弟等", url: "https://www.amap.com/ranking/chaozhou/food/445102", use: "热度" },
        { date: "2026-06", plat: "新闻", title: "《给阿嬷的情书》带出牛肉火锅城市符号", url: "https://m.21jingji.com/article/20260628/herald/41c9b33fde6e033745e001267e03e472.html", use: "热度" },
      ],
      history: [
        { title: "八合里连续多年必吃榜、门店破200", note: "品牌沿革早于2025，仅作背景，不计入本期热度分。" },
      ],
    },
    {
      id: "raw-pickle",
      name: "生腌",
      aka: "生腌海鲜 / 潮汕毒药",
      scores: { douyin: 92, xiaohongshu: 94, weibo: 80, dianping: 76 },
      cities: ["汕头", "潮州", "南澳"],
      scene: "夜宵 / 配粥",
      price: "60–100",
      one: "短视频与笔记的视觉爆点。店铺密度低于火锅，传播度接近火锅。",
      signals: {
        douyin: "标签常与「潮汕毒药」「生腌生蚝」绑定，画面刺激。",
        xiaohongshu: "攻略里与牛肉火锅并列「必吃三件套」。卫生与肠胃风险是高频备注。",
        weibo: "明星探店（瑞娇嫲嫲等）带动讨论。",
        dianping: "多挂在打冷/砂锅粥店，独立店少于火锅；官塘鱼生虾生店上榜。",
      },
      sources: [
        { date: "2026-01", plat: "攻略", title: "2026汕头攻略将生腌列为与火锅并列的核心体验", url: "https://daochicar.com/shantou-travel-guide-2026/", use: "热度" },
        { date: "2026", plat: "点评", title: "郑三喜官塘鱼生虾生、豪弟官塘连续上榜", url: "https://m.dianping.com/an/ranklist/musteat2023/page/index?cityid=207", use: "热度" },
        { date: "2026-06", plat: "新闻", title: "央视新闻：生腌是潮汕代表性风味", url: "https://m.21jingji.com/article/20260628/herald/41c9b33fde6e033745e001267e03e472.html", use: "热度" },
      ],
      history: [],
    },
    {
      id: "goose",
      name: "卤鹅 / 卤味",
      aka: "狮头鹅 / 卤水拼盘",
      scores: { douyin: 82, xiaohongshu: 86, weibo: 78, dianping: 86 },
      cities: ["汕头", "潮州", "饶平"],
      scene: "正餐 / 打冷",
      price: "68–130",
      one: "本地宴席硬菜。2025–2026 卤水火锅把卤味从拼盘拉进锅里。",
      signals: {
        douyin: "切鹅、粉肝、卤水锅底视频稳定出片。",
        xiaohongshu: "春梅里、刘卜卤鹅、也卤等探店笔记密。",
        weibo: "电影与明星打卡（任贤齐刘卜卤鹅）拉高讨论。",
        dianping: "盛记鹅肉、合滋味/围炉夜话卤水火锅、吴记富苑打冷同时上榜。",
      },
      sources: [
        { date: "2025-12", plat: "南方+", title: "2025潮汕菜优选潮店含春梅里、苏南勤记、围炉夜话", url: "https://www.nfnews.com/content/1y0l18AGyB.html", use: "热度" },
        { date: "2026", plat: "点评", title: "盛记鹅肉、合滋味卤水火锅、围炉夜话上榜", url: "https://m.dianping.com/an/ranklist/musteat2023/page/index?cityid=207", use: "热度" },
        { date: "2026", plat: "媒体", title: "刘卜卤鹅等进入2026明星打卡清单", url: "https://www.stheadline.com/travel/3584881/", use: "热度" },
      ],
      history: [
        { title: "「无鹅不成宴」", note: "民俗说法，历史背景，不计入热度。" },
      ],
    },
    {
      id: "beef-ball",
      name: "牛肉丸",
      aka: "手打牛肉丸",
      scores: { douyin: 85, xiaohongshu: 82, weibo: 75, dianping: 74 },
      cities: ["汕头", "潮州", "揭阳"],
      scene: "小吃 / 火锅配菜 / 手信",
      price: "20–40",
      one: "可独立成碗，也常挂在火锅里。全国认知度高，本地必吃榜独立店少于火锅。",
      signals: {
        douyin: "「会跳的丸」演示、手打过程是固定题材。",
        xiaohongshu: "手信清单常写真空牛肉丸。",
        weibo: "作为潮汕名片被转述，单独话题弱于火锅。",
        dianping: "创弟牛肉丸连续上榜；更多出现在火锅店必点。",
      },
      sources: [
        { date: "2026", plat: "点评", title: "创弟牛肉丸连续2年上榜，推荐「牛肉丸」", url: "https://m.dianping.com/an/ranklist/musteat2023/page/index?cityid=207", use: "热度" },
        { date: "2026-05", plat: "盘点", title: "2026年5月潮汕十大美食将牛肉丸列第3", url: "https://www.shijiezz.com/paihangbang/shipinyinliao/194454.html", use: "热度" },
      ],
      history: [
        { title: "手打捶打工艺", note: "工艺背景。丸浆配方不采集。" },
      ],
    },
    {
      id: "claypot-congee",
      name: "砂锅粥",
      aka: "夜粥 / 海鲜砂锅粥",
      scores: { douyin: 72, xiaohongshu: 80, weibo: 65, dianping: 90 },
      cities: ["汕头", "潮州", "揭阳", "普宁"],
      scene: "夜宵",
      price: "48–90",
      one: "点评侧最强的「本地人推荐」之一。传播弱于火锅，店铺验证很强。",
      signals: {
        douyin: "现杀海鲜下锅画面常见，全国传播弱于火锅。",
        xiaohongshu: "夜宵行程标配。双生不夜粥、阿荣砂锅粥反复出现。",
        weibo: "讨论平稳。",
        dianping: "2026榜：吴记富苑127人荐砂锅白粥；豪弟官塘114人荐干贝虾砂锅粥。",
      },
      sources: [
        { date: "2026", plat: "点评", title: "吴记富苑新上榜，127人推荐砂锅白粥", url: "https://m.dianping.com/an/ranklist/musteat2023/page/index?cityid=207", use: "热度" },
        { date: "2026", plat: "点评", title: "豪弟官塘连续2年，114人推荐干贝虾砂锅粥", url: "https://m.dianping.com/an/ranklist/musteat2023/page/index?cityid=207", use: "热度" },
        { date: "2025", plat: "高德", title: "潮州阿荣砂锅粥入状元榜，标签含蚝烙配粥", url: "https://www.amap.com/ranking/chaozhou/food/445102", use: "热度" },
        { date: "2025-12", plat: "南方+", title: "双生不夜粥、万君隆即煮砂锅粥入优选潮店", url: "https://www.nfnews.com/content/1y0l18AGyB.html", use: "热度" },
      ],
      history: [],
    },
    {
      id: "rice-noodle-roll",
      name: "肠粉",
      aka: "潮汕肠粉",
      scores: { douyin: 70, xiaohongshu: 78, weibo: 62, dianping: 94 },
      cities: ["汕头", "揭阳", "潮州", "汕尾"],
      scene: "早餐",
      price: "10–25",
      one: "点评老店王。小吴肠粉连续9年必吃榜。短视频热度明显低于火锅。",
      signals: {
        douyin: "早餐vlog常见，单条爆款少于生腌/火锅。",
        xiaohongshu: "三市做法差异（汕头薄、揭阳配卤汁汤、潮州花生酱）被反复写。",
        weibo: "话题弱。",
        dianping: "小吴肠粉连续9年，102人荐猪肉海鲜蛋肠粉；茶沅肠粉2025上榜。",
      },
      sources: [
        { date: "2026", plat: "点评", title: "小吴肠粉连续9年上榜，人均¥15", url: "https://m.dianping.com/an/ranklist/musteat2023/page/index?cityid=207", use: "热度" },
        { date: "2025", plat: "点评", title: "茶沅肠粉（纯米浆隐藏店）上榜", url: "https://m.dianping.com/an/ranklist/musteat2023/page/index?cityid=207", use: "热度" },
        { date: "2025-12", plat: "南方+", title: "小吴肠粉入选2025潮汕菜优选潮店", url: "https://www.nfnews.com/content/1y0l18AGyB.html", use: "热度" },
      ],
      history: [],
    },
    {
      id: "oyster-omelette",
      name: "蚝烙",
      aka: "蚝仔烙",
      scores: { douyin: 80, xiaohongshu: 84, weibo: 72, dianping: 72 },
      cities: ["汕头", "潮阳", "普宁", "潮州"],
      scene: "小吃 / 配粥",
      price: "15–35",
      one: "视觉友好的街头单品。笔记热，必吃榜独立店少于肠粉。",
      signals: {
        douyin: "煎制「三翻九转」、爆汁特写适合短视频。",
        xiaohongshu: "必吃清单稳定前五。邱淑英、老彬等店名反复出现。",
        weibo: "作为潮汕符号被转述。",
        dianping: "2026新上榜松英汫洲蚝仔粥，27人荐招牌蚝仔烙。",
      },
      sources: [
        { date: "2026", plat: "点评", title: "松英汫洲蚝仔粥（小公园店）2026新上榜", url: "https://m.dianping.com/an/ranklist/musteat2023/page/index?cityid=207", use: "热度" },
        { date: "2026-05", plat: "盘点", title: "2026盘点将蚝烙列第4", url: "https://www.shijiezz.com/paihangbang/shipinyinliao/194454.html", use: "热度" },
        { date: "2026-01", plat: "攻略", title: "汕头TOP5将蚝烙列第2", url: "http://kimshare.tw/2026_01_19/articles/1618", use: "热度" },
      ],
      history: [
        { title: "《舌尖上的中国》拍摄蚝烙", note: "节目早于2025，仅作历史背景。" },
      ],
    },
    {
      id: "sweet-soup",
      name: "潮汕甜汤",
      aka: "糖水 / 姜薯 / 绿豆爽 / 海石花",
      scores: { douyin: 78, xiaohongshu: 88, weibo: 70, dianping: 70 },
      cities: ["汕头", "普宁", "潮州"],
      scene: "下午茶 / 夜宵收尾",
      price: "12–30",
      one: "2025–2026 最大的「品类网红化」。小料自选被写成糖水界麻辣烫。",
      signals: {
        douyin: "连锁扩张、小料台摆拍。",
        xiaohongshu: "「先查攻略再点料」笔记集中。鸭母捻、阿达子、海石花成为名词教学。",
        weibo: "电影里的姜薯甜汤被点名；街边海石花/薯粉丸也有视频号。",
        dianping: "纪德来、张钦德豆花甜汤入优选潮店，但必吃榜店铺数少于火锅。",
      },
      sources: [
        { date: "2026", plat: "媒体", title: "潮汕甜汤小料自选模式出圈，汕心一年开80+店（含2024开业背景）", url: "https://erhainews.com/n26686.html", use: "热度" },
        { date: "2025-12", plat: "南方+", title: "纪德来甜汤、张钦德广场老牌豆花甜汤入优选", url: "https://www.nfnews.com/content/1y0l18AGyB.html", use: "热度" },
        { date: "2026", plat: "微博", title: "潮汕街边海石花、薯粉丸糖水视频", url: "https://weibo.com/2/detail/5330330597988744", use: "热度" },
      ],
      history: [
        { title: "汕心品牌2024开业", note: "开业时间在窗口前，扩张与出圈讨论落在2025–2026，扩张部分计入热度。" },
      ],
    },
    {
      id: "beef-kuetiao",
      name: "牛肉粿条",
      aka: "湿炒牛肉粿 / 牛肉粿条汤",
      scores: { douyin: 74, xiaohongshu: 80, weibo: 60, dianping: 84 },
      cities: ["汕头", "揭阳", "潮州"],
      scene: "早餐 / 午餐",
      price: "10–25",
      one: "从「粿条」里拆出的高热子类。点评2026对湿炒牛肉粿条给了明确推荐数。",
      signals: {
        douyin: "镬气炒制、沙茶拌粿适合出片。",
        xiaohongshu: "揭阳游子「牛肉粿条汤」乡愁笔记多。",
        weibo: "话题弱于火锅。",
        dianping: "雄记牛肉81人荐湿炒牛肉果条；胡记顺和标签含干炒粿条。",
      },
      sources: [
        { date: "2026", plat: "点评", title: "雄记牛肉（梅园店）2026新上榜，81人荐湿炒牛肉果条", url: "https://m.dianping.com/an/ranklist/musteat2023/page/index?cityid=207", use: "热度" },
        { date: "2026", plat: "点评", title: "胡记顺和2026新上榜，标签干炒粿条镬气十足", url: "https://m.dianping.com/an/ranklist/musteat2023/page/index?cityid=207", use: "热度" },
        { date: "2025", plat: "高德", title: "潮州阿辉老点粿条：双酱拌粿条+牛肉", url: "https://www.amap.com/ranking/chaozhou/food/445102", use: "热度" },
      ],
      history: [],
    },
    {
      id: "clams",
      name: "薄壳",
      aka: "金不换炒薄壳 / 薄壳宴",
      scores: { douyin: 76, xiaohongshu: 70, weibo: 84, dianping: 62 },
      cities: ["汕头", "南澳", "潮阳"],
      scene: "时令小炒 / 宴席",
      price: "48–80",
      one: "微博季节性尖峰。2026年8月「薄壳宴」视频集中。点评常年店铺少。",
      signals: {
        douyin: "时令炒制、金不换爆香。",
        xiaohongshu: "夏季笔记抬头，低于火锅/生腌。",
        weibo: "2026-08 陈哈哈等「汕头薄壳宴」视频号传播。",
        dianping: "多作为打冷店时令小炒，很少独立成店上榜。",
      },
      sources: [
        { date: "2026-08", plat: "微博", title: "潮汕美食！汕头的薄壳宴有多绝（陈哈哈）", url: "https://weibo.com/3578912684/RcnWH9HkX", use: "热度" },
        { date: "2026-08", plat: "微博", title: "汕头潮汕薄壳宴 美食分享", url: "https://weibo.com/2/detail/5329519872311543", use: "热度" },
        { date: "2026", plat: "媒体", title: "双生不夜粥必吃含金不换炒薄壳", url: "https://www.stheadline.com/travel/3584881/", use: "热度" },
      ],
      history: [],
    },
    {
      id: "kuetiao",
      name: "粿条 / 河粉",
      aka: "清汤粿条 / 炒粿条 / 拌粿条",
      scores: { douyin: 68, xiaohongshu: 74, weibo: 58, dianping: 78 },
      cities: ["汕头", "潮州", "揭阳", "潮阳"],
      scene: "三餐主食",
      price: "8–20",
      one: "日常主食，讨论度被牛肉粿条和火锅收尾粿条分流。",
      signals: {
        douyin: "作为配角出镜多，独立话题少。",
        xiaohongshu: "「潮汕人的米饭」表述常见。",
        weibo: "弱。",
        dianping: "有粿条专门店上榜，但推荐语常落到牛肉/湿炒。",
      },
      sources: [
        { date: "2026", plat: "点评", title: "点评必吃菜清单含粿条", url: "https://www.youqulife.com/read-457281.html", use: "热度" },
        { date: "2025", plat: "高德", title: "阿辉老点粿条入潮州状元榜", url: "https://www.amap.com/ranking/chaozhou/food/445102", use: "热度" },
      ],
      history: [],
    },
    {
      id: "kuozhi",
      name: "粿汁",
      aka: "卤味粿汁",
      scores: { douyin: 58, xiaohongshu: 72, weibo: 48, dianping: 64 },
      cities: ["汕头", "潮州", "揭阳"],
      scene: "早餐",
      price: "10–20",
      one: "本地早餐圣经，外地传播弱。小红书攻略里存在感高于短视频。",
      signals: {
        douyin: "出片少。",
        xiaohongshu: "牌坊街/龙眼南路早餐清单常写。",
        weibo: "弱。",
        dianping: "出现在必吃菜列表，独立上榜店少于肠粉。",
      },
      sources: [
        { date: "2026", plat: "攻略", title: "点评必吃菜含粿汁；街头攻略将粿汁列为早餐", url: "https://www.youqulife.com/read-457281.html", use: "热度" },
        { date: "2026", plat: "攻略", title: "潮州牌坊街粿汁被写成本地人早餐", url: "https://c.m.163.com/news/a/KHO58T8C0556DDKL.html", use: "热度" },
      ],
      history: [],
    },
    {
      id: "yufan",
      name: "鱼饭",
      aka: "打冷鱼饭 / 冻鱼",
      scores: { douyin: 55, xiaohongshu: 68, weibo: 52, dianping: 66 },
      cities: ["汕头", "潮州"],
      scene: "打冷 / 配白粥",
      price: "20–40",
      one: "文化解释成本高（有鱼无饭）。随打冷店上榜，独立传播一般。",
      signals: {
        douyin: "需要解说，不如生腌直观。",
        xiaohongshu: "打冷科普笔记会写到。",
        weibo: "偶发文化向讨论。",
        dianping: "吴记富苑等打冷店2026新上榜，鱼饭是配菜而非主推数字最高项。",
      },
      sources: [
        { date: "2026", plat: "点评", title: "吴记富苑2026新上榜，打冷体系含鱼饭", url: "https://m.dianping.com/an/ranklist/musteat2023/page/index?cityid=207", use: "热度" },
        { date: "2025", plat: "媒体", title: "2025汕头老字号攻略将鱼饭列为吴记富苑必吃", url: "https://www.stheadline.com/zh-hans/travel/3367555/", use: "热度" },
      ],
      history: [
        { title: "渔民海上以鱼当饭", note: "得名背景。陈晓卿等评价属历史引用。" },
      ],
    },
    {
      id: "yamunian",
      name: "鸭母捻",
      aka: "潮汕汤圆",
      scores: { douyin: 50, xiaohongshu: 66, weibo: 42, dianping: 48 },
      cities: ["潮州", "汕头"],
      scene: "甜汤配料 / 可单碗",
      price: "12–18",
      one: "常被甜汤品类吞没。小红书「名词教学」里出现，独立店热度低。",
      signals: {
        douyin: "少。",
        xiaohongshu: "甜汤攻略必解释「没有鸭」。",
        weibo: "弱。",
        dianping: "多挂在甜汤店，几乎无独立必吃店。",
      },
      sources: [
        { date: "2026-08", plat: "盘点", title: "2026潮州小吃攻略将鸭母捻列为甜汤代表", url: "https://www.cnzjfc.com/zsiwd/202608/882284.html", use: "热度" },
        { date: "2026", plat: "媒体", title: "甜汤小料台把鸭母捻变成可点可拍名词", url: "https://erhainews.com/n26686.html", use: "热度" },
      ],
      history: [],
    },
    {
      id: "xianshuiguo",
      name: "咸水粿",
      aka: "水粿 / 猪朥粿",
      scores: { douyin: 48, xiaohongshu: 62, weibo: 40, dianping: 50 },
      cities: ["潮州", "澄海", "汕头"],
      scene: "街头小吃",
      price: "5–10",
      one: "本地日常、外地内容少。2026旅行文偶发点名。",
      signals: {
        douyin: "少。",
        xiaohongshu: "怀旧/市场扫街笔记。",
        weibo: "弱。",
        dianping: "少见独立上榜。",
      },
      sources: [
        { date: "2026-01", plat: "攻略", title: "汕头TOP5将咸水粿列第5，金新市场", url: "http://kimshare.tw/2026_01_19/articles/1618", use: "热度" },
        { date: "2026-08", plat: "盘点", title: "潮州小吃问答解释咸水粿做法", url: "https://www.cnzjfc.com/zsiwd/202608/882284.html", use: "热度" },
      ],
      history: [],
    },
    {
      id: "zhujiaoquan",
      name: "猪脚圈",
      aka: "油炸粿类小吃（圈内无猪）",
      scores: { douyin: 42, xiaohongshu: 48, weibo: 38, dianping: 38 },
      cities: ["汕头", "潮州", "揭阳"],
      scene: "街头油炸 / 配茶",
      price: "5–12",
      one: "本期热度垫底。易与隆江猪脚饭混淆，后者热度高但不在本名单。",
      signals: {
        douyin: "几乎无全国向内容。",
        xiaohongshu: "冷知识/起名帖偶尔带过。",
        weibo: "弱。",
        dianping: "无独立必吃店信号。",
      },
      sources: [
        { date: "2026", plat: "盘点", title: "潮汕十大小吃盘点含猪脚圈（油炸粿）", url: "https://www.changshiyi.com/lycxcs/2o7qkl.html", use: "热度" },
      ],
      history: [
        { title: "与猪脚饭摊的市集关系", note: "得名背景。隆江猪脚饭是另一单品，见自主采集页。" },
      ],
    },
  ],

  dianping2026: [
    { shop: "小吴肠粉", city: "汕头", dish: "肠粉", extra: "连续9年 · 102人荐猪肉海鲜蛋肠粉 · ¥15" },
    { shop: "吴记富苑（朝阳店）", city: "汕头", dish: "砂锅粥 / 打冷 / 鱼饭 / 卤味", extra: "2026新上榜 · 127人荐砂锅白粥 · ¥158" },
    { shop: "豪弟官塘·鱼生虾生·砂锅粥", city: "汕头", dish: "砂锅粥 / 生腌", extra: "连续2年 · 114人荐干贝虾砂锅粥 · ¥89" },
    { shop: "雄记牛肉（梅园店）", city: "汕头", dish: "牛肉粿条", extra: "2026新上榜 · 81人荐湿炒牛肉果条 · ¥25" },
    { shop: "福合埕牛肉火锅（长平国新店）", city: "汕头", dish: "牛肉火锅", extra: "2026新上榜 · 72人荐吊龙伴 · ¥82" },
    { shop: "胡记顺和（珠池店）", city: "汕头", dish: "牛肉火锅 / 粿条", extra: "2026新上榜 · 干炒粿条 · ¥82" },
    { shop: "松英汫洲蚝仔粥（小公园店）", city: "汕头", dish: "蚝烙 / 砂锅粥", extra: "2026新上榜 · 27人荐招牌蚝仔烙 · ¥48" },
    { shop: "创弟牛肉丸", city: "汕头", dish: "牛肉丸", extra: "连续2年 · 20人荐牛肉丸 · ¥74" },
    { shop: "阿忠普宁砂锅粥（长江店）", city: "汕头", dish: "砂锅粥", extra: "连续2年 · 膏蟹粥 · ¥53" },
    { shop: "八合里潮汕鲜牛肉火锅（总店）", city: "汕头", dish: "牛肉火锅", extra: "2025榜仍见 · 连续多年" },
    { shop: "杏花吴记牛肉火锅", city: "汕头", dish: "牛肉火锅", extra: "2025榜 · 连续多年" },
    { shop: "围炉夜话·潮汕卤水火锅", city: "汕头", dish: "卤鹅 / 卤味", extra: "2025榜 · 连续4年（历史年数仅背景）" },
    { shop: "合滋味卤水火锅", city: "汕头", dish: "卤鹅 / 卤味", extra: "2025榜" },
    { shop: "盛记鹅肉", city: "汕头", dish: "卤鹅 / 卤味", extra: "2025榜" },
    { shop: "茶沅肠粉", city: "汕头", dish: "肠粉", extra: "2025榜" },
  ],

  events: [
    { date: "2025-06", title: "点评必吃榜：汕头31家，揭阳首次发榜", tag: "点评" },
    { date: "2025-12", title: "世界潮汕菜大会公布优选潮店", tag: "行业" },
    { date: "2025", title: "高德潮州/汕尾状元榜，牛肉火锅店占潮州前排", tag: "高德" },
    { date: "2026-03", title: "NCBD：牛肉火锅2025年规模预计超500亿", tag: "行业" },
    { date: "2026-06", title: "《给阿嬷的情书》票房破19亿，无米粿/甜汤/卤鹅出圈", tag: "文化" },
    { date: "2026-06", title: "点评2026必吃榜：肠粉、砂锅粥、湿炒牛肉粿条推荐数靠前", tag: "点评" },
    { date: "2026-08", title: "微博「薄壳宴」时令内容集中", tag: "微博" },
  ],

  explore: [
    {
      id: "wumiguo",
      name: "无米粿",
      why: "2026年电影《给阿嬷的情书》唯一直接挂招牌的潮汕小吃。票房破19亿后，联合早报、21财经、星岛等在窗口期内集中解释「无米不是没米」。不在用户给定核心名单，但热度尖峰清楚。",
      heat: "窗口期内文化传播第一尖峰",
      sources: [
        { title: "21财经 / 央视新闻 2026-06-28", url: "https://m.21jingji.com/article/20260628/herald/41c9b33fde6e033745e001267e03e472.html" },
        { title: "联合早报 2026-07-18", url: "https://www.zaobao.com.sg/lifestyle/story20260718-9365907" },
      ],
    },
    {
      id: "tangcong",
      name: "糖葱薄饼",
      why: "微博出现可对吵的话题：#广东潮汕糖葱薄饼加香菜是黑暗还是真香#。传播靠争议，不是店铺密度。",
      heat: "微博话题型",
      sources: [
        { title: "汕头吃喝玩乐微博", url: "https://weibo.com/2396141933/RczEq7ta0" },
      ],
    },
    {
      id: "lu-hotpot",
      name: "卤水火锅（业态）",
      why: "不是新菜，是把卤鹅/卤味放进锅里的业态。围炉夜话、合滋味、蔡得好百年老房在2025–2026点评和旅行笔记里抬头。热度记在「卤鹅/卤味」下，业态单独观察。",
      heat: "点评上升业态",
      sources: [
        { title: "蔡得好 2026 Trip Moments", url: "https://hk.trip.com/moments/poi-city-148411468/" },
      ],
    },
    {
      id: "longjiang",
      name: "隆江猪脚饭",
      why: "与名单中的「猪脚圈」不是同一单品。猪脚饭发源揭阳惠来隆江镇，全国快餐化，热度远高于猪脚圈。按边界不并入猪脚圈分数。",
      heat: "全国快餐 > 本地圈类小吃",
      sources: [
        { title: "澎湃：隆江猪脚饭的老家", url: "https://m.thepaper.cn/newsDetail_forward_30675154" },
      ],
    },
    {
      id: "aixi",
      name: "爱西干面",
      why: "汕头老字号，2025优选潮店。是面，不是名单中的粿条/肠粉。",
      heat: "本地老店，全国传播一般",
      sources: [
        { title: "2025优选潮店名单", url: "https://www.nfnews.com/content/1y0l18AGyB.html" },
      ],
    },
    {
      id: "jieyang-bang",
      name: "揭阳首次进入点评必吃榜",
      why: "2025年揭阳作为味蕾小城首次发榜（约9家）。信号：肠粉、牛肉店、砂锅粥（新坛海鲜肠粉、卢记/喜弟/集财牛肉、三毛砂锅粥）。说明揭阳单品开始有全国向店铺验证。",
      heat: "城市级结构变化",
      sources: [
        { title: "2025必吃榜揭晓", url: "https://news.qq.com/rain/a/20250625A08FGN00" },
      ],
    },
    {
      id: "shanwei",
      name: "汕尾：菜粿 / 薄饼 / 牛腩",
      why: "2025高德汕尾状元榜出现源记菜粿、林舜杰薄饼、牛腩火锅、鲜虾肠粉。与汕头-潮州主榜结构不同，菜粿是汕尾更强的地方单品。",
      heat: "区域差",
      sources: [
        { title: "汕尾2025高德状元榜", url: "https://www.amap.com/ranking/shanwei" },
      ],
    },
  ],
};

window.CS = CS;

CS.dishes.forEach(function (d) {
  var w = CS.meta.weights;
  d.composite = Math.round(
    d.scores.dianping * w.dianping +
      d.scores.douyin * w.douyin +
      d.scores.xiaohongshu * w.xiaohongshu +
      d.scores.weibo * w.weibo
  );
});

CS.rank = function (key) {
  var list = CS.dishes.slice();
  if (key === "composite") list.sort(function (a, b) { return b.composite - a.composite; });
  else list.sort(function (a, b) { return b.scores[key] - a.scores[key]; });
  return list;
};
