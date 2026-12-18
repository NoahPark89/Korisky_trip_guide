window.travelData = window.travelData || {};
var travelData = window.travelData;
travelData["ja"] = {
  "badge": "初めての韓国旅行ハンドブック",
  "heroTitle": "韓国のダイナミックなエネルギーを体感しよう",
  "heroSubtitle": "初めての韓国旅行に役立つ必須アプリ、交通、文化、サバイバルガイド。",
  "searchPlaceholder": "ヒントを検索（例：地下鉄、コンビニ、韓国語、トイレ、税関）...",
  "readMore": "詳細を見る",
  "footer": "© 2026 Korisky Trip Guide. 韓国個人旅行ガイドサイト。",
  "footerCopyright": "All rights reserved. 個人サイトのコンテンツおよび旅行ガイドの著作権は保護されています。",
  "footerInquiryLabel": "協賛・提携のお問い合わせ：",
  "navTips": "旅行のヒント",
  "navPlanner": "為替・日程・予算",
  "navDestinations": "地域別おすすめ旅行地",
  "categories": [
    { "id": "all", "name": "すべて見る" },
    { "id": "apps", "name": "必須アプリ" },
    { "id": "transport", "name": "交通・決済" },
    { "id": "convenience", "name": "便利施設" },
    { "id": "korean", "name": "旅の韓国語" },
    { "id": "food", "name": "グルメ・文化" },
    { "id": "entry", "name": "入国・ビザ・税関" },
    { "id": "emergency", "name": "緊急・通信" }
  ],
  "tips": [
    {
      "id": 1,
      "category": "apps",
      "badge": "必須",
      "title": "GoogleマップではなくNaver MapまたはKakaoMapを利用",
      "summary": "韓国ではセキュリティ関連規定により、Googleマップの徒歩およびナビゲーション経路案内が制限されています。",
      "detail": "渡航前に「Naver Map」または「KakaoMap」をインストールしておきましょう。外国語表示に対応しており、リアルタイムの地下鉄到着情報や乗り換えに便利な出口案内も確認できます。",
      "ctaLabel": "地図リンクを見る",
      "image": "./images/tip-map.png",
      "links": [
        { "label": "Naver Mapを開く", "url": "https://map.naver.com/" },
        { "label": "KakaoMapを開く", "url": "https://map.kakao.com/" }
      ]
    },
    {
      "id": 2,
      "category": "transport",
      "badge": "交通カード",
      "title": "空港でのT-money・WOWPASS購入＆発行場所ガイド",
      "summary": "1枚のカードで地下鉄・バス・コンビニ決済に対応！空港内の購入・発行場所を確認しましょう。",
      "detail": "空港1階到着ロビーや地下1階のコンビニ（CU、GS25、セブンイレブン）でT-moneyを購入して現金チャージできます。外貨両替と交通カード機能をまとめて使いたい場合はWOWPASSキオスクが便利です。",
      "ctaLabel": "場所・フロア案内を見る",
      "image": "./images/tip-tmoney.png",
      "locationGuide": {
        "heading": "仁川空港のフロア別 購入・発行場所",
        "items": [
          { "tag": "WOWPASS T1", "place": "第1ターミナル・B1 空港鉄道改札前＆1F 到着ロビー", "desc": "一般列車改札付近および1階7〜8番ゲート周辺のオレンジ色のキオスク" },
          { "tag": "WOWPASS T2", "place": "第2ターミナル・B1 交通センター", "desc": "空港鉄道改札向かいの交通センター内" },
          { "tag": "T-money", "place": "1F 到着ロビーおよびB1 コンビニ（CU・GS25・セブンイレブン）", "desc": "レジで24時間購入可能、地下鉄駅内の交通カード自販機で現金チャージ対応" }
        ]
      },
      "links": [
        { "label": "WOWPASS 公式設置場所マップ", "url": "https://www.wowpass.io/locations" },
        { "label": "T-money 公式案内", "url": "https://pay.tmoney.co.kr/" },
        { "label": "仁川空港 フロアガイド", "url": "https://www.airport.kr/ap_ko/1461/subview.do" }
      ]
    },
    {
      "id": 11,
      "category": "convenience",
      "badge": "コンビニ・現金",
      "title": "コンビニのセルフレジ、現金利用＆ゴミ処理のコツ",
      "summary": "市内コンビニのセルフレジ操作、現金が必要な場面、路上ゴミ箱の注意点をまとめました。",
      "detail": "CU・GS25・セブンイレブンなどではバーコードを読み取って決済するセルフレジがよく見られます。交通カードへのチャージや伝統市場・小規模店舗では現金（KRW）があると便利です。繁華街の路上ゴミ箱は少ないため、カップや包装は宿泊先や駅構内のゴミ箱へ持ち帰るのがおすすめです。",
      "ctaLabel": "コンビニのコツを見る",
      "image": "./images/tip-convenience-cash.png",
      "locationGuide": {
        "heading": "セルフレジ・現金・ゴミ処理のポイント",
        "items": [
          { "tag": "セルフレジ", "place": "バーコード読取 → 決済手段選択 → カード／現金決済", "desc": "読み取りエラーや操作に迷ったときはスタッフに声をかけてください。" },
          { "tag": "現金（KRW）", "place": "交通カードチャージ・伝統市場・小規模食堂", "desc": "ATM利用時は海外カード手数料や決済通貨の選択を確認してください。" },
          { "tag": "ゴミ処理", "place": "繁華街の路上ゴミ箱は少なめ", "desc": "カップや包装は持ち歩き、宿泊先または駅構内のゴミ箱に捨てましょう。" }
        ]
      }
    },
    {
      "id": 12,
      "category": "convenience",
      "badge": "荷物預かり・チェックイン",
      "title": "移動日の荷物預かり動線＆宿泊チェックインのコツ",
      "summary": "スーツケースの預け方（駅ロッカー・フロント）とチェックイン・分別ルールの案内です。",
      "detail": "チェックイン前やチェックアウト後は、主要地下鉄駅・鉄道駅のコインロッカーや宿泊先フロントの荷物預かりを活用すると移動が楽になります。パスポートや現金、電子機器などの貴重品は必ず携行し、チェックイン／チェックアウト時間やゴミ分別ルールを守りましょう。",
      "ctaLabel": "荷物預かり・チェックインを見る",
      "image": "./images/tip-convenience.png",
      "locationGuide": {
        "heading": "荷物預かりと宿泊利用のチェックポイント",
        "items": [
          { "tag": "荷物預かり", "place": "主要地下鉄／KTX駅ロッカー・宿泊先フロント", "desc": "貴重品はロッカーに入れず、常に身につけて持ち歩いてください。" },
          { "tag": "チェックイン／アウト", "place": "一般的にチェックイン15時・チェックアウト11時前後", "desc": "深夜到着になる場合は宿泊施設やホストへ事前に連絡しましょう。" },
          { "tag": "ゴミ分別", "place": "一般ゴミ・リサイクル・生ゴミを分別", "desc": "韓屋や貸切宿を利用する際は案内された分別ルールに従ってください。" }
        ]
      }
    },
    {
      "id": 13,
      "category": "korean",
      "badge": "旅の韓国語",
      "title": "旅行中にすぐ使える実用韓国語フレーズ集",
      "summary": "あいさつ・お詫び・注文から会計、辛さ調整、持ち帰り、トイレ、写真依頼まで収録しました。",
      "detail": "短く丁寧な韓国語の一言は、飲食店やカフェ、観光地でのやり取りをぐっとスムーズにしてくれます。",
      "ctaLabel": "フレーズシートを見る",
      "image": "./images/tip-korean.png",
      "phraseSheet": {
        "heading": "シーン別 実用韓国語カード",
        "items": [
          { "scene": "基本のあいさつ", "kr": "안녕하세요", "pron": "Annyeonghaseyo", "meaning": "こんにちは（Hello）", "tip": "入店時やスタッフ・相手に声をかけるときの最も基本的なあいさつです。" },
          { "scene": "お詫び・すみません", "kr": "죄송합니다", "pron": "Joesonghamnida", "meaning": "すみません／申し訳ありません（I'm sorry / Excuse me）", "tip": "ぶつかったときや道をふさいだとき、配慮をお願いするときに丁寧に使えます。" },
          { "scene": "注文するとき", "kr": "주문할게요", "pron": "Jumunhalgeyo", "meaning": "注文します（I'd like to order）", "tip": "食堂やカフェでスタッフを呼ぶときや注文を始めるときに便利です。" },
          { "scene": "お会計のとき", "kr": "계산해 주세요", "pron": "Gyesanhae juseyo", "meaning": "お会計をお願いします（Bill / Check, please）", "tip": "レジへ向かうときや精算をお願いするときに使う表現です。" },
          { "scene": "辛さ控えめ", "kr": "맵지 않게 해 주세요", "pron": "Maepji anhge hae juseyo", "meaning": "辛くしないでください（Not spicy, please）", "tip": "スープや麺類、トッポッキ、ソース系料理で辛さを抑えたいときに役立ちます。" },
          { "scene": "持ち帰り・包装", "kr": "포장해 주세요", "pron": "Pojanghae juseyo", "meaning": "持ち帰りにしてください／包んでください（For takeout / Pack this）", "tip": "ドリンクやスイーツのテイクアウト、食べきれなかった料理の包みを頼むときに使います。" },
          { "scene": "トイレの場所", "kr": "화장실 어디예요?", "pron": "Hwajangsil eodiyeyo?", "meaning": "トイレはどこですか？（Where is the restroom?）", "tip": "駅や商業施設、飲食店でトイレの場所を聞くときにすぐ使えます。" },
          { "scene": "写真をお願いする", "kr": "사진 찍어 주실 수 있나요?", "pron": "Sajin jjigeo jusil su innayo?", "meaning": "写真を撮っていただけますか？（Could you take a photo?）", "tip": "観光スポットでスマホやカメラを差し出しながら丁寧に頼めるフレーズです。" }
        ]
      }
    },
    {
      "id": 3,
      "category": "food",
      "badge": "食事・文化・トイレ",
      "title": "食堂・カフェ・宿泊マナー＆トイレ利用のコツ",
      "summary": "チップ習慣なし、一人ご飯の注文基準、靴を脱ぐ文化、商業施設トイレの暗証番号案内です。",
      "detail": "韓国の飲食店にはチップの習慣がなく、おかずは呼び出しベルやセルフコーナーを利用することが多いです。焼肉や鍋料理は2人前以上からの注文基準がある場合があるため、一人旅ではキンパ・軽食、クッパ（スープご飯）、丼もの、フードコートが気楽です。",
      "ctaLabel": "マナー・トイレを見る",
      "image": "./images/tip-food.png",
      "locationGuide": {
        "heading": "食事・宿泊・トイレのチェックポイント",
        "items": [
          { "tag": "食事／一人旅", "place": "チップ不要・呼び出しベル・2人前注文に注意", "desc": "一人ご飯にはキンパ／軽食、クッパ・カルグクス、丼もの、フードコートがおすすめです。" },
          { "tag": "カフェ／宿泊", "place": "キオスク注文・利用時間・靴を脱ぐ習慣", "desc": "韓屋や座敷スペース・宿の玄関で靴を脱ぐ必要があるか確認しましょう。" },
          { "tag": "トイレ", "place": "男女表示・建物の暗証番号・備品確認", "desc": "ビル内トイレの施錠暗証番号がレシートに書かれている場合もあります。" }
        ]
      }
    },
    {
      "id": 14,
      "category": "entry",
      "badge": "入国・ビザ・税関",
      "title": "入国チェックポイント、ビザ確認＆税関・免税案内",
      "summary": "入国手続きとパスポート携行、滞在ビザの確認、税関申告・免税ショッピングのポイントです。",
      "detail": "出発前に国籍に応じたビザ・入国要件を確認し、入国後も免税（Tax-Free）ショッピングや宿泊手続きのためにパスポートを安全に携行してください。",
      "ctaLabel": "入国・ビザ・税関を見る",
      "image": "./images/tip-entry.png",
      "locationGuide": {
        "heading": "入国・ビザ・税関の基本チェックポイント",
        "items": [
          { "tag": "入国確認", "place": "入国審査＆本人確認・パスポート携行", "desc": "タックスリファンドやホテルチェックインなどに備えてパスポートを管理しましょう。" },
          { "tag": "ビザ確認", "place": "ビザ免除・電子渡航許可・ビザ要件を事前確認", "desc": "航空券予約前に滞在可能な資格や期間を確認してください。" },
          { "tag": "税関・免税", "place": "制限品目の申告＆免税範囲の遵守", "desc": "動植物や畜産物などの持ち込み制限品目や申告対象を必ず確認しましょう。" }
        ]
      },
      "links": [
        { "label": "関税庁（Korea Customs）", "url": "https://www.customs.go.kr/english/main.do" },
        { "label": "HiKorea（ハイコリア）", "url": "https://www.hikorea.go.kr/" }
      ]
    },
    {
      "id": 4,
      "category": "transport",
      "badge": "空港鉄道",
      "title": "仁川空港 → ソウル市内：空港鉄道（AREX）直通 vs 一般",
      "summary": "地下1階交通センターから直通列車と一般列車の所要時間・停車駅を比較しましょう。",
      "detail": "地下1階交通センター（Airport Railroad）の案内表示に従って進みます。直通列車はソウル駅までノンストップ43分、一般列車は金浦空港、弘大入口、デジタルメディアシティ（DMC）などの主要駅に停車します。",
      "ctaLabel": "停車駅を比較する",
      "image": "./images/tip-arex.png",
      "comparison": {
        "heading": "直通列車 vs 一般列車の停車駅比較",
        "express": { "title": "直通列車（Express）", "tag": "43分・ノンストップ", "meta": "座席指定制・オレンジ色", "stops": "停車駅：仁川空港1・2ターミナル ↔ ソウル駅 直行。" },
        "allStop": { "title": "一般列車（All-Stop）", "tag": "約66分・14駅", "meta": "T-money乗車・青色", "stops": "停車駅：仁川空港1・2ターミナル、金浦空港、DMC、弘大入口、ソウル駅など。" }
      },
      "links": [{ "label": "空港鉄道（AREX）公式サイト", "url": "https://www.arex.or.kr/" }]
    },
    {
      "id": 5,
      "category": "apps",
      "badge": "翻訳・タクシー",
      "title": "Papago、Kakao T＆海外向けUberの活用",
      "summary": "Papagoでメニューを翻訳し、Kakao Tや海外アカウント・カードでも使いやすいUberでタクシーを呼びましょう。",
      "detail": "飲食店のメニューはPapagoの「画像」翻訳機能ですぐに読み取れます。韓国ではUberが国内タクシーサービスと連携しています。",
      "ctaLabel": "Papago・Kakao T・Uberリンク",
      "image": "./images/tip-taxi.png",
      "links": [
        { "label": "Naver Papago", "url": "https://papago.naver.com/" },
        { "label": "Kakao T（Google Play）", "url": "https://play.google.com/store/apps/details?id=com.kakao.taxi" },
        { "label": "Uber Korea", "url": "https://www.uber.com/kr/ko/" }
      ]
    },
    {
      "id": 6,
      "category": "emergency",
      "badge": "24時間対応",
      "title": "観光案内・通訳ホットライン1330を活用する",
      "summary": "24時間無料の多言語通訳、観光案内、不便申告サービスを提供しています。",
      "detail": "言葉が通じないときや道に迷ったときは1330へ。緊急通報は警察112、消防・救急は119です。",
      "ctaLabel": "観光公社サイトへ移動",
      "image": "./images/tip-1330.png",
      "links": [{ "label": "Visit Korea（多言語サイト）", "url": "https://english.visitkorea.or.kr/" }]
    },
    {
      "id": 7,
      "category": "emergency",
      "badge": "ステップ1・空港通信",
      "title": "到着後の最初のミッション：eSIM、SIMカード、ポケットWi-Fi",
      "summary": "仁川空港到着ロビーにあるSKT・KT・LG U+のカウンター位置と連絡先を確認しましょう。",
      "detail": "1）eSIM：事前購入・QR登録。2）物理SIM：ブースでパスポート提示。3）ポケットWi-Fi：出国時返却。",
      "ctaLabel": "通信社カウンター＆連絡先",
      "image": "./images/tip-sim.png",
      "locationGuide": {
        "heading": "仁川空港 通信社（SKT・KT・LG U+）",
        "items": [
          { "tag": "SK Telecom", "place": "T1 1F / T2 1F", "desc": "ローミング：+82-2-6343-9000" },
          { "tag": "KT ローミング", "place": "T1 1F / T2 1F", "desc": "ローミング：+82-2-2190-0901" },
          { "tag": "LG U+", "place": "T1 1F / T2 1F", "desc": "ローミング：+82-1544-0010" }
        ]
      },
      "links": [
        { "label": "SKT ローミング", "url": "https://www.skroaming.com/" },
        { "label": "KT ローミング", "url": "https://roaming.kt.com/" },
        { "label": "LG U+ ローミング", "url": "https://www.lguplus.com/ib-roaming/eng/pc/main" }
      ]
    },
    {
      "id": 8,
      "category": "transport",
      "badge": "ステップ2・リムジンバス",
      "title": "仁川空港リムジンバス：主要都市別の路線・バス番号・乗り場",
      "summary": "1階到着エリアの乗り場からソウル主要拠点（明洞・弘大・江南）や各地へ直行します。",
      "detail": "1階カウンターまたは券売機で乗車券を購入し、乗り場へ向かいましょう。",
      "ctaLabel": "バス番号＆乗り場を見る",
      "image": "./images/tip-bus.png",
      "locationGuide": {
        "heading": "主な行き先別バス番号＆第1ターミナル 1F 乗り場",
        "items": [
          { "tag": "6001 / 6015番", "place": "明洞・乙支路・東大門", "desc": "T1 1F 5B / 11B" },
          { "tag": "6002番", "place": "弘大入口・新村・鐘路", "desc": "T1 1F 5B" },
          { "tag": "6009 / 6000番", "place": "江南駅・カロスキル・COEX", "desc": "T1 1F 4A / 7A" }
        ]
      },
      "links": [
        { "label": "仁川空港 バス路線案内", "url": "https://www.airport.kr/ap_ko/1504/subview.do" },
        { "label": "市外バス予約（Bustago）", "url": "https://www.bustago.or.kr/" }
      ]
    },
    {
      "id": 10,
      "category": "transport",
      "badge": "ステップ2・レンタカー",
      "title": "仁川空港レンタカー：予約・デスク位置・国際免許証",
      "summary": "事前予約とT1 1階／T2 B1受取に対応。原本の国際運転免許証（IDP）が必須です。",
      "detail": "パスポート、自国免許証、原本IDPをご持参ください。",
      "ctaLabel": "レンタカー予約・デスク",
      "image": "./images/tip-rentcar.png",
      "links": [
        { "label": "レンタカー予約（Trip.com）", "url": "https://www.trip.com/t/mloZug29cX2" },
        { "label": "ロッテレンタカー", "url": "https://www.lotterentacar.net/hp/eng/reservation/index.do" },
        { "label": "SKレンタカー", "url": "https://www.skcarrental.com/eng/" }
      ]
    },
    {
      "id": 15,
      "category": "transport",
      "badge": "KTX・列車予約",
      "title": "KTXを予約する",
      "summary": "ソウル駅発の主要KTX路線（釜山・大田・麗水・全州）と予約リンクをまとめました。",
      "detail": "週末や繁忙期は人気時間帯が早く売り切れるため早めの予約が安心です。",
      "ctaLabel": "KTX路線・予約を見る",
      "image": "./images/tip-ktx.png",
      "locationGuide": {
        "heading": "ソウル駅発 主要KTX路線案内",
        "items": [
          { "tag": "ソウル → 釜山", "place": "京釜線 KTX · 約2時間15分〜2時間45分", "desc": "海雲台・広安里・チャガルチ" },
          { "tag": "ソウル → 大田", "place": "京釜線 KTX · 約50分〜1時間", "desc": "聖心堂巡り" },
          { "tag": "ソウル → 麗水エキスポ", "place": "全羅線 KTX · 約3時間", "desc": "夜の海辺・ケーブルカー" },
          { "tag": "ソウル → 全州", "place": "全羅線 KTX · 約1時間40分〜2時間", "desc": "全州韓屋村・南部市場" }
        ]
      },
      "links": [
        { "label": "ソウル → 釜山 KTX予約", "url": "https://www.trip.com/t/YLxtatC9cX2" },
        { "label": "ソウル → 大田 KTX予約", "url": "https://www.trip.com/t/JrxxGgD9cX2" },
        { "label": "ソウル → 麗水 KTX予約", "url": "https://www.trip.com/t/MLO4XHE9cX2" },
        { "label": "ソウル → 全州 KTX予約", "url": "https://www.trip.com/t/e9UyDpE9cX2" }
      ]
    }
  ],
  "fx": {
    "title": "リアルタイム為替レート → KRW（ウォン）",
    "subtitle": "主要通貨1単位あたりのウォン換算とクイック計算機",
    "converterLabel": "ウォンクイック換算機",
    "amountPlaceholder": "金額を入力",
    "updatedPrefix": "更新時刻：",
    "fallbackNote": "基準レート",
    "currencies": {
      "USD": "米ドル (USD)", "EUR": "ユーロ (EUR)", "JPY": "日本円 (JPY)", "CNY": "中国元 (CNY)",
      "THB": "タイバーツ (THB)", "MXN": "メキシコペソ (MXN)", "BRL": "ブラジルレアル (BRL)",
      "SAR": "サウジアラビアリアル (SAR)", "AED": "UAEディルハム (AED)", "RUB": "ロシアルーブル (RUB)",
      "KZT": "カザフスタンテンゲ (KZT)", "UZS": "ウズベキスタンスム (UZS)", "MNT": "モンゴルトゥグルグ (MNT)"
    }
  },
  "itineraries": {
    "sectionTitle": "地域別おすすめ旅行日程",
    "sectionSubtitle": "ソウル・釜山・江原道・済州島・仁川・京畿北部・京畿東部（加平・楊平）・京畿南部（龍仁）・全羅道・大田の日別移動と目安料金です。",
    "openBtn": "日別詳細を見る",
    "transitLabel": "公共交通・移動手段",
    "fareLabel": "目安料金",
    "plans": [
      {
        "id": "yongin-1n2d",
        "badge": "京畿道南部 · 龍仁 1泊2日",
        "title": "龍仁 韓国民俗村＆エバーランド 1泊2日コース",
        "summary": "伝統韓屋や公演を楽しめる韓国民俗村とテーマパーク「エバーランド」を1泊2日に分けて巡る龍仁コースです。",
        "image": "./images/yongin-thumbnai.png",
        "days": [
          { "day": "1日目", "title": "韓国民俗村散策 · 宿泊チェックイン", "detail": "朝鮮時代の街並みや民俗公演を楽しんだあと器興・エバーランド周辺へ。", "transit": "盆唐線・広域バス ＋ 上葛駅方面またはタクシー", "oneWayFare": "約₩1,800〜₩3,500", "image": "./images/yongin-day1-folk-village.gif" },
          { "day": "2日目", "title": "エバーランド満喫 · 帰路へ", "detail": "アトラクション・ガーデン・パレードを楽しんだあと帰路へ。", "transit": "エバーライン ＋ 盆唐線／広域バス", "oneWayFare": "約₩2,000〜₩4,200", "image": "./images/yongin-day2-everland.gif" }
        ]
      }
    ]
  },
  "destinations": {
    "sectionTitle": "地域別おすすめ旅行地",
    "sectionSubtitle": "ソウル、釜山、江原道、済州島、仁川、京畿道北部、京畿道東部（加平・楊平）、京畿道南部（龍仁）、全羅道、大田の日程をチェックしましょう。",
    "spots": []
  },
  "budget": {
    "sectionTitle": "韓国旅行の物価・都市別タクシー料金＆予算計算機",
    "sectionSubtitle": "旅行日数、1日のスタイル、空港移動手段を選ぶと目安予算を自動計算します。",
    "daysLabel": "旅行日数（日）",
    "styleLabel": "1日の旅行スタイル",
    "transferLabel": "空港移動（往復基準）",
    "currencyLabel": "換算通貨の選択",
    "styles": {
      "budget": { "label": "コスパ節約型", "perDayKrw": 85000, "desc": "粉食・チキン中心" },
      "standard": { "label": "標準バランス型", "perDayKrw": 155000, "desc": "一般的な食堂・カフェ" },
      "comfort": { "label": "ゆったり快適型", "perDayKrw": 260000, "desc": "焼肉・ショッピング・タクシー" }
    },
    "transfers": {
      "allstop": { "label": "空港鉄道 一般列車（往復）", "krw": 9500 },
      "express": { "label": "空港鉄道 直通列車（往復）", "krw": 22000 },
      "bus": { "label": "空港リムジンバス（往復）", "krw": 34000 }
    },
    "estimatedTotalKrw": "予想合計金額（ウォン）",
    "perDayAvg": "1日あたりの食費・交通・観光",
    "transferCostLabel": "空港往復移動費",
    "priceBenchmarksTitle": "現地平均物価の目安",
    "benchmarks": [
      { "item": "地下鉄／市内バス 基本運賃", "price": "約₩1,400〜₩1,550" },
      { "item": "キンパ・軽食・定食 1食", "price": "₩8,000〜₩13,000" },
      { "item": "フライドチキン 1羽", "price": "₩18,000〜₩24,000" },
      { "item": "カフェ アメリカーノ／ラテ", "price": "₩4,500〜₩6,500" },
      { "item": "サムギョプサル・焼肉（1人）", "price": "₩18,000〜₩30,000" }
    ],
    "taxiSectionTitle": "都市別 中型タクシー基本料金",
    "taxiNote": "目安運賃です。",
    "taxiFares": [
      { "region": "ソウル・仁川・釜山", "fare": "₩4,800" },
      { "region": "大邱", "fare": "₩4,500" },
      { "region": "大田・光州・済州・江原・全羅", "fare": "₩4,000〜₩4,800" }
    ]
  }
};
