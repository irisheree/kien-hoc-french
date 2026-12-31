/* Kiểm tra tính toàn vẹn dữ liệu Kiến Học French (ÉDITO A1–B2 + SRS/CO/Chia động từ) */
const fs = require('fs');
const vm = require('vm');
const path = require('path');

const root = path.join(__dirname, '..');
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8');
const html = read('index.html');

const files = [
  'data-lo-trinh.js',
  'data-doc-hieu.js',
  'data-luyen-tap.js',
  'data-edito-a1.js',
  'data-tu-vung-a1.js',
  'data-nghe-a1.js',
  'data-nghe-mo-rong.js',
  'data-chia-a1.js',
  'ipa.js',
  'audio-map.js',
];
const code =
  files.map(read).join('\n') +
  '\n;globalThis.__D = { PD, SOUNDS, ABC, FRAMES, READINGS, VERBS_A1, WRITE_A1, ASK_CARDS, SPEAK_A1, EDITO_UNITS, VOCAB_A1, NGHE_CO_A1, NGHE_CO_MO_RONG, CHIA_GROUPS, CHIA_ITEMS, AUDIO_MAP };';

const ctx = { globalThis: {} };
vm.runInNewContext(code, ctx);
const d = ctx.globalThis.__D;

let err = 0;
const chk = (ok, msg) => {
  if (!ok) {
    console.error('LỖI:', msg);
    err++;
  }
};

chk(d.EDITO_UNITS.length === 14, 'Cần đủ 14 tuần ÉDITO A1 trong data-edito-a1.js');
chk(d.VOCAB_A1.length >= 500, `Cần ≥ 500 từ vựng A1 (hiện có ${d.VOCAB_A1.length})`);
chk(d.NGHE_CO_A1.length === 8, 'Cần đủ 8 bài Nghe hiểu DELF A1');
chk(d.NGHE_CO_MO_RONG.length === 12, 'Cần đủ 12 bài Nghe hiểu DELF A2–B2');
for (const x of [...d.NGHE_CO_A1, ...d.NGHE_CO_MO_RONG]) {
  chk(fs.existsSync(path.join(root, x.audio)), `Thiếu file MP3: ${x.audio}`);
  chk(x.qs.length === 4, `${x.id} cần 4 câu QCM`);
}
chk(d.CHIA_ITEMS.length >= 70, `Cần ≥ 70 câu chia động từ (hiện có ${d.CHIA_ITEMS.length})`);
chk(Object.keys(d.READINGS).length === 20, 'Cần đủ 20 bài đọc hiểu');
chk(d.SPEAK_A1.length === 40, 'Cần đủ 40 đề nói');
chk(d.ASK_CARDS.length === 24, 'Cần đủ 24 thẻ đặt câu hỏi');
chk(d.PD.length === 12, 'Cần đủ 12 ngày phát âm');

/* Kiểm tra toàn bộ bài ÉDITO chi tiết A1 (u0..u12) + A2/B1/B2 */
const box = { EDITO_UNITS: [...d.EDITO_UNITS] };
[...html.matchAll(/<script src="(data-edito-(?:u\d+|(?:a2|b1|b2)-(?:\d+|mo-rong(?:-2)?))\.js)/g)].forEach((m) =>
  new Function('window', 'EDITO_UNITS', read(m[1]))(box, box.EDITO_UNITS),
);
const perms = (a) => (a.length < 2 ? [a] : a.flatMap((x, i) => perms([...a.slice(0, i), ...a.slice(i + 1)]).map((p) => [x, ...p])));
const chuan = (s) => s.toLowerCase().replace(/’/g, "'").replace(/' /g, "'");

for (const [n, b] of Object.entries(box.EDITO_BAI || {})) {
  const o = `ÉDITO bài ${n}`;
  const dem = (ds, dung, ten) => {
    ds.forEach((x) => chk(dung.filter((y) => y === x).length === 1, `${o}: ${ten} "${x}" phải nằm trong đúng một chặng`));
    dung.filter((x) => !ds.includes(x)).forEach((x) => chk(false, `${o}: chặng nhắc ${ten} "${x}" không có`));
  };
  dem(b.vocab.flatMap((g) => g.l.map((v) => v[0])), b.chang.flatMap((c) => c.tu || []), 'từ');
  dem(b.docs.map((x) => x.id), b.chang.flatMap((c) => c.doc || []), 'bài');
  dem(b.gram.map((_, i) => i), b.chang.flatMap((c) => c.gram || []), 'ngữ pháp');
  chk(new Set(b.qz.map((q) => q.id)).size === b.qz.length && b.qz.every((q) => q.id), `${o}: mã id bài tập trùng/thiếu`);
  b.chang.forEach((_, i) => chk(new Set(b.qz.filter((q) => q.c === i + 1 && !q.sach && !q.ktra).map((q) => q.k)).size >= 5, `${o}: chặng ${i + 1} cần ≥ 5 dạng bài`));
  b.vocab.forEach((g) => g.l.forEach((v) => chk(v.length >= 5 && v.every(Boolean), `${o}: từ "${v[0]}" thiếu ô`)));
  b.gram.forEach((g) => chk(g.tb.every((h) => h.length === g.tb[0].length), `${o}: bảng "${g.n}" lệch cột`));
  for (const q of b.qz) {
    if (q.k === 'xep') chk(perms(q.o).some((p) => chuan(p.join(' ')) === chuan(q.s)), `${o}: xếp câu sai "${q.s}"`);
    if (q.k === 'noi' || q.k === 'viet') chk(q.mau && q.vi, `${o}: thiếu mẫu nói/viết`);
  }
}

/* Kiểm tra file tiếng trong audio-map-2.js */
const M2 = read('audio-map-2.js');
const map2 = JSON.parse(M2.slice(M2.indexOf('{'), M2.lastIndexOf('}') + 1));
Object.values(map2).forEach((f) => chk(fs.existsSync(path.join(root, f)), `Thiếu file TTS: ${f}`));

const nounsMF = d.VOCAB_A1.filter((x) => x.g === 'm' || x.g === 'f').length;
const totalDays = d.EDITO_UNITS.reduce((a, u) => a + (u.days || []).length, 0);
const totalQ = d.NGHE_CO_A1.reduce((a, x) => a + x.qs.length, 0);

console.log(
  `ÉDITO A1–B2: ${box.EDITO_UNITS.length} bài (${Object.keys(box.EDITO_BAI || {}).length} bài chi tiết A1–B2) · A1 ${totalDays} ngày · ${d.VOCAB_A1.length} từ SRS (${nounsMF} m/f) · ${d.NGHE_CO_A1.length} Nghe CO (${totalQ} QCM) · ${d.CHIA_ITEMS.length} Chia động từ · ${Object.keys(map2).length} file TTS.`,
);
if (err) process.exit(1);
console.log('Dữ liệu ổn.');
