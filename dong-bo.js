// ☁️ Đồng bộ tiến độ Kiến Học French qua Google Sheet / Drive (dùng chung Apps Script với Kiến Học Tập).
// An toàn đa ứng dụng:
//  - Trước khi lưu, luôn đọc bản mới nhất trên Drive và CHỈ cập nhật các khóa bắt đầu bằng "phap-".
//    Toàn bộ dữ liệu tiếng Trung (kht_*) và ứng dụng khác được giữ nguyên 100%.
//  - Khi tải về, chỉ ghi các khóa "phap-" vào máy hiện tại.
//  - Tự lưu khi tiến độ thay đổi (cách nhau ≥ 3 phút) và khi rời trang.
//  - Máy mới chưa có tiến độ tiếng Pháp: tự hỏi tải bản đã lưu về.
(function () {
  var URL_SHEET = window.KHT_SHEET_URL || '';
  var KHOA = 'phap_dong_bo',
    PREFIX = 'phap-',
    GIOI_HAN = 2e6;
  var $ = function (id) {
    return document.getElementById(id);
  };
  var docJ = function (k, md) {
    try {
      return JSON.parse(localStorage.getItem(k)) || md;
    } catch (e) {
      return md;
    }
  };
  var ghiJ = function (k, v) {
    try {
      localStorage.setItem(k, JSON.stringify(v));
    } catch (e) {}
  };
  var gio = function (t) {
    var d = new Date(t);
    return (
      ('0' + d.getHours()).slice(-2) +
      ':' +
      ('0' + d.getMinutes()).slice(-2) +
      ' ' +
      ('0' + d.getDate()).slice(-2) +
      '/' +
      ('0' + (d.getMonth() + 1)).slice(-2) +
      '/' +
      d.getFullYear()
    );
  };
  var tenMay = function () {
    var u = navigator.userAgent;
    return (
      (/Android/.test(u)
        ? 'Android'
        : /iPhone|iPad/.test(u)
          ? 'iPhone/iPad'
          : /Windows/.test(u)
            ? 'Windows'
            : /Mac/.test(u)
              ? 'Mac'
              : 'Máy khác') +
      ' · ' +
      (/Edg\//.test(u)
        ? 'Edge'
        : /Chrome\//.test(u)
          ? 'Chrome'
          : /Firefox\//.test(u)
            ? 'Firefox'
            : /Safari\//.test(u)
              ? 'Safari'
              : 'trình duyệt')
    );
  };

  function thuThapPhap() {
    var du = {},
      ks = [];
    for (var i = 0; i < localStorage.length; i++) {
      var k = localStorage.key(i);
      if (k && k.indexOf(PREFIX) === 0) ks.push(k);
    }
    ks.sort();
    for (var j = 0; j < ks.length; j++) {
      var v = localStorage.getItem(ks[j]);
      if (v && v.length < GIOI_HAN) du[ks[j]] = v;
    }
    return du;
  }

  function coTienDo(raw) {
    if (!raw) return false;
    try {
      var p = typeof raw === 'string' ? JSON.parse(raw) : raw;
      return !!(
        (p.st && Object.keys(p.st).length) ||
        (p.days && Object.keys(p.days).length) ||
        (p.know && Object.keys(p.know).length) ||
        (p.say && Object.keys(p.say).length)
      );
    } catch (e) {
      return false;
    }
  }

  function vanTay(du) {
    var s = JSON.stringify(du),
      h = 0;
    for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
    return h + ':' + s.length;
  }

  function lay(xong) {
    if (!URL_SHEET) return xong(null, 'Chưa gắn địa chỉ Google Sheet.');
    fetch(URL_SHEET + (URL_SHEET.indexOf('?') < 0 ? '?' : '&') + 'lay=tien-do', { cache: 'no-store' })
      .then(function (r) {
        return r.json();
      })
      .then(
        function (o) {
          xong(o);
        },
        function () {
          xong(null, 'Không tải được — kiểm tra mạng rồi thử lại.');
        },
      );
  }

  var dangLuu = false;
  function luu(lyDo, xong) {
    if (!URL_SHEET) {
      if (xong) xong(false, 'Chưa gắn Google Sheet (cau-hinh.js).');
      return;
    }
    if (dangLuu) {
      if (xong) xong(false, 'Đang đồng bộ, chờ một chút…');
      return;
    }
    dangLuu = true;
    var duPhap = thuThapPhap(),
      van = vanTay(duPhap),
      luc = new Date().toISOString();

    // Đọc bản mới nhất trên Drive trước để giữ nguyên 100% khóa của kien-hoc-hanyu và các app khác
    lay(function (o, loi) {
      if (!o && loi) {
        dangLuu = false;
        if (xong) xong(false, 'Không kết nối được Drive để gộp dữ liệu — chưa ghi đè.');
        return;
      }
      var merged = {};
      if (o && o.co && o.du && typeof o.du === 'object') {
        Object.keys(o.du).forEach(function (k) {
          if (k.indexOf(PREFIX) !== 0) merged[k] = o.du[k];
        });
      }
      Object.keys(duPhap).forEach(function (k) {
        merged[k] = duPhap[k];
      });
      fetch(URL_SHEET, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          loai: 'tien-do',
          luc: luc,
          may: tenMay(),
          ghiChu: 'Kiến Học French · ' + (lyDo || ''),
          du: merged,
        }),
      })
        .then(function () {
          dangLuu = false;
          ghiJ(KHOA, { luc: Date.now(), van: van });
          veNut();
          if (xong) xong(true);
        })
        .catch(function () {
          dangLuu = false;
          if (xong) xong(false, 'Không gửi được — kiểm tra mạng rồi thử lại.');
        });
    });
  }

  function tuLuu() {
    if (!URL_SHEET || !coTienDo(localStorage.getItem('phap-tien-do'))) return;
    var st = docJ(KHOA, {}),
      van = vanTay(thuThapPhap());
    if (st.van === van) return;
    if (st.luc && Date.now() - st.luc < 3 * 60e3) return;
    luu('tự động');
  }

  function apVao(o) {
    var du = (o && o.du) || {},
      xoa = [];
    for (var i = 0; i < localStorage.length; i++) {
      var k = localStorage.key(i),
        v = localStorage.getItem(k) || '';
      if (k && k.indexOf(PREFIX) === 0 && !(k in du) && v.length < GIOI_HAN) xoa.push(k);
    }
    xoa.forEach(function (k) {
      localStorage.removeItem(k);
    });
    Object.keys(du).forEach(function (k) {
      if (k.indexOf(PREFIX) === 0) {
        try {
          localStorage.setItem(k, du[k]);
        } catch (e) {}
      }
    });
    ghiJ(KHOA, { luc: Date.now(), van: vanTay(thuThapPhap()) });
    location.reload();
  }

  // ---------- Nút ☁️ trên đầu trang ----------
  var hop = document.createElement('div');
  hop.className = 'dong-bo';
  hop.id = 'dongBo';
  hop.innerHTML =
    '<button type="button" class="tbtn db-nut" title="Đồng bộ tiến độ qua Google Drive" aria-label="Đồng bộ tiến độ">☁️</button><div class="db-hop" id="dbHop"></div>';
  var headAct = document.querySelector('.head-act');
  if (headAct) headAct.insertBefore(hop, headAct.firstChild);

  function veNut() {
    var st = docJ(KHOA, {}),
      b = hop.querySelector('.db-nut');
    if (!b) return;
    b.classList.toggle('chua', !URL_SHEET);
    b.classList.toggle('doi', !!URL_SHEET && coTienDo(localStorage.getItem('phap-tien-do')) && st.van !== vanTay(thuThapPhap()));
  }

  function veHop(tb) {
    var st = docJ(KHOA, {});
    $('dbHop').innerHTML =
      '<b>☁️ ĐỒNG BỘ TIẾN ĐỘ</b>' +
      (!URL_SHEET
        ? '<p>Chưa gắn Google Sheet nên tiến độ chỉ nằm trong trình duyệt này.</p>'
        : '<p>' +
          (st.luc ? 'Lưu gần nhất: <b>' + gio(st.luc) + '</b>' : 'Chưa đồng bộ lần nào trên máy này.') +
          '<br><small>Tự lưu khi bạn học (cách nhau ≥ 3 phút). Lưu riêng dữ liệu tiếng Pháp, không ảnh hưởng tiến độ tiếng Trung.</small></p>' +
          '<button type="button" class="go db-act" id="dbLuu">☁️ Lưu lên ngay</button>' +
          '<button type="button" class="chip db-act" id="dbTai">⬇️ Tải tiến độ về máy này</button>') +
      (tb ? '<p class="db-tb">' + tb + '</p>' : '');
    if ($('dbLuu'))
      $('dbLuu').onclick = function () {
        this.disabled = true;
        this.textContent = 'Đang lưu…';
        luu('bấm tay', function (ok, loi) {
          veHop(ok ? '✅ Đã lưu tiến độ tiếng Pháp lên Google Drive.' : '⚠️ ' + loi);
        });
      };
    if ($('dbTai'))
      $('dbTai').onclick = function () {
        var nut = this;
        nut.disabled = true;
        nut.textContent = 'Đang tải…';
        lay(function (o, loi) {
          if (!o) return veHop('⚠️ ' + loi);
          if (!o.co || !o.du || !coTienDo(o.du['phap-tien-do']))
            return veHop('Chưa có bản lưu tiếng Pháp nào trên Google Drive.');
          $('dbHop').insertAdjacentHTML(
            'beforeend',
            '<div class="db-xac"><p>Bản lưu lúc <b>' +
              gio(o.luc) +
              '</b> (' +
              (o.may || 'máy khác') +
              ').<br>Tải về sẽ <b>thay toàn bộ</b> tiến độ tiếng Pháp trên máy này.</p><button type="button" class="go db-act" id="dbXac">Đồng ý tải về</button></div>',
          );
          nut.remove();
          $('dbXac').onclick = function () {
            apVao(o);
          };
        });
      };
  }

  hop.querySelector('.db-nut').onclick = function (e) {
    e.stopPropagation();
    hop.classList.toggle('mo');
    if (hop.classList.contains('mo')) veHop();
  };
  document.addEventListener('click', function (e) {
    if (!hop.contains(e.target)) hop.classList.remove('mo');
  });

  // ---------- Máy mới: hỏi tải tiến độ tiếng Pháp đã lưu ----------
  function hoiMayMoi() {
    if (!URL_SHEET || coTienDo(localStorage.getItem('phap-tien-do')) || sessionStorage.getItem('phap_db_hoi')) return;
    sessionStorage.setItem('phap_db_hoi', '1');
    lay(function (o) {
      if (!o || !o.co || !o.du || !coTienDo(o.du['phap-tien-do'])) return;
      var b = document.createElement('div');
      b.className = 'db-bao';
      b.innerHTML =
        '<span>☁️ Tìm thấy tiến độ tiếng Pháp đã lưu lúc <b>' +
        gio(o.luc) +
        '</b> (' +
        (o.may || 'máy khác') +
        '). Tải về máy này để học tiếp?</span><div class="db-bao-btn"><button type="button" class="chip" aria-pressed="true" id="dbBaoTai">Tải về</button><button type="button" class="chip" id="dbBaoBo">Để sau</button></div>';
      var main = document.querySelector('main');
      if (main) main.insertBefore(b, main.firstChild);
      $('dbBaoTai').onclick = function () {
        apVao(o);
      };
      $('dbBaoBo').onclick = function () {
        b.remove();
      };
    });
  }

  veNut();
  hoiMayMoi();
  setTimeout(tuLuu, 4000);
  window.addEventListener('hashchange', function () {
    setTimeout(function () {
      veNut();
      tuLuu();
    }, 1500);
  });
  window.addEventListener('pageshow', function (e) {
    if (e.persisted)
      setTimeout(function () {
        veNut();
        tuLuu();
      }, 1500);
  });
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'hidden') tuLuu();
  });
  window.KHT_DONG_BO = { luu: luu, lay: lay };
})();
