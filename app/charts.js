// SVGチャート描画（外部ライブラリなし）。折れ線・棒・ドーナツ・横棒を描く。
function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
function fmt(n) {
  return n.toLocaleString('ja-JP');
}

// 折れ線チャート。points: [{x: label, y: number}]。ピーク点には印を付ける。
export function lineChart(points, opts = {}) {
  const w = opts.width || 720;
  const h = opts.height || 280;
  const padL = 56, padR = 16, padT = 18, padB = 30;
  const iw = w - padL - padR, ih = h - padT - padB;
  const ys = points.map((p) => p.y);
  const min = Math.min(...ys) * 0.98;
  const max = Math.max(...ys) * 1.005;
  const x = (i) => padL + (iw * i) / (points.length - 1);
  const y = (v) => padT + ih - ((v - min) / (max - min)) * ih;
  const ticks = 4;
  let grid = '';
  for (let t = 0; t <= ticks; t++) {
    const v = min + ((max - min) * t) / ticks;
    const yy = y(v);
    grid += `<line x1="${padL}" y1="${yy}" x2="${w - padR}" y2="${yy}" class="grid"/>`
      + `<text x="${padL - 8}" y="${yy + 4}" class="axis" text-anchor="end">${fmt(Math.round(v))}</text>`;
  }
  const path = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(p.y).toFixed(1)}`).join(' ');
  const area = `${path} L${x(points.length - 1).toFixed(1)},${padT + ih} L${x(0).toFixed(1)},${padT + ih} Z`;
  let dots = '';
  points.forEach((p, i) => {
    if (p.peak || i === 0 || i === points.length - 1) {
      const anchor = i === 0 ? 'start' : (i === points.length - 1 ? 'end' : 'middle');
      const tx = i === 0 ? x(i) + 6 : (i === points.length - 1 ? x(i) - 6 : x(i));
      dots += `<circle cx="${x(i)}" cy="${y(p.y)}" r="4.5" class="dot${p.peak ? ' peak' : ''}"/>`
        + `<text x="${tx}" y="${y(p.y) - 10}" class="dotlabel" text-anchor="${anchor}">${p.x}年 ${fmt(p.y)}</text>`;
    }
  });
  let labels = '';
  points.forEach((p, i) => {
    if (i % 2 === 0) labels += `<text x="${x(i)}" y="${h - 8}" class="axis" text-anchor="middle">${p.x}</text>`;
  });
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="総人口の推移グラフ" class="chart-svg">${grid}`
    + `<path d="${area}" class="area"/><path d="${path}" class="line" fill="none"/>${dots}${labels}</svg>`;
}

// 縦棒チャート。items: [{label, value}]。value は表示単位の数値。
export function barChart(items, opts = {}) {
  const w = opts.width || 720;
  const h = opts.height || 300;
  const padL = 56, padR = 12, padT = 26, padB = 30;
  const iw = w - padL - padR, ih = h - padT - padB;
  const max = Math.max(...items.map((d) => d.value)) * 1.08;
  const bw = iw / items.length;
  let bars = '';
  items.forEach((d, i) => {
    const bh = (d.value / max) * ih;
    const bx = padL + i * bw + bw * 0.14;
    const by = padT + ih - bh;
    bars += `<rect x="${bx.toFixed(1)}" y="${by.toFixed(1)}" width="${(bw * 0.72).toFixed(1)}" height="${bh.toFixed(1)}" rx="3" class="bar"/>`
      + `<text x="${(bx + bw * 0.36).toFixed(1)}" y="${(by - 7).toFixed(1)}" class="barlabel" text-anchor="middle">${d.display ?? fmt(d.value)}</text>`
      + `<text x="${(bx + bw * 0.36).toFixed(1)}" y="${h - 8}" class="axis" text-anchor="middle">${esc(d.label)}</text>`;
  });
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="棒グラフ" class="chart-svg">${bars}</svg>`;
}

// ドーナツチャート。items: [{label, share, color}]。
export function donutChart(items, opts = {}) {
  const size = opts.size || 240;
  const r = size / 2 - 14, cx = size / 2, cy = size / 2;
  const total = items.reduce((a, d) => a + d.share, 0);
  let offset = 0;
  let arcs = '';
  items.forEach((d) => {
    const frac = d.share / total;
    const a0 = offset * Math.PI * 2 - Math.PI / 2;
    const a1 = (offset + frac) * Math.PI * 2 - Math.PI / 2;
    const large = frac > 0.5 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    const ir = r * 0.62;
    const ix0 = cx + ir * Math.cos(a1), iy0 = cy + ir * Math.sin(a1);
    const ix1 = cx + ir * Math.cos(a0), iy1 = cy + ir * Math.sin(a0);
    arcs += `<path d="M${x0.toFixed(1)},${y0.toFixed(1)} A${r},${r} 0 ${large} 1 ${x1.toFixed(1)},${y1.toFixed(1)} L${ix0.toFixed(1)},${iy0.toFixed(1)} A${ir},${ir} 0 ${large} 0 ${ix1.toFixed(1)},${iy1.toFixed(1)} Z" fill="${d.color}"/>`;
    offset += frac;
  });
  return `<svg viewBox="0 0 ${size} ${size}" role="img" aria-label="年齢構成の円グラフ" class="donut">${arcs}`
    + `<text x="${cx}" y="${cy - 2}" class="donut-big" text-anchor="middle">65歳以上</text>`
    + `<text x="${cx}" y="${cy + 20}" class="donut-big" text-anchor="middle">29.3%</text></svg>`;
}

// 横棒チャート（比較用）。items: [{label, value, max, display, color}]。
export function hbarChart(items) {
  let rows = '';
  items.forEach((d) => {
    const pct = Math.max(2, (d.value / d.max) * 100);
    rows += `<div class="hbar-row"><span class="hbar-label">${esc(d.label)}</span>`
      + `<div class="hbar-track"><div class="hbar-fill" style="width:${pct.toFixed(1)}%;background:${d.color || '#274b73'}"></div></div>`
      + `<span class="hbar-value">${esc(d.display)}</span></div>`;
  });
  return `<div class="hbar-chart">${rows}</div>`;
}
