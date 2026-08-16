/* 考察团热度数据。原始互动来自 opencli 检索到的单条最高作品。 */
(function () {
  function n(v) {
    if (v == null || v === "") return 0;
    if (typeof v === "number") return v;
    var s = String(v).replace(/,/g, "");
    if (s.indexOf("万") >= 0) return parseFloat(s) * 10000;
    return parseFloat(s) || 0;
  }

  function wscore(m, spec) {
    if (!m) return { raw: 0, used: "无" };
    var raw = 0;
    var labels = [];
    spec.forEach(function (s) {
      if (m[s.k] == null) return;
      raw += s.w * n(m[s.k]);
      labels.push(s.k);
    });
    if (!labels.length) return { raw: 0, used: "无可用字段" };
    return { raw: raw, used: labels.join("+") };
  }

  var DY = [
    { k: "likes", w: 0.1 },
    { k: "shares", w: 0.4 },
    { k: "collects", w: 0.2 },
    { k: "comments", w: 0.2 },
  ];
  var XHS = DY.slice();
  var WB = [
    { k: "likes", w: 0.1 },
    { k: "shares", w: 0.4 },
    { k: "comments", w: 0.2 },
  ];

  function dpRaw(m) {
    if (!m) return { raw: 0, used: "无" };
    return { raw: n(m.reviews) * (n(m.rating) / 5), used: "reviews×rating/5" };
  }

  var dishes = [
    { id: "beef-hotpot", name: "牛肉火锅", cat: "正餐", scene: "正餐聚餐", city: "汕头/潮州",
      dy: { title: "有没有潮汕本地人告诉我 这样子就可以吃了吗", likes: 83000, url: "https://www.douyin.com/video/7673726437849692145", author: "检索最高赞" },
      xhs: { title: "全佛山最好吃的牛肉火锅", likes: 744, url: "https://www.xiaohongshu.com/search_result/6987376f000000001a02aedd?xsec_token=ABNGVfNUSyj7GuCa6jYWJ5MQobL16315N5mdhqPIbxA5Y=&xsec_source=", author: "检索最高相关" },
      wb: { title: "饶平蒸汽牛肉火锅", likes: 0, comments: 0, shares: 0, url: "https://weibo.com/1750680341/RdDYwDIhX", author: "馋叙", note: "检索有作品，互动接口未返回，按0计" },
      dp: { title: "杏花吴记牛肉火锅", reviews: 50467, rating: 5, price: 105, url: "https://www.dianping.com/shop/H8ufBSl2vAfO1Z2b", shop: "杏花吴记" } },
    { id: "fish-ball", name: "鱼丸", cat: "丸类", scene: "小吃/手信", city: "汕头",
      dy: { title: "潮汕女生接手鱼丸老店每天手搓上万颗", likes: 192000, url: "https://www.douyin.com/video/7637734018255785061" },
      xhs: null, wb: null,
      dp: { title: "达濠鱼丸鱼饺非遗", reviews: 1002, rating: 4.5, url: "https://www.dianping.com/shop/G6PNsiRuCR3M0a5q" } },
    { id: "goose", name: "卤鹅 / 狮头鹅", cat: "卤味", scene: "正餐/打冷", city: "汕头/潮州",
      dy: { title: "第一次吃潮汕的狮头鹅", likes: 46000, url: "https://www.douyin.com/video/7673743922577655419" },
      xhs: null,
      wb: null,
      dp: { title: "盛记鹅肉等必吃榜店", reviews: 0, rating: 0, url: "", note: "本期未单搜到店，见上一轮必吃榜" } },
    { id: "wumiguo", name: "无米粿", cat: "粿品", scene: "街头/电影打卡", city: "汕头",
      dy: { title: "藏在《给阿嬷的情书》里的乡土小吃，无米粿", likes: 17000, url: "https://www.douyin.com/video/7638980563889716122" },
      xhs: { title: "无粿不欢的粿汕人", likes: 760, collects: 314, comments: 16, url: "https://www.xiaohongshu.com/search_result/69eaf2a10000000013030800?xsec_token=ABJSLXSQ8OCHfrkmdnDz-oS_KBLhTKsr2ihYrg18bx_6Q=&xsec_source=", author: "知更鸟" },
      wb: { title: "#给阿嬷的情书带火小吃无米粿#", likes: 166, comments: 47, shares: 25, url: "https://weibo.com/3176909272/R0Bnk8RmS", author: "脆皮鸭颜究員" },
      dp: { title: "老福合沟无米粿甜汤粿品店", reviews: 2943, rating: 4, url: "https://www.dianping.com/shop/iAWq9xd1dzwBHwQP", shop: "老福合" } },
    { id: "chicken-wing", name: "腐乳鸡翅", cat: "油炸", scene: "街头下午茶", city: "汕头/揭阳/潮州",
      dy: { title: "火遍汕头街头巷尾的腐乳鸡翅", likes: 5753, url: "https://www.douyin.com/video/7666288288780586280" },
      xhs: { title: "排队3h才买到的潮汕南乳炸鸡翅", likes: 8642, collects: 2730, comments: 91, url: "https://www.xiaohongshu.com/search_result/6a09bd830000000036031c90?xsec_token=AB8pLjwD_suKT2-4kSZKjrA-KKZUT6pEbVcio1R41t4KI=&xsec_source=", author: "炎之鸡神" },
      wb: { title: "火遍汕头街头巷尾的腐乳鸡翅", likes: 59, comments: 6, shares: 21, url: "https://weibo.com/7295419031/RaK2ZaHcY", author: "潮菜叶飞" },
      dp: { title: "揭阳老牌·腐乳鸡翅(龙眼总店)", reviews: 1365, rating: 4, url: "https://www.dianping.com/shop/k2UpT7DifD2MBUTQ" } },
    { id: "tangcong", name: "糖葱薄饼", cat: "茶配", scene: "街头/茶配", city: "潮州/汕头",
      dy: { title: "潮汕美食糖葱薄饼你不来一块吗", likes: 15000, url: "https://www.douyin.com/video/7019179018180103437", note: "视频ID偏旧，发布时间待核" },
      xhs: { title: "这种看似黑暗的零食，却是潮汕人最爱的美味", likes: 3948, collects: 731, comments: 408, url: "https://www.xiaohongshu.com/search_result/6970de94000000002202cd1e?xsec_token=AB1CuPOuxFqHbggbQnnL6SSJIq-tLU8XoJAw3Adb2k0Go=&xsec_source=" },
      wb: { title: "#广东潮汕糖葱薄饼加香菜是黑暗还是真香#", likes: 35, comments: 6, shares: 9, url: "https://weibo.com/2396141933/RczEq7ta0", author: "汕头吃喝玩乐" },
      dp: { title: "西马路糖葱薄饼", reviews: 1023, rating: 4, url: "https://www.dianping.com/shop/l7xFsj0dHHQDVgjO" } },
    { id: "oyster", name: "蚝烙", cat: "煎烙", scene: "街头/配粥", city: "汕头",
      dy: { title: "#潮汕蚝烙 #蚝烙做法", likes: 11000, url: "https://www.douyin.com/video/7638136604049637556" },
      xhs: { title: "潮汕巷子里开了40年的蚝烙", likes: 555, collects: 142, comments: 49, url: "https://www.xiaohongshu.com/search_result/68dba1ee00000000050386b1?xsec_token=ABtmqll9k6LFD_jgARgC4urzz-d80ydD70XVs1makdUZ4=&xsec_source=" },
      wb: { title: "潮汕巷子里开了40年的蚝烙", likes: 351, comments: 57, shares: 53, url: "https://weibo.com/2832398314/R7Sv8oUMX" },
      dp: { title: "傻脑蚝烙", reviews: 2147, rating: 4, url: "https://www.dianping.com/shop/l1w5XXPE6sUaov9R", shop: "傻脑蚝烙" } },
    { id: "fish-dumpling", name: "鱼饺", cat: "丸类", scene: "古城扫街", city: "潮州",
      dy: null, xhs: null, wb: null,
      dp: { title: "非遗·十八曲鱼饺(西马总店)", reviews: 8054, rating: 4, url: "https://www.dianping.com/shop/G7A9onKeEpSQ16Ck" } },
    { id: "sweet-soup", name: "潮汕甜汤", cat: "甜汤", scene: "下午茶/夜宵", city: "汕头/潮州",
      dy: { title: "成都中坝新开的潮汕甜汤", likes: 5655, url: "https://www.douyin.com/video/7655642516281262777" },
      xhs: null,
      wb: { title: "#去潮汕旅游一定要喝这碗甜汤#", likes: 78, comments: 12, shares: 12, url: "https://weibo.com/2396141933/Rdkqd4qD4" },
      dp: { title: "纪德来甜汤(金墩店)", reviews: 5246, rating: 4, url: "https://www.dianping.com/shop/k7PYbzUvrhOSmxOW" } },
    { id: "shufenwan", name: "薯粉丸", cat: "甜汤", scene: "街头糖水", city: "汕头",
      dy: null,
      xhs: { title: "潮汕人才懂薯粉丸的含金量", likes: 4705, collects: 599, comments: 421, url: "https://www.xiaohongshu.com/search_result/6a6b20f700000000320301fa?xsec_token=ABtRbDp2KgV6LnIqHvjd20QROhxhJ7ecZPcaTTVHkZMUw=&xsec_source=" },
      wb: null, dp: null },
    { id: "rice-roll", name: "肠粉", cat: "主食", scene: "早餐", city: "汕头/揭阳/潮州",
      dy: { title: "在汕头，用鹅卤淋的肠粉你们吃过吗", likes: 3253, url: "https://www.douyin.com/video/7659351650629034938" },
      xhs: { title: "只有潮汕人才懂的肠粉", likes: 107, url: "https://www.xiaohongshu.com/search_result/69945414000000000a03f675?xsec_token=AByyujsdxaPKMomkyiUaFM-kivDw8WCfKnbkU0lTc4Ngc=&xsec_source=" },
      wb: null,
      dp: { title: "小吴肠粉", reviews: 11564, rating: 4, url: "https://www.dianping.com/shop/H1D4NwSaCZek3WMk" } },
    { id: "kuetiao", name: "粿条 / 粿条汤", cat: "主食", scene: "三餐", city: "汕头/潮州",
      dy: { title: "潮汕粿条，选择干粿还是汤粿", likes: 6747, url: "https://www.douyin.com/video/7658890236189599988" },
      xhs: { title: "潮汕的粿条汤，我真能记一辈子", likes: 129, url: "https://www.xiaohongshu.com/search_result/6a805449000000003203396d?xsec_token=ABSDNAXqeG6wAjqSiFLqlIs0AxkXfpdgQL91FD7FjRGKE=&xsec_source=" },
      wb: null,
      dp: { title: "正记小食店·蚝烙小吃粿条汤", reviews: 441, rating: 3.5, url: "https://www.dianping.com/shop/l7DEqzrts5KvsbQO" } },
    { id: "hongtao", name: "红桃粿", cat: "粿品", scene: "节庆/祭祀", city: "潮汕全域",
      dy: { title: "潮汕媳妇都会做的红桃粿", likes: 13000, url: "https://www.douyin.com/video/7575453996468202225" },
      xhs: { title: "潮汕家家户户做的红桃粿", likes: 1826, url: "https://www.xiaohongshu.com/search_result/69e9d301000000001e00db30?xsec_token=ABEJIsMBtdXxSyJPLY-NR2Z2l5HFYy1fcmWGa00H0XpAg=&xsec_source=" },
      wb: { title: "杨千嬅做潮汕小吃红桃粿", likes: 983, comments: 125, shares: 116, url: "https://weibo.com/2656274875/R64mxp7JW", author: "央视新闻" },
      dp: null },
    { id: "chaogao", name: "炒糕粿", cat: "煎烙", scene: "街头", city: "汕头",
      dy: { title: "潮汕特色炒糕粿，你爱不爱", likes: 14000, url: "https://www.douyin.com/video/7101273124267724039", note: "视频ID偏旧，发布时间待核" },
      xhs: null, wb: { title: "昨晚在深圳点了一盘炒糕粿", likes: 0, url: "https://weibo.com/3175087234/RazAvz5lm", note: "长文回忆，互动未取到" },
      dp: { title: "老牌炒糕粿蚝烙", reviews: 502, rating: 4, url: "https://www.dianping.com/shop/k9JzP3g0noUEjejf" } },
    { id: "oyster-ice", name: "鸡蛋生蚝刨冰", cat: "甜食", scene: "夏日街头", city: "汕头",
      dy: null,
      xhs: { title: "广东潮汕大爷坚守40年的鸡蛋生蚝刨冰", likes: 3664, url: "https://www.xiaohongshu.com/search_result/69fc15b30000000036032173?xsec_token=ABeU0qzqbziTzZyRyuXPGlE3OjQygAso3WlQeAmuKZPtk=&xsec_source=" },
      wb: null, dp: null },
    { id: "zhima", name: "芝麻茶 / 杏仁茶", cat: "饮品", scene: "古城茶档", city: "潮州",
      dy: null, xhs: null, wb: null,
      dp: { title: "谢怀亮芝麻茶", reviews: 4795, rating: 4, url: "https://www.dianping.com/shop/k4f0cmubhC1eQVoY" } },
    { id: "fansha", name: "反沙芋 / 反沙咸蛋黄", cat: "油炸", scene: "手信/街头", city: "揭阳/潮州",
      dy: null,
      xhs: { title: "在家就能复刻的潮汕美食反沙芋", likes: 3, url: "https://www.xiaohongshu.com/search_result/6a808849000000002202c65c?xsec_token=ABSDNAXqeG6wAjqSiFLqlIs5xl1uemoqT0ilSj-eunz7E=&xsec_source=" },
      wb: null,
      dp: { title: "刘和隆后坡巷口反沙咸蛋黄", reviews: 1255, rating: 4, url: "https://www.dianping.com/shop/G2qf0ojnWPIIa7kQ" } },
    { id: "spring-roll", name: "春卷 / 春饼", cat: "煎烙", scene: "街头", city: "汕头/潮州",
      dy: null, xhs: { title: "潮汕小吃合集含春卷", likes: 43, url: "https://www.xiaohongshu.com/search_result/68a9e663000000001d00dded?xsec_token=ABO_MogaFK6ny8j_lw8MyxIc3QypyqLhv-GNV896ZnXCY=&xsec_source=" },
      wb: null,
      dp: { title: "辛喜汕头春卷(龙眼南路店)", reviews: 405, rating: 4, url: "https://www.dianping.com/shop/lafAushdz8IgVt6Q" } },
    { id: "sanjiao", name: "三角粿", cat: "粿品", scene: "街头", city: "汕头",
      dy: { title: "在广州也能吃到三角啦", likes: 39, url: "https://www.douyin.com/video/7669332264636433507" },
      xhs: null, wb: null,
      dp: { title: "如姨潮汕三角粿", reviews: 474, rating: 4, url: "https://www.dianping.com/shop/k1uU1xOW98Rdqh6M" } },
    { id: "houkuo", name: "鲎粿 / 鳌粿", cat: "粿品", scene: "街头", city: "汕头",
      dy: null, xhs: { title: "潮汕小吃合集第5鳌粿", likes: 43, url: "https://www.xiaohongshu.com/search_result/68a9e663000000001d00dded?xsec_token=ABO_MogaFK6ny8j_lw8MyxIc3QypyqLhv-GNV896ZnXCY=&xsec_source=" },
      wb: null,
      dp: { title: "跃进鲎粿·甜汤·小吃", reviews: 574, rating: 4, url: "https://www.dianping.com/shop/l8AA0JvWlBcV9Lvd" } },
    { id: "xianshui", name: "咸水粿", cat: "粿品", scene: "街头", city: "潮州/澄海",
      dy: null, xhs: { title: "潮汕小吃合集第12咸水粿", likes: 43, url: "https://www.xiaohongshu.com/search_result/68a9e663000000001d00dded?xsec_token=ABO_MogaFK6ny8j_lw8MyxIc3QypyqLhv-GNV896ZnXCY=&xsec_source=" },
      wb: null, dp: null },
    { id: "caitou", name: "菜头粿", cat: "粿品", scene: "街头", city: "澄海/潮州彩塘",
      dy: null, xhs: null, wb: { title: "潮州彩塘骊二川记菜头粿", likes: 0, url: "https://weibo.com/1237892977/Q8wOV9cgD" },
      dp: { title: "林伯菜头粿", reviews: 119, rating: 4, url: "https://www.dianping.com/shop/k4bwJ0FrWrUIwsB0" } },
    { id: "maiguo", name: "麦粿", cat: "粿品", scene: "街头", city: "揭阳",
      dy: null, xhs: null, wb: null,
      dp: { title: "上义麦粿", reviews: 405, rating: 4, url: "https://www.dianping.com/shop/G31eWFb2kXuTfNcd" } },
    { id: "zhiguo", name: "栀粿", cat: "粿品", scene: "节令", city: "潮汕",
      dy: null, xhs: { title: "潮汕非遗栀粿", likes: 76, url: "https://www.xiaohongshu.com/search_result/6982ba2400000000210313ee?xsec_token=ABfXEiyIzo3y6e0kzawe6ParmJFD7UBrYpq2DwaI71QXE=&xsec_source=" },
      wb: null, dp: null },
    { id: "shuke", name: "鼠壳粿", cat: "粿品", scene: "清明/节令", city: "潮汕",
      dy: null, xhs: { title: "潮汕粿品大全含鼠壳粿", likes: 545, collects: 229, comments: 7, url: "https://www.xiaohongshu.com/search_result/68f860c200000000030235ec?xsec_token=ABJf8WcPdyv7IQ5VCJF9CKnVHxBXq-WhpBwtvQKQbogik=&xsec_source=" },
      wb: null, dp: null },
    { id: "kuozhi", name: "粿汁", cat: "主食", scene: "早餐", city: "汕头/揭阳",
      dy: null, xhs: { title: "揭阳早餐一碗粿汁", likes: 30, url: "https://www.xiaohongshu.com/search_result/698d9a8a000000000a0301cb?xsec_token=ABohiORxvDGsmDdF6UpR1SI4Hu1-Y0FC63ZdxTtwwgGqc=&xsec_source=" },
      wb: { title: "香港尚潮楼为蔡澜做的粿汁", likes: 0, url: "https://weibo.com/1746238404/RdkBBqFFg" },
      dp: { title: "顺龙老式粿汁", reviews: 64, rating: 4, url: "https://www.dianping.com/shop/k2vzEDBLm2994Z4H" } },
    { id: "congee", name: "砂锅粥 / 夜粥", cat: "主食", scene: "夜宵", city: "汕头",
      dy: { title: "海鲜砂锅粥+潮州卤鹅", likes: 7, url: "https://www.douyin.com/video/7673906495557953403" },
      xhs: { title: "本地人10样第10夜粥", likes: 2, url: "https://www.xiaohongshu.com/search_result/6a607da2000000001101905e?xsec_token=AB9x015vNPTVmTkKEzyuvXgibxJeSpLNJkoCSa-Uh9cgQ=&xsec_source=" },
      wb: null,
      dp: { title: "正宗普宁豆干坊·洪记砂锅粥", reviews: 1249, rating: 4, url: "https://www.dianping.com/shop/H1e1jfoa47ltSNZO" } },
    { id: "raw", name: "生腌", cat: "海鲜", scene: "夜宵配粥", city: "汕头",
      dy: null, xhs: null,
      wb: { title: "这生腌怎么能这么甜啊", likes: 0, url: "https://weibo.com/search?q=%E6%BD%AE%E6%B1%95%E7%94%9F%E8%85%8C", note: "检索有帖，互动未取到单条峰值" },
      dp: null },
    { id: "yufan", name: "鱼饭", cat: "海鲜", scene: "打冷", city: "汕头",
      dy: null, xhs: { title: "本地人10样第3鱼饭", likes: 2, url: "https://www.xiaohongshu.com/search_result/6a607da2000000001101905e?xsec_token=AB9x015vNPTVmTkKEzyuvXgibxJeSpLNJkoCSa-Uh9cgQ=&xsec_source=" },
      wb: { title: "尚潮楼大眼鸡鱼饭", likes: 0, url: "https://weibo.com/1746238404/RdkBBqFFg" }, dp: null },
    { id: "clams", name: "薄壳", cat: "海鲜", scene: "时令小炒", city: "汕头",
      dy: null, xhs: { title: "本地人10样第4薄壳", likes: 2, url: "https://www.xiaohongshu.com/search_result/6a607da2000000001101905e?xsec_token=AB9x015vNPTVmTkKEzyuvXgibxJeSpLNJkoCSa-Uh9cgQ=&xsec_source=" },
      wb: { title: "汕头薄壳宴（陈哈哈）", likes: 75, comments: 20, shares: 30, url: "https://weibo.com/3578912684/RcnWH9HkX", note: "上一轮索引，赞评转为页面可见约数" },
      dp: null },
    { id: "pig-blood", name: "猪血汤", cat: "区域", scene: "早餐", city: "普宁/汕头",
      dy: null, xhs: { title: "本地人真正在吃的第1：猪血汤", likes: 2, url: "https://www.xiaohongshu.com/search_result/6a607da2000000001101905e?xsec_token=AB9x015vNPTVmTkKEzyuvXgibxJeSpLNJkoCSa-Uh9cgQ=&xsec_source=" },
      wb: { title: "普宁老四猪血", likes: 0, url: "https://weibo.com/1237892977/Q8wOV9cgD" }, dp: null },
    { id: "zhujiao", name: "隆江猪脚饭", cat: "区域", scene: "午餐", city: "揭阳惠来/汕头",
      dy: null, xhs: null,
      wb: { title: "澄海东里猪脚饭/猪脚冻", likes: 0, url: "https://weibo.com/1750680341/R8vj1xvCx" },
      dp: null },
    { id: "caiguo", name: "菜粿", cat: "区域", scene: "街头", city: "汕尾",
      dy: null, xhs: null, wb: null,
      dp: { title: "汕尾特色小吃源记菜粿", reviews: 1246, rating: 4, url: "https://www.dianping.com/shop/l2b1zSoPjeb62GHS" } },
    { id: "shanwei-bing", name: "汕尾薄饼", cat: "区域", scene: "街头", city: "汕尾",
      dy: null, xhs: null, wb: null,
      dp: { title: "细咾薄饼(汕尾店)", reviews: 360, rating: 4, url: "https://www.dianping.com/shop/H9A0uoBADQSV8rlU" } },
    { id: "yamunian", name: "鸭母捻", cat: "甜汤", scene: "甜汤配料/可单碗", city: "潮州/汕头",
      dy: null, xhs: { title: "本地人10样甜汤含鸭母捻", likes: 2, url: "https://www.xiaohongshu.com/search_result/6a607da2000000001101905e?xsec_token=AB9x015vNPTVmTkKEzyuvXgibxJeSpLNJkoCSa-Uh9cgQ=&xsec_source=" },
      wb: { title: "友们知道鸭母捻是什么吗", likes: 0, url: "https://weibo.com/1723301547/R7BC92id3" }, dp: null },
    { id: "lvdoushuang", name: "绿豆爽", cat: "甜汤", scene: "夏日", city: "汕头",
      dy: null, xhs: { title: "小吃合集第4绿豆爽", likes: 43, url: "https://www.xiaohongshu.com/search_result/68a9e663000000001d00dded?xsec_token=ABO_MogaFK6ny8j_lw8MyxIc3QypyqLhv-GNV896ZnXCY=&xsec_source=" },
      wb: null, dp: null },
    { id: "qiugua", name: "秋瓜烙", cat: "煎烙", scene: "时令", city: "潮汕",
      dy: null, xhs: null,
      wb: { title: "只有潮汕人才懂秋瓜烙的含金量", likes: 0, url: "https://weibo.com/2396141933/R98pxAUVn" }, dp: null },
    { id: "dingliao", name: "鼎了饼 / 炸酥肉", cat: "油炸", scene: "童年街头", city: "潮汕",
      dy: { title: "围着街边的炸酥肉鼎了饼", likes: 2042, url: "https://www.douyin.com/video/7669723969960756209" },
      xhs: null, wb: null, dp: null },
    { id: "ruankuo", name: "软粿", cat: "粿品", scene: "七月初七", city: "潮汕",
      dy: { title: "每逢七月初七家家户户做软粿", likes: 224, url: "https://www.douyin.com/video/7674224527631445669" },
      xhs: null, wb: null, dp: null },
    { id: "douhua", name: "豆腐花 / 豆花", cat: "甜汤", scene: "夏日巷头", city: "汕头/汕尾",
      dy: { title: "巷头巷尾都在卖的豆腐花", likes: 2245, url: "https://www.douyin.com/video/7666390834732891749" },
      xhs: null, wb: null,
      dp: { title: "老吕豆花", reviews: 211, rating: 4, url: "https://www.dianping.com/shop/l4MdQr4RXbgowA3n" } },
    { id: "yuni", name: "芋泥 / 芋泥冰", cat: "甜食", scene: "夏日", city: "潮州/汕头",
      dy: { title: "许小姐芋泥冰开到汕头", likes: 1193, url: "https://www.douyin.com/video/7672315788120065913" },
      xhs: null, wb: null,
      dp: { title: "普宁古早芋泥饼", reviews: 109, rating: 4, url: "https://www.dianping.com/shop/H3aOOSY4UmQeO3JR" } },
    { id: "zhulao", name: "猪捞粿", cat: "粿品", scene: "家常", city: "潮汕",
      dy: null, xhs: { title: "潮汕人的猪捞粿", likes: 60, url: "https://www.xiaohongshu.com/search_result/69f5b82400000000230077f1?xsec_token=ABhBWdfPDRVlglXNCWNZiAbc1dgKVvgbTaaTolQz5jeuA=&xsec_source=" },
      wb: null, dp: null },
    { id: "tusaiguo", name: "土塞粿", cat: "区域", scene: "普宁", city: "普宁",
      dy: null, xhs: null, wb: { title: "普宁黑暗料理土塞粿", likes: 0, url: "https://weibo.com/1237892977/Q8wOV9cgD" }, dp: null },
    { id: "banjin", name: "板筋饭", cat: "区域", scene: "惠来", city: "惠来",
      dy: null, xhs: null, wb: { title: "惠来蓬莱板筋饭", likes: 0, url: "https://weibo.com/1237892977/Q8wOV9cgD" }, dp: null },
    { id: "beef-ball", name: "牛肉丸", cat: "丸类", scene: "小吃/火锅配", city: "汕头",
      dy: null, xhs: null, wb: { title: "食记点名牛肉丸", likes: 0, url: "https://weibo.com/1723301547/R7BC92id3" },
      dp: { title: "创弟牛肉丸（上一轮必吃榜）", reviews: 0, rating: 4.4, url: "", note: "本期未重搜到评分数" } },
    { id: "zhakuo", name: "炸粿肉", cat: "油炸", scene: "街头", city: "潮汕", dy: null, xhs: { title: "潮汕小吃炸粿肉", likes: 0, url: "" }, wb: null, dp: null },
    { id: "xiancai-wing", name: "咸菜鸡翅", cat: "油炸", scene: "街头", city: "揭阳", dy: null, xhs: null, wb: null, dp: { title: "回味咸菜鸡翅", reviews: 0, rating: 0, url: "" } },
    { id: "xianzha", name: "鲜炸翅", cat: "油炸", scene: "街头", city: "汕头", dy: null, xhs: null, wb: null, dp: { title: "顾拾一鲜炸翅", reviews: 0, rating: 0, url: "" } },
    { id: "jiucai-tofu", name: "韭菜炸豆腐", cat: "油炸", scene: "古城", city: "潮州", dy: null, xhs: null, wb: { title: "潮州古城食记", likes: 0, url: "https://weibo.com/1723301547/R7BC92id3" }, dp: null },
    { id: "luotang", name: "落汤钱", cat: "甜食", scene: "茶配", city: "汕头", dy: null, xhs: null, wb: { title: "尚潮楼脆皮落汤钱", likes: 0, url: "https://weibo.com/1746238404/RdkBBqFFg" }, dp: null },
    { id: "lvdoubing", name: "绿豆饼", cat: "甜食", scene: "手信", city: "潮汕", dy: null, xhs: { title: "小吃合集第1绿豆饼", likes: 43, url: "https://www.xiaohongshu.com/search_result/68a9e663000000001d00dded?xsec_token=ABO_MogaFK6ny8j_lw8MyxIc3QypyqLhv-GNV896ZnXCY=&xsec_source=" }, wb: null, dp: null },
    { id: "puziguo", name: "朴籽粿", cat: "粿品", scene: "节令", city: "潮汕", dy: null, xhs: { title: "仅出现在粿品大全，无独立高热笔记", likes: 0, url: "https://www.xiaohongshu.com/search_result/68f860c200000000030235ec?xsec_token=ABJf8WcPdyv7IQ5VCJF9CKnVHxBXq-WhpBwtvQKQbogik=&xsec_source=", note: "合集提及，互动不计入该单品" }, wb: null, dp: null },
    { id: "caibao", name: "菜包粿", cat: "粿品", scene: "节令", city: "潮汕", dy: null, xhs: { title: "仅出现在粿品大全，无独立高热笔记", likes: 0, url: "https://www.xiaohongshu.com/search_result/68f860c200000000030235ec?xsec_token=ABJf8WcPdyv7IQ5VCJF9CKnVHxBXq-WhpBwtvQKQbogik=&xsec_source=", note: "合集提及，互动不计入该单品" }, wb: null, dp: null },
    { id: "tianguo", name: "甜粿", cat: "粿品", scene: "年节", city: "潮汕", dy: null, xhs: { title: "仅出现在粿品大全，无独立高热笔记", likes: 0, url: "https://www.xiaohongshu.com/search_result/68f860c200000000030235ec?xsec_token=ABJf8WcPdyv7IQ5VCJF9CKnVHxBXq-WhpBwtvQKQbogik=&xsec_source=", note: "合集提及，互动不计入该单品" }, wb: null, dp: null },
    { id: "jiaoguo", name: "酵粿", cat: "粿品", scene: "节令", city: "潮汕", dy: null, xhs: { title: "仅出现在粿品大全，无独立高热笔记", likes: 0, url: "https://www.xiaohongshu.com/search_result/68f860c200000000030235ec?xsec_token=ABJf8WcPdyv7IQ5VCJF9CKnVHxBXq-WhpBwtvQKQbogik=&xsec_source=", note: "合集提及，互动不计入该单品" }, wb: null, dp: null },
    { id: "helanshu", name: "荷兰薯粿", cat: "粿品", scene: "家常", city: "潮汕", dy: null, xhs: { title: "仅出现在粿品大全，无独立高热笔记", likes: 0, url: "https://www.xiaohongshu.com/search_result/68f860c200000000030235ec?xsec_token=ABJf8WcPdyv7IQ5VCJF9CKnVHxBXq-WhpBwtvQKQbogik=&xsec_source=", note: "合集提及，互动不计入该单品" }, wb: null, dp: null },
    { id: "pingpang", name: "乒乓粿", cat: "粿品", scene: "节令", city: "潮汕", dy: null, xhs: { title: "仅出现在粿品大全，无独立高热笔记", likes: 0, url: "https://www.xiaohongshu.com/search_result/68f860c200000000030235ec?xsec_token=ABJf8WcPdyv7IQ5VCJF9CKnVHxBXq-WhpBwtvQKQbogik=&xsec_source=", note: "合集提及，互动不计入该单品" }, wb: null, dp: null },
    { id: "modou", name: "墨斗卵粿", cat: "粿品", scene: "家常", city: "潮汕", dy: null, xhs: { title: "仅出现在粿品大全，无独立高热笔记", likes: 0, url: "https://www.xiaohongshu.com/search_result/68f860c200000000030235ec?xsec_token=ABJf8WcPdyv7IQ5VCJF9CKnVHxBXq-WhpBwtvQKQbogik=&xsec_source=", note: "合集提及，互动不计入该单品" }, wb: null, dp: null },
    { id: "fentuo", name: "粉粿", cat: "粿品", scene: "家常", city: "潮汕", dy: null, xhs: null, wb: null, dp: null },
    { id: "sangshen", name: "桑葚粿", cat: "粿品", scene: "创新", city: "潮汕", dy: null, xhs: { title: "粿品大全称创新品", likes: 0, url: "https://www.xiaohongshu.com/search_result/68f860c200000000030235ec?xsec_token=ABJf8WcPdyv7IQ5VCJF9CKnVHxBXq-WhpBwtvQKQbogik=&xsec_source=", note: "合集提及，互动不计入该单品" }, wb: null, dp: null },
    { id: "beef-kuetiao", name: "牛肉粿条", cat: "主食", scene: "正餐/早餐", city: "汕头/潮州",
      dy: { title: "潮汕鲜牛肉粿条汤", likes: 389, url: "https://www.douyin.com/video/7671557663792099578", author: "旺哥去哪儿", note: "专搜抖音两次超时，这条来自「潮汕粿条汤」检索里标题直接写牛肉粿条的最高赞" },
      xhs: { title: "今天做一碗简单又好吃的牛肉粿条", likes: 731, collects: 488, comments: 15, url: "https://www.xiaohongshu.com/search_result/6a215c1b0000000008024ee9?xsec_token=ABnsy23vaplIY5pfA5hiTVtm2c_UxS3c7XkZASo6wciTc=&xsec_source=", author: "就叫阿芳吧" },
      wb: { title: "#吃过广东潮汕粿条河粉瞬间不香了# 在潮汕三天，每天一碗牛肉粿条", likes: 121, comments: 21, shares: 14, url: "https://weibo.com/2396141933/RcS1xCk0p", author: "汕头吃喝玩乐" },
      dp: { title: "老鬍牛肉粿", reviews: 5562, rating: 4, price: 37, url: "https://www.dianping.com/shop/k2I233hIxyDG05JM", shop: "老鬍牛肉粿" } },
    { id: "kuetiao-roll", name: "粿条卷", cat: "主食", scene: "童年", city: "潮汕", dy: { title: "小时候一元一张粿条卷", likes: 0, url: "" }, xhs: null, wb: null, dp: null },
    { id: "larou", name: "辣肉粿条", cat: "主食", scene: "澄海", city: "澄海", dy: { title: "澄海隆都辣肉粿条", likes: 0, url: "" }, xhs: null, wb: null, dp: null },
    { id: "huoqi", name: "镬气炒粉", cat: "主食", scene: "夜市", city: "普宁", dy: { title: "普宁夜市镬气炒粉", likes: 0, url: "" }, xhs: null, wb: null, dp: null },
    { id: "beef-kuozhi", name: "牛肉粿汁", cat: "区域", scene: "早餐", city: "揭阳", dy: null, xhs: null, wb: { title: "炮台阿炜卤牛肉粿汁", likes: 0, url: "https://weibo.com/1237892977/Q8wOV9cgD" }, dp: null },
    { id: "baizhou", name: "白粥配杂咸", cat: "主食", scene: "夜宵", city: "汕头", dy: null, xhs: { title: "本地人10样夜粥", likes: 2, url: "https://www.xiaohongshu.com/search_result/6a607da2000000001101905e?xsec_token=AB9x015vNPTVmTkKEzyuvXgibxJeSpLNJkoCSa-Uh9cgQ=&xsec_source=" }, wb: { title: "尚潮楼白粥", likes: 0, url: "https://weibo.com/1746238404/RdkBBqFFg" }, dp: null },
    { id: "shanyu", name: "鳝鱼面 / 鳝鱼炒粿条", cat: "区域", scene: "揭阳/潮州", city: "揭阳/潮州", dy: null, xhs: null, wb: { title: "揭阳鳝鱼面 vs 潮州鳝鱼炒粿条", likes: 0, url: "https://weibo.com/1237892977/Q8wOV9cgD" }, dp: null },
    { id: "niuzha", name: "牛杂粉", cat: "主食", scene: "团购", city: "潮汕", dy: { title: "抖音团购文案", likes: 0, url: "" }, xhs: null, wb: null, dp: null },
    { id: "ningmeng", name: "柠檬海鲜粉", cat: "主食", scene: "新品待核", city: "潮汕", dy: { title: "抖音新品文案", likes: 0, url: "" }, xhs: null, wb: null, dp: null },
    { id: "yapu", name: "鸭脯炒饭", cat: "区域", scene: "潮阳", city: "潮阳谷饶", dy: null, xhs: null, wb: { title: "谷饶直街阿伟鸭脯炒饭", likes: 0, url: "https://weibo.com/1237892977/Q8wOV9cgD" }, dp: null },
    { id: "zhuchang", name: "猪肠胀糯米", cat: "主食", scene: "街头", city: "潮汕", dy: null, xhs: { title: "小吃合集第6", likes: 43, url: "https://www.xiaohongshu.com/search_result/68a9e663000000001d00dded?xsec_token=ABO_MogaFK6ny8j_lw8MyxIc3QypyqLhv-GNV896ZnXCY=&xsec_source=" }, wb: null, dp: null },
    { id: "puning-tofu", name: "普宁豆干", cat: "卤味", scene: "小吃", city: "普宁", dy: null, xhs: null, wb: null, dp: { title: "正宗普宁豆干坊", reviews: 1249, rating: 4, url: "https://www.dianping.com/shop/H1e1jfoa47ltSNZO" } },
    { id: "jiangshu", name: "姜薯汤", cat: "甜汤", scene: "甜汤配料", city: "汕头", dy: null, xhs: { title: "甜汤清单含姜薯", likes: 2, url: "https://www.xiaohongshu.com/search_result/6a607da2000000001101905e?xsec_token=AB9x015vNPTVmTkKEzyuvXgibxJeSpLNJkoCSa-Uh9cgQ=&xsec_source=" }, wb: null, dp: null },
    { id: "qingxin", name: "清心丸", cat: "甜汤", scene: "甜汤配料", city: "汕头", dy: null, xhs: { title: "本地人10样", likes: 2, url: "https://www.xiaohongshu.com/search_result/6a607da2000000001101905e?xsec_token=AB9x015vNPTVmTkKEzyuvXgibxJeSpLNJkoCSa-Uh9cgQ=&xsec_source=" }, wb: null, dp: null },
    { id: "caokuo", name: "草粿 / 豆花草粿", cat: "甜汤", scene: "夏日", city: "潮汕", dy: null, xhs: { title: "合集第11草粿", likes: 43, url: "https://www.xiaohongshu.com/search_result/68a9e663000000001d00dded?xsec_token=ABO_MogaFK6ny8j_lw8MyxIc3QypyqLhv-GNV896ZnXCY=&xsec_source=" }, wb: null, dp: null },
    { id: "hongtang", name: "红糖莲藕", cat: "甜食", scene: "街头", city: "潮汕", dy: null, xhs: { title: "合集第7红糖莲藕", likes: 43, url: "https://www.xiaohongshu.com/search_result/68a9e663000000001d00dded?xsec_token=ABO_MogaFK6ny8j_lw8MyxIc3QypyqLhv-GNV896ZnXCY=&xsec_source=" }, wb: null, dp: null },
    { id: "leicha", name: "河婆擂茶", cat: "区域", scene: "揭阳客家", city: "揭阳", dy: null, xhs: null, wb: null, dp: { title: "点评揭阳擂茶店", reviews: 0, rating: 0, url: "" } },
  ];

  function emptySrc(m) {
    if (!m) return true;
    if (m.url) return false;
    return !(n(m.likes) || n(m.reviews) || n(m.collects) || n(m.comments) || n(m.shares));
  }
  dishes.forEach(function (d) {
    ["dy", "xhs", "wb", "dp"].forEach(function (k) {
      if (emptySrc(d[k])) d[k] = null;
    });
  });

  dishes.forEach(function (d) {
    d._dy = wscore(d.dy, DY);
    d._xhs = wscore(d.xhs, XHS);
    d._wb = wscore(d.wb, WB);
    d._dp = dpRaw(d.dp);
  });

  function norm(key) {
    var logs = dishes.map(function (d) { return Math.log1p(d[key].raw); });
    var max = Math.max.apply(null, logs.concat([0.0001]));
    dishes.forEach(function (d, i) { d[key].score = Math.round(100 * logs[i] / max); });
  }
  norm("_dy"); norm("_xhs"); norm("_wb"); norm("_dp");

  dishes.forEach(function (d) {
    d.heat = Math.round(d._dy.score * 0.3 + d._xhs.score * 0.3 + d._wb.score * 0.2 + d._dp.score * 0.2);
    d.platforms = ["dy", "xhs", "wb", "dp"].filter(function (k) { return d[k]; }).length;
    d.offline = !!(d.dp && d.dp.reviews >= 400);
    d.watch = d.heat >= 40;
    d.go = d.watch && d.offline;
  });

  dishes.sort(function (a, b) { return b.heat - a.heat; });

  window.HEAT = {
    collected: "2026-08-16",
    weights: { dy: 0.3, xhs: 0.3, wb: 0.2, dp: 0.2 },
    inner: { likes: 0.1, shares: 0.4, collects: 0.2, comments: 0.2 },
    note: "缺字段记 0，不重归一。抖音搜索接口本期只返回点赞。微博用赞/转/评。点评用评论数×星级/5。平台分先 log1p 再拉到 0–100。综合 = 抖音0.3 + 小红书0.3 + 微博0.2 + 点评0.2。",
    dishes: dishes,
    hotspots: [
      { date: "2023", dish: "牛肉火锅", event: "NCBD：潮汕牛肉火锅企业成立数再次明显上涨，全国扩店进入新一轮。", url: "https://static.nfnews.com/content/202603/28/c12285480.html" },
      { date: "2024", dish: "潮汕甜汤", event: "汕心等小料自选甜汤店开业并连锁，糖水被写成「麻辣烫点料」。", url: "https://erhainews.com/n26686.html" },
      { date: "2025-06", dish: "肠粉 / 牛肉火锅", event: "点评必吃榜：汕头31家，揭阳首次发榜。", url: "https://news.qq.com/rain/a/20250625A08FGN00" },
      { date: "2025-12", dish: "卤鹅 / 夜粥 / 甜汤", event: "世界潮汕菜大会公布优选潮店。", url: "https://www.nfnews.com/content/1y0l18AGyB.html" },
      { date: "2026-05", dish: "无米粿", event: "《给阿嬷的情书》上映，微博话题#给阿嬷的情书带火小吃无米粿#。", url: "https://weibo.com/3176909272/R0Bnk8RmS" },
      { date: "2026-06", dish: "红桃粿", event: "央视新闻：杨千嬅在汕头做红桃粿，赞983/转116/评125。", url: "https://weibo.com/2656274875/R64mxp7JW" },
      { date: "2026-06", dish: "无米粿 / 卤鹅 / 甜汤", event: "电影票房破19亿，央视新闻专文带出潮汕风味打卡。", url: "https://m.21jingji.com/article/20260628/herald/41c9b33fde6e033745e001267e03e472.html" },
      { date: "2026-07", dish: "薯粉丸", event: "小红书「潮汕人才懂薯粉丸的含金量」4705赞/599藏/421评。", url: "https://www.xiaohongshu.com/search_result/6a6b20f700000000320301fa?xsec_token=ABtRbDp2KgV6LnIqHvjd20QROhxhJ7ecZPcaTTVHkZMUw=&xsec_source=" },
      { date: "2026-07", dish: "腐乳鸡翅", event: "小红书复刻笔记8642赞/2730藏；微博、抖音同步「火遍街头」。", url: "https://www.xiaohongshu.com/search_result/6a09bd830000000036031c90?xsec_token=AB8pLjwD_suKT2-4kSZKjrA-KKZUT6pEbVcio1R41t4KI=&xsec_source=" },
      { date: "2026-08", dish: "糖葱薄饼", event: "微博话题：加香菜是黑暗还是真香。传播靠争论，不靠店铺密度。", url: "https://weibo.com/2396141933/RczEq7ta0" },
      { date: "2026-08", dish: "薄壳", event: "微博视频号「汕头薄壳宴」时令尖峰。", url: "https://weibo.com/3578912684/RcnWH9HkX" },
    ],
  };
})();
