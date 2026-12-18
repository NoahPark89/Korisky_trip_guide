window.travelData = window.travelData || {};
var travelData = window.travelData;
travelData["zh"] = {
  "badge": "首次前往韩国旅行指南",
  "heroTitle": "感受韩国的活力脉动",
  "heroSubtitle": "面向首次到访韩国旅客的必备应用、交通、文化与实用生存指南。",
  "searchPlaceholder": "搜索攻略（如：地铁、便利店、基础韩语、洗手间、海关）...",
  "readMore": "查看详情",
  "footer": "© 2026 Korisky Trip Guide. 韩国个人旅行指南网站。",
  "footerCopyright": "All rights reserved. 本站内容及旅行指南受版权保护。",
  "footerInquiryLabel": "赞助与合作咨询：",
  "navTips": "旅行贴士",
  "navPlanner": "汇率 · 行程 · 预算",
  "navDestinations": "按地区推荐行程",
  "categories": [
    {
      "id": "all",
      "name": "全部"
    },
    {
      "id": "apps",
      "name": "必备应用"
    },
    {
      "id": "transport",
      "name": "交通与支付"
    },
    {
      "id": "convenience",
      "name": "便利设施"
    },
    {
      "id": "korean",
      "name": "实用韩语"
    },
    {
      "id": "food",
      "name": "美食与文化"
    },
    {
      "id": "entry",
      "name": "入境/签证/海关"
    },
    {
      "id": "emergency",
      "name": "紧急与通信"
    }
  ],
  "tips": [
    {
      "id": 1,
      "category": "apps",
      "badge": "必备",
      "title": "使用 Naver Map 或 KakaoMap 代替 Google 地图",
      "summary": "受相关法规限制，Google 地图在韩国的步行及导航路线规划功能有限。",
      "detail": "建议在出发前安装 Naver Map 或 KakaoMap。支持外文界面，并提供实时地铁到站信息和便捷换乘出口指引。",
      "ctaLabel": "查看地图链接",
      "image": "./images/tip-map.png",
      "links": [
        {
          "label": "打开 Naver Map",
          "url": "https://map.naver.com/"
        },
        {
          "label": "打开 KakaoMap",
          "url": "https://map.kakao.com/"
        }
      ]
    },
    {
      "id": 2,
      "category": "transport",
      "badge": "交通卡",
      "title": "机场购买与领取 T-money 及 WOWPASS 位置指南",
      "summary": "一张卡搞定地铁、公交与便利店支付！提前确认机场内购买与发卡位置。",
      "detail": "可在机场 1 楼到达大厅及地下 1 层便利店（CU、GS25、7-Eleven）购买 T-money 并用现金充值；如需结合外币兑换与交通卡功能，可使用 WOWPASS 自助机。",
      "ctaLabel": "查看位置指南",
      "image": "./images/tip-tmoney.png",
      "locationGuide": {
        "heading": "仁川机场各楼层购买与发卡位置",
        "items": [
          {
            "tag": "WOWPASS T1",
            "place": "1号航站楼 · B1 机场铁路检票口前 & 1F 到达大厅",
            "desc": "普通列车检票口附近及 1 楼 7–8 号门一带的橙色自助机"
          },
          {
            "tag": "WOWPASS T2",
            "place": "2号航站楼 · B1 交通中心",
            "desc": "位于机场铁路检票口对面的交通中心内"
          },
          {
            "tag": "T-money",
            "place": "1F 到达大厅及 B1 便利店（CU · GS25 · 7-Eleven）",
            "desc": "收银台可全天购买，也可在地铁站内交通卡自助机用现金充值"
          }
        ]
      },
      "links": [
        {
          "label": "WOWPASS 官方网点地图",
          "url": "https://www.wowpass.io/locations"
        },
        {
          "label": "T-money 官方说明",
          "url": "https://pay.tmoney.co.kr/"
        },
        {
          "label": "仁川机场楼层指南",
          "url": "https://www.airport.kr/ap_ko/1461/subview.do"
        }
      ]
    },
    {
      "id": 11,
      "category": "convenience",
      "badge": "便利店 · 现金",
      "title": "便利店自助结账、现金使用与垃圾处理提示",
      "summary": "整理市区便利店自助结账步骤、常用现金场景及街头垃圾桶注意事项。",
      "detail": "CU、GS25、7-Eleven 等门店常见自助结账机，扫描商品条码后按屏幕提示刷卡或投币即可。充值交通卡或逛传统市场、小店时携带少量韩元现金更方便；市区街边垃圾桶较少，饮品杯与包装建议带回住宿或车站垃圾桶投放。",
      "ctaLabel": "查看便利店提示",
      "image": "./images/tip-convenience-cash.png",
      "locationGuide": {
        "heading": "便利店自助结账、现金与垃圾处理要点",
        "items": [
          {
            "tag": "自助结账",
            "place": "扫描条码 → 选择支付方式 → 刷卡/现金支付",
            "desc": "若识别异常或操作不熟，可随时请店员协助。"
          },
          {
            "tag": "现金场景",
            "place": "交通卡充值 · 传统市场 · 小型餐馆",
            "desc": "使用 ATM 取现时请留意境外卡手续费及币种结算选项。"
          },
          {
            "tag": "垃圾处理",
            "place": "繁华街区路边垃圾桶较少",
            "desc": "杯子和包装请随身携带，在住宿处或地铁站内垃圾桶分类丢弃。"
          }
        ]
      }
    },
    {
      "id": 12,
      "category": "convenience",
      "badge": "行李寄存 · 入住",
      "title": "行李寄存路线与住宿入住及垃圾分类提示",
      "summary": "介绍换乘日行李寄存方式（车站寄存柜、酒店前台）及入住退房规范。",
      "detail": "入住前或退房后可利用主要地铁站、火车站寄存柜或酒店前台寄存大件行李。护照、现金、电子设备等贵重物品请随身携带，并注意遵守住宿入住/退房时间与垃圾分类要求。",
      "ctaLabel": "查看寄存与入住提示",
      "image": "./images/tip-convenience.png",
      "locationGuide": {
        "heading": "行李寄存与住宿使用检查点",
        "items": [
          {
            "tag": "行李寄存",
            "place": "主要地铁/KTX 车站寄存柜 · 住宿前台",
            "desc": "贵重物品请勿存入寄存柜，务必随身保管。"
          },
          {
            "tag": "入住/退房",
            "place": "通常 15:00 左右入住 · 11:00 左右退房",
            "desc": "若预计深夜抵达，请提前通知酒店或房东。"
          },
          {
            "tag": "垃圾分类",
            "place": "区分普通垃圾 · 可回收物 · 厨余垃圾",
            "desc": "入住韩屋或民宿时，请按现场说明进行垃圾分类。"
          }
        ]
      }
    },
    {
      "id": 13,
      "category": "korean",
      "badge": "实用韩语",
      "title": "旅途中随时可用的基础韩语短句",
      "summary": "涵盖问候、致歉、点餐、结账、调辣度、打包、问洗手间和请人拍照等高频表达。",
      "detail": "简短礼貌的韩语问候与请求，能让点餐、购物和问路过程更加顺畅。",
      "ctaLabel": "查看短句卡片",
      "image": "./images/tip-korean.png",
      "phraseSheet": {
        "heading": "分场景基础韩语短句卡",
        "items": [
          {
            "scene": "日常问候",
            "kr": "안녕하세요",
            "pron": "Annyeonghaseyo",
            "meaning": "你好（Hello）",
            "tip": "进店或与店员、当地人打招呼时最通用的礼貌问候。"
          },
          {
            "scene": "表示歉意",
            "kr": "죄송합니다",
            "pron": "Joesonghamnida",
            "meaning": "对不起 / 不好意思（I'm sorry / Excuse me）",
            "tip": "不小心碰撞、挡道或需要致歉时使用的礼貌表达。"
          },
          {
            "scene": "准备点餐",
            "kr": "주문할게요",
            "pron": "Jumunhalgeyo",
            "meaning": "我要点餐（I'd like to order）",
            "tip": "在餐厅或咖啡馆呼叫店员或开始点餐时很实用。"
          },
          {
            "scene": "请求结账",
            "kr": "계산해 주세요",
            "pron": "Gyesanhae juseyo",
            "meaning": "请结账（Bill / Check, please）",
            "tip": "前往柜台或请店员结账时可以直接使用。"
          },
          {
            "scene": "减少辣度",
            "kr": "맵지 않게 해 주세요",
            "pron": "Maepji anhge hae juseyo",
            "meaning": "请不要太辣（Not spicy, please）",
            "tip": "点汤面、炒年糕或酱料菜品时，想降低辣度时使用。"
          },
          {
            "scene": "请求打包",
            "kr": "포장해 주세요",
            "pron": "Pojanghae juseyo",
            "meaning": "请打包 / 外带（For takeout / Pack this）",
            "tip": "需要外带饮品、甜点或打包剩余食物时使用。"
          },
          {
            "scene": "询问洗手间",
            "kr": "화장실 어디예요?",
            "pron": "Hwajangsil eodiyeyo?",
            "meaning": "洗手间在哪里？（Where is the restroom?）",
            "tip": "在车站、商场或餐厅寻找洗手间时马上能派上用场。"
          },
          {
            "scene": "请人拍照",
            "kr": "사진 찍어 주실 수 있나요?",
            "pron": "Sajin jjigeo jusil su innayo?",
            "meaning": "可以帮我拍张照吗？（Could you take a photo?）",
            "tip": "在景点递出手机或相机请人帮忙拍照时的礼貌说法。"
          }
        ]
      }
    },
    {
      "id": 3,
      "category": "food",
      "badge": "餐饮 · 礼仪 · 洗手间",
      "title": "餐厅、咖啡馆、住宿礼仪与洗手间提示",
      "summary": "无小费习惯、单人用餐点餐规则、脱鞋礼仪及商场洗手间密码提示。",
      "detail": "韩国餐厅通常没有小费习惯，部分小菜可通过呼叫铃或自助区取用。烤肉、锅类常有两人份起点的要求，独自用餐选择紫菜包饭/粉面、汤饭、盖饭或美食广场更轻松。进入韩屋或部分住宿/空间前请注意是否需要脱鞋；部分商业建筑洗手间门锁需要密码，有时印在小票上。",
      "ctaLabel": "查看礼仪与洗手间",
      "image": "./images/tip-food.png",
      "locationGuide": {
        "heading": "餐饮、住宿及洗手间检查点",
        "items": [
          {
            "tag": "餐厅/单人餐",
            "place": "无小费 · 呼叫铃 · 留意 2 人份起订菜品",
            "desc": "单人用餐推荐紫菜包饭/小吃、汤饭、刀削面、盖饭或美食广场。"
          },
          {
            "tag": "咖啡馆/住宿",
            "place": "自助点餐机 · 营业时长 · 脱鞋礼仪",
            "desc": "进入韩屋、炕铺空间或住宿玄关前请确认是否需要脱鞋。"
          },
          {
            "tag": "洗手间",
            "place": "分男女标识 · 建筑门禁密码 · 备品确认",
            "desc": "部分商铺洗手间密码会写在消费小票上。"
          }
        ]
      }
    },
    {
      "id": 14,
      "category": "entry",
      "badge": "入境 · 签证 · 海关",
      "title": "入境检查点、签证确认与海关、免税说明",
      "summary": "汇总入境手续、随身携带护照、停留资格核对及海关申报与退税要点。",
      "detail": "出发前请确认国籍对应的签证及入境要求，入境后办理免税购物（Tax-Free）或住宿登记时也需妥善保管并出示护照。通过海关时请遵守违禁品规定、申报要求及免税额度。",
      "ctaLabel": "查看入境与海关说明",
      "image": "./images/tip-entry.png",
      "locationGuide": {
        "heading": "入境、签证与海关基础检查点",
        "items": [
          {
            "tag": "入境手续",
            "place": "边检通关 & 身份/护照核验",
            "desc": "退税及酒店入住等环节均需核对护照，请妥善保管。"
          },
          {
            "tag": "签证确认",
            "place": "提前核实免签/电子许可/签证条件",
            "desc": "订票前请确认允许停留的资格类型与期限。"
          },
          {
            "tag": "海关与免税",
            "place": "遵守限制物品申报与免税限额",
            "desc": "动植物、肉类制品等限制携带物品及申报标准请提前核对。"
          }
        ]
      },
      "links": [
        {
          "label": "韩国关税厅（Korea Customs）",
          "url": "https://www.customs.go.kr/english/main.do"
        },
        {
          "label": "HiKorea 官网",
          "url": "https://www.hikorea.go.kr/"
        }
      ]
    },
    {
      "id": 4,
      "category": "transport",
      "badge": "机场铁路",
      "title": "仁川机场 → 首尔市区：AREX 直达列车 vs 普通列车",
      "summary": "在 B1 交通中心对比直达列车与普通列车的运行时间与停靠站点。",
      "detail": "沿地下 1 层交通中心（Airport Railroad）标识前往乘车。直达列车直达首尔站约 43 分钟；普通列车停靠金浦机场、弘大入口、数码媒体城（DMC）等站点。",
      "ctaLabel": "对比停靠站点",
      "image": "./images/tip-arex.png",
      "comparison": {
        "heading": "直达列车 vs 普通列车对比",
        "express": {
          "title": "直达列车（Express）",
          "tag": "43 分钟 · 直达",
          "meta": "对号入座 · 橙色标识",
          "stops": "停靠站：仁川机场 1/2 号航站楼 ↔ 首尔站直达（中途不停站）。"
        },
        "allStop": {
          "title": "普通列车（All-Stop）",
          "tag": "约 66 分钟 · 14 站",
          "meta": "刷 T-money 乘车 · 蓝色标识",
          "stops": "停靠站：仁川机场 1/2 号航站楼、云西、黔岩、桂阳、金浦机场、麻谷渡口、数码媒体城（DMC）、弘大入口、孔德、首尔站等。"
        }
      },
      "links": [
        {
          "label": "机场铁路 AREX 官网",
          "url": "https://www.arex.or.kr/"
        }
      ]
    },
    {
      "id": 5,
      "category": "apps",
      "badge": "翻译与打车",
      "title": "使用 Papago、Kakao T 与 Uber 叫车",
      "summary": "用 Papago 翻译菜单，并通过 Kakao T 或支持海外账号/银行卡的 Uber 叫车。",
      "detail": "遇到韩文菜单可用 Papago 的拍照/图片翻译直接查看。在韩国，Uber 已与本地出租车服务接入，游客也可使用海外账号与绑定银行卡叫车。",
      "ctaLabel": "查看应用链接",
      "image": "./images/tip-taxi.png",
      "links": [
        {
          "label": "Naver Papago 翻译",
          "url": "https://papago.naver.com/"
        },
        {
          "label": "Kakao T（Google Play）",
          "url": "https://play.google.com/store/apps/details?id=com.kakao.taxi"
        },
        {
          "label": "Kakao T（App Store）",
          "url": "https://apps.apple.com/kr/app/%EC%B9%B4%EC%B9%B4%EC%98%A4-t-%ED%83%9D%EC%8B%9C-%EC%84%B8%EC%B0%A8-%EC%A3%BC%EC%B0%A8-%EB%B0%94%EC%9D%B4%ED%81%AC-%ED%95%AD%EA%B3%B5-%ED%80%B5/id981110422"
        },
        {
          "label": "Uber Korea 官网",
          "url": "https://www.uber.com/kr/ko/"
        }
      ]
    },
    {
      "id": 6,
      "category": "emergency",
      "badge": "24 小时热线",
      "title": "善用 1330 旅游咨询与翻译热线",
      "summary": "提供 24 小时多语种旅游咨询、翻译协助与服务投诉指引。",
      "detail": "遇到语言沟通困难或迷路时，在韩国可直接拨打 1330。紧急报警请拨打 112，火警与急救请拨打 119。",
      "ctaLabel": "访问旅游局网站",
      "image": "./images/tip-1330.png",
      "links": [
        {
          "label": "韩国旅游发展局（多语种）",
          "url": "https://english.visitkorea.or.kr/"
        }
      ]
    },
    {
      "id": 7,
      "category": "emergency",
      "badge": "第一步 · 机场通信",
      "title": "抵达第一步：eSIM、实体 SIM 卡与随身 Wi-Fi",
      "summary": "查看仁川机场到达大厅 SKT、KT、LG U+ 柜台位置与客服联系方式。",
      "detail": "1）eSIM：行前线上购买，连上机场 Wi-Fi 扫描二维码开通。2）实体 SIM 卡：在到达大厅 SKT、KT、LG U+ 柜台出示护照办理。3）随身 Wi-Fi：适合多人同行，离境时归还。",
      "ctaLabel": "查看运营商位置与电话",
      "image": "./images/tip-sim.png",
      "locationGuide": {
        "heading": "仁川机场三大运营商（SKT · KT · LG U+）位置与热线",
        "items": [
          {
            "tag": "SK Telecom",
            "place": "T1 1F 到达大厅（2–3 号、12–13 号出口附近）/ T2 1F",
            "desc": "漫游客服电话：+82-2-6343-9000"
          },
          {
            "tag": "KT 漫游",
            "place": "T1 1F 到达大厅（4–5 号、9–10 号出口附近）/ T2 1F",
            "desc": "漫游客服电话：+82-2-2190-0901"
          },
          {
            "tag": "LG U+",
            "place": "T1 1F 到达大厅（6–8 号、10–11 号出口附近）/ T2 1F",
            "desc": "漫游客服电话：+82-1544-0010"
          }
        ]
      },
      "links": [
        {
          "label": "SKT 漫游",
          "url": "https://www.skroaming.com/"
        },
        {
          "label": "KT 漫游",
          "url": "https://roaming.kt.com/"
        },
        {
          "label": "LG U+ 漫游",
          "url": "https://www.lguplus.com/ib-roaming/eng/pc/main"
        }
      ]
    },
    {
      "id": 8,
      "category": "transport",
      "badge": "第二步 · 机场大巴",
      "title": "仁川机场大巴：前往首尔核心商圈与各地路线、站台",
      "summary": "从 1 楼到达区站台直达首尔明洞、弘大、江南及全国多个城市。",
      "detail": "在 1 楼到达大厅内售票处或室外自助售票机购买目的地车票后，前往对应站台候车，司机可协助将行李放入行李舱。",
      "ctaLabel": "查看巴士线路与站台",
      "image": "./images/tip-bus.png",
      "locationGuide": {
        "heading": "主要方向巴士编号与 1 号航站楼 1F 站台",
        "items": [
          {
            "tag": "6001 / 6015 路",
            "place": "首尔明洞 · 乙支路 · 东大门方向",
            "desc": "T1 1F 5B / 11B 站台 · 约每 15–20 分钟一班"
          },
          {
            "tag": "6002 路",
            "place": "首尔弘大入口 · 新村 · 钟路方向",
            "desc": "T1 1F 5B 站台 · 直达弘大商圈"
          },
          {
            "tag": "6009 / 6000 路",
            "place": "首尔江南站 · 林荫道 · COEX 方向",
            "desc": "T1 1F 4A / 7A 站台 · 经由奥林匹克大路"
          },
          {
            "tag": "城际/市外大巴",
            "place": "釜山 · 大邱 · 大田 · 庆州 · 束草等城市",
            "desc": "T1 1F 11–13 号门站台（建议提前购票对号）"
          }
        ]
      },
      "links": [
        {
          "label": "仁川机场大巴线路与站台查询",
          "url": "https://www.airport.kr/ap_ko/1504/subview.do"
        },
        {
          "label": "城际大巴查询（Bustago）",
          "url": "https://www.bustago.or.kr/"
        }
      ]
    },
    {
      "id": 10,
      "category": "transport",
      "badge": "第二步 · 租车",
      "title": "仁川机场租车：柜台位置、官网与国际驾照要求",
      "summary": "可在 T1 1 楼及 T2 B1 柜台取车！需携带实体国际驾驶执照（IDP）。",
      "detail": "取车时通常需同时出示“护照 + 本国驾驶执照 + 符合《日内瓦道路交通公约》的实体国际驾驶执照（IDP）”，电子凭证或复印件通常不被认可。",
      "ctaLabel": "查看租车柜台与预约",
      "image": "./images/tip-rentcar.png",
      "locationGuide": {
        "heading": "仁川机场租车柜台位置",
        "items": [
          {
            "tag": "1号航站楼",
            "place": "1F 到达大厅东侧（13–14 号门附近）",
            "desc": "乐天租车（Lotte Rent-a-Car）、SK 租车机场柜台区域"
          },
          {
            "tag": "2号航站楼",
            "place": "B1 交通中心（东侧/西侧大厅附近）",
            "desc": "靠近铁路与大巴乘车区的租车服务柜台"
          }
        ]
      },
      "links": [
        {
          "label": "乐天租车官网",
          "url": "https://www.lotterentacar.net/hp/eng/reservation/index.do"
        },
        {
          "label": "SK 租车官网",
          "url": "https://www.skcarrental.com/eng/"
        }
      ]
    }
  ],
  "fx": {
    "title": "实时汇率 → KRW（韩元）",
    "subtitle": "按 1 单位外币折算韩元参考及快速换算器",
    "converterLabel": "韩元快速换算器",
    "amountPlaceholder": "输入金额",
    "updatedPrefix": "更新时间：",
    "fallbackNote": "参考汇率（网络延迟时使用备用值）",
    "currencies": {
      "USD": "美元 (USD)",
      "EUR": "欧元 (EUR)",
      "JPY": "日元 (JPY)",
      "CNY": "人民币 (CNY)",
      "THB": "泰铢 (THB)",
      "MXN": "墨西哥比索 (MXN)",
      "BRL": "巴西雷亚尔 (BRL)",
      "SAR": "沙特里亚尔 (SAR)",
      "AED": "阿联酋迪拉姆 (AED)",
      "RUB": "俄罗斯卢布 (RUB)",
      "KZT": "哈萨克斯坦坚戈 (KZT)",
      "UZS": "乌兹别克斯坦索姆 (UZS)",
      "MNT": "蒙古图格里克 (MNT)"
    }
  },
  "itineraries": {
    "sectionTitle": "按地区推荐行程",
    "sectionSubtitle": "涵盖首尔、釜山、江原道（束草·东海岸）、济州岛、仁川（松岛·月尾岛·江华岛）、京畿北部、京畿东部（加平·杨平）、京畿南部（龙仁）、全罗道（全州韩屋村·美食）、大田（圣心堂）的每日交通与参考费用。",
    "openBtn": "查看每日详情",
    "transitLabel": "公共交通与出行方式",
    "fareLabel": "参考费用",
    "plans": [
      {
        "id": "seoul-4d",
        "badge": "首尔 · 3晚4天",
        "title": "首尔经典 3 晚 4 天精华行程",
        "summary": "串联景福宫、北村韩屋村、仁寺洞、南山/汉江风光、弘大潮流街区与明洞美食的基础路线。",
        "image": "./images/city-seoul.png",
        "days": [
          {
            "day": "第 1 天",
            "title": "抵达仁川机场 · 交通卡 · 明洞街区",
            "detail": "抵达机场 → 准备 SIM 卡/eSIM 与交通卡 → 搭乘机场铁路或机场大巴前往首尔 → 逛明洞美食街。",
            "transit": "机场铁路（AREX）普通列车或机场大巴（6001、6015 路）+ 地铁 4 号线明洞站",
            "oneWayFare": "机场铁路+地铁约 ₩4,750 / 机场大巴约 ₩17,000",
            "image": "./images/seoul-day1-myeongdong.gif"
          },
          {
            "day": "第 2 天",
            "title": "景福宫 · 北村韩屋村 · 仁寺洞/益善洞",
            "detail": "上午参观景福宫 → 漫步北村韩屋小巷并在益善洞喝咖啡 → 逛仁寺洞茶馆与文创小店。",
            "transit": "地铁 3 号线（景福宫站、安国站）或首尔市内公交（109、171、272 路）",
            "oneWayFare": "约 ₩1,400–₩1,550",
            "image": "./images/seoul-day2-gyeongbokgung.gif"
          },
          {
            "day": "第 3 天",
            "title": "弘大青春街区 · 汉江或 N 首尔塔",
            "detail": "逛弘大小店与餐厅 → 汉江公园散步或欣赏 N 首尔塔夜景。",
            "transit": "地铁 2 号线（弘大入口站）+ 4 号线（明洞站）或南山循环巴士（01A、01B 路）",
            "oneWayFare": "约 ₩1,550–₩1,650",
            "image": "./images/seoul-day3-namsan-hanriver.gif"
          },
          {
            "day": "第 4 天",
            "title": "圣水洞漫步 · 前往机场返程",
            "detail": "体验圣水洞咖啡馆与快闪店后，搭乘机场铁路或机场大巴前往仁川机场。",
            "transit": "地铁 2 号线（圣水站）→ 机场铁路（AREX）或机场大巴",
            "oneWayFare": "约 ₩4,750–₩17,000",
            "image": "./images/seoul-day4-seongsu.gif"
          }
        ]
      },
      {
        "id": "busan-3d",
        "badge": "釜山 · 2晚3天",
        "title": "釜山海景与氛围 2 晚 3 天行程",
        "summary": "涵盖海云台蓝线公园海岸列车、甘川文化村、札嘎其市场海鲜与广安里夜景的路线。",
        "image": "./images/city-busan.png",
        "days": [
          {
            "day": "第 1 天",
            "title": "前往釜山 · 海云台与蓝线公园",
            "detail": "搭乘 KTX 或航班抵达釜山 → 体验尾浦至青沙浦海岸列车并漫步海云台。",
            "transit": "KTX（首尔站→釜山站）+ 釜山地铁 2 号线（海云台站）或快线公交（1003 路）",
            "oneWayFare": "KTX 普通席单程约 ₩54,400 / 市内地铁与公交约 ₩1,500–₩2,100",
            "image": "./images/busan-day1-haeundae.gif"
          },
          {
            "day": "第 2 天",
            "title": "甘川文化村 · 札嘎其市场与 BIFF 广场",
            "detail": "探索色彩丰富的甘川文化村巷弄 → 品尝札嘎其市场海鲜及南浦洞小吃。",
            "transit": "釜山地铁 1 号线（札嘎其站）+ 社区小巴（沙下 1-1、西区 2、2-2 路）",
            "oneWayFare": "约 ₩1,500–₩1,600",
            "image": "./images/busan-day2-gamcheon.gif"
          },
          {
            "day": "第 3 天",
            "title": "广安里海景 · 返程与离境",
            "detail": "在可眺望广安大桥的海边咖啡馆休息 → 前往釜山站搭乘 KTX 或前往金海机场。",
            "transit": "釜山地铁 2 号线（广安站）或釜山-金海轻轨",
            "oneWayFare": "约 ₩1,500–₩2,100",
            "image": "./images/busan-day3-gwangalli.gif"
          }
        ]
      },
      {
        "id": "gangwon-3d",
        "badge": "江原道（束草·东海岸） · 2晚3天",
        "title": "江原道束草与东海岸 2 晚 3 天行程",
        "summary": "畅游东海岸海景、束草中央市场、雪岳山风光与沿海路线的江原道行程。",
        "image": "./images/city-gangwon.png",
        "days": [
          {
            "day": "第 1 天",
            "title": "束草海滩 · 永郎湖/永金亭 · 束草中央市场",
            "detail": "在开阔的东海岸束草海滩散步 → 眺望永金亭海景 → 逛束草中央市场品尝炸鸡块与墨鱼米肠。",
            "transit": "搭乘城际/高速大巴前往束草 + 束草市内公交（7、7-1、9、9-1 路）",
            "oneWayFare": "束草市内公交刷卡约 ₩1,530（投币 ₩1,700）",
            "image": "./images/gangwon-day1-sokcho-beach.gif"
          },
          {
            "day": "第 2 天",
            "title": "雪岳山国立公园与东海岸沿海移动",
            "detail": "体验雪岳山权金城缆车或山林步道 → 沿东海岸线路移动。",
            "transit": "束草市内公交（7 路或 7-1 路往雪岳山·东海岸方向）",
            "oneWayFare": "约 ₩1,530–₩2,500",
            "image": "./images/gangwon-day2-seoraksan.gif"
          },
          {
            "day": "第 3 天",
            "title": "东海晨景散步 · 返程",
            "detail": "在东海岸海景咖啡馆享受悠闲早晨 → 前往客运站返程。",
            "transit": "束草市内公交（7、7-1 路）→ 束草城际/高速客运站",
            "oneWayFare": "刷卡约 ₩1,530",
            "image": "./images/gangwon-day3-east-coast-morning.gif"
          }
        ]
      },
      {
        "id": "jeju-4d",
        "badge": "济州岛 · 3晚4天",
        "title": "济州岛自然与海岸 3 晚 4 天行程",
        "summary": "涵盖城山日出峰、偶来/山岳与海边咖啡馆、黑猪肉与柑橘甜点的济州核心路线。",
        "image": "./images/city-jeju.png",
        "days": [
          {
            "day": "第 1 天",
            "title": "抵达济州 · 海岸漫步",
            "detail": "抵达济州国际机场 → 逛海边咖啡馆并欣赏海岸风光。",
            "transit": "济州机场出发市内公交（200 路段·300 路段）或机场大巴（600、800 路）",
            "oneWayFare": "普通公交刷卡约 ₩1,150 / 机场大巴约 ₩1,300–₩5,500",
            "image": "./images/jeju-day1-jeju-coast.gif"
          },
          {
            "day": "第 2 天",
            "title": "城山日出峰与济州东部",
            "detail": "漫步城山日出峰周边 → 游览涉地可支及东部海岸。",
            "transit": "济州干线·急行公交（111 路、210 路段往城山方向）",
            "oneWayFare": "普通约 ₩1,150 / 急行约 ₩2,000–₩3,000",
            "image": "./images/jeju-day2-seongsan-ilchulbong.gif"
          },
          {
            "day": "第 3 天",
            "title": "自然步道/茶园与西部日落体验",
            "detail": "山岳步道散步或参观茶文化馆 → 欣赏西部海岸日落并享用黑猪肉烤肉。",
            "transit": "济州市内·急行公交（150 路段·250 路段）或机场大巴 600 路",
            "oneWayFare": "约 ₩1,150–₩4,500",
            "image": "./images/jeju-day3-jeju-sunset.gif"
          },
          {
            "day": "第 4 天",
            "title": "东门传统市场 · 前往济州机场离境",
            "detail": "在东门市场挑选柑橘点心与伴手礼后前往济州国际机场。",
            "transit": "东门市场附近济州市内公交 → 济州国际机场",
            "oneWayFare": "刷卡约 ₩1,150（投币 ₩1,200）",
            "image": "./images/jeju-day4-dongmun-market.gif"
          }
        ]
      },
      {
        "id": "incheon-ganghwa-1n2d",
        "badge": "仁川 · 1晚2天",
        "title": "仁川（松岛·月尾岛）+ 江华岛 1 晚 2 天精华路线",
        "summary": "第 1 天游览松岛中央公园、中国城与月尾岛海边，第 2 天前往江华岛（传灯寺大雄殿·摩尼山）的 1 晚 2 天行程。",
        "image": "./images/incheon-day1-songdo-chinatown.gif",
        "days": [
          {
            "day": "第 1 天",
            "title": "松岛中央公园 · 中国城 · 月尾岛海边",
            "detail": "逛中国城、松月洞及松岛中央公园水边步道 → 欣赏月尾岛海边步道与摩天轮景观 → 入住仁川市区或江华方向住宿。",
            "transit": "首都圈电铁 1 号线（仁川站）、仁川地铁 1 号线（中央公园站）及仁川市内公交",
            "oneWayFare": "电铁·市内公交约 ₩1,400–₩1,650 / 区间出租车约 ₩7,000–₩18,000",
            "image": "./images/incheon-day1-songdo-chinatown.gif"
          },
          {
            "day": "第 2 天",
            "title": "江华岛传灯寺大雄殿 · 摩尼山 → 返程",
            "detail": "前往江华岛 → 参观传灯寺大雄殿 → 走摩尼山周边步道后返程。江华岛内景点间公交班次较少，建议自驾租车或分段打车。",
            "transit": "仁川/首都圈方向广域·城际大巴或租车 + 江华岛内分段出租车/自驾",
            "oneWayFare": "城际·广域大巴约 ₩2,500–₩5,500 / 江华岛内出租车分段约 ₩10,000–₩25,000 / 租车 1 天约 ₩45,000–₩80,000",
            "image": "./images/incheon-ganghwa-jeondeungsa-daeungjeon.gif"
          }
        ]
      },
      {
        "id": "incheon-ganghwa-2n3d",
        "badge": "仁川 · 2晚3天",
        "title": "仁川市区海岸 + 江华岛悠闲 2 晚 3 天路线",
        "summary": "节奏舒缓地串联松岛、月尾岛与江华岛传灯寺大雄殿、摩尼山的 2 晚 3 天行程。",
        "image": "./images/incheon-day2-seaside-airport.gif",
        "days": [
          {
            "day": "第 1 天",
            "title": "松岛中央公园与中国城",
            "detail": "品尝中国城美食并散步 → 傍晚漫步松岛中央公园水边夜景 → 入住仁川市区。",
            "transit": "首都圈电铁 1 号线、仁川地铁 1 号线或市内公交",
            "oneWayFare": "约 ₩1,400–₩1,650",
            "image": "./images/incheon-day1-songdo-chinatown.gif"
          },
          {
            "day": "第 2 天",
            "title": "月尾岛海边 → 江华岛传灯寺大雄殿",
            "detail": "在月尾岛海边散步后前往江华岛 → 参观传灯寺大雄殿并在海边或咖啡馆休息 → 入住江华岛。",
            "transit": "市内公交（2、15、45 路等）及往江华方向大巴或租车",
            "oneWayFare": "公交约 ₩1,500–₩5,000 / 江华分段出租车约 ₩10,000–₩25,000",
            "image": "./images/incheon-ganghwa-jeondeungsa-daeungjeon.gif"
          },
          {
            "day": "第 3 天",
            "title": "江华岛摩尼山散步 · 返程",
            "detail": "以摩尼山步道散步结束行程 → 前往仁川机场或返回首尔/首都圈。",
            "transit": "江华岛内公交·出租车或租车 → 衔接机场铁路（AREX）/广域·城际大巴",
            "oneWayFare": "公交约 ₩1,500–₩5,500 / 租车 1 天折算约 ₩45,000–₩80,000",
            "image": "./images/incheon-ganghwa-manisan.gif"
          }
        ]
      },
      {
        "id": "gyeonggi-bukbu-2n3d",
        "badge": "京畿北部 · 2晚3天",
        "title": "京畿北部全域悠闲 2 晚 3 天路线",
        "summary": "串联高阳、坡州、东豆川、抱川主要景点的舒缓 2 晚 3 天行程。",
        "image": "./images/gyeonggi-bukbu-haengjusanseong-sunset.gif",
        "days": [
          {
            "day": "第 1 天",
            "title": "高阳（一山湖水公园·幸州山城）· 启程前往坡州",
            "detail": "漫步一山湖水公园 → 在幸州山城欣赏日落景致 → 游览坡州出版城及临津阁和平公园一带 → 入住坡州/高阳。",
            "transit": "电铁·公交或租车",
            "oneWayFare": "电铁·公交约 ₩2,000–₩4,000 / 区间出租车约 ₩10,000–₩20,000",
            "image": "./images/gyeonggi-bukbu-haengjusanseong-sunset.gif"
          },
          {
            "day": "第 2 天",
            "title": "坡州 → 东豆川 → 抱川移动",
            "detail": "从坡州出发（可顺路前往马场湖吊桥）→ 参观东豆川 Nijimori Studio → 前往抱川游览抱川艺术谷 → 入住抱川。",
            "transit": "租车（48–72 小时参考约 ₩90,000–₩250,000 区间 + 油费·过路费）或公交+郊区出租车",
            "oneWayFare": "租车 1 天折算约 ₩45,000–₩85,000 / 郊区出租车分段约 ₩12,000–₩25,000",
            "image": "./images/pocheon-art-valley.gif"
          },
          {
            "day": "第 3 天",
            "title": "抱川 Terra Fantasia · 返程",
            "detail": "游览抱川 Terra Fantasia 并享受悠闲咖啡时光 → 返回首尔/首都圈。",
            "transit": "还车或搭乘广域·城际大巴 + 抱川出租车",
            "oneWayFare": "广域·城际大巴约 ₩4,000–₩7,000 / 抱川出租车约 ₩12,000–₩25,000",
            "image": "./images/pocheon-terra-fantasia.gif"
          }
        ]
      },
      {
        "id": "gapyeong-1n2d",
        "badge": "京畿东部 · 加平 1晚2天",
        "title": "加平南怡岛·露营·树木园 1 晚 2 天精华路线",
        "summary": "在 1 晚 2 天内紧凑体验南怡岛漫步、露营住宿与树木园自然步道的加平路线。",
        "image": "./images/gyeonggi-dongbu-thumbnail.gif",
        "days": [
          {
            "day": "第 1 天",
            "title": "抵达加平 · 南怡岛漫步 · 露营地休息",
            "detail": "抵达加平 -> 漫步南怡岛水边与林间小径 -> 入住加平露营地（或豪华露营/住宿）并享受晚间休息。",
            "transit": "京春线/ITX-青春或城际·广域大巴 + 加平区间出租车或租车",
            "oneWayFare": "电铁·大巴约 ₩2,000–₩7,000 / 区间出租车约 ₩10,000–₩25,000 / 租车 1 天约 ₩45,000–₩85,000",
            "image": "./images/gapyeong-nami-island.gif"
          },
          {
            "day": "第 2 天",
            "title": "加平树木园漫步 · 返程",
            "detail": "上午在加平树木园散步亲近自然 -> 喝咖啡、吃午餐后返回首尔/首都圈。",
            "transit": "租车或加平地区公交·区间出租车 -> 衔接京春线或大巴",
            "oneWayFare": "公交·出租车分段约 ₩2,000–₩25,000 / 租车 1 天折算约 ₩45,000–₩85,000",
            "image": "./images/gapyeong-arboretum-camping.gif"
          }
        ]
      },
      {
        "id": "gapyeong-2n3d",
        "badge": "京畿东部 · 加平 2晚3天",
        "title": "加平南怡岛·树木园·露营悠闲 2 晚 3 天路线",
        "summary": "用 2 晚 3 天从容串联南怡岛、树木园与露营地住宿，感受加平自然与度假氛围。",
        "image": "./images/gyeonggi-dongbu-thumbnail.gif",
        "days": [
          {
            "day": "第 1 天",
            "title": "抵达加平 · 游览南怡岛 · 办理入住",
            "detail": "前往加平 -> 探索南怡岛步道与拍照点 -> 办理入住并度过安静夜晚。",
            "transit": "京春线/ITX 或城际·广域大巴/租车",
            "oneWayFare": "电铁·大巴约 ₩2,000–₩7,500 / 租车 1 天约 ₩45,000–₩85,000",
            "image": "./images/gapyeong-nami-island.gif"
          },
          {
            "day": "第 2 天",
            "title": "加平树木园 · 露营地住宿",
            "detail": "在树木园散步 -> 前往加平露营地体验户外休憩与露营时光。",
            "transit": "建议租车，或结合加平区间出租车与地区公交",
            "oneWayFare": "区间出租车约 ₩10,000–₩25,000 / 租车 1 天约 ₩45,000–₩85,000",
            "image": "./images/gapyeong-arboretum-camping.gif"
          },
          {
            "day": "第 3 天",
            "title": "晨间散步与咖啡馆 · 返程",
            "detail": "整理露营地/住宿行李并在附近水边或林间咖啡馆小憩 -> 返回首尔/首都圈。",
            "transit": "还车或经由加平站/客运站搭乘电铁·大巴",
            "oneWayFare": "电铁·大巴约 ₩2,000–₩7,500",
            "image": "./images/gapyeong-arboretum-camping.gif"
          }
        ]
      },
      {
        "id": "yangpyeong-1n2d",
        "badge": "京畿东部 · 杨平 1晚2天",
        "title": "杨平八堂坝骑行路线与 Pension 休憩 1 晚 2 天",
        "summary": "在 1 晚 2 天内体验八堂至杨平水边骑行路线，并在江畔或山麓 Pension 放松身心的杨平行程。",
        "image": "./images/gyeonggi-dongbu-thumbnail.gif",
        "days": [
          {
            "day": "第 1 天",
            "title": "八堂–杨平骑行路线 · 入住 Pension",
            "detail": "从八堂坝一带沿水边向杨平方向骑行，随后入住江畔或山麓 Pension 享受悠闲晚间休息。",
            "transit": "京义中央线/KTX 或大巴/自驾 + 水边骑行路线及前往 Pension 的区间出租车/接驳/自驾",
            "oneWayFare": "电铁·大巴约 ₩2,000–₩6,500 / 租车与区间出租车另计（出租车约 ₩8,000–₩22,000）",
            "image": "./images/yangpyeong-paldang-bike.gif"
          },
          {
            "day": "第 2 天",
            "title": "Pension 晨间休憩与咖啡馆 · 返程",
            "detail": "在 Pension 周边散步并办理退房 -> 在附近咖啡馆放松后返回首尔/首都圈。",
            "transit": "出租车/自驾或经由杨平站/客运站搭乘京义中央线·大巴",
            "oneWayFare": "电铁·大巴约 ₩2,000–₩6,500 / 区间出租车约 ₩8,000–₩22,000",
            "image": "./images/yangpyeong-paldang-bike.gif"
          }
        ]
      },
      {
        "id": "yongin-1n2d",
        "badge": "京畿南部 · 龙仁 1晚2天",
        "title": "龙仁韩国民俗村 & 爱宝乐园 1 晚 2 天行程",
        "summary": "将传统韩屋与民俗演出的韩国民俗村，与主题乐园爱宝乐园拆分为 1 晚 2 天的龙仁独立行程。",
        "image": "./images/yongin-thumbnai.png",
        "days": [
          {
            "day": "第 1 天",
            "title": "韩国民俗村漫步 · 办理入住",
            "detail": "游览朝鲜时代村落街巷与民俗演出后，入住器兴或爱宝乐园附近的酒店/度假村休息。",
            "transit": "盆唐线·广域公交衔接 + 经由上葛站方向接驳或出租车",
            "oneWayFare": "公交·电铁约 ₩1,800–₩3,500 / 区间出租车另计",
            "image": "./images/yongin-day1-folk-village.gif"
          },
          {
            "day": "第 2 天",
            "title": "爱宝乐园全天畅玩 · 返程",
            "detail": "上午起畅玩爱宝乐园游乐设施、花园与巡游，随后返回首尔或首都圈。",
            "transit": "爱宝线（轻轨）+ 换乘盆唐线/广域公交，或乘坐直达坐席大巴",
            "oneWayFare": "公共交通约 ₩2,000–₩4,200",
            "image": "./images/yongin-day2-everland.gif"
          }
        ]
      },
      {
        "id": "jeolla-3d",
        "badge": "全罗道（全州） · 2晚3天",
        "title": "全罗道全州韩屋村与美食 2 晚 3 天行程",
        "summary": "串联全州韩屋村、庆基殿、南部市场，感受全罗道丰富饮食文化的路线。",
        "image": "./images/city-jeolla.png",
        "days": [
          {
            "day": "第 1 天",
            "title": "漫步全州韩屋村与品尝全州拌饭",
            "detail": "逛传统瓦屋连绵的全州韩屋村小巷 → 品尝全州拌饭与全罗道家常菜肴。",
            "transit": "从全州站乘 119 路或从全州城际/高速客运站乘 79 路市内公交 → 在韩屋村·殿洞圣堂下车",
            "oneWayFare": "交通卡约 ₩1,650（投币 ₩1,700）",
            "image": "./images/jeolla-day1-jeonju-hanok.gif"
          },
          {
            "day": "第 2 天",
            "title": "庆基殿 · 殿洞圣堂 · 南部市场夜市",
            "detail": "参观庆基殿与殿洞圣堂 → 在梧木台俯瞰韩屋村全景 → 逛南部市场小吃与青年商场。",
            "transit": "全州市内公交（79、119、508 路等）或市内出租车",
            "oneWayFare": "公交刷卡约 ₩1,650 / 出租车约 ₩7,000–₩8,000",
            "image": "./images/jeolla-day2-nambu-night-market.gif"
          },
          {
            "day": "第 3 天",
            "title": "传统茶馆与全罗道美食收尾",
            "detail": "在韩屋茶馆喝茶休息 → 品尝全罗道特色美食后前往火车站或客运站。",
            "transit": "全州市内公交（79、119 路）→ 全州站或客运站",
            "oneWayFare": "交通卡约 ₩1,650",
            "image": "./images/jeolla-day3-hanok-tea.gif"
          }
        ]
      },
      {
        "id": "daejeon-2d",
        "badge": "大田 · 1晚2天",
        "title": "大田圣心堂与老城区 1 晚 2 天行程",
        "summary": "体验人气面包店圣心堂、中央市场刀削面/豆腐辣炒及大清湖/市区休闲的路线。",
        "image": "./images/city-daejeon.png",
        "days": [
          {
            "day": "第 1 天",
            "title": "大田圣心堂打卡与中央市场美食",
            "detail": "探访大田代表性面包店圣心堂 → 在中央市场一带享用刀削面或豆腐辣炒。",
            "transit": "大田地铁 1 号线（中央路站·大田站）或大田市内公交",
            "oneWayFare": "约 ₩1,400–₩1,550",
            "image": "./images/daejeon-day1-sungsimdang.gif"
          },
          {
            "day": "第 2 天",
            "title": "市区公园/大清湖散步与返程",
            "detail": "前往市区公园或大清湖方向悠闲散步 → 在大田站或综合客运站返程。",
            "transit": "大田市内公交（101、311、606 路等）及大田地铁 1 号线",
            "oneWayFare": "约 ₩1,400–₩1,550",
            "image": "./images/daejeon-day2-daecheongho.gif"
          }
        ]
      }
    ]
  },
  "destinations": {
    "sectionTitle": "按地区推荐行程",
    "sectionSubtitle": "在独立专区查看首尔、釜山、江原道、济州岛、仁川（松岛·月尾岛·江华岛）、京畿北部、京畿东部（加平·杨平）、京畿南部（龙仁）、全罗道、大田的行程。",
    "spots": []
  },
  "budget": {
    "sectionTitle": "韩国旅行物价 · 各城出租车起步价与预算计算器",
    "sectionSubtitle": "选择旅行天数、消费风格与往返机场交通方式，自动估算参考预算。",
    "daysLabel": "旅行天数（天）",
    "styleLabel": "每日消费风格",
    "transferLabel": "机场交通（往返）",
    "currencyLabel": "选择换算币种",
    "styles": {
      "budget": {
        "label": "精打细算型",
        "perDayKrw": 85000,
        "desc": "以小吃、炸鸡/简餐为主，多乘地铁与公交"
      },
      "standard": {
        "label": "标准均衡型",
        "perDayKrw": 155000,
        "desc": "常规餐厅、咖啡馆、门票与适度打车"
      },
      "comfort": {
        "label": "舒适尊享型",
        "perDayKrw": 260000,
        "desc": "烤肉/正餐比例较高，购物、打车与体验更充裕"
      }
    },
    "transfers": {
      "allstop": {
        "label": "机场铁路普通列车（往返）",
        "krw": 9500
      },
      "express": {
        "label": "机场铁路直达列车（往返）",
        "krw": 22000
      },
      "bus": {
        "label": "机场大巴（往返）",
        "krw": 34000
      }
    },
    "estimatedTotalKrw": "预估总预算（韩元）",
    "perDayAvg": "每日餐饮·交通·游玩",
    "transferCostLabel": "往返机场交通费",
    "priceBenchmarksTitle": "常见物价参考",
    "benchmarks": [
      {
        "item": "地铁 / 市内公交起步费",
        "price": "约 ₩1,400–₩1,550"
      },
      {
        "item": "紫菜包饭 / 小吃 / 简餐一顿",
        "price": "₩8,000–₩13,000"
      },
      {
        "item": "炸鸡一整份（连锁店参考）",
        "price": "₩18,000–₩24,000"
      },
      {
        "item": "咖啡馆美式 / 拿铁",
        "price": "₩4,500–₩6,500"
      },
      {
        "item": "五花肉 / 烤肉正餐（每人）",
        "price": "₩18,000–₩30,000"
      }
    ],
    "taxiSectionTitle": "各城市中型出租车起步价（参考）",
    "taxiNote": "以中型出租车基础起步价为参考（实际金额可能受地方调价及夜间附加费影响）。",
    "taxiFares": [
      {
        "region": "首尔 · 仁川 · 釜山",
        "fare": "₩4,800"
      },
      {
        "region": "大邱",
        "fare": "₩4,500"
      },
      {
        "region": "大田 · 光州 · 济州 · 江原 · 全罗",
        "fare": "₩4,000–₩4,800"
      }
    ]
  }
};
