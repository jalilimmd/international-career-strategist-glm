/* app.js — rendering, routing and interaction for the «مسیر» site. Classic script, no build step. */
(function () {
  'use strict';
  var IJS = window.IJS, D = IJS.DATA;
  var fa = IJS.fa, h = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var pct = function (x) { return x == null ? 'نامشخص' : fa(Math.round(x * 100)) + '٪'; };
  var bdi = function (s) { return '<bdi>' + h(s) + '</bdi>'; };
  var S = function () { return IJS.state(); };

  var PRIO_FA = { P0: 'فوری', P1: 'مهم', P2: 'متوسط', P3: 'اختیاری' };
  var REC_FA = { weekly: 'هفتگی', monthly: 'ماهانه', recurring: 'تکرارشونده', rule: 'قاعده' };
  var ST_FA = { todo: 'انجام‌نشده', doing: 'در جریان', done: 'انجام‌شده', blocked: 'مسدود' };
  var COUNTRY = { NL: 'هلند', DE: 'آلمان', EU: 'اروپا' };
  var LAYER_FA = { 1: 'لایهۀ اول · این هفته', 2: 'لایهۀ دوم · دو هفتهۀ آینده', 3: 'لایهۀ سوم · زیر نظر', 4: 'فعلاً نه', 9: 'افزوده‌شده توسط شما' };
  var INK = { amber: 'var(--amber)', teal: 'var(--teal)', blue: 'var(--blue)', rose: 'var(--rose)', gold: 'var(--gold)', violet: 'var(--violet)' };
  var EN_DOCS = { 'resumes/Mohammad_Jalili_Resume_v12-draft.md': 1, 'resumes/cover-notes.md': 1, 'resumes/outreach-templates.md': 1, 'linkedin/LinkedIn-draft.md': 1 };
  var KIT = [
    { id: 'resumes/Mohammad_Jalili_Resume_v12-draft.md', title: 'رزومهۀ v12 (پیش‌نویس)', sub: 'نزدیک به نهایی؛ فقط جدول اعداد مانده' },
    { id: 'resumes/cover-notes.md', title: 'یادداشت‌های همراه درخواست', sub: 'قالب و سه پیش‌نویس؛ هر جمله را با صدای خودتان بازنویسی کنید' },
    { id: 'resumes/outreach-templates.md', title: 'قالب‌های پیام', sub: 'recruiter، معرفی، پیگیری و پرسش‌های ویزا' },
    { id: 'linkedin/LinkedIn-draft.md', title: 'پیش‌نویس لینکدین', sub: 'تیتر، About، مهارت‌ها و تنظیمات' },
    { id: 'resumes/metrics-playbook.fa.md', title: 'دفاع از اعداد رزومه', sub: 'قاعدهۀ چهار پرسش و هشت ادعای v11' },
    { id: 'resumes/RESUME-CHANGE-LOG.fa.md', title: 'فهرست تغییرات رزومه', sub: 'تصمیم‌های گرفته‌شده و بولت‌های اختیاری' }
  ];
  var NAV = [
    { id: 'dashboard', label: 'داشبورد', icon: 'home', group: 'امروز' },
    { id: 'weekly', label: 'هفته', icon: 'calendar', group: 'امروز' },
    { id: 'roadmap', label: 'نقشهۀ راه', icon: 'map', group: 'مسیر' },
    { id: 'backlog', label: 'بک‌لاگ', icon: 'list', group: 'مسیر' },
    { id: 'exit', label: 'ترک کار', icon: 'door', group: 'مسیر' },
    { id: 'pipeline', label: 'درخواست‌ها', icon: 'send', group: 'کار', count: function () { return S().apps.length; } },
    { id: 'opportunities', label: 'فرصت‌ها', icon: 'target', group: 'کار' },
    { id: 'targets', label: 'شرکت‌ها', icon: 'building', group: 'کار' },
    { id: 'skills', label: 'مهارت‌ها', icon: 'zap', group: 'پشتیبانی' },
    { id: 'visa', label: 'ویزا و بازار', icon: 'globe', group: 'پشتیبانی' },
    { id: 'kit', label: 'کیت', icon: 'box', group: 'پشتیبانی' },
    { id: 'docs', label: 'اسناد', icon: 'book', group: 'پشتیبانی' },
    { id: 'data', label: 'داده‌ها', icon: 'database', group: 'پشتیبانی' }
  ];

  /* ---------- icons (paths from Feather Icons, MIT) ---------- */
  var ICONS = {
    home: '<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
    map: '<polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/><line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/>',
    list: '<polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',
    send: '<line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>',
    target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
    building: '<rect x="4" y="2" width="16" height="20" rx="2"/><line x1="9" y1="22" x2="9" y2="18"/><line x1="15" y1="22" x2="15" y2="18"/><line x1="8" y1="7" x2="16" y2="7"/><line x1="8" y1="11" x2="16" y2="11"/><line x1="8" y1="15" x2="16" y2="15"/>',
    zap: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
    globe: '<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
    door: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>',
    box: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
    database: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>',
    sun: '<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>',
    moon: '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
    upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>',
    trash: '<polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
    copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    check: '<polyline points="20 6 9 17 4 12"/>',
    x: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
    plus: '<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',
    left: '<polyline points="15 18 9 12 15 6"/>', right: '<polyline points="9 18 15 12 9 6"/>',
    external: '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>',
    alert: '<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
    info: '<circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>',
    clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    search: '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
    edit: '<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.12 2.12 0 0 1 3 3L12 15l-4 1 1-4z"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>',
    bell: '<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>',
    award: '<circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/>',
    settings: '<line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/>',
    trending: '<polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/>',
    users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
    refresh: '<polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>',
    message: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    note: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>',
    save: '<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/>'
  };
  function icon(name, size) {
    var cls = size === 's' ? 'i s' : (size === 'l' ? 'i l' : 'i');
    if (name === 'plane') return '<svg class="' + cls + '" viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/></svg>';
    return '<svg class="' + cls + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || ICONS.info) + '</svg>';
  }

  /* ---------- small components ---------- */
  function ring(p, size, cls) {
    size = size || 64; p = Math.max(0, Math.min(1, p || 0)); var r = size / 2 - 5, c = 2 * Math.PI * r;
    return '<svg class="ring ' + (cls || '') + '" width="' + size + '" height="' + size + '" viewBox="0 0 ' + size + ' ' + size + '"><circle class="ring-bg" cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '"/><circle class="ring-fg" cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" stroke-dasharray="' + c.toFixed(1) + '" stroke-dashoffset="' + (c * (1 - p)).toFixed(1) + '"/></svg>';
  }
  function ringLabel(p, size, cls, top, bottom) {
    return '<div class="ring-wrap">' + ring(p, size, cls) + '<div class="ring-label" style="font-size:' + Math.round(size / 7) + 'px">' + top + (bottom ? '<small>' + bottom + '</small>' : '') + '</div></div>';
  }
  function bar(p, cls) { return '<div class="bar ' + (cls || '') + '"><i style="width:' + Math.round(Math.max(0, Math.min(1, p || 0)) * 100) + '%"></i></div>'; }
  function inline(s) {
    s = h(s);
    s = s.replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    s = s.replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
    s = s.replace(/(^|[\s(«])(https?:\/\/[^\s)»]+)/g, '$1<a href="$2" target="_blank" rel="noopener">$2</a>');
    return s;
  }
  function tableHTML(headers, rows, opts) {
    opts = opts || {};
    var o = '<div class="table-wrap"><table' + (opts.ltr ? ' class="ltr"' : '') + '><thead><tr>' + headers.map(function (x) { return '<th>' + inline(x) + '</th>'; }).join('') + '</tr></thead><tbody>';
    rows.forEach(function (r) { o += '<tr>' + headers.map(function (_, i) { return '<td>' + inline(r[i] == null ? '' : r[i]) + '</td>'; }).join('') + '</tr>'; });
    return o + '</tbody></table></div>';
  }
  function splitRow(line) {
    line = line.trim(); if (line[0] === '|') line = line.slice(1); if (line.slice(-1) === '|') line = line.slice(0, -1);
    return line.split(/(?<!\\)\|/).map(function (c) { return c.trim().replace(/\\\|/g, '|'); });
  }
  var isSep = function (l) { return /^\|\s*:?-{3,}/.test(l); };
  function md(text, ltr) {
    var lines = String(text).replace(/\r/g, '').split('\n'), out = [], i = 0, n = lines.length;
    while (i < n) {
      var ln = lines[i];
      if (/^```/.test(ln)) { var buf = []; i++; while (i < n && !/^```/.test(lines[i])) buf.push(lines[i++]); i++; out.push('<pre dir="ltr"><code>' + h(buf.join('\n')) + '</code></pre>'); continue; }
      var hm = /^(#{1,4})\s+(.*)/.exec(ln);
      if (hm) { var lvl = Math.min(hm[1].length + 1, 5); out.push('<h' + lvl + '>' + inline(hm[2]) + '</h' + lvl + '>'); i++; continue; }
      if (/^\|/.test(ln) && i + 1 < n && isSep(lines[i + 1])) {
        var head = splitRow(ln), rows = []; i += 2; while (i < n && /^\|/.test(lines[i])) rows.push(splitRow(lines[i++]));
        out.push(tableHTML(head, rows)); continue;
      }
      if (/^>\s?/.test(ln)) { var q = []; while (i < n && /^>\s?/.test(lines[i])) q.push(lines[i++].replace(/^>\s?/, '')); out.push('<blockquote>' + md(q.join('\n'), ltr) + '</blockquote>'); continue; }
      if (/^\s*[-*]\s+/.test(ln)) { var it = []; while (i < n && /^\s*[-*]\s+/.test(lines[i])) it.push(lines[i++].replace(/^\s*[-*]\s+/, '')); out.push('<ul>' + it.map(function (x) { return '<li>' + inline(x) + '</li>'; }).join('') + '</ul>'); continue; }
      if (/^\s*[۰-۹\d]+[.)]\s+/.test(ln)) {
        /* List markers are kept as written, so Persian digits stay Persian in every browser. */
        var ol = [], mk = [];
        while (i < n && /^\s*[۰-۹\d]+[.)]\s+/.test(lines[i])) { var lm = /^\s*([۰-۹\d]+[.)])\s+/.exec(lines[i]); mk.push(lm[1]); ol.push(lines[i].replace(/^\s*[۰-۹\d]+[.)]\s+/, '')); i++; }
        out.push(/[۰-۹]/.test(mk[0]) ? '<ol class="fa-ol">' + ol.map(function (x, k) { return '<li><span class="mk">' + h(mk[k]) + '</span>' + inline(x) + '</li>'; }).join('') + '</ol>'
          : '<ol>' + ol.map(function (x) { return '<li>' + inline(x) + '</li>'; }).join('') + '</ol>');
        continue;
      }
      if (/^\s*$/.test(ln)) { i++; continue; }
      var para = []; while (i < n && !/^\s*$/.test(lines[i]) && !/^(#{1,4}\s|\||>|\s*[-*]\s|\s*[۰-۹\d]+[.)]\s|```)/.test(lines[i])) para.push(lines[i++]);
      out.push('<p>' + inline(para.join(' ')) + '</p>');
    }
    return '<div class="md' + (ltr ? ' ltr' : '') + '">' + out.join('\n') + '</div>';
  }
  function statusBadge(st) { return '<span class="bdg st-' + st + '">' + ST_FA[st] + '</span>'; }
  function prioBadge(p) { return '<span class="bdg ' + p.toLowerCase() + '">' + PRIO_FA[p] + '</span>'; }
  function appStatusBadge(a) { var cls = { applied: 'p2', screening: 'p1', interview: 'p0', offer: 'yes', rejected: 'no', nores: 'na', withdrawn: 'na' }[a.status]; return '<span class="bdg ' + cls + '">' + IJS.STATUS_FA[a.status] + '</span>'; }
  function sponsorBadge(o) {
    var s = String(o.ind_sponsor || '');
    if (/^Y/.test(s)) return '<span class="bdg yes" title="' + h(s) + '">اسپانسر IND</span>';
    if (/NL entity Y/i.test(s)) return '<span class="bdg yes" title="' + h(s) + '">نهاد هلندی اسپانسر</span>';
    if (/^n\/a/.test(s)) return '<span class="bdg na">آلمان · فهرست IND لازم نیست</span>';
    if (/^N/.test(s)) return '<span class="bdg no" title="' + h(s) + '">در فهرست IND نیست</span>';
    return s ? '<span class="bdg na">' + h(s) + '</span>' : '';
  }
  function layerBadge(l) { return '<span class="bdg ' + ({ 1: 'p0', 2: 'p1', 3: 'p2', 4: 'na', 9: 'yes' }[l] || 'na') + '">' + LAYER_FA[l] + '</span>'; }
  function pageH(title, sub, actions) { return '<div class="page-h"><div><h1>' + title + '</h1>' + (sub ? '<p>' + sub + '</p>' : '') + '</div>' + (actions ? '<div class="row wrap gap-8">' + actions + '</div>' : '') + '</div>'; }
  function copyBtn(key, label) { return '<button class="btn btn-s" data-act="copy" data-key="' + key + '">' + icon('copy', 's') + (label || 'کپی') + '</button>'; }
  var COPY = {}; var copyN = 0;
  function reg(text) { copyN++; COPY['c' + copyN] = text; return 'c' + copyN; }
  function toast(msg, err) { var d = document.createElement('div'); d.className = 'toast' + (err ? ' err' : ''); d.textContent = msg; document.getElementById('toasts').appendChild(d); setTimeout(function () { d.remove(); }, 3600); }
  function download(name, text, mime) {
    var a = document.createElement('a');
    a.href = URL.createObjectURL ? URL.createObjectURL(new Blob([text], { type: mime || 'application/octet-stream' })) : 'data:' + (mime || 'text/plain') + ';charset=utf-8,' + encodeURIComponent(text);
    a.download = name; document.body.appendChild(a); a.click(); setTimeout(function () { if (URL.revokeObjectURL) URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }
  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(text).then(function () { toast('کپی شد'); }, function () { fallback(); });
    fallback();
    function fallback() { var t = document.createElement('textarea'); t.value = text; t.style.position = 'fixed'; t.style.opacity = '0'; document.body.appendChild(t); t.select(); try { document.execCommand('copy'); toast('کپی شد'); } catch (e) { toast('کپی نشد', true); } t.remove(); }
  }

  /* ---------- tasks ---------- */
  function taskRowHTML(t, compact) {
    var s = IJS.taskStatus(t.code), done = IJS.taskDone(t.code), st = done ? 'done' : s, met = IJS.depsMet(t.code);
    return '<div class="task ' + st + (met || done ? '' : ' dim') + '" data-act="task-open" data-code="' + t.code + '">' +
      '<button class="tk-check" data-act="task-cycle" data-code="' + t.code + '" aria-label="تغییر وضعیت">' + icon('check', 's') + '</button>' +
      '<div class="tk-main"><div class="tk-name">' + h(t.name) + '</div><div class="tk-meta"><span class="mono xs faint">' + h(t.title) + '</span>' + prioBadge(t.prio) +
      (t.week && !done ? '<span class="bdg ink">هفتهۀ ' + fa(t.week) + '</span>' : '') + (t.recurring ? '<span class="bdg ink">' + REC_FA[t.recurring] + '</span>' : '') +
      (!met && !done ? '<span class="bdg st-blocked">نیازمند ' + t.deps.map(function (d) { return h(D.taskByCode[d] ? D.taskByCode[d].title : d); }).join('، ') + '</span>' : '') +
      (!compact ? '<span class="bdg ink">' + fa(t.mins) + ' دقیقه</span>' : '') + '</div></div></div>';
  }
  function openTask(code) {
    var t = D.taskByCode[code]; if (!t) return;
    var s = IJS.taskStatus(code), done = IJS.taskDone(code), e = IJS.taskEntry(code) || {};
    var ph = D.phases[t.phase];
    var html = '<div class="row between mb-16"><span class="mono xs faint">' + h(t.title) + ' · ' + h(D.workstreams[t.ws].name) + '</span><button class="btn icon-btn" data-act="drawer-close" aria-label="بستن">' + icon('x') + '</button></div>' +
      '<h2>' + h(t.name) + '</h2><div class="row wrap gap-6 mt-8">' + prioBadge(t.prio) + '<span class="bdg st-' + (done ? 'done' : s) + '">' + (done ? 'انجام‌شده' : ST_FA[s]) + '</span><span class="bdg ink">' + fa(t.mins) + ' دقیقه</span><span class="bdg ink">' + h(ph.title) + '</span>' + (t.recurring ? '<span class="bdg ink">' + REC_FA[t.recurring] + '</span>' : '') + (t.extra ? '<span class="bdg p1">افزودهۀ سایت</span>' : '') + '</div>' +
      '<p class="mt-16">' + h(t.desc) + '</p>' +
      '<dl class="kv mt-16"><dt>پیش‌نیاز</dt><dd>' + inline(t.prereq) + '</dd><dt>خروجی</dt><dd>' + inline(t.output) + '</dd><dt>معیار پایان</dt><dd>' + inline(t.doneWhen) + '</dd>' + (e.at ? '<dt>تاریخ انجام</dt><dd>' + IJS.fmtJal(e.at) + '</dd>' : '') + '</dl>';
    if (t.deps && t.deps.length) html += '<div class="mt-16"><div class="small muted mb-8">وابسته به</div>' + t.deps.map(function (d) { var dt = D.taskByCode[d]; return dt ? '<div class="row gap-6 small"><span class="bdg st-' + (IJS.taskDone(d) ? 'done' : 'todo') + '">' + (IJS.taskDone(d) ? 'انجام‌شده' : 'انجام‌نشده') + '</span><a href="#/backlog" data-act="task-open" data-code="' + d + '">' + h(dt.name) + '</a></div>' : ''; }).join('') + '</div>';
    var dependents = D.allTasks.filter(function (x) { return x.deps.indexOf(code) >= 0; });
    if (dependents.length) html += '<div class="mt-16"><div class="small muted mb-8">این کار را باز می‌کند</div>' + dependents.map(function (x) { return '<div class="small">· ' + h(x.name) + '</div>'; }).join('') + '</div>';
    html += '<div class="row wrap gap-6 mt-16">' + ['todo', 'doing', 'done', 'blocked'].map(function (x) { return '<button class="btn btn-s ' + (s === x && !done ? 'on' : '') + '" data-act="task-set" data-code="' + code + '" data-s="' + x + '">' + ST_FA[x] + '</button>'; }).join('') + '</div>' +
      '<div class="field mt-16"><label for="tk-note">یادداشت (همان‌جا ذخیره می‌شود)</label><textarea id="tk-note" rows="3" data-note="' + code + '" placeholder="عدد، لینک، تصمیم…">' + h(e.n || '') + '</textarea></div>';
    drawer.innerHTML = html; openDrawer();
  }

  /* ---------- drawer & modal ---------- */
  var main, nav, topbar, drawer, scrim, modal, pendingConfirm = null;
  function openDrawer() { drawer.classList.add('open'); scrim.classList.add('open'); drawer.setAttribute('aria-hidden', 'false'); }
  function closeDrawer() { drawer.classList.remove('open'); scrim.classList.remove('open'); drawer.setAttribute('aria-hidden', 'true'); }
  function openModal(html, small) { modal.innerHTML = '<div class="box' + (small ? ' sm' : '') + '">' + html + '</div>'; modal.classList.add('open'); }
  function closeModal() { modal.classList.remove('open'); modal.innerHTML = ''; }
  function confirmBox(msg, onYes, yesLabel) {
    pendingConfirm = onYes;
    openModal('<h3>تایید</h3><p class="mt-8">' + msg + '</p><div class="row gap-8 mt-16"><button class="btn btn-danger" data-act="confirm-yes">' + (yesLabel || 'بله، انجام بده') + '</button><button class="btn" data-act="modal-close">انصراف</button></div>', true);
  }

  /* ---------- dashboard ---------- */
  function routeSVG(p) {
    var dPath = 'M600 150 C480 168 390 156 300 118 S130 40 40 30';
    return '<svg class="route" viewBox="0 0 640 200" role="img" aria-label="مسیر از مشهد تا آمستردام و برلین">' +
      '<path class="track" d="' + dPath + '"/><path class="fill" d="' + dPath + '"/>' +
      '<g class="nodes"></g><g class="plane"></g>' +
      '<text class="city" x="596" y="180" text-anchor="middle">مشهد</text><text class="city" x="84" y="14" text-anchor="middle">آمستردام · برلین</text></svg>';
  }
  function mountRoute(p) {
    var svg = main.querySelector('.route'); if (!svg) return;
    var path = svg.querySelector('.track');
    if (!path || typeof path.getTotalLength !== 'function') return;
    var L = path.getTotalLength();
    var fill = svg.querySelector('.fill'); fill.style.strokeDasharray = L; fill.style.strokeDashoffset = L * (1 - p);
    var g = svg.querySelector('.nodes'), cur = IJS.currentPhase(), out = '';
    D.phases.forEach(function (ph, i) {
      var f = i / (D.phases.length - 1), pt = path.getPointAtLength(L * f), prog = IJS.phaseProgress(ph.id).pct;
      var cls = prog >= 1 ? 'done' : (ph.id === cur ? 'now' : ''), above = i % 2 === 0;
      out += '<circle class="node ' + cls + '" cx="' + pt.x.toFixed(1) + '" cy="' + pt.y.toFixed(1) + '" r="6"/>' +
        '<text class="lbl ' + (prog >= 1 ? 'done' : '') + '" x="' + pt.x.toFixed(1) + '" y="' + (above ? pt.y - 16 : pt.y + 24).toFixed(1) + '" text-anchor="middle">' + h(ph.title) + '</text>';
    });
    g.innerHTML = out;
    var pp = path.getPointAtLength(L * p), p2 = path.getPointAtLength(Math.min(L, L * p + 1)), ang = Math.atan2(p2.y - pp.y, p2.x - pp.x) * 180 / Math.PI;
    svg.querySelector('.plane').innerHTML = icon('plane').replace('class="i"', 'class="i plane-i"');
    var pl = svg.querySelector('.plane-i');
    pl.setAttribute('x', -12); pl.setAttribute('y', -12); pl.setAttribute('width', 24); pl.setAttribute('height', 24);
    pl.removeAttribute('class');
    pl.setAttribute('transform', 'translate(' + pp.x.toFixed(1) + ',' + (pp.y - 14).toFixed(1) + ') rotate(' + (ang + 45).toFixed(1) + ')');
    pl.setAttribute('style', 'color:var(--amber);overflow:visible');
  }
  function stampHTML(s, i) {
    var seen = {};
    try { seen = JSON.parse(sessionStorage.getItem('ijs.seenStamps') || '{}'); } catch (e) { seen = {}; }
    var fresh = s.unlocked && s.date >= IJS.today() && !seen[s.id];
    if (fresh) { seen[s.id] = 1; try { sessionStorage.setItem('ijs.seenStamps', JSON.stringify(seen)); } catch (e) { /* ignore */ } }
    var rot = [-10, 7, -6, 11, -12, 5][i % 6];
    return '<div class="stamp ' + (s.unlocked ? (fresh ? 'fresh' : '') : 'locked') + '" style="--ink:' + INK[s.ink] + ';--rot:' + rot + 'deg" title="' + h(s.unlocked ? 'باز شده در ' + IJS.fmtJal(s.date) : 'هنوز باز نشده') + '">' +
      (s.unlocked ? '<span class="en">' + h(s.en) + '</span><span class="fa">' + h(s.title) + '</span><span class="dt">' + IJS.fmtJal(s.date) + '</span>' : '<span class="fa">' + h(s.title) + '</span>') + '</div>';
  }
  function kpiHTML(m) {
    var v = IJS.metricValue(m.id), val, target, p, ok;
    if (m.id === 'reply') { val = v.value == null ? 'نامشخص' : pct(v.value); target = v.target == null ? 'اندازه‌گیری' : 'دست‌کم ' + fa(v.target) + '٪'; p = v.target && v.value != null ? v.value * 100 / v.target : 0; ok = v.target != null && v.value != null && v.value * 100 >= v.target; }
    else if (m.id === 'dm') { val = fa(v.value[0]) + ' <small>/ ' + fa(v.value[1]) + ' پاسخ</small>'; target = fa(v.target[0]) + ' / ' + fa(v.target[1]); p = v.value[0] / v.target[0]; ok = v.value[0] >= v.target[0] && v.value[1] >= v.target[1]; }
    else { val = fa(v.value) + (m.id === 'ads' ? ' <small>این هفته</small>' : ''); target = fa(v.target); p = v.value / v.target; ok = v.value >= v.target; }
    return '<div class="kpi" title="' + h(m.hint) + '"><div class="small muted">' + h(m.label) + '</div><div class="v">' + val + '</div><div class="row between small"><span class="muted">هدف ' + (v.horizon === 'w4' ? 'هفتهۀ ۴' : 'هفتهۀ ۸') + ': ' + target + '</span>' + (ok ? '<span style="color:var(--teal)">' + icon('check', 's') + '</span>' : '') + '</div><div class="bar ' + (ok ? 'teal' : '') + ' mt-8"><i style="width:' + Math.round(Math.min(1, p) * 100) + '%"></i></div></div>';
  }
  var BLOCK_KEYS = ['sat', 'mon', 'tue', 'thu', 'fri'];
  function weeklyChecklistHTML(w) {
    var r = IJS.weekRange(w), wk = IJS.week(w), rows = D.tables.weeklyBlocks.rows, isNow = w === IJS.currentWeek();
    var done = BLOCK_KEYS.filter(function (k) { return wk.blocks[k]; }).length;
    var mins = rows.reduce(function (s, x) { return s + (+IJS.en(x[2]) || 0); }, 0), doneMins = rows.reduce(function (s, x, i) { return s + (wk.blocks[BLOCK_KEYS[i]] ? (+IJS.en(x[2]) || 0) : 0); }, 0);
    return '<div class="card-h"><h2>' + icon('calendar') + (isNow ? 'بلوک‌های این هفته' : 'بلوک‌های هفتهۀ ' + fa(w)) + '</h2>' + ringLabel(done / rows.length, 54, 'teal', fa(done) + '/' + fa(rows.length)) + '</div>' +
      '<div class="small muted mb-16">' + IJS.rangeLabel(r[0], r[1]) + ' · ' + fa(doneMins) + ' از ' + fa(mins) + ' دقیقه</div><div class="stack gap-6">' +
      rows.map(function (x, i) { var on = !!wk.blocks[BLOCK_KEYS[i]]; return '<div class="block-row' + (on ? ' on' : '') + '" data-act="block" data-w="' + w + '" data-k="' + BLOCK_KEYS[i] + '"><span class="box">' + icon('check', 's') + '</span><span class="day">' + h(x[0]) + '</span><div class="grow"><div class="nm">' + h(x[1]) + '</div><div class="xs muted">' + inline(x[3]) + '</div></div><span class="bdg ink">' + fa(x[2]) + ' دقیقه</span></div>'; }).join('') + '</div>';
  }
  function openTasks() {
    var cur = IJS.currentPhase();
    return D.allTasks.filter(function (t) { return !t.recurring && !IJS.taskDone(t.code) && t.phase <= Math.max(cur, 1); })
      .sort(function (a, b) { return (a.phase - b.phase) || ((a.week || 9) - (b.week || 9)) || a.prio.localeCompare(b.prio); });
  }
  function nextStepsHTML() { var ts = openTasks().slice(0, 7); return ts.length ? ts.map(function (t) { return taskRowHTML(t, true); }).join('') : '<div class="empty">کاری نمانده است.</div>'; }
  function nextActionHTML() {
    var t = openTasks()[0]; if (!t) return '';
    return '<div class="next-action"><div class="grow"><div class="xs muted">قدم بعدی</div><b>' + h(t.name) + '</b> <span class="small muted">' + h(t.title) + ' · ' + PRIO_FA[t.prio] + (t.week ? ' · هفتهۀ ' + fa(t.week) : '') + ' · ' + fa(t.mins) + ' دقیقه</span></div><div class="row gap-6"><button class="btn btn-s btn-p" data-act="task-open" data-code="' + t.code + '">باز کردن کار</button><button class="btn btn-s" data-act="task-cycle" data-code="' + t.code + '" title="انجام‌شده علامت بده">' + icon('check', 's') + 'انجام شد</button></div></div>';
  }
  function alertsHTML() {
    var a = IJS.alerts();
    if (!a.length) return '<div class="empty">' + icon('check', 's') + ' همه‌چیز مرتب است.</div>';
    return '<div class="stack gap-6">' + a.slice(0, 8).map(function (x) { return '<div class="alert ' + x.level + '" ' + (x.act ? 'data-act="' + x.act + '" ' + (x.id ? 'data-id="' + x.id + '"' : '') + (x.code ? ' data-code="' + x.code + '"' : '') + (x.to ? ' data-to="' + x.to + '"' : '') : '') + '>' + icon(x.icon, 's') + '<span>' + h(x.text) + '</span></div>'; }).join('') + '</div>';
  }
  function funnelHTML() {
    var apps = S().apps.filter(function (a) { return a.status !== 'withdrawn'; }), n = apps.length || 1;
    var closed = S().apps.filter(function (a) { return ['rejected', 'nores', 'withdrawn'].indexOf(a.status) >= 0; }).length;
    var rows = [['ارسال‌شده', apps.length], ['تماس اول', apps.filter(function (a) { return IJS.stageOf(a) >= 1; }).length], ['مصاحبهۀ فنی', apps.filter(function (a) { return IJS.stageOf(a) >= 2; }).length], ['پیشنهاد', apps.filter(function (a) { return a.status === 'offer'; }).length]];
    var max = Math.max.apply(null, rows.map(function (r) { return r[1]; })) || 1;
    return '<div class="card-h"><h2>' + icon('trending') + 'قیف تبدیل</h2><a class="btn btn-s" href="#/pipeline">پیگیری</a></div><div class="funnel">' +
      rows.map(function (r) { return '<div class="fl"><span>' + r[0] + '</span><div class="bar"><i style="width:' + Math.round(r[1] / max * 100) + '%"></i></div><b>' + fa(r[1]) + '</b></div>'; }).join('') + '</div>' +
      '<div class="small muted mt-8">بسته‌شده (رد، بدون پاسخ، کنار گذاشته): ' + fa(closed) + ' · نرخ پاسخ: ' + pct(IJS.kpis().reply) + '</div>';
  }
  function appsTableHTML(apps, compact) {
    if (!apps.length) return '<div class="empty">هنوز درخواستی ثبت نشده. از تب «فرصت‌ها» اولین درخواست را ثبت کنید.</div>';
    var o = '<div class="table-wrap"><table><thead><tr><th>شرکت</th>' + (compact ? '' : '<th>عنوان</th>') + '<th>کشور</th><th>تاریخ</th><th>وضعیت</th><th>پیگیری</th><th></th></tr></thead><tbody>';
    apps.forEach(function (a) {
      var f = IJS.followUpState(a), age = IJS.diff(a.date, IJS.today());
      o += '<tr><td><b>' + bdi(a.company) + '</b></td>' + (compact ? '' : '<td class="small muted">' + bdi(a.title) + '</td>') + '<td class="mono">' + h(a.country) + '</td><td class="nowrap small">' + IJS.fmtJal(a.date) + ' <span class="faint">(' + fa(age) + ' روز)</span></td><td>' + appStatusBadge(a) + (a.dmSent ? ' <span class="bdg ink" title="پیام مستقیم ارسال شده">پیام' + (a.dmReplied ? '، با پاسخ' : '') + '</span>' : '') + '</td><td class="small">' +
        (f === 'due' ? '<span style="color:var(--amber)">پیگیری سررسید</span>' : f === 'giveup' ? '<span class="faint">بیش از ۲۱ روز</span>' : (a.followUps && a.followUps.length ? '<span class="faint">' + fa(a.followUps.length) + ' پیگیری</span>' : '')) + '</td>' +
        '<td class="nowrap"><button class="btn btn-s" data-act="app-open" data-id="' + a.id + '">' + icon('edit', 's') + (compact ? '' : 'ویرایش') + '</button></td></tr>';
    });
    return o + '</tbody></table></div>';
  }
  function viewDashboard() {
    var k = IJS.kpis(), ov = IJS.overall(), cur = IJS.currentPhase(), t = IJS.today(), day = IJS.diff(S().startDate, t) + 1;
    var st = IJS.stamps(), unlocked = st.filter(function (s) { return s.unlocked; }).length;
    var html = pageH('داشبورد', IJS.fmtJal(t, { weekday: true }) + ' · ' + IJS.fmtGreg(t) + ' · روز ' + fa(day) + ' از مسیر · هفتهۀ ' + fa(k.week),
      '<a class="btn" href="#/weekly">' + icon('calendar', 's') + 'برنامهۀ هفته</a><a class="btn btn-p" href="#/opportunities">' + icon('send', 's') + 'درخواست بعدی</a>');
    html += '<div class="grid">';
    html += '<section class="card span-8 hero"><div class="row between wrap gap-16"><div class="grow"><div class="small muted">فاز فعلی</div><h2>' + h(D.phases[cur].title) + ' <span class="small muted" style="font-weight:500">' + h(D.phases[cur].when) + '</span></h2><p class="small muted mt-8">' + h(D.phases[cur].text) + '</p>' +
      '<div class="row gap-6 wrap mt-8"><span class="bdg ink">' + fa(k.done) + ' کار انجام‌شده</span><span class="bdg ink">' + fa(k.open) + ' کار باز</span><span class="bdg ink">' + fa(k.apps) + ' درخواست</span><span class="bdg ink">زنجیرهۀ ' + fa(k.streak) + ' هفته</span></div>' +
      '<p class="small mt-16" style="max-width:560px;border-inline-start:3px solid var(--amber);padding-inline-start:12px">«' + h(D.meta.goal) + '»</p></div>' +
      ringLabel(ov.pct, 120, '', pct(ov.pct), fa(ov.done) + ' از ' + fa(ov.total) + ' کار') + '</div><div class="route-wrap">' + routeSVG(ov.pct) + '</div>' + nextActionHTML() + '</section>';
    html += '<section class="card span-4">' + weeklyChecklistHTML(k.week) + '</section>';
    html += '<section class="card span-12"><div class="card-h"><h2>' + icon('trending') + 'شاخص‌ها</h2><span class="sub">اهداف ' + (k.week <= 4 ? 'هفتهۀ ۴' : 'هفتهۀ ۸') + ' · معیار موفقیت نرخ تبدیل است، نه شمار درخواست</span></div><div class="kpis">' + D.metrics.map(kpiHTML).join('') + '</div></section>';
    html += '<section class="card span-4"><div class="card-h"><h2>' + icon('list') + 'قدم‌های بعدی</h2><a class="btn btn-s" href="#/backlog">همه</a></div>' + nextStepsHTML() + '</section>';
    html += '<section class="card span-3"><div class="card-h"><h2>' + icon('bell') + 'هشدارها</h2><span class="sub">' + fa(IJS.alerts().length) + '</span></div>' + alertsHTML() + '</section>';
    html += '<section class="card span-5">' + funnelHTML() + '</section>';
    html += '<section class="card span-12"><div class="card-h"><h2>' + icon('award') + 'مهرهای پاسپورت</h2><span class="sub">' + fa(unlocked) + ' از ' + fa(st.length) + ' · هر مهر با پیشرفت واقعی باز می‌شود</span></div><div class="stamps">' + st.map(stampHTML).join('') + '</div></section>';
    html += '<section class="card span-12"><div class="card-h"><h2>' + icon('send') + 'آخرین درخواست‌ها</h2><a class="btn btn-s" href="#/pipeline">همه</a></div>' + appsTableHTML(S().apps.slice().sort(function (a, b) { return a.date < b.date ? 1 : -1; }).slice(0, 6), false) + '</section>';
    return html + '</div>';
  }

  /* ---------- roadmap ---------- */
  function weeksGridHTML() {
    var cur = IJS.currentWeek(), o = '<div class="weeks">';
    for (var w = 1; w <= 12; w++) {
      var r = IJS.weekRange(w), apps = IJS.appsInWeek(w).length, logged = !!(S().weeks['w' + w] && S().weeks['w' + w].log);
      o += '<div class="wk ' + (w === cur ? 'now' : w < cur ? 'past' : '') + '" data-act="go" data-to="weekly/' + w + '"><div class="row between"><span class="n">هفتهۀ ' + fa(w) + '</div>' + (w === cur ? '<span class="bdg p0">اکنون</span>' : '') + '</div><div class="r">' + IJS.rangeLabel(r[0], r[1]) + '</div><div class="row gap-6 mt-8 small"><span>' + icon('send', 's') + ' ' + fa(apps) + '</span>' + (logged ? '<span class="bdg yes">با یادداشت</span>' : '<span class="faint">بدون یادداشت</span>') + '</div></div>';
    }
    return o + '</div>';
  }
  function viewRoadmap() {
    var cur = IJS.currentPhase(), ov = IJS.overall();
    var html = pageH('نقشهۀ راه', 'هشت فاز از مشهد تا آمستردام و برلین · پیشرفت کلی ' + pct(ov.pct) + ' (' + fa(ov.done) + ' از ' + fa(ov.total) + ' کار)', '<a class="btn" href="#/backlog">' + icon('list', 's') + 'بک‌لاگ</a>');
    html += '<div class="grid">';
    html += '<section class="card span-7"><div class="card-h"><h2>' + icon('map') + 'فازها</h2></div><div class="stack gap-6">';
    D.phases.forEach(function (p) {
      var x = IJS.phaseProgress(p.id);
      html += '<div class="phase' + (p.id === cur ? ' now' : '') + '">' + ringLabel(x.pct, 56, x.pct >= 1 ? 'teal' : '', x.pct >= 1 ? icon('check', 's') : fa(x.done) + '/' + fa(x.total)) +
        '<div><div class="row wrap gap-6"><span class="t">' + h(p.title) + '</span><span class="w">' + h(p.when) + '</span>' + (p.id === cur ? '<span class="bdg p0">فاز فعلی</span>' : '') + '</div><div class="small muted">' + h(p.text) + '</div></div>' +
        (p.id ? '<a class="btn btn-s" href="#/backlog/' + p.id + '">' + fa(x.total) + ' کار</a>' : '<span class="bdg yes">انجام‌شده</span>') + '</div>';
    });
    html += '</div></section>';
    html += '<section class="card span-5"><div class="card-h"><h2>' + icon('calendar') + 'دوازده هفتهۀ اول</h2><span class="sub">برای دیدن هر هفته کلیک کنید</span></div>' + weeksGridHTML() +
      '<div class="notice info mt-16">' + icon('info', 's') + '<span>از هفتهۀ ۹ نقشهۀ راه امنیت هوش مصنوعی فقط با حداکثر دو ساعت در هفته و اگر درخواست‌ها و نمونه‌کار اول راه افتاده باشند.</span></div></section>';
    html += '<section class="card span-12"><div class="card-h"><h2>' + icon('list') + 'ترتیب پیشنهادی دو هفتهۀ اول</h2><span class="sub">از سند ۰۴</span></div><div class="grid">';
    [1, 2].forEach(function (w) {
      html += '<div class="span-6"><h4 class="mb-8">هفتهۀ ' + fa(w) + '</h4>' + D.twoWeeks[w].map(function (c) { var t = D.taskByCode[c]; return t ? taskRowHTML(t, true) : ''; }).join('') + '</div>';
    });
    html += '</div></section></div>';
    return html;
  }

  /* ---------- backlog ---------- */
  var BL = { phase: 'all', st: 'open', prio: 'all', q: '' };
  function blPass(t) {
    if (BL.phase !== 'all') { if (BL.phase === '5' && t.phase < 5) return false; if (BL.phase !== '5' && String(t.phase) !== BL.phase) return false; }
    if (BL.prio !== 'all' && t.prio !== BL.prio) return false;
    var done = IJS.taskDone(t.code), s = IJS.taskStatus(t.code);
    if (BL.st === 'open' && done) return false; if (BL.st === 'done' && !done) return false; if (BL.st === 'blocked' && s !== 'blocked') return false;
    if (BL.q && (t.name + ' ' + t.title + ' ' + t.desc + ' ' + (t.output || '')).indexOf(BL.q) < 0) return false;
    return true;
  }
  function blListHTML() {
    var order = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'P', 'O', 'R', 'V'], o = '', n = 0;
    order.forEach(function (L) {
      var ts = D.allTasks.filter(function (t) { return t.ws === L && blPass(t); }); if (!ts.length) return;
      var all = D.allTasks.filter(function (t) { return t.ws === L; }), done = all.filter(function (t) { return IJS.taskDone(t.code); }).length;
      n += ts.length;
      o += '<div class="card pad-0 flat"><div class="ws-h"><span class="letter">' + L + '</span><div class="grow"><b>' + h(D.workstreams[L].name) + '</b><div class="xs muted">' + fa(done) + ' از ' + fa(all.length) + ' انجام‌شده</div></div>' + bar(done / all.length, done === all.length ? 'teal' : '') + '</div><div style="padding:0 8px 10px">' + ts.map(function (t) { return taskRowHTML(t, false); }).join('') + '</div></div>';
    });
    return n ? o : '<div class="empty">کاری با این فیلتر پیدا نشد.</div>';
  }
  function viewBacklog(param) {
    BL.phase = param || 'all';
    var done = D.allTasks.filter(function (t) { return IJS.taskDone(t.code); }).length;
    var html = pageH('بک‌لاگ', fa(D.allTasks.length) + ' کار در ۱۲ محور · ' + fa(done) + ' انجام‌شده · هر کار ۳۰ تا ۹۰ دقیقه', '');
    html += '<div class="card mb-16"><div class="row wrap gap-16"><input type="search" id="bl-q" placeholder="جست‌وجو در کارها…" value="' + h(BL.q) + '" style="max-width:320px" data-q="bl">' +
      '<div class="row wrap gap-6">' + [['all', 'همهۀ فازها'], ['1', 'آغاز'], ['2', 'جهت‌گیری'], ['3', 'شتاب'], ['4', 'مسیرهای تازه'], ['5', 'پیشنهاد به بعد']].map(function (x) { return '<button class="chip' + (BL.phase === x[0] ? ' on' : '') + '" data-act="bl-filter" data-f="phase" data-v="' + x[0] + '">' + x[1] + '</button>'; }).join('') + '</div>' +
      '<div class="row wrap gap-6">' + [['open', 'باز'], ['doing', 'در جریان'], ['blocked', 'مسدود'], ['done', 'انجام‌شده'], ['all', 'همه']].map(function (x) { return '<button class="chip' + (BL.st === x[0] ? ' on' : '') + '" data-act="bl-filter" data-f="st" data-v="' + x[0] + '">' + x[1] + '</button>'; }).join('') + '</div>' +
      '<div class="row wrap gap-6">' + [['all', 'هر اولویت'], ['P0', 'فوری'], ['P1', 'مهم'], ['P2', 'متوسط'], ['P3', 'اختیاری']].map(function (x) { return '<button class="chip' + (BL.prio === x[0] ? ' on' : '') + '" data-act="bl-filter" data-f="prio" data-v="' + x[0] + '">' + x[1] + '</button>'; }).join('') + '</div></div></div>';
    html += '<div id="bl-list" class="stack">' + blListHTML() + '</div>';
    return html;
  }
  function blRefresh() { var el = document.getElementById('bl-list'); if (el) el.innerHTML = blListHTML(); main.querySelectorAll('[data-act="bl-filter"]').forEach(function (c) { c.classList.toggle('on', BL[c.dataset.f] === c.dataset.v); }); }

  /* ---------- pipeline ---------- */
  var KCOLS = [['applied', 'در صف'], ['screening', 'تماس اول'], ['interview', 'مصاحبه'], ['offer', 'پیشنهاد'], ['closed', 'بسته‌شده']];
  function kcardHTML(a) {
    var f = IJS.followUpState(a), age = IJS.diff(a.date, IJS.today());
    return '<div class="kcard" draggable="true" data-id="' + a.id + '"><div class="co" data-act="app-open" data-id="' + a.id + '" title="ویرایش">' + bdi(a.company) + ' <span class="bdg country faint">' + h(a.country) + '</span></div><div class="ti" data-act="app-open" data-id="' + a.id + '" title="ویرایش">' + bdi(a.title) + '</div>' +
      '<div class="mt small muted">' + fa(age) + ' روز پیش' + (a.dmSent ? ' · <span class="bdg ink">پیام' + (a.dmReplied ? '، با پاسخ' : '') + '</span>' : '') + (f === 'due' ? ' · <span class="bdg p0">پیگیری</span>' : '') + (f === 'giveup' ? ' · <span class="bdg na">۲۱ روز</span>' : '') + '</div>' +
      '<select class="status-sel" data-model="app-status" data-id="' + a.id + '">' + Object.keys(IJS.STATUS_FA).map(function (s) { return '<option value="' + s + '"' + (a.status === s ? ' selected' : '') + '>' + IJS.STATUS_FA[s] + '</option>'; }).join('') + '</select></div>';
  }
  function viewPipeline() {
    var apps = S().apps.slice().sort(function (a, b) { return a.date < b.date ? 1 : -1; });
    var html = pageH('درخواست‌ها', fa(apps.length) + ' درخواست ثبت‌شده · کارت را بکشید یا از منوی وضعیت انتخاب کنید', '<button class="btn btn-p" data-act="app-new">' + icon('plus', 's') + 'افزودن درخواست</button>');
    html += '<div class="card mb-16"><div class="kanban">' + KCOLS.map(function (c) {
      var list = apps.filter(function (a) { return c[0] === 'closed' ? ['rejected', 'nores', 'withdrawn'].indexOf(a.status) >= 0 : a.status === c[0]; });
      return '<div class="kcol" data-status="' + c[0] + '"><h3><span>' + c[1] + '</span><span class="cnt">' + fa(list.length) + '</span></h3>' + list.map(kcardHTML).join('') + (list.length ? '' : '<div class="empty small">خالی</div>') + '</div>';
    }).join('') + '</div></div>';
    html += '<div class="card"><div class="card-h"><h2>' + icon('list') + 'فهرست کامل</h2><button class="btn btn-s" data-act="export-csv">' + icon('download', 's') + 'خروجی CSV</button></div>' + appsTableHTML(apps, false) + '</div>';
    return html;
  }
  function appFormHTML(a, oppId) {
    a = a || {}; var opps = IJS.allOpps().slice().sort(function (a2, b2) { return (a2.layer || 9) - (b2.layer || 9) || (b2.score || 0) - (a2.score || 0); });
    var opts = '<option value="">سفارشی (خارج از فهرست)</option>' + opps.map(function (o) { return '<option value="' + o.id + '"' + (a.oppId === o.id || (!a.oppId && oppId === o.id) ? ' selected' : '') + '>' + h(o.company) + ' · ' + h(o.title) + ' (' + h(o.id) + ')</option>'; }).join('');
    var f = function (label, inner, full) { return '<div class="field' + (full ? ' full' : '') + '"><label>' + label + '</label>' + inner + '</div>'; };
    var inp = function (name, val, type, extra) { return '<input name="' + name + '" type="' + (type || 'text') + '" value="' + h(val || '') + '" ' + (extra || '') + '>'; };
    return '<form data-form="app" data-id="' + h(a.id || '') + '"><div class="row between mb-16"><h2>' + (a.id ? 'ویرایش درخواست' : 'درخواست تازه') + '</h2><button type="button" class="btn icon-btn" data-act="modal-close" aria-label="بستن">' + icon('x') + '</button></div><div class="form-grid">' +
      f('فرصت (از فهرست)', '<select name="oppId" data-model="opp-pick">' + opts + '</select>', true) +
      f('شرکت', inp('company', a.company)) + f('عنوان', inp('title', a.title)) +
      f('کشور', '<select name="country">' + ['NL', 'DE', 'EU', ''].map(function (c) { return '<option value="' + c + '"' + (a.country === c ? ' selected' : '') + '>' + (c ? COUNTRY[c] + ' (' + c + ')' : 'نامشخص') + '</option>'; }).join('') + '</select>') +
      f('مسیر', '<select name="track">' + ['AppSec', 'DevSecOps', 'Detection & response', 'Vulnerability management', 'Cloud security', 'AI security', 'Leadership', ''].map(function (c) { return '<option' + (a.track === c ? ' selected' : '') + '>' + c + '</option>'; }).join('') + '</select>') +
      f('تاریخ ارسال', inp('date', a.date || IJS.today(), 'date')) + f('وضعیت', '<select name="status">' + Object.keys(IJS.STATUS_FA).map(function (s) { return '<option value="' + s + '"' + ((a.status || 'applied') === s ? ' selected' : '') + '>' + IJS.STATUS_FA[s] + '</option>'; }).join('') + '</select>') +
      f('تاریخ پاسخ', inp('responseDate', a.responseDate, 'date')) + f('نسخهۀ رزومه', '<select name="resume">' + ['v12', 'v12-devsecops', 'v12-detection', 'v12-aisec', 'v12.txt', ''].map(function (c) { return '<option' + (a.resume === c ? ' selected' : '') + '>' + (c || 'نامشخص') + '</option>'; }).join('') + '</select>') +
      f('روش ارسال', '<select name="how">' + ['company ATS', 'LinkedIn', 'referral', 'email', ''].map(function (c) { return '<option' + ((a.how || 'company ATS') === c ? ' selected' : '') + '>' + (c || 'نامشخص') + '</option>'; }).join('') + '</select>') +
      f('مخاطب (recruiter یا مدیر استخدام)', inp('contact', a.contact)) +
      f('اقدام بعدی', inp('nextAction', a.nextAction)) + f('تاریخ اقدام بعدی', inp('nextActionDate', a.nextActionDate, 'date')) +
      '<div class="full row wrap gap-16"><label class="check"><input type="checkbox" name="dmSent"' + (a.dmSent ? ' checked' : '') + '> پیام مستقیم ارسال شد</label><label class="check"><input type="checkbox" name="dmReplied"' + (a.dmReplied ? ' checked' : '') + '> پیام مستقیم پاسخ گرفت</label><label class="check"><input type="checkbox" name="humanReply"' + (a.humanReply ? ' checked' : '') + '> پاسخ انسانی دریافت شد</label></div>' +
      f('یادداشت', '<textarea name="notes" rows="3">' + h(a.notes || '') + '</textarea>', true) + '</div>' +
      '<div class="row wrap gap-8 mt-16"><button class="btn btn-p" type="submit">' + icon('check', 's') + 'ذخیره</button>' + (a.id ? '<button type="button" class="btn" data-act="app-followup" data-id="' + a.id + '">' + icon('message', 's') + 'ثبت پیگیری امروز</button><button type="button" class="btn btn-danger" data-act="app-del" data-id="' + a.id + '">' + icon('trash', 's') + 'حذف</button>' : '') + '</div></form>';
  }
  function fillFromOpp(f, o) { if (!o) return; f.elements.company.value = o.company; f.elements.title.value = o.title; f.elements.country.value = o.country; f.elements.track.value = o.track || ''; }
  function openAppModal(id, oppId) {
    openModal(appFormHTML(id ? IJS.appById(id) : null, oppId));
    if (!id && oppId) fillFromOpp(modal.querySelector('form'), IJS.oppById(oppId));
  }
  function openClosedChooser(id) {
    openModal('<h3>چرا بسته شد؟</h3><p class="small muted mt-8">درخواست «' + h(IJS.appById(id).company) + '»</p><div class="row wrap gap-8 mt-16">' +
      [['rejected', 'رد'], ['nores', 'بدون پاسخ (۲۱ روز)'], ['withdrawn', 'کنار گذاشته']].map(function (x) { return '<button class="btn" data-act="app-status-set" data-id="' + id + '" data-s="' + x[0] + '">' + x[1] + '</button>'; }).join('') + '</div>', true);
  }

  /* ---------- weekly ---------- */
  function chartHTML() {
    var cur = Math.max(IJS.currentWeek(), 1), weeks = [], maxA = 1, maxH = 1, i;
    for (i = 1; i <= cur; i++) { var l = S().weeks['w' + i] && S().weeks['w' + i].log; var a = l ? (+l.applied || 0) : IJS.appsInWeek(i).length, hrs = l ? (+l.hours || 0) : 0; weeks.push([i, a, hrs]); maxA = Math.max(maxA, a); maxH = Math.max(maxH, hrs); }
    var W = 40, H = 150, bw = Math.min(46, W * 0.55), o = '<svg viewBox="0 0 ' + (weeks.length * W + 10) + ' ' + (H + 30) + '" style="width:100%;height:auto;max-height:220px" class="ltr">';
    weeks.forEach(function (x, i) {
      var x0 = 5 + i * W + (W - bw) / 2, ah = x[1] / maxA * 110, hh = x[2] / maxH * 110;
      o += '<rect x="' + x0 + '" y="' + (H - ah) + '" width="' + (bw * 0.62) + '" height="' + ah + '" rx="4" fill="var(--amber)" opacity="' + (i === weeks.length - 1 ? 1 : .75) + '"/>' +
        '<rect x="' + (x0 + bw * 0.68) + '" y="' + (H - hh) + '" width="' + (bw * 0.32) + '" height="' + hh + '" rx="3" fill="var(--teal)" opacity=".8"/>' +
        (x[1] ? '<text x="' + (x0 + bw * 0.31) + '" y="' + (H - ah - 5) + '" text-anchor="middle" font-size="11" fill="var(--text)" font-weight="700">' + fa(x[1]) + '</text>' : '') +
        '<text x="' + (x0 + bw / 2) + '" y="' + (H + 18) + '" text-anchor="middle" font-size="10" fill="var(--muted)">' + fa(x[0]) + '</text>';
    });
    o += '<line x1="5" y1="' + H + '" x2="' + (weeks.length * W + 5) + '" y2="' + H + '" stroke="var(--line-2)"/></svg>';
    return '<div class="row small muted gap-16 mb-8"><span><i style="display:inline-block;width:10px;height:10px;background:var(--amber);border-radius:2px;vertical-align:-1px"></i> درخواست در هفته</span><span><i style="display:inline-block;width:10px;height:10px;background:var(--teal);border-radius:2px;vertical-align:-1px"></i> ساعت (مقیاس جدا)</span><span>شمارهۀ هفته در محور</span></div>' + o;
  }
  function viewWeekly(param) {
    var cur = IJS.currentWeek(), w = param ? Math.max(1, +param || 1) : cur, r = IJS.weekRange(w), wk = IJS.week(w), c = IJS.computedWeek(w), log = wk.log || c;
    var daysLeft = Math.max(0, IJS.diff(IJS.today(), r[1])), isPast = r[1] < IJS.today(), isNow = w === cur;
    var html = pageH(isNow ? 'این هفته' : 'هفتهۀ ' + fa(w), IJS.rangeLabel(r[0], r[1]) + ' · ' + IJS.fmtGreg(r[0]) + ' تا ' + IJS.fmtGreg(r[1]) + (isNow ? ' · ' + fa(daysLeft) + ' روز مانده' : isPast ? ' · گذشته' : ' · آینده'),
      '<button class="btn icon-btn" data-act="go" data-to="weekly/' + (w - 1) + '" aria-label="هفتهۀ قبل"' + (w <= 1 ? ' disabled' : '') + '>' + icon('right') + '</button><button class="btn" data-act="go" data-to="weekly/' + cur + '">اکنون</button><button class="btn icon-btn" data-act="go" data-to="weekly/' + (w + 1) + '" aria-label="هفتهۀ بعد">' + icon('left') + '</button>');
    html += '<div class="grid">';
    html += '<section class="card span-5">' + weeklyChecklistHTML(w) + '</section>';
    html += '<section class="card span-7"><div class="card-h"><h2>' + icon('note') + 'یادداشت هفتگی</h2><span class="sub">پنج خط، هر جمعه</span></div>' +
      '<div class="row wrap gap-16 mb-16">' + [['درخواست', c.applied], ['پیام مستقیم', c.dmSent], ['تماس اول', c.calls], ['مصاحبهۀ فنی', c.interviews], ['آگهی مرورشده', c.adsReviewed]].map(function (x) { return '<div class="stat"><span class="v">' + fa(x[1]) + '</span><span class="l">' + x[0] + ' (از داده‌ها)</span></div>'; }).join('') + '</div>' +
      '<form data-form="log" data-w="' + w + '"><div class="form-grid">' +
      [['applied', 'درخواست این هفته', log.applied], ['replies', 'پاسخ انسانی', log.replies], ['calls', 'تماس اول', log.calls], ['interviews', 'مصاحبهۀ فنی', log.interviews], ['dmSent', 'پیام ارسال‌شده', log.dmSent], ['dmReplied', 'پیام پاسخ‌گرفته', log.dmReplied], ['adsReviewed', 'آگهی مرورشده', log.adsReviewed], ['mocks', 'مصاحبهۀ آزمایشی', log.mocks], ['hours', 'ساعت صرف‌شده', log.hours]].map(function (x) { return '<div class="field"><label>' + x[1] + '</label><input type="number" min="0" step="' + (x[0] === 'hours' ? '0.5' : '1') + '" name="' + x[0] + '" value="' + h(x[2] == null ? '' : x[2]) + '"></div>'; }).join('') + '</div>' +
      [['companies', 'درخواست این هفته (شرکت‌ها)'], ['responses', 'پاسخ‌های دریافتی و مرحله'], ['lesson', 'یک چیز یاد گرفتم'], ['next', 'هفتهۀ آینده']].map(function (x) { return '<div class="field mt-8"><label>' + x[1] + '</label><input name="' + x[0] + '" value="' + h(log[x[0]] || '') + '"></div>'; }).join('') +
      '<div class="row wrap gap-8 mt-16"><button class="btn btn-p" type="submit">' + icon('save', 's') + (wk.log ? 'به‌روزرسانی یادداشت' : 'ثبت یادداشت هفته') + '</button>' + (wk.log ? '<button type="button" class="btn btn-danger" data-act="log-del" data-w="' + w + '">' + icon('trash', 's') + 'پاک‌کردن</button>' : '') + '<span class="small muted">' + (wk.log ? 'ذخیره‌شده در ' + IJS.fmtJal(wk.log.savedAt || IJS.today()) : 'اعداد از دادهۀ سایت پر شده‌اند؛ در صورت نیاز اصلاح کنید.') + '</span></div></form></section>';
    html += '<section class="card span-12"><div class="card-h"><h2>' + icon('trending') + 'روند هفتگی</h2><div class="row gap-16"><span class="stat"><span class="v">' + fa(IJS.streak()) + '</span><span class="l">زنجیرهۀ هفته‌ها</span></span><span class="stat"><span class="v">' + fa(IJS.kpis().hours || 0) + '</span><span class="l">مجموع ساعت</span></span><span class="stat"><span class="v">' + fa(IJS.logWeeks().length) + '</span><span class="l">هفته‌های ثبت‌شده</span></span></div></div>' + chartHTML() + '</section>';
    html += '<section class="card span-6"><details open><summary>قاعده‌های برنامه</summary><ol>' + D.rules.map(function (x) { return '<li class="small">' + h(x) + '</li>'; }).join('') + '</ol></details></section>';
    html += '<section class="card span-6"><details><summary>چهار هفتهۀ اول و خواندن الگوی رد شدن</summary>' + tableHTML(D.tables.firstFourWeeks.headers, D.tables.firstFourWeeks.rows) + '<div class="mt-16 small muted">هر ماه یک بار ببینید درخواست‌ها کجا می‌مانند:</div>' + tableHTML(D.tables.rejectionPatterns.headers, D.tables.rejectionPatterns.rows) + '</details></section>';
    return html + '</div>';
  }

  /* ---------- opportunities & triage ---------- */
  var OP = { layer: '1', q: '', tq: '', tc: 'all', tv: 'all' };
  function oppHTML(o) {
    var app = IJS.oppApplied(o.id), sc = o.score, low = sc != null && sc < 7;
    return '<div class="card opp"><div class="hd"><div class="score' + (low ? ' low' : '') + '">' + (sc != null ? fa(sc) : '<small>تازه</small>') + '</div><div class="grow"><div class="co">' + bdi(o.company) + ' <span class="bdg country faint">' + h(o.country) + '</span></div><div class="ti">' + bdi(o.title) + '</div><div class="xs muted mt-4">' + h(o.city || '') + (o.work_mode ? ' · ' + bdi(o.work_mode) : '') + (o.level ? ' · ' + bdi(o.level) : '') + (o.posted ? ' · تاریخ آگهی ' + IJS.fmtGreg(o.posted) : '') + '</div></div></div>' +
      '<div class="row wrap gap-6">' + sponsorBadge(o) + layerBadge(o.layer) + (o.salary_info && o.salary_info !== 'not disclosed' ? '<span class="bdg ink ltr">' + h(o.salary_info) + '</span>' : '<span class="bdg ink">حقوق اعلام نشده</span>') + '</div>' +
      (o.d.work ? '<div class="mm"><b>محل و نوع همکاری</b>' + h(o.d.work) + '</div>' : '') +
      (o.d.visa || o.sponsorship_evidence ? '<div class="mm"><b>ویزا و جابه‌جایی</b>' + h(o.d.visa || o.sponsorship_evidence) + '</div>' : '') +
      (o.d.wants ? '<div class="mm"><b>چه می‌خواهند</b>' + h(o.d.wants) + '</div>' : '') +
      (o.you_match ? '<div class="mm"><b>چه دارید</b>' + h(o.d.have || o.you_match) + '</div>' : '') +
      (o.you_miss ? '<div class="mm"><b>چه کم دارید</b>' + h(o.d.miss || o.you_miss) + '</div>' : '') +
      (o.d.angle ? '<div class="mm"><b>زاویهۀ درخواست</b>' + h(o.d.angle) + '</div>' : '') +
      (o.d.note ? '<div class="notice info">' + icon('info', 's') + '<span>' + h(o.d.note) + '</span></div>' : '') +
      '<div class="row wrap gap-8 mt-8">' + (o.source_url ? '<a class="btn btn-s" href="' + h(o.source_url) + '" target="_blank" rel="noopener">' + icon('external', 's') + 'آگهی</a>' : '') + (o.official_url ? '<a class="btn btn-s" href="' + h(o.official_url) + '" target="_blank" rel="noopener">' + icon('external', 's') + 'سایت شرکت</a>' : '') +
      (app ? '<a class="btn btn-s btn-t" href="#/pipeline" data-act="app-open" data-id="' + app.id + '">' + icon('check', 's') + 'درخواست ثبت‌شده · ' + IJS.STATUS_FA[app.status] + '</a>' : '<button class="btn btn-s btn-p" data-act="app-new" data-opp="' + o.id + '">' + icon('send', 's') + 'ثبت درخواست</button>') +
      (o.custom ? '<button class="btn btn-s" data-act="opp-edit" data-id="' + o.id + '">' + icon('edit', 's') + 'ویرایش</button><button class="btn btn-s btn-danger" data-act="opp-del" data-id="' + o.id + '">' + icon('trash', 's') + '</button>' : '') + '</div></div>';
  }
  function triageHTML() {
    var rows = D.discovered.filter(function (j) {
      var t = S().triage[j.url] || {}, v = t.v || 'none';
      if (OP.tv !== 'all' && v !== OP.tv) return false;
      if (OP.tc !== 'all' && j.country !== OP.tc) return false;
      if (OP.tq && (j.title + ' ' + j.company + ' ' + (j.location || '')).toLowerCase().indexOf(OP.tq.toLowerCase()) < 0) return false;
      return true;
    });
    var counts = { all: D.discovered.length, none: 0, ok: 0, skip: 0, later: 0 };
    D.discovered.forEach(function (j) { var t = S().triage[j.url]; counts[t ? t.v : 'none']++; });
    return '<div class="row wrap gap-16 mb-16"><input type="search" placeholder="جست‌وجو در آگهی‌های کشف‌شده…" value="' + h(OP.tq) + '" data-q="tri" style="max-width:320px">' +
      '<div class="row wrap gap-6">' + [['all', 'همه'], ['none', 'سنجیده‌نشده'], ['ok', 'واجد'], ['skip', 'رد'], ['later', 'بعداً']].map(function (x) { return '<button class="chip' + (OP.tv === x[0] ? ' on' : '') + '" data-act="tri-filter" data-f="tv" data-v="' + x[0] + '">' + x[1] + ' <span class="faint">' + fa(counts[x[0]]) + '</span></button>'; }).join('') + '</div>' +
      '<select style="width:auto" data-model="tri-country"><option value="all">هر دو کشور</option>' + ['DE', 'NL', 'EU'].map(function (c) { return '<option value="' + c + '"' + (OP.tc === c ? ' selected' : '') + '>' + COUNTRY[c] + '</option>'; }).join('') + '</select></div>' +
      (rows.length ? '<div class="card pad-0 flat">' + rows.slice(0, 120).map(function (j) {
        var t = S().triage[j.url] || {}, v = t.v || 'none';
        return '<div class="tri v-' + v + '"><div class="grow"><div class="co">' + bdi(j.company) + ' <span class="bdg country faint">' + h(j.country) + '</span></div><div class="ti">' + bdi(j.title) + (j.location ? ' · ' + bdi(j.location) : '') + '</div></div>' +
          '<a class="btn btn-s" href="' + h(j.url) + '" target="_blank" rel="noopener" title="باز کردن آگهی">' + icon('external', 's') + '</a>' +
          (v === 'ok' ? '<button class="btn btn-s" data-act="tri-add" data-url="' + h(j.url) + '">' + icon('plus', 's') + 'به فرصت‌ها</button>' : '') +
          '<div class="verdict"><button class="vb ok" data-act="tri" data-url="' + h(j.url) + '" data-v="ok">واجد</button><button class="vb skip" data-act="tri" data-url="' + h(j.url) + '" data-v="skip">رد</button><button class="vb later" data-act="tri" data-url="' + h(j.url) + '" data-v="later">بعداً</button></div></div>';
      }).join('') + '</div>' : '<div class="empty">آگهی‌ای با این فیلتر نیست.</div>');
  }
  function viewOpportunities() {
    var layers = [['1', 'لایهۀ اول · این هفته'], ['2', 'لایهۀ دوم · دو هفتهۀ آینده'], ['3', 'لایهۀ سوم · زیر نظر'], ['4', 'فعلاً نه'], ['c', 'افزوده‌شده توسط شما']];
    var list = OP.layer === 'c' ? S().customOpps : IJS.allOpps().filter(function (o) { return String(o.layer) === OP.layer; });
    list = list.filter(function (o) { return !OP.q || (o.company + ' ' + o.title + ' ' + o.track + ' ' + o.city).toLowerCase().indexOf(OP.q.toLowerCase()) >= 0; }).sort(function (a, b) { return (b.score || 0) - (a.score || 0); });
    var triaged = Object.keys(S().triage).length;
    var html = pageH('فرصت‌ها', fa(D.opportunities.length) + ' آگهی سنجیده‌شده در ۲۳ دسامبر ۲۰۲۶ · قبل از درخواست صفحهۀ آگهی را باز کنید' + (OP.layer !== 'c' ? ' · ' + fa(IJS.allOpps().filter(function (o) { return o.layer === +OP.layer; }).length) + ' آگهی در این لایه' : ''),
      '<input type="search" placeholder="جست‌وجو…" value="' + h(OP.q) + '" data-q="opp" style="max-width:260px"><button class="btn" data-act="app-new">' + icon('send', 's') + 'ثبت درخواست (سفارشی)</button><button class="btn" data-act="opp-new">' + icon('plus', 's') + 'آگهی تازه</button>');
    html += '<div class="chips mb-16">' + layers.map(function (x) { return '<button class="chip' + (OP.layer === x[0] ? ' on' : '') + '" data-act="opp-layer" data-v="' + x[0] + '">' + x[1] + '</button>'; }).join('') + '</div>';
    html += '<details class="mb-16"><summary>چک‌لیست ارزیابی هر آگهی تازه (پنج دقیقه)</summary><ol>' + D.checklistNewAd.map(function (x) { return '<li class="small">' + h(x) + '</li>'; }).join('') + '</ol></details>';
    html += list.length ? '<div class="grid">' + list.map(function (o) { return '<div class="span-6">' + oppHTML(o) + '</div>'; }).join('') + '</div>' : '<div class="empty">آگهی‌ای اینجا نیست.</div>';
    html += '<div class="mt-24"><details' + (triaged ? ' open' : '') + '><summary>صف غربالگری: ' + fa(D.discovered.length) + ' آگهی کشف‌شدهۀ خودکار (' + fa(triaged) + ' سنجیده‌نشده)</summary><div class="mt-16 small muted">خروجی اسکریپت discover_jobs.py در ۲۳ دسامبر ۲۰۲۶. هر آگهی را با چک‌لیست بسنجید؛ «واجد» را به فرصت‌ها ببرید.</div><div id="triage" class="mt-16">' + triageHTML() + '</div></details></div>';
    return html;
  }
  function oppFormHTML(o) {
    o = o || {};
    var f = function (label, inner, full) { return '<div class="field' + (full ? ' full' : '') + '"><label>' + label + '</label>' + inner + '</div>'; };
    var inp = function (name, val, type) { return '<input name="' + name + '" type="' + (type || 'text') + '" value="' + h(val || '') + '">'; };
    return '<form data-form="opp" data-id="' + h(o.id || '') + '"><div class="row between mb-16"><h2>' + (o.id ? 'ویرایش فرصت' : 'آگهی تازه') + '</h2><button type="button" class="btn icon-btn" data-act="modal-close">' + icon('x') + '</button></div><div class="form-grid">' +
      f('شرکت', inp('company', o.company)) + f('عنوان', inp('title', o.title)) + f('کشور', '<select name="country">' + ['NL', 'DE', 'EU'].map(function (c) { return '<option' + (o.country === c ? ' selected' : '') + '>' + c + '</option>'; }).join('') + '</select>') + f('شهر', inp('city', o.city)) +
      f('لایه', '<select name="layer">' + [[2, 'لایهۀ دوم'], [3, 'لایهۀ سوم'], [4, 'فعلاً نه']].map(function (x) { return '<option value="' + x[0] + '"' + (+o.layer === x[0] ? ' selected' : '') + '>' + x[1] + '</option>'; }).join('') + '</select>') + f('نمره (۱ تا ۱۰)', inp('score', o.score, 'number')) +
      f('حقوق', inp('salary_info', o.salary_info)) + f('شواهد اسپانسر (متن)', inp('sponsorship_evidence', o.sponsorship_evidence)) +
      f('اسپانسر IND', '<select name="ind_sponsor"><option value="">نامشخص</option><option value="Y"' + (/^Y/.test(o.ind_sponsor || '') ? ' selected' : '') + '>بله</option><option value="N"' + (/^N/.test(o.ind_sponsor || '') ? ' selected' : '') + '>نه</option></select>') +
      f('لینک آگهی', inp('source_url', o.source_url)) + f('مسیر', inp('track', o.track)) +
      f('چه دارید', '<textarea name="you_match" rows="2">' + h(o.you_match || '') + '</textarea>', true) + f('چه کم دارید', '<textarea name="you_miss" rows="2">' + h(o.you_miss || '') + '</textarea>', true) +
      f('زاویهۀ درخواست', '<textarea name="angle" rows="2">' + h((o.d && o.d.angle) || '') + '</textarea>', true) + '</div><div class="row gap-8 mt-16"><button class="btn btn-p" type="submit">' + icon('check', 's') + 'ذخیره</button></div></form>';
  }

  /* ---------- targets ---------- */
  var TG = { q: '', country: 'all', prio: 'all', sponsor: 'all', sq: '' };
  function viewTargets() {
    var rows = D.targets.filter(function (t) {
      if (TG.country !== 'all' && t.country !== TG.country) return false;
      if (TG.prio !== 'all' && String(t.priority) !== TG.prio) return false;
      if (TG.sponsor !== 'all' && t.sponsor !== TG.sponsor) return false;
      if (TG.q && (t.company + ' ' + t.category + ' ' + t.note).toLowerCase().indexOf(TG.q.toLowerCase()) < 0) return false;
      return true;
    }).sort(function (a, b) { return a.priority - b.priority || a.company.localeCompare(b.company); });
    var cs = D.targets.map(function (t) { return t.country; }).filter(function (v, i, a) { return a.indexOf(v) === i; });
    var countries = cs.filter(function (c) { return ['NL', 'DE'].indexOf(c) < 0; });
    var sp = function (t) { return t.sponsor === 'yes' ? '<span class="bdg yes" title="' + h(t.sponsorText) + '">اسپانسر</span>' : t.sponsor === 'no' ? '<span class="bdg no" title="' + h(t.sponsorText) + '">در فهرست نیست</span>' : '<span class="bdg na">آلمان</span>'; };
    var html = pageH('شرکت‌های هدف', fa(D.targets.length) + ' شرکت با وضعیت اسپانسر در فهرست IND (۱ دسامبر ۲۰۲۶) · وجود در فهرست فقط یعنی کارفرما اجازهۀ درخواست ویزا دارد؛ استخدام با خود اوست',
      '<input type="search" placeholder="جست‌وجو…" value="' + h(TG.q) + '" data-q="tg" style="max-width:240px">');
    html += '<div class="card mb-16"><div class="row wrap gap-16"><select style="width:auto" data-model="tg-country"><option value="all">همهۀ کشورها</option>' + cs.map(function (c) { return '<option value="' + h(c) + '"' + (TG.country === c ? ' selected' : '') + '>' + h(c) + '</option>'; }).join('') + '</select>' +
      '<select style="width:auto" data-model="tg-prio"><option value="all">هر اولویت</option>' + [1, 2, 3, 4, 5].map(function (p) { return '<option value="' + p + '"' + (TG.prio === String(p) ? ' selected' : '') + '>اولویت ' + fa(p) + '</option>'; }).join('') + '</select>' +
      '<select style="width:auto" data-model="tg-sponsor"><option value="all">اسپانسر: همه</option><option value="yes"' + (TG.sponsor === 'yes' ? ' selected' : '') + '>اسپانسر</option><option value="no"' + (TG.sponsor === 'no' ? ' selected' : '') + '>در فهرست نیست</option><option value="na"' + (TG.sponsor === 'na' ? ' selected' : '') + '>آلمان</option></select>' +
      '<span class="small muted">' + fa(rows.length) + ' شرکت</span></div></div>';
    html += '<div class="card pad-0"><div class="table-wrap"><table><thead><tr><th>شرکت</th><th>کشور</th><th>دسته</th><th>اسپانسر</th><th>نشانهۀ استخدام</th><th>اولویت</th><th>یادداشت</th></tr></thead><tbody>' +
      rows.map(function (t) { return '<tr><td><b>' + bdi(t.company) + '</b></td><td class="mono">' + h(t.country) + '</td><td class="small">' + bdi(t.category) + '</td><td>' + sp(t) + '</td><td class="small">' + bdi(t.signal) + '</td><td class="num">' + fa(t.priority) + '</td><td class="small">' + bdi(t.note) + '</td></tr>'; }).join('') + '</tbody></table></div></div>';
    html += '<div class="card mt-16"><div class="card-h"><h2>' + icon('search') + 'آیا این کارفرما در فهرست اسپانسرهای IND هست؟</h2><span class="sub">' + fa(D.visa.nl.sponsors) + ' نهاد در نسخهۀ ۱ دسامبر ۲۰۲۶</span></div><div class="row gap-8"><input type="search" id="sp-q" placeholder="نام شرکت را بنویسید…" style="max-width:360px" data-sq><button class="btn" data-act="sponsor-load">جست‌وجو</button></div><div id="sp-out" class="mt-16 small muted">فهرست فقط زمانی بارگذاری می‌شود که جست‌وجو کنید.</div></div>';
    return html;
  }
  var sponsorsLoading = false;
  function sponsorSearch() {
    var q = (document.getElementById('sp-q') || {}).value || '';
    var out = document.getElementById('sp-out'); if (!out) return;
    if (!window.IJS_SPONSORS) {
      out.textContent = 'در حال بارگذاری…';
      if (!sponsorsLoading) { sponsorsLoading = true; var s = document.createElement('script'); s.src = 'assets/sponsors.js'; s.onload = function () { sponsorsLoading = false; sponsorSearch(); }; s.onerror = function () { sponsorsLoading = false; out.innerHTML = '<span style="color:var(--rose)">فایل فهرست بارگذاری نشد.</span>'; }; document.head.appendChild(s); }
      return;
    }
    if (q.trim().length < 2) { out.textContent = 'دست‌کم دو حرف بنویسید.'; return; }
    q = q.trim().toLowerCase();
    var lines = window.IJS_SPONSORS.split('\n'), hits = [];
    for (var i = 0; i < lines.length && hits.length < 60; i++) { var p = lines[i].split('\t'); if (p[0].toLowerCase().indexOf(q) >= 0) hits.push(p); }
    var total = 0; for (var j = 0; j < lines.length; j++) if (lines[j].toLowerCase().indexOf(q) >= 0) total++;
    out.innerHTML = total ? '<div class="row between"><b style="color:var(--teal)">' + fa(total) + ' مورد پیدا شد' + (total > 60 ? ' (۶۰ مورد اول)' : '') + '</b><span class="faint">نام · شمارهۀ KvK</span></div><div class="table-wrap mt-8"><table><tbody>' + hits.map(function (p) { return '<tr><td>' + bdi(p[0]) + '</td><td class="mono ltr">' + h(p[1]) + '</td></tr>'; }).join('') + '</tbody></table></div>' : '<b style="color:var(--rose)">چیزی پیدا نشد.</b> <span class="muted">ممکن است با نام قانونی دیگری ثبت شده باشد؛ هر نام را جدا جست‌وجو کنید.</span>';
  }

  /* ---------- skills ---------- */
  function factsHTML() {
    return D.facts.map(function (t, i) { return '<details' + (i === 7 || i === 9 ? ' open' : '') + '><summary>' + h(t.heading) + '</summary>' + tableHTML(t.headers, t.rows) + '</details>'; }).join('');
  }
  function viewSkills() {
    var gaps = D.tables.skillGaps.rows, linkKeys = ['cloud', 'scripting', 'portfolio', 'terraform', 'edr', 'ai', 'german', 'cert'];
    var posEn = reg(D.positioning.en), posFa = reg(D.positioning.fa);
    var html = pageH('مهارت‌ها و جایگاه‌یابی', 'سه سطح تجربه، تقاضای آگهی‌ها، ماتریس عنوان شغلی و شکاف‌ها به ترتیب بازده · سند ۰۱', '');
    html += '<div class="grid">';
    html += '<section class="card span-6"><div class="card-h"><h2>' + icon('message') + 'بیانیهۀ جایگاه‌یابی</h2>' + copyBtn(posEn, 'کپی انگلیسی') + '</div><div class="md ltr small" style="border:1px solid var(--line);border-radius:12px;padding:12px 14px;background:var(--panel-2)">' + h(D.positioning.en) + '</div><div class="mt-16 small">' + h(D.positioning.fa) + '</div><div class="small muted mt-8">' + h(D.positioning.tip) + '</div></section>';
    html += '<section class="card span-6"><div class="card-h"><h2>' + icon('shield') + 'تجربه در سه سطح</h2></div>' + tableHTML(D.tables.tiers.headers, D.tables.tiers.rows) + '</section>';
    html += '<section class="card span-12"><div class="card-h"><h2>' + icon('zap') + 'شکاف مهارت‌ها به ترتیب بازده</h2><span class="sub">هر ردیف به کارهای بک‌لاگ وصل است</span></div><div class="table-wrap"><table><thead><tr><th>شکاف</th><th>چرا مهم است</th><th>روش بستن</th><th>زمان</th><th>اولویت</th><th>کارهای وصل</th></tr></thead><tbody>' +
      gaps.map(function (r, i) { var codes = D.portfolioLinks[linkKeys[i]] || []; return '<tr><td><b>' + inline(r[0]) + '</b></td><td class="small">' + inline(r[1]) + '</td><td class="small">' + inline(r[2]) + '</td><td class="small">' + inline(r[3]) + '</td><td>' + prioBadge(/اول/.test(r[4]) ? 'P0' : /دوم/.test(r[4]) ? 'P1' : 'P2') + '</td><td>' + (codes.length ? codes.map(function (c) { var t = D.taskByCode[c]; return t ? '<div class="row gap-6 small"><span class="bdg st-' + (IJS.taskDone(c) ? 'done' : 'todo') + '">' + (IJS.taskDone(c) ? 'انجام‌شده' : 'باز') + '</span><a href="#/backlog" data-act="task-open" data-code="' + c + '">' + h(t.name) + '</a></div>' : ''; }).join('') : '<span class="faint">کار مشخصی در بک‌لاگ نیست</span>') + '</td></tr>'; }).join('') + '</tbody></table></div></section>';
    html += '<section class="card span-7"><div class="card-h"><h2>' + icon('target') + 'تجربه در برابر خواسته‌های آگهی‌ها</h2><span class="sub">از ۱۷ آگهی بررسی‌شده</span></div><div class="table-wrap"><table><thead><tr><th>خواسته</th><th class="num">تعداد</th><th></th><th>وضعیت شما</th></tr></thead><tbody>' + D.tables.demand.rows.map(function (r) { var fm = String(r[1]).match(/[\d۰-۹]+/), n = fm ? +IJS.en(fm[0]) : 0; return '<tr><td>' + inline(r[0]) + '</td><td class="num">' + fa(r[1]) + '</td><td style="min-width:120px">' + bar(n / 13, /قوی/.test(r[2]) ? 'teal' : /ضعیف/.test(r[2]) ? 'rose' : 'blue') + '</td><td class="small">' + inline(r[2]) + '</td></tr>'; }).join('') + '</tbody></table></div></section>';
    html += '<section class="card span-5"><div class="card-h"><h2>' + icon('map') + 'ماتریس عنوان شغلی</h2></div><div class="stack gap-6">' + D.tables.titles.rows.map(function (r) { return '<div class="notice"><div class="grow"><b>' + inline(r[0]) + '</b><div class="small muted">' + inline(r[1]) + '</div><div class="xs mt-4">' + inline(r[2]) + (r[3] ? ' · ' + inline(r[3]) : '') + '</div></div></div>'; }).join('') + '</div></section>';
    html += '<section class="card span-12"><details><summary>نمونه‌کار: از کجا شروع کنیم (سه گزینه)</summary>' + tableHTML(D.tables.portfolioOptions.headers, D.tables.portfolioOptions.rows) + '<div class="small muted mt-8">یک مخزن خوب از ده مخزن نیمه‌تمام بهتر است. هیچ نام، آدرس، دامنه یا داده‌ای از کارفرمای فعلی یا قبلی در آن نباشد.</div></details></section>';
    html += '<section class="card span-6"><div class="card-h"><h2>' + icon('file') + 'واقعیت‌های تاییدشده</h2><span class="sub">حافظهۀ پروژه</span></div><div class="stack gap-6">' + factsHTML() + '</div></section>';
    html += '<section class="card span-6"><div class="card-h"><h2>' + icon('alert') + 'یافته‌های بازبینی</h2><span class="sub">رزومه، GitHub، لینکدین</span></div><div class="stack gap-6">' + D.review.map(function (t) { return '<details><summary>' + h(t.heading) + ' (' + fa(t.rows.length) + ')</summary>' + tableHTML(t.headers, t.rows) + '</details>'; }).join('') + '</div></section>';
    return html + '</div>';
  }

  /* ---------- visa ---------- */
  var VQ = '';
  function visaCalcHTML() {
    var v = D.visa, s = S().settings, gross = v.gross || 0, mo = gross / 12;
    var rows = [
      ['هلند · kennismigrant، ۳۰ سال و بالاتر (۲۰۲۶)', v.nl.thresholdMonthly2026.senior * 12, 'تایید'],
      ['هلند · همان گروه، جدول ۲۰۲۷ (گزارش)', v.nl.thresholdMonthly2027Reported.senior * 12, 'گزارش'],
      ['هلند · زیر ۳۰ سال (۲۰۲۶)', v.nl.thresholdMonthly2026.under30 * 12, 'تایید'],
      ['آلمان · کارت آبی، حالت عادی (۲۰۲۶)', v.de.blueCard2026, 'گزارش'],
      ['آلمان · کارت آبی، مشاغل IT کم‌یاب (۲۰۲۶)', v.de.blueCardIt2026, 'گزارش'],
      ['کف حقوق شما', s.salaryFloor, 'تصمیم'],
      ['هدف شما در آلمان', s.salaryTargetDe, 'توصیه']
    ];
    var o = '<div class="row wrap gap-16 mb-16"><div class="field grow" style="min-width:220px"><label>حقوق ناخالص سالانه (یورو)</label><input type="number" min="0" step="1000" value="' + h(gross || '') + '" data-visa placeholder="مثلاً 78000"></div>' + (gross ? '<div class="stat"><span class="v">' + IJS.faMoney(gross) + ' €</span><span class="l">سالانه · ماهانه ' + IJS.faMoney(Math.round(mo)) + ' €</span></div>' : '') + '</div>';
    if (gross) o += '<div class="table-wrap"><table><thead><tr><th>آستانه</th><th class="num">سالانه</th><th class="num">ماهانه</th><th>فاصله</th><th>وضعیت</th><th>برچسب</th></tr></thead><tbody>' + rows.map(function (r) {
      var d = gross - r[1];
      return '<tr><td>' + h(r[0]) + '</td><td class="num">' + IJS.faMoney(r[1]) + '</td><td class="num">' + IJS.faMoney(Math.round(r[1] / 12)) + '</td><td class="num" style="color:var(--' + (d >= 0 ? 'teal' : 'rose') + ')">' + (d >= 0 ? IJS.faMoney(d) + ' بیشتر' : IJS.faMoney(-d) + ' کمتر') + '</td><td>' + (d >= 0 ? '<span class="bdg yes">رد می‌شود</span>' : '<span class="bdg no">زیر آستانه</span>') + '</td><td class="small">' + h(r[2]) + '</td></tr>';
    }).join('') + '</tbody></table></div><div class="small muted mt-8">در هلند فقط نقش‌های Senior یا Lead را دنبال کنید که حقوقشان از آستانه بالاتر باشد؛ نقش‌های Mid و سطح یک معمولاً زیر آستانه می‌مانند.</div>';
    else o += '<div class="empty">یک عدد وارد کنید تا با همهۀ آستانه‌ها مقایسه شود.</div>';
    return o;
  }
  function viewVisa() {
    var v = D.visa, src = D.sources.filter(function (s) { return !VQ || (s.about + ' ' + s.tag + ' ' + s.n).toLowerCase().indexOf(VQ.toLowerCase()) >= 0; });
    var html = pageH('ویزا و بازار', 'گلوگاه اصلی «ثبت ویزا» است، نه بازار کار · هلند اولویت اول، آلمان دوم · همهۀ لینک‌ها در فهرست منابع', '');
    html += '<div class="grid">';
    html += '<section class="card span-7"><div class="card-h"><h2>' + icon('target') + 'ماشین‌حساب آستانهۀ مجوز</h2></div><div id="visa-calc">' + visaCalcHTML() + '</div></section>';
    html += '<section class="card span-5"><div class="card-h"><h2>' + icon('info') + 'واقعیت‌های کلیدی</h2></div><dl class="kv">' +
      '<dt>آستانهۀ هلند ۲۰۲۶</dt><dd>ماهی ' + IJS.faMoney(5942) + ' یورو (۳۰+)، ' + IJS.faMoney(4357) + ' (زیر ۳۰)، ' + IJS.faMoney(3122) + ' (معیار کاهش‌یاب)</dd>' +
      '<dt>کارت آبی آلمان ۲۰۲۶</dt><dd>' + IJS.faMoney(50700) + ' یورو، یا ' + IJS.faMoney('45934.2') + ' برای IT (گزارش)</dd>' +
      '<dt>ثبت درخواست از ایران</dt><dd>هلند: سفارت فعال، حدود ۱۰ روز کاری برای چسب ویزا. آلمان: صف TLScontact بدون زمان‌بندی</dd>' +
      '<dt>هزینه و زمان IND</dt><dd>هدف دو هفته؛ ۴۲۳ یورو (گزارش)</dd>' +
      '<dt>اعمال ۳۰٪</dt><dd>از ۲۰۲۷ برای متقاضیان جدید ۲۷٪</dd>' +
      '<dt>اسپانسرها</dt><dd>' + fa(v.nl.sponsors) + ' نهاد در فهرست IND (۱ دسامبر ۲۰۲۶)</dd></dl>' +
      '<div class="notice warn mt-16">' + icon('alert', 's') + '<span>دورکاری از داخل ایران برای کارفرمای اروپایی مسیر اصلی نیست: تحریم‌های دوباره‌برگشته (آیین‌نامه ۲۰۲۵/۱۹۷۵) و انتقال پول.</span></div></section>';
    html += '<section class="card span-6"><div class="card-h"><h2>' + icon('globe') + 'آلمان در برابر هلند</h2></div>' + tableHTML(D.tables.visaCompare.headers, D.tables.visaCompare.rows) + '</section>';
    html += '<section class="card span-6"><div class="card-h"><h2>' + icon('clock') + 'هر ماه دوباره چک شود</h2></div><ol class="src">' + D.monthlyChecks.map(function (x) { return '<li>' + h(x) + '</li>'; }).join('') + '</ol><div class="mt-16"><h4 class="mb-8">هر کدام از این دو کشور برای چه کسی؟</h4><p class="small muted">هلند را اولویت اول بگذارید چون کانال ویزا باز است؛ آلمان را اولویت دوم با دو شرط: کارفرمایی که صبر می‌کند، یا شرکت آلمانی‌ای که در هلند هم موجود است (Moss، SoSafe، 1GLOBAL).</p></div></section>';
    html += '<section class="card span-7"><div class="card-h"><h2>' + icon('trending') + 'حقوق</h2></div>' + tableHTML(D.tables.salaries.headers, D.tables.salaries.rows) + '<div class="small muted mt-8">در آلمان کف ۶۵٬۰۰۰ زیر میانهۀ برلین می‌نشیند؛ هدف ۷۵ تا ۸۵ هزار یورو. در هلند آستانهۀ مجوز خودش کف واقعی است.</div></section>';
    html += '<section class="card span-5"><div class="card-h"><h2>' + icon('zap') + 'مقایسهۀ تخصص‌ها</h2></div>' + tableHTML(D.tables.specialties.headers, D.tables.specialties.rows) + '</section>';
    html += '<section class="card span-12"><div class="card-h"><h2>' + icon('book') + 'فهرست منابع</h2><input type="search" placeholder="جست‌وجو در منابع…" value="' + h(VQ) + '" data-q="src" style="max-width:280px"></div><ol class="src">' + src.map(function (s) { return '<li><span class="faint mono">[' + fa(s.n) + ']</span> ' + h(s.about) + ' <span class="tag t-' + h(s.tag) + '">' + h(s.tag) + '</span><br><a class="small ltr" href="' + h(s.url) + '" target="_blank" rel="noopener">' + h(s.url) + '</a></li>'; }).join('') + '</ol></section>';
    return html + '</div>';
  }

  /* ---------- exit ---------- */
  function gateState() {
    var c = IJS.exitCalc(), out = {};
    D.exit.gate.forEach(function (g) { out[g.id] = g.calc ? (c.start ? c.feasible : false) : g.tasks.every(function (t) { return IJS.taskDone(t); }); });
    return out;
  }
  function exitCalcHTML() {
    var s = S().settings, c = IJS.exitCalc(), route = c.route;
    var o = '<div class="form-grid">' +
      '<div class="field"><label>مسیر</label><select data-exit="route"><option value="NL"' + (route === 'NL' ? ' selected' : '') + '>هلند (اسپانسر IND)</option><option value="DE"' + (route === 'DE' ? ' selected' : '') + '>آلمان (کارت آبی)</option></select></div>' +
      '<div class="field"><label>مهلت ترک کار</label><select data-exit="noticeMonths"><option value="2"' + (s.noticeMonths == 2 ? ' selected' : '') + '>۲ ماه</option><option value="2.5"' + (s.noticeMonths == 2.5 ? ' selected' : '') + '>۲٫۵ ماه</option><option value="3"' + (s.noticeMonths == 3 ? ' selected' : '') + '>۳ ماه</option></select></div>' +
      '<div class="field"><label>تاریخ شروع قرارداد (تخمینی)</label><input type="date" value="' + h(s.expectedStart) + '" data-exit="expectedStart"></div>' +
      '<div class="field"><label>تاریخ استعفا (خالی = پیشنهاد خودکار)</label><input type="date" value="' + h(s.resignDate) + '" data-exit="resignDate"></div></div>';
    if (!c.start) return o + '<div class="empty mt-16">تاریخ شروع قرارداد را وارد کنید تا تاریخ استعفا، آخرین روز کاری و بازهۀ ویزا حساب شود.</div>';
    var T0 = IJS.addDays(c.recommendedResign, -10), T1 = IJS.addDays(c.start, 10), span = Math.max(1, IJS.diff(T0, T1));
    var pos = function (d) { return Math.max(0, Math.min(100, IJS.diff(T0, d) / span * 100)); };
    var barHTML = function (label, a, b, cls, text) { var l = pos(a), w = Math.max(1.2, pos(b) - pos(a)); return '<div class="g"><span class="muted">' + label + '</span><div class="lane"><div class="b ' + cls + '" style="inset-inline-start:' + l + '%;width:' + w + '%" title="' + IJS.fmtJal(a) + ' تا ' + IJS.fmtJal(b) + '">' + text + '</div></div></div>'; };
    o += '<div class="row wrap gap-16 mt-16">' +
      '<div class="stat"><span class="v">' + IJS.fmtJal(c.resign) + '</span><span class="l">استعفا</span></div>' +
      '<div class="stat"><span class="v">' + IJS.fmtJal(c.lastDay) + '</span><span class="l">آخرین روز کاری</span></div>' +
      '<div class="stat"><span class="v">' + IJS.fmtJal(c.start) + '</span><span class="l">شروع قرارداد</span></div>' +
      '<div class="stat"><span class="v" style="color:var(--' + (c.feasible ? 'teal' : 'rose') + ')">' + fa(c.gapDays) + ' روز</span><span class="l">فاصلهۀ آخرین روز تا شروع</span></div></div>';
    o += '<div class="gantt mt-16">' + barHTML('استعفا', c.resign, IJS.addDays(c.resign, 1), 'rose', '') + barHTML('مهلت ترک کار', c.resign, c.lastDay, 'amber', fa(c.gapDays >= 0 ? IJS.diff(c.resign, c.lastDay) : 0) + ' روز') +
      barHTML(route === 'NL' ? 'IND + MVV (هلند)' : 'ویزای آلمانی (نامشخص)', c.visaStart, c.visaEnd, 'blue', IJS.fmtJal(c.visaEnd)) + barHTML('شروع کار', c.start, IJS.addDays(c.start, 1), 'teal', '') + '</div>';
    o += '<div class="row between small muted mt-8"><span>' + IJS.fmtJal(T0) + '</span><span>' + IJS.fmtJal(T1) + '</span></div>';
    o += '<div class="notice ' + (c.feasible ? 'info' : 'danger') + ' mt-16">' + icon(c.feasible ? 'info' : 'alert', 's') + '<span>' + (c.feasible ? 'دیرترین تاریخ استعفا: ' + IJS.fmtJal(c.latestResign) + '. اگر ' + fa(c.bufferWeeks) + ' هفته برای ویزا حاشیه بگذارید' + (route === 'NL' ? ': ' : ' (صف تهران زمان‌بندی ندارد): ') + IJS.fmtJal(c.recommendedResign) + '.' : 'با این تاریخ شروع، مهلت ترک کار به‌موقع تمام نمی‌شود. تاریخ شروع را جابه‌جا کنید یا با کارفرما توافق کنید.') + '</span></div>';
    if (route === 'DE') o += '<div class="notice danger mt-8">' + icon('alert', 's') + '<span>در مسیر آلمانی، تا وقتی مسیر ویزا (پیش‌تایید بند 81a یا قرارداد از طریق شرکت هلندی) روشن نشده استعفا ندهید.</span></div>';
    return o;
  }
    function gateHTML() {
    var gs = gateState(), okCount = Object.keys(gs).filter(function (k) { return gs[k]; }).length;
    return '<div class="card-h"><h2>' + icon('lock') + 'دروازهۀ استعفا</h2><span class="sub">' + fa(okCount) + ' از ' + fa(D.exit.gate.length) + ' برقرار است. تا هر پنج شرط «بله» نشود، قدمی برداشته نمی‌شود</span></div><div class="stack gap-6">' + D.exit.gate.map(function (g) {
      var ok = gs[g.id];
      return '<div class="gate' + (ok ? ' ok' : '') + '" ' + (g.tasks && g.tasks.length ? 'data-act="task-open" data-code="' + g.tasks[0] + '"' : '') + '><span class="tick">' + icon('check', 's') + '</span><div class="grow"><b>' + h(g.label) + '</b><div class="small muted">' + h(g.text) + '</div></div><span class="bdg ' + (ok ? 'yes' : 'na') + '">' + (ok ? 'برقرار' : g.calc ? 'به ماشین‌حساب بستگی دارد' : 'کار باز: ' + g.tasks.filter(function (t) { return !IJS.taskDone(t); }).map(function (t) { return h(t.title); }).join('، ')) + '</span></div>';
    }).join('') + '</div>';
  }
  function onExitInput(el) {
    S().settings[el.dataset.exit] = el.value; IJS.commit();
    var x = document.getElementById('exit-calc'); if (x) x.innerHTML = exitCalcHTML();
    var g = document.getElementById('exit-gate'); if (g) g.innerHTML = gateHTML();
  }
  function viewExit() {
    var letter = reg(D.exit.letter), gs = gateState(), okCount = Object.keys(gs).filter(function (k) { return gs[k]; }).length;
    var rts = D.allTasks.filter(function (t) { return t.ws === 'R'; });
    var html = pageH('ترک کار', 'مسیر از پیشنهاد کاری تا آخرین روز کاری و پرواز · ' + fa(okCount) + ' از ' + fa(D.exit.gate.length) + ' شرط دروازه برقرار است', '<a class="btn" href="#/backlog/5">' + icon('list', 's') + 'کارهای این فازها</a>');
    html += '<div class="grid">';
    html += '<section class="card span-7" id="exit-gate">' + gateHTML() + '</section>';
    html += '<section class="card span-5"><div class="card-h"><h2>' + icon('calendar') + 'ماشین‌حساب تاریخ استعفا</h2></div><div id="exit-calc">' + exitCalcHTML() + '</div></section>';
    html += '<section class="card span-12"><div class="card-h"><h2>' + icon('list') + 'چک‌لیست ترک کار</h2><span class="sub">از بک‌لاگ، محور «ترک کار»</span></div>' + rts.map(function (t) { return taskRowHTML(t, false); }).join('') + '</section>';
    html += '<section class="card span-7"><div class="card-h"><h2>' + icon('file') + 'نامهۀ استعفا (قالب انگلیسی)</h2>' + copyBtn(letter, 'کپی') + '</div><pre class="letter" dir="ltr">' + h(D.exit.letter) + '</pre><div class="small muted mt-8">جاهای خالی را با واقعیت خودتان پر کنید. در جملهۀ تشکر یک چیز مشخص بنویسید. تاریخ آخرین روز کاری باید با ماشین‌حساب یکی باشد.</div></section>';
    html += '<section class="card span-5"><div class="card-h"><h2>' + icon('save') + 'چه چیزی نگه دارید</h2></div><ul class="src">' + D.exit.keep.map(function (x) { return '<li>' + h(x) + '</li>'; }).join('') + '</ul><div class="mt-16"><h4 class="mb-8">هشدارها</h4>' + D.exit.warnings.map(function (x) { return '<div class="notice warn mt-8">' + icon('alert', 's') + '<span class="small">' + h(x) + '</span></div>'; }).join('') + '</div></section>';
    return html + '</div>';
  }

  /* ---------- kit, docs, data ---------- */
  function viewKit() {
    var html = pageH('کیت', 'هر چیزی که بیرون می‌رود انگلیسی است؛ هر بولت رزومه باید در واقعیت‌های تاییدشده پشتوانه داشته باشد', '');
    html += '<div class="grid">';
    KIT.forEach(function (k) {
      var doc = D.docs.filter(function (d) { return d.id === k.id; })[0]; if (!doc) return;
      html += '<section class="card span-6"><div class="card-h"><div><h3>' + h(k.title) + '</h3><div class="small muted">' + h(k.sub) + '</div></div><div class="row gap-6"><button class="btn btn-s" data-act="kit-open" data-id="' + h(k.id) + '">' + icon('book', 's') + 'نمایش</button>' + copyBtn(reg(doc.md), 'کپی متن') + '</div></div></section>';
    });
    html += '<section class="card span-6"><div class="card-h"><h3>جریان درخواست (۶۰ تا ۷۵ دقیقه)</h3></div>' + tableHTML(D.tables.applicationFlow.headers, D.tables.applicationFlow.rows) + '</section>';
    html += '<section class="card span-6"><div class="card-h"><h3>پشتهۀ ابزار با صفر دلار در ماه</h3></div>' + tableHTML(D.tables.toolStack.headers, D.tables.toolStack.rows) + '</section>';
    html += '<section class="card span-6"><div class="card-h"><h3>چرا ربات درخواست خودکار نه</h3></div><ol class="src">' + D.noBots.map(function (x) { return '<li>' + h(x) + '</li>'; }).join('') + '</ol></section>';
    html += '<section class="card span-6"><div class="card-h"><h3>چک‌لیست آگهی تازه</h3></div><ol class="src">' + D.checklistNewAd.map(function (x) { return '<li>' + h(x) + '</li>'; }).join('') + '</ol></section>';
    return html + '</div>';
  }
  var DOC = '04-backlog.fa.md';
  function viewDocs() {
    var doc = D.docs.filter(function (d) { return d.id === DOC; })[0] || D.docs[0];
    return pageH('اسناد', 'همهۀ اسناد پروژه، همان‌طور که در پوشه هستند (' + fa(D.docs.length) + ' فایل) · بازسازی داده: tools/build_data.py', '') +
      '<div class="doc-pick mb-16">' + D.docs.map(function (d) { return '<button class="chip' + (d.id === doc.id ? ' on' : '') + '" data-act="doc-open" data-id="' + h(d.id) + '">' + h(d.title) + '</button>'; }).join('') + '</div>' +
      '<div class="card">' + md(doc.md, !!EN_DOCS[doc.id]) + '</div>';
  }
  function viewData() {
    var s = S(), used = (function () { try { var u = 0; for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (k.indexOf('ijs.') === 0) u += (localStorage.getItem(k) || '').length; } return Math.round(u / 1024); } catch (e) { return 0; } })();
    var html = pageH('داده‌ها', 'وضعیت فقط در مرورگر همین دستگاه ذخیره می‌شود؛ برای انتقال به دستگاه دیگر فایل پشتیبان بگیرید', '');
    html += '<div class="grid">';
    html += '<section class="card span-5"><div class="card-h"><h2>' + icon('save') + 'پشتیبان‌گیری</h2><span class="bdg ' + (IJS.storageOk() ? 'yes' : 'no') + '">' + (IJS.storageOk() ? 'ذخیره‌سازی فعال' : 'ذخیره‌سازی غیرفعال') + '</span></div>' +
      '<dl class="kv mb-16"><dt>آخرین تغییر</dt><dd>' + (s.updatedAt ? IJS.fmtJal(s.updatedAt.slice(0, 10)) + ' ' + s.updatedAt.slice(11, 16) : 'نامشخص') + '</dd><dt>آخرین خروجی JSON</dt><dd>' + (s.settings.lastExportAt ? IJS.fmtJal(s.settings.lastExportAt) : 'هنوز نگرفته‌اید') + '</dd><dt>حجم داده</dt><dd>حدود ' + fa(used) + ' کیلوبایت</dd><dt>درخواست‌ها</dt><dd>' + fa(s.apps.length) + '</dd><dt>یادداشت‌های هفتگی</dt><dd>' + fa(IJS.logWeeks().length) + '</dd></dl>' +
      '<div class="stack gap-6"><button class="btn btn-p" data-act="export">' + icon('download') + 'خروجی JSON (پشتیبان کامل)</button><button class="btn" data-act="import">' + icon('upload') + 'ورود از فایل (JSON یا CSV)</button><button class="btn" data-act="restore-prev">' + icon('refresh') + 'بازگشت به وضعیت قبل از آخرین ورود یا بازنشانی</button>' +
      '<button class="btn btn-danger" data-act="reset">' + icon('trash') + 'بازنشانی کامل سایت</button></div>' +
      '<div class="notice info mt-16">' + icon('info', 's') + '<span>هر دو هفته یک بار خروجی بگیرید و فایل را جایی امن نگه دارید. مرورگر در حالت خصوصی یا بعد از «پاک‌کردن دادهۀ سایت» حافظه را پاک می‌کند.</span></div></section>';
    html += '<section class="card span-7"><div class="card-h"><h2>' + icon('file') + 'همگام با فایل‌های پروژه</h2></div><p class="small muted">فایل‌های CSV و Markdown در پوشهۀ پروژه منبع حقیقت‌اند. این‌ها پل بین سایت و آن فایل‌ها هستند:</p>' +
      '<div class="stack gap-6 mt-8"><div class="row between wrap gap-8"><div><b>درخواست‌ها</b><div class="xs muted ltr">data/applications.csv</div><div class="xs muted">همان ستون‌ها، به‌اضافهۀ دو ستون پیام مستقیم</div></div><div class="row gap-6"><button class="btn btn-s" data-act="export-csv">' + icon('download', 's') + 'خروجی CSV</button><button class="btn btn-s" data-act="import-csv">' + icon('upload', 's') + 'ورود CSV</button></div></div>' +
      '<div class="row between wrap gap-8"><div><b>یادداشت هفتگی</b><div class="xs muted ltr">weekly/log.md</div><div class="xs muted">جدول شاخص‌ها و بلوک پنج‌خطی هر هفته</div></div><button class="btn btn-s" data-act="export-log">' + icon('download', 's') + 'خروجی Markdown</button></div>' +
      '<div class="row between wrap gap-8"><div><b>بک‌لاگ، فرصت‌ها، شرکت‌ها، اسناد</b><div class="xs muted">از فایل‌های منبع ساخته می‌شوند</div></div><code>python3 site/tools/build_data.py</code></div></div></section>';
    html += '<section class="card span-12"><div class="card-h"><h2>' + icon('settings') + 'تنظیمات</h2></div><div class="form-grid">' +
      '<div class="field"><label>تاریخ شروع مسیر (هفته‌ها از اینجا شمرده می‌شوند)</label><input type="date" value="' + h(s.startDate) + '" data-setting="startDate"></div>' +
      '<div class="field"><label>پوسته</label><select data-setting="theme"><option value="dark"' + (s.settings.theme === 'dark' ? ' selected' : '') + '>تیره</option><option value="light"' + (s.settings.theme === 'light' ? ' selected' : '') + '>روشن</option></select></div>' +
      '<div class="field"><label>کف حقوق ناخالص سالانه (یورو)</label><input type="number" min="0" step="500" value="' + h(s.settings.salaryFloor) + '" data-setting="salaryFloor"></div>' +
      '<div class="field"><label>هدف حقوق در آلمان (یورو)</label><input type="number" min="0" step="500" value="' + h(s.settings.salaryTargetDe) + '" data-setting="salaryTargetDe"></div></div>' +
      '<div class="small muted mt-8">تغییرات همان‌جا ذخیره می‌شوند.</div></section>';
    html += '<section class="card span-12"><details><summary>یادداشت‌ها و تصمیم‌های آزاد (دفترچه)</summary><form data-form="journal" class="row gap-8"><input name="text" placeholder="تصمیم، عدد، لینک…" required><button class="btn btn-p" type="submit">' + icon('plus', 's') + 'افزودن</button></form>' +
      (s.journal.length ? '<div class="table-wrap mt-16"><table><tbody>' + s.journal.slice().reverse().map(function (j, i) { return '<tr><td class="nowrap small muted" style="width:130px">' + IJS.fmtJal(j.date) + '</td><td>' + h(j.text) + '</td><td style="width:40px"><button class="btn btn-s" data-act="journal-del" data-i="' + (s.journal.length - 1 - i) + '" aria-label="حذف">' + icon('trash', 's') + '</button></td></tr>'; }).join('') + '</tbody></table></div>' : '<div class="small muted mt-8">خالی.</div>') + '</details></section>';
    return html + '</div>';
  }

  /* ---------- topbar & nav ---------- */
  function renderTopbar() {
    var dark = IJS.theme() === 'dark';
    topbar.innerHTML = '<div class="brand"><span class="mark">' + icon('plane') + '</span><div>' + h(D.meta.title) + '<small>' + h(D.meta.tagline) + '</small></div></div><div class="grow"></div>' +
      '<span class="small muted">' + IJS.fmtJal(IJS.today(), { weekday: true }) + '</span>' +
      '<button class="btn icon-btn" data-act="theme" title="تغییر پوسته" aria-label="تغییر پوسته">' + icon(dark ? 'sun' : 'moon') + '</button>' +
      '<button class="btn icon-btn" data-act="export" title="خروجی پشتیبان" aria-label="خروجی پشتیبان">' + icon('download') + '</button>';
  }
  function renderNav() {
    var name = route().name, groups = {};
    NAV.forEach(function (n) { (groups[n.group] = groups[n.group] || []).push(n); });
    nav.innerHTML = Object.keys(groups).map(function (g) { return '<div class="grp">' + g + '</div>' + groups[g].map(function (n) {
      var c = n.count ? n.count() : 0;
      return '<a href="#/' + n.id + '" class="' + (n.id === name ? 'on' : '') + '">' + icon(n.icon, 's') + n.label + (n.count ? '<span class="cnt">' + fa(c) + '</span>' : '') + '</a>';
    }).join(''); }).join('');
    var on = nav.querySelector('a.on');
    if (on && on.scrollIntoView) { try { on.scrollIntoView({ block: 'nearest', inline: 'center' }); } catch (e) { nav.scrollLeft = sl; } }
  }

  /* ---------- routing ---------- */
  var ROUTES = { dashboard: viewDashboard, roadmap: viewRoadmap, backlog: viewBacklog, pipeline: viewPipeline, weekly: viewWeekly, opportunities: viewOpportunities, targets: viewTargets, skills: viewSkills, visa: viewVisa, exit: viewExit, kit: viewKit, docs: viewDocs, data: function () { return viewData(); } };
  function route() {
    var parts = (location.hash.replace(/^#\/?/, '') || 'dashboard').split('/');
    return { name: ROUTES[parts[0]] ? parts[0] : 'dashboard', param: parts[1] || '' };
  }
  function rerender() {
    var y = window.scrollY, r = route();
    renderNav();
    main.innerHTML = ROUTES[r.name](r.param);
    window.scrollTo(0, y);
    mountRoute(IJS.overall().pct);
  }
  window.addEventListener('hashchange', function () { closeDrawer(); rerender(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { closeModal(); closeDrawer(); } });

  /* ---------- actions ---------- */
  function doExport() {
    var t = IJS.today();
    download('masir-backup-' + t + '.json', IJS.exportText(), 'application/json');
    S().settings.lastExportAt = t; IJS.commit(); renderTopbar(); rerender(); toast('پشتیبان ذخیره شد');
  }
  function previewImport(text, name) {
    var summary;
    if (/\.csv$/i.test(name) || /^\s*application_id,/i.test(text)) { var rows = IJS.parseCsv(text); summary = rows.length + ' درخواست (CSV)'; }
    else { try { var o = JSON.parse(text); var st = o && o.app === 'ijs' ? o.state : o; if (!st || !st.tasks) throw 0; summary = Object.keys(st.tasks).length + ' وضعیت کار، ' + (st.apps || []).length + ' درخواست، ' + Object.keys(st.weeks || {}).length + ' هفته'; } catch (e) { toast('فایل قابل خواندن نیست', true); return; } }
    confirmBox('فایل «' + h(name) + '» شامل ' + h(summary) + ' است. وضعیت فعلی سایت با این فایل جایگزین شود؟ وضعیت فعلی را نگه می‌داریم تا بتوانید به آن برگردید.', function () {
      var res = /\.csv$/i.test(name) || /^\s*application_id,/i.test(text) ? (function () { var r = IJS.importCsv(text); return { ok: true, summary: r.added + ' درخواست افزوده شد' + (r.skipped ? '، ' + r.skipped + ' تکراری رد شد' : '') }; })() : IJS.importText(text);
      if (res.ok) { toast('ورود انجام شد: ' + res.summary); rerender(); } else toast(res.error, true);
    });
  }
  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-act]'); if (!el) return;
    var d = el.dataset, act = d.act;
    switch (act) {
      case 'theme': IJS.setTheme(IJS.theme() === 'dark' ? 'light' : 'dark'); renderTopbar(); toast(IJS.theme() === 'dark' ? 'پوستهۀ تیره' : 'پوستهۀ روشن'); break;
      case 'export': doExport(); break;
      case 'import': case 'import-csv': fileInput.dataset.kind = act; fileInput.click(); break;
      case 'export-csv': download('applications.csv', IJS.toCsv(), 'text/csv'); toast('CSV ذخیره شد'); break;
      case 'export-log': download('weekly-log.md', '# یادداشت هفتگی و شاخص‌ها\n\n' + IJS.logMarkdown(), 'text/markdown'); toast('Markdown ذخیره شد'); break;
      case 'reset': confirmBox('همهۀ وضعیت، درخواست‌ها و یادداشت‌ها پاک می‌شوند و سایت به وضعیت اول (۲۳ دسامبر ۲۰۲۶) برمی‌گردد. اول یک خروجی JSON بگیرید. ادامه؟', function () { IJS.reset(); rerender(); toast('بازنشانی شد'); }, 'بازنشانی'); break;
      case 'restore-prev': if (IJS.restorePrevious()) { rerender(); toast('وضعیت قبلی برگردانده شد'); } else toast('وضعیت قبلی‌ای برای بازگشت نیست', true); break;
      case 'confirm-yes': var f = pendingConfirm; pendingConfirm = null; closeModal(); if (f) f(); break;
      case 'modal-close': closeModal(); break;
      case 'drawer-close': closeDrawer(); break;
      case 'task-cycle': e.stopPropagation(); var ns = IJS.setTask(d.code, 'cycle'); toast('«' + D.taskByCode[d.code].name + '»: ' + (ns === 'done' ? 'انجام‌شده' : ST_FA[ns])); rerender(); break;
      case 'task-open': e.preventDefault(); openTask(d.code); break;
      case 'task-set': IJS.setTask(d.code, d.s); rerender(); openTask(d.code); break;
      case 'block': IJS.toggleBlock(+d.w, d.k); rerender(); break;
      case 'go': closeDrawer(); location.hash = '#/' + d.to; break;
      case 'app-new': openAppModal(null, d.opp || ''); break;
      case 'app-open': e.preventDefault(); openAppModal(d.id); break;
      case 'app-giveup': IJS.updateApp(d.id, { status: 'nores' }); toast('وضعیت: بدون پاسخ'); rerender(); break;
      case 'app-followup': var a = IJS.appById(d.id); if (a) { a.followUps = (a.followUps || []).concat([IJS.today()]); IJS.updateApp(d.id, {}); toast('پیگیری امروز ثبت شد'); } rerender(); break;
      case 'app-del': confirmBox('درخواست «' + h(IJS.appById(d.id).company) + '» حذف شود؟', function () { IJS.removeApp(d.id); rerender(); toast('حذف شد'); }, 'حذف'); break;
      case 'app-status-set': IJS.updateApp(d.id, { status: d.s }); closeModal(); rerender(); break;
      case 'bl-filter': BL[d.f] = d.v; blRefresh(); break;
      case 'opp-layer': OP.layer = d.v; rerender(); break;
      case 'opp-new': openModal(oppFormHTML()); break;
      case 'opp-edit': openModal(oppFormHTML(IJS.oppById(d.id))); break;
      case 'opp-del': confirmBox('این آگهی از فهرست فرصت‌ها پاک شود؟', function () { IJS.removeCustomOpp(d.id); rerender(); toast('حذف شد'); }, 'حذف'); break;
      case 'tri': IJS.setTriage(d.url, d.v); rerender(); break;
      case 'tri-add': var j = D.discovered.filter(function (x) { return x.url === d.url; })[0]; if (j) { var o = IJS.addCustomOpp({ title: j.title, company: j.company, country: j.country, city: j.location || '', source_url: j.url, posted: j.seen, layer: 2 }); toast('به فرصت‌ها اضافه شد (لایهۀ «افزوده‌شده توسط شما»)'); rerender(); } break;
      case 'tri-filter': OP[d.f] = d.v; rerender(); break;
      case 'sponsor-load': sponsorSearch(); break;
      case 'copy': copyText(COPY[d.key] || ''); break;
      case 'kit-open': var doc = D.docs.filter(function (x) { return x.id === d.id; })[0]; if (doc) openModal('<div class="row between mb-16"><h2>' + h(doc.title) + '</h2><div class="row gap-6">' + copyBtn(reg(doc.md), 'کپی متن') + '<button class="btn icon-btn" data-act="modal-close">' + icon('x') + '</button></div></div>' + md(doc.md, !!EN_DOCS[doc.id])); break;
      case 'doc-open': DOC = d.id; rerender(); break;
      case 'log-del': confirmBox('یادداشت این هفته پاک شود؟', function () { IJS.week(+d.w).log = null; IJS.commit(); rerender(); }, 'پاک‌کردن'); break;
      case 'journal-del': S().journal.splice(+d.i, 1); IJS.commit(); rerender(); break;
    }
  });

  var dragId = null;

  var noteTimer = null;
  document.addEventListener('input', function (e) {
    var el = e.target;
    if (el.dataset.note) { var code = el.dataset.note, v = el.value; clearTimeout(noteTimer); noteTimer = setTimeout(function () { IJS.setTaskNote(code, v); }, 400); return; }
    if (el.dataset.q === 'bl') { BL.q = el.value.trim(); blRefresh(); return; }
    if (el.dataset.q === 'tri') { OP.tq = el.value.trim(); refreshTriage(); return; }
    if (el.dataset.q === 'opp') { OP.q = el.value.trim(); var keep = el.selectionStart; rerender(); var n2 = main.querySelector('[data-q="opp"]'); if (n2) { n2.focus(); n2.setSelectionRange(keep, keep); } return; }
    if (el.dataset.q === 'src') { VQ = el.value.trim(); var k2 = el.selectionStart; rerender(); var n3 = main.querySelector('[data-q="src"]'); if (n3) { n3.focus(); n3.setSelectionRange(k2, k2); } return; }
    if (el.hasAttribute('data-sq')) { sponsorSearch(); return; }
    if (el.dataset.visa !== undefined) { D.visa.gross = +el.value || 0; var c = document.getElementById('visa-calc'); if (c) { c.innerHTML = visaCalcHTML(); var inp = c.querySelector('[data-visa]'); if (inp) inp.focus(); } return; }
    if (el.dataset.exit !== undefined) { onExitInput(el); return; }
  });
  function refreshTriage() { var el = document.getElementById('triage'); if (el) el.innerHTML = triageHTML(); }
  document.addEventListener('change', function (e) {
    var el = e.target;
    if (el.dataset.model === 'app-status') { var a = IJS.appById(el.dataset.id); if (a) { var patch = { status: el.value }; if (IJS.stageOf(a) < 1 && IJS.stageOf({ status: el.value }) >= 1) patch.responseDate = a.responseDate || IJS.today(); IJS.updateApp(a.id, patch); toast('وضعیت «' + a.company + '»: ' + IJS.STATUS_FA[el.value]); rerender(); } return; }
    if (el.dataset.exit !== undefined) { onExitInput(el); return; }
    if (el.dataset.model === 'opp-pick') { var o = IJS.oppById(el.value), f = el.closest('form'); fillFromOpp(f, o); return; }
    if (el.dataset.model === 'tri-country') { OP.tc = el.value; rerender(); return; }
    if (el.dataset.model === 'tg-country') { TG.country = el.value; rerender(); return; }
    if (el.dataset.model === 'tg-prio') { TG.prio = el.value; rerender(); return; }
    if (el.dataset.model === 'tg-sponsor') { TG.sponsor = el.value; rerender(); return; }
    if (el.dataset.setting) { var st = S(); if (el.dataset.setting === 'theme') { IJS.setTheme(el.value); renderTopbar(); return; } if (el.dataset.setting === 'startDate') { if (!IJS.valid(el.value)) { toast('تاریخ معتبر نیست', true); return; } st.startDate = el.value; } else st.settings[el.dataset.setting] = el.dataset.setting === 'salaryFloor' || el.dataset.setting === 'salaryTargetDe' ? (+el.value || 0) : el.value; IJS.commit(); toast('ذخیره شد'); rerender(); return; }
  });
  document.addEventListener('submit', function (e) {
    var f = e.target.closest('[data-form]'); if (!f) return; e.preventDefault();
    var kind = f.dataset.form, v = {};
    [].forEach.call(f.elements, function (x) { if (x.name) v[x.name] = x.type === 'checkbox' ? x.checked : x.value.trim(); });
    if (kind === 'app') {
      var patch = { oppId: v.oppId, company: v.company, title: v.title, country: v.country, track: v.track, date: v.date, status: v.status, responseDate: v.responseDate, resume: v.resume, how: v.how, contact: v.contact, nextAction: v.nextAction, nextActionDate: v.nextActionDate, notes: v.notes, dmSent: v.dmSent, dmReplied: v.dmReplied, humanReply: v.humanReply };
      if (!patch.company) { toast('نام شرکت لازم است', true); return; }
      if (!IJS.valid(patch.date)) { toast('تاریخ ارسال معتبر نیست', true); return; }
      if (f.dataset.id) IJS.updateApp(f.dataset.id, patch); else IJS.addApp(patch);
      closeModal(); rerender(); toast(f.dataset.id ? 'درخواست به‌روزرسانی شد' : 'درخواست ثبت شد');
    } else if (kind === 'opp') {
      var o = { company: v.company, title: v.title, country: v.country, city: v.city, layer: +v.layer, score: +v.score || null, salary_info: v.salary_info, sponsorship_evidence: v.sponsorship_evidence, ind_sponsor: v.ind_sponsor === 'Y' ? 'Y' : v.ind_sponsor === 'N' ? 'N' : '', source_url: v.source_url, track: v.track, you_match: v.you_match, you_miss: v.you_miss, d: { angle: v.angle } };
      if (!o.company || !o.title) { toast('شرکت و عنوان لازم است', true); return; }
      if (f.dataset.id) { var ex = IJS.oppById(f.dataset.id); Object.assign(ex, o); IJS.commit(); } else IJS.addCustomOpp(o);
      OP.layer = 'c'; closeModal(); rerender(); toast('فرصت ذخیره شد');
    } else if (kind === 'log') {
      IJS.saveLog(+f.dataset.w, v); rerender(); toast('یادداشت هفته ذخیره شد');
    } else if (kind === 'journal') {
      S().journal.push({ date: IJS.today(), text: v.text }); IJS.commit(); rerender(); toast('ثبت شد');
    }
  });

  var fileInput;
  function wireDom() {
    modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });
    scrim.addEventListener('click', closeDrawer);
    main.addEventListener('dragstart', function (e) { var c = e.target.closest('.kcard'); if (!c) return; dragId = c.dataset.id; c.classList.add('dragging'); e.dataTransfer.effectAllowed = 'move'; try { e.dataTransfer.setData('text/plain', dragId); } catch (err) { /* ignore */ } });
    main.addEventListener('dragend', function () { dragId = null; document.querySelectorAll('.kcard.dragging').forEach(function (c) { c.classList.remove('dragging'); }); document.querySelectorAll('.kcol.over').forEach(function (c) { c.classList.remove('over'); }); });
    main.addEventListener('dragover', function (e) { var col = e.target.closest('.kcol'); if (!col) return; e.preventDefault(); if (!col.classList.contains('over')) { document.querySelectorAll('.kcol.over').forEach(function (c) { c.classList.remove('over'); }); col.classList.add('over'); } });
    main.addEventListener('dragleave', function (e) { var col = e.target.closest('.kcol'); if (col && !col.contains(e.relatedTarget)) col.classList.remove('over'); });
    main.addEventListener('drop', function (e) {
    var col = e.target.closest('.kcol'); if (!col) return; e.preventDefault(); col.classList.remove('over');
    var id = dragId || e.dataTransfer.getData('text/plain'); if (!id) return;
    var a = IJS.appById(id); if (!a) return;
    var st = col.dataset.status;
    if (st === 'closed') { openClosedChooser(id); return; }
    var patch = { status: st }; if (IJS.stageOf(a) < 1 && ['screening', 'interview', 'offer'].indexOf(st) >= 0) patch.responseDate = a.responseDate || IJS.today();
    IJS.updateApp(id, patch); toast('وضعیت «' + a.company + '»: ' + IJS.STATUS_FA[st]); rerender();
    });
  }

  function boot() {
    main = document.getElementById('main'); nav = document.getElementById('nav'); topbar = document.getElementById('topbar');
    drawer = document.getElementById('drawer'); scrim = document.getElementById('scrim'); modal = document.getElementById('modal'); fileInput = document.getElementById('file');
    wireDom();
    IJS.load();
    document.documentElement.dataset.theme = IJS.theme();
    IJS.onThemeChange = function (t) { document.documentElement.dataset.theme = t; };
    fileInput.addEventListener('change', function () {
      var f = fileInput.files[0]; if (!f) return;
      var rd = new FileReader();
      rd.onload = function () { previewImport(String(rd.result), f.name); };
      rd.readAsText(f); fileInput.value = '';
    });
    if (!location.hash) location.hash = '#/dashboard';
    renderTopbar(); rerender();
  }
  boot();
})();
