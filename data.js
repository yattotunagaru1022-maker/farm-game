(() => {
  const SEASON_ORDER = ["春", "夏", "秋", "冬"];
  const DAYS_PER_SEASON = 10;

  const WEATHER_TYPES = [
    { id: "sunny", name: "はれ", weight: 46 },
    { id: "cloudy", name: "くもり", weight: 22 },
    { id: "rain", name: "あめ", weight: 18 },
    { id: "storm", name: "あらし", weight: 8 },
    { id: "heat", name: "もうしょ", weight: 4 },
    { id: "snow", name: "ゆき", weight: 2 }
  ];

  const RESIDENTS = [
    { id: "sora", name: "むいちろう" },
    { id: "yui", name: "キルア" },
    { id: "kai", name: "ひえい" },
    { id: "mio", name: "てるまさ" }
  ];

  const FESTIVALS = {
    "春": [
      { day: 3, name: "はるの花まつり" },
      { day: 8, name: "たねこうかん会" }
    ],
    "夏": [
      { day: 2, name: "川あそび大会" },
      { day: 9, name: "ほたる夜まつり" }
    ],
    "秋": [
      { day: 4, name: "しゅうかくまつり" },
      { day: 10, name: "やきいも大会" }
    ],
    "冬": [
      { day: 5, name: "ゆきあそび祭" },
      { day: 9, name: "年末市" }
    ]
  };

  const TOOL_UPGRADES = {
    till: { name: "くわ", baseCost: 900, maxLevel: 7 },
    water: { name: "じょうろ", baseCost: 1100, maxLevel: 7 },
    seed: { name: "たねまき道具", baseCost: 1000, maxLevel: 7 },
    harvest: { name: "しゅうかく道具", baseCost: 1300, maxLevel: 7 },
    stamina: { name: "体力トレーニング", baseCost: 1500, maxLevel: 5 },
    seedEconomy: { name: "たね仕入れ術", baseCost: 1700, maxLevel: 5 },
    shipping: { name: "出荷交渉術", baseCost: 1800, maxLevel: 5 },
    land: { name: "土地交渉術", baseCost: 2200, maxLevel: 5 },
    helper: { name: "小人指揮術", baseCost: 2000, maxLevel: 5 },
    livestock: { name: "飼育技術", baseCost: 1900, maxLevel: 5 },
    rareseed: { name: "レア種探索術", baseCost: 2400, maxLevel: 5 },
    fishingYield: { name: "つりりょうアップ", baseCost: 1800, maxLevel: 5 },
    fishingLuck: { name: "でっかいさかなさがし", baseCost: 2200, maxLevel: 5 }
  };

  const seedPlans = [
    { id: "turnip", seedName: "かぶのたね", produceName: "かぶ", season: "春", growDays: 2, waterNeed: 2, regrowDays: 0, tier: 1 },
    { id: "potato", seedName: "じゃがいものたね", produceName: "じゃがいも", season: "春", growDays: 3, waterNeed: 3, regrowDays: 0, tier: 1 },
    { id: "carrot", seedName: "にんじんのたね", produceName: "にんじん", season: "春", growDays: 3, waterNeed: 3, regrowDays: 0, tier: 1 },
    { id: "onion", seedName: "たまねぎのたね", produceName: "たまねぎ", season: "春", growDays: 4, waterNeed: 3, regrowDays: 0, tier: 1 },
    { id: "cabbage", seedName: "キャベツのたね", produceName: "キャベツ", season: "春", growDays: 4, waterNeed: 4, regrowDays: 0, tier: 2 },
    { id: "spinach", seedName: "ほうれん草のたね", produceName: "ほうれん草", season: "春", growDays: 3, waterNeed: 3, regrowDays: 0, tier: 2 },
    { id: "pea", seedName: "えんどうのたね", produceName: "えんどう豆", season: "春", growDays: 5, waterNeed: 4, regrowDays: 2, tier: 2 },
    { id: "strawberry", seedName: "いちごのたね", produceName: "いちご", season: "春", growDays: 6, waterNeed: 5, regrowDays: 2, tier: 3 },

    { id: "tomato", seedName: "トマトのたね", produceName: "トマト", season: "夏", growDays: 4, waterNeed: 4, regrowDays: 2, tier: 1 },
    { id: "corn", seedName: "とうもろこしのたね", produceName: "とうもろこし", season: "夏", growDays: 5, waterNeed: 4, regrowDays: 2, tier: 1 },
    { id: "cucumber", seedName: "きゅうりのたね", produceName: "きゅうり", season: "夏", growDays: 4, waterNeed: 4, regrowDays: 2, tier: 1 },
    { id: "eggplant", seedName: "なすのたね", produceName: "なす", season: "夏", growDays: 5, waterNeed: 4, regrowDays: 2, tier: 1 },
    { id: "pepper", seedName: "パプリカのたね", produceName: "パプリカ", season: "夏", growDays: 5, waterNeed: 5, regrowDays: 2, tier: 2 },
    { id: "melon", seedName: "メロンのたね", produceName: "メロン", season: "夏", growDays: 7, waterNeed: 6, regrowDays: 0, tier: 3 },
    { id: "watermelon", seedName: "すいかのたね", produceName: "すいか", season: "夏", growDays: 8, waterNeed: 6, regrowDays: 0, tier: 3 },
    { id: "okra", seedName: "オクラのたね", produceName: "オクラ", season: "夏", growDays: 4, waterNeed: 4, regrowDays: 2, tier: 2 },

    { id: "pumpkin", seedName: "かぼちゃのたね", produceName: "かぼちゃ", season: "秋", growDays: 6, waterNeed: 5, regrowDays: 0, tier: 2 },
    { id: "sweetpotato", seedName: "さつまいものたね", produceName: "さつまいも", season: "秋", growDays: 6, waterNeed: 5, regrowDays: 0, tier: 2 },
    { id: "rice", seedName: "いねのたね", produceName: "お米", season: "秋", growDays: 7, waterNeed: 6, regrowDays: 0, tier: 2 },
    { id: "daikon", seedName: "大根のたね", produceName: "大根", season: "秋", growDays: 4, waterNeed: 4, regrowDays: 0, tier: 1 },
    { id: "burdock", seedName: "ごぼうのたね", produceName: "ごぼう", season: "秋", growDays: 5, waterNeed: 4, regrowDays: 0, tier: 1 },
    { id: "chestnut", seedName: "くりのたね", produceName: "くり", season: "秋", growDays: 7, waterNeed: 5, regrowDays: 0, tier: 3 },
    { id: "apple", seedName: "りんごの苗", produceName: "りんご", season: "秋", growDays: 8, waterNeed: 6, regrowDays: 3, tier: 3 },
    { id: "mushroom", seedName: "きのこの菌床", produceName: "きのこ", season: "秋", growDays: 4, waterNeed: 3, regrowDays: 2, tier: 2 },

    { id: "broccoli", seedName: "ブロッコリーのたね", produceName: "ブロッコリー", season: "冬", growDays: 5, waterNeed: 4, regrowDays: 0, tier: 1 },
    { id: "cauliflower", seedName: "カリフラワーのたね", produceName: "カリフラワー", season: "冬", growDays: 5, waterNeed: 4, regrowDays: 0, tier: 1 },
    { id: "leek", seedName: "ねぎのたね", produceName: "ねぎ", season: "冬", growDays: 4, waterNeed: 3, regrowDays: 0, tier: 1 },
    { id: "kale", seedName: "ケールのたね", produceName: "ケール", season: "冬", growDays: 5, waterNeed: 4, regrowDays: 0, tier: 2 },
    { id: "winterbean", seedName: "白豆のたね", produceName: "白豆", season: "冬", growDays: 5, waterNeed: 4, regrowDays: 0, tier: 2 },
    { id: "lotus", seedName: "れんこんの苗", produceName: "れんこん", season: "冬", growDays: 6, waterNeed: 5, regrowDays: 0, tier: 2 },
    { id: "citrus", seedName: "みかんの苗", produceName: "みかん", season: "冬", growDays: 7, waterNeed: 5, regrowDays: 3, tier: 3 },
    { id: "snowherb", seedName: "ゆきハーブのたね", produceName: "ゆきハーブ", season: "冬", growDays: 4, waterNeed: 3, regrowDays: 2, tier: 3 }
  ];

  function rarityByTier(tier) {
    if (tier === 1) return "ふつう";
    if (tier === 2) return "レア";
    return "とてもレア";
  }

  function seedBuyPrice(plan) {
    return 40 + plan.tier * 35 + plan.growDays * 6;
  }

  function produceSellPrice(plan) {
    return 70 + plan.tier * 60 + plan.growDays * 12 + plan.waterNeed * 4;
  }

  const CROPS = seedPlans.map((plan) => {
    const seedId = `${plan.id}_seed`;
    const produceId = `${plan.id}_crop`;
    return {
      id: plan.id,
      name: plan.produceName,
      season: plan.season,
      growDays: plan.growDays,
      waterNeed: plan.waterNeed,
      regrowDays: plan.regrowDays,
      seedItemId: seedId,
      produceItemId: produceId,
      seasonalBonus: 1.25,
      outSeasonPenalty: 0.75,
      eventGrowthBonus: 1,
      tier: plan.tier,
      icon: "🌱"
    };
  });

  const seedItems = seedPlans.map((plan) => ({
    id: `${plan.id}_seed`,
    name: plan.seedName,
    category: "種",
    buy: seedBuyPrice(plan),
    sell: 8,
    rarity: rarityByTier(plan.tier),
    source: "おみせ",
    description: `${plan.season}に育ちやすい、${plan.produceName}のたね。`
  }));

  const cropItems = seedPlans.map((plan) => ({
    id: `${plan.id}_crop`,
    name: plan.produceName,
    category: "収穫物",
    buy: 0,
    sell: produceSellPrice(plan),
    rarity: rarityByTier(plan.tier),
    source: "畑で収穫",
    description: `${plan.season}の畑でとれる${plan.produceName}。`
  }));

  const animalItems = [
    { id: "egg", name: "たまご", category: "動物産物", buy: 0, sell: 100, rarity: "ふつう", source: "にわとり", description: "にわとりがおむすびみたいに産んだ。" },
    { id: "milk", name: "ミルク", category: "動物産物", buy: 0, sell: 140, rarity: "ふつう", source: "うし", description: "あさしぼりのミルク。" },
    { id: "wool", name: "羊毛", category: "動物産物", buy: 0, sell: 220, rarity: "レア", source: "イベント入手", description: "ふわふわの毛。" },
    { id: "goat_milk", name: "ヤギミルク", category: "動物産物", buy: 0, sell: 200, rarity: "レア", source: "イベント入手", description: "こくのあるミルク。" },
    { id: "duck_egg", name: "あひるのたまご", category: "動物産物", buy: 0, sell: 180, rarity: "レア", source: "イベント入手", description: "大きめのたまご。" },
    { id: "honey", name: "はちみつ", category: "動物産物", buy: 0, sell: 240, rarity: "とてもレア", source: "イベント入手", description: "花の香りがする。" }
  ];

  const cookingItems = [
    { id: "wheat_flour", name: "小麦粉", category: "料理素材", buy: 120, sell: 40, rarity: "ふつう", source: "おみせ", description: "パンやおかしに使える。" },
    { id: "rice_flour", name: "米粉", category: "料理素材", buy: 140, sell: 50, rarity: "ふつう", source: "おみせ", description: "もっちり料理に。" },
    { id: "butter", name: "バター", category: "料理素材", buy: 180, sell: 70, rarity: "ふつう", source: "おみせ", description: "香りづけに便利。" },
    { id: "cheese", name: "チーズ", category: "料理素材", buy: 220, sell: 90, rarity: "レア", source: "おみせ", description: "こくが出る。" },
    { id: "sugar", name: "さとう", category: "料理素材", buy: 90, sell: 25, rarity: "ふつう", source: "おみせ", description: "あまくする材料。" },
    { id: "salt", name: "しお", category: "料理素材", buy: 70, sell: 20, rarity: "ふつう", source: "おみせ", description: "味をととのえる。" },
    { id: "soy_sauce", name: "しょうゆ", category: "料理素材", buy: 120, sell: 40, rarity: "ふつう", source: "おみせ", description: "和風の味つけ。" },
    { id: "miso", name: "みそ", category: "料理素材", buy: 130, sell: 45, rarity: "ふつう", source: "おみせ", description: "体があたたまる。" }
  ];

  const resourceItems = [
    { id: "soft_wood", name: "やわらか木材", category: "鉱石/木材", buy: 0, sell: 80, rarity: "ふつう", source: "伐採イベント", description: "工作用の木材。" },
    { id: "hard_wood", name: "かたい木材", category: "鉱石/木材", buy: 0, sell: 130, rarity: "レア", source: "伐採イベント", description: "強い道具づくりに。" },
    { id: "stone", name: "石ころ", category: "鉱石/木材", buy: 0, sell: 60, rarity: "ふつう", source: "採掘イベント", description: "よく見つかる石。" },
    { id: "iron_ore", name: "鉄こう石", category: "鉱石/木材", buy: 0, sell: 170, rarity: "レア", source: "採掘イベント", description: "金属加工に使える。" },
    { id: "silver_ore", name: "銀こう石", category: "鉱石/木材", buy: 0, sell: 250, rarity: "レア", source: "採掘イベント", description: "光るこう石。" },
    { id: "gold_ore", name: "金こう石", category: "鉱石/木材", buy: 0, sell: 420, rarity: "とてもレア", source: "採掘イベント", description: "高値で売れる。" },
    { id: "clay", name: "ねんど", category: "鉱石/木材", buy: 0, sell: 90, rarity: "ふつう", source: "採掘イベント", description: "レンガの材料。" },
    { id: "crystal", name: "水晶", category: "鉱石/木材", buy: 0, sell: 360, rarity: "とてもレア", source: "採掘イベント", description: "透き通る宝石。" }
  ];

  const consumableItems = [
    { id: "feed_mix", name: "どうぶつエサ", category: "消耗品", buy: 45, sell: 0, rarity: "ふつう", source: "おみせ", description: "動物にあげる基本のエサ。" },
    { id: "energy_snack", name: "げんきスナック", category: "消耗品", buy: 120, sell: 20, rarity: "ふつう", source: "おみせ", description: "たいりょく+2。" },
    { id: "energy_juice", name: "げんきジュース", category: "消耗品", buy: 220, sell: 30, rarity: "レア", source: "おみせ", description: "たいりょく+4。" },
    { id: "rain_totem", name: "あめのおふだ", category: "消耗品", buy: 280, sell: 40, rarity: "レア", source: "おみせ", description: "翌日の雨率アップ。" },
    { id: "growth_powder", name: "せいちょうの粉", category: "消耗品", buy: 260, sell: 45, rarity: "レア", source: "おみせ", description: "作物の成長を助ける。" },
    { id: "friend_cookie", name: "なかよしクッキー", category: "消耗品", buy: 200, sell: 35, rarity: "レア", source: "おみせ", description: "住人となかよしになりやすい。" }
  ];

  const specialtyItems = [
    { id: "spring_medal", name: "はるメダル", category: "特産品", buy: 0, sell: 500, rarity: "とてもレア", source: "季節イベント", description: "春の大会記念メダル。" },
    { id: "summer_medal", name: "なつメダル", category: "特産品", buy: 0, sell: 500, rarity: "とてもレア", source: "季節イベント", description: "夏の大会記念メダル。" },
    { id: "autumn_medal", name: "あきメダル", category: "特産品", buy: 0, sell: 500, rarity: "とてもレア", source: "季節イベント", description: "秋の大会記念メダル。" },
    { id: "winter_medal", name: "ふゆメダル", category: "特産品", buy: 0, sell: 500, rarity: "とてもレア", source: "季節イベント", description: "冬の大会記念メダル。" },
    { id: "village_flag", name: "むらの旗", category: "特産品", buy: 0, sell: 650, rarity: "とてもレア", source: "住人イベント", description: "村長からもらえる旗。" },
    { id: "golden_seed", name: "きんのたね", category: "特産品", buy: 0, sell: 1000, rarity: "とてもレア", source: "上級依頼", description: "ふしぎな輝きのたね。" }
  ];

  const fishItems = [
    { id: "sardine", name: "いわし", category: "収穫物", buy: 0, sell: 120, rarity: "ふつう", source: "うみでつり", description: "むれでおよぐ ちいさなさかな。" },
    { id: "horse_mackerel", name: "あじ", category: "収穫物", buy: 0, sell: 150, rarity: "ふつう", source: "うみでつり", description: "にんきのさかな。" },
    { id: "salmon", name: "さけ", category: "収穫物", buy: 0, sell: 260, rarity: "レア", source: "うみでつり", description: "みに はりがあるさかな。" },
    { id: "tuna", name: "まぐろ", category: "収穫物", buy: 0, sell: 420, rarity: "とてもレア", source: "うみでつり", description: "おおきくて たかくうれるさかな。" },
    { id: "sea_bream", name: "たい", category: "収穫物", buy: 0, sell: 280, rarity: "レア", source: "うみでつり", description: "あかくて りっぱなさかな。" },
    { id: "squid", name: "いか", category: "収穫物", buy: 0, sell: 220, rarity: "レア", source: "うみでつり", description: "やわらかい うみのさち。" },
    { id: "octopus", name: "たこ", category: "収穫物", buy: 0, sell: 260, rarity: "レア", source: "うみでつり", description: "あしがたくさんの さかな。" },
    { id: "shrimp", name: "えび", category: "収穫物", buy: 0, sell: 210, rarity: "ふつう", source: "うみでつり", description: "ぷりぷりの えび。" },
    { id: "clam", name: "はまぐり", category: "収穫物", buy: 0, sell: 180, rarity: "ふつう", source: "うみでつり", description: "うまみたっぷりの かい。" },
    { id: "scallop", name: "ほたて", category: "収穫物", buy: 0, sell: 300, rarity: "レア", source: "うみでつり", description: "にくあつの かい。" },
    { id: "crab", name: "かに", category: "収穫物", buy: 0, sell: 320, rarity: "レア", source: "うみでつり", description: "はさみが りっぱなかに。" },
    { id: "eel", name: "うなぎ", category: "収穫物", buy: 0, sell: 360, rarity: "レア", source: "うみでつり", description: "ながい さかな。" },
    { id: "giant_fish", name: "でっかいさかな", category: "収穫物", buy: 0, sell: 2000, rarity: "とてもレア", source: "うみでつり", description: "めったにつれない とくだいサイズ。" }
  ];

  const ITEM_CATALOG = [
    ...seedItems,
    ...cropItems,
    ...fishItems,
    ...animalItems,
    ...cookingItems,
    ...resourceItems,
    ...consumableItems,
    ...specialtyItems
  ];

  const ITEM_INDEX = Object.fromEntries(ITEM_CATALOG.map((item) => [item.id, item]));

  const eventTemplates = [
    { id: "daily_1", type: "日次", title: "村のおそうじ", weight: 8, condition: {}, effect: { kind: "money", value: 80 }, message: "おそうじのお礼をもらった。" },
    { id: "daily_2", type: "日次", title: "畑の小さな発見", weight: 7, condition: {}, effect: { kind: "item", id: "soft_wood", qty: 1 }, message: "木材をひろった。" },
    { id: "daily_3", type: "日次", title: "朝の体操", weight: 6, condition: {}, effect: { kind: "energy", value: 2 }, message: "体操してたいりょくが上がった。" },
    { id: "daily_4", type: "日次", title: "道端の花", weight: 5, condition: {}, effect: { kind: "friendshipAll", value: 1 }, message: "住人と笑顔であいさつ。" },
    { id: "daily_5", type: "日次", title: "市場セール", weight: 4, condition: {}, effect: { kind: "priceBoost", category: "収穫物", ratio: 1.2, days: 2 }, message: "収穫物の値段が少し上がった。" },
    { id: "daily_6", type: "日次", title: "養鶏のコツ", weight: 4, condition: {}, effect: { kind: "item", id: "egg", qty: 1 }, message: "たまごをおすそわけ。" },
    { id: "daily_7", type: "日次", title: "牛舎の見学", weight: 4, condition: {}, effect: { kind: "item", id: "milk", qty: 1 }, message: "ミルクをもらった。" },
    { id: "daily_8", type: "日次", title: "山のひろいもの", weight: 3, condition: {}, effect: { kind: "item", id: "stone", qty: 2 }, message: "石ころを見つけた。" },
    { id: "daily_9", type: "日次", title: "鉱山うわさ", weight: 2, condition: {}, effect: { kind: "item", id: "iron_ore", qty: 1 }, message: "鉄こう石をひろった。" },
    { id: "daily_10", type: "日次", title: "小鳥のお礼", weight: 2, condition: {}, effect: { kind: "item", id: "honey", qty: 1 }, message: "はちみつを見つけた。" },
    { id: "daily_11", type: "日次", title: "とくばい", weight: 3, condition: {}, effect: { kind: "priceDrop", category: "種", ratio: 0.85, days: 1 }, message: "たねが安く買える日。" },
    { id: "daily_12", type: "日次", title: "元気応援", weight: 4, condition: {}, effect: { kind: "item", id: "energy_snack", qty: 1 }, message: "げんきスナックをもらった。" },

    { id: "weather_1", type: "天候", title: "やさしい雨", weight: 7, condition: { weather: "rain" }, effect: { kind: "autoWater" }, message: "雨で畑がしっとりした。" },
    { id: "weather_2", type: "天候", title: "大雨", weight: 4, condition: { weather: "rain" }, effect: { kind: "growth", value: 1 }, message: "雨で作物がのびた。" },
    { id: "weather_3", type: "天候", title: "強風", weight: 3, condition: { weather: "storm" }, effect: { kind: "energy", value: -2 }, message: "風が強くてつかれた。" },
    { id: "weather_4", type: "天候", title: "猛暑", weight: 3, condition: { weather: "heat" }, effect: { kind: "energy", value: -3 }, message: "あつくて体力がへった。" },
    { id: "weather_5", type: "天候", title: "雪あそび", weight: 3, condition: { weather: "snow" }, effect: { kind: "friendshipAll", value: 1 }, message: "雪あそびでなかよし度アップ。" },
    { id: "weather_6", type: "天候", title: "晴天ボーナス", weight: 5, condition: { weather: "sunny" }, effect: { kind: "energy", value: 2 }, message: "天気がよくて元気いっぱい。" },
    { id: "weather_7", type: "天候", title: "くもり空", weight: 5, condition: { weather: "cloudy" }, effect: { kind: "money", value: 40 }, message: "手伝いのお礼をもらった。" },
    { id: "weather_8", type: "天候", title: "雨の特売", weight: 3, condition: { weather: "rain" }, effect: { kind: "priceBoost", category: "料理素材", ratio: 1.15, days: 1 }, message: "料理素材の売値が少しアップ。" },
    { id: "weather_9", type: "天候", title: "猛暑の工夫", weight: 2, condition: { weather: "heat" }, effect: { kind: "item", id: "growth_powder", qty: 1 }, message: "せいちょうの粉をもらった。" },
    { id: "weather_10", type: "天候", title: "雪の恵み", weight: 2, condition: { weather: "snow" }, effect: { kind: "item", id: "crystal", qty: 1 }, message: "水晶が顔を出した。" },
    { id: "weather_11", type: "天候", title: "雷雨注意", weight: 2, condition: { weather: "storm" }, effect: { kind: "priceDrop", category: "収穫物", ratio: 0.9, days: 1 }, message: "市場が不安定になった。" },
    { id: "weather_12", type: "天候", title: "風向き良好", weight: 3, condition: { weather: "sunny" }, effect: { kind: "item", id: "wheat_flour", qty: 1 }, message: "粉ものセットをもらった。" },

    { id: "season_1", type: "季節", title: "春の芽吹き", weight: 5, condition: { season: "春" }, effect: { kind: "growth", value: 1 }, message: "春の力で作物が育った。" },
    { id: "season_2", type: "季節", title: "春まつり", weight: 2, condition: { season: "春", dayInSeason: 3 }, effect: { kind: "item", id: "spring_medal", qty: 1 }, message: "春まつりのメダルを獲得。" },
    { id: "season_3", type: "季節", title: "夏の日ざし", weight: 5, condition: { season: "夏" }, effect: { kind: "priceBoost", category: "収穫物", ratio: 1.15, days: 2 }, message: "夏野菜が高く売れる。" },
    { id: "season_4", type: "季節", title: "夏まつり", weight: 2, condition: { season: "夏", dayInSeason: 9 }, effect: { kind: "item", id: "summer_medal", qty: 1 }, message: "夏まつりのメダルを獲得。" },
    { id: "season_5", type: "季節", title: "秋の収穫祭", weight: 4, condition: { season: "秋" }, effect: { kind: "money", value: 120 }, message: "収穫祭のボーナスを獲得。" },
    { id: "season_6", type: "季節", title: "秋まつり", weight: 2, condition: { season: "秋", dayInSeason: 4 }, effect: { kind: "item", id: "autumn_medal", qty: 1 }, message: "秋まつりのメダルを獲得。" },
    { id: "season_7", type: "季節", title: "冬の保存食", weight: 4, condition: { season: "冬" }, effect: { kind: "item", id: "miso", qty: 1 }, message: "冬にうれしい保存食をもらった。" },
    { id: "season_8", type: "季節", title: "冬まつり", weight: 2, condition: { season: "冬", dayInSeason: 9 }, effect: { kind: "item", id: "winter_medal", qty: 1 }, message: "冬まつりのメダルを獲得。" },

    { id: "resident_1", type: "住人", title: "むいちろうの応援", weight: 4, condition: { residentMin: { sora: 3 } }, effect: { kind: "money", value: 100 }, message: "むいちろうが応援金をくれた。" },
    { id: "resident_2", type: "住人", title: "キルアのおすそわけ", weight: 4, condition: { residentMin: { yui: 3 } }, effect: { kind: "item", id: "friend_cookie", qty: 1 }, message: "キルアからクッキーをもらった。" },
    { id: "resident_3", type: "住人", title: "ひえいの道具講座", weight: 3, condition: { residentMin: { kai: 4 } }, effect: { kind: "upgradeDiscount", tool: "till", ratio: 0.8, days: 2 }, message: "くわ強化がしばらく安くなる。" },
    { id: "resident_4", type: "住人", title: "てるまさの水やり術", weight: 3, condition: { residentMin: { mio: 4 } }, effect: { kind: "upgradeDiscount", tool: "water", ratio: 0.8, days: 2 }, message: "じょうろ強化がしばらく安くなる。" },
    { id: "resident_5", type: "住人", title: "なかよし総会", weight: 2, condition: { friendshipTotalMin: 18 }, effect: { kind: "item", id: "village_flag", qty: 1 }, message: "村の旗をプレゼントされた。" },
    { id: "resident_6", type: "住人", title: "住人のお願い", weight: 3, condition: { friendshipTotalMin: 10 }, effect: { kind: "money", value: 150 }, message: "手伝いのお礼をもらった。" },
    { id: "resident_7", type: "住人", title: "キルアから感謝のたまご", weight: 3, condition: { residentMin: { yui: 5 } }, effect: { kind: "item", id: "duck_egg", qty: 1 }, message: "キルアから特別なたまごをもらった。" },
    { id: "resident_8", type: "住人", title: "牧場の秘密", weight: 1, condition: { friendshipTotalMin: 26 }, effect: { kind: "item", id: "golden_seed", qty: 1 }, message: "きんのたねを手に入れた。" },

    { id: "market_1", type: "市場", title: "野菜人気", weight: 3, condition: {}, effect: { kind: "priceBoost", category: "収穫物", ratio: 1.3, days: 2 }, message: "収穫物の相場が急上昇。" },
    { id: "market_2", type: "市場", title: "素材不足", weight: 2, condition: {}, effect: { kind: "priceBoost", category: "料理素材", ratio: 1.25, days: 2 }, message: "料理素材が高く売れる。" },
    { id: "market_3", type: "市場", title: "木材フェア", weight: 2, condition: {}, effect: { kind: "priceBoost", category: "鉱石/木材", ratio: 1.25, days: 2 }, message: "木材と鉱石の相場アップ。" },
    { id: "market_4", type: "市場", title: "出荷あふれ", weight: 2, condition: {}, effect: { kind: "priceDrop", category: "収穫物", ratio: 0.8, days: 1 }, message: "作物の相場が下がった。" },
    { id: "market_5", type: "市場", title: "観光客ラッシュ", weight: 2, condition: {}, effect: { kind: "priceBoost", category: "特産品", ratio: 1.4, days: 2 }, message: "特産品が人気。" },
    { id: "market_6", type: "市場", title: "飼料不足", weight: 1, condition: {}, effect: { kind: "priceDrop", category: "消耗品", ratio: 0.85, days: 1 }, message: "消耗品の買値が少し下がった。" }
  ];

  function buildQuestTemplates() {
    const templates = [];
    let counter = 1;
    const deliverPool = [
      ...cropItems.slice(0, 22).map((item) => item.id),
      ...cropItems.slice(22, 32).map((item) => item.id),
      "egg", "milk", "wheat_flour", "butter", "iron_ore", "silver_ore", "honey", "crystal"
    ];

    const difficulties = [
      { id: "初級", qtyMin: 1, qtyMax: 2, rewardBase: 120, friend: 1 },
      { id: "中級", qtyMin: 2, qtyMax: 4, rewardBase: 240, friend: 2 },
      { id: "上級", qtyMin: 3, qtyMax: 6, rewardBase: 420, friend: 3 }
    ];

    for (let i = 0; i < 50; i += 1) {
      const itemId = deliverPool[i % deliverPool.length];
      const diff = difficulties[i % difficulties.length];
      const qty = diff.qtyMin + (i % (diff.qtyMax - diff.qtyMin + 1));
      const residentId = RESIDENTS[i % RESIDENTS.length].id;
      const unlockSeed = i === 12 ? "pumpkin_seed" : i === 28 ? "melon_seed" : null;

      templates.push({
        id: `quest_${counter}`,
        title: `${diff.id}いらい ${counter}`,
        difficulty: diff.id,
        requirements: [{ itemId, qty }],
        reward: {
          money: diff.rewardBase + qty * 40,
          friendship: diff.friend,
          unlockSeed
        },
        residentPool: [residentId],
        description: `${ITEM_INDEX[itemId]?.name || itemId} を ${qty}こ 届けよう。`
      });
      counter += 1;
    }

    return templates;
  }

  const QUEST_TEMPLATES = buildQuestTemplates();

  window.GAME_DATA = {
    VERSION: 3,
    SEASON_ORDER,
    DAYS_PER_SEASON,
    WEATHER_TYPES,
    FESTIVALS,
    RESIDENTS,
    TOOL_UPGRADES,
    CROPS,
    ITEM_CATALOG,
    ITEM_INDEX,
    EVENT_TEMPLATES: eventTemplates,
    QUEST_TEMPLATES
  };
})();
