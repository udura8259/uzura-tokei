// ルーターとページ内インタラクション。外部通信なし。
import { PREFECTURES } from './data.js';
import {
  viewOverview, viewPopulation, viewPrefectures, viewEconomy, viewLife, viewSources, prefRow, hbarChart,
} from './views.js';

const ROUTES = {
  '': viewOverview,
  '/': viewOverview,
  '/population': viewPopulation,
  '/prefectures': viewPrefectures,
  '/economy': viewEconomy,
  '/life': viewLife,
  '/sources': viewSources,
};

const NAV = [
  ['#/', '概要'],
  ['#/population', '人口・年齢'],
  ['#/prefectures', '都道府県'],
  ['#/economy', '経済'],
  ['#/life', '暮らし・社会'],
  ['#/sources', '出典'],
];

function renderNav(active) {
  return NAV.map(([href, label]) => `<a href="${href}"${href === active ? ' aria-current="page"' : ''}>${label}</a>`).join('');
}

function applyPrefFilter() {
  const q = (document.getElementById('pref-search')?.value || '').trim();
  const sort = document.getElementById('pref-sort')?.value || 'pop';
  let list = PREFECTURES.map((p, i) => ({ ...p, rank: i + 1 }));
  if (q) list = list.filter((p) => p.name.includes(q) || p.region.includes(q));
  if (sort === 'name') list = [...list].sort((a, b) => a.name.localeCompare(b.name, 'ja'));
  else if (sort === 'share') list = [...list].sort((a, b) => b.pop - a.pop);
  else list = [...list].sort((a, b) => b.pop - a.pop);
  const body = document.getElementById('pref-body');
  if (body) body.innerHTML = list.map((p) => prefRow(p, p.rank - 1)).join('') || '<tr><td colspan="6">該当する都道府県がありません。</td></tr>';
  const count = document.getElementById('pref-count');
  if (count) count.textContent = `${list.length}件を表示中（全10件）`;
}

function applyCompare() {
  const a = Number(document.getElementById('cmp-a')?.value ?? 0);
  const b = Number(document.getElementById('cmp-b')?.value ?? 1);
  const out = document.getElementById('cmp-result');
  if (!out) return;
  const pa = PREFECTURES[a];
  const pb = PREFECTURES[b];
  if (a === b) {
    out.innerHTML = '<p class="panel-note">同じ都道府県です。別の都道府県を選んでください。</p>';
    return;
  }
  const max = Math.max(pa.pop, pb.pop);
  const share = (p) => ((p.pop / 12380.2) * 100).toFixed(1);
  out.innerHTML = hbarChart([
    { label: pa.name, value: pa.pop, max, display: `${pa.pop.toLocaleString('ja-JP')}万人（全国の${share(pa)}%）`, color: '#274b73' },
    { label: pb.name, value: pb.pop, max, display: `${pb.pop.toLocaleString('ja-JP')}万人（全国の${share(pb)}%）`, color: '#c25e3a' },
  ]) + `<p class="panel-note">${pa.name}は${pb.name}の${(pa.pop / pb.pop).toFixed(2)}倍の人口です。</p>`;
}

function render() {
  const hash = location.hash.replace(/^#/, '') || '/';
  const view = ROUTES[hash] || viewOverview;
  document.getElementById('app').innerHTML = view();
  document.querySelectorAll('nav a').forEach((a) => {
    const href = a.getAttribute('href');
    if (href === `#${hash}`) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  const search = document.getElementById('pref-search');
  if (search) {
    search.addEventListener('input', applyPrefFilter);
    document.getElementById('pref-sort').addEventListener('change', applyPrefFilter);
    document.getElementById('cmp-a').addEventListener('change', applyCompare);
    document.getElementById('cmp-b').addEventListener('change', applyCompare);
    applyCompare();
  }
  window.scrollTo(0, 0);
}

document.getElementById('nav').innerHTML = renderNav('#/');
window.addEventListener('hashchange', render);
render();
