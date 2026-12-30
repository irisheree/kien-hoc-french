/* Soát dữ liệu sau khi sửa bài, ngày hay video. Cần Node.js, không cần cài thêm gì.
   Chạy từ thư mục của website: node cong-cu/kiem-tra.js */
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(root, f), 'utf8');
const files = [...read('index.html').matchAll(/<script src="(data-(?!edito)[^"]+|ipa\.js)"/g)].map(m => m[1]);
const D = new Function(
  files.map(read).join('\n') +
    '\nreturn { STAGES, WEEKS, PD, DAYS_AM, DAYS_BAI, EXTRA, SOUNDS, ABC, FRAMES, KIND, LESSONS, READINGS, IPA };',
)();

const errors = [];
const fail = (where, what) => errors.push(`${where}: ${what}`);
const sounds = D.SOUNDS.flatMap(g => g.l);
const hasSound = k => sounds.some(s => s.i === k || s.s === k);

/* 1. Kế hoạch từng ngày: đủ 30 phút, có phần nói, 100% tự học trên trang */
const plan = D.DAYS_AM.map((d, i) => [`Phát âm ngày ${i + 1}`, d]);
D.LESSONS.forEach((l, i) => {
  if (l.id !== 'b' + (i + 1)) fail(l.id, `bài thứ ${i + 1} phải có id là b${i + 1}`);
  const week = D.WEEKS.find(w => (w.les || []).includes(i + 1));
  if (!week) return fail(l.id, 'chưa nằm trong mục les nào của WEEKS');
  if (!D.READINGS[l.id]) fail(l.id, 'thiếu bài đọc hiểu trong READINGS');
  else {
    for (const q of D.READINGS[l.id].q) {
      if (!(q[2] >= 0 && q[2] < q[1].length)) fail(l.id, `câu đọc hiểu sai số đáp án: ${q[0]}`);
    }
  }
  const days = D.DAYS_BAI(l.id, l.dl.length, l.qz.length, week);
  days.forEach((d, j) => plan.push([`Bài ${i + 1} ngày ${j + 1}`, d]));
});
let outside = 0;
for (const [name, day] of plan) {
  const sum = day.i.reduce((a, x) => a + x.m, 0);
  if (sum !== 30) fail(name, `cộng lại ${sum} phút, cần đúng 30`);
  if (!day.i.some(x => x.g === 'Nói')) fail(name, 'chưa có phần nói');
  for (const x of day.i) {
    if (!(x.m >= 4)) fail(name, `việc “${x.t}” chỉ còn ${x.m} phút`);
    if (x.u && !/^https:\/\//.test(x.u)) fail(name, `link lạ: ${x.u}`);
  }
  if (day.i.some(x => x.u)) outside++;
}
const last = D.STAGES[D.STAGES.length - 1].w[1];
if (last !== D.WEEKS.length) fail('STAGES', `chặng cuối dừng ở mục ${last}, WEEKS có ${D.WEEKS.length} mục`);

/* 2. Bài học */
const perms = a => (a.length ? a.flatMap((x, i) => perms([...a.slice(0, i), ...a.slice(i + 1)]).map(r => [x, ...r])) : [[]]);
for (const l of D.LESSONS) {
  if (l.dl.length < 5) fail(l.id, 'hội thoại cần ít nhất 5 câu');
  if (l.pr.length !== 2) fail(l.id, 'cần đúng hai đề nói');
  l.snd.filter(k => !hasSound(k)).forEach(k => fail(l.id, `âm “${k}” chưa có trong SOUNDS`));
  l.v.filter(v => v.length !== 4).forEach(v => fail(l.id, `thẻ từ “${v[0]}” cần 4 ô`));
  for (const q of l.qz) {
    if (q.k === 'xep') {
      if (!perms(q.o).some(p => p.join(' ') === q.s)) fail(l.id, `các mảnh không ráp được thành: ${q.s}`);
    } else if (!(q.a >= 0 && q.a < q.o.length)) fail(l.id, `câu đố sai số đáp án: ${q.q}`);
  }
  for (const p of l.pr) {
    if (!D.KIND[p.ty]) fail(l.id, `kiểu đề lạ: ${p.ty}`);
    p.f.filter(f => !D.FRAMES[f[0]]).forEach(f => fail(l.id, `khung “${f[0]}” chưa có trong FRAMES`));
    if (!p.f.some(f => f[0] === p.use)) fail(l.id, `khung use “${p.use}” không nằm trong f`);
    p.p.filter(x => x.length !== 5).forEach(x => fail(l.id, `dòng ráp ý “${x[0]}” cần 5 ô`));
  }
}
D.PD.forEach((d, i) => [...d.am, ...(d.p || [])].filter(k => !hasSound(k)).forEach(k => fail(`Phát âm ngày ${i + 1}`, `âm “${k}” chưa có trong SOUNDS`)));

/* 3. Câu tiếng Pháp chưa có phiên âm. Trang vẫn chạy, chỉ thiếu dòng phiên âm của câu đó */
const say = new Set();
for (const l of D.LESSONS) {
  l.dl.forEach(x => say.add(x[1]));
  l.v.forEach(x => (say.add(x[0]), say.add(x[2])));
  l.gr.forEach(g => ((g.ex || []).forEach(x => say.add(x[0])), (g.nums || []).forEach(x => say.add(x[1]))));
  l.qz.forEach(q => q.s && say.add(q.s));
  l.pr.forEach(p => (say.add(p.fr), p.p.forEach(x => say.add(x[3]))));
}
D.WEEKS.forEach(w => (w.say || []).forEach(x => say.add(x[0])));
D.PD.forEach(d => d.w.forEach(x => say.add(x[0])));
sounds.forEach(s => [...s.ex, ...(s.p || []).flat()].forEach(x => say.add(x)));
Object.values(D.FRAMES).forEach(f => f[3].forEach(x => say.add(x[0])));
const missing = [...say].filter(s => !D.IPA[s] && !D.ABC.includes(s));

/* 4. Bài ÉDITO bản gọn (data-edito-u*.js & a2/b1/b2): đáp án, mảnh xếp câu, bảng và file nghe */
const box = { EDITO_UNITS: [] };
[...read('index.html').matchAll(/<script src="(data-edito-(?:u\d+|(?:a2|b1|b2)-\d+)\.js)/g)].forEach(m => new Function('window', 'EDITO_UNITS', read(m[1]))(box, box.EDITO_UNITS));
const chuan = s => s.toLowerCase().replace(/’/g, "'").replace(/' /g, "'");
for (const [n, b] of Object.entries(box.EDITO_BAI || {})) {
  const o = `ÉDITO tuần ${n}`;
  const nghe = f => fs.existsSync(path.join(root, 'audio/edito', f)) || fail(o, `thiếu file nghe audio/edito/${f}`);
  const cd = k => nghe(`cd${String(k).padStart(3, '0')}.mp3`);
  /* mỗi từ, bài, điểm ngữ pháp phải nằm trong đúng một chặng */
  const dem = (ds, dung, ten) => {
    ds.forEach(x => dung.filter(y => y === x).length === 1 || fail(o, `${ten} “${x}” phải nằm trong đúng một chặng`));
    dung.filter(x => !ds.includes(x)).forEach(x => fail(o, `chặng nhắc ${ten} “${x}” không có`));
  };
  dem(b.vocab.flatMap(g => g.l.map(v => v[0])), b.chang.flatMap(c => c.tu || []), 'từ');
  dem(b.docs.map(d => d.id), b.chang.flatMap(c => c.doc || []), 'bài');
  dem(b.gram.map((_, i) => i), b.chang.flatMap(c => c.gram || []), 'ngữ pháp');
  if (new Set(b.qz.map(q => q.id)).size !== b.qz.length || b.qz.some(q => !q.id)) fail(o, 'mã id của bài tập bị trùng hoặc thiếu');
  b.chang.forEach((_, i) => new Set(b.qz.filter(q => q.c === i + 1 && !q.sach && !q.ktra).map(q => q.k)).size < 5 && fail(o, `chặng ${i + 1} cần ít nhất 5 dạng bài`));
  b.qz.filter(q => !b.chang[q.c - 1]).forEach(q => fail(o, `câu thiếu số chặng: ${q.q}`));
  b.vocab.forEach(g => g.l.filter(v => v.length < 5 || v.some(x => !x)).forEach(v => fail(o, `từ “${v[0]}” thiếu ô`)));
  (b.nuoc || []).filter(v => v.length !== 5).forEach(v => fail(o, `nước “${v[0]}” cần 5 ô`));
  b.gram.forEach(g => g.tb.some(h => h.length !== g.tb[0].length) && fail(o, `bảng “${g.n}” lệch cột`));
  const anh = f => fs.existsSync(path.join(root, 'anh/edito', `${b.ma}-${f}.jpg`)) || fail(o, `thiếu ảnh anh/edito/${b.ma}-${f}.jpg`);
  if (b.bia) anh(b.bia[0]);
  b.docs.forEach(d => {
    if (d.anh) anh(d.anh);
    d.l.forEach(x => x[3] && anh(x[3]));
    d.l.filter(x => x.length !== 3 && x.length !== 4).forEach(x => fail(o, `bài ${d.id}, câu “${x[1]}” cần 3 ô`));
    if (d.cd || d.ca) d.l.forEach((_, i) => nghe(`${b.ma}-${d.id}-${String(i + 1).padStart(2, '0')}.mp3`));
  });
  [...b.docs, ...b.gram, ...b.qz, ...(b.so || [])].forEach(x => x.cd && cd(x.cd));
  b.phon.forEach(p => p.l.forEach(x => x[2] && cd(x[2])));
  [...b.docs, ...b.qz].forEach(q => q.ca && nghe(`ca${String(q.ca).padStart(2, '0')}.mp3`));
  for (const q of [...b.docs.flatMap(d => d.q.map(x => ({ k: 'chon', ...x }))), ...b.qz]) {
    const ten = q.q || q.sua;
    if (!q.w && q.k !== 'noi' && q.k !== 'viet') fail(o, `thiếu giải thích: ${ten}`);
    if (!['chon', 'dien', 'xep', 'ghep', 'nhom', 'loi', 'noi', 'bo', 'viet', 'tim', 'ochu'].includes(q.k)) fail(o, `dạng câu lạ: ${ten}`);
    if (q.k === 'loi' && (!(q.a >= 0 && q.a < q.o.length) || !q.sua || q.sua === q.o.join(' '))) fail(o, `câu tìm lỗi chưa đúng: ${ten}`);
    if (q.k === 'ghep' && (q.cap.some(x => x.length !== 2) || new Set(q.cap.map(x => x[1])).size !== q.cap.length)) fail(o, `cặp nối bị trùng hoặc thiếu: ${ten}`);
    if (q.k === 'nhom' && (q.o.some(x => !q.nhom[x[1]]) || q.nhom.some((_, i) => !q.o.some(x => x[1] === i)))) fail(o, `nhóm chưa khớp: ${ten}`);
    if (q.anh) anh(q.anh);
    if ((q.sach || q.ktra) && !q.src) fail(o, `bài tập sách thiếu nguồn: ${ten}`);
    if (q.k === 'bo') q.d.forEach(x => (!x[0] || !x[1] ? fail(o, `ô điền thiếu dữ liệu: ${ten}`) : x[3] && anh(x[3])));
    if (q.k === 'tim' && q.luoi.some(x => x.length !== q.luoi[0].length)) fail(o, `lưới chữ lệch: ${ten}`);
    if ((q.k === 'noi' || q.k === 'viet') && (!q.mau || !q.vi)) fail(o, `thiếu câu mẫu: ${ten}`);
    if (q.nghe) {
      const [bd, so] = q.nghe.split('-');
      if (!b.docs.find(d => d.id === bd)?.l[so - 1]) fail(o, `không có câu nghe ${q.nghe}`);
      nghe(`${b.ma}-${q.nghe}.mp3`);
    }
    if (q.k === 'chon' && !(q.a >= 0 && q.a < q.o.length)) fail(o, `sai số đáp án: ${q.q}`);
    if (q.k === 'dien' && !q.a) fail(o, `thiếu đáp án: ${q.q}`);
    if (q.k === 'xep' && !perms(q.o).some(p => chuan(p.join(' ')) === chuan(q.s))) fail(o, `các mảnh không ráp được: ${q.s}`);
  }
  /* trò chơi: ô chữ cắt nhau đúng chữ, từ tìm được trong lưới, câu đố đủ ảnh */
  const ba = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase();
  for (const d of [b.tro?.ochu, ...b.qz.filter(q => q.k === 'ochu')].filter(Boolean)) {
    const oo = {};
    d.t.forEach(([w, x, y, h]) => [...ba(w)].forEach((c, i) => {
      const k = h === 'n' ? `${x + i},${y}` : `${x},${y + i}`;
      if (oo[k] && oo[k] !== c) fail(o, `ô chữ: “${w}” cắt sai ở ô ${k}`);
      oo[k] = c;
    }));
    Object.entries(d.cho || {}).forEach(([k, c]) => oo[k] !== c && fail(o, `ô chữ: chữ cho sẵn ${c} sai ở ô ${k}`));
  }
  const L = b.tro?.tim;
  L?.tu.forEach(w => {
    const c = [...ba(w)];
    L.luoi.some((r, y) => [...r].some((_, x) => [[0, 1], [1, 0], [1, 1], [-1, 1]].some(([a, e]) => c.every((k, i) => L.luoi[y + a * i]?.[x + e * i] === k)))) || fail(o, `lưới chữ không có “${w}”`);
  });
  b.tro?.do?.l.forEach(x => (x[0] && x[1] && x[2] ? x[3] && anh(x[3]) : fail(o, 'câu đố thiếu ô')));
  if (b.tro?.ai && !b.docs.find(d => d.id === b.tro.ai)?.l.every(x => x[3])) fail(o, 'trò đoán người cần ảnh từng người');
  console.log(`${o}: ${b.chang.length} chặng, ${b.vocab.reduce((s, g) => s + g.l.length, 0)} từ, ${(b.nuoc || []).length} nước, ${b.docs.length} bài nghe đọc, ${b.gram.length} ngữ pháp, ${b.qz.length} câu bài tập.`);
}
/* file tiếng của các câu lẻ */
const M2 = read('audio-map-2.js');
Object.values(JSON.parse(M2.slice(M2.indexOf('{'), M2.lastIndexOf('}') + 1))).forEach(f => fs.existsSync(path.join(root, f)) || fail('Tiếng', 'thiếu ' + f));
const thieu = +(require('child_process').execFileSync('node', [path.join(__dirname, 'tao-tieng.js'), '--dem'], { encoding: 'utf8' }).match(/thiếu (\d+)/) || [])[1];
if (thieu !== 0) fail('Tiếng', `còn ${thieu} câu chưa có file, chạy node cong-cu/tao-tieng.js`);
console.log(`${D.LESSONS.length} bài, ${plan.length} ngày, ${plan.length / 6} tuần, ${plan.length / 2} giờ. ${outside} ngày có phần mở trang ngoài.`);
if (missing.length) console.log(`\nChưa có phiên âm trong ipa.js (${missing.length}):\n- ${missing.join('\n- ')}`);
if (errors.length) {
  console.log(`\nCần sửa (${errors.length}):\n- ${errors.join('\n- ')}`);
  process.exitCode = 1;
} else console.log('\nDữ liệu ổn.');
