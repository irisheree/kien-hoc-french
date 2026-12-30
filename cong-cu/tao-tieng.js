/* Làm file tiếng cho mọi từ và câu có nút loa mà chưa có file riêng, bằng giọng Pháp có sẵn trong Windows (Julie, Paul).
   Chạy sau khi soạn thêm bài, từ thư mục của website: node cong-cu/tao-tieng.js
   Cần ffmpeg. Chỉ làm câu còn thiếu. Ghi audio/doc/*.mp3 và audio-map-2.js. Thêm --dem để chỉ đếm. */
const fs = require('fs'), path = require('path'), os = require('os'), crypto = require('crypto');
const { spawn } = require('child_process');
const root = path.join(__dirname, '..'), read = (f) => fs.readFileSync(path.join(root, f), 'utf8');
const html = read('index.html');
const data = [...html.matchAll(/<script src="(data-(?!edito-(?:u\d+|(?:a2|b1|b2)-))[^"?]+)/g)].map((m) => m[1]);
const D = new Function(data.map(read).join('\n') + '\n' + read('audio-map.js') + '\nreturn { WEEKS: typeof WEEKS !== "undefined" ? WEEKS : [], PD, SOUNDS, ABC, FRAMES, LESSONS: typeof LESSONS !== "undefined" ? LESSONS : [], EDITO_UNITS, AUDIO_MAP };')();
const box = { EDITO_UNITS: D.EDITO_UNITS };
[...html.matchAll(/<script src="(data-edito-(?:u\d+|(?:a2|b1|b2)-\d+)\.js)/g)].forEach((m) => new Function('window', 'EDITO_UNITS', read(m[1]))(box, D.EDITO_UNITS));

/* 1. Gom mọi câu, kèm người nói để chọn giọng nam hay nữ */
const NAM = /^(Hugo|Un visiteur|Homme|L'homme|Fabien|Luc|Christophe|Jean|Paulo|Robert|Noé|Francesco|Paul|Marc|Thomas|Nicolas|Pierre|Julien|Lucas|Antoine|Karim|Le |Monsieur|M\. )/;
const cau = new Map();
const them = (s, who) => s && !cau.has(s) && !D.ABC.includes(s) && !D.AUDIO_MAP[s] && cau.set(s, NAM.test(who || '') ? 'Paul' : 'Julie');
for (const b of Object.values(box.EDITO_BAI)) {
  const sach = (w) => w.replace(/\s*\([mf, ]+\)/g, '');
  b.vocab.forEach((g) => g.l.forEach((x) => (them(sach(x[0])), them(x[3]))));
  (b.nuoc || []).forEach((x) => (them(x[3]), them(x[4])));
  (b.so || []).forEach((s) => s.l.forEach((x) => them(x[1])));
  b.gt.forEach((g) => g.l.forEach((x) => them(x[0].replace(/…/g, ''))));
  b.docs.forEach((d) => d.cd || d.ca || d.l.forEach((x) => them(x[1], x[0])));
  b.gram.forEach((g) => g.ex.forEach((x) => them(x[0])));
  b.qz.forEach((q) => (them(q.mau), q.k === 'ochu' && q.t.forEach((x) => them(x[0]))));
  const t = b.tro || {};
  t.ochu?.t.forEach((x) => them(x[0]));
  t.tim?.tu.forEach((x) => them(x));
  t.do?.l.forEach((x) => them(x[2]));
  if (t.ai) b.docs.find((d) => d.id === t.ai).l.forEach((x) => them(x[0]));
}
for (const u of D.EDITO_UNITS) {
  if (box.EDITO_BAI[u.n]) continue;
  u.v.forEach((v) => (them(v.w.split('/')[0].replace(/\s*\([mf]\)/g, '').trim()), them(v.ex[0])));
  u.dl.forEach((x) => them(x[1], x[0]));
  u.s.forEach((x) => them(x[0]));
  u.gr.forEach((g) => (g.ex || []).forEach((x) => them(x[0])));
}
for (const l of D.LESSONS) {
  l.dl.forEach((x) => them(x[1], x[0]));
  l.v.forEach((x) => (them(x[0]), them(x[2])));
  l.gr.forEach((g) => ((g.ex || []).forEach((x) => them(x[0])), (g.nums || []).forEach((x) => them(x[1]))));
  l.qz.forEach((q) => them(q.s));
  l.pr.forEach((p) => (them(p.fr), p.p.forEach((x) => them(x[3]))));
}
D.WEEKS.forEach((w) => (w.say || []).forEach((x) => them(x[0])));
D.PD.forEach((d) => d.w.forEach((x) => them(x[0])));
D.SOUNDS.flatMap((g) => g.l).forEach((s) => [...s.ex, ...(s.p || []).flat()].forEach((x) => them(x)));
Object.values(D.FRAMES).forEach((f) => f[3].forEach((x) => them(x[0])));
/* câu do trang tự ghép (bảng ngữ pháp chung), không nằm sẵn trong dữ liệu */
JSON.parse(read('cong-cu/cau-them.json')).forEach((x) => them(x));

/* 2. Chữ viết trên trang → chữ để đọc */
const docLa = (s) =>
  s.replace(/^(đực|cái|nhiều)(, trước nguyên âm)?, /, '').replace(/([.?!,])\s*[.,]/g, '$1').replace(/\(\d+\s?\w*\)/g, '').replace(/[()«»]/g, '').replace(/…/g, ', ').replace(/\s*\/\s*/g, ', ')
    .replace(/km²/g, 'kilomètres carrés').replace(/%/g, 'pour cent').replace(/(\d) (?=\d{3})/g, '$1')
    .replace(/\bh\b(?= ?[.?!,]|$)/g, 'heures').replace(/\s+([,.])/g, '$1').replace(/(, ?)+,/g, ',').replace(/\s+/g, ' ').trim();
const ra = path.join(root, 'audio/doc');
fs.mkdirSync(ra, { recursive: true });
const viec = [], map = {};
for (const [s, giong] of cau) {
  const f = crypto.createHash('sha1').update(giong + '|' + docLa(s)).digest('hex').slice(0, 10) + '.mp3';
  map[s] = 'audio/doc/' + f;
  if (!fs.existsSync(path.join(ra, f)) && !viec.some((v) => v.f === f)) viec.push({ f, giong, t: docLa(s) });
}
console.log(`${cau.size} câu có nút loa, còn thiếu ${viec.length} file.`);
if (process.argv.includes('--dem')) process.exit();

/* 3. Đọc bằng 4 tiến trình, mỗi tiến trình một phần */
const tam = fs.mkdtempSync(path.join(os.tmpdir(), 'tieng-'));
const chay = (c, a) => new Promise((ok, no) => spawn(c, a, { stdio: ['ignore', 'ignore', 'inherit'] }).on('close', (x) => (x ? no(new Error(`${c} thoát mã ${x}`)) : ok())));
const PS = `param($ds, $tam)
$ErrorActionPreference = 'Stop'
$c = New-Object -ComObject SAPI.SpObjectTokenCategory
$c.SetId('HKEY_LOCAL_MACHINE\\SOFTWARE\\Microsoft\\Speech_OneCore\\Voices', $false)
$giong = @{}
foreach ($t in $c.EnumerateTokens()) { foreach ($n in 'Julie', 'Paul') { if ($t.GetDescription() -like "*$n*") { $giong[$n] = $t } } }
if ($giong.Count -lt 2) { throw 'Thieu giong Phap Julie hoac Paul trong Windows (Settings > Time & language > Speech).' }
$v = New-Object -ComObject SAPI.SpVoice
$v.Rate = -1
foreach ($x in (Get-Content -Raw -Encoding UTF8 $ds | ConvertFrom-Json)) {
  $s = New-Object -ComObject SAPI.SpFileStream
  $s.Format.Type = 22
  $s.Open((Join-Path $tam ($x.f + '.wav')), 3, $false)
  $v.Voice = $giong[$x.giong]
  $v.AllowAudioOutputFormatChangesOnNextSet = $false
  $v.AudioOutputStream = $s
  [void]$v.Speak($x.t, 16)
  $s.Close()
}
`;
(async () => {
  const ps = path.join(tam, 'doc.ps1');
  fs.writeFileSync(ps, '\ufeff' + PS);
  await Promise.all([0, 1, 2, 3].map(async (k) => {
    const l = viec.filter((_, i) => i % 4 === k);
    if (!l.length) return;
    const ds = path.join(tam, k + '.json');
    fs.writeFileSync(ds, JSON.stringify(l));
    await chay('powershell', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', ps, ds, tam]);
    /* bỏ khoảng lặng đầu cuối, chỉnh độ to đều nhau; gom 40 file một lần chạy ffmpeg */
    for (let i = 0; i < l.length; i += 40) {
      const lo = l.slice(i, i + 40), a = ['-y', '-v', 'error'];
      lo.forEach((x) => a.push('-i', path.join(tam, x.f + '.wav')));
      lo.forEach((x, j) => a.push('-map', `${j}:a`, '-af', 'silenceremove=start_periods=1:start_threshold=-50dB:start_silence=0.05,volume=1.4,alimiter=limit=0.95', '-ac', '1', '-b:a', '48k', path.join(ra, x.f)));
      await chay('ffmpeg', a);
    }
  }));
  fs.rmSync(tam, { recursive: true, force: true });
  const hong = Object.entries(map).filter(([, f]) => !fs.existsSync(path.join(root, f)) || fs.statSync(path.join(root, f)).size < 900);
  fs.writeFileSync(path.join(root, 'audio-map-2.js'), `/* Tự sinh bằng cong-cu/tao-tieng.js, đừng sửa tay. Giọng Julie và Paul của Windows. */\nObject.assign(AUDIO_MAP, ${JSON.stringify(map, null, 1)});\n`);
  console.log(`Đã làm ${viec.length} file.` + (hong.length ? ` Hỏng ${hong.length}: ${hong.slice(0, 5).map((x) => x[0]).join(' | ')}` : ''));
  if (hong.length) process.exitCode = 1;
})();
