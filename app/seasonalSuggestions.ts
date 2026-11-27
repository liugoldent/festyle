import { festivals, travelItems, places } from "./data";

export type SeasonalSuggestion = {
  title: string;
  place: string;
  category: "櫻花" | "藤花" | "楓葉" | "花火" | "祭典" | "庭園" | "城跡" | "寺社" | "自然" | "溫泉" | "博物館" | "市集" | "港邊" | "體驗";
  referenceWindow: string;
  status: "歷年參考" | "2026 已舉辦" | "常設景點" | "2026 活動紀錄";
  note: string;
  sourceLabel: string;
  sourceUrl: string;
};

// Seasonal references checked against garden, shrine, city, and official tourism sources on 2026-11-20.
// These are historical/typical windows, never confirmed 2027 bloom forecasts or event dates.
const suggestionsByEventId: Record<string, SeasonalSuggestion[]> = {
  "concert_aina-the-end_04-02": [
    {
      title: "縮景園賞櫻",
      place: "廣島市・縮景園",
      category: "櫻花",
      referenceWindow: "歷年約 3 月中下旬～4 月上旬",
      status: "歷年參考",
      note: "園方列出的染井吉野花期；2027 年 4/2 的花況仍要在出發前確認。",
      sourceLabel: "縮景園花期資訊",
      sourceUrl: "https://shukkeien.jp/season/",
    },
  ],
  "concert_aina-the-end_04-04": [
    {
      title: "毛馬櫻之宮公園賞櫻",
      place: "大阪市・大川沿岸",
      category: "櫻花",
      referenceWindow: "歷年約 3 月下旬～4 月中旬",
      status: "歷年參考",
      note: "大阪官方觀光資訊列出的賞櫻時段；實際開花與滿開日會隨天氣變動。",
      sourceLabel: "大阪官方觀光資訊",
      sourceUrl: "https://osaka-info.jp/experience/ja/osaka/spot/458",
    },
  ],
  "concert_aina-the-end_04-11": [
    {
      title: "新宿御苑賞八重櫻",
      place: "東京都・新宿御苑",
      category: "櫻花",
      referenceWindow: "一葉櫻花期約 4 月上旬～中旬",
      status: "歷年參考",
      note: "園方列出的品種花期，並非 2027 年 4/11 的花況保證；出發前也請確認入園方式。",
      sourceLabel: "環境省新宿御苑花期資訊",
      sourceUrl: "https://policies.env.go.jp/national-garden/shinjukugyoen/highlights/sakura/",
    },
  ],
  "concert_aina-the-end_04-16": [
    {
      title: "藤崎八旛宮賞藤",
      place: "熊本市・藤崎八旛宮",
      category: "藤花",
      referenceWindow: "歷年約 4 月中旬",
      status: "歷年參考",
      note: "神社 2026 年公告曾以 4/13～15 左右的藤花與藤祭為參考；2027 年花況及祭典日期尚未公布。",
      sourceLabel: "藤崎八旛宮 2026 年公告",
      sourceUrl: "https://fujisakigu.or.jp/2026/02/02/fujisai/",
    },
  ],
  "concert_aina-the-end_04-18": [
    {
      title: "舞鶴公園賞藤",
      place: "福岡市・舞鶴公園",
      category: "藤花",
      referenceWindow: "歷年約 4 月中旬～下旬",
      status: "歷年參考",
      note: "福岡市資料列出這段時期的藤祭；2027 年花況與活動日期尚未公布。",
      sourceLabel: "福岡市舞鶴公園資料",
      sourceUrl: "https://www.city.fukuoka.lg.jp/jutaku-toshi/koenkanri/midori/documents/01_maiduru_tebiki_2023.pdf",
    },
  ],
  festival_kyoto_daisakusen: [
    {
      title: "祇園祭",
      place: "京都市中心・八坂神社與山鉾町",
      category: "祭典",
      referenceWindow: "2026 年 7 月 1～31 日；山鉾巡行在 7/17、7/24",
      status: "2026 已舉辦",
      note: "京都大作戰在宇治 7/4～5 舉行。祇園祭遍及整個 7 月，但主要山鉾巡行不在演出當天；想看巡行需延長旅程。",
      sourceLabel: "京都市官方祇園祭日程",
      sourceUrl: "https://ja.kyoto.travel/event/single.php?event_id=6603",
    },
    {
      title: "伏見稻荷大社散步",
      place: "京都市・伏見稻荷大社",
      category: "寺社",
      referenceWindow: "全年可規劃；請另留半天往返宇治會場",
      status: "常設景點",
      note: "適合安排在演出前後的空檔；並非宇治會場旁的景點，請先查好交通。",
      sourceLabel: "伏見稻荷大社官網",
      sourceUrl: "https://inari.jp/zh-tw/access/",
    },
  ],
  festival_haziketemazare_2026: [
    {
      title: "高石超花火 2026",
      place: "高石市・浜寺公園（與音樂祭不同會場）",
      category: "花火",
      referenceWindow: "2026 年 10 月 24 日 18:09 打上",
      status: "2026 已舉辦",
      note: "與 HAZIKETEMAZARE 首日演出時間重疊，無法當作散場後的順遊行程；花火會場只開放付費觀覽席，需擇一安排。",
      sourceLabel: "高石超花火官方資訊",
      sourceUrl: "https://cho-hanabi.com/",
    },
  ],
  festival_sweet_fes_2026: [
    {
      title: "水都くらわんか花火大會",
      place: "枚方市・淀川河川公園枚方地區",
      category: "花火",
      referenceWindow: "2026 年 9 月 20 日 19:10 打上",
      status: "2026 已舉辦",
      note: "水都音樂祭在花火大會枚方會場內舉行；觀覽範圍、入場規則與當日交通請以花火主辦公告為準。",
      sourceLabel: "水都くらわんか花火大會官方資訊",
      sourceUrl: "https://suito-kurawanka.jp/about",
    },
  ],
};

type Detour = Pick<SeasonalSuggestion, "title" | "place" | "category" | "sourceLabel" | "sourceUrl">;

// Official destination / tourism pages; these are places to consider before or after a show,
// not claims that a special event will be held on the concert date.
const concertDetours: Record<string, Detour> = {
  hyogo: { title: "神戶港邊散步", place: "神戶市・Harborland", category: "港邊", sourceLabel: "神戶官方觀光", sourceUrl: "https://www.feel-kobe.jp/facilities/harborland/" },
  osaka: { title: "大阪城公園散步", place: "大阪市・大阪城公園", category: "城跡", sourceLabel: "大阪官方觀光", sourceUrl: "https://osaka-info.jp/spot/osaka-castle-park/" },
  fukuoka: { title: "福岡城跡與大濠公園散步", place: "福岡市・大濠公園周邊", category: "城跡", sourceLabel: "福岡縣官方觀光", sourceUrl: "https://www.crossroadfukuoka.jp/spot/12579" },
  tokyo: { title: "宮下公園散步", place: "東京都・澀谷區", category: "自然", sourceLabel: "東京都官方觀光", sourceUrl: "https://www.gotokyo.org/jp/spot/1844/index.html" },
  chiba: { title: "市川街區散步", place: "市川市・市川八幡周邊", category: "體驗", sourceLabel: "市川市觀光協會", sourceUrl: "https://www.ichikawa-kankou.jp/type-b-cat/course/" },
  shizuoka: { title: "田子之浦港看富士山", place: "富士市・田子之浦港公園", category: "港邊", sourceLabel: "富士市官方資訊", sourceUrl: "https://www.city.fuji.shizuoka.jp/1005330000/miryoku/p008186.html" },
  iwate: { title: "盛岡城跡公園散步", place: "盛岡市・盛岡城跡公園", category: "城跡", sourceLabel: "岩手縣官方觀光", sourceUrl: "https://iwatetabi.jp/spots/5300/" },
  fukushima: { title: "環境水族館參觀", place: "磐城市・Aquamarine Fukushima", category: "博物館", sourceLabel: "水族館官網", sourceUrl: "https://www.aquamarine.or.jp/" },
  kanagawa: { title: "相模大野中央公園散步", place: "相模原市・相模大野中央公園", category: "自然", sourceLabel: "相模原市官方資訊", sourceUrl: "https://www.city.sagamihara.kanagawa.jp/shisei/1026875/faq/kouen/1001596.html" },
  kagawa: { title: "栗林公園散步", place: "高松市・栗林公園", category: "庭園", sourceLabel: "香川縣官方觀光", sourceUrl: "https://www.my-kagawa.jp/ritsuringarden" },
  niigata: { title: "萬代橋與信濃川散步", place: "新潟市・萬代橋", category: "港邊", sourceLabel: "新潟縣官方觀光", sourceUrl: "https://niigata-kankou.or.jp/spot/detail_15353.html" },
  aichi: { title: "名古屋城走走", place: "名古屋市・名古屋城", category: "城跡", sourceLabel: "名古屋城官網", sourceUrl: "https://www.nagoyajo.city.nagoya.jp/" },
  hiroshima: { title: "縮景園庭園散步", place: "廣島市・縮景園", category: "庭園", sourceLabel: "縮景園官網", sourceUrl: "https://shukkeien.jp/guide/" },
  okayama: { title: "岡山後樂園散步", place: "岡山市・岡山後樂園", category: "庭園", sourceLabel: "岡山後樂園官網", sourceUrl: "https://okayama-korakuen.jp/" },
  ishikawa: { title: "兼六園散步", place: "金澤市・兼六園", category: "庭園", sourceLabel: "金澤官方觀光", sourceUrl: "https://www.kanazawa-kankoukyoukai.or.jp/spot/detail_10106.html" },
  gunma: { title: "高崎達摩文化體驗", place: "高崎市・少林山達磨寺周邊", category: "體驗", sourceLabel: "群馬縣官方觀光", sourceUrl: "https://gunma-kanko.jp/features/292" },
  ehime: { title: "松山城走走", place: "松山市・松山城", category: "城跡", sourceLabel: "松山城官網", sourceUrl: "https://www.matsuyamajo.jp/guide/" },
  miyagi: { title: "瑞鳳殿參觀", place: "仙台市・瑞鳳殿", category: "博物館", sourceLabel: "瑞鳳殿官網", sourceUrl: "https://www.zuihoden.com/info/" },
  kumamoto: { title: "熊本城走走", place: "熊本市・熊本城", category: "城跡", sourceLabel: "熊本城官網", sourceUrl: "https://castle.kumamoto-guide.jp/info/" },
  oita: { title: "府內城跡散步", place: "大分市・府內城跡", category: "城跡", sourceLabel: "大分縣官方觀光", sourceUrl: "https://www.visit-oita.jp/spots/detail/4620" },
  nara: { title: "奈良公園散步", place: "奈良市・奈良公園", category: "自然", sourceLabel: "奈良官方觀光", sourceUrl: "https://www.visitnara.jp/venues/A00489/" },
  yamaguchi: { title: "瑠璃光寺五重塔參觀", place: "山口市・香山公園", category: "寺社", sourceLabel: "山口市官方觀光", sourceUrl: "https://yamaguchi-city.jp/ishin/spot001.html" },
  wakayama: { title: "和歌山城公園散步", place: "和歌山市・和歌山城", category: "城跡", sourceLabel: "和歌山縣官方觀光", sourceUrl: "https://www.wakayama-kanko.or.jp/spots/detail_661.html" },
  "tokyo-hachioji": { title: "高尾山健行", place: "八王子市・高尾山", category: "自然", sourceLabel: "東京都官方觀光", sourceUrl: "https://www.gotokyo.org/jp/spot/38/index.html" },
  "tokyo-tachikawa": { title: "昭和紀念公園散步", place: "立川市・國營昭和紀念公園", category: "庭園", sourceLabel: "東京都官方觀光", sourceUrl: "https://www.gotokyo.org/jp/spot/255/index.html" },
  "tokyo-ariake": { title: "日本科學未來館參觀", place: "東京都・台場", category: "博物館", sourceLabel: "日本科學未來館官網", sourceUrl: "https://www.miraikan.jst.go.jp/" },
  "kanagawa-kawasaki": { title: "東海道川崎宿交流館參觀", place: "川崎市・東海道川崎宿交流館", category: "博物館", sourceLabel: "川崎市官方資訊", sourceUrl: "https://www.city.kawasaki.jp/kawasaki/page/0000060146.html" },
  "hokkaido-hakodate": { title: "五稜郭散步", place: "函館市・五稜郭公園", category: "城跡", sourceLabel: "北海道官方觀光", sourceUrl: "https://www.visit-hokkaido.jp/spot/detail_10034.html" },
  "hokkaido-sapporo": { title: "大通公園散步", place: "札幌市・大通公園", category: "自然", sourceLabel: "札幌官方觀光", sourceUrl: "https://www.sapporo.travel/spot/facility/odori_park/?lang=ja" },
};

const festivalDetourItemIds = new Set([
  "kue-fushimi-inari-side-trip", "sls-lakeside-fun", "festival_ringo_music_fes_2026_culture_20260909",
  "festival_jstreet_jazz_2026_leisure_20260911", "festival_fest_inazuma_2026_culture_20260909",
  "festival_fest_inazuma_2026_leisure_20260909", "festival_nakatsugawa_wild_wood_2026_leisure_20260909",
  "festival_aniera_fes_2026_culture_20260911", "festival_kazetorock_imonikai_2026_arts_culture",
  "festival_new_acoustic_camp_2026_culture_20260913", "festival_new_acoustic_camp_2026_leisure_20260913",
  "festival_machi_fes_2026_leisure_20260908", "festival_ringo_ongakusai_2026_leisure_20260909",
  "festival_ffkt_izu_shirahama_2026_culture_20260910", "festival_live_azuma5th_2026_leisure_20260914",
  "festival_each_story_2026_morning_leisure", "festival_leo_fes_2026_culture_20260908",
  "festival_neighborgood_music_fes_2026_culture_20260908", "festival_tokyo_island_2026_heiwajima_leisure_20260915",
  "festival_miyako_island_2026_leisure_20260910", "festival_chapters_kyoto_2026_tea_culture",
  "festival_tamatama_festival_2026_dance_culture", "festival_samuraisonic_2026_tokushima_culture",
  "festival_bonin_island_jazz_2026_soundscape_culture", "festival_masterpiece_fes_2026_leisure_20260910",
  "festival_hiroshima_conti_new_fes_2026_culture_20260910",
  "festival_koenji_fes_2026_culture_20260908", "festival_meli_melo_osaka_2026_print_culture",
  "festival_fukuoka_music_fes_2027_travel_5", "festival_gmo_sonic_2027_travel_5",
  "festival_mega_vegas_2027_travel_5", "festival_mega_vegas_2027_travel_6",
  "festival_hibiya_music_fes_2027_travel_5", "festival_hibiya_music_fes_2027_travel_6",
  "festival_ultra_japan_2027_travel_5",
]);

function concertDetourKey(cityId: string, venue: string): string {
  if (cityId === "tokyo" && venue.includes("八王子")) return "tokyo-hachioji";
  if (cityId === "tokyo" && venue.includes("立川")) return "tokyo-tachikawa";
  if (cityId === "tokyo" && (venue.includes("有明") || venue.includes("ARIAKE") || venue.includes("ガーデンシアター"))) return "tokyo-ariake";
  if (cityId === "kanagawa" && venue.includes("かわさき")) return "kanagawa-kawasaki";
  if (cityId === "hokkaido") return venue.includes("函館") ? "hokkaido-hakodate" : "hokkaido-sapporo";
  return cityId;
}

function linkedFestivalDetours(eventId: string): SeasonalSuggestion[] {
  const festival = festivals.find((item) => item.id === eventId);
  if (!festival || festival.kind === "concert") return [];
  const entries = [...travelItems, ...places].filter((item) =>
    festivalDetourItemIds.has(item.id) && item.relatedFestivalIds.includes(eventId),
  );
  return entries.flatMap((item) => {
    const link = item.links?.find((candidate) => candidate.kind === "official");
    if (!link) return [];
    const title = "title" in item ? item.title : item.name;
    const place = "neighborhood" in item ? item.neighborhood : festival.venue;
    const category: SeasonalSuggestion["category"] = /温泉|桑拿/.test(title) ? "溫泉"
      : /市集|マーケット/.test(title) ? "市集"
      : /公園|湖|散步/.test(title) ? "自然"
      : /館|科学|展/.test(title) ? "博物館" : "體驗";
    const historical = !!festival.startsOn && festival.startsOn < "2026-11-20";
    return [{ title, place, category, referenceWindow: historical ? "2026 年演出資料；未來是否重辦未定" : "演出前後可安排；開放時間依官方公告", status: historical ? "2026 活動紀錄" : "常設景點", note: "此為已有官方來源的在地順遊線索。若屬當年限定企畫，未來是否重辦須再確認；請預留往返會場的交通時間。", sourceLabel: link.label, sourceUrl: link.href } satisfies SeasonalSuggestion];
  });
}

export function getSeasonalSuggestions(eventId: string): SeasonalSuggestion[] {
  const known = suggestionsByEventId[eventId] ?? [];
  const event = festivals.find((item) => item.id === eventId);
  if (!event) return known;
  if (event.kind !== "concert") return [...known, ...linkedFestivalDetours(eventId)];
  const detour = concertDetours[concertDetourKey(event.cityId, event.venue)];
  if (!detour || known.some((item) => item.place === detour.place)) return known;
  return [...known, {
    ...detour,
    referenceWindow: "全年可規劃；開放時間依官方公告",
    status: "常設景點",
    note: "適合安排在演出前後；這是景點建議，不代表演出當天另有活動。出發前確認交通與營業資訊。",
  }];
}

export function getSeasonalEmoji(category: SeasonalSuggestion["category"]): string {
  if (category === "楓葉") return "🍁";
  if (category === "花火") return "🎆";
  if (category === "祭典") return "🏮";
  if (category === "城跡") return "🏯";
  if (category === "寺社") return "⛩️";
  if (category === "庭園") return "🌿";
  if (category === "自然") return "🏞️";
  if (category === "溫泉") return "♨️";
  if (category === "博物館") return "🏛️";
  if (category === "市集") return "🛍️";
  if (category === "港邊") return "🌊";
  if (category === "體驗") return "🎨";
  return "🌸";
}
