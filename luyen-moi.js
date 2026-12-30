/* Các mô-đun luyện tập tương tác mới cho Kiến Học French (A1):
   1. #the-tu      — Flashcard SRS (501 từ A1) + Luyện giống danh từ le/la & un/une (306 danh từ)
   2. #luyen-nghe  — Nghe hiểu DELF A1 (CO) 8 bài MP3 thu sẵn, QCM tự chấm, ẩn/hiện transcript
   3. #chia-dong-tu — Chia động từ tương tác 6 nhóm A1 (Trắc nghiệm & Tự gõ + thanh dấu)
   4. #doc-hieu    — 20 bài Đọc hiểu chuẩn DELF A1 (từ data-doc-hieu.js) */
(function () {
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';');
  const norm = (s) =>
    String(s || '')
      .trim()
      .toLowerCase()
      .replace(/[’']/g, "'")
      .replace(/\s+/g, ' ');
  const loadJ = (k, d) => {
    try {
      return JSON.parse(localStorage.getItem(k)) || d;
    } catch {
      return d;
    }
  };
  const saveJ = (k, v) => {
    try {
      localStorage.setItem(k, JSON.stringify(v));
    } catch {}
  };
  const DAY = 864e5;
  const ACCENTS = ['é', 'è', 'ê', 'ë', 'à', 'â', 'ç', 'ù', 'û', 'î', 'ï', 'ô', 'œ', "'"];

  /* ============================================================
     1. FLASHCARD SRS + LUYỆN GIỐNG LE/LA (#the-tu)
     ============================================================ */
  const SRS_KEY = 'phap-srs';
  let srsState = { mode: 'srs', lvl: localStorage.getItem('phap-edito-lvl') || 'A1', unit: 'all', idx: 0, flip: false, gPick: null, gOk: 0, gTot: 0, gIdx: 0 };

  function stripArt(w) {
    return String(w || '')
      .replace(/^(un|une|le|la|du|de la|de l'|l')\s+/i, '')
      .replace(/^l['’]/i, '')
      .trim();
  }

  let _vocCache = null;
  function getAllVocab() {
    if (_vocCache) return _vocCache;
    const base = (typeof VOCAB_A1 !== 'undefined' ? VOCAB_A1 : []).map((x) => ({ ...x, lvl: 'A1' }));
    const seen = new Set(base.map((x) => x.w));
    const BAI = window.EDITO_BAI || {};
    const units = typeof EDITO_UNITS !== 'undefined' ? EDITO_UNITS : [];
    for (const u of units) {
      const lv = u.lvl || 'A1';
      if (lv === 'A1') continue;
      const b = BAI[u.n];
      if (!b || !b.vocab) continue;
      for (const grp of b.vocab) {
        for (const v of grp.l) {
          const raw = v[0];
          const w = raw.replace(/\s*\([mf, ]+\)/g, '').trim();
          if (!w || seen.has(w)) continue;
          seen.add(w);
          let g = '';
          if (/\(m\)/i.test(raw) || /^(le|un)\s+/i.test(w)) g = 'm';
          else if (/\(f\)/i.test(raw) || /^(la|une)\s+/i.test(w)) g = 'f';
          base.push({ w, vi: v[2] || '', ex: v[3] || '', ev: v[4] || '', g, u: u.n, lvl: lv });
        }
      }
    }
    _vocCache = base;
    return base;
  }

  function getDueCount(lvl) {
    const db = loadJ(SRS_KEY, {});
    const now = Date.now();
    const list = getAllVocab().filter((x) => !lvl || x.lvl === lvl);
    return list.filter((x) => {
      const r = db[x.w];
      return !r || r.due <= now;
    }).length;
  }

  function getMasteredCount() {
    const db = loadJ(SRS_KEY, {});
    return Object.values(db).filter((r) => r && r.iv >= 5).length;
  }

  function getTotalVocabCount() {
    return getAllVocab().length;
  }

  function renderFlashcards(appEl, api) {
    const { say, speak } = api;
    const allVoc = getAllVocab();
    const curLv = ['A1', 'A2', 'B1', 'B2'].includes(srsState.lvl) ? srsState.lvl : 'A1';
    const all = allVoc.filter((x) => x.lvl === curLv);
    const db = loadJ(SRS_KEY, {});
    const now = Date.now();

    const pool = srsState.unit === 'all' ? all : all.filter((x) => x.u === +srsState.unit);
    const duePool = pool.filter((x) => !db[x.w] || db[x.w].due <= now);
    const activePool = duePool.length ? duePool : pool;

    const nounPool = pool.filter((x) => (x.g === 'm' || x.g === 'f') && /^(un|une|le|la|du|de la|l'|l’)/i.test(x.w));
    const lvlUnits = (typeof EDITO_UNITS !== 'undefined' ? EDITO_UNITS : []).filter((u) => (u.lvl || 'A1') === curLv);
    const unitOpts = [
      `<option value="all"${srsState.unit === 'all' ? ' selected' : ''}>Tất cả bài ${curLv} (${all.length} từ)</option>`,
      ...lvlUnits.map((u) => {
        const c = all.filter((x) => x.u === u.n).length;
        return `<option value="${u.n}"${String(srsState.unit) === String(u.n) ? ' selected' : ''}>${esc(u.u)}: ${esc(u.t)} (${c} từ)</option>`;
      }),
    ].join('');

    const mastered = pool.filter((x) => db[x.w] && db[x.w].iv >= 5).length;

    let bodyHtml = '';
    if (srsState.mode === 'srs') {
      const card = activePool[srsState.idx % activePool.length];
      const rec = card ? db[card.w] : null;
      const gBadge =
        card && card.g === 'm'
          ? '<span class="g-tag" style="background:var(--pale);color:var(--lav)">♂ Giống đực (le / un)</span>'
          : card && card.g === 'f'
            ? '<span class="g-tag" style="background:#fde8e4;color:var(--act)">♀ Giống cái (la / une)</span>'
            : `<span class="g-tag">Từ / cụm từ ${curLv}</span>`;
      bodyHtml = card
        ? `<section class="card ed-fc-wrap">
            <p class="kick">${duePool.length ? `Cần ôn hôm nay: ${duePool.length} thẻ` : '🎉 Đã ôn hết thẻ đến hạn! Đang ôn lại toàn bộ'} · Đã thuộc: ${mastered}/${pool.length}</p>
            <div class="fc" style="margin-top:10px">
              ${gBadge}
              <span class="fr" lang="fr" style="font-size:26px">${esc(card.w)}</span>
              ${say(card.w)}
              ${
                srsState.flip
                  ? `<hr><span class="m" style="font-size:19px">${esc(card.vi)}</span>${
                      card.ex ? `<p style="margin:8px 0 0"><span lang="fr"><b>${esc(card.ex)}</b></span>${card.ev ? `<br><small>${esc(card.ev)}</small>` : ''}</p>` : ''
                    }${rec ? `<small style="display:block;margin-top:6px;color:var(--soft)">Lần ôn trước: nhắc lại sau ${rec.iv} ngày</small>` : ''}`
                  : `<p class="vi" style="margin:10px 0 0;font-size:13.5px">Tự nhớ nghĩa tiếng Việt và giống của từ, rồi bấm Lật thẻ.</p>`
              }
            </div>
            ${
              !srsState.flip
                ? `<div class="btn-row" style="justify-content:center;margin-top:14px"><button type="button" class="go" id="srs-flip" style="margin:0">Lật xem nghĩa</button></div>`
                : `<div class="three" style="margin-top:14px">
                    <button type="button" class="chip" data-rate="0" style="border-color:var(--act);color:var(--act)">✗ Quên (ôn ngay)</button>
                    <button type="button" class="chip" data-rate="2">△ Tạm nhớ (2 ngày)</button>
                    <button type="button" class="chip" data-rate="6" style="border-color:var(--ok);color:var(--ok)">✓ Thuộc (6+ ngày)</button>
                  </div>`
            }
          </section>`
        : '<section class="card"><p class="note">Không có từ vựng trong mục đã chọn.</p></section>';
    } else {
      const noun = nounPool.length ? nounPool[srsState.gIdx % nounPool.length] : null;
      const bare = noun ? stripArt(noun.w) : '';
      const isVowel = /^[aeiouyhàâéèêëîïôùûœ]/i.test(bare);
      const answered = srsState.gPick !== null;
      const isOk = noun && srsState.gPick === noun.g;
      bodyHtml = noun
        ? `<section class="card ed-fc-wrap">
            <p class="kick">Luyện giống danh từ (le / la · un / une) · Đúng: ${srsState.gOk}/${srsState.gTot} · Kho ${nounPool.length} danh từ ${curLv}</p>
            <div class="fc" style="margin-top:10px">
              <span class="g-tag">Chọn giống đúng cho danh từ sau</span>
              <span class="fr" lang="fr" style="font-size:26px">${answered ? esc(noun.w) : `___ ${esc(bare)}`}</span>
              <span class="m" style="margin-top:4px">${esc(noun.vi)}</span>
              ${answered ? say(noun.w) : ''}
            </div>
            ${
              !answered
                ? `<div class="two" style="margin-top:14px">
                    <button type="button" class="go" data-gpick="m" style="margin:0;background:var(--lav)">♂ Giống đực (un / le${isVowel ? " · l'" : ''})</button>
                    <button type="button" class="go" data-gpick="f" style="margin:0;background:var(--act)">♀ Giống cái (une / la${isVowel ? " · l'" : ''})</button>
                  </div>`
                : `<div class="fb ${isOk ? 'ok' : 'no'}" style="margin-top:12px">
                    <b>${isOk ? '✓ Chính xác!' : '✗ Chưa đúng!'}</b> Đáp án đúng là <b lang="fr">${esc(noun.w)}</b> (${noun.g === 'm' ? 'giống đực — un / le' : 'giống cái — une / la'}).
                  </div>
                  <div class="btn-row" style="justify-content:center;margin-top:12px">
                    <button type="button" class="go" id="g-next" style="margin:0">Danh từ tiếp ›</button>
                  </div>`
            }
          </section>
          <section class="card">
            <h3>💡 Mẹo nhớ nhanh giống danh từ tiếng Pháp</h3>
            <ul style="margin-top:8px">
              <li><b>Thường giống đực (un / le):</b> đuôi <code>-age</code> (le voyage, le fromage), <code>-ment</code> (un appartement, un médicament), <code>-eau</code> (un bureau, un gâteau), <code>-isme</code>, tên ngày/tháng/mùa/ngôn ngữ.</li>
              <li><b>Thường giống cái (une / la):</b> đuôi <code>-tion / -sion</code> (une station, une invitation), <code>-té</code> (la nationalité, la santé), <code>-ette</code> (une baguette, une fourchette), <code>-ie</code> (une boulangerie, une pharmacie).</li>
            </ul>
          </section>`
        : '<section class="card"><p class="note">Không có danh từ giống m/f trong bài này.</p></section>';
    }

    appEl.innerHTML = `
      <div class="bar"><a class="back" href="#luyen-tap">‹ Luyện tập</a><span class="crumb">Flashcard SRS &amp; Giống le/la (${allVoc.length} từ A1–B2)</span></div>
      <section class="card">
        <div class="two" style="margin-bottom:10px">
          <button type="button" class="chip" id="m-srs" aria-pressed="${srsState.mode === 'srs'}">🃏 Flashcard SRS (${all.length})</button>
          <button type="button" class="chip" id="m-gen" aria-pressed="${srsState.mode === 'gen'}">♂♀ Giống le/la (${nounPool.length})</button>
        </div>
        <div class="two">
          <label style="display:block;font-size:13px;font-weight:600;color:var(--soft)">Trình độ
            <select id="srs-lvl" style="margin-top:4px;width:100%;padding:8px 10px;border:1.5px solid var(--rule);border-radius:10px;background:var(--bg);color:var(--ink);font:600 14px inherit">
              ${['A1', 'A2', 'B1', 'B2'].map((lv) => `<option value="${lv}"${lv === curLv ? ' selected' : ''}>ÉDITO ${lv} (${allVoc.filter((x) => x.lvl === lv).length} từ)</option>`).join('')}
            </select>
          </label>
          <label style="display:block;font-size:13px;font-weight:600;color:var(--soft)">Bài học
            <select id="srs-unit" style="margin-top:4px;width:100%;padding:8px 10px;border:1.5px solid var(--rule);border-radius:10px;background:var(--bg);color:var(--ink);font:600 14px inherit">${unitOpts}</select>
          </label>
        </div>
      </section>
      ${bodyHtml}`;

    document.getElementById('srs-lvl').onchange = (e) => {
      srsState.lvl = e.target.value;
      srsState.unit = 'all';
      srsState.idx = 0;
      srsState.flip = false;
      srsState.gIdx = 0;
      srsState.gPick = null;
      renderFlashcards(appEl, api);
    };
    document.getElementById('m-srs').onclick = () => {
      srsState.mode = 'srs';
      srsState.flip = false;
      renderFlashcards(appEl, api);
    };
    document.getElementById('m-gen').onclick = () => {
      srsState.mode = 'gen';
      srsState.gPick = null;
      renderFlashcards(appEl, api);
    };
    document.getElementById('srs-unit').onchange = (e) => {
      srsState.unit = e.target.value;
      srsState.idx = 0;
      srsState.gIdx = 0;
      srsState.flip = false;
      srsState.gPick = null;
      renderFlashcards(appEl, api);
    };

    const flipBtn = document.getElementById('srs-flip');
    if (flipBtn) {
      flipBtn.onclick = () => {
        srsState.flip = true;
        renderFlashcards(appEl, api);
      };
    }
    appEl.querySelectorAll('[data-rate]').forEach((b) => {
      b.onclick = () => {
        const card = activePool[srsState.idx % activePool.length];
        if (card) {
          const r = +b.dataset.rate;
          const prevIv = (db[card.w] && db[card.w].iv) || 1;
          const nextIv = r === 0 ? 0 : r === 2 ? 2 : Math.min(30, Math.max(6, Math.round(prevIv * 2)));
          db[card.w] = { iv: nextIv, due: r === 0 ? now : now + nextIv * DAY, n: ((db[card.w] && db[card.w].n) || 0) + 1 };
          saveJ(SRS_KEY, db);
        }
        srsState.flip = false;
        srsState.idx++;
        renderFlashcards(appEl, api);
      };
    });
    appEl.querySelectorAll('[data-gpick]').forEach((b) => {
      b.onclick = () => {
        const noun = nounPool[srsState.gIdx % nounPool.length];
        srsState.gPick = b.dataset.gpick;
        srsState.gTot++;
        if (noun && srsState.gPick === noun.g) srsState.gOk++;
        if (noun && speak) speak(noun.w);
        renderFlashcards(appEl, api);
      };
    });
    const gNext = document.getElementById('g-next');
    if (gNext) {
      gNext.onclick = () => {
        srsState.gIdx = (srsState.gIdx + 1) % Math.max(1, nounPool.length);
        srsState.gPick = null;
        renderFlashcards(appEl, api);
      };
    }
  }

  /* ============================================================
     2. NGHE HIỂU DELF A1–B2 — CO (#luyen-nghe)
     ============================================================ */
  const CO_KEY = 'phap-nghe';
  let coState = { lvl: localStorage.getItem('phap-edito-lvl') || 'A1', cur: 0, picks: {}, checked: false, showTr: false, plays: 0, slow: false };

  function getAllListening() {
    const a1 = (typeof NGHE_CO_A1 !== 'undefined' ? NGHE_CO_A1 : []).map((x) => ({ ...x, lvl: x.lvl || 'A1' }));
    const ext = (typeof NGHE_CO_MO_RONG !== 'undefined' ? NGHE_CO_MO_RONG : []).map((x) => ({ ...x, lvl: x.lvl || 'A2' }));
    return [...a1, ...ext];
  }

  function renderListening(appEl) {
    const allItems = getAllListening();
    const curLv = ['A1', 'A2', 'B1', 'B2'].includes(coState.lvl) ? coState.lvl : 'A1';
    const items = allItems.filter((x) => x.lvl === curLv);
    const saved = loadJ(CO_KEY, {});
    const curIdx = items.length ? coState.cur % items.length : 0;
    const item = items[curIdx] || allItems[0];
    if (!item) {
      appEl.innerHTML = '<section class="card"><p class="note">Chưa có dữ liệu bài nghe.</p></section>';
      return;
    }
    const doneLvl = items.filter((x) => saved[x.id] != null).length;
    const doneAll = allItems.filter((x) => saved[x.id] != null).length;
    const score = coState.checked ? item.qs.filter((q, i) => coState.picks[i] === q.a).length : 0;

    appEl.innerHTML = `
      <div class="bar"><a class="back" href="#luyen-tap">‹ Luyện tập</a><span class="crumb">Nghe hiểu DELF ${curLv} (CO) · ${doneLvl}/${items.length} bài (Tổng ${doneAll}/${allItems.length})</span></div>
      <section class="card">
        <div class="two">
          <label style="display:block;font-size:13px;font-weight:600;color:var(--soft)">Trình độ
            <select id="co-lvl" style="margin-top:4px;width:100%;padding:8px 10px;border:1.5px solid var(--rule);border-radius:10px;background:var(--bg);color:var(--ink);font:600 14px inherit">
              ${['A1', 'A2', 'B1', 'B2']
                .map((lv) => {
                  const cnt = allItems.filter((x) => x.lvl === lv).length;
                  return `<option value="${lv}"${lv === curLv ? ' selected' : ''}>DELF ${lv} (${cnt} bài MP3)</option>`;
                })
                .join('')}
            </select>
          </label>
          <label style="display:block;font-size:13px;font-weight:600;color:var(--soft)">Chọn bài nghe
            <select id="co-sel" style="margin-top:4px;width:100%;padding:8px 10px;border:1.5px solid var(--rule);border-radius:10px;background:var(--bg);color:var(--ink);font:600 14px inherit">
              ${items
                .map((x, i) => {
                  const sc = saved[x.id];
                  return `<option value="${i}"${i === curIdx ? ' selected' : ''}>Bài ${i + 1}: ${esc(x.title)}${sc != null ? ` (${sc}/${x.qs.length} ✓)` : ''}</option>`;
                })
                .join('')}
            </select>
          </label>
        </div>
      </section>
      <section class="card">
        <p class="kick">${esc(item.part)} · ${esc(item.unit)}</p>
        <h3 style="margin:4px 0 10px">${esc(item.title)}</h3>
        <div style="background:var(--pale);padding:12px 14px;border-radius:12px;margin-bottom:14px">
          <audio id="co-audio" controls preload="metadata" src="${esc(item.audio)}" style="width:100%"></audio>
          <div class="btn-row" style="margin-top:8px;align-items:center">
            <button type="button" class="chip" id="co-slow" aria-pressed="${coState.slow}">${coState.slow ? '🐢 Đang chậm 0.8×' : '⚡ Tốc độ chuẩn 1.0×'}</button>
            <span class="note" id="co-plays" style="margin:0">Số lần nghe: <b>${coState.plays}</b> / 2 (chuẩn DELF nghe 2 lần)</span>
          </div>
        </div>
        ${item.qs
          .map((q, qi) => {
            const p = coState.picks[qi];
            return `<div class="q-item" style="margin-bottom:14px">
              <p style="font-weight:600;margin:0 0 6px">Câu ${qi + 1}. ${esc(q.q)}</p>
              <div class="opts">
                ${q.o
                  .map((opt, oi) => {
                    let cls = 'opt';
                    if (coState.checked) {
                      if (oi === q.a) cls += ' ok';
                      else if (p === oi) cls += ' no';
                    } else if (p === oi) cls += ' sel';
                    return `<button type="button" class="${cls}" data-cq="${qi}" data-coi="${oi}">${String.fromCharCode(65 + oi)}. ${esc(opt)}</button>`;
                  })
                  .join('')}
              </div>
              ${coState.checked ? `<p class="vi" style="margin:6px 0 0;font-size:13.5px;color:${p === q.a ? 'var(--ok)' : 'var(--act)'}">${p === q.a ? '✓' : '✗'} ${esc(q.e)}</p>` : ''}
            </div>`;
          })
          .join('')}
        <div class="btn-row">
          ${!coState.checked ? `<button type="button" class="go" id="co-check" style="margin:0">Chấm điểm (${Object.keys(coState.picks).length}/${item.qs.length})</button>` : `<span class="ed-pill ${score >= 3 ? 'ok' : ''}">Kết quả: ${score} / ${item.qs.length} câu đúng</span><button type="button" class="chip" id="co-retry">Làm lại bài này</button>${curIdx + 1 < items.length ? `<button type="button" class="chip" id="co-next">Bài tiếp ›</button>` : ''}`}
          <button type="button" class="chip" id="co-tr">${coState.showTr ? 'Ẩn lời thoại (Transcript)' : '📄 Hiện lời thoại Pháp – Việt'}</button>
        </div>
        ${
          coState.showTr
            ? `<div style="margin-top:14px;padding:12px 14px;border-radius:12px;border:1.5px solid var(--rule);background:var(--bg)">
                <p class="kick" style="margin-bottom:6px">Lời thoại gốc (Transcript)</p>
                <p lang="fr" style="margin:0 0 8px;line-height:1.65">${esc(item.script)}</p>
                <p class="vi" style="margin:0;line-height:1.6;font-size:14px">${esc(item.vi)}</p>
              </div>`
            : ''
        }
      </section>`;

    const aud = document.getElementById('co-audio');
    if (aud) {
      aud.playbackRate = coState.slow ? 0.8 : 1.0;
      aud.onended = () => {
        coState.plays++;
        const el = document.getElementById('co-plays');
        if (el) el.innerHTML = `Số lần nghe: <b>${coState.plays}</b> / 2 (chuẩn DELF nghe 2 lần)`;
      };
    }
    document.getElementById('co-slow').onclick = () => {
      coState.slow = !coState.slow;
      if (aud) aud.playbackRate = coState.slow ? 0.8 : 1.0;
      const b = document.getElementById('co-slow');
      b.setAttribute('aria-pressed', String(coState.slow));
      b.textContent = coState.slow ? '🐢 Đang chậm 0.8×' : '⚡ Tốc độ chuẩn 1.0×';
    };
    document.getElementById('co-lvl').onchange = (e) => {
      coState = { lvl: e.target.value, cur: 0, picks: {}, checked: false, showTr: false, plays: 0, slow: coState.slow };
      renderListening(appEl);
    };
    document.getElementById('co-sel').onchange = (e) => {
      coState = { lvl: curLv, cur: +e.target.value, picks: {}, checked: false, showTr: false, plays: 0, slow: coState.slow };
      renderListening(appEl);
    };
    appEl.querySelectorAll('[data-cq]').forEach((b) => {
      b.onclick = () => {
        if (coState.checked) return;
        coState.picks[+b.dataset.cq] = +b.dataset.coi;
        renderListening(appEl);
      };
    });
    const chk = document.getElementById('co-check');
    if (chk) {
      chk.onclick = () => {
        coState.checked = true;
        const sc = item.qs.filter((q, i) => coState.picks[i] === q.a).length;
        saved[item.id] = Math.max(saved[item.id] || 0, sc);
        saveJ(CO_KEY, saved);
        renderListening(appEl);
      };
    }
    const ret = document.getElementById('co-retry');
    if (ret) {
      ret.onclick = () => {
        coState.picks = {};
        coState.checked = false;
        renderListening(appEl);
      };
    }
    const nxt = document.getElementById('co-next');
    if (nxt) {
      nxt.onclick = () => {
        coState = { lvl: curLv, cur: (curIdx + 1) % items.length, picks: {}, checked: false, showTr: false, plays: 0, slow: coState.slow };
        renderListening(appEl);
      };
    }
    document.getElementById('co-tr').onclick = () => {
      coState.showTr = !coState.showTr;
      renderListening(appEl);
    };
  }

  /* ============================================================
     3. CHIA ĐỘNG TỪ TƯƠNG TÁC (#chia-dong-tu)
     ============================================================ */
  const CHIA_KEY = 'phap-chia';
  let chState = { group: 'all', mode: 'mcq', idx: 0, ans: null, typed: '' };

  function renderConjugation(appEl, api) {
    const { say, speak } = api;
    const groups = typeof CHIA_GROUPS !== 'undefined' ? CHIA_GROUPS : [];
    const items = typeof CHIA_ITEMS !== 'undefined' ? CHIA_ITEMS : [];
    const stats = loadJ(CHIA_KEY, { ok: 0, tot: 0, streak: 0, best: 0 });

    const pool = chState.group === 'all' ? items : items.filter((x) => x.g === chState.group);
    const cur = pool[chState.idx % pool.length];
    const fullSentence = cur ? `${cur.pre}${cur.ans}${cur.post}` : '';
    const pct = stats.tot ? Math.round((stats.ok / stats.tot) * 100) : 0;

    appEl.innerHTML = `
      <div class="bar"><a class="back" href="#luyen-tap">‹ Luyện tập</a><span class="crumb">Chia động từ A1–B2 · Đúng ${stats.ok}/${stats.tot} (${pct}%)</span></div>
      <section class="card">
        <div class="two" style="margin-bottom:10px">
          <button type="button" class="chip" id="ch-mcq" aria-pressed="${chState.mode === 'mcq'}">⚡ Trắc nghiệm nhanh</button>
          <button type="button" class="chip" id="ch-type" aria-pressed="${chState.mode === 'type'}">⌨️ Tự gõ đáp án</button>
        </div>
        <label style="display:block;font-size:13.5px;font-weight:600;color:var(--soft)">Chọn nhóm động từ &amp; thì:
          <select id="ch-grp" style="margin-top:6px;width:100%;padding:9px 12px;border:1.5px solid var(--rule);border-radius:10px;background:var(--card);color:var(--ink);font:inherit">
            ${groups
              .map((g) => {
                const c = g.id === 'all' ? items.length : items.filter((x) => x.g === g.id).length;
                return `<option value="${g.id}"${chState.group === g.id ? ' selected' : ''}>${esc(g.name)} (${c} câu)</option>`;
              })
              .join('')}
          </select>
        </label>
        <p class="note" style="margin:8px 0 0">Chuỗi đúng hiện tại: <b>${stats.streak}</b> · Kỷ lục: <b>${stats.best}</b></p>
      </section>
      ${
        cur
          ? `<section class="card">
              <p class="kick">Câu ${(chState.idx % pool.length) + 1} / ${pool.length} · Thì: <b>${esc(cur.t)}</b> · Động từ: <b lang="fr">${esc(cur.v)}</b></p>
              <p lang="fr" style="font-size:21px;font-weight:700;margin:10px 0 14px;line-height:1.5">
                ${esc(cur.pre)}<span style="display:inline-block;min-width:90px;padding:2px 10px;border-bottom:2.5px solid var(--fill);color:${chState.ans ? (chState.ans.ok ? 'var(--ok)' : 'var(--act)') : 'var(--fill)'}">${chState.ans ? esc(cur.ans) : '______'}</span>${esc(cur.post)}
              </p>
              ${
                chState.mode === 'mcq'
                  ? `<div class="opts">
                      ${cur.o
                        .map((opt) => {
                          let cls = 'opt';
                          if (chState.ans) {
                            if (norm(opt) === norm(cur.ans)) cls += ' ok';
                            else if (norm(opt) === norm(chState.ans.val)) cls += ' no';
                          }
                          return `<button type="button" class="${cls}" data-copt="${esc(opt)}" lang="fr">${esc(opt)}</button>`;
                        })
                        .join('')}
                    </div>`
                  : `<div>
                      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px">
                        <input id="ch-in" type="text" autocomplete="off" spellcheck="false" lang="fr" placeholder="Gõ dạng chia đúng của ${esc(cur.v)}…" value="${esc(chState.typed)}" style="flex:1;min-width:200px;padding:10px 12px;border:1.5px solid var(--rule);border-radius:10px;background:var(--bg);color:var(--ink);font:inherit" ${chState.ans ? 'disabled' : ''}>
                        ${!chState.ans ? `<button type="button" class="go" id="ch-sub" style="margin:0">Kiểm tra</button>` : ''}
                      </div>
                      <div class="chips" style="margin-bottom:8px">${ACCENTS.map((c) => `<button type="button" class="chip" data-acc="${esc(c)}" style="padding:5px 10px;min-width:34px">${esc(c)}</button>`).join('')}</div>
                    </div>`
              }
              ${
                chState.ans
                  ? `<div class="fb ${chState.ans.ok ? 'ok' : 'no'}" style="margin-top:12px">
                      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px">
                        <div><b>${chState.ans.ok ? '✓ Chính xác!' : `✗ Chưa đúng — Đáp án: ${esc(cur.ans)}`}</b><div style="margin-top:4px">${esc(cur.tip)}</div></div>
                        ${say(fullSentence)}
                      </div>
                    </div>
                    <div class="btn-row" style="margin-top:12px">
                      <button type="button" class="go" id="ch-next" style="margin:0">Câu tiếp ›</button>
                    </div>`
                  : ''
              }
            </section>`
          : ''
      }`;

    document.getElementById('ch-mcq').onclick = () => {
      chState.mode = 'mcq';
      chState.ans = null;
      renderConjugation(appEl, api);
    };
    document.getElementById('ch-type').onclick = () => {
      chState.mode = 'type';
      chState.ans = null;
      chState.typed = '';
      renderConjugation(appEl, api);
    };
    document.getElementById('ch-grp').onchange = (e) => {
      chState.group = e.target.value;
      chState.idx = 0;
      chState.ans = null;
      chState.typed = '';
      renderConjugation(appEl, api);
    };

    const submit = (val) => {
      if (chState.ans || !cur) return;
      const ok = norm(val) === norm(cur.ans);
      chState.ans = { ok, val };
      stats.tot++;
      if (ok) {
        stats.ok++;
        stats.streak++;
        if (stats.streak > stats.best) stats.best = stats.streak;
      } else stats.streak = 0;
      saveJ(CHIA_KEY, stats);
      if (speak) speak(fullSentence);
      renderConjugation(appEl, api);
    };

    appEl.querySelectorAll('[data-copt]').forEach((b) => {
      b.onclick = () => submit(b.dataset.copt);
    });
    const inp = document.getElementById('ch-in');
    const subBtn = document.getElementById('ch-sub');
    if (inp) {
      inp.oninput = () => (chState.typed = inp.value);
      inp.onkeydown = (e) => {
        if (e.key === 'Enter' && inp.value.trim()) submit(inp.value);
      };
      if (!chState.ans) setTimeout(() => inp.focus(), 10);
    }
    if (subBtn) subBtn.onclick = () => inp && inp.value.trim() && submit(inp.value);
    appEl.querySelectorAll('[data-acc]').forEach((b) => {
      b.onclick = () => {
        if (!inp || chState.ans) return;
        inp.value += b.dataset.acc;
        chState.typed = inp.value;
        inp.focus();
      };
    });
    const nextBtn = document.getElementById('ch-next');
    if (nextBtn) {
      nextBtn.onclick = () => {
        chState.idx = (chState.idx + 1) % pool.length;
        chState.ans = null;
        chState.typed = '';
        renderConjugation(appEl, api);
      };
    }
  }

  /* ============================================================
     4. ĐỌC HIỂU A1–B2 (#doc-hieu)
     ============================================================ */
  const DOC_KEY = 'phap-doc';
  let docState = { lvl: localStorage.getItem('phap-edito-lvl') || 'A1', cur: 0, picks: {}, checked: false, showVi: false };

  function getReadingsByLevel(lv) {
    if (lv === 'A1') {
      const R = typeof READINGS !== 'undefined' ? READINGS : {};
      return Object.keys(R).map((k, i) => ({ ...R[k], id: k, label: `Bài ${i + 1}: ${R[k].title || k}` }));
    }
    const BAI = window.EDITO_BAI || {};
    const units = (typeof EDITO_UNITS !== 'undefined' ? EDITO_UNITS : []).filter((u) => (u.lvl || 'A1') === lv);
    const out = [];
    for (const u of units) {
      const b = BAI[u.n];
      if (!b || !b.docs) continue;
      for (const d of b.docs) {
        const text = (d.l || []).map((x) => (x[0] ? `${x[0]} : ${x[1]}` : x[1])).join('\n');
        const vi = (d.l || []).map((x) => x[2]).filter(Boolean).join('\n');
        const q = (d.q || []).map((qq) => [qq.q, qq.o, qq.a, qq.w]);
        out.push({ id: `${u.n}-${d.id}`, kind: `${lv} · ${u.u}`, title: d.t, text, vi, q, label: `${u.u} (${d.id}): ${d.t}` });
      }
    }
    return out;
  }

  function renderReadings(appEl, api) {
    const { say } = api;
    const curLv = ['A1', 'A2', 'B1', 'B2'].includes(docState.lvl) ? docState.lvl : 'A1';
    const items = getReadingsByLevel(curLv);
    if (!items.length) {
      appEl.innerHTML = '<section class="card"><p class="note">Chưa có dữ liệu bài đọc.</p></section>';
      return;
    }
    const savedDoc = loadJ(DOC_KEY, {});
    const doneLvl = items.filter((x) => savedDoc[x.id] != null).length;
    const curIdx = docState.cur % items.length;
    const r = items[curIdx];
    const qs = r.q || [];
    const score = docState.checked ? qs.filter((q, i) => docState.picks[i] === q[2]).length : 0;

    appEl.innerHTML = `
      <div class="bar"><a class="back" href="#luyen-tap">‹ Luyện tập</a><span class="crumb">Đọc hiểu ${curLv} · Đã làm ${doneLvl}/${items.length} bài</span></div>
      <section class="card">
        <div class="two">
          <label style="display:block;font-size:13px;font-weight:600;color:var(--soft)">Trình độ
            <select id="d-lvl" style="margin-top:4px;width:100%;padding:8px 10px;border:1.5px solid var(--rule);border-radius:10px;background:var(--bg);color:var(--ink);font:600 14px inherit">
              ${['A1', 'A2', 'B1', 'B2'].map((lv) => `<option value="${lv}"${lv === curLv ? ' selected' : ''}>DELF / ÉDITO ${lv} (${getReadingsByLevel(lv).length} bài)</option>`).join('')}
            </select>
          </label>
          <label style="display:block;font-size:13px;font-weight:600;color:var(--soft)">Chọn văn bản
            <select id="d-sel" style="margin-top:4px;width:100%;padding:8px 10px;border:1.5px solid var(--rule);border-radius:10px;background:var(--bg);color:var(--ink);font:600 14px inherit">
              ${items.map((it, i) => `<option value="${i}"${i === curIdx ? ' selected' : ''}>${esc(it.label)}${savedDoc[it.id] != null ? ' ✓' : ''}</option>`).join('')}
            </select>
          </label>
        </div>
      </section>
      <section class="card">
        <p class="kick">${esc(r.kind || `Văn bản ${curLv}`)}</p>
        <h3 style="margin:4px 0 10px">${esc(r.title || `Bài đọc ${curIdx + 1}`)}</h3>
        <div style="padding:14px;border-radius:12px;border:1.5px solid var(--rule);background:var(--bg);margin-bottom:14px">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px">
            <div lang="fr" style="white-space:pre-line;line-height:1.7;font-size:15.5px">${esc(r.text || '')}</div>
            ${say((r.text || '').replace(/\n+/g, ' '))}
          </div>
          ${docState.showVi && r.vi ? `<hr style="margin:10px 0"><div class="vi" style="white-space:pre-line;line-height:1.6;font-size:14px">${esc(r.vi)}</div>` : ''}
        </div>
        ${qs
          .map((q, qi) => {
            const p = docState.picks[qi];
            return `<div class="q-item" style="margin-bottom:12px">
              <p style="font-weight:600;margin:0 0 6px">Câu ${qi + 1}. ${esc(q[0])}</p>
              <div class="opts">
                ${(q[1] || [])
                  .map((opt, oi) => {
                    let cls = 'opt';
                    if (docState.checked) {
                      if (oi === q[2]) cls += ' ok';
                      else if (p === oi) cls += ' no';
                    } else if (p === oi) cls += ' sel';
                    return `<button type="button" class="${cls}" data-dq="${qi}" data-doi="${oi}">${esc(opt)}</button>`;
                  })
                  .join('')}
              </div>
              ${docState.checked && q[3] ? `<p class="vi" style="margin:6px 0 0;font-size:13.5px;color:${p === q[2] ? 'var(--ok)' : 'var(--act)'}">${p === q[2] ? '✓' : '✗'} ${esc(q[3])}</p>` : ''}
            </div>`;
          })
          .join('')}
        <div class="btn-row">
          ${!docState.checked ? `<button type="button" class="go" id="d-check" style="margin:0">Kiểm tra đáp án</button>` : `<span class="ed-pill ${score === qs.length ? 'ok' : ''}">Kết quả: ${score}/${qs.length}</span><button type="button" class="chip" id="d-next">Bài tiếp ›</button>`}
          ${r.vi ? `<button type="button" class="chip" id="d-vi">${docState.showVi ? 'Ẩn bản dịch' : 'Xem bản dịch'}</button>` : ''}
        </div>
      </section>`;

    document.getElementById('d-lvl').onchange = (e) => {
      docState = { lvl: e.target.value, cur: 0, picks: {}, checked: false, showVi: false };
      renderReadings(appEl, api);
    };
    document.getElementById('d-sel').onchange = (e) => {
      docState = { lvl: curLv, cur: +e.target.value, picks: {}, checked: false, showVi: false };
      renderReadings(appEl, api);
    };
    appEl.querySelectorAll('[data-dq]').forEach((b) => {
      b.onclick = () => {
        if (docState.checked) return;
        docState.picks[+b.dataset.dq] = +b.dataset.doi;
        renderReadings(appEl, api);
      };
    });
    const dc = document.getElementById('d-check');
    if (dc) {
      dc.onclick = () => {
        docState.checked = true;
        const sc = qs.filter((q, i) => docState.picks[i] === q[2]).length;
        savedDoc[r.id] = Math.max(savedDoc[r.id] || 0, sc);
        saveJ(DOC_KEY, savedDoc);
        renderReadings(appEl, api);
      };
    }
    const dn = document.getElementById('d-next');
    if (dn) {
      dn.onclick = () => {
        docState = { lvl: curLv, cur: (curIdx + 1) % items.length, picks: {}, checked: false, showVi: false };
        renderReadings(appEl, api);
      };
    }
    const dv = document.getElementById('d-vi');
    if (dv) {
      dv.onclick = () => {
        docState.showVi = !docState.showVi;
        renderReadings(appEl, api);
      };
    }
  }

  window.LUYEN_MOI = {
    flashcards: renderFlashcards,
    listening: renderListening,
    conjugation: renderConjugation,
    readings: renderReadings,
    getDueCount,
    getMasteredCount,
    getTotalVocabCount,
    getListeningCount: () => getAllListening().length,
  };
})();
