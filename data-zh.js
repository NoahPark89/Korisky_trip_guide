window.travelData = window.travelData || {};
var travelData = window.travelData;
travelData["zh"] = {
  "badge": "韩国首次自由行手册",
  "heroTitle": "感受韩国的脉动",
  "heroSubtitle": "首次前往韩国旅行所需的必备 App、交通、文化与实用生存指南。",
  "searchPlaceholder": "搜索攻略（如：地铁、便利店、基础韩语、洗手间、海关）...",
  "readMore": "查看完整指南",
  "footer": "© 2026 Korisky Trip Guide. 韩国个人旅行指南网站。",
  "footerCopyright": "All rights reserved. 本个人网站内容及旅行指南受版权保护。",
  "footerInquiryLabel": "赞助与合作咨询：",
  "navTips": "旅行攻略",
  "navPlanner": "汇率 · 行程 · 预算",
  "navDestinations": "分地区行程",
  "categories": [
    { "id": "all", "name": "全部" },
    { "id": "apps", "name": "必备 App" },
    { "id": "transport", "name": "交通与支付" },
    { "id": "convenience", "name": "便利服务" },
    { "id": "korean", "name": "实用韩语" },
    { "id": "food", "name": "美食与文化" },
    { "id": "entry", "name": "入境 / 签证 / 海关" },
    { "id": "emergency", "name": "紧急与通信" }
  ],
  "tips": [
    {
      "id": 1,
      "category": "apps",
      "badge": "必备",
      "title": "使用 Naver Map 或 KakaoMap 代替 Google Maps",
      "summary": "受安全法规限制，Google Maps 在韩国的步行与驾车导航路线规划受限。",
      "detail": "建议出发前安装 Naver Map 或 KakaoMap。支持多语言界面、实时地铁到站信息以及换乘出口指引。",
      "ctaLabel": "查看地图链接",
      "image": "./images/tip-map.png",
      "links": [
        { "label": "打开 Naver Map", "url": "https://map.naver.com/" },
        { "label": "打开 KakaoMap", "url": "https://map.kakao.com/" }
      ]
    },
    {
      "id": 2,
      "category": "transport",
      "badge": "交通卡",
      "title": "在机场购买和领取 T-money 与 WOWPASS 的位置",
      "summary": "一张卡搞定地铁、公交与便利店支付！确认机场内领取点。",
      "detail": "可在 1 楼到达区或 B1 便利店（CU、GS25、7-Eleven）购买 T-money 并用现金充值；若想兼顾换钱与交通卡，可使用 WOWPASS 自助机。",
      "ctaLabel": "查看位置与楼层指南",
      "image": "./images/tip-tmoney.png",
      "locationGuide": {
        "heading": "仁川机场各楼层购买与发卡位置",
        "items": [
          { "tag": "WOWPASS T1", "place": "1号航站楼 · B1 AREX 闸机前 & 1F 到达区", "desc": "普通列车闸机附近及 1 楼 7–8 号门附近的橙色自助机" },
          { "tag": "WOWPASS T2", "place": "2号航站楼 · B1 交通中心", "desc": "机场铁路闸机对面的交通中心内" },
          { "tag": "T-money", "place": "1F 到达区及 B1 便利店（CU · GS25 · 7-Eleven）", "desc": "收银台 24 小时可购，地铁站内交通卡自动机支持现金充值" }
        ]
      },
      "links": [
        { "label": "WOWPASS 官方点位地图", "url": "https://www.wowpass.io/locations" },
        { "label": "T-money 官方指南", "url": "https://pay.tmoney.co.kr/" },
        { "label": "仁川机场楼层指南", "url": "https://www.airport.kr/ap_ko/1461/subview.do" }
      ]
    },
    {
      "id": 11,
      "category": "convenience",
      "badge": "便利店 · 现金",
      "title": "便利店自助结账、现金使用与垃圾处理提示",
      "summary": "如何使用自助收银机、何时建议带现金以及街头垃圾桶注意事项。",
      "detail": "CU、GS25、7-Eleven 普遍配有自助结账机。准备少量韩元现金便于充值交通卡、逛传统市场或小店。繁华街区公共垃圾桶较少，杯子和包装建议带回住宿或车站处理。",
      "ctaLabel": "查看便利店提示",
      "image": "./images/tip-convenience-cash.png",
      "locationGuide": {
        "heading": "自助结账、现金与垃圾检查点",
        "items": [
          { "tag": "自助结账", "place": "扫码 → 选择支付方式 → 刷卡或现金", "desc": "扫码异常时可请店员协助。" },
          { "tag": "现金 (KRW)", "place": "交通卡充值 · 传统市场 · 小型餐馆", "desc": "取现时注意境外卡手续费与币种选项。" },
          { "tag": "垃圾处理", "place": "热门商圈街头垃圾桶较少", "desc": "随身保留杯子与包装，在住宿或车站丢弃。" }
        ]
      }
    },
    {
      "id": 12,
      "category": "convenience",
      "badge": "行李 · 入住",
      "title": "换乘日行李寄存动线、入住规则与垃圾分类",
      "summary": "移动日寄存行李（车站储物柜、前台）及住宿入住/分类要求。",
      "detail": "入住前或退房后可利用地铁/火车站储物柜或酒店前台寄存。护照、现金和电子设备务必随身携带，并遵守入住/退房时间与垃圾分类规定。",
      "ctaLabel": "查看行李与入住提示",
      "image": "./images/tip-convenience.png",
      "locationGuide": {
        "heading": "行李与住宿注意事项",
        "items": [
          { "tag": "行李寄存", "place": "主要地铁/KTX 站储物柜 · 住宿前台", "desc": "贵重物品切勿放入储物柜。" },
          { "tag": "入住/退房", "place": "常见入住约 15:00 · 退房约 11:00", "desc": "深夜抵达请提前通知酒店或房东。" },
          { "tag": "垃圾分类", "place": "区分一般垃圾 · 可回收物 · 厨余", "desc": "韩屋或民宿请按张贴说明分类。" }
        ]
      }
    },
    {
      "id": 13,
      "category": "korean",
      "badge": "实用韩语",
      "title": "旅行时马上能用的日常韩语短句",
      "summary": "涵盖问候、道歉、点餐、结账、辣度、打包、问洗手间与请人拍照。",
      "detail": "简短礼貌的韩语能让点餐、购物和问路更顺畅。",
      "ctaLabel": "查看短句卡片",
      "image": "./images/tip-korean.png",
      "phraseSheet": {
        "heading": "分场景实用韩语卡",
        "items": [
          { "scene": "问候", "kr": "안녕하세요", "pron": "Annyeonghaseyo", "meaning": "你好（Hello）", "tip": "进店或向店员打招呼的标准礼貌用语。" },
          { "scene": "道歉", "kr": "죄송합니다", "pron": "Joesonghamnida", "meaning": "对不起 / 不好意思（I'm sorry / Excuse me）", "tip": "碰撞或需要致歉时使用。" },
          { "scene": "点餐", "kr": "주문할게요", "pron": "Jumunhalgeyo", "meaning": "我要点餐（I'd like to order）", "tip": "叫店员或开始点餐时很实用。" },
          { "scene": "结账", "kr": "계산해 주세요", "pron": "Gyesanhae juseyo", "meaning": "请结账（Bill / Check, please）", "tip": "到收银台或要求买单时使用。" },
          { "scene": "少辣/不辣", "kr": "맵지 않게 해 주세요", "pron": "Maepji anhge hae juseyo", "meaning": "请不要太辣（Not spicy, please）", "tip": "点汤面、炒年糕时很常用。" },
          { "scene": "打包外带", "kr": "포장해 주세요", "pron": "Pojanghae juseyo", "meaning": "请打包 / 外带（For takeout / Pack this）", "tip": "外带饮品或打包剩菜。" },
          { "scene": "洗手间", "kr": "화장실 어디예요?", "pron": "Hwajangsil eodiyeyo?", "meaning": "洗手间在哪里？（Where is the restroom?）", "tip": "车站、商场和餐厅均可直接提问。" },
          { "scene": "请人拍照", "kr": "사진 찍어 주실 수 있나요?", "pron": "Sajin jjigeo jusil su innayo?", "meaning": "可以帮我拍张照吗？（Could you take a photo?）", "tip": "景点递手机时使用的礼貌表达。" }
        ]
      }
    },
    {
      "id": 3,
      "category": "food",
      "badge": "餐饮 · 文化 · 洗手间",
      "title": "餐厅、咖啡馆、住宿礼仪与洗手间提示",
      "summary": "无小费习惯、部分菜品起订份数、脱鞋文化与门锁密码。",
      "detail": "韩国没有小费习惯；烤肉或锅类有时需 2 人份起订，独自用餐更推荐紫菜包饭、汤饭（国饭）或美食广场。进入韩屋前留意是否脱鞋，部分建筑洗手间密码会印在小票上。",
      "ctaLabel": "查看礼仪与洗手间",
      "image": "./images/tip-food.png",
      "locationGuide": {
        "heading": "餐饮、住宿与洗手间检查点",
        "items": [
          { "tag": "餐饮/单人", "place": "无小费 · 呼叫铃 · 留意 2 份起订", "desc": "单人可选紫菜包饭、国饭、盖饭或美食广场。" },
          { "tag": "咖啡/住宿", "place": "点餐机 · 脱鞋规范", "desc": "确认韩屋或房间入口是否需要脱鞋。" },
          { "tag": "洗手间", "place": "男女标识 · 门锁密码", "desc": "部分大楼密码会印在收据上。" }
        ]
      }
    },
    {
      "id": 14,
      "category": "entry",
      "badge": "入境 · 签证 · 海关",
      "title": "入境检查、签证核对、海关申报与退税指南",
      "summary": "抵达流程、随身携带护照、停留资格核对及海关/Tax-Free 要点。",
      "detail": "出发前核对国籍对应的签证与入境要求，入境后妥善保管护照以便办理退税与酒店入住；过海关时遵守禁限带物品与免税额度。",
      "ctaLabel": "查看入境与海关",
      "image": "./images/tip-entry.png",
      "locationGuide": {
        "heading": "入境、签证与海关基础要点",
        "items": [
          { "tag": "抵达", "place": "边检与护照核验", "desc": "妥善保管护照用于退税与入住。" },
          { "tag": "签证", "place": "提前确认免签、许可或签证", "desc": "订票前核对允许停留期限。" },
          { "tag": "海关与退税", "place": "申报限制物品与免税限额", "desc": "留意动植物及肉类制品规定。" }
        ]
      },
      "links": [
        { "label": "韩国关税厅", "url": "https://www.customs.go.kr/english/main.do" },
        { "label": "HiKorea", "url": "https://www.hikorea.go.kr/" }
      ]
    },
    {
      "id": 4,
      "category": "transport",
      "badge": "机场铁路",
      "title": "仁川机场 → 首尔：AREX 直达快线 vs 普通列车",
      "summary": "从 B1 交通中心对比直达列车与经停站列车的路线。",
      "detail": "直达列车 43 分钟直抵首尔站；普通列车经停金浦机场、弘大入口、DMC 等站点。",
      "ctaLabel": "对比停靠站",
      "image": "./images/tip-arex.png",
      "comparison": {
        "heading": "直达快线 vs 普通列车对比",
        "express": { "title": "直达快线", "tag": "43 分钟 · 直达", "meta": "对号入座 · 橙色", "stops": "仁川 1/2 号航站楼 ↔ 首尔站直达。" },
        "allStop": { "title": "普通列车", "tag": "~66 分钟 · 14 站", "meta": "刷 T-money · 蓝色", "stops": "仁川 1/2 号航站楼、云西、黔岩、桂阳、金浦机场、麻谷渡口、DMC、弘大入口、孔德、首尔站等。" }
      },
      "links": [{ "label": "AREX 官方网站", "url": "https://www.arex.or.kr/" }]
    },
    {
      "id": 5,
      "category": "apps",
      "badge": "翻译与打车",
      "title": "在韩国使用 Papago、Kakao T 与 Uber",
      "summary": "用 Papago 翻译菜单，通过 Kakao T 或 Uber 叫车。",
      "detail": "Papago 拍照翻译适合看韩文菜单；Uber 在韩国接入本地出租车，通常支持海外账号与银行卡。",
      "ctaLabel": "Papago、Kakao T 与 Uber 链接",
      "image": "./images/tip-taxi.png",
      "links": [
        { "label": "Naver Papago", "url": "https://papago.naver.com/" },
        { "label": "Kakao T (Google Play)", "url": "https://play.google.com/store/apps/details?id=com.kakao.taxi" },
        { "label": "Kakao T (App Store)", "url": "https://apps.apple.com/kr/app/%EC%B9%B4%EC%B9%B4%EC%98%A4-t-%ED%83%9D%EC%8B%9C-%EC%84%B8%EC%B0%A8-%EC%A3%BC%EC%B0%A8-%EB%B0%94%EC%9D%B4%ED%81%AC-%ED%95%AD%EA%B3%B5-%ED%80%B5/id981110422" },
        { "label": "Uber Korea", "url": "https://www.uber.com/kr/ko/" }
      ]
    },
    {
      "id": 6,
      "category": "emergency",
      "badge": "24 小时支持",
      "title": "1330 旅游咨询与口译热线",
      "summary": "24 小时免费多语种口译、旅游指引与投诉协助。",
      "detail": "遇到语言障碍或迷路可拨打 1330；紧急情况：报警 112，火警与急救 119。",
      "ctaLabel": "访问韩国旅游网站",
      "image": "./images/tip-1330.png",
      "links": [{ "label": "Visit Korea（多语言）", "url": "https://english.visitkorea.or.kr/" }]
    },
    {
      "id": 7,
      "category": "emergency",
      "badge": "第 1 步 · 机场联网",
      "title": "落地首务：eSIM、实体 SIM 卡或随身 Wi-Fi",
      "summary": "查看仁川到达区 SKT、KT、LG U+ 柜台位置与客服电话。",
      "detail": "1）eSIM 扫码激活，2）实体卡凭护照办理，3）随身 Wi-Fi 出境归还。",
      "ctaLabel": "运营商位置与联系方式",
      "image": "./images/tip-sim.png",
      "locationGuide": {
        "heading": "仁川机场运营商（SKT · KT · LG U+）",
        "items": [
          { "tag": "SK Telecom", "place": "T1 1F 到达（2–3、12–13 号口附近）/ T2 1F", "desc": "漫游支持：+82-2-6343-9000" },
          { "tag": "KT Roaming", "place": "T1 1F 到达（4–5、9–10 号口附近）/ T2 1F", "desc": "漫游支持：+82-2-2190-0901" },
          { "tag": "LG U+", "place": "T1 1F 到达（6–8、10–11 号口附近）/ T2 1F", "desc": "漫游支持：+82-1544-0010" }
        ]
      },
      "links": [
        { "label": "SKT Roaming", "url": "https://www.skroaming.com/" },
        { "label": "KT Roaming", "url": "https://roaming.kt.com/" },
        { "label": "LG U+ Roaming", "url": "https://www.lguplus.com/ib-roaming/eng/pc/main" }
      ]
    },
    {
      "id": 8,
      "category": "transport",
      "badge": "第 2 步 · 机场大巴",
      "title": "仁川机场大巴：线路、车号与站台",
      "summary": "从 1 楼站台直达首尔（明洞、弘大、江南）及各地城市。",
      "detail": "在 1 楼购票后前往对应站台编号，司机协助装卸行李。",
      "ctaLabel": "查看车号与站台",
      "image": "./images/tip-bus.png",
      "locationGuide": {
        "heading": "主要目的地与 T1 1F 站台",
        "items": [
          { "tag": "6001 / 6015", "place": "明洞 · 乙支路 · 东大门", "desc": "T1 1F 5B / 11B" },
          { "tag": "6002", "place": "弘大 · 新村 · 钟路", "desc": "T1 1F 5B" },
          { "tag": "6009 / 6000", "place": "江南 · 林荫道 · COEX", "desc": "T1 1F 4A / 7A" },
          { "tag": "城际大巴", "place": "釜山 · 大邱 · 大田 · 庆州 · 束草", "desc": "T1 1F 11–13 号门附近" }
        ]
      },
      "links": [
        { "label": "仁川机场大巴线路指南", "url": "https://www.airport.kr/ap_ko/1504/subview.do" },
        { "label": "Bustago", "url": "https://www.bustago.or.kr/" }
      ]
    },
    {
      "id": 10,
      "category": "transport",
      "badge": "第 2 步 · 租车",
      "title": "仁川机场租车：预订、柜台与国际驾照（IDP）",
      "summary": "提前预订并在 T1 1F / T2 B1 取车，需携带国际驾照（IDP）原件。",
      "detail": "取车通常需要护照、本国驾照及日内瓦公约纸质 IDP 原件。",
      "ctaLabel": "预订租车",
      "image": "./images/tip-rentcar.png",
      "locationGuide": {
        "heading": "仁川机场租车柜台位置",
        "items": [
          { "tag": "1号航站楼", "place": "1F 到达东侧（13–14 号口附近）", "desc": "Lotte Rent-a-Car 与 SK Rent-a-Car" },
          { "tag": "2号航站楼", "place": "B1 交通中心", "desc": "轨道与巴士乘车区附近柜台" }
        ]
      },
      "links": [
        { "label": "预订租车 (Trip.com)", "url": "https://www.trip.com/t/mloZug29cX2" },
        { "label": "Lotte Rent-a-Car 官网", "url": "https://www.lotterentacar.net/hp/eng/reservation/index.do" },
        { "label": "SK Rent-a-Car 官网", "url": "https://www.skcarrental.com/eng/" }
      ]
    },
    {
      "id": 15,
      "category": "transport",
      "badge": "KTX · 火车预订",
      "title": "预订 KTX 高铁",
      "summary": "首尔站出发热门 KTX 线路（釜山、大田、丽水、全州）与直达预订链接。",
      "detail": "周末与旺季热门班次售罄较快，建议尽早预订。",
      "ctaLabel": "查看 KTX 线路与预订",
      "image": "./images/tip-ktx.png",
      "locationGuide": {
        "heading": "首尔站出发主要 KTX 线路",
        "items": [
          { "tag": "首尔 → 釜山", "place": "京釜线 KTX · ~2 小时 15 分–2 小时 45 分", "desc": "连接海云台、广安里、札嘎其" },
          { "tag": "首尔 → 大田", "place": "京釜线 KTX · ~50 分–1 小时", "desc": "圣心堂一日游或 1 晚 2 日游" },
          { "tag": "首尔 → 丽水世博", "place": "全罗线 KTX · ~3 小时", "desc": "夜海景观与缆车路线" },
          { "tag": "首尔 → 全州", "place": "全罗线 KTX · ~1 小时 40 分–2 小时", "desc": "全州韩屋村与南部市场" }
        ]
      },
      "links": [
        { "label": "预订 KTX 首尔 → 釜山", "url": "https://www.trip.com/t/YLxtatC9cX2" },
        { "label": "预订 KTX 首尔 → 大田", "url": "https://www.trip.com/t/JrxxGgD9cX2" },
        { "label": "预订 KTX 首尔 → 丽水", "url": "https://www.trip.com/t/MLO4XHE9cX2" },
        { "label": "预订 KTX 首尔 → 全州", "url": "https://www.trip.com/t/e9UyDpE9cX2" }
      ]
    }
  ],
  "fx": {
    "title": "实时汇率 → KRW（韩元）",
    "subtitle": "1 单位外币兑韩元参考与快捷换算器",
    "converterLabel": "快速换算 KRW",
    "amountPlaceholder": "输入金额",
    "updatedPrefix": "更新时间：",
    "fallbackNote": "参考汇率",
    "currencies": {
      "USD": "美元 (USD)", "EUR": "欧元 (EUR)", "JPY": "日元 (JPY)", "CNY": "人民币 (CNY)",
      "THB": "泰铢 (THB)", "MXN": "墨西哥比索 (MXN)", "BRL": "巴西雷亚尔 (BRL)",
      "SAR": "沙特里亚尔 (SAR)", "AED": "阿联酋迪拉姆 (AED)", "RUB": "俄罗斯卢布 (RUB)",
      "KZT": "哈萨克斯坦坚戈 (KZT)", "UZS": "乌兹别克斯坦索姆 (UZS)", "MNT": "蒙古图格里克 (MNT)"
    }
  },
  "itineraries": {
    "sectionTitle": "分地区推荐行程",
    "sectionSubtitle": "首尔、釜山、江原道、济州、仁川、京畿北部、京畿东部、京畿南部（龙仁）、全罗道、大田的每日路线与参考车费。",
    "openBtn": "查看每日详情",
    "transitLabel": "公共交通与交通方式",
    "fareLabel": "预估车费",
    "plans": [
      {
        "id": "seoul-4d",
        "badge": "首尔 · 3晚4天",
        "title": "首尔核心 3晚4天经典行程",
        "summary": "涵盖景福宫、北村、仁寺洞、南山/汉江、弘大与明洞。",
        "image": "./images/city-seoul.png",
        "days": [
          { "day": "第 1 天", "title": "抵达仁川 · 交通卡 · 明洞街区", "detail": "电话卡/交通卡 → 进城 → 明洞小吃。", "transit": "AREX 或大巴 (6001, 6015) + 地铁 4 号线", "oneWayFare": "~₩4,750–₩17,000", "image": "./images/seoul-day1-myeongdong.gif" },
          { "day": "第 2 天", "title": "景福宫 · 北村 · 仁寺洞/益善洞", "detail": "宫殿 → 韩屋小巷 → 茶馆与咖啡馆。", "transit": "地铁 3 号线或公交 (109, 171, 272)", "oneWayFare": "~₩1,400–₩1,550", "image": "./images/seoul-day2-gyeongbokgung.gif" },
          { "day": "第 3 天", "title": "弘大氛围 · 汉江或 N 首尔塔", "detail": "逛街与夜景。", "transit": "地铁 2 号线 + 4 号线或南山循环巴士", "oneWayFare": "~₩1,550–₩1,650", "image": "./images/seoul-day3-namsan-hanriver.gif" },
          { "day": "第 4 天", "title": "圣水洞漫步 · 前往机场", "detail": "咖啡与快闪店 → AREX 或大巴。", "transit": "地铁 2 号线 → AREX 或大巴", "oneWayFare": "~₩4,750–₩17,000", "image": "./images/seoul-day4-seongsu.gif" }
        ]
      },
      {
        "id": "busan-3d",
        "badge": "釜山 · 2晚3天",
        "title": "釜山海岸与氛围 2晚3天行程",
        "summary": "海云台 Blue Line Park、甘川文化村、札嘎其与广安里。",
        "image": "./images/city-busan.png",
        "days": [
          { "day": "第 1 天", "title": "前往釜山 · 海云台与 Blue Line Park", "detail": "KTX 或航班 → 海岸列车。", "transit": "KTX + 釜山地铁 2 号线或快线 1003", "oneWayFare": "KTX ~₩54,400 / 市内 ~₩1,500–₩2,100", "image": "./images/busan-day1-haeundae.gif" },
          { "day": "第 2 天", "title": "甘川文化村 · 札嘎其与 BIFF 广场", "detail": "彩色巷弄与海鲜。", "transit": "釜山地铁 1 号线 + 社区巴士", "oneWayFare": "~₩1,500–₩1,600", "image": "./images/busan-day2-gamcheon.gif" },
          { "day": "第 3 天", "title": "广安里海景 · 返程", "detail": "跨海大桥咖啡馆 → 釜山站或金海机场。", "transit": "釜山地铁 2 号线或轻轨", "oneWayFare": "~₩1,500–₩2,100", "image": "./images/busan-day3-gwangalli.gif" }
        ]
      },
      {
        "id": "gangwon-3d",
        "badge": "江原道（束草 · 东海岸）· 2晚3天",
        "title": "束草与东海岸 2晚3天行程",
        "summary": "东海沙滩、束草中央市场、雪岳山与海岸移动。",
        "image": "./images/city-gangwon.png",
        "days": [
          { "day": "第 1 天", "title": "束草海水浴场 · 永郎湖/永琴亭 · 市场", "detail": "海滩漫步与市场小吃。", "transit": "城际大巴 + 7、7-1、9、9-1 路", "oneWayFare": "~₩1,530–₩1,700", "image": "./images/gangwon-day1-sokcho-beach.gif" },
          { "day": "第 2 天", "title": "雪岳山国立公园与东海岸", "detail": "缆车或步道与海岸线移动。", "transit": "7 或 7-1 路公交", "oneWayFare": "~₩1,530–₩2,500", "image": "./images/gangwon-day2-seoraksan.gif" },
          { "day": "第 3 天", "title": "东海晨景 · 返程", "detail": "海景咖啡 → 汽车站。", "transit": "7、7-1 路 → 航站楼/车站", "oneWayFare": "~₩1,530", "image": "./images/gangwon-day3-east-coast-morning.gif" }
        ]
      },
      {
        "id": "jeju-4d",
        "badge": "济州 · 3晚4天",
        "title": "济州自然与海岸 3晚4天行程",
        "summary": "城山日出峰、海岸咖啡、黑猪肉与柑橘甜点。",
        "image": "./images/city-jeju.png",
        "days": [
          { "day": "第 1 天", "title": "抵达济州与海岸漫步", "detail": "机场出发与海边咖啡。", "transit": "200/300 系列或 600、800 路", "oneWayFare": "~₩1,150–₩5,500", "image": "./images/jeju-day1-jeju-coast.gif" },
          { "day": "第 2 天", "title": "城山日出峰与东部", "detail": "城山与涉地可支。", "transit": "111 / 210 系列干线快线", "oneWayFare": "~₩1,150–₩3,000", "image": "./images/jeju-day2-seongsan-ilchulbong.gif" },
          { "day": "第 3 天", "title": "偶来/茶馆与西部日落", "detail": "步道与黑猪肉烤肉。", "transit": "150/250 系列或 600 路", "oneWayFare": "~₩1,150–₩4,500", "image": "./images/jeju-day3-jeju-sunset.gif" },
          { "day": "第 4 天", "title": "东门市场 · 出发", "detail": "伴手礼 → 济州国际机场。", "transit": "市内公交", "oneWayFare": "~₩1,150–₩1,200", "image": "./images/jeju-day4-dongmun-market.gif" }
        ]
      },
      {
        "id": "incheon-ganghwa-1n2d",
        "badge": "仁川 · 1晚2天",
        "title": "仁川（松岛 · 月尾岛）+ 江华 1晚2天",
        "summary": "第 1 天松岛与月尾岛；第 2 天江华岛。",
        "image": "./images/incheon-day1-songdo-chinatown.gif",
        "days": [
          { "day": "第 1 天", "title": "松岛 · 中国城 · 月尾岛", "detail": "滨水区与住宿。", "transit": "地铁 1 号线与公交", "oneWayFare": "~₩1,400–₩18,000", "image": "./images/incheon-day1-songdo-chinatown.gif" },
          { "day": "第 2 天", "title": "传灯寺 · 摩尼山 → 返程", "detail": "寺庙与江华岛路线。", "transit": "巴士或租车/出租车", "oneWayFare": "~₩2,500–₩80,000", "image": "./images/incheon-ganghwa-jeondeungsa-daeungjeon.gif" }
        ]
      },
      {
        "id": "incheon-ganghwa-2n3d",
        "badge": "仁川 · 2晚3天",
        "title": "仁川与江华轻松 2晚3天",
        "summary": "串联松岛、月尾岛与江华的舒缓路线。",
        "image": "./images/incheon-day2-seaside-airport.gif",
        "days": [
          { "day": "第 1 天", "title": "松岛与中国城", "detail": "夜景与入住。", "transit": "地铁与公交", "oneWayFare": "~₩1,400–₩1,650", "image": "./images/incheon-day1-songdo-chinatown.gif" },
          { "day": "第 2 天", "title": "月尾岛 → 传灯寺", "detail": "海岸与江华寺庙。", "transit": "公交或租车", "oneWayFare": "~₩1,500–₩25,000", "image": "./images/incheon-ganghwa-jeondeungsa-daeungjeon.gif" },
          { "day": "第 3 天", "title": "摩尼山 · 返程", "detail": "徒步后接驳机场。", "transit": "出租车/租车 → AREX", "oneWayFare": "~₩1,500–₩80,000", "image": "./images/incheon-ganghwa-manisan.gif" }
        ]
      },
      {
        "id": "gyeonggi-bukbu-2n3d",
        "badge": "京畿北部 · 2晚3天",
        "title": "京畿北部慢游 2晚3天",
        "summary": "高扬、坡州、东豆川与抱川。",
        "image": "./images/gyeonggi-bukbu-haengjusanseong-sunset.gif",
        "days": [
          { "day": "第 1 天", "title": "高扬 · 坡州", "detail": "一山湖水公园与临津阁。", "transit": "轨道/公交或租车", "oneWayFare": "~₩2,000–₩20,000", "image": "./images/gyeonggi-bukbu-haengjusanseong-sunset.gif" },
          { "day": "第 2 天", "title": "坡州 → 东豆川 → 抱川", "detail": "Nijimori Studio 与艺术谷。", "transit": "租车或公交 + 出租车", "oneWayFare": "~₩45,000–₩85,000/天", "image": "./images/pocheon-art-valley.gif" },
          { "day": "第 3 天", "title": "抱川 Terra Fantasia · 返程", "detail": "游览后返回首尔。", "transit": "公交 + 出租车", "oneWayFare": "~₩4,000–₩25,000", "image": "./images/pocheon-terra-fantasia.gif" }
        ]
      },
      {
        "id": "gapyeong-1n2d",
        "badge": "京畿东部 · 加平 1晚2天",
        "title": "加平：南怡岛、露营与树木园 1晚2天",
        "summary": "南怡岛漫步、露营与自然步道。",
        "image": "./images/gyeonggi-dongbu-thumbnail.gif",
        "days": [
          { "day": "第 1 天", "title": "南怡岛 · 露营休息", "detail": "岛内漫步与营地入住。", "transit": "京春线 / ITX + 出租车", "oneWayFare": "~₩2,000–₩85,000", "image": "./images/gapyeong-nami-island.gif" },
          { "day": "第 2 天", "title": "树木园 · 返程", "detail": "步道与咖啡。", "transit": "租车或公交/出租车", "oneWayFare": "~₩2,000–₩85,000", "image": "./images/gapyeong-arboretum-camping.gif" }
        ]
      },
      {
        "id": "gapyeong-2n3d",
        "badge": "京畿东部 · 加平 2晚3天",
        "title": "加平轻松 2晚3天",
        "summary": "南怡岛、树木园与露营体验。",
        "image": "./images/gyeonggi-dongbu-thumbnail.gif",
        "days": [
          { "day": "第 1 天", "title": "南怡岛 · 入住", "detail": "步道与抵达。", "transit": "京春线 / ITX / 租车", "oneWayFare": "~₩2,000–₩85,000", "image": "./images/gapyeong-nami-island.gif" },
          { "day": "第 2 天", "title": "树木园 · 露营", "detail": "自然与营地夜晚。", "transit": "租车或出租车/公交", "oneWayFare": "~₩10,000–₩85,000", "image": "./images/gapyeong-arboretum-camping.gif" },
          { "day": "第 3 天", "title": "晨间咖啡 · 返程", "detail": "经加平站返程。", "transit": "火车或大巴", "oneWayFare": "~₩2,000–₩7,500", "image": "./images/gapyeong-arboretum-camping.gif" }
        ]
      },
      {
        "id": "yangpyeong-1n2d",
        "badge": "京畿东部 · 杨平 1晚2天",
        "title": "杨平：八堂骑行道与民宿 1晚2天",
        "summary": "滨水骑行与民宿入住。",
        "image": "./images/gyeonggi-dongbu-thumbnail.gif",
        "days": [
          { "day": "第 1 天", "title": "骑行路线 · 入住民宿", "detail": "江畔骑行与休息。", "transit": "京义中央线 / KTX", "oneWayFare": "~₩2,000–₩22,000", "image": "./images/yangpyeong-paldang-bike.gif" },
          { "day": "第 2 天", "title": "晨间咖啡 · 返程", "detail": "退房后返回。", "transit": "火车、公交或出租车", "oneWayFare": "~₩2,000–₩22,000", "image": "./images/yangpyeong-paldang-bike.gif" }
        ]
      },
      {
        "id": "yongin-1n2d",
        "badge": "京畿南部 · 龙仁 1晚2天",
        "title": "龙仁：韩国民俗村与爱宝乐园 1晚2天行程",
        "summary": "龙仁专属 1 晚 2 日行程，将传统韩屋与民俗演出同爱宝乐园全天游玩结合。",
        "image": "./images/yongin-thumbnai.png",
        "days": [
          { "day": "第 1 天", "title": "韩国民俗村 · 入住酒店", "detail": "逛朝鲜时代街巷与民俗表演，随后在器兴或爱宝乐园附近入住。", "transit": "盆唐线 + 上葛站接驳公交或出租车", "oneWayFare": "~₩1,800–₩3,500", "image": "./images/yongin-day1-folk-village.gif" },
          { "day": "第 2 天", "title": "爱宝乐园全天游玩 · 返程", "detail": "体验游乐设施、花园与巡游后再返回。", "transit": "EverLine 轻轨 + 盆唐线/大巴", "oneWayFare": "~₩2,000–₩4,200", "image": "./images/yongin-day2-everland.gif" }
        ]
      },
      {
        "id": "jeolla-3d",
        "badge": "全罗道（全州）· 2晚3天",
        "title": "全州韩屋村与全罗美食 2晚3天",
        "summary": "韩屋村、庆基殿与南部市场。",
        "image": "./images/city-jeolla.png",
        "days": [
          { "day": "第 1 天", "title": "韩屋村与拌饭", "detail": "小巷与地方菜。", "transit": "119 或 79 路公交", "oneWayFare": "~₩1,650–₩1,700", "image": "./images/jeolla-day1-jeonju-hanok.gif" },
          { "day": "第 2 天", "title": "庆基殿 · 夜市", "detail": "梧木台与南部市场。", "transit": "公交或出租车", "oneWayFare": "~₩1,650–₩8,000", "image": "./images/jeolla-day2-nambu-night-market.gif" },
          { "day": "第 3 天", "title": "传统茶馆 · 返程", "detail": "美食收尾。", "transit": "79、119 路公交", "oneWayFare": "~₩1,650", "image": "./images/jeolla-day3-hanok-tea.gif" }
        ]
      },
      {
        "id": "daejeon-2d",
        "badge": "大田 · 1晚2天",
        "title": "圣心堂与大田老城 1晚2天",
        "summary": "圣心堂面包、中央市场与大清湖。",
        "image": "./images/city-daejeon.png",
        "days": [
          { "day": "第 1 天", "title": "圣心堂与中央市场", "detail": "刀削面或辣炒豆腐。", "transit": "地铁 1 号线或公交", "oneWayFare": "~₩1,400–₩1,550", "image": "./images/daejeon-day1-sungsimdang.gif" },
          { "day": "第 2 天", "title": "公园 / 大清湖 · 返程", "detail": "散步与返程。", "transit": "公交与 1 号线", "oneWayFare": "~₩1,400–₩1,550", "image": "./images/daejeon-day2-daecheongho.gif" }
        ]
      }
    ]
  },
  "destinations": {
    "sectionTitle": "分地区行程",
    "sectionSubtitle": "查看首尔、釜山、江原道、济州、仁川、京畿北部、京畿东部、京畿南部（龙仁）、全罗道与大田行程。",
    "spots": []
  },
  "budget": {
    "sectionTitle": "韩国物价 · 各市出租车起步价与预算计算器",
    "sectionSubtitle": "选择天数、每日消费档位与机场接送方式估算预算。",
    "daysLabel": "行程天数（天）",
    "styleLabel": "每日消费档位",
    "transferLabel": "机场接送（往返）",
    "currencyLabel": "换算币种",
    "styles": {
      "budget": { "label": "经济型", "perDayKrw": 85000, "desc": "小吃、地铁与公交为主" },
      "standard": { "label": "均衡型", "perDayKrw": 155000, "desc": "餐厅、咖啡与门票" },
      "comfort": { "label": "舒适型", "perDayKrw": 260000, "desc": "烤肉、购物与打车" }
    },
    "transfers": {
      "allstop": { "label": "AREX 普通列车（往返）", "krw": 9500 },
      "express": { "label": "AREX 直达快线（往返）", "krw": 22000 },
      "bus": { "label": "机场大巴（往返）", "krw": 34000 }
    },
    "estimatedTotalKrw": "预估总预算 (KRW)",
    "perDayAvg": "每日餐费、交通与游玩",
    "transferCostLabel": "机场往返接送",
    "priceBenchmarksTitle": "当地参考物价",
    "benchmarks": [
      { "item": "地铁 / 公交起步价", "price": "~₩1,400–₩1,550" },
      { "item": "紫菜包饭 / 小吃 / 简餐", "price": "₩8,000–₩13,000" },
      { "item": "整只炸鸡", "price": "₩18,000–₩24,000" },
      { "item": "美式 / 拿铁", "price": "₩4,500–₩6,500" },
      { "item": "五花肉 / 烤肉（人均）", "price": "₩18,000–₩30,000" }
    ],
    "taxiSectionTitle": "各城市中型出租车起步价（参考）",
    "taxiNote": "参考标准起步价。",
    "taxiFares": [
      { "region": "首尔 · 仁川 · 釜山", "fare": "₩4,800" },
      { "region": "大邱", "fare": "₩4,500" },
      { "region": "大田 · 光州 · 济州 · 江原 · 全罗", "fare": "₩4,000–₩4,800" }
    ]
  }
};
