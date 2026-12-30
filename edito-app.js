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
  const doneCount = () => Object.values(done).filter(Boolean).length;
  const unitDoneCount = (n) => [0, 1, 2, 3, 4, 5].filter((i) => done[`${n}-${i}`]).length;
  function nextSlot() {
    for (const u of EDITO_UNITS) {
      for (let i = 0; i < 6; i++) if (!done[`${u.n}-${i}`]) return { u, day: i + 1 };
    }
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
    el.innerHTML = `<div class="btn-row" style="margin-top:0"><button type="button" class="chip" id="ed-add-aud">＋ Chọn file nghe CD (MP3)</button><a class="chip" href="${EDITO_DRIVE_URL}" target="_blank" rel="noopener">📁 Thư mục sách &amp; CD Drive ↗</a><input type="file" id="ed-aud-in" accept="audio/*,.mp3,.m4a,.wav" multiple hidden></div><p class="note" id="ed-aud-msg" style="margin:6px 0 0"></p><div id="ed-aud-rows" style="margin-top:8px"></div>`;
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
          : '<p class="vi" style="margin:0;font-size:13.5px">Tải file Piste MP3 từ thư mục Drive rồi bấm “＋ Chọn file nghe CD” để nghe ngay trong bài học (lưu sẵn trong trình duyệt này).</p>';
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
    const nDone = doneCount(),
      pct = Math.round((nDone / 84) * 100),
      nx = nextSlot();
    appEl.innerHTML = `
      <div class="ed-hero">
        <p class="kick">GIÁO TRÌNH TƯƠNG TÁC · 14 TUẦN (4/1 – 11/4/2027)</p>
        <h2>Giáo trình ÉDITO A1 (2016) — Song ngữ Pháp – Việt</h2>
        <p>Biên soạn theo chuẩn bài giảng <b>sgk-hsk1</b>: từ vựng kèm cách dùng – cụm đi kèm – ví dụ, bài khóa gốc trích từ sách giáo viên ÉDITO A1, ngữ pháp có công thức &amp; thực hành nhanh, bài tập 3 dạng tự chấm và tổng kết L’essentiel.</p>
        <div class="btn-row">
          ${nx ? `<a class="go" href="#edito-${nx.u.n}" style="margin:0">Học tiếp: Tuần ${nx.u.n} · Ngày ${nx.day}</a>` : `<span class="ed-pill ok">🎉 Đã hoàn thành 84/84 ngày!</span>`}
          <a class="chip" href="${EDITO_DRIVE_URL}" target="_blank" rel="noopener">📁 Sách PDF &amp; CD trên Drive ↗</a>
        </div>
      </div>
      <div class="prog-bar">
        <div class="prog-main">
          <div class="prog-top"><span>Tiến độ ÉDITO A1: ${nDone} / 84 ngày</span><small>${pct}%</small></div>
          <div class="prog-track"><div class="prog-fill" style="width:${pct}%"></div></div>
        </div>
      </div>
      <div class="ed-grid">
        ${EDITO_UNITS.map((u) => {
          const ud = unitDoneCount(u.n),
            fin = ud === 6;
          return `<a class="ed-card${fin ? ' done' : ''}" href="#edito-${u.n}">
            <span class="ed-num">${u.n}</span>
            <div class="ed-info">
              <b lang="fr">${esc(u.u)}: ${esc(u.t)}</b>
              <small>${esc(u.vi)}</small>
              <div class="ed-meta">
                <span class="ed-pill">Trang ${u.p}–${u.pEnd}</span>
                <span class="ed-pill">${u.v.length} từ · ${u.gr.length} ngữ pháp</span>
                <span class="ed-pill${fin ? ' ok' : ''}">${fin ? '✓ Xong 6/6' : `${ud}/6 ngày`}</span>
              </div>
            </div>
          </a>`;
        }).join('')}
      </div>`;
  }

  function unit(appEl, n, api, keepStep) {
    const u = EDITO_UNITS.find((x) => x.n === n);
    if (!u) return index(appEl);
    if (!keepStep) {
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
        <p class="kick">Tuần ${u.n} (${esc(u.d)}) · Sách học viên trang ${u.p}–${u.pEnd} (PDF = trang + 1)</p>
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
      body.innerHTML = `
        <section class="card ed-fc-wrap">
          <p class="kick">Lật thẻ nhanh · Thẻ ${(fcIdx % u.v.length) + 1} / ${u.v.length}</p>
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
          .join('')}`;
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

  window.EDITO_VIEW = { index, unit };
})();
