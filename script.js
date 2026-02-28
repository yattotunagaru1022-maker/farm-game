const SAVE_KEY = "farm_mvp_save_v3";
const LEGACY_KEYS = ["farm_mvp_save_v2", "farm_mvp_save_v1"];
const GRID_SIZE = 5;
const DEV_INFINITE_ENERGY = false;
const DEV_INFINITE_MONEY = false;
const DEV_ALL_ITEMS_OWNED = false;
const INITIAL_PLOTS = 25;
const MAX_PLOTS = 100;
const LAND_EXPAND_STEP = 5;

const {
  VERSION,
  SEASON_ORDER,
  DAYS_PER_SEASON,
  WEATHER_TYPES,
  FESTIVALS,
  RESIDENTS,
  TOOL_UPGRADES,
  CROPS,
  ITEM_CATALOG,
  ITEM_INDEX,
  EVENT_TEMPLATES,
  QUEST_TEMPLATES
} = window.GAME_DATA;

const CROP_INDEX = Object.fromEntries(CROPS.map((crop) => [crop.id, crop]));
const CROP_BY_SEED = Object.fromEntries(CROPS.map((crop) => [crop.seedItemId, crop.id]));
const CROP_BY_PRODUCE = Object.fromEntries(CROPS.map((crop) => [crop.produceItemId, crop.id]));

const TOOL_LIST = [
  { id: "till", label: "くわ", icon: "⛏️" },
  { id: "water", label: "じょうろ", icon: "💧" },
  { id: "harvest", label: "しゅうかく", icon: "🧺" }
];

const HELPERS = [
  { id: "helper_1", name: "たんじろう", rank: 1, cost: 3000 },
  { id: "helper_2", name: "てんげん", rank: 2, cost: 7000 },
  { id: "helper_3", name: "しのぶ", rank: 3, cost: 12000 },
  { id: "helper_4", name: "みつり", rank: 4, cost: 18000 },
  { id: "helper_5", name: "おばない", rank: 5, cost: 26000 },
  { id: "helper_6", name: "れんごく", rank: 6, cost: 36000 },
  { id: "helper_7", name: "ぎゆう", rank: 7, cost: 50000 },
  { id: "helper_8", name: "かなを", rank: 8, cost: 68000 },
  { id: "helper_9", name: "さねみ", rank: 9, cost: 90000 },
  { id: "helper_10", name: "ぎょうめい", rank: 10, cost: 120000 },
  { id: "helper_11", name: "だき", rank: 11, cost: 150000, power: 8 },
  { id: "helper_12", name: "ぎゅうたろう", rank: 12, cost: 190000, power: 10 },
  { id: "helper_13", name: "かいがく", rank: 13, cost: 240000, power: 11 },
  { id: "helper_14", name: "ぎょっこ", rank: 14, cost: 300000, power: 11 },
  { id: "helper_15", name: "はんてんぐ", rank: 15, cost: 370000, power: 12 },
  { id: "helper_16", name: "あかざ", rank: 16, cost: 450000, power: 12 },
  { id: "helper_17", name: "どうま", rank: 17, cost: 540000, power: 13 },
  { id: "helper_18", name: "こくしぼう", rank: 18, cost: 640000, power: 13 },
  { id: "helper_19", name: "むざん", rank: 19, cost: 760000, power: 14 },
  { id: "helper_20", name: "よりいち", rank: 20, cost: 900000, power: 15 }
];
const HELPERS_MAX = HELPERS.length;

const ANIMAL_PRODUCTS = {
  chicken: "egg",
  cow: "milk",
  sheep: "wool",
  goat: "goat_milk",
  duck: "duck_egg"
};

const ANIMAL_SHOP = [
  { id: "cow", name: "うし", icon: "🐄", price: 6000 },
  { id: "sheep", name: "ひつじ", icon: "🐑", price: 7500 },
  { id: "goat", name: "やぎ", icon: "🐐", price: 8200 },
  { id: "duck", name: "あひる", icon: "🦆", price: 5000 }
];

const FISHING_POOL = [
  { id: "sardine", weight: 24 },
  { id: "horse_mackerel", weight: 20 },
  { id: "salmon", weight: 14 },
  { id: "tuna", weight: 6 },
  { id: "shrimp", weight: 16 },
  { id: "clam", weight: 20 },
  { id: "scallop", weight: 10 },
  { id: "squid", weight: 14 },
  { id: "octopus", weight: 10 },
  { id: "sea_bream", weight: 12 },
  { id: "eel", weight: 8 },
  { id: "crab", weight: 10 }
];

const el = {
  dayText: document.getElementById("dayText"),
  seasonText: document.getElementById("seasonText"),
  weatherText: document.getElementById("weatherText"),
  moneyText: document.getElementById("moneyText"),
  energyText: document.getElementById("energyText"),
  toolBar: document.getElementById("toolBar"),
  farmGrid: document.getElementById("farmGrid"),
  landStatus: document.getElementById("landStatus"),
  buyLandBtn: document.getElementById("buyLandBtn"),
  ranchField: document.getElementById("ranchField"),
  lakeText: document.getElementById("lakeText"),
  lakeField: document.getElementById("lakeField"),
  fishBtn: document.getElementById("fishBtn"),
  sleepBtn: document.getElementById("sleepBtn"),
  saveBtn: document.getElementById("saveBtn"),
  loadBtn: document.getElementById("loadBtn"),
  newBtn: document.getElementById("newBtn"),
  animalText: document.getElementById("animalText"),
  feedChickenBtn: document.getElementById("feedChickenBtn"),
  feedCowBtn: document.getElementById("feedCowBtn"),
  feedSheepBtn: document.getElementById("feedSheepBtn"),
  feedGoatBtn: document.getElementById("feedGoatBtn"),
  feedDuckBtn: document.getElementById("feedDuckBtn"),
  helperStatus: document.getElementById("helperStatus"),
  helperList: document.getElementById("helperList"),
  residentList: document.getElementById("residentList"),
  greetBtn: document.getElementById("greetBtn"),
  residentInfo: document.getElementById("residentInfo"),
  questList: document.getElementById("questList"),
  shopList: document.getElementById("shopList"),
  upgradeList: document.getElementById("upgradeList"),
  inventoryList: document.getElementById("inventoryList"),
  shipList: document.getElementById("shipList"),
  todaySalesText: document.getElementById("todaySalesText"),
  sellAllBtn: document.getElementById("sellAllBtn"),
  calendarText: document.getElementById("calendarText"),
  festivalList: document.getElementById("festivalList"),
  eventLog: document.getElementById("eventLog"),
  encyclopediaSummary: document.getElementById("encyclopediaSummary"),
  encyclopediaList: document.getElementById("encyclopediaList"),
  messageText: document.getElementById("messageText"),
  helpBtn: document.getElementById("helpBtn"),
  helpModal: document.getElementById("helpModal"),
  helpCloseBtn: document.getElementById("helpCloseBtn")
};

let state = createInitialState();

function createInitialToolLevels() {
  return Object.fromEntries(Object.keys(TOOL_UPGRADES).map((key) => [key, 1]));
}

function createInitialState() {
  const inventory = Object.fromEntries(ITEM_CATALOG.map((item) => [item.id, 0]));

  const starterSeeds = [
    "turnip_seed", "potato_seed", "tomato_seed", "cucumber_seed",
    "feed_mix", "energy_snack"
  ];
  starterSeeds.forEach((id) => {
    if (inventory[id] !== undefined) inventory[id] += id === "feed_mix" ? 4 : 2;
  });

  const residents = Object.fromEntries(RESIDENTS.map((r) => [r.id, { friendship: 0, greetedToday: false }]));

  const unlockedSeeds = CROPS
    .filter((crop) => crop.tier === 1)
    .map((crop) => crop.seedItemId);

  const init = {
    version: VERSION,
    day: 1,
    money: 5000,
    energy: 12,
    weather: "sunny",
    todaySales: 0,
    selectedTool: "till",
    selectedResidentId: RESIDENTS[0].id,
    land: {
      plotCount: INITIAL_PLOTS,
      maxPlots: MAX_PLOTS,
      step: LAND_EXPAND_STEP
    },
    farm: Array.from({ length: INITIAL_PLOTS }, () => ({
      tilled: false,
      watered: false,
      cropId: null,
      growthDays: 0,
      waterCount: 0,
      ready: false
    })),
    inventory,
    unlockedSeeds,
    dailyRareSeeds: [],
    discoveredItems: new Set(starterSeeds),
    residents,
    animals: {
      chicken: { count: 1, fedToday: false },
      cow: { count: 0, fedToday: false },
      sheep: { count: 0, fedToday: false },
      goat: { count: 0, fedToday: false },
      duck: { count: 0, fedToday: false }
    },
    lake: {
      lastCatchId: null,
      giantEffect: false
    },
    helpers: {
      hiredIds: [],
      assignments: {}
    },
    toolLevels: createInitialToolLevels(),
    activeQuests: [],
    completedQuestIds: [],
    eventLog: ["ゲームをはじめた。"],
    recentEventIds: [],
    modifiers: {
      sellByCategory: {},
      buyByCategory: {},
      upgradeDiscount: {},
      growthBonusDays: 0,
      rainCharmDays: 0
    },
    message: "ようこそ。"
  };

  init.dailyRareSeeds = rollDailyRareSeeds(init.day, init);
  refillQuests(init);
  applyDevAllItemsOwned(init);
  return init;
}

function getSeason(day) {
  const idx = Math.floor((day - 1) / DAYS_PER_SEASON) % SEASON_ORDER.length;
  return SEASON_ORDER[idx];
}

function getDayInSeason(day) {
  return ((day - 1) % DAYS_PER_SEASON) + 1;
}

const CROP_EMOJI = {
  turnip: "🥬",
  potato: "🥔",
  carrot: "🥕",
  onion: "🧅",
  cabbage: "🥬",
  spinach: "🥗",
  pea: "🫛",
  strawberry: "🍓",
  tomato: "🍅",
  corn: "🌽",
  cucumber: "🥒",
  eggplant: "🍆",
  pepper: "🫑",
  melon: "🍈",
  watermelon: "🍉",
  okra: "🫛",
  pumpkin: "🎃",
  sweetpotato: "🍠",
  rice: "🍚",
  daikon: "🥕",
  burdock: "🥕",
  chestnut: "🌰",
  apple: "🍎",
  mushroom: "🍄",
  broccoli: "🥦",
  cauliflower: "🥦",
  leek: "🧅",
  kale: "🥬",
  winterbean: "🫘",
  lotus: "🪷",
  citrus: "🍊",
  snowherb: "🌿"
};

const ITEM_ICON_OVERRIDES = {
  turnip_seed: "🫜",
  turnip_crop: "🫜",
  cucumber_seed: "🥒",
  cucumber_crop: "🥒",
  okra_seed: "🌿",
  okra_crop: "🌿",
  egg: "🥚",
  milk: "🥛",
  wool: "🧶",
  goat_milk: "🥛",
  duck_egg: "🥚",
  sardine: "🐟",
  horse_mackerel: "🐠",
  salmon: "🐟",
  tuna: "🐟",
  sea_bream: "🐡",
  squid: "🦑",
  octopus: "🐙",
  shrimp: "🦐",
  clam: "🦪",
  scallop: "🦪",
  crab: "🦀",
  eel: "🐍",
  giant_fish: "🐋",
  honey: "🍯",
  wheat_flour: "🌾",
  rice_flour: "🌾",
  butter: "🧈",
  cheese: "🧀",
  sugar: "🍬",
  salt: "🧂",
  soy_sauce: "🧴",
  miso: "🫘",
  soft_wood: "🪵",
  hard_wood: "🪵",
  stone: "🪨",
  iron_ore: "⛓️",
  silver_ore: "🥈",
  gold_ore: "🥇",
  clay: "🧱",
  crystal: "💎",
  feed_mix: "🥣",
  energy_snack: "🍪",
  energy_juice: "🧃",
  rain_totem: "☔",
  growth_powder: "🧪",
  friend_cookie: "🍪",
  spring_medal: "🏅",
  summer_medal: "🏅",
  autumn_medal: "🏅",
  winter_medal: "🏅",
  village_flag: "🚩",
  golden_seed: "🌟"
};

function getItemIcon(itemId) {
  if (ITEM_ICON_OVERRIDES[itemId]) return ITEM_ICON_OVERRIDES[itemId];
  const crop = seedCrop(itemId) || CROP_INDEX[CROP_BY_PRODUCE[itemId]];
  if (crop) return CROP_EMOJI[crop.id] || "🌱";

  const item = ITEM_INDEX[itemId];
  if (!item) return "📦";
  if (item.category === "種") return "🌱";
  if (item.category === "収穫物") return "🥕";
  if (item.category === "動物産物") return "🐄";
  if (item.category === "料理素材") return "🍳";
  if (item.category === "鉱石/木材") return "⛏️";
  if (item.category === "消耗品") return "🧪";
  if (item.category === "特産品") return "🏆";
  return "📦";
}

function itemLabel(itemId, name) {
  return `${getItemIcon(itemId)} ${name}`;
}

function createTile() {
  return {
    tilled: false,
    watered: false,
    cropId: null,
    growthDays: 0,
    waterCount: 0,
    ready: false
  };
}

function applyDevAllItemsOwned(next) {
  if (!DEV_ALL_ITEMS_OWNED) return;
  ITEM_CATALOG.forEach((item) => {
    next.inventory[item.id] = Math.max(1, next.inventory[item.id] || 0);
  });
  next.unlockedSeeds = ITEM_CATALOG
    .filter((item) => item.category === "種")
    .map((item) => item.id);
  next.discoveredItems = new Set(ITEM_CATALOG.map((item) => item.id));

  // 開発モード: 道具・小人・土地を最大状態にする
  Object.keys(TOOL_UPGRADES).forEach((key) => {
    next.toolLevels[key] = TOOL_UPGRADES[key].maxLevel || 5;
  });
  next.energy = getMaxEnergy(next);

  next.helpers.hiredIds = HELPERS.map((h) => h.id);
  next.helpers.assignments = Object.fromEntries(HELPERS.map((h) => [h.id, "farm"]));

  next.land.plotCount = next.land.maxPlots;
  while (next.farm.length < next.land.plotCount) next.farm.push(createTile());
  next.dailyRareSeeds = rollDailyRareSeeds(next.day, next);
}

function activeFarmTiles(next) {
  return next.farm.slice(0, next.land.plotCount);
}

function getLandLevel(next) {
  return Math.floor((next.land.plotCount - INITIAL_PLOTS) / next.land.step);
}

function getLandExpandCost(next) {
  const level = getLandLevel(next);
  let cost = 2000 * (level + 1) * (level + 1);
  const landLv = next.toolLevels.land || 1;
  const ratio = Math.max(0.65, 1 - 0.08 * (landLv - 1));
  cost = Math.floor(cost * ratio);
  return Math.max(100, cost);
}

function seedCrop(seedItemId) {
  const cropId = CROP_BY_SEED[seedItemId];
  return cropId ? CROP_INDEX[cropId] : null;
}

function isRareSeed(seedItemId) {
  const crop = seedCrop(seedItemId);
  return !!crop && crop.tier >= 3;
}

function rollDailyRareSeeds(day, next = null) {
  const season = getSeason(day);
  const rareSeeds = CROPS
    .filter((crop) => crop.season === season && crop.tier >= 3)
    .map((crop) => crop.seedItemId);

  if (!rareSeeds.length) return [];
  const luckLv = next?.toolLevels?.rareseed || 1;
  const bonus = Math.floor((luckLv - 1) / 2);
  const pickCount = (day % 2 === 0 ? 2 : 1) + bonus;
  const shuffled = [...rareSeeds].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(pickCount, shuffled.length));
}

function canBuySeed(next, seedItemId) {
  const crop = seedCrop(seedItemId);
  if (!crop) return false;
  const season = getSeason(next.day);
  if (crop.season !== season) return false;
  if (isRareSeed(seedItemId)) return next.dailyRareSeeds.includes(seedItemId);
  return true;
}

function addLog(next, text) {
  next.eventLog.unshift(text);
  next.eventLog = next.eventLog.slice(0, 20);
}

function discover(next, itemId) {
  if (!ITEM_INDEX[itemId]) return;
  next.discoveredItems.add(itemId);
}

function getItemSellPrice(next, itemId) {
  const item = ITEM_INDEX[itemId];
  if (!item) return 0;
  let price = item.sell || 0;
  if (price <= 0) return 0;

  const season = getSeason(next.day);
  const cropId = CROP_BY_PRODUCE[itemId];
  if (cropId) {
    const crop = CROP_INDEX[cropId];
    if (crop.season === season) price = Math.floor(price * crop.seasonalBonus);
    else price = Math.floor(price * crop.outSeasonPenalty);
  }

  const m = next.modifiers.sellByCategory[item.category];
  if (m && m.days > 0) price = Math.floor(price * m.ratio);
  const shippingLv = next.toolLevels.shipping || 1;
  price = Math.floor(price * (1 + 0.05 * (shippingLv - 1)));
  return Math.max(1, price);
}

function getItemBuyPrice(next, itemId) {
  const item = ITEM_INDEX[itemId];
  if (!item || !item.buy) return 0;
  let price = item.buy;
  const m = next.modifiers.buyByCategory[item.category];
  if (m && m.days > 0) price = Math.floor(price * m.ratio);
  if (item.category === "種") {
    const economyLv = next.toolLevels.seedEconomy || 1;
    const ratio = Math.max(0.7, 1 - 0.05 * (economyLv - 1));
    price = Math.floor(price * ratio);
  }
  return Math.max(1, price);
}

function getMaxEnergy(next) {
  const staminaLv = next.toolLevels.stamina || 1;
  return 12 + (staminaLv - 1) * 2;
}

function getUpgradeCost(next, toolKey) {
  const conf = TOOL_UPGRADES[toolKey];
  const level = next.toolLevels[toolKey] || 1;
  let cost = conf.baseCost * level;
  const discount = next.modifiers.upgradeDiscount[toolKey];
  if (discount && discount.days > 0) cost = Math.floor(cost * discount.ratio);
  return Math.max(1, cost);
}

function getAffectedIndices(next, index, level) {
  const row = Math.floor(index / GRID_SIZE);
  const col = index % GRID_SIZE;
  const maxIndex = next.land.plotCount - 1;
  const lv = Math.max(1, level);
  const spanByLevel = { 1: 2, 2: 2, 3: 3, 4: 4, 5: 5 };
  const span = lv >= 5 ? 5 : (spanByLevel[lv] || 2);
  const rows = lv >= 7 ? 3 : (lv >= 6 ? 2 : 1);
  const out = [];
  for (let r = 0; r < rows; r += 1) {
    const nr = row + r;
    if (nr < 0 || nr >= GRID_SIZE) break;
    for (let i = 0; i < span; i += 1) {
      const nc = col + i;
      if (nc < 0 || nc >= GRID_SIZE) break;
      const flat = nr * GRID_SIZE + nc;
      if (flat < 0 || flat > maxIndex) break;
      out.push(flat);
    }
  }
  return out;
}

function weightedPick(eligible, recentIds) {
  const weighted = eligible.map((event) => {
    const recentCount = recentIds.filter((id) => id === event.id).length;
    const adjusted = Math.max(1, event.weight - recentCount * 3);
    return { event, adjusted };
  });
  const total = weighted.reduce((sum, w) => sum + w.adjusted, 0);
  let r = Math.random() * total;
  for (const w of weighted) {
    r -= w.adjusted;
    if (r <= 0) return w.event;
  }
  return weighted[weighted.length - 1].event;
}

function eventEligible(next, event) {
  const season = getSeason(next.day);
  const dayInSeason = getDayInSeason(next.day);
  const condition = event.condition || {};

  if (condition.season && condition.season !== season) return false;
  if (condition.weather && condition.weather !== next.weather) return false;
  if (condition.dayInSeason && condition.dayInSeason !== dayInSeason) return false;
  if (condition.friendshipTotalMin) {
    const total = Object.values(next.residents).reduce((sum, r) => sum + r.friendship, 0);
    if (total < condition.friendshipTotalMin) return false;
  }
  if (condition.residentMin) {
    for (const [id, min] of Object.entries(condition.residentMin)) {
      if ((next.residents[id]?.friendship || 0) < min) return false;
    }
  }

  return true;
}

function applyEventEffect(next, event) {
  const effect = event.effect || {};

  if (effect.kind === "money") {
    next.money = Math.max(0, next.money + effect.value);
  }

  if (effect.kind === "energy") {
    if (DEV_INFINITE_ENERGY) return;
    next.energy = Math.max(0, Math.min(getMaxEnergy(next), next.energy + effect.value));
  }

  if (effect.kind === "item") {
    next.inventory[effect.id] = (next.inventory[effect.id] || 0) + effect.qty;
    discover(next, effect.id);
  }

  if (effect.kind === "friendshipAll") {
    Object.values(next.residents).forEach((r) => {
      r.friendship += effect.value;
    });
  }

  if (effect.kind === "priceBoost") {
    next.modifiers.sellByCategory[effect.category] = { ratio: effect.ratio, days: effect.days };
  }

  if (effect.kind === "priceDrop") {
    if (effect.category === "種" || effect.category === "消耗品") {
      next.modifiers.buyByCategory[effect.category] = { ratio: effect.ratio, days: effect.days };
    } else {
      next.modifiers.sellByCategory[effect.category] = { ratio: effect.ratio, days: effect.days };
    }
  }

  if (effect.kind === "upgradeDiscount") {
    next.modifiers.upgradeDiscount[effect.tool] = { ratio: effect.ratio, days: effect.days };
  }

  if (effect.kind === "growth") {
    next.modifiers.growthBonusDays = Math.max(next.modifiers.growthBonusDays, 1);
    for (const tile of next.farm) {
      if (!tile.cropId || tile.ready) continue;
      tile.growthDays += effect.value;
      const crop = CROP_INDEX[tile.cropId];
      if (tile.growthDays >= crop.growDays && tile.waterCount >= crop.waterNeed) tile.ready = true;
    }
  }

  if (effect.kind === "autoWater") {
    activeFarmTiles(next).forEach((tile) => {
      if (tile.cropId && !tile.ready) tile.watered = true;
    });
  }

  addLog(next, `イベント: ${event.title} - ${event.message}`);
}

function rollWeather(next) {
  const weighted = WEATHER_TYPES.map((w) => ({ ...w }));
  if (next.modifiers.rainCharmDays > 0) {
    const rain = weighted.find((w) => w.id === "rain");
    if (rain) rain.weight += 10;
    next.modifiers.rainCharmDays -= 1;
  }
  const total = weighted.reduce((sum, w) => sum + w.weight, 0);
  let r = Math.random() * total;
  for (const w of weighted) {
    r -= w.weight;
    if (r <= 0) return w.id;
  }
  return weighted[0].id;
}

function activeSeedTools(next) {
  return ITEM_CATALOG
    .filter((item) => item.category === "種")
    .filter((item) => (next.inventory[item.id] || 0) > 0)
    .map((item) => {
      const crop = seedCrop(item.id);
      const rareLabel = isRareSeed(item.id) ? "★" : "";
      const stock = next.inventory[item.id] || 0;
      return {
        id: `seed:${item.id}`,
        label: `${itemLabel(item.id, item.name)}(${crop?.season || "?"})${rareLabel} 在庫:${stock}`
      };
    });
}

function consumeEnergy(next, amount) {
  if (DEV_INFINITE_ENERGY) return;
  next.energy = Math.max(0, next.energy - amount);
}

function canAfford(next, amount) {
  return DEV_INFINITE_MONEY || next.money >= amount;
}

function spendMoney(next, amount) {
  if (DEV_INFINITE_MONEY) return;
  next.money = Math.max(0, next.money - amount);
}

function helperActionPower(rank, next) {
  const helper = HELPERS.find((h) => h.rank === rank);
  const base = helper && Number.isFinite(helper.power) ? helper.power : Math.ceil(rank / 2) + 1;
  const helperLv = next.toolLevels.helper || 1;
  return base + (helperLv - 1);
}

function helperAutoWork(next) {
  const hired = HELPERS.filter((h) => next.helpers.hiredIds.includes(h.id));
  if (!hired.length) return;

  const helperTask = (helperId) => next.helpers.assignments?.[helperId] || "farm";
  const hiredFarm = hired.filter((h) => helperTask(h.id) === "farm");
  const hiredRanch = hired.filter((h) => helperTask(h.id) === "ranch");
  const farmTiles = activeFarmTiles(next);
  const season = getSeason(next.day);
  let points = hiredFarm.reduce((sum, helper) => sum + helperActionPower(helper.rank, next), 0);
  let ranchPoints = hiredRanch.reduce((sum, helper) => sum + helperActionPower(helper.rank, next), 0);

  let harvested = 0;
  let watered = 0;
  let tilled = 0;
  let seeded = 0;
  let ranchFed = 0;

  const seedStock = () =>
    next.unlockedSeeds
      .filter((seedId) => (next.inventory[seedId] || 0) > 0)
      .filter((seedId) => {
        const crop = seedCrop(seedId);
        return crop && crop.season === season;
      });

  while (points > 0) {
    const readyTile = farmTiles.find((tile) => tile.cropId && tile.ready);
    if (readyTile) {
      const crop = CROP_INDEX[readyTile.cropId];
      next.inventory[crop.produceItemId] = (next.inventory[crop.produceItemId] || 0) + 1;
      discover(next, crop.produceItemId);
      const season = getSeason(next.day);
      const outOfSeason = crop.season !== season;

      if (!outOfSeason && crop.regrowDays > 0) {
        readyTile.ready = false;
        readyTile.watered = false;
        readyTile.growthDays = Math.max(0, crop.growDays - crop.regrowDays);
        readyTile.waterCount = Math.max(0, crop.waterNeed - 1);
      } else {
        readyTile.cropId = null;
        readyTile.tilled = false;
        readyTile.watered = false;
        readyTile.growthDays = 0;
        readyTile.waterCount = 0;
        readyTile.ready = false;
      }
      harvested += 1;
      points -= 1;
      continue;
    }

    const dryTile = farmTiles.find((tile) => tile.cropId && !tile.ready && !tile.watered);
    if (dryTile) {
      dryTile.watered = true;
      watered += 1;
      points -= 1;
      continue;
    }

    const emptySoil = farmTiles.find((tile) => !tile.cropId && !tile.tilled);
    if (emptySoil) {
      emptySoil.tilled = true;
      tilled += 1;
      points -= 1;
      continue;
    }

    const emptyTilled = farmTiles.find((tile) => tile.tilled && !tile.cropId);
    const availableSeeds = seedStock();
    if (emptyTilled && availableSeeds.length > 0) {
      const seedId = availableSeeds[0];
      const cropId = CROP_BY_SEED[seedId];
      if (cropId) {
        next.inventory[seedId] -= 1;
        emptyTilled.cropId = cropId;
        emptyTilled.growthDays = 0;
        emptyTilled.waterCount = 0;
        emptyTilled.ready = false;
        emptyTilled.watered = false;
        seeded += 1;
        points -= 1;
        continue;
      }
    }

    break;
  }

  if (harvested + watered + tilled + seeded > 0) {
    addLog(next, `小人たちが作業: 収穫${harvested} 水${watered} 耕${tilled} 種${seeded}`);
  }

  const ownedAnimals = Object.keys(ANIMAL_PRODUCTS).filter((key) => (next.animals[key]?.count || 0) > 0);
  while (ranchPoints > 0) {
    const target = ownedAnimals.find((key) => !next.animals[key].fedToday);
    if (!target) break;
    const livestockLv = next.toolLevels.livestock || 1;
    const freeChance = 0.05 * (livestockLv - 1);
    const freeFeed = Math.random() < freeChance;
    if (!freeFeed && (next.inventory.feed_mix || 0) <= 0) break;
    if (!freeFeed) next.inventory.feed_mix -= 1;
    next.animals[target].fedToday = true;
    ranchFed += 1;
    ranchPoints -= 1;
  }
  if (ranchFed > 0) addLog(next, `こびとたちが ぼくじょうをてつだった: えさやり${ranchFed}`);
}

function tileAction(next, index) {
  if (index >= next.land.plotCount) return;
  const tile = next.farm[index];
  if (!tile) return;

  if (!DEV_INFINITE_ENERGY && next.energy <= 0) {
    next.message = "たいりょくがないよ。ねよう。";
    return;
  }

  if (next.selectedTool === "till") {
    const targets = getAffectedIndices(next, index, next.toolLevels.till);
    let changed = 0;
    targets.forEach((i) => {
      const t = next.farm[i];
      if (!t.tilled && !t.cropId) {
        t.tilled = true;
        changed += 1;
      }
    });
    if (changed > 0) {
      consumeEnergy(next, 1);
      next.message = `${changed}マスたがやした。`;
    } else {
      next.message = "たがやせる場所がないよ。";
    }
    return;
  }

  if (next.selectedTool.startsWith("seed:")) {
    const seedId = next.selectedTool.replace("seed:", "");
    const cropId = CROP_BY_SEED[seedId];
    if (!cropId) return;
    const crop = CROP_INDEX[cropId];
    const season = getSeason(next.day);
    if (crop.season !== season) {
      next.message = `${ITEM_INDEX[seedId].name}は ${crop.season} にしか植えられないよ。`;
      return;
    }
    if ((next.inventory[seedId] || 0) <= 0) {
      next.message = "たねがないよ。";
      return;
    }
    const targets = getAffectedIndices(next, index, next.toolLevels.seed || 1);
    let changed = 0;
    targets.forEach((i) => {
      if ((next.inventory[seedId] || 0) <= 0) return;
      const t = next.farm[i];
      if (!t.tilled || t.cropId) return;
      next.inventory[seedId] -= 1;
      t.cropId = cropId;
      t.growthDays = 0;
      t.waterCount = 0;
      t.ready = false;
      t.watered = false;
      changed += 1;
    });
    if (changed > 0) {
      consumeEnergy(next, 1);
      next.message = `${ITEM_INDEX[seedId].name}を ${changed}マス まいた。`;
    } else {
      next.message = "たがやした空きマスにまいてね。";
    }
    return;
  }

  if (next.selectedTool === "water") {
    const targets = getAffectedIndices(next, index, next.toolLevels.water);
    let changed = 0;
    targets.forEach((i) => {
      const t = next.farm[i];
      if (t.cropId && !t.ready && !t.watered) {
        t.watered = true;
        changed += 1;
      }
    });
    if (changed > 0) {
      consumeEnergy(next, 1);
      next.message = `${changed}マスにみずやりした。`;
    } else {
      next.message = "みずやりする作物がないよ。";
    }
    return;
  }

  if (next.selectedTool === "harvest") {
    const targets = getAffectedIndices(next, index, next.toolLevels.harvest || 1);
    let changed = 0;
    targets.forEach((i) => {
      const t = next.farm[i];
      if (!t.cropId || !t.ready) return;
      const crop = CROP_INDEX[t.cropId];
      const season = getSeason(next.day);
      const outOfSeason = crop.season !== season;
      next.inventory[crop.produceItemId] = (next.inventory[crop.produceItemId] || 0) + 1;
      discover(next, crop.produceItemId);

      if (!outOfSeason && crop.regrowDays > 0) {
        t.ready = false;
        t.watered = false;
        t.growthDays = Math.max(0, crop.growDays - crop.regrowDays);
        t.waterCount = Math.max(0, crop.waterNeed - 1);
      } else {
        t.cropId = null;
        t.tilled = false;
        t.watered = false;
        t.growthDays = 0;
        t.waterCount = 0;
        t.ready = false;
      }
      changed += 1;
    });
    if (changed > 0) {
      consumeEnergy(next, 1);
      next.message = `${changed}マス しゅうかくした。`;
    } else {
      next.message = "まだしゅうかくできないよ。";
    }
  }
}

function tryCompleteQuest(next, questId) {
  const quest = next.activeQuests.find((q) => q.id === questId);
  if (!quest) return;

  for (const req of quest.requirements) {
    if ((next.inventory[req.itemId] || 0) < req.qty) {
      next.message = "必要なアイテムが足りないよ。";
      return;
    }
  }

  quest.requirements.forEach((req) => {
    next.inventory[req.itemId] -= req.qty;
  });

  next.money += quest.reward.money;
  next.residents[quest.residentId].friendship += quest.reward.friendship;

  if (quest.reward.unlockSeed && !next.unlockedSeeds.includes(quest.reward.unlockSeed) && ITEM_INDEX[quest.reward.unlockSeed]) {
    next.unlockedSeeds.push(quest.reward.unlockSeed);
    addLog(next, `新しいたね解放: ${ITEM_INDEX[quest.reward.unlockSeed].name}`);
  }

  next.completedQuestIds.push(quest.id);
  next.activeQuests = next.activeQuests.filter((q) => q.id !== quest.id);
  refillQuests(next);
  next.message = `${quest.title}達成!`;
  addLog(next, `依頼達成: ${quest.title}`);
}

function refillQuests(next) {
  while (next.activeQuests.length < 3) {
    const pool = QUEST_TEMPLATES.filter((q) => !next.completedQuestIds.includes(q.id));
    if (!pool.length) break;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    const residentId = pick.residentPool[Math.floor(Math.random() * pick.residentPool.length)];
    next.activeQuests.push({ ...pick, residentId });
  }
}

function passOneDay(next) {
  next.day += 1;
  next.energy = getMaxEnergy(next);
  next.todaySales = 0;
  next.weather = rollWeather(next);

  const season = getSeason(next.day);

  if (next.weather === "rain" || next.weather === "storm") {
    activeFarmTiles(next).forEach((tile) => {
      if (tile.cropId && !tile.ready) tile.watered = true;
    });
  }

  if (!DEV_INFINITE_ENERGY && next.weather === "storm") {
    next.energy = Math.max(0, next.energy - 2);
  }

  if (!DEV_INFINITE_ENERGY && next.weather === "heat") {
    next.energy = Math.max(0, next.energy - 1);
  }

  activeFarmTiles(next).forEach((tile) => {
    if (!tile.cropId) {
      tile.watered = false;
      return;
    }

    const crop = CROP_INDEX[tile.cropId];
    if (tile.watered && !tile.ready) {
      tile.waterCount += 1;
      let growStep = 1;
      if (crop.season !== season) {
        growStep = Math.random() < 0.5 ? 1 : 0;
      }
      if (next.modifiers.growthBonusDays > 0) growStep += 1;
      tile.growthDays += growStep;

      if (tile.growthDays >= crop.growDays && tile.waterCount >= crop.waterNeed) {
        tile.ready = true;
      }
    }

    tile.watered = false;
  });

  Object.entries(ANIMAL_PRODUCTS).forEach(([animalKey, productId]) => {
    const animal = next.animals[animalKey];
    if (!animal) return;
    if (animal.fedToday) {
      const livestockLv = next.toolLevels.livestock || 1;
      const extra = Math.floor((livestockLv - 1) / 2);
      next.inventory[productId] = (next.inventory[productId] || 0) + animal.count + extra;
      discover(next, productId);
    }
    animal.fedToday = false;
  });

  Object.values(next.residents).forEach((r) => {
    r.greetedToday = false;
  });

  tickModifiers(next);
  next.dailyRareSeeds = rollDailyRareSeeds(next.day, next);
  helperAutoWork(next);

  const eligible = EVENT_TEMPLATES.filter((ev) => eventEligible(next, ev));
  if (eligible.length > 0) {
    const picked = weightedPick(eligible, next.recentEventIds);
    applyEventEffect(next, picked);
    next.recentEventIds.unshift(picked.id);
    next.recentEventIds = next.recentEventIds.slice(0, 8);
  }

  refillQuests(next);
  addLog(next, `${next.day}日目の朝。季節:${season} 天気:${weatherName(next.weather)}`);
  next.message = "あたらしい1日がはじまった。";
}

function tickModifiers(next) {
  const decMap = (obj) => {
    Object.keys(obj).forEach((k) => {
      obj[k].days -= 1;
      if (obj[k].days <= 0) delete obj[k];
    });
  };
  decMap(next.modifiers.sellByCategory);
  decMap(next.modifiers.buyByCategory);
  decMap(next.modifiers.upgradeDiscount);
  if (next.modifiers.growthBonusDays > 0) next.modifiers.growthBonusDays -= 1;
}

function weatherName(id) {
  return WEATHER_TYPES.find((w) => w.id === id)?.name || id;
}

function weightedFishPick() {
  const total = FISHING_POOL.reduce((sum, f) => sum + f.weight, 0);
  let r = Math.random() * total;
  for (const fish of FISHING_POOL) {
    r -= fish.weight;
    if (r <= 0) return fish.id;
  }
  return FISHING_POOL[0].id;
}

function doFishing(next) {
  if (!DEV_INFINITE_ENERGY && next.energy < 10) {
    next.message = "つりには たいりょくが10ひつようだよ。";
    return;
  }
  const yieldLv = next.toolLevels.fishingYield || 1;
  const luckLv = next.toolLevels.fishingLuck || 1;
  const catchQty = 1 + Math.floor((yieldLv - 1) / 2);
  const giantChance = Math.min(0.35, 0.05 + 0.03 * (luckLv - 1));
  const catchId = Math.random() < giantChance ? "giant_fish" : weightedFishPick();
  next.inventory[catchId] = (next.inventory[catchId] || 0) + catchQty;
  next.lake.lastCatchId = catchId;
  next.lake.giantEffect = catchId === "giant_fish";
  discover(next, catchId);
  consumeEnergy(next, 10);

  const name = ITEM_INDEX[catchId]?.name || catchId;
  if (catchId === "giant_fish") {
    next.message = `🎉 でっかいさかなをつった! (${name}) x${catchQty}`;
    addLog(next, `うみ: すごい! でっかいさかな(${name})を${catchQty}ひきつりあげた。`);
    return;
  }
  next.message = `${name}をつった。 x${catchQty}`;
  addLog(next, `うみ: ${name}を${catchQty}ひきつった。`);
}

function doFeed(next, animalKey) {
  const animal = next.animals[animalKey];
  if (!animal || animal.count <= 0) {
    next.message = "そのどうぶつはまだ飼っていません。おみせで買ってね。";
    return;
  }
  if (animal.fedToday) {
    next.message = "今日はもうエサをあげたよ。";
    return;
  }
  const livestockLv = next.toolLevels.livestock || 1;
  const freeChance = 0.05 * (livestockLv - 1);
  const freeFeed = Math.random() < freeChance;
  if (!freeFeed && (next.inventory.feed_mix || 0) <= 0) {
    next.message = "どうぶつエサが足りないよ。";
    return;
  }
  if (!freeFeed) next.inventory.feed_mix -= 1;
  animal.fedToday = true;
  next.message = freeFeed ? "うまく節約してエサをあげた。" : "エサをあげた。";
}

function useItem(next, itemId) {
  const qty = next.inventory[itemId] || 0;
  if (qty <= 0) {
    next.message = "そのアイテムは持っていないよ。";
    return;
  }

  if (itemId === "energy_snack" || itemId === "energy_juice") {
    const gain = itemId === "energy_snack" ? 2 : 4;
    const max = getMaxEnergy(next);
    if (!DEV_INFINITE_ENERGY && next.energy >= max) {
      next.message = "たいりょくはまんたんだよ。";
      return;
    }
    next.inventory[itemId] -= 1;
    if (!DEV_INFINITE_ENERGY) {
      next.energy = Math.min(max, next.energy + gain);
    }
    next.message = `${ITEM_INDEX[itemId].name}を使って たいりょく+${gain}`;
    return;
  }

  next.message = "このアイテムはまだ使えないよ。";
}

function migrateParsedSave(parsed) {
  const next = createInitialState();

  if (!parsed || typeof parsed !== "object") return next;

  next.day = Number.isFinite(parsed.day) ? parsed.day : next.day;
  next.money = Number.isFinite(parsed.money) ? parsed.money : next.money;
  next.energy = Number.isFinite(parsed.energy) ? parsed.energy : next.energy;
  next.todaySales = Number.isFinite(parsed.todaySales) ? parsed.todaySales : 0;

  if (parsed.land && typeof parsed.land === "object") {
    const plotCount = Number.isFinite(parsed.land.plotCount) ? parsed.land.plotCount : INITIAL_PLOTS;
    next.land.plotCount = Math.min(MAX_PLOTS, Math.max(INITIAL_PLOTS, plotCount));
  }

  if (Array.isArray(parsed.farm)) {
    next.farm = parsed.farm.map((tile) => ({
      tilled: !!tile.tilled,
      watered: !!tile.watered,
      cropId: tile.cropId && CROP_INDEX[tile.cropId] ? tile.cropId : null,
      growthDays: Number.isFinite(tile.growthDays) ? tile.growthDays : (Number.isFinite(tile.growth) ? tile.growth : 0),
      waterCount: Number.isFinite(tile.waterCount) ? tile.waterCount : 0,
      ready: !!tile.ready
    }));
  }
  while (next.farm.length < next.land.plotCount) {
    next.farm.push(createTile());
  }

  if (parsed.inventory && typeof parsed.inventory === "object") {
    for (const [id, qty] of Object.entries(parsed.inventory)) {
      if (next.inventory[id] !== undefined && Number.isFinite(qty)) {
        next.inventory[id] = qty;
      }
    }
  }

  if (parsed.unlockedSeeds && Array.isArray(parsed.unlockedSeeds)) {
    next.unlockedSeeds = parsed.unlockedSeeds.filter((id) => ITEM_INDEX[id]);
    if (!next.unlockedSeeds.length) {
      next.unlockedSeeds = CROPS.filter((c) => c.tier === 1).map((c) => c.seedItemId);
    }
  }

  if (Array.isArray(parsed.dailyRareSeeds)) {
    next.dailyRareSeeds = parsed.dailyRareSeeds.filter((id) => ITEM_INDEX[id]);
  } else {
    next.dailyRareSeeds = rollDailyRareSeeds(next.day, next);
  }

  if (parsed.toolLevels && typeof parsed.toolLevels === "object") {
    Object.keys(TOOL_UPGRADES).forEach((key) => {
      const maxLevel = TOOL_UPGRADES[key].maxLevel || 5;
      next.toolLevels[key] = Math.min(maxLevel, Math.max(1, parsed.toolLevels[key] || 1));
    });
  }

  if (parsed.residents && typeof parsed.residents === "object") {
    RESIDENTS.forEach((r) => {
      const old = parsed.residents[r.id];
      if (old) {
        next.residents[r.id].friendship = Number.isFinite(old.friendship) ? old.friendship : 0;
        next.residents[r.id].greetedToday = !!old.greetedToday;
      }
    });
  }

  if (parsed.animals && typeof parsed.animals === "object") {
    Object.keys(ANIMAL_PRODUCTS).forEach((animalKey) => {
      if (!parsed.animals[animalKey]) return;
      const count = Number.isFinite(parsed.animals[animalKey].count) ? parsed.animals[animalKey].count : next.animals[animalKey].count;
      next.animals[animalKey].count = Math.max(0, count);
      next.animals[animalKey].fedToday = !!parsed.animals[animalKey].fedToday;
    });
  }

  if (parsed.lake && typeof parsed.lake === "object") {
    next.lake.lastCatchId = ITEM_INDEX[parsed.lake.lastCatchId] ? parsed.lake.lastCatchId : null;
    next.lake.giantEffect = false;
  }

  if (parsed.helpers && Array.isArray(parsed.helpers.hiredIds)) {
    next.helpers.hiredIds = parsed.helpers.hiredIds
      .filter((id) => HELPERS.some((helper) => helper.id === id))
      .slice(0, HELPERS_MAX);
    if (parsed.helpers.assignments && typeof parsed.helpers.assignments === "object") {
      next.helpers.assignments = {};
      next.helpers.hiredIds.forEach((id) => {
        const t = parsed.helpers.assignments[id];
        next.helpers.assignments[id] = t === "ranch" ? "ranch" : "farm";
      });
    }
  }

  if (parsed.selectedTool) next.selectedTool = parsed.selectedTool;
  if (parsed.eventLog && Array.isArray(parsed.eventLog)) next.eventLog = parsed.eventLog.slice(0, 20);
  if (parsed.completedQuestIds && Array.isArray(parsed.completedQuestIds)) next.completedQuestIds = parsed.completedQuestIds;
  if (parsed.activeQuests && Array.isArray(parsed.activeQuests)) next.activeQuests = parsed.activeQuests.slice(0, 3);

  next.discoveredItems = new Set(
    ITEM_CATALOG.filter((item) => (next.inventory[item.id] || 0) > 0).map((item) => item.id)
  );

  refillQuests(next);
  next.version = VERSION;
  next.message = "セーブデータを読みこんだ。";
  applyDevAllItemsOwned(next);
  return next;
}

function loadState() {
  const candidates = [SAVE_KEY, ...LEGACY_KEYS];
  for (const key of candidates) {
    const raw = localStorage.getItem(key);
    if (!raw) continue;
    try {
      const parsed = JSON.parse(raw);
      return migrateParsedSave(parsed);
    } catch {
      continue;
    }
  }
  return null;
}

function dispatch(action) {
  const next = structuredClone({
    ...state,
    discoveredItems: Array.from(state.discoveredItems)
  });
  next.discoveredItems = new Set(next.discoveredItems);
  applyDevAllItemsOwned(next);

  switch (action.type) {
    case "SELECT_TOOL":
      next.selectedTool = action.tool;
      next.message = `どうぐ: ${action.label || action.tool}`;
      break;

    case "TILE_CLICK":
      tileAction(next, action.index);
      break;

    case "BUY_ITEM": {
      const item = ITEM_INDEX[action.itemId];
      if (!item || !item.buy) break;
      const qty = Math.max(1, Number.isFinite(action.qty) ? Math.floor(action.qty) : 1);
      if (item.category === "種" && !canBuySeed(next, action.itemId)) {
        next.message = "この種はいま買えないよ（季節かレア入荷をチェック）。";
        break;
      }
      const price = getItemBuyPrice(next, action.itemId);
      const total = price * qty;
      if (!canAfford(next, total)) {
        next.message = "おかねが足りないよ。";
        break;
      }
      spendMoney(next, total);
      next.inventory[action.itemId] = (next.inventory[action.itemId] || 0) + qty;
      discover(next, action.itemId);
      next.message = `${item.name}を${qty}こ買った。`;
      break;
    }

    case "SELL_ITEM": {
      const item = ITEM_INDEX[action.itemId];
      if (!item || item.category === "種") {
        next.message = "種は売れないよ。";
        break;
      }
      const owned = next.inventory[action.itemId] || 0;
      if (owned <= 0) {
        next.message = "そのアイテムはないよ。";
        break;
      }
      const requested = Number.isFinite(action.qty) ? Math.floor(action.qty) : 1;
      const qty = Math.max(1, Math.min(owned, requested));
      const price = getItemSellPrice(next, action.itemId);
      if (price <= 0) break;
      const total = price * qty;
      next.inventory[action.itemId] -= qty;
      next.money += total;
      next.todaySales += total;
      next.message = `${ITEM_INDEX[action.itemId].name}を${qty}こ売った (+${total}G)`;
      break;
    }

    case "SELL_ALL_ITEMS": {
      let totalSales = 0;
      let soldKinds = 0;

      ITEM_CATALOG.filter((item) => item.sell > 0 && item.category !== "種").forEach((item) => {
        const qty = next.inventory[item.id] || 0;
        if (qty <= 0) return;
        const unit = getItemSellPrice(next, item.id);
        if (unit <= 0) return;
        const subtotal = unit * qty;
        next.inventory[item.id] = 0;
        next.money += subtotal;
        totalSales += subtotal;
        soldKinds += 1;
      });

      if (totalSales <= 0) {
        next.message = "しゅっかできるアイテムがありません。";
        break;
      }

      next.todaySales += totalSales;
      next.message = `${soldKinds}種類を一括しゅっかして +${totalSales}G`;
      break;
    }

    case "UPGRADE_TOOL": {
      const conf = TOOL_UPGRADES[action.toolKey];
      if (!conf) break;
      const level = next.toolLevels[action.toolKey] || 1;
      if (level >= conf.maxLevel) {
        next.message = "これ以上は強化できないよ。";
        break;
      }
      const cost = getUpgradeCost(next, action.toolKey);
      if (!canAfford(next, cost)) {
        next.message = "おかねが足りないよ。";
        break;
      }
      spendMoney(next, cost);
      next.toolLevels[action.toolKey] = level + 1;
      next.message = `${conf.name}をLv${level + 1}に強化した。`;
      break;
    }

    case "SELECT_RESIDENT":
      next.selectedResidentId = action.residentId;
      break;

    case "GREET": {
      const r = next.residents[next.selectedResidentId];
      if (r.greetedToday) {
        next.message = "今日はもうあいさつしたよ。";
        break;
      }
      r.greetedToday = true;
      r.friendship += 1;
      next.money += 30;
      next.message = `${residentName(next.selectedResidentId)}とあいさつした。`;
      break;
    }

    case "FEED_CHICKEN":
      doFeed(next, "chicken");
      break;

    case "FEED_COW":
      doFeed(next, "cow");
      break;

    case "FEED_SHEEP":
      doFeed(next, "sheep");
      break;

    case "FEED_GOAT":
      doFeed(next, "goat");
      break;

    case "FEED_DUCK":
      doFeed(next, "duck");
      break;

    case "USE_ITEM":
      useItem(next, action.itemId);
      break;

    case "BUY_LAND": {
      if (next.land.plotCount >= next.land.maxPlots) {
        next.message = "これ以上は畑を広げられないよ。";
        break;
      }
      const cost = getLandExpandCost(next);
      if (!canAfford(next, cost)) {
        next.message = "おかねが足りないよ。";
        break;
      }
      spendMoney(next, cost);
      next.land.plotCount = Math.min(next.land.maxPlots, next.land.plotCount + next.land.step);
      while (next.farm.length < next.land.plotCount) next.farm.push(createTile());
      next.message = `畑を拡張した! (${next.land.plotCount}マス)`;
      addLog(next, `土地購入: 畑が${next.land.plotCount}マスになった`);
      break;
    }

    case "BUY_ANIMAL": {
      const conf = ANIMAL_SHOP.find((a) => a.id === action.animalId);
      if (!conf) break;
      if (!canAfford(next, conf.price)) {
        next.message = "おかねが足りないよ。";
        break;
      }
      spendMoney(next, conf.price);
      next.animals[conf.id].count += 1;
      next.message = `${conf.name}を1匹買った。`;
      addLog(next, `どうぶつ購入: ${conf.name}`);
      break;
    }

    case "FISH":
      doFishing(next);
      break;

    case "HIRE_HELPER": {
      const helper = HELPERS.find((h) => h.id === action.helperId);
      if (!helper) break;
      if (next.helpers.hiredIds.includes(helper.id)) {
        next.message = "この小人はもう雇っています。";
        break;
      }
      if (next.helpers.hiredIds.length >= HELPERS_MAX) {
        next.message = `小人は${HELPERS_MAX}人までです。`;
        break;
      }
      if (!canAfford(next, helper.cost)) {
        next.message = "おかねが足りないよ。";
        break;
      }
      spendMoney(next, helper.cost);
      next.helpers.hiredIds.push(helper.id);
      if (!next.helpers.assignments) next.helpers.assignments = {};
      next.helpers.assignments[helper.id] = "farm";
      next.message = `${helper.name}（ランク${helper.rank}）を雇った。`;
      addLog(next, `雇用: ${helper.name}（ランク${helper.rank}）`);
      break;
    }

    case "SET_HELPER_TASK": {
      const helper = HELPERS.find((h) => h.id === action.helperId);
      if (!helper || !next.helpers.hiredIds.includes(helper.id)) break;
      const task = action.task === "ranch" ? "ranch" : "farm";
      if (!next.helpers.assignments) next.helpers.assignments = {};
      next.helpers.assignments[helper.id] = task;
      next.message = `${helper.name}のたんとうを${task === "farm" ? "はたけ" : "ぼくじょう"}にした。`;
      break;
    }

    case "COMPLETE_QUEST":
      tryCompleteQuest(next, action.questId);
      break;

    case "END_DAY":
      passOneDay(next);
      break;

    case "SAVE": {
      const serializable = {
        ...next,
        discoveredItems: Array.from(next.discoveredItems)
      };
      localStorage.setItem(SAVE_KEY, JSON.stringify(serializable));
      next.message = "セーブした。";
      break;
    }

    case "LOAD": {
      const loaded = loadState();
      if (loaded) {
        state = loaded;
        render();
        return;
      }
      next.message = "セーブデータが見つからないよ。";
      break;
    }

    case "RESET":
      state = createInitialState();
      render();
      return;

    default:
      break;
  }

  state = next;
  render();
}

function residentName(id) {
  return RESIDENTS.find((r) => r.id === id)?.name || id;
}

function render() {
  const season = getSeason(state.day);
  const dayInSeason = getDayInSeason(state.day);

  el.dayText.textContent = `${state.day}にちめ`;
  el.seasonText.textContent = `きせつ: ${season} (${dayInSeason}/${DAYS_PER_SEASON})`;
  el.weatherText.textContent = `てんき: ${weatherName(state.weather)}`;
  el.moneyText.textContent = `おかね: ${state.money}G`;
  el.energyText.textContent = `たいりょく: ${DEV_INFINITE_ENERGY ? "∞" : state.energy}`;
  el.todaySalesText.textContent = `きょうのうりあげ: ${state.todaySales}G`;
  el.messageText.textContent = state.message;
  el.messageText.className = `message ${!DEV_INFINITE_ENERGY && state.energy <= 0 ? "warn" : ""}`.trim();

  renderTools();
  renderLand();
  renderFarm();
  renderAnimals();
  renderLake();
  renderResidents();
  renderHelpers();
  renderQuests();
  renderShop();
  renderUpgrades();
  renderInventory();
  renderShipping();
  renderCalendar();
  renderEventLog();
  renderEncyclopedia();
}

function renderTools() {
  el.toolBar.innerHTML = "";
  const seedLevel = state.toolLevels.seed || 1;
  const seedTools = activeSeedTools(state).map((tool) => ({
    ...tool,
    label: `${tool.label} (Lv${seedLevel})`
  }));
  const tools = TOOL_LIST.map((tool) => {
    const key = tool.id;
    const level = state.toolLevels[key] || 1;
    return { ...tool, label: `${tool.icon || ""} ${tool.label} (Lv${level})`.trim() };
  }).concat(seedTools);
  tools.forEach((tool) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = tool.label;
    if (state.selectedTool === tool.id) btn.classList.add("active");
    btn.addEventListener("click", () => dispatch({ type: "SELECT_TOOL", tool: tool.id, label: tool.label }));
    el.toolBar.appendChild(btn);
  });
}

function renderFarm() {
  el.farmGrid.innerHTML = "";
  const weatherAutoWater = state.weather === "rain" || state.weather === "storm";
  activeFarmTiles(state).forEach((tile, index) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "tile";

    if (tile.tilled) btn.classList.add("tilled");
    if (tile.watered || (weatherAutoWater && tile.cropId && !tile.ready)) btn.classList.add("watered");

    let label = "";
    if (tile.cropId) {
      const crop = CROP_INDEX[tile.cropId];
      label = tile.ready ? (CROP_EMOJI[crop.id] || "🥕") : "🌱";
      if (tile.ready) btn.classList.add("ready");
      btn.title = `${crop.name} ${tile.growthDays}/${crop.growDays}日 水${tile.waterCount}/${crop.waterNeed}`;
    } else {
      btn.title = tile.tilled ? "たがやしずみ" : "あきち";
    }

    btn.textContent = label;
    btn.addEventListener("click", () => dispatch({ type: "TILE_CLICK", index }));
    el.farmGrid.appendChild(btn);
  });
}

function renderLand() {
  const current = state.land.plotCount;
  const max = state.land.maxPlots;
  if (current >= max) {
    el.landStatus.textContent = `ひろさ: ${current}マス（さいだい）`;
    el.buyLandBtn.textContent = "これいじょうは ひろげられません";
    el.buyLandBtn.disabled = true;
    return;
  }

  const cost = getLandExpandCost(state);
  el.landStatus.textContent = `ひろさ: ${current}マス / つぎは +${state.land.step}マス`;
  el.buyLandBtn.textContent = `とちをかう (${cost}G)`;
  el.buyLandBtn.disabled = false;
}

function renderAnimals() {
  const animalIcon = {
    chicken: "🐔",
    cow: "🐄",
    sheep: "🐑",
    goat: "🐐",
    duck: "🦆"
  };
  const labelUnit = {
    chicken: "わ",
    cow: "とう",
    sheep: "ひき",
    goat: "ひき",
    duck: "わ"
  };
  const labelName = {
    chicken: "にわとり",
    cow: "うし",
    sheep: "ひつじ",
    goat: "やぎ",
    duck: "あひる"
  };
  const summary = Object.keys(ANIMAL_PRODUCTS).map((key) => {
    const a = state.animals[key];
    const own = a.count > 0 ? `${a.count}${labelUnit[key]}` : "未所持";
    return `${animalIcon[key]} ${labelName[key]}:${own}(${a.fedToday ? "エサ済" : "未"})`;
  });
  el.animalText.textContent = summary.join(" / ");
  if (el.ranchField) {
    el.ranchField.innerHTML = "";

    let spriteIndex = 0;
    Object.keys(ANIMAL_PRODUCTS).forEach((key) => {
      const count = state.animals[key]?.count || 0;
      if (count <= 0) return;
      const icon = animalIcon[key];
      const showCount = Math.min(count, 10);
      for (let i = 0; i < showCount; i += 1) {
        const sprite = document.createElement("span");
        sprite.className = "ranch-animal";
        sprite.textContent = icon;

        const left = 8 + ((spriteIndex * 13 + i * 9 + key.length * 7) % 84);
        const top = 20 + ((spriteIndex * 11 + i * 12 + key.length * 5) % 68);
        const duration = 2.8 + ((spriteIndex + i) % 5) * 0.45;
        const delay = ((spriteIndex + i) % 7) * 0.22;

        sprite.style.left = `${left}%`;
        sprite.style.top = `${top}%`;
        sprite.style.setProperty("--walk-duration", `${duration}s`);
        sprite.style.setProperty("--walk-delay", `-${delay}s`);

        el.ranchField.appendChild(sprite);
      }
      spriteIndex += showCount;
    });
  }

  el.feedChickenBtn.textContent = "🐔 にわとりにエサ";
  el.feedCowBtn.textContent = "🐄 うしにエサ";
  el.feedSheepBtn.textContent = "🐑 ひつじにエサ";
  el.feedGoatBtn.textContent = "🐐 やぎにエサ";
  el.feedDuckBtn.textContent = "🦆 あひるにエサ";

  el.feedChickenBtn.disabled = state.animals.chicken.count <= 0;
  el.feedCowBtn.disabled = state.animals.cow.count <= 0;
  el.feedSheepBtn.disabled = state.animals.sheep.count <= 0;
  el.feedGoatBtn.disabled = state.animals.goat.count <= 0;
  el.feedDuckBtn.disabled = state.animals.duck.count <= 0;
}

function renderResidents() {
  el.residentList.innerHTML = "";
  RESIDENTS.forEach((r) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = `${r.name} (なかよし:${state.residents[r.id].friendship})`;
    if (state.selectedResidentId === r.id) btn.classList.add("active");
    btn.addEventListener("click", () => dispatch({ type: "SELECT_RESIDENT", residentId: r.id }));
    el.residentList.appendChild(btn);
  });
  const current = state.residents[state.selectedResidentId];
  el.residentInfo.textContent = `${residentName(state.selectedResidentId)} / 今日のあいさつ: ${current.greetedToday ? "済" : "まだ"}`;
}

function renderLake() {
  if (!el.lakeText) return;
  const fishOwned = [
    "sardine", "horse_mackerel", "salmon", "tuna", "sea_bream",
    "squid", "octopus", "shrimp", "clam", "scallop", "crab", "eel", "giant_fish"
  ].reduce((sum, id) => sum + (state.inventory[id] || 0), 0);
  const yieldLv = state.toolLevels.fishingYield || 1;
  const luckLv = state.toolLevels.fishingLuck || 1;
  const catchQty = 1 + Math.floor((yieldLv - 1) / 2);
  const giantChance = Math.min(35, 5 + 3 * (luckLv - 1));
  el.lakeText.textContent = `うみでつりができるよ。さかなのかず: ${fishOwned} / 1かいのつり:${catchQty} / でっかいさかな:${giantChance}%`;
  if (!el.lakeField) return;
  el.lakeField.innerHTML = "";
  el.lakeField.classList.remove("giant-hit");

  const lakeLives = [
    { icon: "🐟", x: 12, y: 24, d: 6.2, delay: -0.8 },
    { icon: "🐠", x: 27, y: 34, d: 7.1, delay: -2.1 },
    { icon: "🦐", x: 18, y: 58, d: 6.6, delay: -1.2 },
    { icon: "🦑", x: 44, y: 20, d: 7.8, delay: -1.6 },
    { icon: "🐙", x: 61, y: 30, d: 8.2, delay: -2.4 },
    { icon: "🦪", x: 74, y: 56, d: 8.1, delay: -3.3 },
    { icon: "🦀", x: 86, y: 42, d: 7.0, delay: -1.7 },
    { icon: "🐟", x: 36, y: 50, d: 7.7, delay: -0.4 },
    { icon: "🐡", x: 54, y: 60, d: 8.4, delay: -3.0 },
    { icon: "🐍", x: 68, y: 44, d: 7.9, delay: -1.1 },
    { icon: "🐋", x: 46, y: 66, d: 9.0, delay: -2.8, big: true }
  ];
  lakeLives.forEach((f) => {
    const life = document.createElement("span");
    life.className = `lake-life ${f.big ? "lake-life--giant" : ""}`.trim();
    life.textContent = f.icon;
    life.style.left = `${f.x}%`;
    life.style.top = `${f.y}%`;
    life.style.setProperty("--drift", `${f.d}s`);
    life.style.setProperty("--delay", `${f.delay}s`);
    el.lakeField.appendChild(life);
  });

  const rod = document.createElement("div");
  rod.className = "lake-rod";
  rod.innerHTML = "<span class=\"lake-line\"></span><span class=\"lake-hook\"></span>";
  el.lakeField.appendChild(rod);

  if (state.lake?.lastCatchId) {
    const catchWrap = document.createElement("div");
    catchWrap.className = "lake-catch";
    if (state.lake.lastCatchId === "giant_fish") catchWrap.classList.add("giant");
    catchWrap.textContent = getItemIcon(state.lake.lastCatchId);
    el.lakeField.appendChild(catchWrap);
  }

  if (state.lake?.giantEffect) {
    el.lakeField.classList.add("giant-hit");
    const burst = document.createElement("div");
    burst.className = "lake-burst";
    burst.textContent = "✨ BIG HIT! ✨";
    el.lakeField.appendChild(burst);
    state.lake.giantEffect = false;
  }
}

function renderHelpers() {
  const hiredCount = state.helpers.hiredIds.length;
  const totalPower = HELPERS
    .filter((h) => state.helpers.hiredIds.includes(h.id))
    .reduce((sum, h) => sum + helperActionPower(h.rank, state), 0);

  el.helperStatus.textContent = `雇用: ${hiredCount}/${HELPERS_MAX}人 / 毎朝の作業力: ${totalPower}`;
  el.helperList.innerHTML = "";

  HELPERS.forEach((helper) => {
    const hired = state.helpers.hiredIds.includes(helper.id);
    if (!hired) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = `${helper.name} ランク${helper.rank} / ${helper.cost}G`;
      btn.disabled = state.helpers.hiredIds.length >= HELPERS_MAX;
      btn.addEventListener("click", () => dispatch({ type: "HIRE_HELPER", helperId: helper.id }));
      el.helperList.appendChild(btn);
      return;
    }

    const row = document.createElement("div");
    row.className = "shop-row";
    const label = document.createElement("p");
    label.className = "shop-label";
    const task = state.helpers.assignments?.[helper.id] || "farm";
    label.textContent = `${helper.name} ランク${helper.rank}（こようちゅう）/ たんとう:${task === "farm" ? "はたけ" : "ぼくじょう"}`;

    const actions = document.createElement("div");
    actions.className = "shop-buy-actions";
    const farmBtn = document.createElement("button");
    farmBtn.type = "button";
    farmBtn.textContent = "はたけ";
    farmBtn.disabled = task === "farm";
    farmBtn.addEventListener("click", () => dispatch({ type: "SET_HELPER_TASK", helperId: helper.id, task: "farm" }));

    const ranchBtn = document.createElement("button");
    ranchBtn.type = "button";
    ranchBtn.textContent = "ぼくじょう";
    ranchBtn.disabled = task === "ranch";
    ranchBtn.addEventListener("click", () => dispatch({ type: "SET_HELPER_TASK", helperId: helper.id, task: "ranch" }));

    const spacer = document.createElement("span");
    actions.append(farmBtn, ranchBtn, spacer);
    row.append(label, actions);
    el.helperList.appendChild(row);
  });
}

function renderQuests() {
  el.questList.innerHTML = "";
  state.activeQuests.forEach((q) => {
    const req = q.requirements
      .map((r) => `${itemLabel(r.itemId, ITEM_INDEX[r.itemId]?.name || r.itemId)}x${r.qty}`)
      .join(" ");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = `[${q.difficulty}] ${req} / 報酬${q.reward.money}G`;
    btn.addEventListener("click", () => dispatch({ type: "COMPLETE_QUEST", questId: q.id }));
    el.questList.appendChild(btn);
  });
}

function renderShop() {
  el.shopList.innerHTML = "";
  ITEM_CATALOG.filter((item) => item.buy > 0).forEach((item) => {
    if (item.category === "種" && !canBuySeed(state, item.id)) return;
    const price = getItemBuyPrice(state, item.id);
    const stock = state.inventory[item.id] || 0;
    const row = document.createElement("div");
    row.className = "shop-row";

    const label = document.createElement("p");
    label.className = "shop-label";
    if (item.category === "種") {
      const crop = seedCrop(item.id);
      const rareLabel = isRareSeed(item.id) ? " ★レア" : "";
      label.textContent = `${itemLabel(item.id, item.name)} (${crop?.season || "?"})${rareLabel} / 在庫:${stock} - ${price}G`;
    } else {
      label.textContent = `${itemLabel(item.id, item.name)} / 在庫:${stock} - ${price}G`;
    }

    const actions = document.createElement("div");
    actions.className = "shop-buy-actions";
    [1, 10, 50].forEach((qty) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = `${qty}こ`;
      btn.addEventListener("click", () => dispatch({ type: "BUY_ITEM", itemId: item.id, qty }));
      actions.appendChild(btn);
    });

    row.append(label, actions);
    el.shopList.appendChild(row);
  });

  ANIMAL_SHOP.forEach((animal) => {
    const row = document.createElement("div");
    row.className = "shop-row";

    const label = document.createElement("p");
    label.className = "shop-label";
    const owned = state.animals[animal.id]?.count || 0;
    label.textContent = `${animal.icon} ${animal.name} / 飼育数:${owned} - ${animal.price}G`;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = "買う";
    btn.addEventListener("click", () => dispatch({ type: "BUY_ANIMAL", animalId: animal.id }));

    row.append(label, btn);
    el.shopList.appendChild(row);
  });
}

function renderUpgrades() {
  el.upgradeList.innerHTML = "";
  Object.keys(TOOL_UPGRADES).forEach((key) => {
    const conf = TOOL_UPGRADES[key];
    const level = state.toolLevels[key] || 1;
    const btn = document.createElement("button");
    btn.type = "button";
    if (level >= conf.maxLevel) {
      btn.textContent = `${conf.name} Lv${level} (MAX)`;
      btn.disabled = true;
    } else {
      const cost = getUpgradeCost(state, key);
      btn.textContent = `${conf.name} Lv${level}->${level + 1} (${cost}G)`;
      btn.addEventListener("click", () => dispatch({ type: "UPGRADE_TOOL", toolKey: key }));
    }
    el.upgradeList.appendChild(btn);
  });
}

function renderInventory() {
  el.inventoryList.innerHTML = "";
  const owned = ITEM_CATALOG
    .map((item) => ({ item, qty: state.inventory[item.id] || 0 }))
    .filter(({ qty }) => qty > 0)
    .sort((a, b) => b.qty - a.qty);

  if (!owned.length) {
    const li = document.createElement("li");
    li.textContent = "まだ持ちものがありません";
    el.inventoryList.appendChild(li);
    return;
  }

  owned.forEach(({ item, qty }) => {
    const li = document.createElement("li");
    const text = document.createElement("span");
    text.textContent = `${itemLabel(item.id, item.name)} / 在庫:${qty}`;
    li.appendChild(text);

    if (item.id === "energy_snack" || item.id === "energy_juice") {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = "使う";
      btn.addEventListener("click", () => dispatch({ type: "USE_ITEM", itemId: item.id }));
      li.appendChild(btn);
    }

    el.inventoryList.appendChild(li);
  });
}

function renderShipping() {
  el.shipList.innerHTML = "";
  let hasSellable = false;
  ITEM_CATALOG.filter((item) => item.sell > 0 && item.category !== "種").forEach((item) => {
    const qty = state.inventory[item.id] || 0;
    if (qty <= 0) return;
    hasSellable = true;
    const price = getItemSellPrice(state, item.id);
    const line = document.createElement("p");
    line.className = "shop-label";
    line.textContent = `${itemLabel(item.id, item.name)} x${qty} (売値 ${price}G)`;
    el.shipList.appendChild(line);
  });
  el.sellAllBtn.disabled = !hasSellable;
}

function renderCalendar() {
  const season = getSeason(state.day);
  const dayInSeason = getDayInSeason(state.day);
  el.calendarText.textContent = `${season} ${dayInSeason}/${DAYS_PER_SEASON}`;
  el.festivalList.innerHTML = "";
  (FESTIVALS[season] || []).forEach((f) => {
    const li = document.createElement("li");
    li.textContent = `${f.day}日: ${f.name}`;
    el.festivalList.appendChild(li);
  });
}

function renderEventLog() {
  el.eventLog.innerHTML = "";
  state.eventLog.forEach((line) => {
    const li = document.createElement("li");
    li.textContent = line;
    el.eventLog.appendChild(li);
  });
}

function renderEncyclopedia() {
  const discovered = state.discoveredItems;
  const total = ITEM_CATALOG.length;
  const known = ITEM_CATALOG.filter((item) => discovered.has(item.id)).length;
  el.encyclopediaSummary.textContent = `${known}/${total} を発見`;

  el.encyclopediaList.innerHTML = "";
  ITEM_CATALOG.forEach((item) => {
    const knownItem = discovered.has(item.id);
    const div = document.createElement("div");
    div.className = `ency-item ${knownItem ? "" : "unknown"}`.trim();
    div.textContent = knownItem
      ? `${itemLabel(item.id, item.name)} [${item.category}] レア:${item.rarity}`
      : `??? [${item.category}]`;
    el.encyclopediaList.appendChild(div);
  });
}

function openHelp() {
  if (!el.helpModal) return;
  el.helpModal.classList.remove("hidden");
}

function closeHelp() {
  if (!el.helpModal) return;
  el.helpModal.classList.add("hidden");
}

el.sleepBtn.addEventListener("click", () => dispatch({ type: "END_DAY" }));
el.saveBtn.addEventListener("click", () => dispatch({ type: "SAVE" }));
el.loadBtn.addEventListener("click", () => dispatch({ type: "LOAD" }));
el.newBtn.addEventListener("click", () => dispatch({ type: "RESET" }));
el.feedChickenBtn.addEventListener("click", () => dispatch({ type: "FEED_CHICKEN" }));
el.feedCowBtn.addEventListener("click", () => dispatch({ type: "FEED_COW" }));
el.feedSheepBtn.addEventListener("click", () => dispatch({ type: "FEED_SHEEP" }));
el.feedGoatBtn.addEventListener("click", () => dispatch({ type: "FEED_GOAT" }));
el.feedDuckBtn.addEventListener("click", () => dispatch({ type: "FEED_DUCK" }));
el.buyLandBtn.addEventListener("click", () => dispatch({ type: "BUY_LAND" }));
el.greetBtn.addEventListener("click", () => dispatch({ type: "GREET" }));
el.sellAllBtn.addEventListener("click", () => dispatch({ type: "SELL_ALL_ITEMS" }));
if (el.fishBtn) el.fishBtn.addEventListener("click", () => dispatch({ type: "FISH" }));
if (el.helpBtn) el.helpBtn.addEventListener("click", openHelp);
if (el.helpCloseBtn) el.helpCloseBtn.addEventListener("click", closeHelp);
if (el.helpModal) {
  el.helpModal.addEventListener("click", (event) => {
    if (event.target === el.helpModal) closeHelp();
  });
}
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeHelp();
});

const loaded = loadState();
if (loaded) state = loaded;
render();
