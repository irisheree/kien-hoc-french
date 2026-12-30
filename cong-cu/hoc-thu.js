/* Học thử tự động một bài ÉDITO: mở từng bước, trả lời đúng mọi câu, báo câu bị chấm sai và chỗ tràn ngang.
   Chạy trong trang web (không nạp trong index.html):
     await import('/cong-cu/hoc-thu.js'); await hocThu(2)      2 = số tuần, Unité 1
   Tiến độ của người học được trả lại như cũ khi xong. */
window.hocThu = async (n) => {
  const KHOA = 'phap-edito-bt3',
    cu = localStorage.getItem(KHOA),
    b = window.EDITO_BAI[n],
    loi = [],
    bao = [];
  const $ = (s, e = document) => e.querySelector(s),
    $$ = (s, e = document) => [...e.querySelectorAll(s)],
    cho = (ms) => new Promise((r) => setTimeout(r, ms));
  const chuan = (s) => s.toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, ' ').trim();
  const phat = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = () => Promise.resolve();
  const nghe = (e) => loi.push('LỖI JS ' + e.message);
  addEventListener('error', nghe);
  const tran = (t) => {
    const w = document.documentElement;
    if (w.scrollWidth > w.clientWidth + 1) loi.push(`TRÀN NGANG ${t}: ${w.scrollWidth}px`);
  };
  /* câu ôn từ web tự tạo không có trong dữ liệu: g… là nối 5 cặp, còn lại đọc đáp án bằng cách thử từng ô */
  const tim = (id) => {
    const q = b.qz.find((x) => x.id === id);
    if (q) return q;
    const d = b.docs.find((x) => id.startsWith(x.id) && /^\d+$/.test(id.slice(x.id.length)));
    if (d) return { k: 'chon', ...d.q[+id.slice(d.id.length)] };
    return id[0] === 'g' ? { k: 'ghep', cap: [0, 1, 2, 3, 4] } : { k: 'chon', a: 2 };
  };
  const lam = (id) => {
    const el = () => $(`[data-q="${id}"]`),
      q = tim(id),
      c = (s) => $(s, el())?.click();
    if (q.k === 'chon' || q.k === 'loi') c(`[data-ch="${q.a}"]`);
    else if (q.k === 'dien') ($('input', el()).value = q.a), c('[data-cham]');
    else if (q.k === 'noi') c('[data-noi]');
    else if (q.k === 'viet') ($('textarea', el()).value = 'Salut'), c('[data-viet]');
    else if (q.k === 'ghep') q.cap.forEach((_, j) => (c(`[data-g="t${j}"]`), c(`[data-g="p${j}"]`)));
    else if (q.k === 'nhom') q.o.forEach((o) => c(`[data-n="${o[1]}"]`));
    else if (q.k === 'bo') $$('[data-o]', el()).forEach((x, j) => (x.value = q.d[j][1])), c('[data-chambo]');
    else if (q.k === 'xep') {
      const di = (con, ds) => {
        if (!con) return ds;
        for (let i = 0; i < q.o.length; i++) {
          const t = chuan(q.o[i]);
          const r = !ds.includes(i) && con.startsWith(t) && di(con.slice(t.length).trim(), [...ds, i]);
          if (r) return r;
        }
        return null;
      };
      (di(chuan(q.s), []) || []).forEach((i) => c(`[data-x="${i}"]`));
    } else if (q.k === 'ochu') {
      const o = q.t.map(([w, x, y, h]) => [...w].map((_, i) => (h === 'n' ? `${x + i},${y}` : `${x},${y + i}`)));
      const tron = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase();
      if (q.t[0][4]) o.forEach((l, j) => l.forEach((k, i) => (c(`[data-oc="${k}"]`), c(`[data-p="${tron(q.t[j][0])[i]}"]`))));
      else o.forEach((l, j) => (c(`[data-oc="${l.find((k) => o.filter((z) => z.includes(k)).length === 1)}"]`), c(`[data-tu="${j}"]`)));
    } else if (q.k === 'tim') {
      const tron = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase();
      for (const t of q.tu) {
        const w = tron(t);
        tung: for (let y = 0; y < q.luoi.length; y++)
          for (let x = 0; x < q.luoi[y].length; x++)
            for (const [dy, dx] of [[0, 1], [1, 0], [1, 1], [-1, 1]])
              if ([...w].every((ch, i) => q.luoi[y + dy * i]?.[x + dx * i] === ch)) {
                c(`[data-l="${y},${x}"]`);
                c(`[data-l="${y + dy * (w.length - 1)},${x + dx * (w.length - 1)}"]`);
                break tung;
              }
      }
    }
    const kq = $('.ed-kq', el());
    if (!kq?.classList.contains('ok')) loi.push(`CHẤM SAI ${id}: ${kq ? kq.textContent : 'chưa làm xong được'}`);
  };
  try {
    localStorage.removeItem(KHOA);
    for (let k = 1; k <= b.chang.length; k++) {
      location.hash = `#edito-${n}-${k}`;
      await cho(150);
      const ten = $$('#ed-nav span').map((x) => x.textContent).join(' | ');
      let dem = 0;
      for (let i = 0; i < $$('#ed-nav button').length; i++) {
        $$('#ed-nav button')[i].click();
        await cho(20);
        $$('#ed-body details').forEach((d) => (d.open = true));
        tran(`chặng ${k}, bước ${i + 1}`);
        for (let g = 0; g < 80; g++) {
          for (const e of $$('[data-q]').filter((x) => !$('.ed-kq', x))) {
            tran(`chặng ${k}, câu ${e.dataset.q}`);
            lam(e.dataset.q);
            dem++;
          }
          const tiep = $('[data-cau]');
          if (!tiep) break;
          tiep.click();
        }
        $$('#ed-body img').forEach((x) => (x.loading = 'eager'));
        await cho(120);
        $$('#ed-body img').forEach((x) => x.complete && !x.naturalWidth && loi.push('ẢNH HỎNG ' + x.src));
      }
      bao.push(`Chặng ${k}: ${ten} · ${dem} câu`);
    }
    location.hash = `#edito-${n}`;
    await cho(150);
    bao.push(`${$$('.ed-chang .done').length}/${b.chang.length} chặng báo xong ở trang bài`);
  } finally {
    cu === null ? localStorage.removeItem(KHOA) : localStorage.setItem(KHOA, cu);
    HTMLMediaElement.prototype.play = phat;
    removeEventListener('error', nghe);
  }
  return [...bao, loi.length ? `CẦN SỬA ${loi.length}:` : 'Không có lỗi.', ...loi].join('\n') + '\nTải lại trang trước khi học tiếp.';
};
