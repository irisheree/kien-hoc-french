/* Xếp ô chữ hoặc lưới tìm từ cho mục `tro` của data-edito-u*.js. In ra để dán vào bài.
   node cong-cu/tao-luoi.js ochu "train,taxi,café" [rộng tối đa 13]
   node cong-cu/tao-luoi.js tim  "train,taxi,café" [cạnh 11] */
const [, , kieu, ds, so] = process.argv;
if (!['ochu', 'tim'].includes(kieu) || !ds) throw new Error('Xem cách dùng ở đầu file.');
const tron = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase();
const tu = ds.split(',').map((s) => s.trim());
if (tu.some((t) => !/^[A-Z]+$/.test(tron(t)))) throw new Error('Mỗi từ chỉ gồm chữ cái: ' + tu.filter((t) => !/^[A-Z]+$/.test(tron(t))));
const ng = (n) => Math.floor(Math.random() * n);
const xao = (a) => a.map((x) => [Math.random(), x]).sort((x, y) => x[0] - y[0]).map((x) => x[1]);

if (kieu === 'tim') {
  const n = +so || 11;
  for (let lan = 0; lan < 3000; lan++) {
    const g = Array.from({ length: n }, () => Array(n).fill(''));
    const ok = [...tu].sort((a, b) => b.length - a.length).every((t) => {
      const c = [...tron(t)];
      for (let i = 0; i < 300; i++) {
        const [dy, dx] = [[0, 1], [0, 1], [1, 0], [1, 0], [1, 1], [-1, 1]][ng(6)], y = ng(n), x = ng(n);
        const o = c.map((_, k) => [y + dy * k, x + dx * k]);
        if (o.every(([a, b], k) => g[a]?.[b] === '' || g[a]?.[b] === c[k])) return o.forEach(([a, b], k) => (g[a][b] = c[k])), true;
      }
      return false;
    });
    if (!ok) continue;
    const L = g.map((r) => r.map((x) => x || 'ZVGLSTORPNMB'[ng(12)]).join(''));
    console.log(`tim: { luoi: ${JSON.stringify(L).replace(/"/g, "'").replace(/,/g, ', ')}, tu: ${JSON.stringify(tu).replace(/","/g, '", "')} },`);
    process.exit();
  }
  throw new Error('Không xếp được, tăng cạnh lưới.');
}
const W = +so || 13;
let tot = null;
const het = Date.now() + 4000;
while (Date.now() < het) {
  const o = {}, dat = [];
  const vua = (c, x, y, h) => {
    const [dx, dy] = h === 'n' ? [1, 0] : [0, 1];
    if (o[`${x - dx},${y - dy}`] || o[`${x + dx * c.length},${y + dy * c.length}`]) return 0;
    let cat = 0;
    for (let i = 0; i < c.length; i++) {
      const a = x + dx * i, b = y + dy * i, v = o[`${a},${b}`];
      if (v) { if (v !== c[i]) return 0; cat++; } else if (o[`${a + dy},${b + dx}`] || o[`${a - dy},${b - dx}`]) return 0;
    }
    return cat < c.length ? cat : 0;
  };
  const ghi = (t, x, y, h) => { [...tron(t)].forEach((c, i) => (o[h === 'n' ? `${x + i},${y}` : `${x},${y + i}`] = c)); dat.push([t, x, y, h]); };
  const khung = () => { const k = Object.keys(o).map((s) => s.split(',').map(Number)), X = k.map((a) => a[0]), Y = k.map((a) => a[1]); return [Math.min(...X), Math.max(...X), Math.min(...Y), Math.max(...Y)]; };
  let con = xao(tu);
  ghi(con.shift(), 0, 0, ng(2) ? 'n' : 'd');
  for (let v = 0; v < 3 && con.length; v++)
    con = con.filter((t) => {
      const c = [...tron(t)], cho = [];
      for (const k in o) c.forEach((ch, i) => { if (ch === o[k]) { const [a, b] = k.split(',').map(Number); for (const h of ['n', 'd']) { const x = h === 'n' ? a - i : a, y = h === 'n' ? b : b - i, s = vua(c, x, y, h); if (s) cho.push([s, x, y, h]); } } });
      for (const [, x, y, h] of xao(cho).sort((p, q) => q[0] - p[0])) {
        const [a, b, d, e] = khung(), xx = h === 'n' ? x + c.length - 1 : x, yy = h === 'd' ? y + c.length - 1 : y;
        if (Math.max(b, xx) - Math.min(a, x) < W && Math.max(e, yy) - Math.min(d, y) < W + 1) return ghi(t, x, y, h), false;
      }
      return true;
    });
  const [a, b, d, e] = khung(), diem = dat.length * 1000 - (b - a + 1) * (e - d + 1);
  if (!tot || diem > tot.diem) tot = { diem, sot: con, t: dat.map(([t, x, y, h]) => [t, x - a, y - d, h]), co: `${b - a + 1}x${e - d + 1}` };
}
console.log(`// ${tot.co}${tot.sot.length ? ', KHÔNG xếp được: ' + tot.sot : ''}`);
console.log(tot.t.map(([t, x, y, h]) => `['${t}', ${x}, ${y}, '${h}'],`).join(' '));
