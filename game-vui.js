/* Tab Game vui (#game-vui, #game-u2-ochu…). Dữ liệu lấy từ EDITO_BAI (data-edito-u*.js), mục `tro`:
     ochu: { t: [[từ, cột, hàng, 'n' ngang | 'd' dọc, gợi ý?]], cho: { 'cột,hàng': chữ cho sẵn }, src? }
           có gợi ý thì hiện câu gợi ý đánh số, không có thì hiện danh sách từ để đặt vào ô
     tim:  { luoi, tu, src? }          tìm từ trong lưới chữ
     do:   { l: [[câu đố, dịch, đáp án, ảnh?]], src? }
     ai:   'H'                         mã bài đọc có ảnh từng người, dùng làm trò đoán người
   Lật thẻ tự lấy từ vựng của bài nên Unité nào cũng có.
   Bài ngoài A1: thêm `cap: 'A2'` và `ten: 'Unité 1: …'` vào bài, `ma` không được trùng (vd. 'a2u1'). */
(function () {
  const BAI = window.EDITO_BAI || {};
  const KHOA = 'phap-game-vui';
  let luu = {};
  try {
    luu = JSON.parse(localStorage.getItem(KHOA) || '{}') || {};
  } catch {}
  const ghi = (id, v) => {
    luu[id] = { ...luu[id], ...v };
    try {
      localStorage.setItem(KHOA, JSON.stringify(luu));
    } catch {}
  };
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';');
  const typo = (s) => esc(String(s).replace(/'/g, '’').replace(/ ([?!:;»])/g, '\u00a0$1'));
  const tron = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase();
  const tronBai = (a) => {
    a = [...a];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const doc = (api, s) => api.speak(s).catch(() => {});

  /* ---------- Ô chữ: dùng ở tab này và trong bài tập sách ---------- */
  const PHIM = ['AZERTYUIOP', 'QSDFGHJKLM', 'WXCVBN'];
  function oChu(el, d, { cu, xong, luuO = () => {}, hetTro = () => {}, noi = () => {} }) {
    const T = d.t.map(([tu, x, y, h, goi]) => {
      const chu = [...tu.toUpperCase()];
      return { tu, goi, h, x, y, chu, o: chu.map((_, i) => (h === 'n' ? `${x + i},${y}` : `${x},${y + i}`)) };
    });
    const O = {}; /* ô → { dung: chữ đúng, hien: chữ có dấu, w: các từ đi qua } */
    T.forEach((t, w) =>
      t.o.forEach((k, i) => {
        const c = (O[k] ||= { dung: tron(t.chu[i]), hien: t.chu[i], w: [] });
        c.w.push(w);
      }),
    );
    const cho = d.cho || {},
      so = {};
    [...new Set(T.map((t) => t.o[0]))]
      .sort((a, b) => a.split(',')[1] - b.split(',')[1] || a.split(',')[0] - b.split(',')[0])
      .forEach((k, i) => (so[k] = i + 1));
    const coGoi = T.some((t) => t.goi);
    let chu = xong ? Object.fromEntries(Object.entries(O).map(([k, c]) => [k, c.dung])) : { ...cho, ...cu?.o },
      goi = cu?.goi || 0,
      w = -1,
      o = '',
      loi = new Set();
    const day = (t) => t.o.every((k) => chu[k]),
      dung = (t) => t.o.every((k) => chu[k] === O[k].dung),
      khoa = (k) => !!cho[k] || O[k].w.some((j) => dung(T[j]));
    const cot = Math.max(...Object.keys(O).map((k) => +k.split(',')[0])) + 1;
    const dong = (h, ten) =>
      `<div><b>${ten}</b>${T.map((t, j) => [t, j])
        .filter(([t]) => t.h === h)
        .sort((a, b) => so[a[0].o[0]] - so[b[0].o[0]])
        .map(([t, j]) => `<button type="button" data-goi="${j}"><b>${so[t.o[0]]}</b> ${esc(t.goi)} <small>${t.chu.length} chữ</small></button>`)
        .join('')}</div>`;
    const phim = `<div class="gv-phim" aria-label="Bàn phím">${PHIM.map((r, i) => `<div>${[...r].map((x) => `<button type="button" data-p="${x}">${x}</button>`).join('')}${i === 2 ? '<button type="button" data-p="Backspace" aria-label="Xóa">⌫</button>' : ''}</div>`).join('')}</div>`;
    el.innerHTML = `<div class="gv-o" tabindex="-1">
      <div class="gv-luoi" style="--n:${cot}">${Object.keys(O)
        .map((k) => {
          const [x, y] = k.split(',');
          return `<button type="button" data-oc="${k}" style="grid-area:${+y + 1}/${+x + 1}" tabindex="-1">${coGoi && so[k] ? `<i>${so[k]}</i>` : ''}<span></span></button>`;
        })
        .join('')}</div>
      ${
        xong
          ? ''
          : `<p class="gv-bao" aria-live="polite"></p>
      ${coGoi ? phim + `<div class="gv-goi">${dong('n', 'Hàng ngang')}${dong('d', 'Hàng dọc')}</div>` : `<div class="gv-tu" lang="fr">${T.map((t, j) => `<button type="button" class="chip" data-tu="${j}">${esc(t.tu)}</button>`).join('')}</div>` + phim}
      <div class="btn-row"><button type="button" class="chip" data-mach>Gợi ý một chữ</button><button type="button" class="chip" data-moi>Xóa làm lại</button></div>`
      }</div>`;
    const goc = el.firstElementChild,
      bao = (s) => goc.querySelector('.gv-bao') && (goc.querySelector('.gv-bao').textContent = s);
    function ve() {
      goc.querySelectorAll('[data-oc]').forEach((b) => {
        const k = b.dataset.oc,
          ok = O[k].w.some((j) => dung(T[j]));
        b.lastElementChild.textContent = chu[k] ? (ok ? O[k].hien : chu[k]) : '';
        b.className = [ok && 'ok', cho[k] && 'cho', w >= 0 && T[w].o.includes(k) && 'hang', k === o && 'dang', loi.has(k) && 'sai'].filter(Boolean).join(' ');
        b.setAttribute('aria-label', `Hàng ${+k.split(',')[1] + 1}, cột ${+k.split(',')[0] + 1}: ${chu[k] || 'trống'}`);
      });
      goc.querySelectorAll('[data-tu],[data-goi]').forEach((b) => {
        const j = +(b.dataset.tu ?? b.dataset.goi);
        b.classList.toggle('ok', dung(T[j]));
        b.classList.toggle('dang', b.dataset.goi != null && j === w);
        if (b.dataset.tu != null) b.disabled = dung(T[j]);
      });
    }
    const chonTu = (j, k) => {
      w = j;
      o = k || T[j].o.find((x) => !chu[x]) || T[j].o[0];
      bao(coGoi ? `${so[T[j].o[0]]}. ${T[j].goi}` : `Hàng này có ${T[j].chu.length} ô. Bấm một từ ở dưới, hoặc gõ từng chữ.`);
      ve();
    };
    /* sau mỗi chữ: từ nào vừa đầy thì chấm ngay */
    function soat(truoc) {
      loi = new Set();
      const moi = T.filter((t, j) => !truoc[j] && dung(t)),
        sai = T.filter((t) => day(t) && !dung(t));
      sai.forEach((t) => t.o.forEach((k) => !khoa(k) && loi.add(k)));
      luuO({ o: chu, goi });
      if (T.every(dung)) {
        w = -1;
        o = '';
        ve();
        moi.forEach((t) => noi(t.tu));
        return hetTro({ goi });
      }
      if (moi.length) {
        noi(moi[0].tu);
        if (w >= 0 && dung(T[w])) chonTu(T.findIndex((t) => !dung(t)));
        bao(`Đúng rồi: ${moi.map((t) => t.tu).join(', ')}! Còn ${T.filter((t) => !dung(t)).length} từ.`);
      } else if (sai.length) bao('Từ này chưa đúng, thử lại nhé.');
      ve();
    }
    function go(p) {
      if (xong || w < 0) return bao('Bấm vào một ô để chọn hàng trước.');
      const t = T[w],
        i = t.o.indexOf(o);
      if (p === 'Backspace') {
        const k = chu[o] && !khoa(o) ? o : t.o.slice(0, i).reverse().find((x) => !khoa(x));
        if (k) {
          delete chu[k];
          o = k;
          loi = new Set();
          luuO({ o: chu, goi });
        }
        return ve();
      }
      const truoc = T.map(dung);
      if (!khoa(o)) chu[o] = p;
      else if (chu[o] !== p) {
        /* ô đã có sẵn chữ đúng: chữ vừa gõ là của ô trống kế tiếp */
        const k = t.o.slice(i + 1).find((x) => !khoa(x));
        if (!k) return;
        chu[k] = p;
        o = k;
      }
      o = t.o[Math.min(t.o.indexOf(o) + 1, t.o.length - 1)];
      soat(truoc);
    }
    goc.onclick = (e) => {
      e.stopPropagation();
      const b = e.target.closest('button');
      if (!b || xong) return;
      const D = b.dataset;
      if (D.oc) {
        const l = O[D.oc].w;
        chonTu(D.oc === o && l.length > 1 ? l.find((j) => j !== w) : l.includes(w) ? w : (l.find((j) => !dung(T[j])) ?? l[0]), D.oc);
      } else if (D.goi != null) chonTu(+D.goi);
      else if (D.p) go(D.p);
      else if (D.tu != null) {
        const t = T[D.tu];
        if (w < 0) return bao('Bấm vào một hàng trong ô chữ trước, rồi chọn từ.');
        const h = T[w];
        if (dung(h)) return bao('Hàng này xong rồi, chọn hàng khác nhé.');
        if (t.chu.length !== h.o.length) return bao(`“${t.tu}” có ${t.chu.length} chữ, hàng này có ${h.o.length} ô.`);
        const c = t.chu.map(tron);
        if (h.o.some((k, i) => khoa(k) && chu[k] !== c[i])) return bao(`“${t.tu}” không khớp chữ đã có.`);
        const truoc = T.map(dung);
        h.o.forEach((k, i) => (chu[k] = c[i]));
        soat(truoc);
      } else if ('mach' in D) {
        if (w < 0 || dung(T[w])) chonTu(T.findIndex((t) => !dung(t)));
        const k = T[w].o.find((x) => chu[x] !== O[x].dung),
          truoc = T.map(dung);
        chu[k] = O[k].dung;
        o = k;
        goi++;
        soat(truoc);
      } else if ('moi' in D) {
        chu = { ...cho };
        goi = 0;
        w = -1;
        o = '';
        loi = new Set();
        luuO({ o: chu, goi });
        bao('Bấm vào một hàng để bắt đầu.');
        ve();
      }
      if (goc.isConnected) goc.focus({ preventScroll: true });
    };
    goc.onkeydown = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey || xong || w < 0) return;
      const p = e.key === 'Backspace' ? e.key : e.key.length === 1 ? tron(e.key) : '';
      if (p === 'Backspace' || /^[A-Z]$/.test(p)) {
        e.preventDefault();
        return go(p);
      }
      const buoc = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (!buoc) return;
      e.preventDefault();
      o = T[w].o[Math.max(0, Math.min(T[w].o.length - 1, T[w].o.indexOf(o) + buoc))];
      ve();
    };
    ve();
    bao('Bấm vào một hàng để bắt đầu.');
  }

  /* ---------- Danh sách trò của một bài ---------- */
  const TRO = {
    ochu: ['🧩', 'Ô chữ'],
    tim: ['🔍', 'Tìm từ'],
    do: ['💡', 'Câu đố'],
    ai: ['🎭', 'Đoán người nổi tiếng'],
    the: ['🃏', 'Lật thẻ'],
  };
  const troCua = (b) => ({ ...b.tro, the: {} });
  const ten = (n) => {
    if (BAI[n].ten) return BAI[n].ten;
    const u = EDITO_UNITS.find((x) => x.n === +n);
    return `${u.u}: ${u.t}`;
  };
  const capCua = (n, b) => EDITO_UNITS.find((x) => x.n === +n)?.lvl || b.cap || 'A1';
  const CAP_ORD = ['A1', 'A2', 'B1', 'B2'];

  /* Phân loại Game vui theo trình độ A1–B2 + bộ lọc loại trò chơi */
  function index(app, chon, loc = 'all') {
    const bai = Object.entries(BAI).sort((a, b) => +a[0] - +b[0]),
      caps = [...new Set(bai.map(([n, b]) => capCua(n, b)))].sort((a, b) => CAP_ORD.indexOf(a) - CAP_ORD.indexOf(b)),
      cuoiEntry = bai.find(([, b]) => b.ma === luu._?.ma),
      savedLvl = localStorage.getItem('phap-edito-lvl'),
      cap = chon || (cuoiEntry ? capCua(cuoiEntry[0], cuoiEntry[1]) : caps.includes(savedLvl) ? savedLvl : caps[0]),
      l = bai.filter(([n, b]) => capCua(n, b) === cap),
      soXong = (b) => Object.keys(troCua(b)).filter((k) => luu[`${b.ma}-${k}`]?.xong).length,
      tongTro = l.reduce((s, [, b]) => s + Object.keys(troCua(b)).length, 0) || 1,
      daXong = l.reduce((s, [, b]) => s + soXong(b), 0),
      pct = Math.round((daXong / tongTro) * 100),
      loaiCo = [...new Set(l.flatMap(([, b]) => Object.keys(troCua(b))))];
    if (loc !== 'all' && !loaiCo.includes(loc)) loc = 'all';
    const listLoc = l.filter(([, b]) => loc === 'all' || loc in troCua(b));
    const mo = (listLoc.find(([, b]) => cuoiEntry && b === cuoiEntry[1]) || listLoc.find(([, b]) => soXong(b) < Object.keys(troCua(b)).length) || listLoc[0])?.[1];
    app.innerHTML = `<div class="ttl"><h2>Game vui · Trình độ ${cap}</h2><p class="vi">Ôn từ vựng và kiến thức ÉDITO qua trò chơi ngắn — chọn trình độ hoặc lọc theo loại trò.</p></div>
      ${caps.length > 1 ? `<div class="ed-lvl-bar" role="tablist" aria-label="Chọn trình độ Game vui">${caps
        .map((c) => {
          const lc = bai.filter(([n, b]) => capCua(n, b) === c),
            tt = lc.reduce((s, [, b]) => s + Object.keys(troCua(b)).length, 0),
            dx = lc.reduce((s, [, b]) => s + soXong(b), 0);
          return `<button type="button" class="ed-lvl-btn${c === cap ? ' on' : ''}" data-cap="${c}" role="tab" aria-selected="${c === cap}"><b>${c}</b><small>${dx}/${tt} trò</small></button>`;
        })
        .join('')}</div>` : ''}
      <div class="prog-bar" style="margin-bottom:12px">
        <div class="prog-main">
          <div class="prog-top"><span>Tiến độ Game vui ${cap}: ${daXong} / ${tongTro} trò</span><small>${pct}%</small></div>
          <div class="prog-track"><div class="prog-fill" style="width:${pct}%"></div></div>
        </div>
      </div>
      <div class="chips gv-loc" role="group" aria-label="Lọc theo loại trò" style="margin-bottom:14px">
        <button type="button" class="chip" data-loc="all" aria-pressed="${loc === 'all'}">Tất cả (${tongTro})</button>
        ${loaiCo
          .map((k) => {
            const [bt, t] = TRO[k],
              cnt = l.filter(([, b]) => k in troCua(b)).length;
            return `<button type="button" class="chip" data-loc="${k}" aria-pressed="${loc === k}">${bt} ${t} (${cnt})</button>`;
          })
          .join('')}
      </div>
      ${listLoc
        .map(([n, b]) => {
          const tro = Object.entries(troCua(b)).filter(([k]) => loc === 'all' || k === loc),
            x = tro.filter(([k]) => luu[`${b.ma}-${k}`]?.xong).length;
          return `<details class="gv-bai" name="gv-bai"${b === mo || loc !== 'all' ? ' open' : ''}><summary><b lang="fr">${typo(ten(n))}</b><span class="ed-pill${x === tro.length ? ' ok' : ''}">${x === tro.length ? '✓ ' : ''}${x}/${tro.length} trò</span></summary><div class="gv-tro">${tro
            .map(([k, d]) => {
              const [bt, t] = TRO[k],
                r = luu[`${b.ma}-${k}`] || {};
              return `<a href="#game-${b.ma}-${k}"${r.xong ? ' class="xong"' : ''}><span aria-hidden="true">${bt}</span><div><b>${t}</b><small>${r.xong ? '✓ ' + esc(r.kq || 'Đã xong') : r.o || r.thay ? 'Đang chơi dở' : k === 'ai' || d.src ? 'Trong sách' : 'Ôn tập'}</small></div></a>`;
            })
            .join('')}</div></details>`;
        })
        .join('')}`;
    app.querySelector('.ed-lvl-bar')?.addEventListener('click', (e) => {
      const c = e.target.closest('[data-cap]')?.dataset.cap;
      if (c) index(app, c, 'all');
    });
    app.querySelector('.gv-loc')?.addEventListener('click', (e) => {
      const f = e.target.closest('[data-loc]')?.dataset.loc;
      if (f) index(app, cap, f);
    });
  }

  function choi(app, ma, k, api) {
    const [n, b] = Object.entries(BAI).find(([, x]) => x.ma === ma) || [];
    const d = b && troCua(b)[k];
    if (!d) return index(app);
    ghi('_', { ma });
    const id = `${ma}-${k}`,
      anh = (x) => `anh/edito/${ma}-${x}.jpg`;
    app.innerHTML = `<div class="lbar"><a class="link back" href="#game-vui">‹ Game vui</a></div>
      <div class="ttl"><p class="kick" lang="fr">${typo(ten(n))}</p><h2>${TRO[k][1]}</h2></div><section class="card" id="gv"></section>`;
    const el = document.getElementById('gv');
    /* màn hình thắng: kiến nhảy mừng, chơi lại hoặc sang trò khác của bài */
    const thang = (chu, giu) => {
      const l = Object.keys(troCua(b)),
        ke = l[l.indexOf(k) + 1];
      const h = `<div class="gv-thang"><button type="button" class="kien" data-act="cheer" data-do="pet" aria-label="Bạn kiến mừng">${document.getElementById('ant').innerHTML}</button><div><b>Bravo !</b><p>${esc(chu)}</p></div></div><div class="btn-row"><button type="button" class="chip" id="gv-lai">Chơi lại</button>${ke ? `<a class="chip" href="#game-${ma}-${ke}">Trò tiếp: ${TRO[ke][1]} ›</a>` : '<a class="chip" href="#game-vui">Xem game khác ›</a>'}</div>`;
      if (giu) el.insertAdjacentHTML('beforeend', h);
      else el.innerHTML = h;
      document.getElementById('gv-lai').onclick = () => {
        ghi(id, { o: null, goi: 0, thay: null });
        CHOI[k]();
      };
      document.querySelector('.gv-thang').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    };

    const CHOI = {
      ochu() {
        const r = luu[id] || {};
        const hd = d.t[0][4] ? 'Đọc gợi ý, gõ từ tiếng Pháp. Không cần gõ dấu.' : 'Đặt các từ vào ô chữ. Bấm một hàng rồi bấm từ, hoặc gõ. Không cần gõ dấu.';
        el.innerHTML = `<p>${hd}</p><div id="gv-o"></div>`;
        oChu(document.getElementById('gv-o'), d, {
          cu: r.o ? r : null,
          luuO: (x) => ghi(id, x),
          noi: (s) => doc(api, s),
          hetTro: ({ goi }) => {
            const kq = goi ? `Dùng ${goi} gợi ý` : 'Không cần gợi ý';
            ghi(id, { xong: 1, kq, o: null, goi: 0 });
            el.querySelectorAll('.gv-phim,.gv-tu,.gv-bao,.btn-row').forEach((x) => x.remove());
            thang(`Bạn đã điền đủ ${d.t.length} từ. ${kq}.`, true);
          },
        });
      },

      tim() {
        const thay = [...(luu[id]?.thay || [])];
        let dau = '',
          sai = false;
        const o1 = (tu) => {
          const w = tron(tu);
          for (let y = 0; y < d.luoi.length; y++)
            for (let x = 0; x < d.luoi[0].length; x++)
              for (const [dy, dx] of [[0, 1], [1, 0], [1, 1], [-1, 1]])
                if ([...w].every((c, i) => d.luoi[y + dy * i]?.[x + dx * i] === c)) return [...w].map((_, i) => `${y + dy * i},${x + dx * i}`);
          return [];
        };
        const cho = d.tu.map(o1);
        const ve = () => {
          const to = new Set(thay.flatMap((j) => cho[j]));
          el.innerHTML = `<p>Bấm chữ đầu rồi bấm chữ cuối của từ. Từ nằm ngang, dọc hoặc chéo.</p><div class="ed-luoi" style="--n:${d.luoi[0].length}">${d.luoi
            .map((r, y) => [...r].map((c, x) => `<button type="button" data-t="${y},${x}" class="${dau === `${y},${x}` ? 'chon' : to.has(`${y},${x}`) ? 'xong' : ''}">${c}</button>`).join(''))
            .join('')}</div><p class="gv-bao" aria-live="polite">${sai ? 'Không có từ nào ở đó, tìm tiếp nhé.' : `Tìm được ${thay.length}/${d.tu.length} từ.`}</p><p class="ed-tu" lang="fr">${d.tu.map((x, j) => (thay.includes(j) ? `<s>${esc(x)}</s>` : `<span>${esc(x)}</span>`)).join(' ')}</p>`;
        };
        el.onclick = (e) => {
          const t = e.target.closest('[data-t]')?.dataset.t;
          if (!t) return;
          sai = false;
          if (!dau || dau === t) {
            dau = dau ? '' : t;
            return ve();
          }
          const j = cho.findIndex((c) => (c[0] === dau && c.at(-1) === t) || (c[0] === t && c.at(-1) === dau));
          dau = '';
          if (j < 0) sai = true;
          else if (!thay.includes(j)) {
            thay.push(j);
            ghi(id, { thay });
            doc(api, d.tu[j]);
          }
          ve();
          if (thay.length === d.tu.length) {
            el.onclick = null;
            ghi(id, { xong: 1, thay: null });
            thang(`Bạn đã tìm đủ ${d.tu.length} từ.`, true);
          }
        };
        ve();
      },

      do() {
        let i = 0,
          goi = 0;
        const cau = () => {
          const [q, vi, da, a] = d.l[i],
            chu = [...da.toUpperCase()],
            du = tronBai([...'ABCDILMNOPRSTU'].filter((x) => !chu.map(tron).includes(x))).slice(0, 3),
            the = tronBai([...chu, ...du]);
          let dat = [];
          el.innerHTML = `<div class="ed-dem"><span>Câu ${i + 1}/${d.l.length}</span><div class="prog-track"><div class="prog-fill" style="width:${(i / d.l.length) * 100}%"></div></div></div>
            <div class="gv-do">${a ? `<img src="${anh(a)}" alt="">` : ''}<div><b lang="fr">${typo(q)}</b><small>${esc(vi)}</small></div></div><div class="gv-khe" lang="fr"></div><p class="gv-bao" aria-live="polite"></p><div class="gv-the" lang="fr"></div><div class="btn-row"><button type="button" class="chip" data-mach>Gợi ý một chữ</button><button type="button" class="chip" data-xoa1>Xóa</button></div>`;
          const bao = (s) => (el.querySelector('.gv-bao').textContent = s);
          const ve = () => {
            el.querySelector('.gv-khe').innerHTML = chu.map((_, j) => `<span>${dat[j] != null ? the[dat[j]] : ''}</span>`).join('');
            el.querySelector('.gv-the').innerHTML = the.map((x, j) => `<button type="button" data-c="${j}"${dat.includes(j) ? ' disabled' : ''}>${x}</button>`).join('');
          };
          const them = (j) => {
            dat.push(j);
            ve();
            if (dat.length < chu.length) return;
            if (dat.every((x, y) => the[x] === chu[y])) {
              doc(api, da);
              el.querySelector('.gv-khe').classList.add('ok');
              el.querySelector('.gv-the').innerHTML = '';
              bao(`Đúng rồi: ${da}!`);
              el.querySelector('.btn-row').innerHTML = `<button type="button" class="go" data-ke>${i < d.l.length - 1 ? 'Câu tiếp ›' : 'Xem kết quả ›'}</button>`;
            } else {
              bao('Chưa đúng, thử lại nhé.');
              dat = [];
              ve();
            }
          };
          el.onclick = (e) => {
            const D = e.target.closest('button')?.dataset;
            if (!D) return;
            if (D.c) return bao(''), them(+D.c);
            if ('xoa1' in D) return dat.pop(), ve();
            if ('mach' in D) {
              /* giữ phần đầu đã đúng, thêm một chữ kế */
              const dungDau = dat.findIndex((x, y) => the[x] !== chu[y]);
              if (dungDau >= 0) dat = dat.slice(0, dungDau);
              goi++;
              return them(the.findIndex((x, j) => x === chu[dat.length] && !dat.includes(j)));
            }
            if ('ke' in D) {
              if (++i < d.l.length) return cau();
              el.onclick = null;
              const kq = goi ? `Dùng ${goi} gợi ý` : 'Không cần gợi ý';
              ghi(id, { xong: 1, kq });
              thang(`Bạn đã giải xong ${d.l.length} câu đố. ${kq}.`);
            }
          };
          ve();
        };
        cau();
      },

      ai() {
        const l = b.docs.find((x) => x.id === d).l,
          thuTu = tronBai(l);
        let i = 0,
          diem = 0;
        const nguoi = () => {
          const p = thuTu[i],
            /* gợi ý khó trước: nghề, quốc tịch, rồi nơi sinh */
            g = p[1].split(/\. ?/).filter(Boolean).reverse(),
            chon = tronBai(l);
          let hien = 1,
            sai = [],
            xong = false;
          const ve = () => {
            const con = Math.max(1, 4 - hien - sai.length);
            el.innerHTML = `<div class="ed-dem"><span>Người ${i + 1}/${l.length}</span><div class="prog-track"><div class="prog-fill" style="width:${(i / l.length) * 100}%"></div></div><span>${diem} điểm</span></div>
              <p>Ai đây? ${xong ? '' : `Đoán đúng bây giờ được ${con} điểm.`}</p><ul class="gv-goi1" lang="fr">${g.slice(0, hien).map((x) => `<li>${typo(x)}.</li>`).join('')}</ul>
              <div class="gv-anh">${chon.map((x) => `<button type="button" data-ai="${esc(x[0])}" class="${xong && x === p ? 'ok' : sai.includes(x[0]) ? 'sai' : ''}"${xong || sai.includes(x[0]) ? ' disabled' : ''}><img src="${anh(x[3])}" alt=""><span lang="fr">${typo(x[0])}</span></button>`).join('')}</div>
              <div class="btn-row">${xong ? `<button type="button" class="go" data-ke>${i < l.length - 1 ? 'Người tiếp ›' : 'Xem kết quả ›'}</button>` : hien < g.length ? '<button type="button" class="chip" data-mach>Thêm gợi ý</button>' : ''}</div>`;
            return con;
          };
          el.onclick = (e) => {
            const D = e.target.closest('button')?.dataset;
            if (!D) return;
            if ('mach' in D) hien++;
            else if ('ke' in D) {
              if (++i < l.length) return nguoi();
              el.onclick = null;
              const max = l.length * 3;
              ghi(id, { xong: 1, cao: Math.max(diem, luu[id]?.cao || 0), kq: `Cao nhất ${Math.max(diem, luu[id]?.cao || 0)}/${max}` });
              return thang(`Bạn được ${diem}/${max} điểm.`);
            } else if (D.ai === p[0]) {
              diem += Math.max(1, 4 - hien - sai.length);
              xong = true;
              hien = g.length;
              doc(api, p[0]);
            } else sai.push(D.ai);
            ve();
          };
          ve();
        };
        nguoi();
      },

      the() {
        const nghia = new Set(),
          cap = tronBai(b.vocab.flatMap((g) => g.l))
            .map((x) => [x[0].replace(/\s*\([mf, ]+\)/g, ''), x[2].replace(/\s*\(.*?\)/g, '')])
            .filter(([w, v]) => w.length < 17 && v.length < 24 && !nghia.has(v) && nghia.add(v))
            .slice(0, 6),
          the = tronBai(cap.flatMap(([w, v], j) => [[w, j, 1], [v, j, 0]])),
          xong = new Set();
        let mo = [],
          luot = 0,
          hen;
        el.innerHTML = `<p>Lật hai thẻ: một từ tiếng Pháp và nghĩa của nó.</p><p class="gv-bao" aria-live="polite"></p><div class="gv-lat">${the.map((_, i) => `<button type="button" data-h="${i}" aria-label="Thẻ ${i + 1}, đang úp"></button>`).join('')}</div>`;
        const ve = () => {
          el.querySelectorAll('[data-h]').forEach((x, i) => {
            const [chu, j, fr] = the[i],
              ngua = mo.includes(i) || xong.has(j);
            x.className = [ngua && 'ngua', fr && ngua && 'fr', xong.has(j) && 'ok'].filter(Boolean).join(' ');
            x.textContent = ngua ? chu.replace(/'/g, '’') : '';
            x.lang = ngua && fr ? 'fr' : 'vi';
            x.disabled = xong.has(j);
            ngua ? x.removeAttribute('aria-label') : x.setAttribute('aria-label', `Thẻ ${i + 1}, đang úp`);
          });
          const kl = luu[id]?.it;
          el.querySelector('.gv-bao').textContent = `${luot} lượt lật${kl ? `. Kỷ lục: ${kl} lượt` : ''}`;
        };
        el.onclick = (e) => {
          const h = e.target.closest('[data-h]')?.dataset.h;
          if (h == null) return;
          if (mo.length === 2) {
            clearTimeout(hen);
            mo = [];
          }
          if (mo.includes(+h)) return ve();
          mo.push(+h);
          if (the[h][2]) doc(api, the[h][0]);
          if (mo.length === 2) {
            luot++;
            if (the[mo[0]][1] === the[mo[1]][1]) {
              xong.add(the[mo[0]][1]);
              mo = [];
            } else
              hen = setTimeout(() => {
                mo = [];
                if (el.isConnected) ve();
              }, 1400);
          }
          ve();
          if (xong.size === cap.length) {
            el.onclick = null;
            const it = Math.min(luot, luu[id]?.it || Infinity);
            ghi(id, { xong: 1, it, kq: `Kỷ lục ${it} lượt` });
            thang(`Bạn ghép đủ 6 cặp sau ${luot} lượt.`, true);
          }
        };
        ve();
      },
    };
    el.onclick = null;
    CHOI[k]();
  }

  window.GAME_VUI = { index, choi, oChu };
})();
