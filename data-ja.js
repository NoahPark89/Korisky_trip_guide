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
    {
      "id": "all",
      "name": "すべて見る"
    },
    {
      "id": "apps",
      "name": "必須アプリ"
    },
    {
      "id": "transport",
      "name": "交通・決済"
    },
    {
      "id": "convenience",
      "name": "便利施設"
    },
    {
      "id": "korean",
      "name": "旅の韓国語"
    },
    {
      "id": "food",
      "name": "グルメ・文化"
    },
    {
      "id": "entry",
      "name": "入国・ビザ・税関"
    },
    {
      "id": "emergency",
      "name": "緊急・通信"
    }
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
        {
          "label": "Naver Mapを開く",
          "url": "https://map.naver.com/"
        },
        {
          "label": "KakaoMapを開く",
          "url": "https://map.kakao.com/"
        }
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
          {
            "tag": "WOWPASS T1",
            "place": "第1ターミナル・B1 空港鉄道改札前＆1F 到着ロビー",
            "desc": "一般列車改札付近および1階7〜8番ゲート周辺のオレンジ色のキオスク"
          },
          {
            "tag": "WOWPASS T2",
            "place": "第2ターミナル・B1 交通センター",
            "desc": "空港鉄道改札向かいの交通センター内"
          },
          {
            "tag": "T-money",
            "place": "1F 到着ロビーおよびB1 コンビニ（CU・GS25・セブンイレブン）",
            "desc": "レジで24時間購入可能、地下鉄駅内の交通カード自販機で現金チャージ対応"
          }
        ]
      },
      "links": [
        {
          "label": "WOWPASS 公式設置場所マップ",
          "url": "https://www.wowpass.io/locations"
        },
        {
          "label": "T-money 公式案内",
          "url": "https://pay.tmoney.co.kr/"
        },
        {
          "label": "仁川空港 フロアガイド",
          "url": "https://www.airport.kr/ap_ko/1461/subview.do"
        }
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
          {
            "tag": "セルフレジ",
            "place": "バーコード読取 → 決済手段選択 → カード／現金決済",
            "desc": "読み取りエラーや操作に迷ったときはスタッフに声をかけてください。"
          },
          {
            "tag": "現金（KRW）",
            "place": "交通カードチャージ・伝統市場・小規模食堂",
            "desc": "ATM利用時は海外カード手数料や決済通貨の選択を確認してください。"
          },
          {
            "tag": "ゴミ処理",
            "place": "繁華街の路上ゴミ箱は少なめ",
            "desc": "カップや包装は持ち歩き、宿泊先または駅構内のゴミ箱に捨てましょう。"
          }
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
          {
            "tag": "荷物預かり",
            "place": "主要地下鉄／KTX駅ロッカー・宿泊先フロント",
            "desc": "貴重品はロッカーに入れず、常に身につけて持ち歩いてください。"
          },
          {
            "tag": "チェックイン／アウト",
            "place": "一般的にチェックイン15時・チェックアウト11時前後",
            "desc": "深夜到着になる場合は宿泊施設やホストへ事前に連絡しましょう。"
          },
          {
            "tag": "ゴミ分別",
            "place": "一般ゴミ・リサイクル・生ゴミを分別",
            "desc": "韓屋や貸切宿を利用する際は案内された分別ルールに従ってください。"
          }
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
          {
            "scene": "基本のあいさつ",
            "kr": "안녕하세요",
            "pron": "Annyeonghaseyo",
            "meaning": "こんにちは（Hello）",
            "tip": "入店時やスタッフ・相手に声をかけるときの最も基本的なあいさつです。"
          },
          {
            "scene": "お詫び・すみません",
            "kr": "죄송합니다",
            "pron": "Joesonghamnida",
            "meaning": "すみません／申し訳ありません（I'm sorry / Excuse me）",
            "tip": "ぶつかったときや道をふさいだとき、配慮をお願いするときに丁寧に使えます。"
          },
          {
            "scene": "注文するとき",
            "kr": "주문할게요",
            "pron": "Jumunhalgeyo",
            "meaning": "注文します（I'd like to order）",
            "tip": "食堂やカフェでスタッフを呼ぶときや注文を始めるときに便利です。"
          },
          {
            "scene": "お会計のとき",
            "kr": "계산해 주세요",
            "pron": "Gyesanhae juseyo",
            "meaning": "お会計をお願いします（Bill / Check, please）",
            "tip": "レジへ向かうときや精算をお願いするときに使う表現です。"
          },
          {
            "scene": "辛さ控えめ",
            "kr": "맵지 않게 해 주세요",
            "pron": "Maepji anhge hae juseyo",
            "meaning": "辛くしないでください（Not spicy, please）",
            "tip": "スープや麺類、トッポッキ、ソース系料理で辛さを抑えたいときに役立ちます。"
          },
          {
            "scene": "持ち帰り・包装",
            "kr": "포장해 주세요",
            "pron": "Pojanghae juseyo",
            "meaning": "持ち帰りにしてください／包んでください（For takeout / Pack this）",
            "tip": "ドリンクやスイーツのテイクアウト、食べきれなかった料理の包みを頼むときに使います。"
          },
          {
            "scene": "トイレの場所",
            "kr": "화장실 어디예요?",
            "pron": "Hwajangsil eodiyeyo?",
            "meaning": "トイレはどこですか？（Where is the restroom?）",
            "tip": "駅や商業施設、飲食店でトイレの場所を聞くときにすぐ使えます。"
          },
          {
            "scene": "写真をお願いする",
            "kr": "사진 찍어 주실 수 있나요?",
            "pron": "Sajin jjigeo jusil su innayo?",
            "meaning": "写真を撮っていただけますか？（Could you take a photo?）",
            "tip": "観光スポットでスマホやカメラを差し出しながら丁寧に頼めるフレーズです。"
          }
        ]
      }
    },
    {
      "id": 3,
      "category": "food",
      "badge": "食事・文化・トイレ",
      "title": "食堂・カフェ・宿泊マナー＆トイレ利用のコツ",
      "summary": "チップ習慣なし、一人ご飯の注文基準、靴を脱ぐ文化、商業施設トイレの暗証番号案内です。",
      "detail": "韓国の飲食店にはチップの習慣がなく、おかずは呼び出しベルやセルフコーナーを利用することが多いです。焼肉や鍋料理は2人前以上からの注文基準がある場合があるため、一人旅ではキンパ・軽食、クッパ（スープご飯）、丼もの、フードコートが気楽です。韓屋や部屋での靴の脱ぎ履きや、商業施設トイレのドア暗証番号（レシートに記載されることもあります）も事前に確認しましょう。",
      "ctaLabel": "マナー・トイレを見る",
      "image": "./images/tip-food.png",
      "locationGuide": {
        "heading": "食事・宿泊・トイレのチェックポイント",
        "items": [
          {
            "tag": "食事／一人旅",
            "place": "チップ不要・呼び出しベル・2人前注文に注意",
            "desc": "一人ご飯にはキンパ／軽食、クッパ・カルグクス、丼もの、フードコートがおすすめです。"
          },
          {
            "tag": "カフェ／宿泊",
            "place": "キオスク注文・利用時間・靴を脱ぐ習慣",
            "desc": "韓屋や座敷スペース・宿の玄関で靴を脱ぐ必要があるか確認しましょう。"
          },
          {
            "tag": "トイレ",
            "place": "男女表示・建物の暗証番号・備品確認",
            "desc": "ビル内トイレの施錠暗証番号がレシートに書かれている場合もあります。"
          }
        ]
      }
    },
    {
      "id": 14,
      "category": "entry",
      "badge": "入国・ビザ・税関",
      "title": "入国チェックポイント、ビザ確認＆税関・免税案内",
      "summary": "入国手続きとパスポート携行、滞在ビザの確認、税関申告・免税ショッピングのポイントです。",
      "detail": "出発前に国籍に応じたビザ・入国要件を確認し、入国後も免税（Tax-Free）ショッピングや宿泊手続きのためにパスポートを安全に携行してください。税関では持ち込み制限・申告対象品目や免税枠の規定を守る必要があります。",
      "ctaLabel": "入国・ビザ・税関を見る",
      "image": "./images/tip-entry.png",
      "locationGuide": {
        "heading": "入国・ビザ・税関の基本チェックポイント",
        "items": [
          {
            "tag": "入国確認",
            "place": "入国審査＆本人確認・パスポート携行",
            "desc": "タックスリ refund やホテルチェックインなどに備えてパスポートを管理しましょう。"
          },
          {
            "tag": "ビザ確認",
            "place": "ビザ免除・電子渡航許可・ビザ要件を事前確認",
            "desc": "航空券予約前に滞在可能な資格や期間を確認してください。"
          },
          {
            "tag": "税関・免税",
            "place": "制限品目の申告＆免税範囲の遵守",
            "desc": "動植物や畜産物などの持ち込み制限品目や申告対象を必ず確認しましょう。"
          }
        ]
      },
      "links": [
        {
          "label": "関税庁（Korea Customs）",
          "url": "https://www.customs.go.kr/english/main.do"
        },
        {
          "label": "HiKorea（ハイコリア）",
          "url": "https://www.hikorea.go.kr/"
        }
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
        "express": {
          "title": "直通列車（Express）",
          "tag": "43分・ノンストップ",
          "meta": "座席指定制・オレンジ色",
          "stops": "停車駅：仁川空港1・2ターミナル ↔ ソウル駅 直行（途中停車なし）。"
        },
        "allStop": {
          "title": "一般列車（All-Stop）",
          "tag": "約66分・14駅",
          "meta": "T-money乗車・青色",
          "stops": "停車駅：仁川空港1・2ターミナル、雲西、黔岩、桂陽、金浦空港、麻谷ナル、デジタルメディアシティ（DMC）、弘大入口、孔徳、ソウル駅など。"
        }
      },
      "links": [
        {
          "label": "空港鉄道（AREX）公式サイト",
          "url": "https://www.arex.or.kr/"
        }
      ]
    },
    {
      "id": 5,
      "category": "apps",
      "badge": "翻訳・タクシー",
      "title": "Papago、Kakao T＆海外向けUberの活用",
      "summary": "Papagoでメニューを翻訳し、Kakao Tや海外アカウント・カードでも使いやすいUberでタクシーを呼びましょう。",
      "detail": "飲食店のメニューはPapagoの「画像」翻訳機能ですぐに読み取れます。韓国ではUberが国内タクシーサービスと連携しており、海外アカウントやカードでもタクシー配車が利用できます。",
      "ctaLabel": "Papago・Kakao T・Uberリンク",
      "image": "./images/tip-taxi.png",
      "links": [
        {
          "label": "Naver Papago",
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
          "label": "Uber Korea",
          "url": "https://www.uber.com/kr/ko/"
        }
      ]
    },
    {
      "id": 6,
      "category": "emergency",
      "badge": "24時間対応",
      "title": "観光案内・通訳ホットライン1330を活用する",
      "summary": "24時間無料の多言語通訳、観光案内、不便申告サービスを提供しています。",
      "detail": "言葉が通じないときや道に迷ったときは、韓国国内から1330へ電話してください。緊急通報は警察112、消防・救急は119です。",
      "ctaLabel": "観光公社サイトへ移動",
      "image": "./images/tip-1330.png",
      "links": [
        {
          "label": "Visit Korea（多言語サイト）",
          "url": "https://english.visitkorea.or.kr/"
        }
      ]
    },
    {
      "id": 7,
      "category": "emergency",
      "badge": "ステップ1・空港通信",
      "title": "到着後の最初のミッション：eSIM、SIMカード、ポケットWi-Fi",
      "summary": "仁川空港到着ロビーにあるSKT・KT・LG U+のカウンター位置と連絡先を確認しましょう。",
      "detail": "1）eSIM：出発前にオンライン購入し、空港Wi-FiでQRコード登録。2）物理SIM：到着ロビーのSKT・KT・LG U+ブースでパスポートを提示。3）ポケットWi-Fi：複数人利用に便利で、出国時に返却します。",
      "ctaLabel": "通信社カウンター＆連絡先",
      "image": "./images/tip-sim.png",
      "locationGuide": {
        "heading": "仁川空港 通信社（SKT・KT・LG U+）位置＆連絡先",
        "items": [
          {
            "tag": "SK Telecom",
            "place": "T1 1F 到着ロビー（2〜3番、12〜13番出口付近）／T2 1F",
            "desc": "ローミングカスタマーセンター：+82-2-6343-9000"
          },
          {
            "tag": "KT ローミング",
            "place": "T1 1F 到着ロビー（4〜5番、9〜10番出口付近）／T2 1F",
            "desc": "ローミングカスタマーセンター：+82-2-2190-0901"
          },
          {
            "tag": "LG U+",
            "place": "T1 1F 到着ロビー（6〜8番、10〜11番出口付近）／T2 1F",
            "desc": "ローミングカスタマーセンター：+82-1544-0010"
          }
        ]
      },
      "links": [
        {
          "label": "SKT ローミング",
          "url": "https://www.skroaming.com/"
        },
        {
          "label": "KT ローミング",
          "url": "https://roaming.kt.com/"
        },
        {
          "label": "LG U+ ローミング",
          "url": "https://www.lguplus.com/ib-roaming/eng/pc/main"
        }
      ]
    },
    {
      "id": 8,
      "category": "transport",
      "badge": "ステップ2・リムジンバス",
      "title": "仁川空港リムジンバス：主要都市別の路線・バス番号・乗り場",
      "summary": "1階到着エリアの乗り場からソウル主要拠点（明洞・弘大・江南）や各地へ直行します。",
      "detail": "1階到着ロビー内のチケットカウンターまたは屋外の券売機で行き先の乗車券を購入し、該当する乗り場番号へ向かいましょう。ドライバーがスーツケースをトランクに積み込みます。",
      "ctaLabel": "バス番号＆乗り場を見る",
      "image": "./images/tip-bus.png",
      "locationGuide": {
        "heading": "主な行き先別バス番号＆第1ターミナル 1F 乗り場",
        "items": [
          {
            "tag": "6001 / 6015番",
            "place": "ソウル 明洞・乙支路・東大門方面",
            "desc": "T1 1F 5B / 11B 乗り場・約15〜20分間隔で運行"
          },
          {
            "tag": "6002番",
            "place": "ソウル 弘大入口・新村・鐘路方面",
            "desc": "T1 1F 5B 乗り場・弘大中心部へ直通"
          },
          {
            "tag": "6009 / 6000番",
            "place": "ソウル 江南駅・カロスキル・COEX方面",
            "desc": "T1 1F 4A / 7A 乗り場・オリンピック大路経由"
          },
          {
            "tag": "地方市外バス",
            "place": "釜山・大邱・大田・慶州・束草など各地",
            "desc": "T1 1F 11〜13番ゲート付近の乗り場（窓口での座席予約がおすすめ）"
          }
        ]
      },
      "links": [
        {
          "label": "仁川空港 バス路線・乗り場案内",
          "url": "https://www.airport.kr/ap_ko/1504/subview.do"
        },
        {
          "label": "市外バス予約（Bustago）",
          "url": "https://www.bustago.or.kr/"
        }
      ]
    },
    {
      "id": 10,
      "category": "transport",
      "badge": "ステップ2・レンタカー",
      "title": "仁川空港レンタカー：デスク位置・公式サイト・国際免許証",
      "summary": "T1 1階およびT2地下1階のデスクで車両受取が可能！原本の国際運転免許証（IDP）が必須です。",
      "detail": "車両受け取り時は通常、「パスポート＋自国の運転免許証＋ジュネーブ条約に基づく原本の国際運転免許証（IDP）」の3点を提示する必要があります。デジタル免許証やコピーは原則認められません。",
      "ctaLabel": "レンタカーデスク＆予約",
      "image": "./images/tip-rentcar.png",
      "locationGuide": {
        "heading": "仁川空港 レンタカー案内デスク位置",
        "items": [
          {
            "tag": "第1ターミナル",
            "place": "1F 到着ロビー東側（13〜14番ゲート付近）",
            "desc": "ロッテレンタカー・SKレンタカーの空港デスクエリア"
          },
          {
            "tag": "第2ターミナル",
            "place": "B1 交通センター（東側／西側コンコース付近）",
            "desc": "鉄道・バス乗り場近くのレンタカーカウンター"
          }
        ]
      },
      "links": [
        {
          "label": "ロッテレンタカー 公式サイト",
          "url": "https://www.lotterentacar.net/hp/eng/reservation/index.do"
        },
        {
          "label": "SKレンタカー 公式サイト",
          "url": "https://www.skcarrental.com/eng/"
        }
      ]
    }
  ],
  "fx": {
    "title": "リアルタイム為替レート → KRW（ウォン）",
    "subtitle": "主要通貨1単位あたりのウォン換算とクイック計算機",
    "converterLabel": "ウォンクイック換算機",
    "amountPlaceholder": "金額を入力",
    "updatedPrefix": "更新時刻：",
    "fallbackNote": "基準レート（通信遅延時の代替値）",
    "currencies": {
      "USD": "米ドル (USD)",
      "EUR": "ユーロ (EUR)",
      "JPY": "日本円 (JPY)",
      "CNY": "中国元 (CNY)",
      "THB": "タイバーツ (THB)",
      "MXN": "メキシコペソ (MXN)",
      "BRL": "ブラジルレアル (BRL)",
      "SAR": "サウジアラビアリアル (SAR)",
      "AED": "UAEディルハム (AED)",
      "RUB": "ロシアルーブル (RUB)",
      "KZT": "カザフスタンテンゲ (KZT)",
      "UZS": "ウズベキスタンスム (UZS)",
      "MNT": "モンゴルトゥグルグ (MNT)"
    }
  },
  "itineraries": {
    "sectionTitle": "地域別おすすめ旅行日程",
    "sectionSubtitle": "ソウル・釜山・江原道（束草・東海岸）・済州島・仁川（松島・月尾島・江華島）・京畿北部・京畿東部（加平・楊平）・京畿南部（龍仁）・全羅道（全州韓屋村・グルメ）・大田（聖心堂）の日別移動と目安料金です。",
    "openBtn": "日別詳細を見る",
    "transitLabel": "公共交通・移動手段",
    "fareLabel": "目安料金",
    "plans": [
      {
        "id": "seoul-4d",
        "badge": "ソウル・3泊4日",
        "title": "ソウル定番3泊4日ベストコース",
        "summary": "景福宮・北村韓屋村・仁寺洞、南山／漢江ビュー、弘大カルチャーと明洞グルメを巡る基本コース。",
        "image": "./images/city-seoul.png",
        "days": [
          {
            "day": "1日目",
            "title": "仁川空港到着・交通カード・明洞エリア",
            "detail": "空港到着 → SIM/eSIM・T-money準備 → 空港鉄道またはリムジンバスでソウルへ → 明洞の屋台・グルメ巡り。",
            "transit": "空港鉄道（AREX）一般列車または空港リムジンバス（6001、6015番）＋ 地下鉄4号線 明洞駅",
            "oneWayFare": "空港鉄道＋地下鉄 約₩4,750 / リムジンバス 約₩17,000",
            "image": "./images/seoul-day1-myeongdong.gif"
          },
          {
            "day": "2日目",
            "title": "景福宮・北村韓屋村・仁寺洞／益善洞",
            "detail": "午前に景福宮を見学 → 北村の韓屋路地と益善洞でカフェタイム → 仁寺洞の茶館や雑貨店を散策。",
            "transit": "地下鉄3号線（景福宮駅・安国駅）またはソウル市内バス（109、171、272番）",
            "oneWayFare": "約₩1,400〜₩1,550",
            "image": "./images/seoul-day2-gyeongbokgung.gif"
          },
          {
            "day": "3日目",
            "title": "弘大エリア・漢江またはNソウルタワー",
            "detail": "弘大のショップや食堂めぐり → 漢江公園の散歩またはNソウルタワーからの夜景鑑賞。",
            "transit": "地下鉄2号線（弘大入口駅）＋ 4号線（明洞駅）または南山循環バス（01A・01B番）",
            "oneWayFare": "約₩1,550〜₩1,650",
            "image": "./images/seoul-day3-namsan-hanriver.gif"
          },
          {
            "day": "4日目",
            "title": "聖水洞散策・空港移動および帰国",
            "detail": "聖水洞のカフェやポップアップを楽しんだあと、空港鉄道またはリムジンバスで仁川空港へ。",
            "transit": "地下鉄2号線（聖水駅）→ 空港鉄道（AREX）または空港リムジンバス",
            "oneWayFare": "約₩4,750〜₩17,000",
            "image": "./images/seoul-day4-seongsu.gif"
          }
        ]
      },
      {
        "id": "busan-3d",
        "badge": "釜山・2泊3日",
        "title": "釜山の海＆街並み2泊3日コース",
        "summary": "海雲台ブルーラインパーク海岸列車、甘川文化村、チャガルチ市場の海鮮、広安里の夜景を巡るコース。",
        "image": "./images/city-busan.png",
        "days": [
          {
            "day": "1日目",
            "title": "釜山へ移動・海雲台＆ブルーラインパーク",
            "detail": "KTXまたは航空便で釜山へ → 尾浦〜青沙浦の海岸列車と海雲台周辺の散策。",
            "transit": "KTX（ソウル駅→釜山駅）＋ 釜山地下鉄2号線（海雲台駅）または急行バス（1003番）",
            "oneWayFare": "KTX一般席片道 約₩54,400 / 市内地下鉄・バス 約₩1,500〜₩2,100",
            "image": "./images/busan-day1-haeundae.gif"
          },
          {
            "day": "2日目",
            "title": "甘川文化村＆チャガルチ・BIFF広場",
            "detail": "カラフルな路地が広がる甘川文化村の散策 → チャガルチ市場の海鮮と南浦洞グルメ。",
            "transit": "釜山地下鉄1号線（チャガルチ駅）＋ マウルバス（沙下1-1、西区2、2-2番）",
            "oneWayFare": "約₩1,500〜₩1,600",
            "image": "./images/busan-day2-gamcheon.gif"
          },
          {
            "day": "3日目",
            "title": "広安里オーシャンビュー・帰路へ",
            "detail": "広安大橋を望む海辺カフェでひと休み → 釜山駅KTXまたは金海空港へ移動。",
            "transit": "釜山地下鉄2号線（広安駅）または釜山・金海軽電鉄",
            "oneWayFare": "約₩1,500〜₩2,100",
            "image": "./images/busan-day3-gwangalli.gif"
          }
        ]
      },
      {
        "id": "gangwon-3d",
        "badge": "江原道（束草・東海岸）・2泊3日",
        "title": "江原道 束草＆東海岸2泊3日コース",
        "summary": "開放的な東海岸の海と束草観光水産市場（中央市場）、雪岳山の自然、海岸移動を楽しむコース。",
        "image": "./images/city-gangwon.png",
        "days": [
          {
            "day": "1日目",
            "title": "束草海水浴場・永郎湖／永琴亭・束草観光水産市場",
            "detail": "東海岸の束草海水浴場を散策 → 永琴亭からの海景 → 束草市場でタッカンジョンやイカスンデを味わう。",
            "transit": "市外／高速バスで束草へ ＋ 束草市内バス（7、7-1、9、9-1番）",
            "oneWayFare": "束草市内バス カード 約₩1,530（現金 ₩1,700）",
            "image": "./images/gangwon-day1-sokcho-beach.gif"
          },
          {
            "day": "2日目",
            "title": "雪岳山国立公園＆東海岸の移動",
            "detail": "雪岳山の権金城ケーブルカーまたは散策コース → 東海岸ルートへ移動。",
            "transit": "束草市内バス（7番または7-1番 雪岳山・東海岸方面）",
            "oneWayFare": "約₩1,530〜₩2,500",
            "image": "./images/gangwon-day2-seoraksan.gif"
          },
          {
            "day": "3日目",
            "title": "東海の朝散歩・帰路へ",
            "detail": "東海岸のオーシャンビューカフェでゆったり朝時間 → バスターミナルへ移動して帰路へ。",
            "transit": "束草市内バス（7、7-1番）→ 束草市外／高速バスターミナル",
            "oneWayFare": "カード 約₩1,530",
            "image": "./images/gangwon-day3-east-coast-morning.gif"
          }
        ]
      },
      {
        "id": "jeju-4d",
        "badge": "済州島・3泊4日",
        "title": "済州島の自然＆海岸3泊4日コース",
        "summary": "城山日出峰、オルム・海辺カフェ、黒豚やみかんスイーツまで巡る済州の定番コース。",
        "image": "./images/city-jeju.png",
        "days": [
          {
            "day": "1日目",
            "title": "済州到着＆海岸散策",
            "detail": "済州空港到着 → 海辺のカフェと海岸沿いの散歩。",
            "transit": "済州空港発 市内バス（200番台・300番台）または空港リムジンバス（600、800番）",
            "oneWayFare": "一般バス カード 約₩1,150 / 空港バス 約₩1,300〜₩5,500",
            "image": "./images/jeju-day1-jeju-coast.gif"
          },
          {
            "day": "2日目",
            "title": "城山日出峰＆済州東部",
            "detail": "城山日出峰周辺の散策 → 渉地可支（ソプチコジ）や東部海岸。",
            "transit": "済州幹線・急行バス（111番、210番台 城山方面）",
            "oneWayFare": "一般 約₩1,150 / 急行 約₩2,000〜₩3,000",
            "image": "./images/jeju-day2-seongsan-ilchulbong.gif"
          },
          {
            "day": "3日目",
            "title": "オルム／茶畑＆西部の夕景",
            "detail": "オルム散策や茶博物館 → 西部海岸のサンセットと黒豚焼肉。",
            "transit": "済州市内・急行バス（150番台・250番台）または空港バス600番",
            "oneWayFare": "約₩1,150〜₩4,500",
            "image": "./images/jeju-day3-jeju-sunset.gif"
          },
          {
            "day": "4日目",
            "title": "東門在来市場・済州空港から出発",
            "detail": "東門市場でみかんのお菓子やお土産を探したあと済州国際空港へ。",
            "transit": "東門市場付近の済州市内バス → 済州国際空港",
            "oneWayFare": "カード 約₩1,150（現金 ₩1,200）",
            "image": "./images/jeju-day4-dongmun-market.gif"
          }
        ]
      },
      {
        "id": "incheon-ganghwa-1n2d",
        "badge": "仁川・1泊2日",
        "title": "仁川（松島・月尾島）＋ 江華島 1泊2日定番コース",
        "summary": "1日目は松島セントラルパーク・チャイナタウン・月尾島の海辺、2日目は江華島（伝灯寺大雄殿・摩尼山）を巡る1泊2日コースです。",
        "image": "./images/incheon-day1-songdo-chinatown.gif",
        "days": [
          {
            "day": "1日目",
            "title": "松島セントラルパーク・チャイナタウン・月尾島の海",
            "detail": "チャイナタウン・松月洞および松島セントラルパーク水辺の散策 → 月尾島の海岸遊歩道と観覧車ビュー → 仁川市内または江華方面の宿へ。",
            "transit": "首都圏電鉄1号線（仁川駅）・仁川地下鉄1号線（セントラルパーク駅）および仁川市内バス",
            "oneWayFare": "電鉄・市内バス 約₩1,400〜₩1,650 / 区間タクシー 約₩7,000〜₩18,000",
            "image": "./images/incheon-day1-songdo-chinatown.gif"
          },
          {
            "day": "2日目",
            "title": "江華島 伝灯寺大雄殿・摩尼山 → 帰路へ",
            "detail": "江華島へ移動 → 伝灯寺大雄殿を見学 → 摩尼山周辺の散策路を歩いたあと帰路へ。島内のバス本数が限られるため、レンタカーや区間タクシーの活用が便利です。",
            "transit": "仁川／首都圏方面の広域・市外バスまたはレンタカー ＋ 江華島内の区間タクシー／車移動",
            "oneWayFare": "市外・広域バス 約₩2,500〜₩5,500 / 江華内タクシー区間別 約₩10,000〜₩25,000 / レンタカー 1日 約₩45,000〜₩80,000",
            "image": "./images/incheon-ganghwa-jeondeungsa-daeungjeon.gif"
          }
        ]
      },
      {
        "id": "incheon-ganghwa-2n3d",
        "badge": "仁川・2泊3日",
        "title": "仁川市内＆海岸 ＋ 江華島 ゆったり2泊3日コース",
        "summary": "松島・月尾島と江華島の伝灯寺大雄殿・摩尼山を移動の負担を抑えてゆったり楽しむ2泊3日コースです。",
        "image": "./images/incheon-day2-seaside-airport.gif",
        "days": [
          {
            "day": "1日目",
            "title": "松島セントラルパーク＆チャイナタウン",
            "detail": "チャイナタウンでの食事と散策 → 夕暮れ〜夜の水辺散歩（松島セントラルパーク）→ 仁川市内泊。",
            "transit": "首都圏電鉄1号線・仁川地下鉄1号線または市内バス",
            "oneWayFare": "約₩1,400〜₩1,650",
            "image": "./images/incheon-day1-songdo-chinatown.gif"
          },
          {
            "day": "2日目",
            "title": "月尾島の海辺 → 江華島 伝灯寺大雄殿",
            "detail": "月尾島の海辺を散歩したあと江華島へ → 伝灯寺大雄殿を見学し海辺やカフェで休憩 → 江華島泊。",
            "transit": "市内バス（2、15、45番など）および江華方面バスまたはレンタカー",
            "oneWayFare": "バス 約₩1,500〜₩5,000 / 江華区間タクシー 約₩10,000〜₩25,000",
            "image": "./images/incheon-ganghwa-jeondeungsa-daeungjeon.gif"
          },
          {
            "day": "3日目",
            "title": "江華島 摩尼山散策・帰路へ",
            "detail": "摩尼山の散策・トレッキングで締めくくり → 仁川空港またはソウル／首都圏へ戻ります。",
            "transit": "江華島内バス・タクシーまたはレンタカー → 空港鉄道（AREX）／広域・市外バスへ接続",
            "oneWayFare": "バス 約₩1,500〜₩5,500 / レンタカー 1日換算 約₩45,000〜₩80,000",
            "image": "./images/incheon-ganghwa-manisan.gif"
          }
        ]
      },
      {
        "id": "gyeonggi-bukbu-2n3d",
        "badge": "京畿道北部・2泊3日",
        "title": "京畿道北部 ゆったり2泊3日ツアーコース",
        "summary": "高陽・坡州・東豆川・抱川の主要スポットを無理のない移動で巡る2泊3日コースです。",
        "image": "./images/gyeonggi-bukbu-haengjusanseong-sunset.gif",
        "days": [
          {
            "day": "1日目",
            "title": "高陽（一山湖水公園・幸州山城）・坡州へ出発",
            "detail": "一山湖水公園を散策 → 幸州山城からの夕日展望 → 坡州出版都市および臨津閣平和ヌリ一帯を見学 → 坡州／高陽泊。",
            "transit": "電鉄・バスまたはレンタカー",
            "oneWayFare": "電鉄・バス 約₩2,000〜₩4,000 / 区間タクシー 約₩10,000〜₩20,000",
            "image": "./images/gyeonggi-bukbu-haengjusanseong-sunset.gif"
          },
          {
            "day": "2日目",
            "title": "坡州 → 東豆川 → 抱川へ移動",
            "detail": "坡州を出発（馬場湖つり橋ルートも選択可）→ 東豆川ニジモリスタジオ → 抱川へ移動して抱川アートバレーを見学 → 抱川泊。",
            "transit": "レンタカー（48〜72時間目安 約₩90,000〜₩250,000台＋燃料・通行料）またはバス＋郊外タクシー",
            "oneWayFare": "レンタカー 1日換算 約₩45,000〜₩85,000 / 郊外タクシー区間別 約₩12,000〜₩25,000",
            "image": "./images/pocheon-art-valley.gif"
          },
          {
            "day": "3日目",
            "title": "抱川 テラファンタジア・帰路へ",
            "detail": "抱川テラファンタジアの見学とゆったりカフェタイム → ソウル／首都圏へ戻ります。",
            "transit": "レンタカー返却または広域・市外バス＋抱川タクシー",
            "oneWayFare": "広域・市外バス 約₩4,000〜₩7,000 / 抱川タクシー 約₩12,000〜₩25,000",
            "image": "./images/pocheon-terra-fantasia.gif"
          }
        ]
      },
      {
        "id": "gapyeong-1n2d",
        "badge": "京畿道東部 · 加平 1泊2日",
        "title": "加平 南怡島・キャンプ・樹木園 1泊2日定番コース",
        "summary": "南怡島の散策とキャンプ場滞在、樹木園の自然コースを1泊2日にまとめた加平コースです。",
        "image": "./images/gyeonggi-dongbu-thumbnail.gif",
        "days": [
          {
            "day": "1日目",
            "title": "加平へ移動 · 南怡島散策 · キャンプ場で休息",
            "detail": "加平到着 → 南怡島の水辺・森の散策路を歩く → 加平のキャンプ場（またはグランピング・宿泊施設）にチェックインして夜を満喫。",
            "transit": "京春線・ITX青春または市外・広域バス ＋ 加平エリアのタクシーまたはレンタカー",
            "oneWayFare": "電車・バス 約₩2,000〜₩7,000 / 区間タクシー 約₩10,000〜₩25,000 / レンタカー 1日 約₩45,000〜₩85,000",
            "image": "./images/gapyeong-nami-island.gif"
          },
          {
            "day": "2日目",
            "title": "加平樹木園散策 · 帰路へ",
            "detail": "午前中に加平の樹木園で自然を満喫 → カフェ・昼食のあとソウル／首都圏へ戻る。",
            "transit": "レンタカーまたは加平の地域バス・タクシー → 京春線・バスへ乗り継ぎ",
            "oneWayFare": "バス・タクシー区間別 約₩2,000〜₩25,000 / レンタカー 1日換算 約₩45,000〜₩85,000",
            "image": "./images/gapyeong-arboretum-camping.gif"
          }
        ]
      },
      {
        "id": "gapyeong-2n3d",
        "badge": "京畿道東部 · 加平 2泊3日",
        "title": "加平 南怡島・樹木園・キャンプ ゆったり2泊3日コース",
        "summary": "南怡島、樹木園、キャンプ場ステイまで加平の自然・癒やし要素を2泊3日でゆったり楽しむコースです。",
        "image": "./images/gyeonggi-dongbu-thumbnail.gif",
        "days": [
          {
            "day": "1日目",
            "title": "加平到着 · 南怡島めぐり · 宿泊チェックイン",
            "detail": "加平へ移動 → 南怡島の遊歩道・フォトスポット巡り → 宿泊施設にチェックインして落ち着いた夜を過ごす。",
            "transit": "京春線・ITXまたは市外・広域バス／レンタカー",
            "oneWayFare": "電車・バス 約₩2,000〜₩7,500 / レンタカー 1日 約₩45,000〜₩85,000",
            "image": "./images/gapyeong-nami-island.gif"
          },
          {
            "day": "2日目",
            "title": "加平樹木園 · キャンプ場ステイ",
            "detail": "樹木園を散策 → 加平のキャンプ場へ移動し、アウトドアでの休息とキャンプ時間を楽しむ。",
            "transit": "レンタカーがおすすめ、または加平エリアのタクシーと地域バスを併用",
            "oneWayFare": "区間タクシー 約₩10,000〜₩25,000 / レンタカー 1日 約₩45,000〜₩85,000",
            "image": "./images/gapyeong-arboretum-camping.gif"
          },
          {
            "day": "3日目",
            "title": "朝の散策・カフェ · 帰路へ",
            "detail": "キャンプ場・宿泊先の片付けと周辺の水辺・森カフェでひと休み → ソウル／首都圏へ戻る。",
            "transit": "レンタカー返却または加平駅・ターミナル経由の電車・バス",
            "oneWayFare": "電車・バス 約₩2,000〜₩7,500",
            "image": "./images/gapyeong-arboretum-camping.gif"
          }
        ]
      },
      {
        "id": "yangpyeong-1n2d",
        "badge": "京畿道東部 · 楊平 1泊2日",
        "title": "楊平 八堂ダムサイクリング＆ペンション滞在 1泊2日",
        "summary": "八堂〜楊平の水辺サイクリングコースと川沿い・山麓ペンションでの休息を1泊2日に込めた楊平コースです。",
        "image": "./images/gyeonggi-dongbu-thumbnail.gif",
        "days": [
          {
            "day": "1日目",
            "title": "八堂〜楊平サイクリングコース · ペンションチェックイン",
            "detail": "八堂ダム周辺から楊平方面へ続く水辺サイクリングを楽しみ、川沿いや山麓のペンションにチェックインしてゆったり休息。",
            "transit": "京義中央線・KTXまたはバス・車 ＋ 水辺サイクリングコースおよびペンション区間タクシー・送迎・車移動",
            "oneWayFare": "電車・バス 約₩2,000〜₩6,500 / 自転車レンタル・区間タクシー別（タクシー 約₩8,000〜₩22,000）",
            "image": "./images/yangpyeong-paldang-bike.gif"
          },
          {
            "day": "2日目",
            "title": "ペンションで朝の休息・カフェ · 帰路へ",
            "detail": "ペンション周辺を散歩してチェックアウト → 近くのカフェでくつろいだあとソウル／首都圏へ戻る。",
            "transit": "タクシー・車または楊平駅・バスターミナル経由の京義中央線・バス",
            "oneWayFare": "電車・バス 約₩2,000〜₩6,500 / 区間タクシー 約₩8,000〜₩22,000",
            "image": "./images/yangpyeong-paldang-bike.gif"
          }
        ]
      },
      {
        "id": "yongin-1n2d",
        "badge": "京畿道南部 · 龍仁 1泊2日",
        "title": "龍仁 韓国民俗村＆エバーランド 1泊2日コース",
        "summary": "伝統韓屋や公演を楽しめる韓国民俗村とテーマパーク「エバーランド」を1泊2日に分けて巡る龍仁コースです。",
        "image": "./images/yongin-thumbnai.png",
        "days": [
          {
            "day": "1日目",
            "title": "韓国民俗村散策 · 宿泊チェックイン",
            "detail": "朝鮮時代の街並みや民俗公演を楽しんだあと、器興・エバーランド周辺のホテルやリゾートにチェックインしてゆったり休息。",
            "transit": "盆唐線・広域バス連携 ＋ 上葛駅方面からの移動またはタクシー",
            "oneWayFare": "バス・電鉄 約₩1,800〜₩3,500 / 区間タクシー別途",
            "image": "./images/yongin-day1-folk-village.gif"
          },
          {
            "day": "2日目",
            "title": "エバーランド満喫 · 帰路へ",
            "detail": "朝からエバーランドのアトラクションやガーデン、パレードを楽しんだあとソウル／首都圏へ戻る。",
            "transit": "エバーライン（軽電鉄）＋ 盆唐線／広域バス乗り換えまたは直行座席バス",
            "oneWayFare": "公共交通 約₩2,000〜₩4,200",
            "image": "./images/yongin-day2-everland.gif"
          }
        ]
      },
      {
        "id": "jeolla-3d",
        "badge": "全羅道（全州）・2泊3日",
        "title": "全羅道 全州韓屋村＆グルメ2泊3日コース",
        "summary": "全州韓屋村や慶基殿・南部市場、そして「味のふるさと」と呼ばれる全羅道の食文化を味わうコース。",
        "image": "./images/city-jeolla.png",
        "days": [
          {
            "day": "1日目",
            "title": "全州韓屋村散策＆全州ビビンバ",
            "detail": "伝統瓦の屋根が連なる全州韓屋村の路地巡り → 全州ビビンバと全羅道のおかず・郷土料理を堪能。",
            "transit": "全州駅から119番、または全州市外・高速バスターミナルから79番市内バス → 韓屋村・殿洞聖堂下車",
            "oneWayFare": "交通カード 約₩1,650（現金 ₩1,700）",
            "image": "./images/jeolla-day1-jeonju-hanok.gif"
          },
          {
            "day": "2日目",
            "title": "慶基殿・殿洞聖堂・南部市場ヤシジャン",
            "detail": "慶基殿と殿洞聖堂を見学 → 梧木台から韓屋村を一望 → 南部市場の屋台グルメと青年モール散策。",
            "transit": "全州市内バス（79、119、508番など）または市内タクシー",
            "oneWayFare": "バス カード 約₩1,650 / タクシー 約₩7,000〜₩8,000",
            "image": "./images/jeolla-day2-nambu-night-market.gif"
          },
          {
            "day": "3日目",
            "title": "伝統茶屋＆全羅道グルメで締めくくり",
            "detail": "韓屋茶屋でお茶を一杯 → 全羅道の名物料理を楽しんだあと駅・バスターミナルへ。",
            "transit": "全州市内バス（79、119番）→ 全州駅またはバスターミナル",
            "oneWayFare": "交通カード 約₩1,650",
            "image": "./images/jeolla-day3-hanok-tea.gif"
          }
        ]
      },
      {
        "id": "daejeon-2d",
        "badge": "大田・1泊2日",
        "title": "大田 聖心堂＆旧市街1泊2日コース",
        "summary": "有名ベーカリー「聖心堂」巡りや中央市場のカルグクス・トゥブドゥルチギ、大清湖／市内散策コース。",
        "image": "./images/city-daejeon.png",
        "days": [
          {
            "day": "1日目",
            "title": "大田 聖心堂めぐり＆中央市場グルメ",
            "detail": "大田を代表するベーカリー聖心堂へ → 中央市場周辺でカルグクスや豆腐のピリ辛炒め（トゥブドゥルチギ）を味わう。",
            "transit": "大田地下鉄1号線（中央路駅・大田駅）または大田市内バス",
            "oneWayFare": "約₩1,400〜₩1,550",
            "image": "./images/daejeon-day1-sungsimdang.gif"
          },
          {
            "day": "2日目",
            "title": "市内公園／大清湖散策＆帰路へ",
            "detail": "市内公園や大清湖方面でゆったり過ごし → 大田駅・複合ターミナルから帰路へ。",
            "transit": "大田市内バス（101、311、606番など）および大田地下鉄1号線",
            "oneWayFare": "約₩1,400〜₩1,550",
            "image": "./images/daejeon-day2-daecheongho.gif"
          }
        ]
      }
    ]
  },
  "destinations": {
    "sectionTitle": "地域別おすすめ旅行地",
    "sectionSubtitle": "ソウル、釜山、江原道、済州島、仁川（松島・月尾島・江華島）、京畿道北部、京畿道東部（加平・楊平）、京畿道南部（龍仁）、全羅道、大田の日程をチェックしましょう。",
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
      "budget": {
        "label": "コスパ節約型",
        "perDayKrw": 85000,
        "desc": "粉食・チキン／定食中心、地下鉄・バス利用メイン"
      },
      "standard": {
        "label": "標準バランス型",
        "perDayKrw": 155000,
        "desc": "一般的な食堂・カフェ・入場料・タクシーを一部利用"
      },
      "comfort": {
        "label": "ゆったり快適型",
        "perDayKrw": 260000,
        "desc": "焼肉・外食の割合高め、ショッピング・タクシー・体験も余裕あり"
      }
    },
    "transfers": {
      "allstop": {
        "label": "空港鉄道 一般列車（往復）",
        "krw": 9500
      },
      "express": {
        "label": "空港鉄道 直通列車（往復）",
        "krw": 22000
      },
      "bus": {
        "label": "空港リムジンバス（往復）",
        "krw": 34000
      }
    },
    "estimatedTotalKrw": "予想合計金額（ウォン）",
    "perDayAvg": "1日あたりの食費・交通・観光",
    "transferCostLabel": "空港往復移動費",
    "priceBenchmarksTitle": "現地平均物価の目安",
    "benchmarks": [
      {
        "item": "地下鉄／市内バス 基本運賃",
        "price": "約₩1,400〜₩1,550"
      },
      {
        "item": "キンパ・軽食・定食 1食",
        "price": "₩8,000〜₩13,000"
      },
      {
        "item": "フライドチキン 1羽（チェーン目安）",
        "price": "₩18,000〜₩24,000"
      },
      {
        "item": "カフェ アメリカーノ／ラテ",
        "price": "₩4,500〜₩6,500"
      },
      {
        "item": "サムギョプサル・焼肉外食（1人目安）",
        "price": "₩18,000〜₩30,000"
      }
    ],
    "taxiSectionTitle": "都市別 中型タクシー基本料金（目安）",
    "taxiNote": "中型タクシー基本運賃の目安です（自治体改定や深夜割増により変動する場合があります）。",
    "taxiFares": [
      {
        "region": "ソウル・仁川・釜山",
        "fare": "₩4,800"
      },
      {
        "region": "大邱",
        "fare": "₩4,500"
      },
      {
        "region": "大田・光州・済州・江原・全羅",
        "fare": "₩4,000〜₩4,800"
      }
    ]
  }
};
