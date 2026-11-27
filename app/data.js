// 日本の国家統計データ。すべて実在の公的統計の代表値。
// 出典は各項目に記し、出典一覧は #/sources にも掲載する。
// 数値は 2026-11-27 に公式発表・報道で確認したもの。単位は注記の通り。
// 値は千人・万人・兆円など表示単位に丸めたもので、原表は千人単位。
export const SOURCES = {
  population: '総務省統計局「人口推計（2024年10月1日現在）」',
  prefecture: '総務省統計局「人口推計（2024年10月1日現在）」都道府県別人口',
  gdp: '内閣府「国民経済計算」（2024年・2024年度）',
  vital: '厚生労働省「令和6年（2024）人口動態統計（確定数）」',
  life: '厚生労働省「令和6年（2024）簡易生命表」',
  labour: '総務省統計局「労働力調査（2024年平均）」',
  future: '国立社会保障・人口問題研究所「日本の将来推計人口（令和5年推計）」',
};

export const OVERVIEW = {
  totalPop: { value: '1億2,380万人', note: '2024年10月1日現在', change: '前年比 −55万人（−0.44%）', source: SOURCES.population },
  agingRate: { value: '29.3%', note: '65歳以上人口の割合', change: '3,624万人', source: SOURCES.population },
  nominalGdp: { value: '609.5兆円', note: '名目GDP（2024年・暦年）', change: '前年比 +3.1%（名目）', source: SOURCES.gdp },
  births: { value: '68.6万人', note: '出生数（2024年）', change: '合計特殊出生率 1.15', source: SOURCES.vital },
  lifeMale: { value: '81.09歳', note: '男性の平均寿命（2024年）', change: '前年と横ばい', source: SOURCES.life },
  lifeFemale: { value: '87.13歳', note: '女性の平均寿命（2024年）', change: '女性は40年連続で世界1位', source: SOURCES.life },
};

// 総人口の推移（千人）。国勢調査・人口推計による。
export const POP_TREND = [
  { year: 1950, pop: 84115 },
  { year: 1960, pop: 94302 },
  { year: 1970, pop: 104665 },
  { year: 1980, pop: 117060 },
  { year: 1990, pop: 123611 },
  { year: 2000, pop: 126926 },
  { year: 2008, pop: 128084, peak: true },
  { year: 2010, pop: 128057 },
  { year: 2015, pop: 127095 },
  { year: 2020, pop: 126146 },
  { year: 2024, pop: 123802 },
];

// 年齢3区分（2024年10月1日現在、千人）
export const AGE_GROUPS = [
  { label: '年少人口（0〜14歳）', value: 13830, share: 11.2, color: '#2f7d6d' },
  { label: '生産年齢人口（15〜64歳）', value: 73728, share: 59.6, color: '#274b73' },
  { label: '老年人口（65歳以上）', value: 36243, share: 29.3, color: '#c25e3a' },
];

// 都道府県別人口（万人、2024年10月1日現在、総人口）上位10
export const PREFECTURES = [
  { name: '東京都', pop: 1417.8, region: '関東', note: '全国の11.5%' },
  { name: '神奈川県', pop: 922.5, region: '関東', note: '' },
  { name: '大阪府', pop: 875.7, region: '近畿', note: '' },
  { name: '愛知県', pop: 746.0, region: '中部', note: '' },
  { name: '埼玉県', pop: 733.2, region: '関東', note: '' },
  { name: '千葉県', pop: 625.1, region: '関東', note: '' },
  { name: '兵庫県', pop: 536.2, region: '近畿', note: '' },
  { name: '福岡県', pop: 510.4, region: '九州', note: '' },
  { name: '北海道', pop: 509.3, region: '北海道', note: '' },
  { name: '静岡県', pop: 355.5, region: '中部', note: '' },
];
export const TOKYO_AREA = { label: '東京圏（東京・神奈川・埼玉・千葉）', pop: 3698.6, note: '全国の29.9%' };
export const TOP5_SHARE = '37.9%';

// 名目GDP（暦年、兆円）。内閣府 国民経済計算。
export const GDP_TREND = [
  { year: 2019, gdp: 557.9 },
  { year: 2020, gdp: 539.6 },
  { year: 2021, gdp: 553.1 },
  { year: 2022, gdp: 560.5 },
  { year: 2023, gdp: 591.4 },
  { year: 2024, gdp: 609.5 },
];
export const GDP_DETAIL = {
  nominal2024: '609.5兆円',
  nominalGrowth: '+3.1%',
  realGrowth: '+0.2%',
  fy2024Nominal: '616.9兆円',
  fy2024Real: '+0.8%',
  note: '2024年（暦年）は通年で初めて600兆円を超えた。2024年度の名目GDPも年度として初めて600兆円を超えた。',
};

// 暮らし・社会（2024年）
export const LIFE = {
  births: { value: '686,173人', note: '出生数（確定数）。統計開始以来最少', change: '前年比 −41,115人' },
  deaths: { value: '1,605,378人', note: '死亡数（出生数 − 自然増減数より算出）', change: '' },
  naturalChange: { value: '−919,205人', note: '自然増減数（出生 − 死亡）', change: '自然増減率 −7.6（人口千対）' },
  tfr: { value: '1.15', note: '合計特殊出生率。過去最低', change: '前年 1.20' },
  lifeMale: { value: '81.09歳', note: '男性の平均寿命', change: '前年と横ばい' },
  lifeFemale: { value: '87.13歳', note: '女性の平均寿命', change: '女性は40年連続で世界1位' },
  survive65Male: { value: '89.6%', note: '65歳まで生存する割合（男性）', change: '' },
  survive65Female: { value: '94.4%', note: '65歳まで生存する割合（女性）', change: '' },
  unemployment: { value: '2.5%', note: '完全失業率（2024年平均）', change: '完全失業者数 176万人' },
};

// 将来推計（令和5年推計・出生中位／死亡中位）
export const FUTURE = {
  pop2070: '8,700万人',
  aging2070: '38.7%',
  under100m: '2056年',
  base2020: '1億2,615万人',
  note: '2020年の1億2,615万人から2070年には8,700万人へ。総人口が1億人を下回るのは2056年と推計される。',
};

export const SOURCE_LIST = [
  { name: '総務省統計局「人口推計（2024年10月1日現在）」', url: 'https://www.stat.go.jp/data/jinsui/2024np/pdf/2024gaiyou.pdf', covers: '総人口・年齢構成・都道府県別人口' },
  { name: '総務省統計局「労働力調査（2024年平均）」', url: 'https://www.e-stat.go.jp/stat-search/files?page=1&layout=datalist&cycle=7&year=20240&toukei=00200531&tstat=000001226891&tclass1=000001227003&stat_infid=000040267761', covers: '完全失業率・完全失業者数' },
  { name: '内閣府「国民経済計算」', url: 'https://www.nikkei.com/article/DGXZQOUA133MN0T10C25A2000000/', covers: '名目GDP・実質GDP成長率（確認記事：日本経済新聞）' },
  { name: '厚生労働省「令和6年（2024）人口動態統計（確定数）」', url: 'https://www.mhlw.go.jp/toukei/saikin/hw/jinkou/kakutei24/', covers: '出生数・合計特殊出生率・自然増減数' },
  { name: '厚生労働省「令和6年（2024）簡易生命表」', url: 'https://www.mhlw.go.jp/toukei/saikin/hw/life/life24/dl/life24-02.pdf', covers: '平均寿命・生存割合' },
  { name: '国立社会保障・人口問題研究所「日本の将来推計人口（令和5年推計）」', url: 'https://www.ipss.go.jp//pp-zenkoku/j/zenkoku2023/pp2023_PressRelease.pdf', covers: '2070年の総人口・高齢化率・1億人割れの時期' },
];
