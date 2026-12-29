/* Soát dữ liệu sau khi sửa bài, ngày hay video. Cần Node.js, không cần cài thêm gì.
   Chạy từ thư mục của website: node cong-cu/kiem-tra.js */
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(root, f), 'utf8');
const files = [...read('index.html').matchAll(/<script src="(data-[^"]+|ipa\.js)"/g)].map(m => m[1]);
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

console.log(`${D.LESSONS.length} bài, ${plan.length} ngày, ${plan.length / 6} tuần, ${plan.length / 2} giờ. ${outside} ngày có phần mở trang ngoài.`);
if (missing.length) console.log(`\nChưa có phiên âm trong ipa.js (${missing.length}):\n- ${missing.join('\n- ')}`);
if (errors.length) {
  console.log(`\nCần sửa (${errors.length}):\n- ${errors.join('\n- ')}`);
  process.exitCode = 1;
} else console.log('\nDữ liệu ổn.');
