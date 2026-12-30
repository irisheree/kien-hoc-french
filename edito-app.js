/* Giao diện & logic Giáo trình tương tác ÉDITO A1 (14 tuần · 84 ngày)
   Gắn trực tiếp vào Kiến Học French tại #giao-trinh và #edito-1..#edito-14. */
(function () {
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';');
  const norm = (s) =>
    String(s || '')
      .trim()
      .toLowerCase()
      .replace(/[’']/g, "'")
      .replace(/\s+/g, ' ');
  const STORE_KEY = 'phap-edito-a1';
  let done = {};
  try {
    done = JSON.parse(localStorage.getItem(STORE_KEY) || localStorage.getItem('edito-a1') || '{}') || {};
  } catch {}
  function saveDone() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(done));
    } catch {}
  }
  const LEVELS = {
    A1: { kick: 'GIÁO TRÌNH TƯƠNG TÁC · TRÌNH ĐỘ A1 · 14 TUẦN', title: 'Giáo trình ÉDITO A1 — Song ngữ Pháp – Việt', desc: 'Từ số 0 đến DELF A1: nền tảng phát âm, giao tiếp hằng ngày, ngữ pháp cơ bản, từ vựng kèm ví dụ, bài khóa, bài tập tự chấm và đề kiểm tra.' },
    A2: { kick: 'GIÁO TRÌNH TƯƠNG TÁC · TRÌNH ĐỘ A2 · 12 UNITÉS', title: 'Giáo trình ÉDITO A2 — Song ngữ Pháp – Việt', desc: 'Củng cố A2 & luyện thi DELF A2: kể chuyện quá khứ (Imparfait / Passé composé), thì Tương lai đơn, Điều kiện hiện tại, đại từ quan hệ và các chủ đề đời sống – xã hội.' },
    B1: { kick: 'GIÁO TRÌNH TƯƠNG TÁC · TRÌNH ĐỘ B1 · 12 UNITÉS', title: 'Giáo trình ÉDITO B1 — Song ngữ Pháp – Việt', desc: 'Độc lập giao tiếp B1 & luyện thi DELF B1: Subjonctif, Plus-que-parfait, Câu gián tiếp, Bị động, lập luận bảo vệ quan điểm về công việc, truyền thông, du lịch và môi trường.' },
    B2: { kick: 'GIÁO TRÌNH TƯƠNG TÁC · TRÌNH ĐỘ B2 · 12 UNITÉS', title: 'Giáo trình ÉDITO B2 — Song ngữ Pháp – Việt', desc: 'Tranh luận sắc bén B2 & luyện thi DELF B2: nhượng bộ, giả định phức hợp, văn phong báo chí – học thuật, sắc thái thái độ và phản biện các vấn đề đương đại.' },
  };
  let curLvl = localStorage.getItem('phap-edito-lvl') || 'A1';
  if (!LEVELS[curLvl]) curLvl = 'A1';
  const lvlOf = (u) => u.lvl || 'A1';
  const unitsOf = (lvl) => EDITO_UNITS.filter((u) => lvlOf(u) === lvl);

  /* bài đã soạn theo chặng thì đếm chặng, bài cũ đếm 6 ngày */
  const unitTotal = (n) => (BAI[n] ? BAI[n].chang.length : 6);
  const partDone = (n, i) => (BAI[n] ? changXong(n, i + 1) : !!done[`${n}-${i}`]);
  const unitDoneCount = (n) => Array.from({ length: unitTotal(n) }, (_, i) => partDone(n, i)).filter(Boolean).length;
  const doneCount = (lvl) => (lvl ? unitsOf(lvl) : EDITO_UNITS).reduce((s, u) => s + unitDoneCount(u.n), 0);
  function nextSlot(lvl) {
    for (const u of lvl ? unitsOf(lvl) : EDITO_UNITS) for (let i = 0; i < unitTotal(u.n); i++) if (!partDone(u.n, i)) return { u, i: i + 1 };
    return null;
  }

  /* IndexedDB lưu file nghe CD giáo trình cục bộ */
  let dbp;
  function db() {
    return (
      dbp ||
      (dbp = new Promise((ok, no) => {
        const r = indexedDB.open('edito-a1', 1);
        r.onupgradeneeded = () => r.result.createObjectStore('a', { autoIncrement: true }).createIndex('w', 'w');
        r.onsuccess = () => ok(r.result);
        r.onerror = () => no(r.error);
      }))
    );
  }
  const req = (r) =>
    new Promise((ok, no) => {
      r.onsuccess = () => ok(r.result);
      r.onerror = () => no(r.error);
    });
  async function store(m) {
    return (await db()).transaction('a', m).objectStore('a');
  }
  async function mountAudioBox(n, el) {
    if (!el) return;
    el.innerHTML = `<div class="btn-row" style="margin-top:0"><button type="button" class="chip" id="ed-add-aud">＋ Chọn file nghe CD (MP3)</button><input type="file" id="ed-aud-in" accept="audio/*,.mp3,.m4a,.wav" multiple hidden></div><p class="note" id="ed-aud-msg" style="margin:6px 0 0"></p><div id="ed-aud-rows" style="margin-top:8px"></div>`;
    const rows = document.getElementById('ed-aud-rows'),
      msg = document.getElementById('ed-aud-msg'),
      inp = document.getElementById('ed-aud-in');
    const load = async () => {
      try {
        const s = await store('readonly'),
          idx = s.index('w');
        const [v, k] = await Promise.all([req(idx.getAll(n)), req(idx.getAllKeys(n))]);
        const list = v
          .map((x, j) => [x, k[j]])
          .sort((a, b) => a[0].name.localeCompare(b[0].name, undefined, { numeric: true }));
        rows.innerHTML = list.length
          ? ''
          : '<p class="vi" style="margin:0;font-size:13.5px">Nếu bạn có file MP3 riêng, bấm “＋ Chọn file nghe CD” để nghe ngay trong bài học (lưu sẵn trong trình duyệt này).</p>';
        list.forEach(([x, key]) => {
          const d = document.createElement('div');
          d.className = 'ed-audio-row';
          d.innerHTML = `<div class="ed-audio-top"><span>🎵 ${esc(x.name)}</span><button type="button" class="link" data-del="${key}">Xoá</button></div><audio controls preload="metadata"></audio>`;
          d.querySelector('audio').src = URL.createObjectURL(x.blob);
          d.querySelector('[data-del]').onclick = async () => {
            await req((await store('readwrite')).delete(key));
            load();
          };
          rows.appendChild(d);
        });
      } catch {
        msg.textContent = 'Trình duyệt không hỗ trợ lưu file audio cục bộ.';
      }
    };
    document.getElementById('ed-add-aud').onclick = () => inp.click();
    inp.onchange = async () => {
      const fs = [...inp.files];
      try {
        for (const f of fs) await req((await store('readwrite')).add({ w: n, name: f.name, blob: f }));
        load();
      } catch {
        msg.textContent = 'Không lưu được file vào bộ nhớ trình duyệt.';
      }
      inp.value = '';
    };
    load();
  }

  let curStep = 'plan',
    showVi = true,
    fcIdx = 0,
    fcFlip = false;
  const qState = {};

  function index(appEl) {
    const list = unitsOf(curLvl),
      meta = LEVELS[curLvl],
      nDone = doneCount(curLvl),
      tong = list.reduce((s, u) => s + unitTotal(u.n), 0) || 1,
      pct = Math.round((nDone / tong) * 100),
      nx = nextSlot(curLvl);
    appEl.innerHTML = `
      <div class="ed-lvl-bar" role="tablist" aria-label="Chọn trình độ ÉDITO">
        ${Object.keys(LEVELS)
          .filter((lv) => unitsOf(lv).length)
          .map((lv) => {
            const ul = unitsOf(lv),
              ld = doneCount(lv),
              lt = ul.reduce((s, u) => s + unitTotal(u.n), 0) || 1;
            return `<button type="button" class="ed-lvl-btn${lv === curLvl ? ' on' : ''}" data-lvl="${lv}" role="tab" aria-selected="${lv === curLvl}"><b>ÉDITO ${lv}</b><small>${ul.length} bài · ${Math.round((ld / lt) * 100)}%</small></button>`;
          })
          .join('')}
      </div>
      <div class="ed-hero">
        <p class="kick">${esc(meta.kick)}</p>
        <h2>${esc(meta.title)}</h2>
        <p>${esc(meta.desc)}</p>
        <div class="btn-row">
          ${nx ? `<a class="go" href="#edito-${nx.u.n}${BAI[nx.u.n] ? `-${nx.i}` : ''}" style="margin:0">Học tiếp: ${esc(nx.u.u)} · ${BAI[nx.u.n] ? 'Chặng' : 'Ngày'} ${nx.i}</a>` : `<span class="ed-pill ok">🎉 Đã học xong trọn bộ ÉDITO ${curLvl}!</span>`}
        </div>
      </div>
      <div class="prog-bar">
        <div class="prog-main">
          <div class="prog-top"><span>Tiến độ ÉDITO ${curLvl}: ${nDone} / ${tong} phần</span><small>${pct}%</small></div>
          <div class="prog-track"><div class="prog-fill" style="width:${pct}%"></div></div>
        </div>
      </div>
      <div class="ed-grid">
        ${list.map((u, idx) => {
          const ud = unitDoneCount(u.n),
            fin = ud === unitTotal(u.n);
          return `<a class="ed-card${fin ? ' done' : ''}" href="#edito-${u.n}">
            <span class="ed-num">${idx + 1}</span>
            <div class="ed-info">
              <b lang="fr">${esc(u.u)}: ${esc(u.t)}</b>
              <small>${esc(u.vi)}</small>
              <div class="ed-meta">
                <span class="ed-pill">${BAI[u.n] ? BAI[u.n].vocab.reduce((s, g) => s + g.l.length, BAI[u.n].nuoc?.length || 0) : (u.v?.length || 0)} từ · ${BAI[u.n] ? BAI[u.n].gram.length : (u.gr?.length || 0)} ngữ pháp</span>
                <span class="ed-pill${fin ? ' ok' : ''}">${fin ? '✓ Xong' : `${ud}/${unitTotal(u.n)} ${BAI[u.n] ? 'chặng' : 'ngày'}`}</span>
              </div>
            </div>
          </a>`;
        }).join('')}
      </div>`;
    appEl.querySelectorAll('[data-lvl]').forEach((btn) => {
      btn.onclick = () => {
        curLvl = btn.dataset.lvl;
        try { localStorage.setItem('phap-edito-lvl', curLvl); } catch {}
        index(appEl);
      };
    });
  }

  /* ---------- Bài học theo chặng (dữ liệu trong data-edito-u*.js, khoá là số tuần) ---------- */
  const BAI = window.EDITO_BAI || {};
  const BT_KEY = 'phap-edito-bt3';
  let bt = {};
  try {
    bt = JSON.parse(localStorage.getItem(BT_KEY) || '{}') || {};
  } catch {}
  const saveBt = () => {
    try {
      localStorage.setItem(BT_KEY, JSON.stringify(bt));
    } catch {}
  };
  const typo = (s) => esc(String(s).replace(/'/g, '’').replace(/ ([?!:;»])/g, '\u00a0$1'));
  const frT = (s) => `<span class="fr" lang="fr" translate="no">${typo(s)}</span>`;
  const ipaT = (s) => (s ? `<span class="ipa" translate="no">[${esc(s)}]</span>` : '');
  /* so đáp án: bỏ qua hoa thường, kiểu dấu nháy, dấu câu cuối, khoảng trắng sau n' l' j' */
  const chuan = (s) =>
    norm(s)
      .replace(/' /g, "'")
      .replace(/\s*[.?!]+$/, '');
  const boDau = (s) => chuan(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const cdFile = (n) => `audio/edito/cd${String(n).padStart(3, '0')}.mp3`;
  const caFile = (n) => `audio/edito/ca${String(n).padStart(2, '0')}.mp3`;
  const track = (src, ten) =>
    `<div class="ed-track"><span>🎧 ${esc(ten)}</span><audio controls preload="none" src="${src}"></audio></div>`;
  /* Các bước của một chặng, theo đúng thứ tự học */
  const buocCua = (b, c) =>
    [
      c.tu && ['tu', 'Từ mới'],
      ...c.doc.map((id) => ['doc', b.docs.find((d) => d.id === id).ten || 'Bài ' + id, id]),
      (c.gram || c.gt != null) && ['gram', 'Ngữ pháp'],
      c.phon != null && ['phon', c.vh ? 'Phát âm, văn hóa' : c.ess ? 'Phát âm, ghi nhớ' : 'Phát âm'],
      ['luyen', 'Luyện tập'],
      b.qz.some((q) => q.sach && b.chang[q.c - 1] === c) && ['sach', 'Bài tập sách'],
      b.qz.some((q) => q.ktra && b.chang[q.c - 1] === c) && ['ktra', 'Kiểm tra'],
    ].filter(Boolean);
  const cleanW = (w) => w.replace(/\s*\([mf, ]+\)/g, '');
  const tuCua = (b, c) => (c.tu || []).map((w) => b.vocab.flatMap((g) => g.l).find((x) => x[0] === w));
  /* câu hỏi của chặng k: { doc: theo bài nghe đọc, luyen: 2 câu ôn từ + bài luyện, sach: bài tập in trong sách, ktra: bài kiểm tra } */
  function cauHoi(b, k) {
    const c = b.chang[k - 1],
      tu = tuCua(b, c),
      doc = {},
      luyen = {},
      sach = {},
      ktra = {};
    (c.doc || []).forEach((id) => b.docs.find((x) => x.id === id).q.forEach((q, i) => (doc[id + i] = { k: 'chon', ...q })));
    if (tu.length > 5) {
      /* từ ở vị trí chẵn để nối cặp, vị trí lẻ để nghe: đỡ hỏi trùng */
      const sach1 = (x) => cleanW(x[0]),
        chan = tu.filter((_, i) => i % 2 === 0).slice(0, 5);
      luyen['g' + k] = { k: 'ghep', q: 'Nối từ với nghĩa.', cap: chan.map((x) => [sach1(x), x[2]]), w: '' };
      luyen['n' + k] = { k: 'chon', q: 'Nghe rồi chọn từ đúng.', noi: sach1(tu[3]), o: [tu[4], tu[5], tu[3]].map(sach1), a: 2, w: `${sach1(tu[3])}: ${tu[3][2]}.` };
    }
    b.qz.forEach((q) => q.c === k && ((q.sach ? sach : q.ktra ? ktra : luyen)[q.id] = q));
    return { doc, luyen, sach, ktra };
  }
  const anhF = (b, x) => `anh/edito/${b.ma}-${x}.jpg`;
  /* một ô đúng khi khớp đáp án; số điện thoại thì bỏ qua khoảng trắng và dấu chấm */
  const dungO = ([, da, khac], raw) => {
    const so = (x) => (/^[+\d\s.,-]+$/.test(x) ? x.replace(/[\s.,-]/g, '') : chuan(x));
    return [da, ...(khac || [])].some((x) => so(x) === so(raw || ''));
  };
  /* các ô chữ của một từ trong lưới: ngang, dọc hoặc chéo */
  const oChu = (luoi, tu) => {
    const w = boDau(tu).toUpperCase();
    for (let y = 0; y < luoi.length; y++)
      for (let x = 0; x < luoi[0].length; x++)
        for (const [dy, dx] of [[0, 1], [1, 0], [1, 1], [-1, 1]]) {
          const o = [...w].map((_, i) => [y + dy * i, x + dx * i]);
          if (o.every(([a, b], i) => luoi[a]?.[b] === w[i])) return o.map((p) => p.join());
        }
    return [];
  };
  const soTu = (s) => `${(s || '').split(/\s+/).filter((x) => /[\p{L}\d]/u.test(x)).length} từ`;
  const daLam = (st, id) => !!st?.[id] && 'ok' in st[id];
  const idsCua = (n, k) => {
    const q = cauHoi(BAI[n], k);
    return [...Object.keys(q.doc), ...Object.keys(q.luyen), ...Object.keys(q.sach), ...Object.keys(q.ktra)];
  };
  const changXong = (n, k) => idsCua(n, k).every((id) => daLam(bt[n], id));

  let dangO = '',
    buoc = 0;
  function bai(appEl, u, api, k) {
    curLvl = lvlOf(u);
    try { localStorage.setItem('phap-edito-lvl', curLvl); } catch {}
    const b = BAI[u.n],
      { say, slowOn } = api,
      st = (bt[u.n] ||= {}),
      c = b.chang[k - 1];

    /* Trang chọn chặng */
    if (!c) {
      dangO = '';
      const tiep = b.chang.findIndex((_, i) => !changXong(u.n, i + 1));
      appEl.innerHTML = `
        <div class="lbar"><a class="link back" href="#giao-trinh">‹ Mục lục ÉDITO ${esc(curLvl)}</a></div>
        <div class="ttl">
          <h2 lang="fr">${typo(u.u)}: ${typo(u.t)}</h2>
          <p class="vi">${b.mt ? esc(b.mt) + ' ' : ''}Học lần lượt ${b.chang.length} chặng. Xong mỗi chặng bạn nói được thêm một việc.</p>
        </div>
        ${b.bia ? `<figure class="ed-bia"><img src="${anhF(b, b.bia[0])}" alt=""><figcaption lang="fr">${typo(b.bia[1])}</figcaption></figure>` : ''}
        <div class="ed-chang">${b.chang
          .map((x, i) => {
            const ids = idsCua(u.n, i + 1),
              lam = ids.filter((id) => daLam(st, id)).length,
              xong = lam === ids.length;
            return `<a class="ed-card${xong ? ' done' : ''}${i === tiep ? ' tiep' : ''}" href="#edito-${u.n}-${i + 1}">
              <span class="ed-num">${xong ? '✓' : i + 1}</span>
              <div class="ed-info"><b>${esc(x.t)}</b><small lang="fr">${typo(x.noi)}</small>
                <div class="prog-track"><div class="prog-fill" style="width:${Math.round((lam / ids.length) * 100)}%"></div></div>
              </div>
              ${i === tiep ? `<span class="ed-vao">${lam ? 'Học tiếp' : 'Bắt đầu'} ›</span>` : ''}
            </a>`;
          })
          .join('')}</div>`;
      return;
    }

    /* Trong một chặng: mỗi màn hình một bước */
    const cho = `${u.n}-${k}`;
    if (dangO !== cho) {
      dangO = cho;
      buoc = 0;
    }
    const B = buocCua(b, c),
      Q = {},
      bo = cauHoi(b, k);
    b.chang.forEach((_, i) => {
      const x = cauHoi(b, i + 1);
      Object.assign(Q, x.doc, x.luyen, x.sach, x.ktra);
    });
    let run = null;

    appEl.innerHTML = `
      <div class="lbar">
        <a class="link back" href="#edito-${u.n}">‹ Các chặng</a>
        <div class="chips">
          <button class="chip" id="ed-tvi" aria-pressed="${showVi}">Tiếng Việt</button>
          <button class="chip" data-do="slow" aria-pressed="${slowOn}">Chậm</button>
        </div>
      </div>
      <div class="ttl"><p class="kick">Chặng ${k}/${b.chang.length}</p><h2>${esc(c.t)}</h2></div>
      <nav class="ed-buoc" id="ed-nav" aria-label="Các bước của chặng">${B.map(([, l], i) => `<button type="button" data-b="${i}"><i></i><span>${esc(l)}</span></button>`).join('')}</nav>
      <div id="ed-body"></div>
      <div class="ed-chan" id="ed-chan"></div>`;
    const body = document.getElementById('ed-body'),
      nav = document.getElementById('ed-nav'),
      chan = document.getElementById('ed-chan');
    const the = (h) => `<section class="card">${h}</section>`;
    const noi = (s) => `<p class="ed-noi">${s}</p>`;
    const bang = (tb) =>
      `<div class="ed-tb"><table>${tb
        .map((r, i) => `<tr>${r.map((x, j) => (i === 0 || (j === 0 && tb[0][0] === '') ? `<th>${typo(x)}</th>` : `<td>${typo(x)}</td>`)).join('')}</tr>`)
        .join('')}</table></div>`;
    /* mục phụ đóng sẵn cho gọn, bấm mới mở */
    const mo = (ten, h) => the(`<details class="solo"><summary>${ten}</summary>${h}</details>`);
    const the1 = (l) => l.map(([f, v]) => `<div class="row"><div>${frT(f)}<div class="vi vi-t">${esc(v)}</div></div>${say(f.replace(/…/g, ''))}</div>`).join('');
    const phim = () => `<div class="ed-phim" lang="fr" aria-label="Chữ có dấu">${[...'éèêàâçîïôûœ’'].map((x) => `<button type="button" data-dau="${x}">${x}</button>`).join('')}</div>`;
    const oQ = (id) => `<div class="ed-q" data-q="${id}"></div>`;

    const VIEWS = {
      tu: () =>
        noi('Bấm vào từ để nghe và xem ví dụ.') +
        `<div class="ed-the">${tuCua(b, c)
          .map(
            ([w, i, v, e, ev, note]) =>
              `<button type="button" data-the data-say="${esc(cleanW(w))}" aria-expanded="false">${frT(w)}${ipaT(i)}<span class="vi-t">${esc(v)}</span><span class="ed-mo"><span lang="fr">${typo(e)}</span><small class="vi-t">${esc(ev)}</small>${note ? `<small>💡 ${typo(note)}</small>` : ''}</span></button>`,
          )
          .join('')}</div>` +
        (c.nuoc ? VIEWS.nuoc() : '') +
        (c.so != null ? VIEWS.so() : ''),
      nuoc: () => {
        const dong = ([n, i, v, m, f]) =>
          `<tr><td>${frT(n)}<small class="vi-t">${esc(v)}</small></td><td${m === f ? ' colspan="2"' : ''}><button type="button" data-say="${esc(m)}" lang="fr">${esc(m)}</button></td>${m === f ? '' : `<td><button type="button" data-say="${esc(f)}" lang="fr">${esc(f)}</button></td>`}</tr>`;
        const bg = (l) => `<div class="ed-tb ed-nc"><table><tr><th>Nước</th><th>Nam</th><th>Nữ</th></tr>${l.map(dong).join('')}</table></div>`;
        return mo(`${b.nuoc.length} nước và quốc tịch`, '<p class="note">Bấm vào quốc tịch để nghe. Để ý âm cuối của nam và nữ.</p>' + bg(b.nuoc));
      },
      so: () => {
        const s = b.so[c.so];
        return mo(s.t, `<p class="note">Bấm vào số để nghe.</p><div class="ed-the ed-so3">${s.l.map(([n, w]) => `<button type="button" data-say="${esc(w)}"><b>${n}</b><span lang="fr">${esc(w)}</span></button>`).join('')}</div><p style="margin:0">💡 ${esc(s.p)}</p>${s.cd ? track(cdFile(s.cd), `CD ${s.cd}`) : ''}`);
      },
      doc: () => {
        const d = b.docs.find((x) => x.id === B[buoc][2]),
          nghe = d.cd || d.ca,
          ai = [...new Set(d.l.map((x) => x[0]))];
        const loi = `<div class="ed-thoai">${d.l
          .map(
            ([who, f, v, anh], i) =>
              `<div class="ed-bb${nghe && !anh && ai.indexOf(who) % 2 ? ' phai' : ''}">${anh ? `<img src="${anhF(b, anh)}" alt="${esc(who)}" loading="lazy">` : ''}<div><small>${esc(who)}</small>${frT(f)}<span class="vi vi-t">${esc(v)}</span></div>${say(f, '', who, nghe ? `audio/edito/${b.ma}-${d.id}-${String(i + 1).padStart(2, '0')}.mp3` : '')}</div>`,
          )
          .join('')}</div>`;
        const dau = `<h3 lang="fr">${typo(d.t)}</h3><p class="vi" style="margin:4px 0 0">${esc(d.vi)} · ${typeof d.p === 'number' ? 'sách tr. ' + d.p : esc(d.p)}</p>${d.anh ? `<img class="ed-anh" src="${anhF(b, d.anh)}" alt="">` : ''}`;
        const hoi = d.q.map((_, i) => oQ(d.id + i)).join('');
        return nghe
          ? noi('Nghe hai lần rồi trả lời. Khó quá thì mở lời thoại.') +
              the(dau + track(d.cd ? cdFile(d.cd) : caFile(d.ca), d.cd ? `CD ${d.cd}` : `CD sách bài tập ${d.ca}`) + hoi) +
              mo('Xem lời thoại, nghe từng câu', loi)
          : noi('Đọc rồi trả lời.') + the(dau + loi) + the(hoi);
      },
      gram: () => {
        return (c.gt != null ? the(`<h3>${esc(b.gt[c.gt].t)}</h3>${the1(b.gt[c.gt].l)}`) : '') + (c.gram || []).map((n) => b.gram[n]).map((g) => the(`<h3 lang="fr">${typo(g.n)}</h3><p class="vi" style="margin:4px 0 0">${esc(g.vi)}</p>${bang(g.tb)}
          <ul>${g.p.map((x) => `<li>${typo(x)}</li>`).join('')}</ul>
          ${g.ex.map(([f, v]) => `<div class="row"><div>${frT(f)}<div class="vi vi-t">${esc(v)}</div></div>${say(f)}</div>`).join('')}
          ${g.cd ? track(cdFile(g.cd), `CD ${g.cd}: nghe từng cặp nam, nữ`) : ''}
          <div class="ed-loi"><div>❌ <s lang="fr">${typo(g.loi[0])}</s></div><div>✅ <b lang="fr">${typo(g.loi[1])}</b></div><small>${esc(g.loi[2])}</small></div>`)).join('');
      },
      phon: () => {
        const p = b.phon[c.phon];
        return (
          the(`<h3>${esc(p.t)}</h3><p style="margin-top:8px">${esc(p.p)}</p>${p.l.map(([f, v, cd]) => `<div style="margin-top:14px">${frT(f)}<div class="vi">${esc(v)}</div>${cd ? track(cdFile(cd), `CD ${cd}`) : ''}</div>`).join('')}`) +
          (c.vh ? the(`<h3>${esc(b.vh.t)}</h3>${b.vh.l.map(([x, f, v]) => `<div class="ed-vh"><b lang="fr">${typo(x)}</b><p lang="fr">${typo(f)}</p><p class="vi vi-t">${esc(v)}</p></div>`).join('')}`) : '') +
          (c.ess ? VIEWS.nho() : '')
        );
      },
      nho: () => the(`<h3>Cần nhớ</h3><ul style="margin-top:8px">${b.ess.map((x) => `<li>${typo(x)}</li>`).join('')}</ul>`),
      luyen: () => {
        if (!run) {
          const ids = Object.keys(bo[B[buoc][0]]),
            i = ids.findIndex((id) => !daLam(st, id));
          run = { ids, i: i < 0 ? ids.length : i };
        }
        return chayCau();
      },
      sach: () => VIEWS.luyen(),
      ktra: () => VIEWS.luyen(),
    };
    const tatCaSai = () => Object.keys(Q).filter((id) => daLam(st, id) && !st[id].ok);
    function chayCau() {
      const { ids, i } = run;
      if (i < ids.length) {
        const q = Q[ids[i]];
        return the(
          `<div class="ed-dem"><span>Câu ${i + 1}/${ids.length}</span><div class="prog-track"><div class="prog-fill" style="width:${(i / ids.length) * 100}%"></div></div></div>${q.cd ? track(cdFile(q.cd), `CD ${q.cd}`) : q.ca ? track(caFile(q.ca), `CD sách bài tập ${q.ca}`) : ''}${oQ(ids[i])}`,
        );
      }
      const sai = ids.filter((id) => !st[id]?.ok);
      /* bước nào còn câu chưa làm thì nhắc, chặng cuối nhắc thêm câu sai của cả bài */
      const sot = B.map(([x, ten, id], j) => [j, ten, x === 'doc' ? Object.keys(bo.doc).filter((q) => q.startsWith(id)) : bo[x] ? Object.keys(bo[x]) : []])
        .map(([j, ten, l]) => [j, ten, l.filter((q) => !daLam(st, q)).length])
        .filter((x) => x[2] && x[0] < buoc);
      const saiHet = k === b.chang.length && buoc === B.length - 1 ? tatCaSai().filter((id) => !ids.includes(id)).length : 0;
      /* bài kiểm tra tính điểm theo từng ô như sách giáo viên */
      const kt = B[buoc][0] === 'ktra',
        o = (id) => Q[id].d.length;
      const diem = kt ? ids.reduce((s, id) => s + (st[id]?.ok ? o(id) : st[id]?.raw ? o(id) - st[id].sai : 0), 0) : ids.length - sai.length,
        tong = kt ? ids.reduce((s, id) => s + o(id), 0) : ids.length;
      return the(
        `<div class="ed-ket"><b>${diem}/${tong}</b><p>${sai.length ? 'Làm lại câu sai để nhớ chắc hơn.' : 'Đúng hết rồi!'}</p><div class="chips">${sot.map(([j, ten, n]) => `<button type="button" class="chip" data-ve="${j}">${esc(ten)}: còn ${n} câu</button>`).join('')}${saiHet ? `<button type="button" class="chip" data-het1>Làm lại ${saiHet} câu sai của cả bài</button>` : ''}${sai.length ? `<button type="button" class="chip" data-lai>Làm lại ${sai.length} câu sai</button>` : ''}<button type="button" class="chip" data-het>Làm lại từ đầu</button></div></div>`,
      );
    }

    /* chỉ vẽ lại đúng câu vừa làm để không mất chữ đang gõ ở câu khác */
    function drawQ(el) {
      const id = el.dataset.q,
        q = Q[id],
        r = st[id],
        xong = daLam(st, id);
      let h = `<p class="q">${typo(q.q || 'Câu này có một chỗ sai. Bấm vào chỗ đó.')}</p>`;
      if (q.noi) h += `<div class="ed-ngh">${say(q.noi, 'Nghe')}</div>`;
      if (q.anh) h += `<img class="ed-anh" src="${anhF(b, q.anh)}" alt="">`;
      if (q.nghe) {
        const [bd, so] = q.nghe.split('-');
        h += `<div class="ed-ngh">${say(b.docs.find((x) => x.id === bd).l[so - 1][1], 'Nghe', '', `audio/edito/${b.ma}-${q.nghe}.mp3`)}</div>`;
      }
      if (q.k === 'chon')
        h += `<div class="opts">${q.o.map((o, j) => `<button type="button" class="opt ${xong ? (j === q.a ? 'yes' : j === r.val ? 'no' : '') : ''}" data-ch="${j}"${xong ? ' disabled' : ''}>${typo(o)}</button>`).join('')}</div>`;
      else if (q.k === 'dien')
        h += `<div class="btn-row" style="margin-top:6px"><input class="ed-inp" lang="fr" autocapitalize="off" autocomplete="off" spellcheck="false" aria-label="Đáp án" placeholder="Gõ đáp án" value="${esc(xong ? r.raw : '')}"${xong ? ' disabled' : ''}><button type="button" class="chip" data-cham${xong ? ' disabled' : ''}>Chấm</button></div>${xong ? '' : phim()}`;
      else if (q.k === 'loi')
        h += `<div class="chips ed-loi2" lang="fr">${q.o.map((o, j) => `<button type="button" class="chip ${xong ? (j === q.a ? 'sai' : j === r.val ? 'mo' : '') : ''}" data-ch="${j}"${xong ? ' disabled' : ''}>${typo(o)}</button>`).join('')}</div>`;
      else if (q.k === 'ghep') {
        /* cột phải xoay vòng để không nằm thẳng hàng với cột trái */
        const n = q.cap.length,
          roi = xong ? q.cap.map((_, j) => j) : r?.roi || [],
          nut = (cot, j) =>
            `<button type="button" data-g="${cot}${j}" class="${roi.includes(j) ? 'xong' : el.chon === cot + j ? 'chon' : ''}"${roi.includes(j) ? ' disabled' : ''}>${typo(q.cap[j][cot === 't' ? 0 : 1])}</button>`;
        h += `<div class="ed-ghep"><div lang="fr">${q.cap.map((_, j) => nut('t', j)).join('')}</div><div>${q.cap.map((_, j) => nut('p', n % 2 ? (j * 2 + 1) % n : (j + n / 2) % n)).join('')}</div></div>`;
      } else if (q.k === 'nhom') {
        const tra = r?.tra || [],
          i = tra.length;
        h += `${xong ? '' : `<p class="ed-dang"><b lang="fr">${typo(q.o[i][0])}</b><small>${i + 1}/${q.o.length}</small></p>`}<div class="ed-nhom">${q.nhom
          .map(
            (g, j) =>
              `<button type="button" data-n="${j}"${xong ? ' disabled' : ''}><b lang="fr">${typo(g)}</b>${q.o.map((o, x) => (x < i && o[1] === j ? `<span class="${tra[x] === j ? 'ok' : 'sai'}" lang="fr">${tra[x] === j ? '✓' : '✗'} ${typo(o[0])}</span>` : '')).join('')}</button>`,
          )
          .join('')}</div>`;
      } else if (q.k === 'bo') {
        const co = q.d.some((x) => x[3]);
        h += `<div class="ed-bo${co ? ' co-anh' : ''}" lang="fr">${q.d
          .map(([cau, da, , anh], j) => {
            const dung = xong && dungO(q.d[j], r.raw?.[j]),
              o = `<input class="ed-inp" data-o="${j}" autocapitalize="off" autocomplete="off" spellcheck="false" aria-label="Ô ${j + 1}" size="${Math.max(4, da.length + 1)}" value="${esc(r?.raw?.[j] || '')}"${xong ? ` disabled data-kq="${dung ? 'ok' : 'sai'}"` : ''}>`,
              p = cau.split('___');
            return `<div>${anh ? `<img src="${anhF(b, anh)}" alt="">` : ''}<span>${typo(p[0])}${p.length > 1 ? o + typo(p[1]) : '</span><span class="ca-cau">' + o}${xong && !dung ? ` <b class="dap">${typo(da)}</b>${r.raw?.[j] && boDau(r.raw[j]) === boDau(da) ? ' <small lang="vi">sai dấu</small>' : ''}` : ''}</span></div>`;
          })
          .join('')}</div>${xong ? '' : phim() + '<div class="btn-row"><button type="button" class="chip" data-chambo>Chấm cả bài</button></div>'}`;
      } else if (q.k === 'viet')
        h += `<textarea class="ed-inp ed-viet" rows="5" lang="fr" spellcheck="false" aria-label="Bài viết" placeholder="Viết bằng tiếng Pháp">${esc(r?.raw || '')}</textarea>${xong ? `<details class="mini" open><summary>Bài mẫu</summary><div class="row"><div>${frT(q.mau)}<div class="vi vi-t">${esc(q.vi)}</div></div>${say(q.mau)}</div></details>` : phim() + `<div class="btn-row"><button type="button" class="chip" data-viet>Viết xong, xem bài mẫu</button><small class="ed-sotu">${soTu(r?.raw)}</small></div>`}`;
      else if (q.k === 'tim') {
        const thay = xong ? q.tu.map((_, j) => j) : r?.thay || [],
          o = new Set(thay.flatMap((j) => oChu(q.luoi, q.tu[j])));
        h += `<div class="ed-luoi" style="--n:${q.luoi[0].length}">${q.luoi.map((d, y) => [...d].map((x, i) => `<button type="button" data-l="${y},${i}" class="${o.has(`${y},${i}`) ? 'xong' : el.chon === `${y},${i}` ? 'chon' : ''}"${xong ? ' disabled' : ''}>${x}</button>`).join('')).join('')}</div><p class="ed-tu" lang="fr">${q.tu.map((x, j) => (thay.includes(j) ? `<s>${esc(x)}</s>` : `<span>${esc(x)}</span>`)).join(' ')}</p>`;
      } else if (q.k === 'ochu') h += '<div data-oc1></div>';
      else if (q.k === 'noi')
        h += `<details class="mini"><summary>Xem câu mẫu</summary><div class="row"><div>${frT(q.mau)}<div class="vi vi-t">${esc(q.vi)}</div></div>${say(q.mau)}</div></details>${xong ? '' : '<div class="btn-row"><button type="button" class="chip" data-noi>Mình đã nói xong</button></div>'}`;
      else {
        const put = r?.put || [];
        h += `<div class="ed-xep-box" lang="fr">${put.length ? put.map((j) => `<span class="ed-pill">${typo(q.o[j])}</span>`).join('') : '<span class="vi" lang="vi">Bấm các mảnh theo đúng thứ tự</span>'}</div>
          <div class="chips" style="margin-top:8px">${q.o.map((o, j) => `<button type="button" class="chip" lang="fr" data-x="${j}"${xong || put.includes(j) ? ' disabled' : ''}>${typo(o)}</button>`).join('')}${!xong && put.length ? '<button type="button" class="link" data-xoa>Xếp lại</button>' : ''}</div>`;
      }
      if (xong) {
        /* câu không lấy từ sách thì ghi rõ là bổ sung */
        const nguon = q.src ? esc(q.src) : q.c ? (q.nghe ? 'Câu trong CD' : 'Bổ sung') : '';
        const da = { dien: q.a, xep: q.s, loi: q.sua }[q.k];
        const dung = !da || (r.ok && q.k !== 'loi') ? '' : `Đáp án: <b lang="fr">${typo(da)}</b>${/[.?!]$/.test(da) ? '' : '.'} `;
        const thieuDau = !r.ok && q.k === 'dien' && boDau(r.raw) === boDau(q.a) ? 'Đúng chữ nhưng sai dấu. ' : '';
        h += `<p class="ed-kq ${r.ok ? 'ok' : 'sai'}">${r.ok ? '✅ ' : '❌ '}${thieuDau}${r.sai ? (q.k === 'bo' ? `Sai ${r.sai}/${q.d.length} ô. ` : `Nhầm ${r.sai} lần. `) : ''}${dung}${typo(q.k === 'noi' ? 'Nói lại vài lần cho trôi chảy nhé.' : q.k === 'viet' ? 'So với bài mẫu rồi sửa lại bài của bạn.' : q.w)}${nguon ? ` <small>(${nguon})</small>` : ''}</p>`;
      }
      el.innerHTML = h;
      if (q.k === 'ochu')
        window.GAME_VUI.oChu(el.querySelector('[data-oc1]'), q, {
          cu: r?.o ? r : null,
          xong,
          luuO: (x) => {
            st[id] = x;
            saveBt();
          },
          noi: (s) => api.speak(s).catch(() => {}),
          hetTro: () => ghi(el, { ok: true }),
        });
    }
    function ghi(el, v) {
      st[el.dataset.q] = v;
      saveBt();
      drawQ(el);
      veChan();
    }
    const cham = (el) => {
      const q = Q[el.dataset.q],
        raw = el.querySelector('input').value.trim();
      if (raw) ghi(el, { raw, ok: [q.a, ...(q.alt || [])].some((a) => chuan(a) === chuan(raw)) });
    };
    const xoaCau = (ids) => {
      ids.forEach((id) => delete st[id]);
      saveBt();
      run = { ids, i: 0 };
      draw();
    };
    /* nhớ ô đang gõ để phím dấu chèn đúng chỗ, không làm mất con trỏ */
    let oCuoi = null;
    body.addEventListener('focusin', (e) => e.target.matches('.ed-inp') && (oCuoi = e.target));
    body.onpointerdown = (e) => e.target.closest('[data-dau]') && e.preventDefault();
    body.onmousedown = body.onpointerdown;
    body.onclick = (e) => {
      const btn = e.target.closest('button');
      if (!btn) return;
      if ('the' in btn.dataset) return btn.setAttribute('aria-expanded', 'true');
      if (btn.dataset.ve) return denBuoc(+btn.dataset.ve);
      if ('lai' in btn.dataset) return xoaCau(run.ids.filter((id) => daLam(st, id) && !st[id].ok));
      if ('het1' in btn.dataset) return xoaCau(tatCaSai());
      if ('het' in btn.dataset) return xoaCau(Object.keys(bo[B[buoc][0]]));
      const el = btn.closest('[data-q]');
      if (!el) return;
      if (btn.dataset.dau) {
        const o = [document.activeElement, oCuoi].find((x) => x?.matches('.ed-inp') && el.contains(x)) || el.querySelector('.ed-inp');
        o.focus();
        o.setRangeText(btn.dataset.dau, o.selectionStart, o.selectionEnd, 'end');
        return o.dispatchEvent(new Event('input', { bubbles: true }));
      }
      const id = el.dataset.q,
        q = Q[id];
      if ('chambo' in btn.dataset) {
        const raw = [...el.querySelectorAll('[data-o]')].map((x) => x.value.trim());
        if (!raw.some(Boolean)) return;
        const sai = q.d.filter((x, i) => !dungO(x, raw[i])).length;
        ghi(el, { raw, sai, ok: !sai });
      } else if ('viet' in btn.dataset) {
        const raw = el.querySelector('textarea').value.trim();
        if (raw) ghi(el, { raw, ok: true });
      } else if (btn.dataset.l) {
        const cu = el.chon,
          moi = btn.dataset.l;
        if (!cu || cu === moi) {
          el.chon = cu ? '' : moi;
          return drawQ(el);
        }
        el.chon = '';
        const thay = [...(st[id]?.thay || [])],
          j = q.tu.findIndex((x) => {
            const o = oChu(q.luoi, x);
            return (o[0] === cu && o.at(-1) === moi) || (o[0] === moi && o.at(-1) === cu);
          });
        if (j >= 0 && !thay.includes(j)) thay.push(j);
        ghi(el, thay.length < q.tu.length ? { thay } : { ok: true });
      } else if (btn.dataset.g) {
        const [cot, j] = [btn.dataset.g[0], +btn.dataset.g.slice(1)],
          cu = el.chon;
        if (!cu || cu[0] === cot) {
          el.chon = btn.dataset.g;
          return drawQ(el);
        }
        el.chon = '';
        const roi = [...(st[id]?.roi || [])],
          sai = st[id]?.sai || 0;
        if (+cu.slice(1) !== j) {
          st[id] = { roi, sai: sai + 1 };
          saveBt();
          drawQ(el);
          el.querySelectorAll(`[data-g="${cu}"],[data-g="${cot}${j}"]`).forEach((x) => x.classList.add('lech'));
          return;
        }
        roi.push(j);
        ghi(el, roi.length < q.cap.length ? { roi, sai } : { sai, ok: sai < 2 });
      } else if (btn.dataset.n != null) {
        const tra = [...(st[id]?.tra || []), +btn.dataset.n],
          sai = tra.filter((x, i) => x !== q.o[i][1]).length;
        ghi(el, tra.length < q.o.length ? { tra } : { tra, sai, ok: !sai });
      } else if ('noi' in btn.dataset) ghi(el, { ok: true });
      else if (btn.dataset.ch != null) ghi(el, { val: +btn.dataset.ch, ok: +btn.dataset.ch === q.a });
      else if ('cham' in btn.dataset) cham(el);
      else if ('xoa' in btn.dataset) {
        delete st[id];
        saveBt();
        drawQ(el);
      } else if (btn.dataset.x != null) {
        const put = [...(st[id]?.put || []), +btn.dataset.x];
        ghi(el, put.length < q.o.length ? { put } : { put, ok: chuan(put.map((j) => q.o[j]).join(' ')) === chuan(q.s) });
      }
    };
    body.onkeydown = (e) => {
      if (e.key !== 'Enter' || !e.target.matches('input.ed-inp')) return;
      const el = e.target.closest('[data-q]');
      if (e.target.dataset.o == null) return cham(el);
      /* bài nhiều ô: Enter nhảy sang ô kế, ô cuối thì chấm */
      const ke = el.querySelector(`[data-o="${+e.target.dataset.o + 1}"]`);
      ke ? ke.focus() : el.querySelector('[data-chambo]').click();
    };
    /* giữ chữ đang gõ dở khi tải lại trang */
    body.oninput = (e) => {
      const el = e.target.closest('[data-q]'),
        id = el?.dataset.q;
      if (!id) return;
      if (e.target.matches('textarea')) {
        st[id] = { ...st[id], raw: e.target.value };
        const dem = el.querySelector('.ed-sotu');
        if (dem) dem.textContent = soTu(e.target.value);
      }
      else if (e.target.dataset.o != null) st[id] = { raw: [...el.querySelectorAll('[data-o]')].map((x) => x.value) };
      else return;
      saveBt();
    };
    /* mở một file nghe thì dừng các file khác */
    body.addEventListener('play', (e) => body.querySelectorAll('audio').forEach((a) => a !== e.target && a.pause()), true);

    /* chân trang: luôn chỉ có một việc tiếp theo */
    function veChan() {
      const giua = run && run.i < run.ids.length,
        cuoi = buoc === B.length - 1;
      const lui = `<button type="button" class="chip" data-di="-1">‹ Quay lại</button>`;
      let tiep;
      if (giua) tiep = daLam(st, run.ids[run.i]) ? `<button type="button" class="go" data-cau>${run.i < run.ids.length - 1 ? 'Câu tiếp ›' : 'Xem kết quả ›'}</button>` : '';
      else if (!cuoi) tiep = `<button type="button" class="go" data-di="1">Tiếp: ${esc(B[buoc + 1][1])} ›</button>`;
      else if (k < b.chang.length) tiep = `<a class="go" href="#edito-${u.n}-${k + 1}">Sang chặng ${k + 1}: ${esc(b.chang[k].t)} ›</a>`;
      else tiep = `<a class="go" href="#edito-${u.n}">Xong, về các chặng ›</a>`;
      chan.innerHTML = (buoc ? lui : '') + tiep;
    }
    const denBuoc = (i) => {
      buoc = i;
      run = null;
      draw();
      scrollTo(0, 0);
    };
    chan.onclick = (e) => {
      const x = e.target.closest('button');
      if (!x) return;
      if (x.dataset.di) return denBuoc(buoc + +x.dataset.di);
      run.i++;
      draw();
    };
    nav.onclick = (e) => {
      const x = e.target.closest('[data-b]');
      if (x) denBuoc(+x.dataset.b);
    };
    function draw() {
      nav.querySelectorAll('button').forEach((x, i) => {
        x.classList.toggle('qua', i < buoc);
        i === buoc ? x.setAttribute('aria-current', 'step') : x.removeAttribute('aria-current');
      });
      body.className = showVi ? '' : 'novi';
      body.innerHTML = VIEWS[B[buoc][0]]();
      body.querySelectorAll('[data-q]').forEach(drawQ);
      veChan();
    }
    document.getElementById('ed-tvi').onclick = (e) => {
      showVi = !showVi;
      e.currentTarget.setAttribute('aria-pressed', showVi);
      body.classList.toggle('novi', !showVi);
    };
    draw();
  }

  function unit(appEl, n, api, keepStep) {
    const u = EDITO_UNITS.find((x) => x.n === n);
    if (!u) return index(appEl);
    if (BAI[n]) return bai(appEl, u, api, keepStep || 0);    if (!keepStep) {
      curStep = 'plan';
      fcIdx = 0;
      fcFlip = false;
    }
    const { speak, say, iconSay, slowOn } = api;
    const STEPS = [
      ['plan', '1. Kế hoạch & CD'],
      ['vocab', `2. Từ vựng (${u.v.length})`],
      ['dl', '3. Bài khóa'],
      ['gram', `4. Ngữ pháp (${u.gr.length})`],
      ['phon', '5. Âm & Văn hoá'],
      ['quiz', `6. Bài tập (${u.qz.length})`],
    ];
    appEl.innerHTML = `
      <div class="lbar">
        <a class="link back" href="#giao-trinh">‹ Mục lục ÉDITO A1</a>
        <div class="chips">
          <button class="chip" id="ed-tvi" aria-pressed="${showVi}">Tiếng Việt</button>
          <button class="chip" data-do="slow" aria-pressed="${slowOn}">Chậm</button>
        </div>
      </div>
      <div class="ttl">
        <p class="kick">Tuần ${u.n} (${esc(u.d)})</p>
        <h2 lang="fr">${esc(u.u)}: ${esc(u.t)}</h2>
        <p class="vi">${esc(u.vi)}</p>
      </div>
      <nav class="ed-step-nav" id="ed-nav">${STEPS.map(([k, lbl]) => `<button type="button" data-st="${k}"${k === curStep ? ' aria-current="step"' : ''}>${lbl}</button>`).join('')}</nav>
      <div id="ed-body" class="${showVi ? '' : 'novi'}"></div>`;

    document.getElementById('ed-tvi').onclick = () => {
      showVi = !showVi;
      unit(appEl, n, api, true);
    };
    document.getElementById('ed-nav').onclick = (e) => {
      const b = e.target.closest('[data-st]');
      if (!b) return;
      curStep = b.dataset.st;
      fcIdx = 0;
      fcFlip = false;
      unit(appEl, n, api, true);
    };

    const body = document.getElementById('ed-body');
    const cleanSpeak = (w) => w.split('/')[0].replace(/\s*\([mf]\)/g, '').trim();

    if (curStep === 'plan') {
      body.innerHTML = `
        <section class="card">
          <h3>🎯 Mục tiêu bài học</h3>
          <ul style="margin-top:8px">${u.goal.map((g) => `<li>${esc(g)}</li>`).join('')}</ul>
        </section>
        <section class="card">
          <h3>📅 Kế hoạch 6 ngày (60 phút/ngày)</h3>
          <div style="margin-top:6px">${u.days
            .map((d, i) => {
              const k = `${u.n}-${i}`;
              return `<label class="ed-day"><input type="checkbox" data-dk="${k}"${done[k] ? ' checked' : ''}><div><b>Ngày ${i + 1}</b><span>• 30p đầu: ${esc(d[0])}</span><span>• 30p sau: ${esc(d[1])}</span></div></label>`;
            })
            .join('')}</div>
        </section>
        <section class="card">
          <h3>🎧 File nghe CD giáo trình (Tuần ${u.n})</h3>
          <div id="ed-aud-mount" style="margin-top:8px"></div>
        </section>
        ${u.web?.length ? `<section class="card"><h3>🔗 Bài bổ sung trên Kiến Học French</h3><div class="chips" style="margin-top:10px">${u.web.map(([lbl, href]) => `<a class="chip" href="${href}">${esc(lbl)} ›</a>`).join('')}</div></section>` : ''}`;
      body.querySelectorAll('[data-dk]').forEach((cb) => {
        cb.onchange = () => {
          done[cb.dataset.dk] = cb.checked;
          saveDone();
        };
      });
      mountAudioBox(u.n, document.getElementById('ed-aud-mount'));
    } else if (curStep === 'vocab') {
      const it = u.v[fcIdx % u.v.length];
      const extraVoc = (typeof VOCAB_A1 !== 'undefined' ? VOCAB_A1 : []).filter((x) => x.u === u.n && !x.core);
      const totalUnitVoc = u.v.length + extraVoc.length;
      const gTag = (g) => (g === 'm' ? '<span class="g-tag" style="background:var(--pale);color:var(--fill)">♂ đực (le/un)</span>' : g === 'f' ? '<span class="g-tag" style="background:#fde8e4;color:var(--act)">♀ cái (la/une)</span>' : g === 'pl' ? '<span class="g-tag">số nhiều</span>' : '');
      body.innerHTML = `
        <section class="card ed-fc-wrap">
          <p class="kick">Lật thẻ nhanh · Thẻ ${(fcIdx % u.v.length) + 1} / ${u.v.length} (Tổng ${totalUnitVoc} từ trong bài)</p>
          <div class="fc" style="margin-top:8px">
            <span class="g-tag">${esc(it.pos)}</span>
            <span class="fr" lang="fr" style="font-size:24px">${esc(it.w)}</span>
            ${say(cleanSpeak(it.w))}
            ${fcFlip ? `<hr><span class="m">${esc(it.vi)}</span><small style="display:block;margin-top:6px">${esc(it.use)}</small>` : ''}
          </div>
          <div class="two" style="margin-top:12px">
            <button type="button" class="chip" id="ed-fc-flip" aria-pressed="${!fcFlip}">${fcFlip ? 'Úp thẻ' : 'Lật xem nghĩa'}</button>
            <button type="button" class="chip" id="ed-fc-next">Thẻ tiếp ›</button>
          </div>
          <div class="btn-row" style="margin-top:10px;justify-content:center">
            <a class="chip" href="#the-tu">🃏 Luyện Flashcard SRS &amp; giống le/la (${totalUnitVoc} từ bài này) ›</a>
          </div>
        </section>
        ${u.v
          .map(
            (v, idx) => `<section class="card ed-vcard">
              <div class="ed-vhead">
                <div><span class="g-tag">${idx + 1}. ${esc(v.pos)}</span><b class="fr" lang="fr" style="font-size:19px">${esc(v.w)}</b><div class="vi-t" style="font-weight:600;margin-top:2px">${esc(v.vi)}</div></div>
                ${say(cleanSpeak(v.w))}
              </div>
              <p class="ed-vuse">📌 ${esc(v.use)}</p>
              <p class="ed-vcol"><b>Cụm đi kèm:</b> <span lang="fr">${esc(v.col)}</span></p>
              <div class="row" style="margin-top:6px"><div><span class="fr" lang="fr">${esc(v.ex[0])}</span><div class="vi vi-t">${esc(v.ex[1])}</div></div>${say(v.ex[0])}</div>
            </section>`,
          )
          .join('')}
        ${extraVoc.length ? `<section class="card">
          <p class="kick">Mở rộng chuẩn A1 · +${extraVoc.length} từ cùng chủ đề ${esc(u.u)}</p>
          <p class="vi" style="margin:4px 0 10px;font-size:13.5px">Bấm loa để nghe phát âm. Toàn bộ từ này đã được nạp sẵn vào <b>Flashcard SRS &amp; Luyện giống le/la</b>.</p>
          ${extraVoc
            .map(
              (x) => `<div class="row"><div>${gTag(x.g)}<span class="fr" lang="fr">${esc(x.w)}</span> — <b>${esc(x.vi)}</b>${x.ex ? `<div class="vi vi-t" style="margin-top:2px"><span lang="fr">${esc(x.ex)}</span>${x.ev ? ` · ${esc(x.ev)}` : ''}</div>` : ''}</div>${say(cleanSpeak(x.w))}</div>`,
            )
            .join('')}
        </section>` : ''}`;
      document.getElementById('ed-fc-flip').onclick = () => {
        fcFlip = !fcFlip;
        unit(appEl, n, api, true);
      };
      document.getElementById('ed-fc-next').onclick = () => {
        fcIdx = (fcIdx + 1) % u.v.length;
        fcFlip = false;
        unit(appEl, n, api, true);
      };
    } else if (curStep === 'dl') {
      body.innerHTML = `
        <section class="card">
          <p class="kick">Bài khóa gốc · ${esc(u.u)} (ÉDITO A1)</p>
          <p class="vi" style="margin:6px 0 12px">${esc(u.scene)}</p>
          <div class="btn-row" style="margin:0 0 12px"><button type="button" class="go" id="ed-play-dl" style="margin:0">${iconSay} Nghe cả bài khóa</button></div>
          ${u.dl
            .map(
              ([who, frT, viT]) =>
                `<div class="dl"><div><span class="who">${esc(who)}</span><span class="fr" lang="fr">${esc(frT)}</span><p class="vi vi-t">${esc(viT)}</p></div>${say(frT, '', who)}</div>`,
            )
            .join('')}
        </section>
        <section class="card">
          <h3>✨ Mẫu câu giao tiếp trọng tâm</h3>
          ${u.s.map(([frT, viT]) => `<div class="row"><div><span class="fr" lang="fr">${esc(frT)}</span><div class="vi vi-t">${esc(viT)}</div></div>${say(frT)}</div>`).join('')}
        </section>`;
      document.getElementById('ed-play-dl').onclick = async () => {
        for (const row of u.dl) {
          try {
            await speak(row[1], { who: row[0] });
          } catch {}
        }
      };
    } else if (curStep === 'gram') {
      body.innerHTML =
        u.gr
          .map(
            (g, i) => `<section class="card">
              <h3>${i + 1}. ${esc(g.n)}</h3>
              <div class="ed-fm">📐 ${esc(g.fm)}</div>
              <p style="margin-top:8px">${esc(g.p)}</p>
              ${(g.ex || []).map(([frT, viT]) => `<div class="row"><div><span class="fr" lang="fr">${esc(frT)}</span><div class="vi vi-t">${esc(viT)}</div></div>${say(frT)}</div>`).join('')}
              ${g.pr ? `<details class="mini" style="margin-top:10px"><summary>✍️ Thực hành ngay: ${esc(g.pr[0])}</summary><div style="padding-top:8px"><b>Đáp án:</b> <span class="fr" lang="fr">${esc(g.pr[1])}</span></div></details>` : ''}
            </section>`,
          )
          .join('') +
        `<section class="card"><a class="lesson" href="#ngu-phap"><div><b>Tra bảng 10 động từ cốt lõi &amp; 61 điểm Ngữ pháp A1</b><span>Mở bảng tra nhanh</span></div>›</a></section>`;
    } else if (curStep === 'phon') {
      body.innerHTML = `
        <section class="card">
          <h3>🗣️ Phonétique — Phát âm trọng tâm</h3>
          <p style="margin-top:8px">${esc(u.phon)}</p>
          <div class="btn-row"><a class="chip" href="#phat-am">Mở bảng âm IPA (có 231 file MP3 chuẩn Paris) ›</a></div>
        </section>
        <section class="card">
          <h3>🇫🇷 Civilisation — Góc văn hoá Pháp</h3>
          <div class="ed-civ">${esc(u.civ)}</div>
        </section>`;
    } else if (curStep === 'quiz') {
      const sk = 'u' + u.n;
      qState[sk] ||= { ans: {}, put: {} };
      const st = qState[sk];
      const total = u.qz.length;
      const right = u.qz.filter((q, i) => st.ans[i]?.ok).length;
      const doneAll = Object.keys(st.ans).length === total;
      body.innerHTML = `
        <section class="card">
          <h3>✅ Bài tập tự chấm (3 dạng)</h3>
          ${u.qz
            .map((q, i) => {
              const res = st.ans[i];
              if (q.k === 'chon') {
                return `<div class="ed-q">
                  <p class="q">${i + 1}. ${esc(q.q)}</p>
                  <div class="opts">${q.o.map((o, j) => `<button type="button" class="opt ${res ? (j === q.a ? 'yes' : j === res.val ? 'no' : '') : ''}" data-qch="${i},${j}">${esc(o)}</button>`).join('')}</div>
                  ${res ? `<p class="vi" style="margin-top:6px">${res.ok ? '✅ ' : '❌ '}${esc(q.w)}</p>` : ''}
                </div>`;
              }
              if (q.k === 'dien') {
                return `<div class="ed-q">
                  <p class="q">${i + 1}. ${esc(q.q)}</p>
                  <div class="btn-row" style="margin-top:6px"><input class="ed-inp" id="ed-in-${i}" value="${esc(res?.raw || '')}" placeholder="Gõ đáp án tiếng Pháp…" ${res ? 'disabled' : ''}><button type="button" class="chip" data-qd="${i}" ${res ? 'disabled' : ''}>Chấm</button></div>
                  ${res ? `<p class="vi" style="margin-top:6px">${res.ok ? '✅ Chính xác! ' : `❌ Đáp án đúng: <b>${esc(q.a)}</b>. `}${esc(q.w)}</p>` : ''}
                </div>`;
              }
              /* xep */
              const picked = st.put[i] || [];
              return `<div class="ed-q">
                <p class="q">${i + 1}. ${esc(q.q)}</p>
                <div class="ed-xep-box">${picked.length ? picked.map((idx) => `<span class="ed-pill">${esc(q.o[idx])}</span>`).join(' ') : '<span class="vi">Bấm các mảnh bên dưới theo đúng thứ tự…</span>'}</div>
                <div class="chips" style="margin-top:8px">${q.o.map((w, j) => `<button type="button" class="chip" data-qx="${i},${j}" ${picked.includes(j) || res ? 'disabled' : ''}>${esc(w)}</button>`).join('')}${!res && picked.length ? `<button type="button" class="link" data-qxc="${i}">Xoá xếp lại</button>` : ''}</div>
                ${res ? `<p class="vi" style="margin-top:6px">${res.ok ? '✅ Đúng rồi! ' : `❌ Câu đúng: <b>${esc(q.s)}</b>`}</p>` : ''}
              </div>`;
            })
            .join('')}
          ${doneAll ? `<div class="tip" style="margin-top:16px"><b>Kết quả: ${right} / ${total} câu đúng.</b> ${right === total ? 'Xuất sắc! Bạn đã làm chủ bài này.' : 'Xem lại câu sai rồi bấm Làm lại để nhớ chắc hơn nhé.'}</div>` : ''}
          <div class="btn-row">
            <button type="button" class="chip" id="ed-q-reset">Làm lại bài tập</button>
            ${u.n < EDITO_UNITS.length ? `<a class="go" href="#edito-${u.n + 1}" style="margin:0">Sang Tuần ${u.n + 1} ›</a>` : `<a class="go" href="#luyen-noi" style="margin:0">Thi thử Nói DELF A1 ›</a>`}
          </div>
        </section>
        <section class="card">
          <h3>📋 L’essentiel — Tóm tắt cần nhớ (${esc(u.u)})</h3>
          <ul style="margin-top:8px">${(u.ess || []).map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
        </section>`;

      body.querySelectorAll('[data-qch]').forEach((b) => {
        b.onclick = () => {
          const [qi, qj] = b.dataset.qch.split(',').map(Number);
          if (st.ans[qi]) return;
          st.ans[qi] = { ok: qj === u.qz[qi].a, val: qj };
          unit(appEl, n, api, true);
        };
      });
      body.querySelectorAll('[data-qd]').forEach((b) => {
        b.onclick = () => {
          const qi = +b.dataset.qd,
            val = (document.getElementById('ed-in-' + qi)?.value || '').trim();
          if (!val) return;
          st.ans[qi] = { ok: norm(val) === norm(u.qz[qi].a), raw: val };
          unit(appEl, n, api, true);
        };
      });
      body.querySelectorAll('[data-qx]').forEach((b) => {
        b.onclick = () => {
          const [qi, qj] = b.dataset.qx.split(',').map(Number);
          if (st.ans[qi]) return;
          st.put[qi] = [...(st.put[qi] || []), qj];
          if (st.put[qi].length === u.qz[qi].o.length) {
            const built = st.put[qi].map((x) => u.qz[qi].o[x]).join(' ');
            st.ans[qi] = { ok: norm(built) === norm(u.qz[qi].s) };
          }
          unit(appEl, n, api, true);
        };
      });
      body.querySelectorAll('[data-qxc]').forEach((b) => {
        b.onclick = () => {
          st.put[+b.dataset.qxc] = [];
          unit(appEl, n, api, true);
        };
      });
      document.getElementById('ed-q-reset').onclick = () => {
        qState[sk] = { ans: {}, put: {} };
        unit(appEl, n, api, true);
      };
    }
  }

  function setLevel(lv) {
    if (LEVELS[lv]) {
      curLvl = lv;
      try {
        localStorage.setItem('phap-edito-lvl', curLvl);
      } catch {}
    }
  }
  function getStats(lvl) {
    const lv = lvl && LEVELS[lvl] ? lvl : curLvl;
    const ul = unitsOf(lv);
    const nx = nextSlot(lv);
    return {
      lvl: lv,
      meta: LEVELS[lv],
      levels: LEVELS,
      units: ul,
      done: doneCount(lv),
      total: ul.reduce((s, u) => s + unitTotal(u.n), 0),
      next: nx ? { ...nx, isBai: !!BAI[nx.u.n], stage: BAI[nx.u.n]?.chang[nx.i - 1] || null } : null,
      unitDone: unitDoneCount,
      unitTotal,
      toggleDay: (uN, dayIdx, val) => {
        done[`${uN}-${dayIdx}`] = val;
        saveDone();
      },
      isDayDone: (uN, dayIdx) => !!done[`${uN}-${dayIdx}`],
      reset: () => {
        done = {};
        saveDone();
      },
    };
  }

  window.EDITO_VIEW = { index, unit, getStats, getLevel: () => curLvl, setLevel };
})();
