// 各ページ（ビュー）の描画。ハッシュルーターから呼ばれる。
import {
  SOURCES, OVERVIEW, POP_TREND, AGE_GROUPS, PREFECTURES,
  TOKYO_AREA, TOP5_SHARE, GDP_TREND, GDP_DETAIL, LIFE, FUTURE, SOURCE_LIST,
} from './data.js';
import { lineChart, barChart, donutChart, hbarChart } from './charts.js';

function kpiCard(o) {
  return `<article class="kpi"><p class="kpi-value">${o.value}</p>`
    + `<p class="kpi-note">${o.note}</p><p class="kpi-change">${o.change}</p>`
    + `<p class="kpi-source">出典：${o.source}</p></article>`;
}
function sourceLine(text) {
  return `<p class="source-line">出典：${text}</p>`;
}

export function viewOverview() {
  const trend = lineChart(POP_TREND.map((p) => ({ x: p.year, y: p.pop, peak: p.peak })));
  return `<section class="hero"><h1>日本の「今」を、数字で読む。</h1>`
    + `<p class="hero-lead">人口・経済・暮らし——国の公式統計を、ひとつの場所に集めました。`
    + `すべての数値に出典と年次を添えています。</p></section>`
    + `<section class="kpi-grid">`
    + kpiCard(OVERVIEW.totalPop) + kpiCard(OVERVIEW.agingRate)
    + kpiCard(OVERVIEW.nominalGdp) + kpiCard(OVERVIEW.births)
    + kpiCard(OVERVIEW.lifeMale) + kpiCard(OVERVIEW.lifeFemale)
    + `</section>`
    + `<section class="panel"><h2>総人口の推移（1950〜2024年）</h2>${trend}`
    + `<p class="panel-note">2008年の1億2,808万人をピークに減少が続いています。`
    + `2024年10月1日現在の総人口は1億2,380万2千人で、14年連続の減少です。</p>`
    + sourceLine(SOURCES.population) + `</section>`
    + `<section class="panel"><h2>年齢構成（2024年10月1日現在）</h2><div class="split">`
    + `<div>${donutChart(AGE_GROUPS)}</div><div><ul class="legend">`
    + AGE_GROUPS.map((g) => `<li><span class="swatch" style="background:${g.color}"></span>`
      + `${g.label}：${g.value.toLocaleString('ja-JP')}千人（${g.share}%）</li>`).join('')
    + `</ul><p class="panel-note">65歳以上の割合は29.3%。およそ3人に1人が65歳以上です。</p></div></div>`
    + sourceLine(SOURCES.population) + `</section>`
    + `<section class="panel"><h2>このサイトで調べられること</h2><ul class="link-list">`
    + `<li><a href="#/population">人口・年齢</a> — 人口推移と年齢構成、将来推計</li>`
    + `<li><a href="#/prefectures">都道府県</a> — 都道府県別人口の検索・並べ替え・比較</li>`
    + `<li><a href="#/economy">経済</a> — GDPの推移と雇用</li>`
    + `<li><a href="#/life">暮らし・社会</a> — 出生・寿命・失業率</li>`
    + `<li><a href="#/sources">出典・データについて</a> — すべての数値の出どころ</li></ul></section>`;
}

export function viewPopulation() {
  const trend = lineChart(POP_TREND.map((p) => ({ x: p.year, y: p.pop, peak: p.peak })));
  return `<section><h1>人口・年齢</h1><p class="page-lead">日本の人口は2008年をピークに減少局面にあります。`
    + `年齢構成の変化と、将来の見通しをまとめました。</p></section>`
    + `<section class="panel"><h2>総人口の推移（1950〜2024年）</h2>${trend}`
    + `<table class="data-table"><thead><tr><th>年</th><th>総人口</th><th>できごと</th></tr></thead><tbody>`
    + `<tr><td>1950年</td><td>8,412万人</td><td>戦後初の国勢調査</td></tr>`
    + `<tr><td>1970年</td><td>1億467万人</td><td>高度経済成長期</td></tr>`
    + `<tr><td>2008年</td><td>1億2,808万人</td><td>人口のピーク</td></tr>`
    + `<tr><td>2020年</td><td>1億2,615万人</td><td>国勢調査</td></tr>`
    + `<tr><td>2024年</td><td>1億2,380万人</td><td>14年連続の減少</td></tr></tbody></table>`
    + sourceLine(SOURCES.population) + `</section>`
    + `<section class="panel"><h2>年齢3区分（2024年10月1日現在）</h2><div class="split">`
    + `<div>${donutChart(AGE_GROUPS)}</div><div><ul class="legend">`
    + AGE_GROUPS.map((g) => `<li><span class="swatch" style="background:${g.color}"></span>`
      + `${g.label}：${g.value.toLocaleString('ja-JP')}千人（${g.share}%）</li>`).join('')
    + `</ul><p class="panel-note">年少人口は1,383万人（11.2%）、生産年齢人口は7,373万人（59.6%）、`
    + `老年人口は3,624万人（29.3%）です。</p></div></div>`
    + sourceLine(SOURCES.population) + `</section>`
    + `<section class="panel"><h2>将来の見通し</h2><div class="future-grid">`
    + `<article class="kpi"><p class="kpi-value">${FUTURE.pop2070}</p><p class="kpi-note">2070年の総人口（推計）</p>`
    + `<p class="kpi-change">2020年の${FUTURE.base2020}から約3割減</p></article>`
    + `<article class="kpi"><p class="kpi-value">${FUTURE.aging2070}</p><p class="kpi-note">2070年の高齢化率（推計）</p>`
    + `<p class="kpi-change">65歳以上がおよそ4割に</p></article>`
    + `<article class="kpi"><p class="kpi-value">${FUTURE.under100m}</p><p class="kpi-note">総人口が1億人を下回る時期</p>`
    + `<p class="kpi-change">前回推計より3年遅い</p></article></div>`
    + `<p class="panel-note">${FUTURE.note}</p>` + sourceLine(SOURCES.future) + `</section>`;
}

function prefRow(p, i) {
  const share = ((p.pop / 12380.2) * 100).toFixed(1);
  return `<tr><td>${i + 1}</td><td>${p.name}</td><td>${p.region}</td>`
    + `<td class="num">${p.pop.toLocaleString('ja-JP')}</td><td class="num">${share}%</td>`
    + `<td>${p.note}</td></tr>`;
}

export function viewPrefectures() {
  const bars = barChart(PREFECTURES.map((p) => ({ label: p.name.replace(/都|道|府|県/g, ''), value: p.pop, display: `${p.pop}万` })));
  return `<section><h1>都道府県</h1><p class="page-lead">47都道府県のうち人口上位10都道府県をまとめました。`
    + `検索・並べ替え・2つの都道府県の比較ができます。</p></section>`
    + `<section class="panel"><h2>人口上位10都道府県（2024年10月1日現在）</h2>${bars}`
    + `<p class="panel-note">上位5都府県（東京・神奈川・大阪・愛知・埼玉）で全国の${TOP5_SHARE}を占めます。`
    + `${TOKYO_AREA.label}は${TOKYO_AREA.pop.toLocaleString('ja-JP')}万人（${TOKYO_AREA.note}）です。</p>`
    + sourceLine(SOURCES.prefecture) + `</section>`
    + `<section class="panel"><h2>一覧表</h2>`
    + `<div class="controls"><label>検索 <input id="pref-search" type="search" placeholder="都道府県名で絞り込み（例：福岡）" aria-label="都道府県名で検索"></label>`
    + `<label>並べ替え <select id="pref-sort" aria-label="並べ替え"><option value="pop">人口の多い順</option>`
    + `<option value="name">名前順</option><option value="share">全国シェアの高い順</option></select></label></div>`
    + `<table class="data-table" id="pref-table"><thead><tr><th>順位</th><th>都道府県</th><th>地方</th>`
    + `<th class="num">人口（万人）</th><th class="num">全国シェア</th><th>備考</th></tr></thead>`
    + `<tbody id="pref-body">${PREFECTURES.map(prefRow).join('')}</tbody></table>`
    + `<p class="panel-note" id="pref-count">10件を表示中</p>`
    + sourceLine(SOURCES.prefecture) + `</section>`
    + `<section class="panel"><h2>2つの都道府県を比べる</h2>`
    + `<div class="controls"><label>1つ目 <select id="cmp-a" aria-label="比較する1つ目の都道府県">`
    + PREFECTURES.map((p, i) => `<option value="${i}"${i === 0 ? ' selected' : ''}>${p.name}</option>`).join('')
    + `</select></label><label>2つ目 <select id="cmp-b" aria-label="比較する2つ目の都道府県">`
    + PREFECTURES.map((p, i) => `<option value="${i}"${i === 1 ? ' selected' : ''}>${p.name}</option>`).join('')
    + `</select></label></div><div id="cmp-result"></div>`
    + `<p class="panel-note">人口（万人）と全国シェアを比べます。同じ都道府県を選ぶと「同じ都道府県です」と表示します。</p></section>`;
}

export function viewEconomy() {
  const bars = barChart(GDP_TREND.map((d) => ({ label: String(d.year), value: d.gdp, display: `${d.gdp}兆` })));
  return `<section><h1>経済</h1><p class="page-lead">日本の経済規模を、GDPを中心にまとめました。</p></section>`
    + `<section class="kpi-grid">`
    + `<article class="kpi"><p class="kpi-value">${GDP_DETAIL.nominal2024}</p><p class="kpi-note">名目GDP（2024年・暦年）</p>`
    + `<p class="kpi-change">前年比 ${GDP_DETAIL.nominalGrowth}（名目）／実質 ${GDP_DETAIL.realGrowth}</p>`
    + `<p class="kpi-source">出典：${SOURCES.gdp}</p></article>`
    + `<article class="kpi"><p class="kpi-value">${GDP_DETAIL.fy2024Nominal}</p><p class="kpi-note">名目GDP（2024年度）</p>`
    + `<p class="kpi-change">前年度比 +3.7%（名目）／実質 ${GDP_DETAIL.fy2024Real}</p>`
    + `<p class="kpi-source">出典：${SOURCES.gdp}</p></article>`
    + `<article class="kpi"><p class="kpi-value">${LIFE.unemployment.value}</p><p class="kpi-note">${LIFE.unemployment.note}</p>`
    + `<p class="kpi-change">${LIFE.unemployment.change}</p>`
    + `<p class="kpi-source">出典：${SOURCES.labour}</p></article></section>`
    + `<section class="panel"><h2>名目GDPの推移（2019〜2024年・暦年）</h2>${bars}`
    + `<p class="panel-note">${GDP_DETAIL.note}</p>` + sourceLine(SOURCES.gdp) + `</section>`
    + `<section class="panel"><h2>読み解きのポイント</h2><ul class="bullets">`
    + `<li>2024年の名目GDPは609兆2,887億円で、暦年として初めて600兆円を超えました。</li>`
    + `<li>実質GDPの伸びは前年比+0.2%と小幅で、名目と実質の差は物価上昇によるものです。</li>`
    + `<li>2024年度の実質GDP成長率は前年度比+0.8%で、4年連続のプラス成長でした。</li></ul>`
    + sourceLine(SOURCES.gdp) + `</section>`;
}

export function viewLife() {
  const cards = [
    { value: LIFE.births.value, note: LIFE.births.note, change: LIFE.births.change, source: SOURCES.vital },
    { value: LIFE.tfr.value, note: LIFE.tfr.note, change: LIFE.tfr.change, source: SOURCES.vital },
    { value: LIFE.naturalChange.value, note: LIFE.naturalChange.note, change: LIFE.naturalChange.change, source: SOURCES.vital },
    { value: LIFE.lifeMale.value, note: LIFE.lifeMale.note, change: LIFE.lifeMale.change, source: SOURCES.life },
    { value: LIFE.lifeFemale.value, note: LIFE.lifeFemale.note, change: LIFE.lifeFemale.change, source: SOURCES.life },
    { value: LIFE.unemployment.value, note: LIFE.unemployment.note, change: LIFE.unemployment.change, source: SOURCES.labour },
  ];
  return `<section><h1>暮らし・社会</h1><p class="page-lead">生まれる・生きる・働く——暮らしに関わる統計をまとめました。</p></section>`
    + `<section class="kpi-grid">${cards.map(kpiCard).join('')}</section>`
    + `<section class="panel"><h2>長寿について</h2><ul class="bullets">`
    + `<li>2024年の平均寿命は男性81.09歳、女性87.13歳。女性は40年連続で世界1位です。</li>`
    + `<li>65歳まで生存する割合は男性${LIFE.survive65Male.value}、女性${LIFE.survive65Female.value}です。</li>`
    + `<li>90歳まで生存する割合は男性25.8%、女性50.2%です。</li></ul>`
    + sourceLine(SOURCES.life) + `</section>`
    + `<section class="panel"><h2>出生について</h2><ul class="bullets">`
    + `<li>2024年の出生数は686,173人で、人口動態調査の開始以来最少となりました。</li>`
    + `<li>合計特殊出生率は1.15で、前年の1.20から低下し、過去最低となりました。</li>`
    + `<li>死亡数は1,605,378人で、自然増減は919,205人の減少でした。</li></ul>`
    + sourceLine(SOURCES.vital) + `</section>`;
}

export function viewSources() {
  return `<section><h1>出典・データについて</h1><p class="page-lead">このサイトの数値は、すべて下記の公的統計にもとづく代表値です。`
    + `原表の単位（千人など）を表示単位に丸めています。リンク先は各統計の公式ページです。</p></section>`
    + `<section class="panel"><h2>出典一覧</h2><ul class="source-list">`
    + SOURCE_LIST.map((s) => `<li><a href="${s.url}" target="_blank" rel="noopener">${s.name}</a>`
      + `<br><span class="covers">${s.covers}</span></li>`).join('')
    + `</ul></section>`
    + `<section class="panel"><h2>データの扱いについて</h2><ul class="bullets">`
    + `<li>人口は「人口推計（2024年10月1日現在）」の総人口（外国人を含む）です。日本人人口のみの値とは異なります。</li>`
    + `<li>都道府県別人口は同推計の都道府県別結果（千人単位）を万人に丸めたものです。</li>`
    + `<li>将来推計は「令和5年推計」の出生中位・死亡中位の値です。将来の人口は仮定にもとづく推計であり、実績ではありません。</li>`
    + `<li>このサイトはオフラインで動作し、外部への通信は行いません。</li></ul></section>`;
}

export { prefRow, hbarChart };
