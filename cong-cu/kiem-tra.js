/* Kiểm tra tính toàn vẹn dữ liệu Kiến Học French (trục chính ÉDITO A1) */
const fs = require('fs');
const vm = require('vm');
const path = require('path');

const root = path.join(__dirname, '..');
const files = [
  'data-lo-trinh.js',
  'data-doc-hieu.js',
  'data-luyen-tap.js',
  'data-edito-a1.js',
  'data-tu-vung-a1.js',
  'data-nghe-a1.js',
  'data-chia-a1.js',
  'ipa.js',
  'audio-map.js',
];
const code =
  files.map((f) => fs.readFileSync(path.join(root, f), 'utf8')).join('\n') +
  '\n;globalThis.__D = { PD, SOUNDS, ABC, FRAMES, READINGS, VERBS_A1, WRITE_A1, ASK_CARDS, SPEAK_A1, EDITO_UNITS, VOCAB_A1, NGHE_CO_A1, CHIA_GROUPS, CHIA_ITEMS, AUDIO_MAP };';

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

chk(d.EDITO_UNITS.length === 14, 'Cần đủ 14 tuần ÉDITO A1');
chk(d.VOCAB_A1.length >= 500, `Cần ≥ 500 từ vựng A1 (hiện có ${d.VOCAB_A1.length})`);
chk(d.NGHE_CO_A1.length === 8, 'Cần đủ 8 bài Nghe hiểu DELF A1');
for (const x of d.NGHE_CO_A1) {
  chk(fs.existsSync(path.join(root, x.audio)), `Thiếu file MP3: ${x.audio}`);
  chk(x.qs.length === 4, `${x.id} cần 4 câu QCM`);
}
chk(d.CHIA_ITEMS.length >= 70, `Cần ≥ 70 câu chia động từ (hiện có ${d.CHIA_ITEMS.length})`);
chk(Object.keys(d.READINGS).length === 20, 'Cần đủ 20 bài đọc hiểu');
chk(d.SPEAK_A1.length === 40, 'Cần đủ 40 đề nói');
chk(d.ASK_CARDS.length === 24, 'Cần đủ 24 thẻ đặt câu hỏi');
chk(d.PD.length === 12, 'Cần đủ 12 ngày phát âm');

const nounsMF = d.VOCAB_A1.filter((x) => x.g === 'm' || x.g === 'f').length;
const totalDays = d.EDITO_UNITS.reduce((a, u) => a + (u.days || []).length, 0);
const totalQ = d.NGHE_CO_A1.reduce((a, x) => a + x.qs.length, 0);

console.log(
  `ÉDITO A1: ${d.EDITO_UNITS.length} tuần (${totalDays} ngày) · ${d.VOCAB_A1.length} từ (${nounsMF} danh từ m/f) · ${d.NGHE_CO_A1.length} bài Nghe CO (${totalQ} QCM, đủ MP3) · ${d.CHIA_ITEMS.length} câu Chia động từ · ${Object.keys(d.READINGS).length} bài Đọc hiểu · ${d.SPEAK_A1.length} đề Nói + ${d.ASK_CARDS.length} thẻ P2.`,
);
if (err) process.exit(1);
console.log('Dữ liệu ổn.');
