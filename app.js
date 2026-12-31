{
  const $ = (id) => document.getElementById(id),
    esc = (s) => String(s).replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';');
  /* dấu nháy cong và khoảng trắng không ngắt dòng theo cách viết của tiếng Pháp */
  const typo = (s) =>
    esc(
      s
        .replace(/'/g, '’')
        .replace(/ ([?!:;»])/g, '\u00a0$1')
        .replace(/« /g, '«\u00a0'),
    );
  const fr = (s, c = '') => `<span class="fr ${c}" lang="fr" translate="no">${typo(s)}</span>`;
  const ipa = (s) => (IPA[s] ? `<span class="ipa" translate="no">[${esc(IPA[s])}]</span>` : '');
  const vis = (s) => esc(s);
  const I = {
    say: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4zm12.5 3a4 4 0 0 0-2-3.5v7a4 4 0 0 0 2-3.5zm-2-8v2.100a6 6 0 0 1 0 11.8V20a8 8 0 0 0 0-16z"/></svg>',
  };
  const mem = {
    get(k, d) {
      try {
        return JSON.parse(localStorage.getItem('phap-' + k)) ?? d;
      } catch {
        return d;
      }
    },
    set(k, v) {
      try {
        localStorage.setItem('phap-' + k, JSON.stringify(v));
      } catch {}
    },
  };
  const S = Object.assign({ slow: true, ipa: true, rec: true, theme: 'light' }, mem.get('set', {})),
    save = () => mem.set('set', S);
  const _sharedTh = localStorage.getItem('kht_theme') || localStorage.getItem('kht_hub_theme');
  if (_sharedTh === 'light' || _sharedTh === 'dark') S.theme = _sharedTh;
  function applyTheme() {
    const r = document.documentElement;
    if (S.theme === 'light' || S.theme === 'dark') {
      r.dataset.theme = S.theme;
      try { localStorage.setItem('kht_theme', S.theme); localStorage.setItem('kht_hub_theme', S.theme); } catch (e) {}
    } else delete r.dataset.theme;
    const tb = $('themeBtn');
    if (tb) {
      const dark = S.theme === 'dark' || (S.theme === 'auto' && matchMedia('(prefers-color-scheme:dark)').matches);
      tb.textContent = dark ? '🌙' : '☀️';
      tb.title = `Giao diện: ${S.theme === 'auto' ? 'Tự động' : S.theme === 'dark' ? 'Tối' : 'Sáng'} (bấm để đổi)`;
    }
  }
  window.addEventListener('kht-theme-change', (e) => {
    if (e.detail === 'light' || e.detail === 'dark') { S.theme = e.detail; save(); applyTheme(); }
  });
  const shuf = (a) => {
      a = [...a];
      for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
      }
      return a;
    },
    one = (a) => a[Math.floor(Math.random() * a.length)];
  const wait = (ms) => new Promise((r) => setTimeout(r, ms)),
    still = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
  const L = {};
  ABC.forEach((a, i) => (IPA[a] ??= ABCI[i]));
  const STEPS = [
    ['nghe', 'Nghe'],
    ['am', 'Âm'],
    ['tu', 'Từ'],
    ['cau', 'Ngữ pháp'],
    ['do', 'Đố'],
    ['noi', 'Nói'],
  ];

  /* ---------- tiến độ: lưu trên trình duyệt, hỗ trợ xuất/nhập JSON ---------- */
  let P = Object.assign({ st: {}, best: {}, know: {}, days: {}, say: {} }, mem.get('tien-do', {}));
  const dayNo = (ms) => Math.floor((ms + 252e5) / 864e5),
    today = () => dayNo(Date.now());
  function mergeP(a, b) {
    const o = { st: {}, best: {}, know: {}, days: {}, say: {} };
    for (const k of ['st', 'days']) o[k] = { ...(a[k] || {}), ...(b[k] || {}) };
    for (const k of ['best', 'say'])
      for (const id of new Set([...Object.keys(a[k] || {}), ...Object.keys(b[k] || {})]))
        o[k][id] = Math.max(+a[k]?.[id] || 0, +b[k]?.[id] || 0);
    for (const id of new Set([...Object.keys(a.know || {}), ...Object.keys(b.know || {})])) {
      const x = a.know?.[id],
        y = b.know?.[id];
      o.know[id] = !x ? y : !y ? x : x[1] >= y[1] ? x : y;
    }
    return o;
  }
  function keep() {
    mem.set('tien-do', P);
  }
  const mark = (id, step) => {
      P.st[id + '-' + step] ??= Date.now();
      P.days[today()] = 1;
      keep();
      bar6(id, step);
    },
    did = (id, s) => !!P.st[id + '-' + s],
    doneL = (id) => STEPS.every((s) => did(id, s[0])),
    started = (id) => STEPS.some((s) => did(id, s[0]));
  const KE = {},
    ORDER = [],
    ALL = [],
    TOTAL = EDITO_UNITS.length * 6,
    nth = () => 1;
  /* chỗ để nhại: từ và cụm của 12 ngày phát âm (p1..p12) + hội thoại ÉDITO A1 (e1..e14) */
  const SRC = {
    ...Object.fromEntries(PD.map((x, i) => ['p' + (i + 1), { dl: x.w.map((w) => ['', ...w]) }])),
    ...Object.fromEntries(EDITO_UNITS.map((u) => ['e' + u.n, { dl: u.dl }])),
  };
  const okI = () => false,
    okD = () => false,
    fin = () => false,
    curK = () => null,
    curD = () => 0,
    nameK = (k) => k;
  const tickI = (k, d, i, on = true) => {
    const x = `${k}-n${d + 1}-${i}`;
    if (on) {
      P.st[x] ??= Date.now();
      P.days[today()] = 1;
      if (okD(k, d)) P.st[`${k}-n${d + 1}`] ??= Date.now();
    } else {
      delete P.st[x];
      delete P.st[`${k}-n${d + 1}`];
    }
    keep();
  };
  let at = mem.get('at', null);
  const setAt = (a) => {
      at = a;
      mem.set('at', a);
    },
    itemAt = () => at && KE[at.k]?.[at.d]?.i[at.i];
  const fits = (h, v) => {
    const a = h?.split('-nhai-'),
      b = v.split('-nhai-');
    return !!h && (a[1] == null ? h === v : a[0] === b[0] && b[1] != null);
  };
  /* đang đứng ở việc nào của kế hoạch; mở thẳng một phần của bài thì tự nhận việc đầu tiên khớp */
  function here(auto) {
    if (fits(itemAt()?.h, view)) return at;
    if (!auto) return null;
    const v0 = view.split('-')[0],
      v1 = +v0.slice(1),
      k = v0[0] === 'p' ? (v1 < 7 ? 'a1' : 'a2') : v0[0] === 's' ? 'b' + v1 : v0,
      n = +view.split('-nhai-')[1];
    for (const [d, x] of (KE[k] || []).entries())
      for (const [i, y] of x.i.entries())
        if (fits(y.h, view) && (y.to == null || n <= y.to)) {
          setAt({ k, d, i });
          return at;
        }
    return null;
  }
  /* nút đi tiếp theo kế hoạch: việc sau trong ngày, hoặc hết buổi */
  function onward(auto) {
    const a = here(auto);
    if (!a) return null;
    const it = itemAt(),
      nx = KE[a.k][a.d].i[a.i + 1];
    return {
      it,
      label: nx ? (nx.h ? 'Xong, sang việc tiếp' : 'Xong, xem việc tiếp theo') : 'Xong 30 phút hôm nay',
      next: nx?.t,
      go() {
        tickI(a.k, a.d, a.i);
        if (it.s) mark(a.k, it.s);
        if (nx?.h) {
          setAt({ ...a, i: a.i + 1 });
          if (location.hash.slice(1) === nx.h) route();
          else location.hash = nx.h;
        } else {
          setAt(null);
          location.hash = 'lo-trinh';
        }
      },
    };
  }
  function streak() {
    const t = today();
    let k = P.days[t] ? t : t - 1,
      n = 0;
    while (P.days[k]) {
      n++;
      k--;
    }
    return { n, t };
  }

  /* ---------- giọng đọc: giọng Pháp có sẵn trong máy ---------- */
  let lastBtn = null,
    turn = 0;
  const synth = 'speechSynthesis' in window ? speechSynthesis : null,
    HER = /Audrey|Aur[ée]lie|Marie|Am[ée]lie|Denise|Hortense|Julie|Virginie|Chantal|Google/i,
    HIM = /Thomas|Nicolas|Henri|Paul|Claude|Mathieu/i,
    ODD = /Eddy|\bFlo\b|Grandma|Grandpa|Jacques|\bReed\b|Rocko|Sandy|Shelley/i;
  const LADY = /Linh|Camille|Mme|^La |^L'employée|^L'examinatrice/;
  const voices = () => (synth?.getVoices() || []).filter((v) => /^fr/i.test(v.lang));
  function pick(who) {
    const pt = (v) =>
        (/^fr[-_]FR/i.test(v.lang) ? 4 : 0) +
        (ODD.test(v.name) ? -5 : 0) +
        (/enhanced|premium|natural|online/i.test(v.name) ? 2 : 0) +
        (HER.test(v.name) || HIM.test(v.name) ? 1 : 0),
      l = voices().sort((a, b) => pt(b) - pt(a));
    if (!l.length) return null;
    if (!who) return l[0];
    const ok = l.filter((v) => pt(v) >= 4),
      want = LADY.test(who) ? HER : HIM;
    return ok.find((v) => want.test(v.name)) || l[0];
  }
  let clip = null;
  function hush() {
    turn++;
    if (clip) {
      try {
        clip.pause();
        clip.currentTime = 0;
      } catch {}
      clip = null;
    }
    try {
      synth?.cancel();
    } catch {}
    lastBtn?.classList.remove('on');
    lastBtn = null;
  }
  function playClip(src) {
    return new Promise((ok, no) => {
      const a = new Audio(src);
      a.playbackRate = S.slow ? 0.88 : 1;
      clip = a;
      a.onended = () => {
        if (clip === a) clip = null;
        ok();
      };
      a.onerror = () => {
        if (clip === a) clip = null;
        no({ code: 'clip' });
      };
      a.play().catch(() => {
        if (clip === a) clip = null;
        no({ code: 'clip' });
      });
    });
  }
  const plain = (s) => s.replace(/…/g, ', ').replace(/[«»]/g, '');
  function bySynth(text, rate, who) {
    return new Promise((ok, no) => {
      if (!synth) return no({ code: 'none' });
      const u = new SpeechSynthesisUtterance(text),
        v = pick(who),
        all = synth.getVoices();
      u.lang = 'fr-FR';
      u.rate = rate;
      if (v) {
        u.voice = v;
        u.lang = v.lang.replace('_', '-');
      } else if (all.length) return no({ code: 'none' });
      if (who && v) {
        const lady = LADY.test(who);
        if (lady && !HER.test(v.name)) u.pitch = 1.25;
        if (!lady && HER.test(v.name)) u.pitch = 0.8;
      }
      let begun = false;
      const cap = setTimeout(ok, 6000 + (text.length * 120) / rate),
        st = setTimeout(() => {
          if (!begun) {
            clearTimeout(cap);
            synth.cancel();
            no({ code: 'none' });
          }
        }, 4000),
        end = (f) => (e) => {
          clearTimeout(cap);
          clearTimeout(st);
          f(e);
        };
      u.onstart = () => {
        begun = true;
        clearTimeout(st);
      };
      u.onend = end(ok);
      u.onerror = end((e) => (/cancel|interrupt/.test(e.error) ? no({ code: 'stopped' }) : no({ code: 'none' })));
      hold = u;
      synth.speak(u);
    });
  }
  let hold = null;
  async function speak(text, o = {}) {
    const mp3 =
      o.mp3 ||
      (/^[A-Z]$/.test(text)
        ? `audio/abc/${text}.mp3`
        : typeof AUDIO_MAP !== 'undefined' && AUDIO_MAP[text]
          ? AUDIO_MAP[text]
          : '');
    if (mp3) {
      try {
        return await playClip(mp3);
      } catch {}
    }
    const rate = o.rate || (S.slow ? 0.75 : 1);
    text = plain(text);
    return bySynth(text, rate, o.who);
  }
  const NOVOICE =
    'Chưa phát được tiếng. Bạn tải lại trang rồi thử lại. Nếu vẫn không được thì máy này chưa có giọng đọc tiếng Pháp: trên iPhone, mở Cài đặt, Trợ năng, Nội dung được đọc, Giọng nói rồi tải một giọng tiếng Pháp.';
  async function sayBtn(b, f) {
    if (b === lastBtn) {
      hush();
      return false;
    }
    hush();
    lastBtn = b;
    b.classList.add('on');
    try {
      await (f ? f() : speak(b.dataset.say, { who: b.dataset.who, mp3: b.dataset.mp3 }));
      return true;
    } catch (e) {
      if (e?.code === 'none') tip(NOVOICE);
      return e?.code === 'none';
    } finally {
      b.classList.remove('on');
      if (lastBtn === b) lastBtn = null;
    }
  }
  const say = (t, label, who, mp3) =>
    `<button class="${label ? 'chip say2' : 'say'}" data-say="${esc(t)}"${who ? ` data-who="${esc(who)}"` : ''}${mp3 ? ` data-mp3="${esc(mp3)}"` : ''}${label ? '' : ` aria-label="Nghe: ${esc(t)}"`}>${I.say}${label || ''}</button>`;
  function tip(m) {
    const n = [...document.querySelectorAll('.tipline')].find((x) => x.offsetParent) || $('tip');
    if (n) return void (n.textContent = m);
    /* trang không có dòng báo riêng: hiện thông báo nổi vài giây */
    const p = document.createElement('p');
    p.className = 'bao-noi';
    p.setAttribute('role', 'status');
    p.textContent = m;
    document.querySelector('.bao-noi')?.remove();
    document.body.append(p);
    setTimeout(() => p.remove(), 7000);
  }
  const TIP = '<p class="bad tipline" id="tip" aria-live="polite"></p>';

  /* ---------- ghi âm ---------- */
  let mic = mem.get('mic', 'ask'),
    mr = null,
    AC = null,
    primed = false;
  const canRec = () => !!(navigator.mediaDevices?.getUserMedia && window.MediaRecorder);
  const WHY =
    (window.isSecureContext === false
      ? 'Micro chỉ chạy khi địa chỉ trang bắt đầu bằng https.'
      : 'Trình duyệt chưa cho trang này dùng micro. Bạn cho phép micro ở thanh địa chỉ rồi tải lại trang. Nếu đang mở trong Zalo hay Facebook thì mở lại bằng Safari hoặc Chrome.') +
    ' Bạn vẫn nói theo đồng hồ được.';
  function wake() {
    try {
      AC ??= new (window.AudioContext || window.webkitAudioContext)();
      AC.resume?.();
    } catch {}
  }
  /* iPhone chỉ cho đọc thành tiếng nếu lần đầu gọi ngay trong lúc chạm */
  function prime() {
    if (primed || !synth) return;
    primed = true;
    if (!synth.speaking)
      try {
        const u = new SpeechSynthesisUtterance(' ');
        u.volume = 0;
        u.lang = 'fr-FR';
        synth.speak(u);
      } catch {}
  }
  async function openMic() {
    if (!canRec()) throw { name: 'NotAllowedError' };
    return navigator.mediaDevices.getUserMedia({ audio: true });
  }
  async function askMic() {
    if (!S.rec || mic !== 'ask') return;
    mem.set('want', Date.now());
    try {
      (await openMic()).getTracks().forEach((t) => t.stop());
      mic = 'ok';
      mem.set('mic', 'ok');
    } catch (e) {
      mic = 'no';
      tip(e?.name === 'NotFoundError' ? 'Máy này không có micro, bạn cứ nói theo đồng hồ nhé.' : WHY);
    }
    mem.set('want', 0);
  }
  async function startRec() {
    const st = await openMic(),
      type = ['audio/mp4', 'audio/webm;codecs=opus', 'audio/webm'].find((t) => MediaRecorder.isTypeSupported?.(t)),
      r = new MediaRecorder(st, type ? { mimeType: type } : undefined),
      parts = [];
    r.ondataavailable = (e) => e.data?.size && parts.push(e.data);
    const out = new Promise((ok) => {
      r.onstop = async () => {
        st.getTracks().forEach((t) => t.stop());
        ok(parts.length ? await tidy(new Blob(parts, { type: r.mimeType || type || 'audio/mp4' })) : null);
      };
    });
    r.start(1000);
    return {
      stop() {
        if (r.state !== 'inactive') r.stop();
        return out;
      },
    };
  }
  /* bản ghi gốc của trình duyệt thường thiếu độ dài, nên giải mã rồi lưu thành WAV 16 kHz */
  function wav(x, from, to = 16000) {
    const k = from / to,
      n = Math.floor(x.length / k),
      b = new DataView(new ArrayBuffer(44 + n * 2)),
      w = (o, s) => [...s].forEach((c, i) => b.setUint8(o + i, c.charCodeAt(0)));
    let top = 0;
    w(0, 'RIFF');
    b.setUint32(4, 36 + n * 2, true);
    w(8, 'WAVEfmt ');
    b.setUint32(16, 16, true);
    b.setUint16(20, 1, true);
    b.setUint16(22, 1, true);
    b.setUint32(24, to, true);
    b.setUint32(28, to * 2, true);
    b.setUint16(32, 2, true);
    b.setUint16(34, 16, true);
    w(36, 'data');
    b.setUint32(40, n * 2, true);
    for (let i = 0; i < n; i++) {
      const a = Math.floor(i * k),
        z = Math.max(a + 1, Math.floor((i + 1) * k));
      let s = 0;
      for (let j = a; j < z; j++) s += x[j];
      s /= z - a;
      top = Math.max(top, Math.abs(s));
      b.setInt16(44 + i * 2, Math.max(-1, Math.min(1, s)) * 32767, true);
    }
    return { buf: b.buffer, top, secs: n / to };
  }
  async function tidy(blob) {
    try {
      wake();
      const d = await AC.decodeAudioData(await blob.arrayBuffer()),
        r = wav(d.getChannelData(0), d.sampleRate);
      if (!(r.secs > 0)) throw 0;
      return { url: URL.createObjectURL(new Blob([r.buf], { type: 'audio/wav' })), quiet: r.top < 0.01 };
    } catch {
      return { url: URL.createObjectURL(blob) };
    }
  }
  function beep(f = 880) {
    if (!AC) return;
    try {
      const o = AC.createOscillator(),
        g = AC.createGain(),
        t = AC.currentTime;
      o.frequency.value = f;
      g.gain.setValueAtTime(0.16, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.18);
      o.connect(g).connect(AC.destination);
      o.start(t);
      o.stop(t + 0.2);
    } catch {}
  }
  const tryHtml = (x, n) =>
    `<div class="try"><b>${n}</b>${x.url ? `<audio controls preload="metadata" src="${x.url}"></audio>` : ' <small>không có bản ghi</small>'}${x.quiet ? '<p class="bad">Bản ghi gần như không có tiếng, bạn kiểm tra lại micro nhé.</p>' : ''}</div>`;

  /* ---------- đồng hồ ---------- */
  let tick = 0,
    run = 0,
    lock = null;
  const mmss = (s) => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
  function countdown(total, end) {
    clearInterval(tick);
    const t0 = Date.now(),
      id = run,
      f = () => {
        if (id !== run) return clearInterval(tick);
        const left = Math.max(0, total - (Date.now() - t0) / 1000),
          c = $('clock');
        if (c) {
          c.textContent = mmss(Math.ceil(left));
          $('cbar').style.width = (left / total) * 100 + '%';
        }
        if (left <= 0) {
          clearInterval(tick);
          end();
        }
      };
    tick = setInterval(f, 200);
    f();
    return () => Math.min(total, Math.max(1, Math.round((Date.now() - t0) / 1000)));
  }
  function stopAll() {
    run++;
    clearInterval(tick);
    hush();
    try {
      ear?.abort();
    } catch {}
    ear = null;
    const m = mr;
    mr = null;
    m?.stop().then((u) => u && URL.revokeObjectURL(u.url));
    lock?.release?.().catch?.(() => {});
    lock = null;
  }
  const awake = () =>
    navigator.wakeLock?.request('screen').then(
      (l) => (lock = l),
      () => {},
    );

  /* ---------- máy nghe thử: trình duyệt đổi lời nói thành chữ ---------- */
  let ear = null,
    earOff = false;
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const N0 =
      'zéro un deux trois quatre cinq six sept huit neuf dix onze douze treize quatorze quinze seize dix-sept dix-huit dix-neuf'.split(
        ' ',
      ),
    N10 = ['', '', 'vingt', 'trente', 'quarante', 'cinquante', 'soixante'];
  const numFr = (n) => {
    if (n >= 1000) {
      const m = (n / 1000) | 0,
        r = n % 1000;
      return (m === 1 ? 'mille' : numFr(m) + ' mille') + (r ? ' ' + numFr(r) : '');
    }
    if (n >= 100) {
      const c = (n / 100) | 0,
        r = n % 100;
      return (c === 1 ? 'cent' : N0[c] + (r ? ' cent' : ' cents')) + (r ? ' ' + numFr(r) : '');
    }
    return n > 80
      ? 'quatre-vingt-' + N0[n - 80]
      : n === 80
        ? 'quatre-vingts'
        : n > 69
          ? 'soixante' + (n === 71 ? ' et onze' : '-' + N0[n - 60])
          : n < 20
            ? N0[n]
            : N10[(n / 10) | 0] + (n % 10 === 1 ? ' et un' : n % 10 ? '-' + N0[n % 10] : '');
  };
  const key = (w) => {
    w = w
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/œ/g, 'oe');
    return w.length > 3 ? w.replace(/(ent|es|e|s|x|t|d)$/, '') : w.length === 3 ? w.replace(/s$/, '') : w;
  };
  const toks = (s) =>
    s
      .replace(/\d+/g, (d) => (+d < 101 ? numFr(+d) : d))
      .replace(/[’]/g, "'")
      .replace(/[^\p{L}' -]/gu, ' ')
      .split(/[\s\-]+|(?<=')/u)
      .filter((x) => /\p{L}/u.test(x));
  const NAMES = /^(Linh|Tran|Nguyen|Hugo|My|Nam|Lan|Camille|Hanoï|Hué|Martin|Lyon)$/;
  function compare(want, got) {
    const a = toks(want),
      b = toks(got).map(key),
      n = a.length,
      m = b.length,
      k = a.map(key),
      T = Array.from({ length: n + 1 }, () => Array(m + 1).fill(0));
    for (let i = n - 1; i >= 0; i--)
      for (let j = m - 1; j >= 0; j--)
        T[i][j] = k[i] === b[j] ? 1 + T[i + 1][j + 1] : Math.max(T[i + 1][j], T[i][j + 1]);
    const ok = Array(n).fill(false);
    let i = 0,
      j = 0;
    while (i < n && j < m) {
      if (k[i] === b[j]) {
        ok[i] = true;
        i++;
        j++;
      } else if (T[i + 1][j] >= T[i][j + 1]) i++;
      else j++;
    }
    return a.map((w, i) => ({ w, ok: ok[i], skip: NAMES.test(w) }));
  }
  function listen(want, done) {
    stopAll();
    const r = (ear = new SR());
    let got = null;
    r.lang = 'fr-FR';
    r.interimResults = false;
    r.maxAlternatives = 3;
    r.continuous = false;
    r.onresult = (e) => {
      const alts = [...e.results[0]].map((x) => x.transcript);
      got = alts
        .map((t) => ({ t, c: compare(want, t) }))
        .sort((a, b) => b.c.filter((x) => x.ok).length - a.c.filter((x) => x.ok).length)[0];
    };
    r.onerror = (e) => {
      if (ear !== r) return;
      ear = null;
      if (/not-allowed|service|language/.test(e.error)) earOff = true;
      done({
        err: /not-allowed|service|language/.test(e.error)
          ? 'Phần máy nghe không dùng được ở đây. Trong Safari hoặc Chrome trên máy tính thì thường chạy được.'
          : e.error === 'audio-capture'
            ? 'Máy này không có micro.'
            : 'Máy chưa nghe rõ, bạn nói lại to hơn một chút nhé.',
      });
    };
    r.onend = () => {
      if (ear !== r) return;
      ear = null;
      done(got ? { got } : { err: 'Máy chưa nghe thấy gì, bạn thử lại nhé.' });
    };
    try {
      r.start();
    } catch {
      ear = null;
      done({ err: 'Chưa bật được phần máy nghe, bạn thử lại nhé.' });
    }
  }
  const heardHtml = (x) =>
    x.err
      ? `<p class="bad">${x.err}</p>`
      : (() => {
          const c = x.got.c.filter((w) => !w.skip),
            n = c.filter((w) => w.ok).length;
          return `<div class="why"><p><b>Máy nghe ra ${n} trong ${c.length} từ.</b></p><p class="heard" lang="fr" translate="no">${x.got.c
            .map((w) => `<span class="${w.skip ? '' : w.ok ? 'y' : 'x'}">${esc(w.w.replace(/'/g, '’'))}</span>`)
            .join(' ')
            .replace(
              /’<\/span> /g,
              '’</span>',
            )}</p><p class="note">Máy hiểu là: <span lang="fr">${esc(x.got.t)}</span></p><p class="note">${n === c.length ? 'Người Pháp có lẽ cũng nghe ra câu này.' : 'Nghe lại mẫu, để ý những từ gạch chân rồi nói lại.'} Máy hay tự đoán theo câu, nên đây chỉ là gợi ý, không phải điểm phát âm.</p></div>`;
        })();

  /* ---------- bạn kiến ---------- */
  const ANT = $('ant').innerHTML;
  const kien = (a = 'hi') =>
    `<button class="kien" data-act="${a}" data-do="pet" aria-label="Bạn kiến đội mũ nồi">${ANT}</button>`;
  const SCENE = `<svg viewBox="0 0 700 260" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6b98d"/><stop offset="1" stop-color="#fde9c8"/></linearGradient><linearGradient id="fa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8f6fc4"/><stop offset="1" stop-color="#61429a"/></linearGradient></defs>
<path fill="url(#sky)" d="M0 0h700v260H0z"/><circle cx="560" cy="92" r="40" fill="#fff4d6"/><path fill="#f0c9ab" d="M0 150c90-34 170-30 260-8 110-44 220-40 320-6 50-16 90-14 120-6v130H0z"/>
<g fill="#7a4f6d"><path d="M441 44h6l4 44 9 40 17 40h-16c-3-13-9-20-17-20s-14 7-17 20h-16l17-40 9-40z"/><path d="M431 84h26v5h-26zM421 124h46v6h-46zM442 32h4v14h-4z"/></g>
<path fill="#b9a24f" d="M0 178c120-26 260-26 380-6 120-18 230-14 320 4v84H0z"/><g fill="#7d8a3f"><ellipse cx="590" cy="160" rx="9" ry="30"/><ellipse cx="614" cy="166" rx="7" ry="22"/><ellipse cx="642" cy="162" rx="9" ry="28"/></g>
<g><path d="M508 150h46v28h-46z" fill="#fbe7cf"/><path d="M502 152l29-20 29 20z" fill="#c4553a"/><path d="M538 160h9v18h-9z" fill="#8a4a35"/><path d="M516 158h9v8h-9z" fill="#7aa3bd"/></g>
<path fill="url(#fa)" d="M0 196c190-26 480-28 700-4v68H0z"/><g fill="none" stroke="#c9b1ec" stroke-width="7" stroke-linecap="round" stroke-dasharray="1 11"><path d="M350 186C300 200 190 226 110 262"/><path d="M352 186C330 205 286 230 246 262"/><path d="M356 186c0 24-4 50-8 76"/><path d="M360 186c16 22 60 50 92 76"/><path d="M364 186c50 14 150 44 226 76"/><path d="M368 186c90 8 230 26 332 52"/><path d="M346 186C260 192 120 204 0 230"/></g></svg>`;

  /* ---------- các mảnh dùng chung ---------- */
  const genInfo = (w) => {
    const a = w.split(',')[0].trim();
    if (/^(un|le|du|mon) /i.test(a))
      return w.includes(', une ') ? ['Giống đực / cái', 'm'] : ['Giống đực (le / un)', 'm'];
    if (/^(une|la|de la|ma) /i.test(a)) return ['Giống cái (la / une)', 'f'];
    if (/^(des|les|mes) /i.test(a)) return ['Số nhiều (les / des)', 'pl'];
    return null;
  };
  const genBadge = (w) => {
    const g = genInfo(w);
    return g ? `<span class="gen ${g[1]}">${g[0]}</span>` : '';
  };
  const extraBox = (k) => {
    const xs = EXTRA[k];
    if (!xs?.length) return '';
    return fold(
      `Nghe thêm mở rộng — tùy chọn (${xs.length})`,
      `<div class="extra-list">${xs
        .map(
          (x) =>
            `<a class="extra-item" href="${esc(x.u)}" target="_blank" rel="noopener"><span>${esc(x.t)}</span><small>${x.m} phút ↗</small></a>`,
        )
        .join('')}</div>`,
      'mini',
    );
  };
  const wordRow = (w, v) =>
    `<div class="row"><div>${fr(w)} ${ipa(w)}<div class="vi">${vis(v)}</div></div>${say(w)}</div>`;
  const lineRow = (t, v) =>
    `<div class="row"><div>${fr(t)}<div>${ipa(t)}</div><div class="vi">${vis(v)}</div></div>${say(t)}</div>`;
  const fold = (n, b, c = '', a = '') => `<details class="${c}" ${a}><summary>${n}</summary><div>${b}</div></details>`;
  const back = (h, n) => `<a class="link back" href="#${h}">‹ ${n}</a>`;
  let view = '',
    cleanup = [];
  const app = $('app');
  const set = (h) => {
    app.innerHTML = h;
  };
  const busyView = () => /-(nghe|am|tu|cau|do|noi|nhai)|^noi-|^on-/.test(view) || mr;

  /* ---------- tiến độ tổng & lộ trình ---------- */
  const doneDays = () => ORDER.reduce((a, k) => a + KE[k].filter((_, d) => okD(k, d)).length, 0);
  function progressStrip() {
    const d = doneDays(),
      pct = Math.round((d / TOTAL) * 100),
      s = streak();
    mem.set('hub', { doneDays: d, totalDays: TOTAL, pct, streak: s.n, ts: Date.now() });
    return `<div class="prog-bar"><div class="prog-main"><div class="prog-top"><span>Tiến độ A1: ${d} / ${TOTAL} ngày</span><small>${pct}%</small></div><div class="prog-track" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><div class="prog-fill" style="width:${pct}%"></div></div></div><div class="streak-pill" title="Số ngày học liên tiếp">🔥 ${s.n} ngày</div></div>`;
  }
  const li1 = (k, d) =>
    `<ul class="do">${KE[k][d].i
      .map((x, i) => {
        const p = `${k},${d},${i}`,
          ok = okI(k, d, i),
          t = `<small>${x.g}</small><span>${typo(x.t)}</span>`;
        return `<li><button class="tk" data-do="tk" data-p="${p}" aria-pressed="${ok}" aria-label="Đánh dấu xong: ${esc(x.t)}"><i></i></button>${x.h ? `<a class="w" href="#${x.h}" data-pl="${p}">${t}</a>` : x.u ? `<a class="w" href="${esc(x.u)}" target="_blank" rel="noopener">${t}</a>` : `<span class="w">${t}</span>`}<span class="mn">${x.m} phút</span></li>`;
      })
      .join('')}</ul>`;
  const allDays = (k) => {
    const c = curD(k);
    return KE[k]
      .map((x, d) => `<div class="dy${d === c ? ' now' : ''}"><b>Ngày ${d + 1}: ${x.n}</b>${li1(k, d)}</div>`)
      .join('');
  };
  const doneToday = () => Object.entries(P.st).some(([k, t]) => /-n\d+$/.test(k) && dayNo(t) === today());
  const OPEN = new Set(),
    dk = (k) => `data-k="${k}"${OPEN.has(k) ? ' open' : ''}`;
  const weekRangeOf = (w) => {
    if (w.pron) return [1, 2];
    const a = w.les[0] + 2,
      b = w.les[w.les.length - 1] + 2;
    return [a, b];
  };
  const stageWeekRange = (s) => {
    const first = weekRangeOf(WEEKS[s.w[0] - 1])[0],
      last = weekRangeOf(WEEKS[s.w[1] - 1])[1];
    return [first, last];
  };
  const hd = (k) => {
    const l = L[k];
    return `<div class="sub"><b>${l ? `Bài ${k.slice(1)}: <span lang="fr">${typo(l.t)}</span>` : `Tuần ${k.slice(1)}: ${k === 'a1' ? 'chữ cái và nguyên âm' : 'âm mũi, phụ âm, nối âm'}`}</b><span>${l ? `${weekOf(k).replace('t', 'T')} · ${l.vi}` : '6 ngày'}${fin(k) ? ' · Đã xong' : ''}</span></div>`;
  };
  function weekBody(w) {
    const ks = w.pron ? ['a1', 'a2'] : w.les.map((n) => 'b' + n);
    return (
      `<div class="fact"><b class="h">Học xong bạn làm được</b><ul>${w.goal.map((g) => `<li>${g}</li>`).join('')}</ul></div>` +
      ks
        .map(
          (k) =>
            hd(k) +
            (L[k]
              ? `<a class="lesson" href="#${k}-nghe"><div><b>Mở bài học</b><span>Nghe, âm, 12 từ, ngữ pháp & đọc hiểu, câu đố, 2 đề nói</span></div>›</a>`
              : '') +
            fold(`Kế hoạch ${KE[k].length} ngày`, allDays(k), 'mini', dk('k-' + k)) +
            extraBox(k),
        )
        .join('') +
      (w.gram
        ? `<div class="fact" style="margin-top:12px"><b class="h">Ngữ pháp</b>${typo(w.gram)}</div><div class="fact"><b class="h">Âm cần để ý</b>${typo(w.sound)}</div>`
        : '') +
      (w.say ? `<div class="fact"><b class="h">Ba câu mẫu</b>${w.say.map((x) => lineRow(...x)).join('')}</div>` : '')
    );
  }
  const LVL_ROADMAP = [
    { lv: 'A1', badge: 'Giai đoạn 1 · Khởi đầu', time: '14 bài · ~60 giờ', goal: 'Phát âm chuẩn, chào hỏi, đời sống hằng ngày, Hiện tại & Passé composé.' },
    { lv: 'A2', badge: 'Giai đoạn 2 · Giao tiếp độc lập', time: '12 bài · ~70 giờ', goal: 'Imparfait / Passé composé, Tương lai, Điều kiện hiện tại, đại từ COD/COI/y/en.' },
    { lv: 'B1', badge: 'Giai đoạn 3 · Tự tin tranh luận', time: '12 bài · ~90 giờ', goal: 'Subjonctif, Plus-que-parfait, Câu gián tiếp quá khứ, Bị động & lập luận DELF B1.' },
    { lv: 'B2', badge: 'Giai đoạn 4 · Học thuật & Phản biện', time: '12 bài · ~100 giờ', goal: 'Nhượng bộ & giả thuyết phức hợp, danh từ hóa báo chí & nghị luận DELF B2.' },
  ];

  const PRAC_CYCLE = [
    ['the-tu', '🃏 Thẻ từ SRS'],
    ['chia-dong-tu', '⚡ Chia động từ'],
    ['doc-hieu', '📄 Đọc hiểu'],
    ['luyen-viet', '✍️ Luyện viết'],
    ['luyen-noi', '🎙️ Luyện nói'],
  ];

  function readJsonLS(k, d) {
    try {
      return JSON.parse(localStorage.getItem(k) || '') || d;
    } catch {
      return d;
    }
  }

  function unitFlow(u, idx, st) {
    const BAI = window.EDITO_BAI || {};
    const gv = readJsonLS('phap-game-vui', {});
    const srs = readJsonLS('phap-srs', {});
    const b = BAI[u.n];
    const ud = st.unitDone(u.n);
    const ut = st.unitTotal(u.n);
    const lesDone = ud >= ut;
    const gameKeys = b ? Object.keys({ ...b.tro, the: {} }) : [];
    const gameDoneCount = b ? gameKeys.filter((k) => gv[`${b.ma}-${k}`]?.xong).length : 0;
    const gameDone = b ? gameDoneCount > 0 : lesDone;
    const gameHref = b ? `#game-${b.ma}-${gameKeys.find((k) => !gv[`${b.ma}-${k}`]?.xong) || gameKeys[0]}` : '#game-vui';
    const [pHash, pLabel] = (u.lvl || 'A1') === 'A1' && idx % 4 === 1 ? ['luyen-nghe', '🎧 Nghe CO'] : PRAC_CYCLE[idx % PRAC_CYCLE.length];
    const vocWords = b ? b.vocab.flatMap((g) => g.l.map((x) => x[0].replace(/\s*\([mf, ]+\)/g, '').trim())) : (u.v || []).map((x) => x.w);
    const srsTouched = vocWords.filter((w) => srs[w]).length;
    const pracDone = srsTouched >= 3 || (lesDone && gameDone);
    const allDone = lesDone && gameDone;
    return { b, ud, ut, lesDone, gameDone, gameDoneCount, gameTotal: gameKeys.length, gameHref, pHash, pLabel, pracDone, allDone };
  }

  function nextRoadmapStep(lv) {
    const ev = window.EDITO_VIEW;
    const st = ev?.getStats ? ev.getStats(lv) : null;
    if (!st) return null;
    for (let idx = 0; idx < st.units.length; idx++) {
      const u = st.units[idx];
      const f = unitFlow(u, idx, st);
      if (!f.lesDone) {
        const nextStage = f.ud + 1;
        return {
          type: 'lesson',
          u,
          idx,
          i: nextStage,
          isBai: !!f.b,
          stage: f.b?.chang?.[nextStage - 1] || null,
          ut: f.ut,
          flow: f,
        };
      }
      if (!f.gameDone && f.b) {
        return { type: 'game', u, idx, flow: f };
      }
    }
    return null;
  }

  function roadmapView() {
    const ev = window.EDITO_VIEW;
    const curLv = ev?.getLevel ? ev.getLevel() : 'A1';
    const meta = LVL_ROADMAP.find((r) => r.lv === curLv) || LVL_ROADMAP[0];
    const st = ev?.getStats ? ev.getStats(curLv) : { done: 0, total: 1, units: [], unitDone: () => 0, unitTotal: () => 3 };
    const allStats = LVL_ROADMAP.map((r) => (ev?.getStats ? ev.getStats(r.lv) : { done: 0, total: 1 }));
    const grandDone = allStats.reduce((s, x) => s + x.done, 0);
    const grandTot = allStats.reduce((s, x) => x.total, 0) || 1;
    const grandPct = Math.round((grandDone / grandTot) * 100);
    const curPct = Math.round((st.done / (st.total || 1)) * 100);
    const sk = streak();
    const totalDaysLearned = Object.keys(P.days || {}).length;
    const activeStep = nextRoadmapStep(curLv);
    const pronDone = PD.filter((_, i) => P.st[`p${i + 1}-do`] || P.st[`p${i + 1}-am`]).length;

    let nextCard = '';
    if (activeStep && activeStep.type === 'lesson') {
      const unitHref = `#edito-${activeStep.u.n}${activeStep.isBai ? `-${activeStep.i}` : ''}`;
      nextCard = `<section class="rm-next">
        <div class="rm-next-info">
          <p class="kick" style="margin:0 0 2px">Tiếp theo · ÉDITO ${curLv} · ${activeStep.isBai ? `Chặng ${activeStep.i}/${activeStep.ut}` : `Ngày ${activeStep.i}/${activeStep.ut}`}</p>
          <b style="font-size:16.5px">${esc(activeStep.u.u)}: <span lang="fr">${typo(activeStep.u.t)}</span></b>
          <div class="vi" style="font-size:13.5px;margin-top:2px">${activeStep.stage ? esc(activeStep.stage.t) : esc(activeStep.u.vi)}</div>
        </div>
        <div class="rm-next-act">
          <a class="go" href="${unitHref}">Học tiếp ›</a>
        </div>
      </section>`;
    } else if (activeStep && activeStep.type === 'game') {
      nextCard = `<section class="rm-next">
        <div class="rm-next-info">
          <p class="kick" style="margin:0 0 2px">✓ Đã xong bài · Bước tiếp theo: Chơi Game ôn bài</p>
          <b style="font-size:16.5px">🎮 ${esc(activeStep.u.u)}: <span lang="fr">${typo(activeStep.u.t)}</span></b>
        </div>
        <div class="rm-next-act">
          <a class="go" href="${activeStep.flow.gameHref}">Chơi Game ›</a>
          <a class="chip" href="#${activeStep.flow.pHash}">${activeStep.flow.pLabel}</a>
        </div>
      </section>`;
    } else {
      const nextLv = LVL_ROADMAP[LVL_ROADMAP.findIndex((x) => x.lv === curLv) + 1]?.lv;
      nextCard = `<section class="rm-next">
        <div class="rm-next-info">
          <b style="font-size:16.5px">🎉 Đã hoàn thành trọn lộ trình ÉDITO ${curLv}!</b>
        </div>
        <div class="rm-next-act">
          ${nextLv ? `<button type="button" class="go" id="rm-next-lvl" data-next="${nextLv}">Lên ÉDITO ${nextLv} ›</button>` : ''}
          <a class="chip" href="#luyen-tap">Luyện 4 kỹ năng</a>
        </div>
      </section>`;
    }

    const step0 = curLv === 'A1'
      ? `<div class="rm-card${pronDone >= 6 ? ' done' : ''}" style="margin-bottom:10px">
          <div class="rm-head">
            <div>
              <p class="kick" style="margin:0 0 2px">Bước 0 · Khởi động trước khi vào A1</p>
              <b>🔊 Phát âm chuẩn Pháp &amp; Bảng chữ cái (12 ngày âm)</b>
            </div>
            <span class="ed-pill${pronDone >= 6 ? ' ok' : ''}">${pronDone >= 6 ? '✓ Đã luyện' : `${pronDone}/12 ngày`}</span>
          </div>
          <div class="rm-pills">
            <a class="rm-pill${pronDone >= 6 ? ' ok' : ' now'}" href="#phat-am">${pronDone >= 6 ? '✓ ' : ''}🔊 Luyện phát âm &amp; IPA</a>
            <a class="rm-pill" href="#luyen-so">🔢 Nghe số · Giờ · Giá €</a>
          </div>
        </div>`
      : '';

    set(`<section class="rm-top">
        <div class="rm-top-row">
          <select id="rm-lvl-sel" aria-label="Chọn trình độ Lộ trình">
            ${LVL_ROADMAP.map((r) => {
              const ls = ev?.getStats ? ev.getStats(r.lv) : { done: 0, total: 1, units: [] };
              return `<option value="${r.lv}"${r.lv === curLv ? ' selected' : ''}>Lộ trình ${r.lv} · ${r.badge.split('·')[1]?.trim() || r.lv} (${Math.round((ls.done / (ls.total || 1)) * 100)}%)</option>`;
            }).join('')}
          </select>
          <span class="ed-pill${sk.n > 0 ? ' ok' : ''}" title="Số ngày học liên tiếp">🔥 ${sk.n} ngày${totalDaysLearned > sk.n ? ` · ${totalDaysLearned} ngày` : ''}</span>
        </div>
        <div class="prog-top"><span>ÉDITO ${curLv}: ${st.done}/${st.total} phần (${curPct}%) · Toàn A1–B2: ${grandPct}%</span><small>${esc(meta.time)}</small></div>
        <div class="prog-track"><div class="prog-fill" style="width:${curPct}%"></div></div>
        <p class="vi" style="margin:8px 0 0;font-size:13.5px">${esc(meta.goal)}</p>
      </section>
      ${nextCard}
      ${step0}
      <div class="rm-list">
        ${st.units
          .map((u, idx) => {
            const f = unitFlow(u, idx, st);
            const isNow = activeStep && activeStep.u.n === u.n;
            const lesHref = `#edito-${u.n}${f.b && !f.lesDone ? `-${f.ud + 1}` : ''}`;
            return `<div class="rm-card${f.allDone ? ' done' : isNow ? ' now' : ''}">
              <div class="rm-head">
                <div>
                  <b>${idx + 1}. ${esc(u.u)}: <span lang="fr">${typo(u.t)}</span></b>
                  <div class="vi" style="font-size:13px;margin-top:2px">${esc(u.vi)}</div>
                </div>
                <span class="ed-pill${f.allDone ? ' ok' : ''}" style="flex-shrink:0">${f.allDone ? '✓ Xong bài' : isNow ? 'Đang học' : `${f.ud}/${f.ut}`}</span>
              </div>
              <div class="rm-pills">
                <a class="rm-pill${f.lesDone ? ' ok' : isNow && activeStep.type === 'lesson' ? ' now' : ''}" href="${lesHref}">${f.lesDone ? '✓ Học bài' : `📖 Học (${f.ud}/${f.ut})`}</a>
                <a class="rm-pill${f.gameDone ? ' ok' : isNow && activeStep.type === 'game' ? ' now' : ''}" href="${f.gameHref}">${f.gameDone ? `✓ Game (${f.gameDoneCount}/${f.gameTotal || 1})` : '🎮 Chơi Game'}</a>
                <a class="rm-pill${f.pracDone ? ' ok' : ''}" href="#${f.pHash}">${f.pracDone ? '✓ ' : ''}${f.pLabel}</a>
              </div>
            </div>`;
          })
          .join('')}
      </div>`);

    const sel = $('rm-lvl-sel');
    if (sel) {
      sel.onchange = () => {
        ev?.setLevel?.(sel.value);
        roadmapView();
      };
    }
    const nextBtn = $('rm-next-lvl');
    if (nextBtn) {
      nextBtn.onclick = () => {
        ev?.setLevel?.(nextBtn.dataset.next);
        roadmapView();
      };
    }
  }

  /* ---------- mười hai ngày phát âm ---------- */
  function pron(n, step) {
    const x = PD[n - 1],
      id = 'p' + n,
      on = onward(true),
      all = SOUNDS.flatMap((g) => g.l),
      find = (k) => all.find((s) => s.i === k || s.s === k);
    set(
      `${back('lo-trinh', 'Lộ trình')}<div class="ttl"><p class="kick">Phát âm, ngày ${n} trên ${PD.length}</p><h2>${x.n}</h2></div><nav class="steps6" aria-label="Các phần của ngày"><a href="#${id}-am"${step === 'am' ? ' aria-current="step"' : ''}>Âm</a><a href="#${id}-nhai-0">Nhại</a><a href="#${id}-do"${step === 'do' ? ' aria-current="step"' : ''}>Nghe rồi chọn</a></nav><div id="box"></div>${TIP}<div class="dock" id="dock"></div>`,
    );
    const dock = () => {
      $('dock').hidden = false;
      $('dock').innerHTML =
        `<button class="go" id="nx">${on ? on.label : step === 'am' ? 'Xong, sang phần nhại' : 'Về lộ trình'}</button>`;
      $('nx').onclick = () => (on ? on.go() : (location.hash = step === 'am' ? id + '-nhai-0' : 'lo-trinh'));
    };
    if (step === 'am') {
      const ss = x.am.map(find);
      $('box').innerHTML =
        (x.abc
          ? abcCard() +
            '<div class="tip"><b>Giữ giọng bằng.</b> Tiếng Pháp không có thanh điệu. Đọc đều các âm tiết, chỉ kéo dài nhẹ ở âm tiết cuối của cụm.</div>'
          : '') + ss.map(soundCard).join('');
      bindPairs(ss);
      return dock();
    }
    /* nghe rồi chọn: ngày đầu là tên chữ cái, các ngày sau là cặp từ của âm trong ngày */
    const ps = x.abc
        ? [
            ['E', 'I'],
            ['G', 'J'],
            ['U', 'Q'],
            ['A', 'R'],
            ['B', 'P'],
            ['K', 'C'],
            ['S', 'X'],
            ['M', 'N'],
            ['H', 'A'],
            ['Y', 'I'],
          ]
        : (x.p || x.am).flatMap((k) => find(k).p || []),
      rounds = [];
    while (rounds.length < 10) rounds.push(...shuf(ps));
    $('dock').hidden = true;
    quiz(
      rounds.slice(0, 10).map((o) => {
        const a = Math.random() < 0.5 ? 0 : 1;
        return {
          k: 'nghe',
          s: o[a],
          q: x.abc ? 'Bạn nghe tên chữ nào?' : 'Bạn nghe từ nào?',
          o,
          a,
          w: IPA[o[a]] && IPA[o[1 - a]] ? `${o[a]} đọc là [${IPA[o[a]]}], ${o[1 - a]} đọc là [${IPA[o[1 - a]]}].` : '',
        };
      }),
      $('box'),
      () => {
        P.days[today()] = 1;
        keep();
        dock();
      },
      'Tập lại thẻ âm của ngày rồi làm lại một lượt.',
    );
  }

  /* ---------- bài học ---------- */
  function bar6(id, cur) {
    const b = $('b6');
    if (b && view.startsWith(id)) b.innerHTML = six(id, view.split('-')[1]);
  }
  const six = (id, cur) =>
    STEPS.map(
      ([k, n]) =>
        `<a href="#${id}-${k}"${k === cur ? ' aria-current="step"' : ''} class="${did(id, k) ? 'ok' : ''}"><span>${n.replace(' ', '<br>')}</span></a>`,
    ).join('');
  function lesson(id, step) {
    const l = L[id],
      n = +id.slice(1),
      i = STEPS.findIndex((s) => s[0] === step),
      nx = STEPS[i + 1];
    set(
      `<div class="lbar">${back('lo-trinh', 'Lộ trình')}<div class="chips"><button class="chip" data-do="ipa" aria-pressed="${S.ipa}">IPA</button><button class="chip" data-do="slow" aria-pressed="${S.slow}">Chậm</button></div></div><div class="ttl"><p class="kick">Bài ${n} · ${weekOf(id).replace('t', 'T')}</p><h2 lang="fr">${typo(l.t)}</h2><p class="vi">${l.vi}. ${l.goal}</p></div><nav class="steps6" id="b6" aria-label="Các phần của bài">${six(id, step)}</nav><div id="box"></div>${TIP}<div class="dock" id="dock"></div>`,
    );
    $('b6').querySelector('[aria-current]')?.scrollIntoView({ block: 'nearest', inline: 'center' });
    const dock = (t, f) => {
      $('dock').innerHTML = `<button class="go" id="nx">${t}</button>`;
      $('nx').onclick = f;
    };
    const on = onward(true),
      go = () => {
        mark(id, step);
        if (on) on.go();
        else location.hash = nx ? id + '-' + nx[0] : 'lo-trinh';
      };
    VIEW[step](l, id, { dock, go, next: on ? on.label : nx ? `Xong, sang phần ${nx[1]}` : 'Xong phần Nói' });
  }
  const flags = () =>
    `<div class="chips" style="margin-bottom:8px"><button class="chip" data-do="ipa" aria-pressed="${S.ipa}">Phiên âm</button><button class="chip" data-do="slow" aria-pressed="${S.slow}">Đọc chậm</button></div>`;
  const VIEW = {
    nghe(l, id, c) {
      const ans = {};
      let open = did(id, 'nghe');
      const box = $('box'),
        draw = () => {
          box.innerHTML = `<section class="card"><p class="kick">${l.where}</p><p>${open ? 'Nghe từng câu rồi đọc theo.' : 'Nghe hai lượt trước khi nhìn chữ, rồi trả lời hai câu dưới đây. Chưa hiểu hết là bình thường.'}</p><button class="go" id="all">${I.say} Nghe cả đoạn</button></section>
   ${open ? '' : `<section class="card">${l.q0.map((q, i) => `<div style="${i ? 'margin-top:20px' : ''}"><p class="q">${q[0]}</p><div class="opts">${q[1].map((o, j) => `<button class="opt ${ans[i] != null ? (j === q[2] ? 'yes' : j === ans[i] ? 'no' : '') : ''}" data-i="${i}" data-j="${j}">${o}</button>`).join('')}</div></div>`).join('')}<button class="link" id="show" style="margin-top:12px">Hiện lời thoại</button></section>`}
   ${open ? `<section class="card"><div class="chips" style="margin-bottom:8px"><button class="chip" id="mean" aria-pressed="true">Hiện nghĩa</button></div><div id="lines">${l.dl.map((x, i) => `<div class="dl" id="d${i}"><div><span class="who">${esc(x[0])}</span>${fr(x[1])}${ipa(x[1])}<p class="vi">${x[2]}</p></div>${say(x[1], '', x[0])}</div>`).join('')}</div></section>` : ''}`;
          $('all').onclick = (e) => {
            const b = e.currentTarget;
            sayBtn(b, async () => {
              const id = turn;
              for (let i = 0; i < l.dl.length; i++) {
                if (id !== turn) return;
                document.querySelectorAll('.dl.on').forEach((x) => x.classList.remove('on'));
                $('d' + i)?.classList.add('on');
                await speak(l.dl[i][1], { who: l.dl[i][0] });
                if (id === turn) await wait(350);
              }
            }).finally(() => document.querySelectorAll('.dl.on').forEach((x) => x.classList.remove('on')));
          };
          box.querySelectorAll('.opt').forEach(
            (b) =>
              (b.onclick = () => {
                if (ans[b.dataset.i] != null) return;
                ans[b.dataset.i] = +b.dataset.j;
                draw();
              }),
          );
          if ($('show'))
            $('show').onclick = () => {
              open = true;
              draw();
            };
          if ($('mean'))
            $('mean').onclick = (e) => {
              const off = $('lines').classList.toggle('nomean');
              e.currentTarget.setAttribute('aria-pressed', !off);
            };
          open
            ? c.dock(c.next, c.go)
            : c.dock('Xem lời thoại', () => {
                hush();
                open = true;
                draw();
                scrollTo(0, 0);
              });
        };
      draw();
    },
    am(l, id, c) {
      const all = SOUNDS.flatMap((g) => g.l),
        ss = l.snd.map((k) => all.find((s) => s.i === k || s.s === k)).filter(Boolean);
      $('box').innerHTML =
        (l.abc ? abcCard() : '') +
        (l.num ? '<section class="card" id="num"></section>' : '') +
        ss.map(soundCard).join('');
      if (l.num) numGame($('num'), l.num > 1 ? 100 : 69);
      bindPairs(ss);
      c.dock(c.next, c.go);
    },
    tu(l, id, c) {
      deck(
        l.v,
        $('box'),
        `<div class="tip"><b>Thẻ từ của bài.</b> Nhìn chữ, chú ý nhãn <b style="color:var(--lav)">Giống đực</b> / <b style="color:var(--red)">Giống cái</b>, đọc to rồi mới lật.</div>`,
        () => c.dock(c.next, c.go),
        () => c.dock('Bỏ qua thẻ, đi tiếp', c.go),
      );
    },
    cau(l, id, c) {
      const rd = typeof READINGS !== 'undefined' ? READINGS[id] : null;
      const rans = {};
      let showVi = false;
      const gramHtml =
        l.gr
          .map(
            (g) =>
              `<section class="card"><h3>${typo(g.n)}</h3><p style="margin-top:8px">${typo(g.p)}</p>${g.tb ? `<table class="tb">${g.tb.map((r, i) => `<tr>${r.map((x, j) => (i ? `<td>${j || (/^[a-zà-ÿ]/i.test(x) && g.tb[0].length === 2 && g.tb[0][0] !== 'Ngôi' && g.tb[0][0] !== 'Giống') ? fr(x) : `<span class="${g.tb[0][0] === 'Ngôi' ? 'fr' : ''}">${typo(x)}</span>`}</td>` : `<th>${typo(x)}</th>`)).join('')}${i ? `<td style="width:44px;padding-right:0">${say(r.slice(r.length > 2 || /Ngôi|Giống/.test(g.tb[0][0]) ? 1 : 0).join(', '))}</td>` : '<th></th>'}</tr>`).join('')}</table>` : ''}${g.nums ? `<div class="nums">${g.nums.map((x) => `<button data-say="${x[1]}"><b>${x[0]}</b><span><span lang="fr">${typo(x[1])}</span><br>${ipa(x[1])}</span></button>`).join('')}</div>` : ''}${(g.ex || []).map((x) => lineRow(...x)).join('')}</section>`,
          )
          .join('') + `<div class="tip"><b>Nên biết:</b> ${typo(l.tip)}</div>`;
      const drawRead = () => {
        const el = $('read-card');
        if (!el || !rd) return;
        el.innerHTML = `<span class="read-badge">Đọc hiểu DELF A1 · ${esc(rd.kind)}</span><h3>${esc(rd.title)}</h3><div class="read-paper" lang="fr">${esc(rd.text)}${showVi ? `<div class="read-vi" lang="vi">${esc(rd.vi)}</div>` : ''}</div><div class="chips" style="margin-bottom:14px">${say(rd.text.replace(/\n/g, '. '), 'Nghe đoạn đọc')}<button class="chip" id="r-vi" aria-pressed="${showVi}">${showVi ? 'Ẩn dịch' : 'Xem dịch'}</button></div>${rd.q
          .map(
            (q, i) =>
              `<div style="${i ? 'margin-top:16px' : ''}"><p class="q">${q[0]}</p><div class="opts">${q[1]
                .map(
                  (o, j) =>
                    `<button class="opt ${rans[i] != null ? (j === q[2] ? 'yes' : j === rans[i] ? 'no' : '') : ''}" data-ri="${i}" data-rj="${j}">${esc(o)}</button>`,
                )
                .join('')}</div>${rans[i] != null ? `<p class="vi" style="margin-top:6px">${esc(q[3])}</p>` : ''}</div>`,
          )
          .join('')}`;
        $('r-vi').onclick = () => {
          showVi = !showVi;
          drawRead();
        };
        el.querySelectorAll('[data-ri]').forEach(
          (b) =>
            (b.onclick = () => {
              if (rans[b.dataset.ri] != null) return;
              rans[b.dataset.ri] = +b.dataset.rj;
              drawRead();
            }),
        );
      };
      $('box').innerHTML =
        gramHtml +
        (rd ? '<section class="card" id="read-card"></section>' : '') +
        (EXTRA[id]?.length ? `<section class="card">${extraBox(id)}</section>` : '');
      drawRead();
      c.dock(c.next, c.go);
    },
    do(l, id, c) {
      $('dock').hidden = true;
      quiz(l.qz, $('box'), (ok, n) => {
        P.best[id] = Math.max(P.best[id] || 0, ok);
        mark(id, 'do');
        $('dock').hidden = false;
        c.dock(c.next, c.go);
      });
    },
    noi(l, id, c) {
      $('box').innerHTML =
        `<section class="card"><h3>1. Nhại từng câu</h3><p style="margin-top:8px">Nghe một câu trong hội thoại rồi nói lại ngay, giữ nguyên nhịp. ${l.dl.length} câu ngắn.</p><a class="go" href="#${id}-nhai-0">Bắt đầu nhại</a></section><section class="card"><h3>2. Nói theo đề</h3><p style="margin-top:8px">Mỗi đề có gợi ý ba bước: đào ý từ đề, chọn khung nói, ráp ý vào khung.</p>${l.pr.map((p, i) => `<a class="lesson" href="#noi-${id}-${i}"><div><b lang="fr">${typo(p.fr)}</b><span>${p.vi}${P.say[id + '-' + i] ? ` Đã nói ${P.say[id + '-' + i]} lần.` : ''}</span></div>›</a>`).join('')}</section>`;
      c.dock(c.next, c.go);
    },
  };

  /* ---------- âm ---------- */
  const PHONEME_SAY = {
    e: 'et',
    ɛ: 'haie',
    o: 'eau',
    ɔ: 'or',
    ə: 'le',
    y: 'u',
    u: 'où',
    ø: 'eux',
    œ: 'heure',
    ʁ: 'ra, ro, ru',
    ɑ̃: 'en',
    ɔ̃: 'on',
    ɛ̃: 'hein',
    ʒ: 'ja, jo, ju',
    ʃ: 'cha, cho, chu',
    ɡ: 'ga, go, gu',
    p: 'pa, po, pu',
    'wa, j, ɥi': 'oie, fille, huit',
  };
  const PHONEME_MP3 = {
    e: 'audio/ipa/e.mp3',
    ɛ: 'audio/ipa/eps.mp3',
    o: 'audio/ipa/o.mp3',
    ɔ: 'audio/ipa/open-o.mp3',
    ə: 'audio/ipa/schwa.mp3',
    y: 'audio/ipa/y.mp3',
    u: 'audio/ipa/u.mp3',
    ø: 'audio/ipa/eu.mp3',
    œ: 'audio/ipa/oe.mp3',
    ʁ: 'audio/ipa/r.mp3',
    ɑ̃: 'audio/ipa/an.mp3',
    ɔ̃: 'audio/ipa/on.mp3',
    ɛ̃: 'audio/ipa/in.mp3',
    ʒ: 'audio/ipa/zh.mp3',
    ʃ: 'audio/ipa/sh.mp3',
    ɡ: 'audio/ipa/g.mp3',
    p: 'audio/ipa/p.mp3',
    'wa, j, ɥi': 'audio/ipa/wa-j-ui.mp3',
  };
  const PHONEME_MULTI = {
    'wa, j, ɥi': [
      ['/wa/ (oi)', 'oie', 'audio/ipa/wa.mp3'],
      ['/j/ (ill, y)', 'fille', 'audio/ipa/j.mp3'],
      ['/ɥi/ (ui)', 'huit', 'audio/ipa/ui.mp3'],
    ],
  };
  const soundCard = (s) => {
    const cue = s.i ? PHONEME_SAY[s.i] || s.ex[0] : '';
    const mp3 = s.i ? PHONEME_MP3[s.i] || '' : '';
    const multi = s.i ? PHONEME_MULTI[s.i] : null;
    return `<section class="card"><div class="snd">${s.i ? `<button class="snd-ipa" type="button" data-say="${esc(cue)}"${mp3 ? ` data-mp3="${esc(mp3)}"` : ''} title="Bấm để nghe âm /${esc(s.i)}/" aria-label="Nghe âm /${esc(s.i)}/">/${esc(s.i)}/</button>` : ''}<h3>${s.i ? 'Viết là ' : ''}${esc(s.s)}</h3>${cue ? say(cue, '', '', mp3) : ''}</div>${multi ? `<div class="chips" style="margin-top:10px">${multi.map(([lbl, w, m]) => say(w, lbl, '', m)).join('')}</div>` : ''}<p style="margin-top:8px">${s.how}</p>${s.slip ? `<p class="vi"><b>Lỗi hay gặp:</b> ${s.slip}</p>` : ''}${s.ex.map((w) => `<div class="row"><div>${fr(w)} ${ipa(w)}</div>${say(w)}</div>`).join('')}${s.p ? `<div class="pair" data-pair="${esc(s.i || s.s)}"></div>` : ''}</section>`;
  };
  function bindPairs(list) {
    for (const s of list)
      if (s.p) {
        const el = [...document.querySelectorAll('[data-pair]')].find((x) => x.dataset.pair === (s.i || s.s));
        if (el) pairGame(el, s.p);
      }
  }
  /* nghe một từ, chọn từ đúng */
  function game(el, o) {
    let cur = null,
      ok = 0,
      n = 0,
      got = null;
    const play = (b) => {
      if (!cur || got != null) {
        cur = o.make();
        got = null;
      }
      draw();
      sayBtn(el.querySelector('.hear'), () => speak(cur.a, { rate: 0.8 }));
    };
    function draw() {
      el.innerHTML = `<b>${o.name}</b>${n ? ` <small>Đúng ${ok}/${n}</small>` : ''}<p class="vi" style="margin:4px 0 8px">${o.sub}</p><button class="chip say2 hear">${I.say}${!cur ? 'Nghe một từ' : got != null ? 'Từ khác' : 'Nghe lại'}</button>${cur ? `<div class="two" style="flex-wrap:wrap">${cur.o.map((w) => `<button class="opt ${got != null ? (w === cur.a ? 'yes' : w === got ? 'no' : '') : ''}" data-w="${esc(w)}"${o.num ? '' : ' lang="fr"'}>${o.num ? o.num[w] : esc(w)}</button>`).join('')}</div>` : ''}${got != null ? `<p class="why ${got === cur.a ? '' : 'n'}" aria-live="polite"><b>${got === cur.a ? 'Đúng rồi.' : 'Chưa đúng.'}</b> Bạn vừa nghe ${fr(cur.a)} ${ipa(cur.a) || ''}</p>` : ''}`;
      el.querySelector('.hear').onclick = (e) => {
        e.stopPropagation();
        play();
      };
      el.querySelectorAll('.opt').forEach(
        (b) =>
          (b.onclick = () => {
            if (got != null) return speak(b.dataset.w, { rate: 0.8 }).catch(() => {});
            got = b.dataset.w;
            n++;
            if (got === cur.a) ok++;
            draw();
          }),
      );
    }
    draw();
  }
  const pairGame = (el, p) => {
    let last;
    game(el, {
      name: 'Nghe rồi chọn',
      sub: 'Hai từ chỉ khác nhau một âm.',
      make() {
        let x;
        do x = one(p);
        while (p.length > 1 && x === last);
        last = x;
        return { a: one(x), o: x };
      },
    });
  };
  function numGame(el, top, min = 0) {
    const NUM = {};
    for (let i = min; i <= top; i++) NUM[numFr(i)] = i;
    game(el, {
      name: `Nghe số từ ${min} đến ${top}`,
      sub: 'Nghe rồi chọn con số đúng.',
      num: NUM,
      make() {
        const a =
            min === 0 && top > 69 && Math.random() < 0.6
              ? 70 + Math.floor(Math.random() * (top - 69))
              : min + Math.floor(Math.random() * (top - min + 1)),
          s = new Set([a]);
        for (const x of shuf([a + 10, a - 10, a + 1, a - 1, (a % 10) * 10, a < 10 ? a + 10 : a % 10, a + 20, a - 20, a + 5]))
          if (x >= min && x <= top && s.size < 4) s.add(x);
        while (s.size < 4) s.add(min + Math.floor(Math.random() * (top - min + 1)));
        return { a: numFr(a), o: shuf([...s]).map(numFr) };
      },
    });
  }
  const PRAC_GROUPS = [
    [
      ['the-tu', 'Thẻ từ SRS'],
      ['on-tu-vung', 'Ôn từ vựng'],
      ['chia-dong-tu', 'Chia động từ'],
      ['ngu-phap', 'Ngữ pháp'],
      ['phat-am', 'Phát âm'],
      ['luyen-so', 'Nghe số'],
    ],
    [
      ['luyen-nghe', 'Nghe CO'],
      ['doc-hieu', 'Đọc hiểu'],
      ['luyen-noi', 'Luyện nói'],
      ['luyen-viet', 'Luyện viết'],
    ],
  ];
  const practiceBar = (cur) => {
    if (cur === 'luyen-tap') return '';
    const grp = PRAC_GROUPS.find((g) => g.some(([h]) => h === cur)) || PRAC_GROUPS[0];
    return `<nav class="subtabs" aria-label="Khu luyện tập"><a href="#luyen-tap">‹ Tất cả</a>${grp
      .map(([h, n]) => `<a href="#${h}"${h === cur ? ' aria-current="page"' : ''}>${n}</a>`)
      .join('')}</nav>`;
  };
  function grammarTab() {
    let q = '',
      vIdx = 0,
      vTense = 'pres',
      gLvl = 'ALL';
    const VTENSES = [
      ['pres', 'Présent'],
      ['pc', 'Passé composé'],
      ['imp', 'Imparfait'],
      ['fut', 'Futur simple'],
      ['subj', 'Subjonctif'],
    ];
    const BAI = window.EDITO_BAI || {};
    const allG = EDITO_UNITS.flatMap((u) => {
      const lv = u.lvl || 'A1';
      const src = BAI[u.n]?.gram?.length
        ? BAI[u.n].gram.map((g) => ({ n: g.n, fm: g.vi || '', p: (g.p || []).join(' '), ex: g.ex || [] }))
        : u.gr || [];
      return src.map((g) => ({
        lvl: lv,
        uNum: u.n,
        uCode: `${lv} · ${u.u}`,
        uTitle: u.t,
        g,
        hay: `${lv} ${u.u} ${u.t} ${u.vi} ${g.n} ${g.fm || ''} ${g.p} ${(g.ex || []).map((x) => x.join(' ')).join(' ')}`.toLowerCase(),
      }));
    });
    const renderVerb = () => {
      const vb = VERBS_A1[vIdx],
        box = $('v-box');
      if (!box || !vb) return;
      const rows = vTense === 'pres' ? vb.c : (vb.tenses && vb.tenses[vTense]) || vb.c;
      box.innerHTML = `<p class="vi" style="margin:8px 0">${esc(vb.vi)}</p>
        <div class="chips" style="margin:6px 0 10px" id="vt-chips">${VTENSES.map(([k, lb]) => `<button class="chip" data-vt="${k}" aria-pressed="${k === vTense}">${lb}</button>`).join('')}</div>
        <table class="tb">${rows
          .map((c) => `<tr><td class="fr" lang="fr">${typo(c)}</td><td style="width:44px;padding-right:0">${say(c)}</td></tr>`)
          .join('')}</table>${vb.ex.map((e) => `<div class="row"><div>${fr(e)}</div>${say(e)}</div>`).join('')}`;
      $('vt-chips').onclick = (e) => {
        const b = e.target.closest('[data-vt]');
        if (!b) return;
        vTense = b.dataset.vt;
        renderVerb();
      };
    };
    const renderList = () => {
      const term = q.trim().toLowerCase(),
        base = gLvl === 'ALL' ? allG : allG.filter((x) => x.lvl === gLvl),
        list = term ? base.filter((x) => x.hay.includes(term)) : base,
        box = $('g-list');
      if (!box) return;
      $('g-cnt').textContent = `Đang hiện ${list.length} / ${base.length} điểm ngữ pháp${gLvl === 'ALL' ? ' (A1–B2)' : ` ÉDITO ${gLvl}`}`;
      box.innerHTML = list.length
        ? list
            .map(
              (x) =>
                `<details class="g-item"><summary><span class="g-tag">${esc(x.uCode)}</span><span>${typo(x.g.n)}</span></summary><div>${x.g.fm ? `<div class="ed-formula">${esc(x.g.fm)}</div>` : ''}${x.g.p ? `<p>${typo(x.g.p)}</p>` : ''}${(x.g.ex || []).map((e) => lineRow(...e)).join('')}<p style="margin-top:8px"><a class="link" href="#edito-${x.uNum}">Mở ${esc(x.uCode)} (${esc(x.uTitle)}) ›</a></p></div></details>`,
            )
            .join('')
        : '<p class="vi">Không tìm thấy điểm ngữ pháp nào khớp. Thử từ khác như <em>être, passé composé, imparfait, subjonctif, dont, avoir beau…</em></p>';
    };
    set(`${practiceBar('ngu-phap')}<h2>Tra nhanh Ngữ pháp ÉDITO A1–B2</h2>
    <p style="margin-top:6px">10 động từ cốt lõi và toàn bộ ${allG.length} điểm ngữ pháp từ A1 đến B2. Muốn tập phản xạ chia động từ thì bấm <a href="#chia-dong-tu">Chia động từ ›</a>.</p>
    <section class="card" style="margin-top:12px">
      <h3>10 động từ cốt lõi bắt buộc thuộc</h3>
      <div class="chips" style="margin-top:10px" id="v-chips">${VERBS_A1.map((vb, i) => `<button class="chip" data-vi="${i}" aria-pressed="${i === vIdx}" lang="fr">${vb.v}</button>`).join('')}</div>
      <div id="v-box"></div>
    </section>
    ${TIP}
    <section class="card">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:8px">
        <h3 style="margin:0">Kho ngữ pháp (${allG.length} chuyên đề)</h3>
        <select id="g-lvl" aria-label="Lọc ngữ pháp theo trình độ" style="padding:6px 10px;border-radius:10px;border:1.5px solid var(--rule);background:var(--bg);color:var(--ink);font:600 14px 'Be Vietnam Pro',sans-serif">
          <option value="ALL">Tất cả (A1–B2)</option>
          <option value="A1">ÉDITO A1</option>
          <option value="A2">ÉDITO A2</option>
          <option value="B1">ÉDITO B1</option>
          <option value="B2">ÉDITO B2</option>
        </select>
      </div>
      <input class="g-search" id="g-q" type="search" placeholder="Tìm nhanh: passé composé, imparfait, subjonctif, dont, conditionnel…">
      <p class="vi" id="g-cnt" style="margin-bottom:6px"></p>
      <div id="g-list"></div>
    </section>`);
    renderVerb();
    renderList();
    $('g-lvl').onchange = (e) => {
      gLvl = e.target.value;
      renderList();
    };
    $('v-chips').onclick = (e) => {
      const b = e.target.closest('[data-vi]');
      if (!b) return;
      vIdx = +b.dataset.vi;
      $('v-chips')
        .querySelectorAll('[data-vi]')
        .forEach((x) => x.setAttribute('aria-pressed', +x.dataset.vi === vIdx));
      renderVerb();
    };
    $('g-q').oninput = (e) => {
      q = e.target.value;
      renderList();
    };
  }
  function writingTab() {
    let lvl = mem.get('viet-lvl', 'A1'),
      part = mem.get('viet-part', 'msg'),
      wId = mem.get('viet-id', WRITE_A1[0].id),
      showHints = true;
    const drafts = mem.get('viet', {}),
      frmData = mem.get('viet-form', {});
    const FIELDS = [
      ['nom', 'NOM', 'Họ (viết in hoa)', 'TRAN'],
      ['prenom', 'Prénom', 'Tên gọi', 'Linh'],
      ['dob', 'Date de naissance', 'Ngày sinh (ngày/tháng/năm)', '15/08/1999'],
      ['nat', 'Nationalité', 'Quốc tịch', 'Vietnamienne'],
      ['adr', 'Adresse', 'Số nhà, tên đường', '12, rue Pasteur'],
      ['ville', 'Code postal / Ville', 'Mã bưu điện / Thành phố', '75011 Paris'],
      ['tel', 'Téléphone', 'Số điện thoại', '06 12 34 56 78'],
      ['mail', 'Courriel (E-mail)', 'Email', 'linh.tran@mail.com'],
      ['prof', 'Profession', 'Nghề nghiệp', 'Étudiante'],
    ];
    const ACC = ['é', 'è', 'ê', 'à', 'ù', 'ç', 'ô', 'î', 'û', 'œ', '’'];
    const TARGETS = { A1: [40, 65, '40–50 từ'], A2: [60, 95, '60–80 từ'], B1: [140, 210, '160–180 từ'], B2: [210, 300, '230–260 từ'] };
    const countWords = (s) => (s.trim() ? s.trim().split(/[\s'’]+/).filter(Boolean).length : 0);
    const getPrompts = (lv) => {
      if (lv === 'A1') return WRITE_A1;
      const delf = (typeof DELF_WRITE_EXT !== 'undefined' && DELF_WRITE_EXT[lv]) || [];
      const units = (typeof EDITO_UNITS !== 'undefined' ? EDITO_UNITS : []).filter((u) => (u.lvl || 'A1') === lv);
      const out = [...delf];
      units.forEach((u) => {
        const bai = window.EDITO_BAI && window.EDITO_BAI[u.n];
        const q = bai && bai.qz && bai.qz.find((x) => x.k === 'viet');
        if (q) {
          out.push({
            id: `${lv.toLowerCase()}-u${u.n}`,
            t: `${u.u}${u.t ? ` · ${u.t}` : ''}`,
            fr: q.q,
            vi: `Đề viết tổng hợp ${lv} — ${u.u}${u.t ? `: ${u.t}` : ''}`,
            tips: [
              `Áp dụng từ vựng & ngữ pháp trọng tâm của ${u.u} (${lv}).`,
              `Độ dài mục tiêu: ${(TARGETS[lv] || TARGETS.A2)[2]}.`,
            ],
            sample: q.mau || '',
            sampleVi: q.vi || '',
          });
        }
      });
      return out.length ? out : WRITE_A1;
    };
    const lvlBar = () =>
      `<div class="g-pick" style="margin:10px 0 12px"><label for="v-lvl">Trình độ:</label><select id="v-lvl" class="ed-sel">
        <option value="A1"${lvl === 'A1' ? ' selected' : ''}>DELF A1 (Tờ khai + 6 đề)</option>
        <option value="A2"${lvl === 'A2' ? ' selected' : ''}>DELF A2 (4 đề DELF + 12 đề ÉDITO)</option>
        <option value="B1"${lvl === 'B1' ? ' selected' : ''}>DELF B1 (4 đề DELF + 12 đề ÉDITO)</option>
        <option value="B2"${lvl === 'B2' ? ' selected' : ''}>DELF B2 (4 đề DELF + 12 đề ÉDITO)</option>
      </select></div>`;
    const render = () => {
      if (lvl === 'A1' && part === 'form') {
        set(`${practiceBar('luyen-viet')}<h2>Luyện viết DELF A1–B2</h2>${lvlBar()}
        <div class="chips" style="margin:0 0 14px">
          <button class="chip" data-vp="form" aria-pressed="true">Phần 1: Điền tờ khai (Formulaire)</button>
          <button class="chip" data-vp="msg" aria-pressed="false">Phần 2: Viết 40–50 từ (6 đề)</button>
        </div>
        <section class="card">
          <h3>Fiche d’inscription — Tờ khai đăng ký</h3>
          <p class="vi" style="margin-top:4px">Phần 1 bài thi viết DELF A1 (10/25 điểm). Thử tự điền thông tin của bạn bằng tiếng Pháp.</p>
          <div class="chips" style="margin-top:10px">
            <button class="chip" id="f-hint" aria-pressed="${showHints}">${showHints ? 'Ẩn gợi ý tiếng Việt' : 'Hiện gợi ý tiếng Việt'}</button>
            <button class="chip" id="f-fill">Điền thử mẫu</button>
            <button class="chip" id="f-clr">Xoá trắng</button>
          </div>
          <div class="frm-grid">${FIELDS.map(
            ([k, frL, viL, ph]) =>
              `<div class="frm-f"><label for="f-${k}"><span lang="fr">${frL}</span>${showHints ? `<small>(${viL})</small>` : ''}</label><input id="f-${k}" data-fk="${k}" value="${esc(frmData[k] || '')}" placeholder="${showHints ? ph : ''}"></div>`,
          ).join('')}</div>
          <div class="btn-row"><button class="go" id="f-chk">Kiểm tra tờ khai</button></div>
          <p class="note" id="f-msg" style="margin-top:8px"></p>
        </section>`);
        document.querySelectorAll('[data-fk]').forEach(
          (inp) =>
            (inp.oninput = () => {
              frmData[inp.dataset.fk] = inp.value;
              mem.set('viet-form', frmData);
            }),
        );
        $('f-hint').onclick = () => {
          showHints = !showHints;
          render();
        };
        $('f-fill').onclick = () => {
          FIELDS.forEach(([k, , , ph]) => (frmData[k] = ph));
          mem.set('viet-form', frmData);
          render();
        };
        $('f-clr').onclick = () => {
          FIELDS.forEach(([k]) => delete frmData[k]);
          mem.set('viet-form', frmData);
          render();
        };
        $('f-chk').onclick = () => {
          const miss = FIELDS.filter(([k]) => !(frmData[k] || '').trim());
          $('f-msg').textContent = miss.length
            ? `Còn ${miss.length} ô chưa điền: ${miss.map((x) => x[1]).join(', ')}.`
            : '✅ Tuyệt vời! Bạn đã điền đủ 9/9 mục của tờ khai DELF A1.';
        };
      } else {
        const list = getPrompts(lvl),
          w = list.find((x) => x.id === wId) || list[0],
          [minW, maxW, labelW] = TARGETS[lvl] || TARGETS.A1,
          txt = drafts[w.id] || '',
          wc = countWords(txt);
        wId = w.id;
        set(`${practiceBar('luyen-viet')}<h2>Luyện viết DELF A1–B2</h2>${lvlBar()}
        ${lvl === 'A1' ? `<div class="chips" style="margin:0 0 12px"><button class="chip" data-vp="form" aria-pressed="false">Phần 1: Điền tờ khai (Formulaire)</button><button class="chip" data-vp="msg" aria-pressed="true">Phần 2: Viết 40–50 từ (6 đề)</button></div>` : ''}
        <div class="g-pick" style="margin:0 0 14px"><label for="v-sel">Chọn đề:</label><select id="v-sel" class="ed-sel">${list
          .map((x, i) => `<option value="${esc(x.id)}"${x.id === w.id ? ' selected' : ''}>${i + 1}. ${esc(x.t)}${drafts[x.id] && drafts[x.id].trim() ? ' ✓' : ''}</option>`)
          .join('')}</select></div>
        <section class="card">
          <p class="kick">Đề viết DELF ${lvl} · Mục tiêu ${labelW}</p>
          <p class="${lvl === 'A1' ? 'fr' : ''}"${lvl === 'A1' ? ' lang="fr"' : ''} style="margin-top:6px;font-weight:600">${lvl === 'A1' ? typo(w.fr) : esc(w.fr)}</p>
          ${w.vi ? `<p class="vi">${esc(w.vi)}</p>` : ''}
          <ul style="margin:8px 0 10px;font-size:14px">${w.tips.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
          <div class="acc-bar" aria-label="Chèn nhanh chữ có dấu tiếng Pháp">${ACC.map((c) => `<button type="button" data-ac="${c}">${c}</button>`).join('')}</div>
          ${
            lvl !== 'A1'
              ? `<div class="chips" style="margin:6px 0 8px" aria-label="Chèn nhanh liên từ nối câu">${[
                  "Tout d'abord, ",
                  'Ensuite, ',
                  'Cependant, ',
                  'En revanche, ',
                  'Par conséquent, ',
                  'En conclusion, ',
                ]
                  .map((c) => `<button type="button" class="chip" data-ac="${esc(c)}" style="padding:4px 9px;font-size:12.5px">+ ${esc(c.trim())}</button>`)
                  .join('')}</div>`
              : ''
          }
          <textarea class="w-area" id="w-in" lang="fr" placeholder="Viết bài tiếng Pháp của bạn tại đây…">${esc(txt)}</textarea>
          <div class="w-meta">
            <span class="w-cnt${wc >= minW && wc <= maxW ? ' ok' : ''}" id="w-cnt">${wc} từ ${wc >= minW && wc <= maxW ? `✓ Đạt chuẩn ${labelW}` : `(mục tiêu: ${labelW})`}</span>
            <small>Tự động lưu nháp</small>
          </div>
        </section>
        ${TIP}
        ${
          lvl !== 'A1'
            ? `<section class="card">${fold(
                '✉️ Khung mẫu Thư trang trọng (Lettre formelle B1–B2) & Kho liên từ',
                `<div class="read-paper" style="font-size:14px;line-height:1.65">
                  <p style="margin:0 0 6px"><b>1. Mở thư trang trọng:</b> <span lang="fr">Madame, Monsieur, / Monsieur le Maire, / Madame la Directrice,</span></p>
                  <p style="margin:0 0 6px"><b>2. Nêu lý do viết:</b> <span lang="fr">Je me permets de vous écrire afin de vous faire part de… / Suite à votre annonce…</span></p>
                  <p style="margin:0 0 6px"><b>3. Trình bày luận điểm:</b> <span lang="fr">Tout d’abord… De plus… Cependant, il convient de souligner que…</span></p>
                  <p style="margin:0 0 6px"><b>4. Đề xuất giải pháp:</b> <span lang="fr">C’est pourquoi je vous propose de… / Il serait souhaitable que (+ Subjonctif)…</span></p>
                  <p style="margin:0"><b>5. Kết thư chuẩn DELF:</b> <span lang="fr">Dans l’attente de votre réponse, je vous prie d’agréer, Madame, Monsieur, l’expression de mes salutations distinguées.</span></p>
                </div>
                ${(typeof CONNECTORS_B1_B2 !== 'undefined' ? CONNECTORS_B1_B2 : [])
                  .map(
                    (g) =>
                      `<p class="kick" style="margin:12px 0 4px">${esc(g.cat)}</p>${g.items.map(([f, v]) => lineRow(f, v)).join('')}`,
                  )
                  .join('')}`,
              )}</section>`
            : ''
        }
        ${w.sample ? `<section class="card">${fold('Xem bài mẫu tham khảo & nghe đọc', `<div class="read-paper" lang="fr">${esc(w.sample)}<div class="read-vi" lang="vi">${esc(w.sampleVi)}</div></div><div class="chips">${say(w.sample.replace(/\n/g, '. '), 'Nghe bài mẫu')}</div>`)}</section>` : ''}`);
        const ta = $('w-in');
        const upd = () => {
          drafts[w.id] = ta.value;
          mem.set('viet', drafts);
          const n = countWords(ta.value),
            el = $('w-cnt');
          el.textContent = `${n} từ ${n >= minW && n <= maxW ? `✓ Đạt chuẩn ${labelW}` : `(mục tiêu: ${labelW})`}`;
          el.classList.toggle('ok', n >= minW && n <= maxW);
        };
        ta.oninput = upd;
        document.querySelectorAll('[data-ac]').forEach(
          (b) =>
            (b.onclick = () => {
              const ins = b.dataset.ac,
                s = ta.selectionStart ?? ta.value.length,
                e = ta.selectionEnd ?? ta.value.length;
              ta.value = ta.value.slice(0, s) + ins + ta.value.slice(e);
              ta.focus();
              ta.setSelectionRange(s + ins.length, s + ins.length);
              upd();
            }),
        );
        $('v-sel').onchange = (e) => {
          wId = e.target.value;
          mem.set('viet-id', wId);
          render();
        };
      }
      $('v-lvl').onchange = (e) => {
        lvl = e.target.value;
        mem.set('viet-lvl', lvl);
        if (lvl !== 'A1') part = 'msg';
        const first = getPrompts(lvl)[0];
        if (first) {
          wId = first.id;
          mem.set('viet-id', wId);
        }
        render();
      };
      document.querySelectorAll('[data-vp]').forEach(
        (b) =>
          (b.onclick = () => {
            part = b.dataset.vp;
            mem.set('viet-part', part);
            render();
          }),
      );
    };
    render();
  }
  const abcCard = () =>
    `<section class="card"><h3>Bảng chữ cái</h3><p class="vi" style="margin:6px 0 10px">Chạm vào chữ để nghe tên chữ. Để ý E, G, J, H, R, U, W, Y vì khác tiếng Việt và tiếng Anh.</p><div class="abc">${ABC.map((a, i) => `<button data-say="${a}"><b>${a}</b><span class="ipa">${ABCI[i]}</span></button>`).join('')}</div></section>`;
  function sounds() {
    set(
      `${practiceBar('phat-am')}<h2>Phát âm &amp; Nghe số</h2><p style="margin-top:8px">Ký hiệu trong ngoặc là phiên âm quốc tế (IPA). Mỗi ký hiệu là đúng một âm. Dấu ‿ là chỗ nối âm giữa hai từ.</p><div class="tip"><b>Trước hết:</b> tiếng Pháp không có thanh điệu. Giữ giọng gần như bằng, rồi kéo dài nhẹ ở âm tiết cuối của cụm.</div><section class="card"><h3>12 ngày phát âm &amp; Nghe số · Giờ · Giá tiền</h3><p class="vi" style="margin:6px 0 10px">Hai tuần đầu của lộ trình + phản xạ nghe số đếm, số lớn, giờ giấc và giá tiền DELF.</p><div class="chips">${PD.map((x, i) => `<a class="chip" href="#p${i + 1}-am">${i + 1}. ${x.n}</a>`).join('')}<a class="chip" href="#luyen-so" aria-pressed="true">🔢 Nghe số · Giờ · Giá € →</a></div></section>${TIP}${SOUNDS.map((g) => `<h2 style="margin:24px 0 12px">${g.g}</h2>${g.l.map(soundCard).join('')}`).join('')}<h2 style="margin:24px 0 12px">Bảng chữ cái</h2>${abcCard()}`,
    );
    bindPairs(SOUNDS.flatMap((g) => g.l));
  }
  function numbersTab() {
    let mode = mem.get('num-mode', '0-100');
    const MODES = {
      '0-20': [0, 20, '0–20 (cơ bản)'],
      '0-69': [0, 69, '0–69 (tuổi, ngày)'],
      '70-99': [70, 99, '70–99 (dễ nhầm)'],
      '0-100': [0, 100, '0–100 (tổng hợp)'],
      '100-9999': [100, 9999, '100–9.999 (số lớn)'],
      time: [0, 0, '🕐 Giờ giấc (DELF)'],
      price: [0, 0, '💶 Giá tiền (€)'],
    };
    const render = () => {
      const [lo, hi] = MODES[mode] || [0, 100];
      set(
        `${practiceBar('luyen-so')}<h2>Luyện nghe số · Giờ · Giá tiền</h2><p style="margin-top:6px">Số 70–99 (<em>soixante-dix</em>, <em>quatre-vingts</em>), số lớn, giờ giấc và giá tiền là những bẫy nghe kinh điển trong bài thi DELF.</p><div class="chips" style="margin:12px 0">${Object.entries(MODES)
          .map(([k, v]) => `<button class="chip" data-nm="${k}" aria-pressed="${k === mode}">${v[2]}</button>`)
          .join('')}</div>${TIP}<section class="card" id="numbox"></section>`,
      );
      document.querySelectorAll('[data-nm]').forEach(
        (b) =>
          (b.onclick = () => {
            mode = b.dataset.nm;
            mem.set('num-mode', mode);
            render();
          }),
      );
      const box = $('numbox');
      if (mode === '100-9999') {
        const POOL = [
          105, 120, 150, 185, 200, 240, 315, 375, 450, 520, 680, 790, 840, 950, 1000, 1250, 1480, 1789, 1995, 2024, 2026,
          2450, 3600, 4850, 5200, 7500, 8900, 9999,
        ];
        const NUM = {};
        POOL.forEach((n) => (NUM[numFr(n)] = n.toLocaleString('vi-VN')));
        game(box, {
          name: 'Nghe số lớn (100–9.999)',
          sub: 'Luyện nghe năm sinh, dân số, khoảng cách và số tiền lớn.',
          num: NUM,
          make() {
            const a = one(POOL),
              o = [a, ...shuf(POOL.filter((x) => x !== a)).slice(0, 3)];
            return { a: numFr(a), o: shuf(o).map(numFr) };
          },
        });
      } else if (mode === 'time') {
        const TIMES = [
          ['Il est huit heures.', '08h00'],
          ['Il est huit heures et quart.', '08h15'],
          ['Il est neuf heures et demie.', '09h30'],
          ['Il est dix heures moins le quart.', '09h45'],
          ['Il est midi.', '12h00 (trưa)'],
          ['Il est midi et demi.', '12h30'],
          ['Il est quatorze heures quinze.', '14h15'],
          ['Il est quatorze heures trente.', '14h30'],
          ['Il est quinze heures quarante-cinq.', '15h45'],
          ['Il est seize heures vingt.', '16h20'],
          ['Il est dix-sept heures dix.', '17h10'],
          ['Il est dix-huit heures cinquante.', '18h50'],
          ['Il est dix-neuf heures trente.', '19h30'],
          ['Il est vingt heures quinze.', '20h15'],
          ['Il est vingt et une heures quarante.', '21h40'],
          ['Il est minuit.', '00h00 (đêm)'],
        ];
        const NUM = Object.fromEntries(TIMES);
        game(box, {
          name: 'Nghe giờ giấc chuẩn DELF',
          sub: 'Phân biệt giờ 12h (et quart, et demie, moins le quart) và giờ 24h (nhà ga, sân bay).',
          num: NUM,
          make() {
            const pick = one(TIMES)[0],
              o = [pick, ...shuf(TIMES.map((x) => x[0]).filter((x) => x !== pick)).slice(0, 3)];
            return { a: pick, o: shuf(o) };
          },
        });
      } else if (mode === 'price') {
        const PRICES = [
          ['trois euros cinquante', '3,50 €'],
          ['quatre euros vingt', '4,20 €'],
          ['sept euros quatre-vingts', '7,80 €'],
          ['douze euros cinquante', '12,50 €'],
          ['quinze euros quatre-vingt-dix', '15,90 €'],
          ['dix-neuf euros cinquante', '19,50 €'],
          ['vingt-quatre euros', '24,00 €'],
          ['trente-huit euros cinquante', '38,50 €'],
          ['quarante-neuf euros quatre-vingt-dix', '49,90 €'],
          ['soixante-quinze euros', '75,00 €'],
          ['quatre-vingt-cinq euros', '85,00 €'],
          ['quatre-vingt-dix-neuf euros', '99,00 €'],
          ['cent vingt euros', '120,00 €'],
          ['deux cent quarante euros', '240,00 €'],
          ['quatre cent vingt euros', '420,00 €'],
          ['huit cent quarante euros', '840,00 €'],
        ];
        const NUM = Object.fromEntries(PRICES);
        game(box, {
          name: 'Nghe giá tiền (€)',
          sub: 'Rất thường gặp khi mua hàng, đặt vé tàu và bài nghe DELF A1–A2.',
          num: NUM,
          make() {
            const pick = one(PRICES)[0],
              o = [pick, ...shuf(PRICES.map((x) => x[0]).filter((x) => x !== pick)).slice(0, 3)];
            return { a: pick, o: shuf(o) };
          },
        });
      } else {
        numGame(box, hi, lo);
      }
    };
    render();
  }
  function reviewHub() {
    const due = window.LUYEN_MOI?.getDueCount ? window.LUYEN_MOI.getDueCount() : 0;
    const mastered = window.LUYEN_MOI?.getMasteredCount ? window.LUYEN_MOI.getMasteredCount() : 0;
    const totalVoc = window.LUYEN_MOI?.getTotalVocabCount
      ? window.LUYEN_MOI.getTotalVocabCount()
      : typeof VOCAB_A1 !== 'undefined'
        ? VOCAB_A1.length
        : 501;
    const chiaG = typeof CHIA_GROUPS !== 'undefined' ? CHIA_GROUPS.length : 13;
    const chiaN = typeof CHIA_ITEMS !== 'undefined' ? CHIA_ITEMS.length : 128;
    const coN = window.LUYEN_MOI?.getListeningCount ? window.LUYEN_MOI.getListeningCount() : 20;
    set(
      `<section class="lt-sec" style="margin-top:4px">
        <p class="kick">1 · Nền tảng Từ vựng · Ngữ pháp · Phát âm</p>
        <div class="quick-grid">
          <a class="qtile" href="#the-tu"><span class="qi">🃏</span><div class="qt-body"><b>Flashcard SRS &amp; le/la <span class="lt-badge">A1–B2</span></b><span>${totalVoc} từ · ${mastered} thuộc · ${due} chờ ôn</span></div></a>
          <a class="qtile" href="#on-tu-vung"><span class="qi">🎯</span><div class="qt-body"><b>Ôn từ vựng <span class="lt-badge">A1–B2</span></b><span>Pháp–Việt · Việt–Pháp · Viết từ</span></div></a>
          <a class="qtile" href="#chia-dong-tu"><span class="qi">⚡</span><div class="qt-body"><b>Chia động từ <span class="lt-badge">A1–B2</span></b><span>${chiaG} nhóm thì · ${chiaN} câu phản xạ</span></div></a>
          <a class="qtile" href="#ngu-phap"><span class="qi">📖</span><div class="qt-body"><b>Tra cứu Ngữ pháp <span class="lt-badge">A1–B2</span></b><span>Toàn bộ chuyên đề + 10 động từ 5 thì</span></div></a>
          <a class="qtile" href="#phat-am"><span class="qi">🔊</span><div class="qt-body"><b>Phát âm &amp; Nghe số <span class="lt-badge">A1–A2</span></b><span>22 IPA · 12 ngày âm · Số lớn · Giờ · Giá €</span></div></a>
        </div>
      </section>
      <section class="lt-sec">
        <p class="kick">2 · Luyện 4 kỹ năng DELF</p>
        <div class="quick-grid">
          <a class="qtile" href="#luyen-nghe"><span class="qi">🎧</span><div class="qt-body"><b>Nghe hiểu (CO) <span class="lt-badge">A1–B2</span></b><span>${coN} bài MP3 · ${coN * 4} câu QCM + Transcript</span></div></a>
          <a class="qtile" href="#doc-hieu"><span class="qi">📄</span><div class="qt-body"><b>Đọc hiểu (CE) <span class="lt-badge">A1–B2</span></b><span>128 văn bản tự chấm + lưu tiến độ ✓</span></div></a>
          <a class="qtile" href="#luyen-noi"><span class="qi">🎙️</span><div class="qt-body"><b>Luyện nói (PO) <span class="lt-badge">A1–B2</span></b><span>88 đề nói DELF + 24 thẻ hỏi + Liên từ</span></div></a>
          <a class="qtile" href="#luyen-viet"><span class="qi">✍️</span><div class="qt-body"><b>Luyện viết (PE) <span class="lt-badge">A1–B2</span></b><span>54 đề viết DELF + Thư trang trọng</span></div></a>
        </div>
      </section>`,
    );
  }

  /* ---------- thẻ từ ---------- */
  function deck(words, box, intro, done, idle) {
    let q = shuf(words),
      n = words.length,
      flip = false;
    idle?.();
    const list = `<section class="card" style="margin-top:14px">${fold(`Xem cả ${words.length} từ`, words.map((w) => wordRow(w[0], w[1])).join(''))}</section>`;
    const draw = () => {
      if (!q.length) {
        box.innerHTML = `<section class="card"><h2>Hết chồng thẻ</h2><p style="margin-top:8px">Bạn đã nhớ ${n} từ. Mai mở lại một lần nữa thì nhớ lâu hơn.</p><button class="chip" id="re">Làm lại từ đầu</button></section>${list}`;
        $('re').onclick = () => {
          q = shuf(words);
          flip = false;
          draw();
        };
        done?.();
        return;
      }
      const w = q[0];
      box.innerHTML = `${intro}<div class="bar" role="img" aria-label="Đã nhớ ${n - q.length} trên ${n}"><i style="width:${((n - q.length) / n) * 100}%"></i></div><div class="fc" id="fc">${genBadge(w[0])}${fr(w[0])}${ipa(w[0])}${say(w[0])}${flip ? `<hr><span class="m">${w[1]}</span><span>${fr(w[2])} ${say(w[2], 'Nghe câu')}</span>${ipa(w[2])}<span class="vi">${w[3]}</span>` : ''}</div>
    <div class="two" style="margin-top:12px">${flip ? '<button class="chip" id="no">Chưa nhớ</button><button class="chip" id="yes" aria-pressed="true">Nhớ rồi</button>' : '<button class="chip" id="flip" aria-pressed="true">Lật xem nghĩa</button>'}</div>${list}`;
      if (flip) {
        $('no').onclick = () => mv(0);
        $('yes').onclick = () => mv(1);
      } else
        $('flip').onclick = () => {
          flip = true;
          draw();
        };
    };
    const mv = (k) => {
      hush();
      const w = q.shift();
      P.know[w[0]] = [k, Date.now()];
      P.days[today()] = 1;
      keep();
      if (!k) q.push(w);
      flip = false;
      draw();
    };
    draw();
  }

  /* ---------- câu đố ---------- */
  function quiz(items, box, done, low = 'Nên xem lại phần Ngữ pháp rồi làm lại một lượt.') {
    let i = 0,
      ok = 0,
      got = null,
      put = [];
    const miss = [];
    const next = () => {
      i++;
      got = null;
      put = [];
      hush();
      i < items.length ? draw() : end();
    };
    function end() {
      box.innerHTML = `<section class="card"><h2>Đúng ${ok}/${items.length} câu</h2><p style="margin-top:8px">${ok === items.length ? 'Bạn nắm bài này rồi.' : ok >= items.length * 0.7 ? 'Ổn rồi. Đọc lại mấy câu sai dưới đây là đủ.' : low}</p>${miss.map((q) => `<div class="why n"><p>${typo(q.q)}</p><p><b>Đáp án:</b> ${q.k === 'xep' ? fr(q.s) : typo(q.o[q.a])}${q.k === 'nghe' ? `, câu nghe là ${fr(q.s)}` : ''}</p>${q.w ? `<p class="vi">${typo(q.w)}</p>` : ''}</div>`).join('')}<button class="chip" id="re" style="margin-top:14px">Làm lại</button></section>`;
      $('re').onclick = () => quiz(items, box, done);
      done?.(ok, items.length);
      scrollTo(0, 0);
    }
    function draw() {
      const q = items[i],
        ans = got != null,
        right = q.k === 'xep' ? got === q.s : got === q.a;
      q.mix ??= q.k === 'xep' ? shuf(q.o.map((t, j) => [t, j])) : null;
      box.innerHTML = `<div class="bar" role="img" aria-label="Câu ${i + 1} trên ${items.length}"><i style="width:${(i / items.length) * 100}%"></i></div><section class="card"><p class="kick">Câu ${i + 1}/${items.length}</p><p class="q">${typo(q.q)}</p>${q.k === 'nghe' ? `<div style="margin-bottom:12px">${say(q.s, 'Nghe')}</div>` : ''}
    ${
      q.k === 'xep'
        ? `<div class="slots" aria-label="Câu của bạn">${put.map((j, k) => `<button class="chip" data-un="${k}" lang="fr"${ans ? ' disabled' : ''}>${typo(q.o[j])}</button>`).join('')}</div>${
            ans
              ? ''
              : `<div class="chips">${q.mix
                  .filter((x) => !put.includes(x[1]))
                  .map((x) => `<button class="chip" data-put="${x[1]}" lang="fr">${typo(x[0])}</button>`)
                  .join('')}</div>`
          }`
        : `<div class="opts">${q.o.map((o, j) => `<button class="opt ${ans ? (j === q.a ? 'yes' : j === got ? 'no' : '') : ''}" data-j="${j}">${typo(o)}</button>`).join('')}</div>`
    }
    ${ans ? `<div class="why ${right ? '' : 'n'}" aria-live="polite"><p><b>${right ? 'Đúng rồi.' : 'Chưa đúng.'}</b> ${q.w ? typo(q.w) : ''}</p>${q.k === 'chon' ? '' : `<div class="row"><div>${fr(q.s)} ${ipa(q.s)}</div>${say(q.s)}</div>`}</div>` : ''}</section>${ans ? `<button class="go" id="qn">${i + 1 < items.length ? 'Câu tiếp' : 'Xem kết quả'}</button>` : q.k === 'xep' && put.length === q.o.length ? '<button class="go" id="chk">Kiểm tra</button>' : ''}`;
      box.querySelectorAll('.opt').forEach(
        (b) =>
          (b.onclick = () => {
            if (got == null) judge(+b.dataset.j);
          }),
      );
      box.querySelectorAll('[data-put]').forEach(
        (b) =>
          (b.onclick = () => {
            put.push(+b.dataset.put);
            draw();
          }),
      );
      box.querySelectorAll('[data-un]').forEach(
        (b) =>
          (b.onclick = () => {
            put.splice(+b.dataset.un, 1);
            draw();
          }),
      );
      if ($('chk')) $('chk').onclick = () => judge(put.map((j) => q.o[j]).join(' '));
      if ($('qn')) {
        $('qn').onclick = next;
        $('qn').scrollIntoView({ block: 'nearest' });
      }
    }
    function judge(v) {
      const q = items[i];
      got = v;
      (q.k === 'xep' ? v === q.s : v === q.a) ? ok++ : miss.push(q);
      draw();
    }
    draw();
  }

  /* ---------- nhại từng câu ---------- */
  const mine = {};
  function shadow(id, i) {
    const l = SRC[id],
      les = !!L[id],
      x = l.dl[i],
      k = id + ':' + i,
      on = onward(true),
      last = i === l.dl.length - 1 || (!!on && i === on.it.to);
    const out = les ? id + '-noi' : id[0] === 'p' && !on ? id + '-do' : 'lo-trinh';
    if (!x) return location.replace('#' + out);
    let ph = 'idle',
      heard = null;
    const draw = () => {
      const m = mine[k];
      set(`${les ? back(id + '-noi', 'Phần Nói') : id[0] === 'p' ? back(id + '-am', 'Âm của ngày ' + id.slice(1)) : back('lo-trinh', 'Lộ trình')}<section class="card"><p class="kick">Nhại ${les ? 'câu' : id[0] === 'p' ? 'cụm' : 'câu mẫu'} ${i + 1}/${l.dl.length}${x[0] ? `, lời của ${esc(x[0])}` : ''}</p><p class="prompt" lang="fr" translate="no">${typo(x[1])}</p>${ipa(x[1])}<p class="vi">${x[2]}</p><div class="chips">${say(x[1], 'Nghe', x[0])}<button class="chip" data-do="slow" aria-pressed="${S.slow}">Đọc chậm</button><button class="chip" data-do="ipa" aria-pressed="${S.ipa}">Phiên âm</button></div>${TIP}${m?.url ? tryHtml(m, 'Giọng của bạn') : ''}</section>
   ${SR && !earOff ? `<section class="card"><h3>Để máy nghe thử</h3><p class="vi" style="margin-top:6px">Máy đổi lời bạn nói thành chữ để xem từ nào nghe chưa ra. Trình duyệt có thể gửi giọng nói tới Apple hoặc Google để làm việc này.</p><button class="chip" id="ear">${ph === 'ear' ? 'Đang nghe, bạn nói đi' : 'Nói cho máy nghe'}</button>${heard ? heardHtml(heard) : ''}</section>` : heard ? heardHtml(heard) : ''}<div class="dock" id="dock"></div>`);
      dock();
      if ($('ear'))
        $('ear').onclick = () => {
          if (ph === 'ear') return;
          ph = 'ear';
          heard = null;
          draw();
          listen(x[1], (r) => {
            if (view !== `${id}-nhai-${i}`) return;
            ph = 'idle';
            heard = r;
            P.days[today()] = 1;
            keep();
            draw();
          });
        };
    };
    const dock = () => {
      const d = $('dock');
      d.innerHTML =
        ph === 'hear'
          ? '<div class="time"><p>Đang đọc mẫu, đọc xong là tới lượt bạn</p></div>'
          : ph === 'talk'
            ? `<div class="time live"><p>${mr ? '<i class="rd"></i>Đang ghi âm' : 'Tới lượt bạn, nói lại câu này'}</p><span class="big" id="clock"></span></div><div class="bar"><i id="cbar" style="width:100%"></i></div><button class="go" id="stop">Nói xong</button>`
            : ph === 'wait'
              ? '<div class="time"><p>Đang lưu…</p></div>'
              : `<div class="two">${i && !mine[k] ? `<a class="chip" href="#${id}-nhai-${i - 1}">Câu trước</a>` : ''}${mine[k] ? '<button class="chip" id="play">Nhại lại</button>' : ''}${mine[k] ? (last && on ? `<button class="go" id="onw" style="flex:1.6;font-size:17px">${on.label}</button>` : `<a class="go" href="#${last ? out : id + '-nhai-' + (i + 1)}" style="flex:1.6">${last ? 'Xong phần nhại' : 'Câu tiếp'}</a>`) : '<button class="go" id="play" style="flex:1.6">Nghe rồi nhại</button>'}</div>`;
      if ($('onw')) $('onw').onclick = on.go;
      if ($('play')) $('play').onclick = play;
      if ($('stop')) $('stop').onclick = end;
    };
    async function play() {
      wake();
      hush();
      const sp = speak(x[1], { who: x[0] });
      stopKeep();
      const my = ++run;
      ph = 'hear';
      dock();
      try {
        await sp;
      } catch (e) {
        if (my !== run) return;
        if (e?.code === 'none') tip(NOVOICE);
        else if (e?.code === 'stopped') {
          ph = 'idle';
          return dock();
        }
      }
      if (my !== run) return;
      if (mic === 'ask') {
        await askMic();
        if (my !== run) return;
      }
      if (S.rec && mic === 'ok')
        try {
          const r = await startRec();
          if (my !== run) return void r.stop();
          mr = r;
        } catch {
          mic = 'no';
          tip(WHY);
        }
      ph = 'talk';
      dock();
      beep(990);
      countdown(Math.max(5, Math.round(x[1].split(' ').length / 1.2) + 3), end);
    }
    const stopKeep = () => {
      clearInterval(tick);
      const m = mr;
      mr = null;
      m?.stop();
    };
    async function end() {
      if (ph !== 'talk') return;
      const my = ++run;
      clearInterval(tick);
      ph = 'wait';
      dock();
      const m = mr;
      mr = null;
      const r = m ? await m.stop() : null;
      if (my !== run) return;
      if (mine[k]?.url) URL.revokeObjectURL(mine[k].url);
      mine[k] = r || {};
      P.days[today()] = 1;
      keep();
      ph = 'idle';
      draw();
    }
    draw();
  }

  /* ---------- nói theo đề, gợi ý ba bước ---------- */
  const PR = typeof SPEAK_A1 !== 'undefined' ? SPEAK_A1 : [];
  const gaps = (s) => typo(s).replace(/…/g, '<i class="gap"></i>'),
    gapv = (s) => esc(s).replace(/…/g, '<i class="gap"></i>');
  function idea(p) {
    const F = FRAMES;
    const s1 = `<p class="kick">Từ khoá trong đề</p>${p.k.map((x) => `<div class="kwd"><b lang="fr">${typo(x[0])}</b><span>${typo(x[1])}</span></div>`).join('')}<p class="kick" style="margin-top:14px">Tự hỏi mấy câu, mỗi câu ra một ý</p>${p.h.map((x) => `<div class="ask"><b>${typo(x[0])}</b><span>Ví dụ: ${typo(x[1])}</span></div>`).join('')}<p class="note">Thay ví dụ bằng chuyện của bạn. Mỗi ý nhớ một hai chữ là đủ.</p>`;
    const s2 = p.f
      .map(
        ([c, w]) =>
          `<div class="frm${c === p.use ? ' on' : ''}"><b>${typo(F[c][0])}</b><p>${typo(w)}</p><p class="path">${typo(F[c][2])}</p>${fold('Khung này là gì, nói câu nào', `<p>${typo(F[c][1])}</p>${F[c][3].map((x) => wordRow(x[0], x[1])).join('')}`, 'mini')}${c === p.use ? '<span class="tag">Dùng ở bước 3</span>' : ''}</div>`,
      )
      .join('');
    const s3 = `<ol class="rap">${p.p.map((x) => `<li><b>${typo(x[0])}</b><span class="start" lang="fr" translate="no">${gaps(x[1])}</span><p class="vi">${gapv(x[2])}</p><div class="fill"><b>Điền thử</b>${lineRow(x[3], x[4])}</div></li>`).join('')}</ol><p class="note">Khung để dựa vào thôi. Lượt đầu nói theo câu điền thử, lượt hai đổi sang chuyện của bạn.</p>`;
    return `<section class="card">${fold('1. Đào ý từ đề', s1, 'step')}${fold('2. Chọn khung nói', s2, 'step')}${fold('3. Ráp ý vào khung', s3, 'step')}${fold('Bài mẫu', `<p style="font-size:18px;line-height:1.7" lang="fr" translate="no">${p.p.map((x) => typo(x[3])).join(' ')}</p><p class="vi">${p.p.map((x) => esc(x[4])).join(' ')}</p><button class="chip say2" data-say="${esc(p.p.map((x) => x[3]).join(' '))}">${I.say}Nghe bài mẫu</button>`, 'sample')}</section>`;
  }
  const CHECK = [
    'Nói hết các bước của khung',
    'Không chen tiếng Việt',
    'Đọc được chỗ nối âm',
    'Tự thêm một ý của mình',
  ];
  const tries = {};
  function speakP(id) {
    const p = PR.find((x) => x.id === id);
    if (!p) return location.replace('#luyen-noi');
    const T = (tries[id] ??= []);
    let ph = 'idle',
      spent = () => 0;
    const draw = () => {
      const open = [...document.querySelectorAll('.idea>.card>details')].map((d) => d.open),
        chk = T.at(-1);
      set(`${back('luyen-noi', 'Luyện nói')}<section class="card"><p class="kick">${KIND[p.ty]} · ${esc(p.topic || 'Chủ đề A1')}. Nói khoảng ${p.sec} giây.</p><p class="prompt" lang="fr" translate="no">${typo(p.fr)}</p>${ipa(p.fr)}<p class="vi">${p.vi}</p>${say(p.fr, 'Nghe đề')}${TIP}</section>
   ${T.length ? `<section class="card" id="tr"><h3>Bài nói của bạn</h3>${T.map((x, i) => tryHtml(x, `Lần ${i + 1}: nói ${x.secs} giây`)).join('')}<p class="kick" style="margin-top:12px">Tự chấm: chạm vào điều bạn làm được</p><div class="chips">${CHECK.map((c, i) => `<button class="chip" data-ck="${i}" aria-pressed="${!!chk.ok[i]}">${c}</button>`).join('')}</div></section>` : ''}<div class="idea">${idea(p)}</div><div class="dock" id="dock"></div>`);
      document.querySelectorAll('.idea>.card>details').forEach((d, i) => {
        if (open[i] && !d.classList.contains('sample')) d.open = true;
      });
      document.querySelectorAll('[data-ck]').forEach(
        (b) =>
          (b.onclick = () => {
            const x = T.at(-1);
            x.ok[b.dataset.ck] = !x.ok[b.dataset.ck];
            b.setAttribute('aria-pressed', !!x.ok[b.dataset.ck]);
          }),
      );
      dock();
    };
    const dock = () => {
      $('dock').innerHTML =
        ph === 'talk'
          ? `<div class="time live"><p>${mr ? '<i class="rd"></i>Đang ghi âm' : 'Đang tính giờ'}</p><span class="big" id="clock"></span></div><div class="bar"><i id="cbar" style="width:100%"></i></div><button class="go" id="stop">Nói xong</button>`
          : ph === 'wait'
            ? '<div class="time"><p>Đang lưu bài nói…</p></div>'
            : `<div class="two">${on && T.length ? `<button class="chip" id="onw">${on.label}</button>` : '<button class="chip" id="other">Đề khác</button>'}<button class="go" id="talk" style="flex:1.7">${T.length ? 'Nói lần ' + (T.length + 1) : 'Bắt đầu nói'}</button></div>`;
      if ($('talk')) $('talk').onclick = talk;
      if ($('stop')) $('stop').onclick = end;
      if ($('onw')) $('onw').onclick = on.go;
      if ($('other'))
        $('other').onclick = () => {
          from = 'luyen-noi';
          location.hash = 'noi-' + draw1(id).id;
        };
    };
    async function talk() {
      wake();
      prime();
      hush();
      const my = ++run;
      if (mic === 'ask') {
        await askMic();
        if (my !== run) return;
      }
      if (S.rec && mic === 'ok')
        try {
          const r = await startRec();
          if (my !== run) return void r.stop();
          mr = r;
        } catch {
          mic = 'no';
        }
      document.querySelectorAll('.sample').forEach((x) => (x.open = false));
      ph = 'talk';
      dock();
      if (S.rec && mic === 'no') tip(WHY);
      awake();
      beep(990);
      spent = countdown(p.sec, end);
    }
    async function end() {
      if (ph !== 'talk') return;
      const secs = spent(),
        my = ++run;
      clearInterval(tick);
      ph = 'wait';
      dock();
      const m = mr;
      mr = null;
      const r = m ? await m.stop() : null;
      lock?.release?.();
      lock = null;
      if (my !== run) return;
      T.push({ secs, ok: [], ...(r || {}) });
      if (secs >= 5) {
        P.say[id] = (P.say[id] || 0) + 1;
        P.days[today()] = 1;
        keep();
      }
      ph = 'idle';
      beep(520);
      draw();
      $('tr').scrollIntoView({ block: 'start' });
    }
    draw();
  }
  let from = 'luyen-noi',
    kind = mem.get('kind', 'all');
  const recent = [];
  const pool = () => PR.filter((p) => kind === 'all' || p.ty === kind);
  function draw1(not) {
    let a = pool().filter(
      (p) => p.id !== not && !recent.slice(-Math.max(1, Math.min(6, pool().length - 2))).includes(p.id),
    );
    const fresh = a.filter((p) => !P.say[p.id]);
    if (fresh.length && Math.random() < 0.8) a = fresh;
    if (!a.length) a = pool().filter((p) => p.id !== not);
    if (!a.length) a = pool();
    const p = one(a);
    recent.push(p.id);
    return p;
  }
  const nhaiChip = (u) => `<a class="chip" href="#e${u.n}-nhai-0">${esc(u.u)}: ${esc(u.t)}</a>`;
  function talkTab() {
    let busy = false;
    let tLvl = mem.get('noi-lvl', 'A1');
    const lvlBar = `<div class="g-pick" style="margin:10px 0 12px"><label for="noi-lvl">Trình độ:</label><select id="noi-lvl" class="ed-sel">
      <option value="A1"${tLvl === 'A1' ? ' selected' : ''}>DELF A1 (${PR.length} đề quay + 24 thẻ hỏi)</option>
      <option value="A2"${tLvl === 'A2' ? ' selected' : ''}>DELF A2 (4 đề DELF + 12 đề ÉDITO)</option>
      <option value="B1"${tLvl === 'B1' ? ' selected' : ''}>DELF B1 (4 đề DELF + 12 đề ÉDITO)</option>
      <option value="B2"${tLvl === 'B2' ? ' selected' : ''}>DELF B2 (4 đề DELF + 12 đề ÉDITO)</option>
    </select></div>`;
    if (tLvl !== 'A1') {
      const delf = (typeof DELF_SPEAK_EXT !== 'undefined' && DELF_SPEAK_EXT[tLvl]) || [];
      const units = (typeof EDITO_UNITS !== 'undefined' ? EDITO_UNITS : []).filter((u) => (u.lvl || 'A1') === tLvl);
      const items = [...delf];
      units.forEach((u) => {
        const bai = window.EDITO_BAI && window.EDITO_BAI[u.n];
        const q = bai && bai.qz && bai.qz.find((x) => x.k === 'noi');
        if (q) {
          items.push({
            id: `noi-${tLvl.toLowerCase()}-u${u.n}`,
            n: u.n,
            t: `${u.u}${u.t ? ` · ${u.t}` : ''}`,
            q: q.q,
            mau: q.mau || '',
            vi: q.vi || '',
          });
        }
      });
      let curId = mem.get(`noi-id-${tLvl}`, items[0] ? items[0].id : '');
      const renderUpper = () => {
        const cur = items.find((x) => x.id === curId) || items[0];
        if (!cur) {
          mem.set('noi-lvl', 'A1');
          return talkTab();
        }
        curId = cur.id;
        const doneCount = items.filter((x) => P.say[x.id]).length;
        const isDone = !!P.say[cur.id];
        set(`${practiceBar('luyen-noi')}<h2>Luyện nói DELF ${tLvl}</h2>${lvlBar}
        <p class="vi" style="margin-bottom:10px">${items.length} đề luyện nói chuẩn DELF &amp; ÉDITO ${tLvl} · Đã luyện ${doneCount}/${items.length} đề.</p>
        <div class="g-pick" style="margin:0 0 14px"><label for="noi-sel">Chọn đề:</label><select id="noi-sel" class="ed-sel">${items
          .map((x, i) => `<option value="${esc(x.id)}"${x.id === cur.id ? ' selected' : ''}>${i + 1}. ${esc(x.t)}${P.say[x.id] ? ' ✓' : ''}</option>`)
          .join('')}</select></div>
        <section class="card">
          <p class="kick">Đề nói ${tLvl} · ${esc(cur.t)}</p>
          <p style="margin-top:8px;font-weight:600;font-size:17px">${esc(cur.q)}</p>
          <p class="vi" style="margin-top:8px">Thử tự nói thành tiếng theo thời lượng chuẩn DELF ${tLvl}, sau đó mở bài mẫu để đối chiếu cách diễn đạt và phát âm.</p>
          <div class="btn-row" style="margin-top:12px">
            <button class="chip" id="noi-done" aria-pressed="${isDone}">${isDone ? '✓ Đã luyện nói đề này' : 'Đánh dấu đã nói'}</button>
            <button class="chip" id="noi-rand">🎲 Đề ngẫu nhiên</button>
            ${cur.n ? `<a class="chip" href="#edito-${cur.n}">Mở bài ${esc(cur.t.split(' · ')[0])}</a>` : ''}
          </div>
        </section>
        ${TIP}
        <section class="card">${fold(
          '🔗 Kho liên từ & cấu trúc lập luận nói (A2–B2)',
          (typeof CONNECTORS_B1_B2 !== 'undefined' ? CONNECTORS_B1_B2 : [])
            .map((g) => `<p class="kick" style="margin:10px 0 4px">${esc(g.cat)}</p>${g.items.map(([f, v]) => lineRow(f, v)).join('')}`)
            .join(''),
        )}</section>
        ${cur.mau ? `<section class="card">${fold('Xem bài mẫu & nghe phát âm chuẩn', `<div class="read-paper" lang="fr">${esc(cur.mau)}<div class="read-vi" lang="vi">${esc(cur.vi)}</div></div><div class="chips" style="margin-top:10px">${say(cur.mau, 'Nghe bài mẫu')}</div>`)}</section>` : ''}`);
        $('noi-lvl').onchange = (e) => {
          mem.set('noi-lvl', e.target.value);
          talkTab();
        };
        $('noi-sel').onchange = (e) => {
          curId = e.target.value;
          mem.set(`noi-id-${tLvl}`, curId);
          renderUpper();
        };
        $('noi-done').onclick = () => {
          if (P.say[cur.id]) delete P.say[cur.id];
          else P.say[cur.id] = 1;
          save();
          renderUpper();
        };
        $('noi-rand').onclick = () => {
          const other = items.filter((x) => x.id !== cur.id);
          const pick = one(other.length ? other : items);
          curId = pick.id;
          mem.set(`noi-id-${tLvl}`, curId);
          renderUpper();
        };
      };
      return renderUpper();
    }
    const said = PR.filter((p) => P.say[p.id]).length;
    let hand = shuf(ASK_CARDS).slice(0, 6),
      openCard = -1;
    set(`${practiceBar('luyen-noi')}<h2>Luyện nói DELF A1–B2</h2>${lvlBar}<p style="margin-top:6px">${PR.length} đề luyện nói DELF A1, nói ${Math.min(...PR.map((p) => p.sec))} đến ${Math.max(...PR.map((p) => p.sec))} giây. ${said ? `Bạn đã nói ${said} đề.` : 'Đề nào cũng có gợi ý ba bước và bài mẫu.'}</p><div class="chips" style="margin:12px 0">${[['all', 'Tất cả'], ...Object.entries(KIND)].map(([k, n]) => `<button class="chip" data-kind="${k}" aria-pressed="${k === kind}">${n}</button>`).join('')}</div><div class="card stagebox"><div class="drum"><u></u><ol>${shuf(
      pool(),
    )
      .slice(0, 3)
      .map((p) => `<li lang="fr">${typo(p.fr)}</li>`)
      .join('')}</ol></div></div><button class="go" id="spin">Quay đề</button>${TIP}
  <section class="card" style="margin-top:22px">
    <h3>🃏 Rút 6 thẻ đặt câu hỏi (DELF A1 Phần 2)</h3>
    <p class="vi" style="margin-top:6px">Đúng kiểu thi thật: rút 6 từ khoá, tự đặt câu hỏi cho giám khảo. Bấm vào từng thẻ để xem 2 cách hỏi mẫu và nghe đọc.</p>
    <div class="btn-row"><button class="chip" id="draw6" aria-pressed="true">Rút 6 thẻ mới</button></div>
    <div class="ask-grid" id="ask6"></div>
  </section>
  <section class="card"><h3>Ba kiểu đề, đúng ba phần nói của DELF A1</h3><ul class="big3" style="margin-top:12px"><li><b>Về mình,</b> khoảng 1 phút trong bài thi. Giám khảo hỏi về bạn, gia đình, sở thích. Không có giờ chuẩn bị.</li><li><b>Đặt câu hỏi,</b> khoảng 2 phút. Bạn rút 6 thẻ, mỗi thẻ một từ khoá, rồi đổi thành câu hỏi cho giám khảo.</li><li><b>Đóng vai,</b> khoảng 2 phút. Bạn là khách mua hàng hay gọi món. Nhớ chào, cảm ơn, nói s’il vous plaît.</li></ul></section>
  <section class="card"><h3>Nhại câu theo bài khóa ÉDITO A1</h3><div class="chips" style="margin-top:12px">${EDITO_UNITS.slice(0, 13).map(nhaiChip).join('')}</div></section>
  <section class="card">${fold(
    'Câu cứu nguy khi bí',
    [
      ["Pardon ? Comment ça s'écrit ?", 'Xin lỗi? Viết thế nào ạ?'],
      ["Vous pouvez répéter, s'il vous plaît ?", 'Anh chị nhắc lại được không ạ?'],
      ["Plus lentement, s'il vous plaît.", 'Xin nói chậm hơn ạ.'],
      ['Je ne comprends pas.', 'Tôi không hiểu.'],
      ["Ah, d'accord !", 'À, ra vậy!'],
    ]
      .map((x) => lineRow(...x))
      .join(''),
  )}</section>`);
    $('noi-lvl').onchange = (e) => {
      mem.set('noi-lvl', e.target.value);
      talkTab();
    };
    const drawAsk6 = () => {
      $('ask6').innerHTML = hand
        .map(
          (c, i) =>
            `<div class="ask-card${openCard === i ? ' open' : ''}" data-ak="${i}" role="button" tabindex="0"><div class="ask-w" lang="fr">${esc(c.w)}</div><div class="ask-vi">${esc(c.vi)}</div>${openCard === i ? `<div class="ask-qs"><div class="row"><div><small class="vi">Lịch sự (vous):</small><br>${fr(c.q1)}</div>${say(c.q1)}</div><div class="row"><div><small class="vi">Thân mật (tu):</small><br>${fr(c.q2)}</div>${say(c.q2)}</div></div>` : ''}</div>`,
        )
        .join('');
      $('ask6').querySelectorAll('[data-ak]').forEach(
        (el) =>
          (el.onclick = (e) => {
            if (e.target.closest('button')) return;
            const i = +el.dataset.ak;
            openCard = openCard === i ? -1 : i;
            drawAsk6();
          }),
      );
    };
    drawAsk6();
    $('draw6').onclick = () => {
      hand = shuf(ASK_CARDS).slice(0, 6);
      openCard = -1;
      drawAsk6();
    };
    document.querySelectorAll('[data-wide]').forEach(
      (b) =>
        (b.onclick = () => {
          if (busy) return;
          wide = b.dataset.wide === '1';
          mem.set('het', wide);
          talkTab();
        }),
    );
    document.querySelectorAll('[data-kind]').forEach(
      (b) =>
        (b.onclick = () => {
          if (busy) return;
          kind = b.dataset.kind;
          mem.set('kind', kind);
          talkTab();
        }),
    );
    $('spin').onclick = async () => {
      if (busy) return;
      busy = true;
      prime();
      wake();
      const p = draw1(),
        n = 20,
        a = [];
      while (a.length < n) a.push(...shuf(pool()));
      a.length = n;
      a[n - 2] = p;
      const ol = document.querySelector('.drum ol');
      ol.innerHTML = a.map((p) => `<li lang="fr">${typo(p.fr)}</li>`).join('');
      ol.getBoundingClientRect();
      const fast = still();
      ol.style.transition = fast ? 'none' : 'transform 2.4s cubic-bezier(.12,.7,.12,1)';
      ol.style.transform = `translateY(-${(n - 3) * 76}px)`;
      await wait(fast ? 300 : 2700);
      if (view === 'luyen-noi') {
        from = 'luyen-noi';
        location.hash = 'noi-' + p.id;
      }
    };
  }

  /* ---------- ôn tập, cài đặt, sao lưu & nguồn học ---------- */
  function review(w) {
    const on = onward(false);
    const ls = LESSONS.filter((l) => did(l.id, w === 'the' ? 'tu' : 'do'));
    if (!ls.length) ls.push(L[at?.k] || LESSONS[0]);
    set(
      `<div class="lbar">${back('luyen-tap', 'Luyện tập')}<div class="chips"><button class="chip" data-do="ipa" aria-pressed="${S.ipa}">IPA</button><button class="chip" data-do="slow" aria-pressed="${S.slow}">Chậm</button></div></div><h2 style="margin-bottom:14px">${w === 'the' ? 'Ôn thẻ từ' : 'Ôn câu đố'}</h2>${TIP}<div id="box"></div>${on ? `<div class="dock" id="dock"><button class="go" id="onw">${on.label}</button></div>` : ''}`,
    );
    if (on) $('onw').onclick = on.go;
    if (w === 'the') {
      const all = shuf(ls.flatMap((l) => l.v)).sort(
        (a, b) =>
          (P.know[a[0]]?.[0] ?? 0) - (P.know[b[0]]?.[0] ?? 0) || (P.know[a[0]]?.[1] || 0) - (P.know[b[0]]?.[1] || 0),
      );
      deck(all.slice(0, 12), $('box'), '<p class="vi">12 thẻ, từ chưa nhớ và từ lâu chưa gặp lên trước.</p>');
    } else
      quiz(shuf(ls.flatMap((l) => l.qz)).slice(0, 10), $('box'), () => {
        P.days[today()] = 1;
        keep();
      });
  }
  function settingsView() {
    const vc = voices().length;
    set(`<h2>Cài đặt &amp; Tài nguyên</h2>
    <section class="card" style="margin-top:12px">
      <h3>Giọng đọc &amp; Hiển thị</h3>
      <div class="chips" style="margin-top:10px">
        <button class="chip" data-do="slow" aria-pressed="${S.slow}">Đọc chậm</button>
        <button class="chip" data-do="ipa" aria-pressed="${S.ipa}">Hiện phiên âm IPA</button>
        <button class="chip" data-do="rec" aria-pressed="${S.rec}">Ghi âm khi nói</button>
      </div>
      <p class="kick" style="margin-top:14px">Giao diện</p>
      <div class="chips">
        ${[
          ['auto', 'Theo máy'],
          ['light', 'Sáng'],
          ['dark', 'Tối'],
        ]
          .map(([k, n]) => `<button class="chip" data-th="${k}" aria-pressed="${S.theme === k}">${n}</button>`)
          .join('')}
      </div>
      <div class="btn-row">${say('Bonjour ! Ça va bien ?', 'Nghe thử giọng Pháp')}</div>
      <p class="note" style="margin:10px 0 0">${vc ? `Máy đang có ${vc} giọng tiếng Pháp.` : NOVOICE} Trên iPhone, tắt chế độ im lặng và tăng âm lượng nếu không nghe thấy.</p>
      ${TIP}
    </section>
    <section class="card">
      <h3>Sao lưu &amp; Chuyển máy</h3>
      <p class="vi" style="margin-top:6px">Tiến độ học lưu trên trình duyệt này. Tải file sao lưu về máy để không mất dữ liệu hoặc chuyển sang điện thoại/máy tính khác.</p>
      <div class="btn-row">
        <button class="chip" id="expBtn">Tải file sao lưu (.json)</button>
        <button class="chip" id="impBtn">Khôi phục từ file</button>
        <input type="file" id="impFile" accept=".json,application/json" hidden>
        <button class="chip btn-danger" id="rstBtn">Đặt lại tiến độ</button>
      </div>
      <p class="note" id="bkMsg" style="margin:8px 0 0"></p>
    </section>
    <section class="card">${fold(
      'Đích đến: bốn phần thi DELF A1',
      `<p style="margin-bottom:8px">DELF A1 là chứng chỉ tiếng Pháp do Bộ Giáo dục Pháp cấp. Đạt từ 50/100 điểm và không phần nào dưới 5.</p><table class="tb"><tr><th>Phần</th><th>Thời gian</th><th>Điểm</th></tr><tr><td>Nghe</td><td>khoảng 20 phút</td><td>25</td></tr><tr><td>Đọc</td><td>30 phút</td><td>25</td></tr><tr><td>Viết</td><td>30 phút</td><td>25</td></tr><tr><td>Nói</td><td>5–7 phút (chuẩn bị 10 phút)</td><td>25</td></tr></table>`,
    )}</section>
    <section class="card">${fold(
      `Nguồn nghe &amp; học miễn phí (${SOURCES.length})`,
      SOURCES.map(
        (s) =>
          `<div style="padding:10px 0;border-bottom:1px solid var(--rule)"><a class="src" href="${s.u}" target="_blank" rel="noopener"><b>${s.n} ↗</b></a><p style="margin:4px 0">${s.d}</p><p class="vi" style="margin:0">${s.b}</p></div>`,
      ).join(''),
    )}</section>`);
    document.querySelectorAll('[data-th]').forEach(
      (b) =>
        (b.onclick = () => {
          S.theme = b.dataset.th;
          save();
          applyTheme();
          settingsView();
        }),
    );
    $('expBtn').onclick = () => {
      const store = {};
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && k.startsWith('phap-')) store[k] = localStorage.getItem(k);
      }
      const blob = new Blob([JSON.stringify({ app: 'kien-hoc-french', v: 2, at: new Date().toISOString(), P, S, store }, null, 2)], {
        type: 'application/json',
      });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `kien-hoc-french-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(a.href);
      $('bkMsg').textContent = `Đã tải file sao lưu (${Object.keys(store).length} mục dữ liệu A1–B2).`;
    };
    $('impBtn').onclick = () => $('impFile').click();
    $('impFile').onchange = async (e) => {
      const f = e.target.files?.[0];
      if (!f) return;
      try {
        const j = JSON.parse(await f.text());
        if (!j || (typeof j.P !== 'object' && typeof j.store !== 'object')) throw new Error('bad');
        if (j.store && typeof j.store === 'object') {
          for (const [k, v] of Object.entries(j.store)) if (k.startsWith('phap-') && typeof v === 'string') localStorage.setItem(k, v);
        }
        if (j.P) P = mergeP(P, j.P);
        if (j.S) Object.assign(S, j.S);
        keep();
        save();
        applyTheme();
        $('bkMsg').textContent = 'Đã khôi phục toàn bộ tiến độ. Đang tải lại trang…';
        setTimeout(() => location.reload(), 700);
      } catch {
        $('bkMsg').textContent = 'File không hợp lệ. Vui lòng chọn đúng file sao lưu .json của Kiến Học French.';
      }
      e.target.value = '';
    };
    $('rstBtn').onclick = () => {
      if (!confirm('Bạn có chắc muốn xoá toàn bộ tiến độ học (A1–B2, Flashcard SRS, Game vui, chuỗi ngày) trên trình duyệt này không?')) return;
      const toDel = [];
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && k.startsWith('phap-') && k !== 'phap-set') toDel.push(k);
      }
      toDel.forEach((k) => localStorage.removeItem(k));
      P = { st: {}, best: {}, know: {}, days: {}, say: {} };
      setAt(null);
      keep();
      window.EDITO_VIEW?.getStats?.().reset?.();
      $('bkMsg').textContent = 'Đã đặt lại toàn bộ tiến độ. Đang tải lại…';
      setTimeout(() => location.reload(), 700);
    };
  }
  const flagsPaint = () => {
    document.body.classList.toggle('noipa', !S.ipa);
    for (const k of ['ipa', 'slow', 'rec'])
      document.querySelectorAll(`[data-do=${k}]`).forEach((b) => b.setAttribute('aria-pressed', !!S[k]));
  };
  const DO = {
    tk(b) {
      const [k, d, i] = b.dataset.p.split(','),
        on = !okI(k, +d, +i),
        s = KE[k][d].i[i].s;
      if (s && !on) delete P.st[k + '-' + s];
      tickI(k, +d, +i, on);
      if (s && on) mark(k, s);
      const y = scrollY;
      roadmapView();
      flagsPaint();
      scrollTo(0, y);
    },
    ipa() {
      S.ipa = !S.ipa;
      save();
      flagsPaint();
    },
    slow() {
      S.slow = !S.slow;
      save();
      flagsPaint();
    },
    rec() {
      S.rec = !S.rec;
      if (S.rec && mic === 'no') mic = 'ask';
      save();
      flagsPaint();
    },
    pet(b) {
      b.dataset.act = 'cheer';
      sayBtn(b, () => speak(one(['Bravo !', 'Super !', 'Bonne idée !', 'Salut, Hugo !', 'Merci beaucoup.'])));
      setTimeout(() => (b.dataset.act = 'hi'), 2600);
    },
  };
  document.addEventListener('click', (e) => {
    const pl = e.target.closest('a[data-pl]');
    if (pl) {
      const [k, d, i] = pl.dataset.pl.split(',');
      setAt({ k, d: +d, i: +i });
      return;
    }
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.say) sayBtn(b);
    else if (DO[b.dataset.do]) DO[b.dataset.do](b);
  });
  document.addEventListener(
    'toggle',
    (e) => {
      const d = e.target,
        k = d.dataset?.k;
      if (k) d.open ? OPEN.add(k) : OPEN.delete(k);
      if (d.open && d.classList?.contains('step'))
        for (const x of d.parentNode.children) if (x !== d && x.classList.contains('step')) x.open = false;
    },
    true,
  );
  if ($('themeBtn')) {
    $('themeBtn').onclick = () => {
      const dark = S.theme === 'dark' || (S.theme === 'auto' && matchMedia('(prefers-color-scheme:dark)').matches);
      S.theme = dark ? 'light' : 'dark';
      save();
      applyTheme();
      if (view === 'cai-dat') settingsView();
    };
  }

  /* ---------- đường đi trong trang ---------- */
  function route() {
    stopAll();
    const h = location.hash.slice(1) || 'lo-trinh',
      m = h.split('-');
    view = h;
    let tab = 'lo-trinh',
      foot = true;
    const api = { speak, say, iconSay: I.say, slowOn: S.slow };
    if (h === 'lo-trinh') {
      tab = 'lo-trinh';
      roadmapView();
    } else if (h === 'giao-trinh' && window.EDITO_VIEW) {
      tab = 'giao-trinh';
      window.EDITO_VIEW.index(app);
    } else if (/^edito-\d+(-\d+)?$/.test(h) && window.EDITO_VIEW) {
      tab = 'giao-trinh';
      foot = false;
      P.days[today()] = 1;
      keep();
      const [, tuan, chang] = h.split('-');
      window.EDITO_VIEW.unit(app, +tuan, api, +chang);
    } else if (h === 'game-vui' && window.GAME_VUI) {
      tab = 'game-vui';
      window.GAME_VUI.index(app);
    } else if (/^game-\w+-\w+$/.test(h) && window.GAME_VUI) {
      tab = 'game-vui';
      foot = false;
      P.days[today()] = 1;
      keep();
      window.GAME_VUI.choi(app, m[1], m[2], { speak });
    } else if (h === 'luyen-tap') {
      tab = 'luyen-tap';
      reviewHub();
    } else if (h === 'the-tu' && window.LUYEN_MOI) {
      tab = 'luyen-tap';
      window.LUYEN_MOI.flashcards(app, api);
    } else if (h === 'on-tu-vung' && window.LUYEN_MOI?.vocabQuiz) {
      tab = 'luyen-tap';
      window.LUYEN_MOI.vocabQuiz(app, api);
    } else if (h === 'luyen-nghe' && window.LUYEN_MOI) {
      tab = 'luyen-tap';
      window.LUYEN_MOI.listening(app, api);
    } else if (h === 'chia-dong-tu' && window.LUYEN_MOI) {
      tab = 'luyen-tap';
      window.LUYEN_MOI.conjugation(app, api);
    } else if (h === 'doc-hieu' && window.LUYEN_MOI) {
      tab = 'luyen-tap';
      window.LUYEN_MOI.readings(app, api);
    } else if (h === 'phat-am') {
      tab = 'luyen-tap';
      sounds();
    } else if (h === 'luyen-noi') {
      tab = 'luyen-tap';
      talkTab();
    } else if (h === 'ngu-phap') {
      tab = 'luyen-tap';
      grammarTab();
    } else if (h === 'luyen-viet') {
      tab = 'luyen-tap';
      writingTab();
    } else if (h === 'luyen-so') {
      tab = 'luyen-tap';
      numbersTab();
    } else if (h === 'cai-dat' || h === 'nguon-hoc') {
      tab = 'cai-dat';
      view = 'cai-dat';
      settingsView();
    } else if (m[0] === 'noi' && PR.some((x) => x.id === m[1] + '-' + m[2])) {
      tab = 'luyen-tap';
      foot = false;
      speakP(m[1] + '-' + m[2]);
    } else if (m[0] === 'on' && /^(the|do)$/.test(m[1]) && window.LUYEN_MOI) {
      tab = 'luyen-tap';
      window.LUYEN_MOI.flashcards(app, api);
    } else if (/^p\d+$/.test(m[0]) && PD[m[0].slice(1) - 1] && /^(am|do)$/.test(m[1])) {
      tab = 'luyen-tap';
      foot = false;
      pron(+m[0].slice(1), m[1]);
    } else if (SRC[m[0]] && m[1] === 'nhai') {
      tab = 'luyen-tap';
      foot = false;
      shadow(m[0], +m[2] || 0);
    } else {
      view = 'lo-trinh';
      tab = 'lo-trinh';
      roadmapView();
    }
    if (prev !== view) scrollTo(0, 0);
    prev = view;
    document.body.classList.toggle('focus', !foot);
    $('foot').hidden = !foot;
    document
      .querySelectorAll('#tabs a')
      .forEach((a) =>
        a.hash.slice(1) === tab ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'),
      );
    flagsPaint();
  }
  let prev = null;
  addEventListener('hashchange', route);
  addEventListener('pagehide', stopAll);
  applyTheme();
  synth?.getVoices();
  if (synth) synth.onvoiceschanged = () => view === 'cai-dat' && settingsView();
  route();
  /* cho phép micro làm trang tự tải lại: báo để người học bấm nói tiếp */
  if (Date.now() - mem.get('want', 0) < 12e4) {
    mem.set('want', 0);
    tip('Micro đã sẵn sàng, bạn bấm lại nút ở dưới để nói nhé.');
  }
}
