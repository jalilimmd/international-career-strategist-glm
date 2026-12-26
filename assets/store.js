/* store.js — state, persistence and every derived number. No DOM access here. */
(function () {
  'use strict';
  var G = window.IJS_GENERATED, C = window.IJS_CONTENT;
  var IJS = window.IJS = {};
  var DATA = IJS.data = {};
  Object.keys(G).forEach(function (k) { DATA[k] = G[k]; });
  Object.keys(C).forEach(function (k) { DATA[k] = C[k]; });
  DATA.allTasks = G.tasks.concat(C.extraTasks);
  DATA.taskByCode = {};
  DATA.allTasks.forEach(function (t) { DATA.taskByCode[t.code] = t; });
  DATA.oppById = {};
  DATA.opportunities.forEach(function (o) { DATA.oppById[o.id] = o; });
  DATA.milestoneById = {};
  C.milestones.forEach(function (m) { DATA.milestoneById[m.id] = m; });

  var KEY = 'ijs.state.v1', BAK = 'ijs.state.v1.bak', PREV = 'ijs.state.v1.prev', THEME = 'ijs.theme';
  var VERSION = 1;
  var DAY = 864e5;
  var listeners = [];
  var storageOk = true;

  /* ---------- numbers and dates ---------- */
  var FA = '۰۱۲۳۴۵۶۷۸۹';
  function fa(n) { return String(n).replace(/\d/g, function (d) { return FA[+d]; }); }
  function en(s) {
    return String(s).replace(/[۰-۹]/g, function (d) { return FA.indexOf(d); })
      .replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); });
  }
  var GMON = ['ژانویه', 'فوریه', 'مارس', 'آوریل', 'مه', 'ژوئن', 'ژوئیه', 'اوت', 'سپتامبر', 'اکتوبر', 'نوامبر', 'دسامبر'];
  var JMON = ['فروردین', 'اردیبهشت', 'خرداد', 'تیر', 'مرداد', 'شهریور', 'مهر', 'آبان', 'آذر', 'دی', 'بهمن', 'اسفند'];
  var WD = ['یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنجشنبه', 'جمعه', 'شنبه'];
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function iso(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function now8601() { return new Date().toISOString(); }
  function parse(s) {
    var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(s || ''));
    return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null;
  }
  function valid(s) { return /^\d{4}-\d{2}-\d{2}$/.test(String(s || '')) && !isNaN(parse(s)); }
  function addDays(s, n) { var d = parse(s); d.setDate(d.getDate() + n); return iso(d); }
  /* Whole months plus, for a fractional part such as 2.5, that share of a 30-day month. */
  function addMonths(s, n) {
    var whole = Math.floor(n), frac = n - whole, d = parse(s), day = d.getDate();
    d.setDate(1); d.setMonth(d.getMonth() + whole);
    var last = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
    d.setDate(Math.min(day, last));
    if (frac) d.setDate(d.getDate() + Math.round(frac * 30));
    return iso(d);
  }
  function diff(a, b) { return Math.round((parse(b) - parse(a)) / DAY); }
  function today() { return window.__IJS_NOW || iso(new Date()); }

  /* Jalali calendar (same algorithm as jalaali-js). */
  function div(a, b) { return ~~(a / b); }
  function mod(a, b) { return a - ~~(a / b) * b; }
  function jalCal(jy) {
    var breaks = [-61, 9, 38, 199, 426, 686, 756, 818, 1111, 1181, 1210, 1635, 2060, 2097, 2192, 2262, 2324, 2394, 2456, 3178];
    var gy = jy + 621, leapJ = -14, jp = breaks[0], jm, jump = 0, n, i;
    for (i = 1; i < breaks.length; i++) {
      jm = breaks[i]; jump = jm - jp;
      if (jy < jm) break;
      leapJ = leapJ + div(jump, 33) * 8 + div(mod(jump, 33), 4);
      jp = jm;
    }
    n = jy - jp;
    leapJ = leapJ + div(n, 33) * 8 + div(mod(n, 33) + 3, 4);
    if (mod(jump, 33) === 4 && jump - n === 4) leapJ += 1;
    var leapG = div(gy, 4) - div((div(gy, 100) + 1) * 3, 4) - 150;
    var march = 20 + leapJ - leapG;
    if (jump - n < 6) n = n - jump + div(jump + 4, 33) * 33;
    var leap = mod(mod(n + 1, 33) - 1, 4);
    if (leap === -1) leap = 4;
    return { leap: leap, gy: gy, march: march };
  }
  function g2d(gy, gm, gd) {
    var d = div((gy + div(gm - 8, 6) + 100100) * 1461, 4) + div(153 * mod(gm + 9, 12) + 2, 5) + gd - 34840408;
    return d - div(div(gy + 100100 + div(gm - 8, 6), 100) * 3, 4) + 752;
  }
  function toJal(s) {
    var d = parse(s); if (!d) return null;
    var jdn = g2d(d.getFullYear(), d.getMonth() + 1, d.getDate());
    var gy = d.getFullYear(), jy = gy - 621, r = jalCal(jy), jdn1f = g2d(gy, 3, r.march), k = jdn - jdn1f, jm, jd;
    if (k >= 0) {
      if (k <= 185) { jm = 1 + div(k, 31); jd = mod(k, 31) + 1; return { jy: jy, jm: jm, jd: jd }; }
      k -= 186;
    } else { jy -= 1; k += 179; if (r.leap === 1) k += 1; }
    jm = 7 + div(k, 30); jd = mod(k, 30) + 1;
    return { jy: jy, jm: jm, jd: jd };
  }
  function fmtJal(s, opts) {
    var j = toJal(s); if (!j) return '';
    var wd = parse(s).getDay();
    return (opts && opts.weekday ? WD[wd] + ' ' : '') + fa(j.jd) + ' ' + JMON[j.jm - 1] + ' ' + fa(j.jy);
  }
  function fmtGreg(s) { var d = parse(s); return d ? fa(d.getDate()) + ' ' + GMON[d.getMonth()] + ' ' + fa(d.getFullYear()) : ''; }
  function weekday(s) { var d = parse(s); return d ? WD[d.getDay()] : ''; }
  function faMoney(n) { return fa(Number(n).toLocaleString('en-US')).replace(/,/g, '٬'); }

  /* ---------- weeks: week 1 starts on the start date and ends on the first Friday that is at
     least six days later; every later week runs Saturday to Friday. ---------- */
  function weekRange(n) {
    if (!(n >= 1)) return null;
    var s = state.startDate, e = s;
    while (!(parse(e).getDay() === 5 && diff(s, e) >= 6)) e = addDays(e, 1);
    if (n === 1) return [s, e];
    var s2 = addDays(e, 1 + 7 * (n - 2));
    return [s2, addDays(s2, 6)];
  }
  function weekOf(s) {
    if (!valid(s) || s < state.startDate) return 0;
    var n = 1, r = weekRange(1);
    while (s > r[1] && n < 600) { n++; r = weekRange(n); }
    return n;
  }
  function currentWeek() { return weekOf(today()); }
  function monthKey(s) { return 'm' + String(s).slice(0, 7); }
  function rangeLabel(a, b) {
    var ja = toJal(a), jb = toJal(b);
    if (ja.jm === jb.jm && ja.jy === jb.jy) return fa(ja.jd) + ' تا ' + fa(jb.jd) + ' ' + JMON[ja.jm - 1] + ' ' + fa(ja.jy);
    if (ja.jy === jb.jy) return fa(ja.jd) + ' ' + JMON[ja.jm - 1] + ' تا ' + fa(jb.jd) + ' ' + JMON[jb.jm - 1] + ' ' + fa(ja.jy);
    return fmtJal(a) + ' تا ' + fmtJal(b);
  }

  /* ---------- state ---------- */
  var state;
  function defaultSettings() {
    return { theme: 'dark', route: 'NL', noticeMonths: 2.5, expectedStart: '', resignDate: '', lastExportAt: '',
      salaryFloor: C.visa.salaryFloor, salaryTargetDe: C.visa.salaryTargetDe[0] };
  }
  function defaultState() {
    var tasks = {};
    DATA.allTasks.forEach(function (t) {
      if (!t.recurring && t.initial && t.initial !== 'todo') tasks[t.code] = { s: t.initial, at: t.initial === 'done' ? DATA.startDate : '', n: '' };
    });
    return { v: VERSION, startDate: DATA.startDate, createdAt: now8601(), updatedAt: now8601(), tasks: tasks,
      apps: [], weeks: {}, stamps: {}, triage: {}, customOpps: [], journal: [], settings: defaultSettings() };
  }
  function sanitize(s) {
    var d = defaultState();
    if (!s || typeof s !== 'object') return d;
    d.startDate = valid(s.startDate) ? s.startDate : d.startDate;
    d.tasks = (s.tasks && typeof s.tasks === 'object') ? s.tasks : {};
    d.apps = Array.isArray(s.apps) ? s.apps.filter(function (a) { return a && valid(a.date); }) : [];
    d.weeks = (s.weeks && typeof s.weeks === 'object') ? s.weeks : {};
    d.stamps = (s.stamps && typeof s.stamps === 'object') ? s.stamps : {};
    d.triage = (s.triage && typeof s.triage === 'object') ? s.triage : {};
    d.customOpps = Array.isArray(s.customOpps) ? s.customOpps : [];
    d.journal = Array.isArray(s.journal) ? s.journal : [];
    d.settings = Object.assign(d.settings, s.settings || {});
    d.createdAt = s.createdAt || d.createdAt;
    d.updatedAt = s.updatedAt || d.updatedAt;
    return d;
  }
  function read(key) { try { return localStorage.getItem(key); } catch (e) { storageOk = false; return null; } }
  function write(key, val) { try { localStorage.setItem(key, val); } catch (e) { storageOk = false; } }

  function load() {
    var raw = read(KEY), s = null;
    if (raw) { try { s = JSON.parse(raw); } catch (e) { s = null; } }
    if (!s) { raw = read(BAK); if (raw) { try { s = JSON.parse(raw); } catch (e) { s = null; } } }
    state = sanitize(s);
    checkStamps();
  }
  function serialize() { state.updatedAt = now8601(); return JSON.stringify(state); }
  function commit() {
    checkStamps();
    var prev = read(KEY);
    if (prev) write(BAK, prev);
    var json = serialize();
    write(KEY, json);
    listeners.forEach(function (fn) { fn(state); });
    return state;
  }
  function subscribe(fn) { listeners.push(fn); }
  function reset() { var cur = read(KEY); if (cur) write(PREV, cur); state = defaultState(); commit(); }

  function exportText() {
    return JSON.stringify({ app: 'ijs', v: VERSION, exportedAt: now8601(),
      note: 'پشتیبان سایت «مسیر». از تب «داده‌ها» گزینهۀ «ورود از فایل» آن را بازمی‌گرداند.', state: state }, null, 2);
  }
  function importText(text) {
    var o;
    try { o = JSON.parse(text); } catch (e) { return { ok: false, error: 'فایل JSON نیست.' }; }
    var s = o && o.app === 'ijs' ? o.state : o;
    if (!s || typeof s !== 'object' || !s.tasks || typeof s.tasks !== 'object') return { ok: false, error: 'ساختار فایل با پشتیبان سایت نمی‌خواند.' };
    var cur = read(KEY); if (cur) write(PREV, cur);
    state = sanitize(s);
    commit();
    return { ok: true, summary: { tasks: Object.keys(state.tasks).length, apps: state.apps.length, weeks: Object.keys(state.weeks).length, updatedAt: state.updatedAt } };
  }
  function restorePrevious() {
    var raw = read(PREV); if (!raw) return false;
    try { state = sanitize(JSON.parse(raw)); commit(); return true; } catch (e) { return false; }
  }

  /* ---------- tasks ---------- */
  function taskKey(code) {
    var t = DATA.taskByCode[code]; if (!t) return code;
    if (t.recurring === 'monthly') return code + '@' + monthKey(today());
    if (t.recurring) return code + '@w' + currentWeek();
    return code;
  }
  function taskEntry(code) { return state.tasks[taskKey(code)] || null; }
  function taskStatus(code) { var e = taskEntry(code); return e ? e.s : 'todo'; }
  function setTask(code, s, note) {
    var k = taskKey(code, s), cur = state.tasks[k] || { s: 'todo', at: '', n: '' };
    var order = ['todo', 'doing', 'done'], i = order.indexOf(cur.s);
    if (s === 'cycle') s = order[(i + 1) % 3];
    cur.s = s;
    if (s === 'done') cur.at = cur.at || today(); else cur.at = '';
    if (note !== undefined) cur.n = note;
    state.tasks[k] = cur;
    commit();
    return s;
  }
  function setTaskNote(code, note) { var k = taskKey(code); var cur = state.tasks[k] || { s: 'todo', at: '', n: '' }; cur.n = note; state.tasks[k] = cur; commit(); }
  function isDone(code) { return taskStatus(code) === 'done'; }
  function depsMet(code) {
    var t = DATA.taskByCode[code]; if (!t) return true;
    return t.deps.every(function (d) { return isDone(d); });
  }
  function tasksInPhase(p) { return DATA.allTasks.filter(function (t) { return t.phase === p; }); }
  function phaseProgress(p) {
    var ts = tasksInPhase(p);
    if (p === 0) return { done: 1, total: 1, pct: 1 };
    if (!ts.length) return { done: 0, total: 0, pct: 0 };
    var done = ts.filter(function (t) { return isDone(t.code); }).length;
    return { done: done, total: ts.length, pct: done / ts.length };
  }
  function overall() {
    var done = 0, total = 0;
    for (var p = 0; p < DATA.phases.length; p++) { var x = phaseProgress(p); done += x.done; total += x.total; }
    return { done: done, total: total, pct: total ? done / total : 0 };
  }
  function currentPhase() { for (var i = 0; i < DATA.phases.length; i++) { if (phaseProgress(DATA.phases[i].id).pct < 1) return DATA.phases[i].id; } return DATA.phases[DATA.phases.length - 1].id; }
  /* Recurring tasks whose "done" for this week can be read from the data. */
  function recurringAuto(code) {
    var w = currentWeek(), wk = state.weeks['w' + w] || {};
    var apps = appsInWeek(w);
    if (code === 'F14') return apps.length >= 2;
    if (code === 'F12') return false;
    if (code === 'B02') return triageInWeek(w).length >= 15;
    if (code === 'P01') return !!wk.log;
    return null;
  }
  function taskDone(code) { var a = recurringAuto(code); return a === true || isDone(code); }

  /* ---------- applications ---------- */
  var STAGES = ['applied', 'screening', 'interview', 'offer'];
  var STATUS_FA = { applied: 'ارسال‌شده', nores: 'بدون پاسخ', rejected: 'رد', screening: 'تماس اول', interview: 'مصاحبه', offer: 'پیشنهاد', withdrawn: 'کنار گذاشته' };
  /* Labels used in data/applications.csv. */
  var STATUS_CSV = { applied: 'Applied', nores: 'No response', rejected: 'Rejected', screening: 'Screening', interview: 'Interview', offer: 'Offer', withdrawn: 'Withdrawn' };
  function normStatus(s) {
    s = String(s || '').trim().toLowerCase().replace(/[_\-]+/g, ' ');
    if (s === 'no response' || s === 'nores' || s === 'no reply') return 'nores';
    return STATUS_FA.hasOwnProperty(s) ? s : 'applied';
  }
  function stageOf(a) { var i = STAGES.indexOf(a.status); return i; }
  function isReply(a) { return !!(a.humanReply) || stageOf(a) >= 1; }
  function uid(prefix) { return prefix + '-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 6); }
  function appsInWeek(w) {
    var r = weekRange(w); if (!r) return [];
    return state.apps.filter(function (a) { return a.date >= r[0] && a.date <= r[1]; });
  }
  function copyDefined(dst, src) { Object.keys(src || {}).forEach(function (k) { if (src[k] !== undefined && src[k] !== null) dst[k] = src[k]; }); return dst; }
  function addApp(a) {
    var app = copyDefined({ id: uid('app'), date: today(), oppId: '', company: '', title: '', country: '', track: '', resume: '',
      how: 'company ATS', contact: '', status: 'applied', responseDate: '', nextAction: '', nextActionDate: '', notes: '',
      dmSent: false, dmReplied: false, humanReply: false, followUps: [] }, a);
    if (!valid(app.date)) app.date = today();
    if (!STATUS_FA[app.status]) app.status = 'applied';
    state.apps.push(app);
    if (app.oppId) DATA.allTasks.forEach(function (t) { if (t.opp === app.oppId && taskStatus(t.code) !== 'done') setTaskQuiet(t.code, 'done'); });
    commit();
    return app;
  }
  function setTaskQuiet(code, s) { var k = taskKey(code); var cur = state.tasks[k] || { s: 'todo', at: '', n: '' }; cur.s = s; cur.at = s === 'done' ? today() : ''; state.tasks[k] = cur; }
  function updateApp(id, patch) { var a = appById(id); if (!a) return null; copyDefined(a, patch); if (stageOf(a) >= 1) a.humanReply = true; commit(); return a; }
  function appById(id) { return state.apps.filter(function (a) { return a.id === id; })[0] || null; }
  function removeApp(id) { state.apps = state.apps.filter(function (a) { return a.id !== id; }); commit(); }
  function oppApplied(oppId) { return state.apps.filter(function (a) { return a.oppId === oppId && a.status !== 'withdrawn'; })[0] || null; }
  function allOpps() { return DATA.opportunities.concat(state.customOpps); }
  function oppById(id) { return DATA.oppById[id] || state.customOpps.filter(function (o) { return o.id === id; })[0] || null; }
  function addCustomOpp(o) {
    var n = state.customOpps.length + 1;
    var opp = Object.assign({ id: 'C-' + n, priority: 9, track: '', score: null, title: '', company: '', country: '', city: '', work_mode: '', level: '',
      salary_info: '', sponsorship_evidence: '', ind_sponsor: '', posted: '', verified_on: today(), source_url: '', official_url: '',
      you_match: '', you_miss: '', status: 'TO APPLY', layer: 9, d: {}, custom: true }, o);
    state.customOpps.push(opp); commit(); return opp;
  }
  function removeCustomOpp(id) { state.customOpps = state.customOpps.filter(function (o) { return o.id !== id; }); commit(); }

  /* Follow-up rule from 05: one short message after 7 to 10 days, give up after 21 days. */
  function followUpState(a) {
    if (a.status !== 'applied') return null;
    var age = diff(a.date, today());
    var last = (a.followUps || []).slice().sort().pop();
    if (last && diff(last, today()) < 7) return null;
    if (age >= 7 && age <= 21) return 'due';
    if (age > 21) return 'giveup';
    return null;
  }

  /* ---------- triage of discovered ads ---------- */
  function triageInWeek(w) {
    var r = weekRange(w); if (!r) return [];
    return Object.keys(state.triage).filter(function (u) { var t = state.triage[u]; return t.v !== 'later' && t.at >= r[0] && t.at <= r[1]; });
  }
  function setTriage(url, v) { var t = state.triage[url] || { at: today() }; t.v = v; if (v === 'later') t.at = today(); state.triage[url] = t; commit(); }

  /* ---------- weeks ---------- */
  function week(n) { return state.weeks['w' + n] || (state.weeks['w' + n] = { blocks: {}, log: null }); }
  function toggleBlock(n, key) { var w = week(n); w.blocks[key] = !w.blocks[key]; commit(); }
  function saveLog(n, log) { week(n).log = Object.assign({}, week(n).log || {}, log, { savedAt: today() }); commit(); }
  function computedWeek(n) {
    var apps = appsInWeek(n);
    return { applied: apps.length,
      replies: apps.filter(function (a) { return (a.responseDate && weekOf(a.responseDate) === +n) || false; }).length,
      calls: apps.filter(function (a) { return stageOf(a) >= 1; }).length,
      interviews: apps.filter(function (a) { return stageOf(a) >= 2; }).length,
      dmSent: apps.filter(function (a) { return a.dmSent; }).length,
      dmReplied: apps.filter(function (a) { return a.dmReplied; }).length,
      adsReviewed: triageInWeek(n).length, mocks: 0, hours: 0 };
  }
  function streak() {
    var n = currentWeek(), s = 0;
    if (!(state.weeks['w' + n] && state.weeks['w' + n].log)) n--;
    while (n >= 1 && state.weeks['w' + n] && state.weeks['w' + n].log) { s++; n--; }
    return s;
  }
  function logWeeks() { return Object.keys(state.weeks).filter(function (k) { return state.weeks[k].log; }).map(function (k) { return +k.slice(1); }).sort(function (a, b) { return a - b; }); }

  /* ---------- indicators ---------- */
  function kpis() {
    var apps = state.apps.filter(function (a) { return a.status !== 'withdrawn'; });
    var cutoff = addDays(today(), -21);
    var old = apps.filter(function (a) { return a.date <= cutoff; });
    var repliesOld = old.filter(isReply).length;
    var w = currentWeek(), wk = weekRange(w);
    var dmSent = apps.filter(function (a) { return a.dmSent; }).length, dmRep = apps.filter(function (a) { return a.dmReplied; }).length;
    var logs = logWeeks();
    var mocks = logs.reduce(function (s, n) { return s + (+((state.weeks['w' + n].log.mocks) || 0)); }, 0);
    var hours = logs.reduce(function (s, n) { return s + (+((state.weeks['w' + n].log.hours) || 0)); }, 0);
    return {
      apps: apps.length, replyBase: old.length, replies: repliesOld,
      reply: old.length ? repliesOld / old.length : null,
      calls: apps.filter(function (a) { return stageOf(a) >= 1; }).length,
      tech: apps.filter(function (a) { return stageOf(a) >= 2; }).length,
      offers: apps.filter(function (a) { return a.status === 'offer'; }).length,
      dmSent: dmSent, dmReplied: dmRep,
      adsThisWeek: triageInWeek(w).length,
      mocks: mocks, hours: hours, weeksLogged: logs.length, streak: streak(), week: w, weekRange: wk,
      open: DATA.allTasks.filter(function (t) { return !taskDone(t.code); }).length,
      done: DATA.allTasks.filter(function (t) { return taskDone(t.code); }).length
    };
  }
  function metricValue(id) {
    var k = kpis(), w = k.week, m = null, i;
    for (i = 0; i < DATA.metrics.length; i++) if (DATA.metrics[i].id === id) m = DATA.metrics[i];
    if (!m) return null;
    var horizon = w <= 4 ? 'w4' : 'w8', target = m[horizon];
    var value = { apps: k.apps, reply: k.reply, calls: k.calls, tech: k.tech, dm: [k.dmSent, k.dmReplied], ads: k.adsThisWeek, mocks: k.mocks }[id];
    return { value: value, target: target, horizon: horizon, weekly: !!m.weekly, label: m.label, hint: m.hint, unit: m.unit || '' };
  }

  /* ---------- stamps ---------- */
  function checkStamps() {
    var apps = state.apps.filter(function (a) { return a.status !== 'withdrawn'; });
    C.milestones.forEach(function (m) {
      if (state.stamps[m.id]) return;
      var ok = false, date = today();
      if (m.always) { ok = true; date = m.date; }
      else if (m.tasks) {
        ok = m.tasks.every(isDone);
        var ats = m.tasks.map(function (c) { var e = state.tasks[c]; return e && e.at ? e.at : ''; }).filter(Boolean).sort();
        if (ok && ats.length) date = ats[ats.length - 1];
      } else if (m.apps) { ok = apps.length >= m.apps; if (ok && apps.length) date = apps.map(function (a) { return a.date; }).sort()[m.apps - 1]; }
      else if (m.stage !== undefined) {
        var hit = apps.filter(function (a) { return stageOf(a) >= m.stage; })[0];
        ok = !!hit; if (ok) date = hit.responseDate || today();
      }
      if (ok) state.stamps[m.id] = date;
    });
  }
  function stamps() {
    return C.milestones.map(function (m) {
      var d = state.stamps[m.id] || null;
      return Object.assign({}, m, { date: d, unlocked: !!d, fresh: !!d && state.stamps[m.id] >= today() });
    });
  }

  /* ---------- alerts ---------- */
  function alerts() {
    var out = [], w = currentWeek(), k = kpis();
    state.apps.forEach(function (a) {
      var f = followUpState(a);
      if (f === 'due') out.push({ level: 'warn', icon: 'bell', text: 'پیگیری سررسید: ' + a.company + ' («' + a.title + '»)، ' + fa(diff(a.date, today())) + ' روز از ارسال می‌گذرد.', act: 'app-open', id: a.id });
      else if (f === 'giveup') out.push({ level: 'info', icon: 'clock', text: a.company + ' از ۲۱ روز گذشته؛ وضعیت را «بدون پاسخ» بگذارید و رها کنید.', act: 'app-giveup', id: a.id });
    });
    DATA.allTasks.filter(function (t) { return t.recurring !== 'monthly' && taskStatus(t.code) === 'blocked'; }).forEach(function (t) {
      out.push({ level: 'danger', icon: 'lock', text: 'مسدود: ' + t.name + ' (' + t.title + ')', act: 'task-open', code: t.code });
    });
    var prevW = w - 1;
    if (prevW >= 1 && !(state.weeks['w' + prevW] && state.weeks['w' + prevW].log)) out.push({ level: 'info', icon: 'note', text: 'یادداشت هفتهۀ ' + fa(prevW) + ' ثبت نشده است.', act: 'go', to: 'weekly' });
    var le = state.settings.lastExportAt;
    if (le && diff(le, today()) > 14) out.push({ level: 'warn', icon: 'save', text: 'آخرین پشتیبان ' + fa(diff(le, today())) + ' روز پیش است. یک فایل تازه بگیرید.', act: 'go', to: 'data' });
    if (!le && diff(state.createdAt.slice(0, 10), today()) > 14) out.push({ level: 'warn', icon: 'save', text: 'هنوز هیچ فایل پشتیبانی نگرفته‌اید.', act: 'go', to: 'data' });
    if (!storageOk) out.push({ level: 'danger', icon: 'save', text: 'مرورگر اجازهۀ ذخیره نمی‌دهد (حالت خصوصی؟). حتماً خروجی JSON بگیرید.', act: 'go', to: 'data' });
    if (w >= 2 && k.apps === 0) out.push({ level: 'warn', icon: 'send', text: 'هنوز درخواستی ثبت نشده؛ درخواست‌ها از هفتهۀ اول شروع می‌شوند.', act: 'go', to: 'opportunities' });
    return out;
  }

  /* ---------- exit (resignation) calculator ---------- */
  function exitCalc() {
    var s = state.settings, out = { start: '', resign: '', lastDay: '', latestResign: '', recommendedResign: '', feasible: null, bufferWeeks: s.route === 'NL' ? 6 : 12, route: s.route };
    if (!valid(s.expectedStart)) return out;
    var start = s.expectedStart, notice = Number(s.noticeMonths) || 2.5;
    out.start = start;
    out.latestResign = addMonths(start, -notice);
    out.recommendedResign = addDays(out.latestResign, -7 * out.bufferWeeks);
    var r = valid(s.resignDate) ? s.resignDate : out.recommendedResign;
    out.resign = r;
    out.lastDay = addDays(addMonths(r, notice), -1);
    out.visaStart = r; out.visaEnd = addDays(r, 7 * out.bufferWeeks);
    out.gapDays = diff(out.lastDay, start);
    out.feasible = out.gapDays >= 0;
    return out;
  }

  /* ---------- CSV (same columns as data/applications.csv, plus dm_sent and dm_replied) ---------- */
  var CSV_COLS = ['application_id', 'date_applied', 'opportunity_id', 'company', 'title', 'country', 'track', 'resume_version', 'how_applied', 'outreach_contact', 'status', 'response_date', 'next_action', 'next_action_date', 'notes', 'dm_sent', 'dm_replied'];
  function csvCell(v) { v = v == null ? '' : String(v); return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }
  function toCsv() {
    var lines = [CSV_COLS.join(',')];
    state.apps.forEach(function (a) {
      var r = [a.id, a.date, a.oppId, a.company, a.title, a.country, a.track, a.resume, a.how, a.contact, STATUS_CSV[a.status] || a.status, a.responseDate, a.nextAction, a.nextActionDate, a.notes, a.dmSent ? 'Y' : '', a.dmReplied ? 'Y' : ''];
      lines.push(r.map(csvCell).join(','));
    });
    return lines.join('\n') + '\n';
  }
  function parseCsv(text) {
    var rows = [], row = [], cell = '', q = false;
    for (var i = 0; i < text.length; i++) {
      var c = text[i];
      if (q) { if (c === '"') { if (text[i + 1] === '"') { cell += '"'; i++; } else q = false; } else cell += c; }
      else if (c === '"') q = true;
      else if (c === ',') { row.push(cell); cell = ''; }
      else if (c === '\n' || c === '\r') { if (c === '\r' && text[i + 1] === '\n') i++; row.push(cell); cell = ''; if (row.some(function (x) { return x.trim() !== ''; })) rows.push(row); row = []; }
      else cell += c;
    }
    row.push(cell); if (row.some(function (x) { return x.trim() !== ''; })) rows.push(row);
    if (!rows.length) return [];
    var head = rows[0].map(function (x) { return x.trim().toLowerCase(); });
    return rows.slice(1).map(function (r) {
      var o = {}; head.forEach(function (h, i) { o[h] = (r[i] || '').trim(); });
      if (/^example$/i.test(o.application_id || '') || !valid(o.date_applied)) return null;
      return { id: o.application_id || uid('app'), date: o.date_applied, oppId: o.opportunity_id || '', company: o.company || '', title: o.title || '', country: o.country || '',
        track: o.track || '', resume: o.resume_version || '', how: o.how_applied || 'company ATS', contact: o.outreach_contact || '',
        status: normStatus(o.status), responseDate: valid(o.response_date) ? o.response_date : '',
        nextAction: o.next_action || '', nextActionDate: valid(o.next_action_date) ? o.next_action_date : '', notes: o.notes || '',
        dmSent: /^y|true|1$/i.test(o.dm_sent || ''), dmReplied: /^y|true|1$/i.test(o.dm_replied || ''), humanReply: false, followUps: [] };
    }).filter(Boolean);
  }
  function importCsv(text) {
    var rows = parseCsv(text), added = 0, skipped = 0;
    rows.forEach(function (r) {
      if (state.apps.some(function (a) { return a.id === r.id && r.id.indexOf('app-') !== 0; })) { skipped++; return; }
      if (state.apps.some(function (a) { return a.company === r.company && a.title === r.title && a.date === r.date; })) { skipped++; return; }
      state.apps.push(r);
      if (r.oppId) DATA.allTasks.forEach(function (t) { if (t.opp === r.oppId) setTaskQuiet(t.code, 'done'); });
      added++;
    });
    if (added) commit();
    return { added: added, skipped: skipped };
  }

  function logMarkdown() {
    var out = ['| هفته (پایان) | درخواست این هفته | مجموع درخواست | پاسخ انسانی | تماس اول | مصاحبهۀ فنی | پیام مستقیم | آگهی مرورشده | ساعت |', '|---|---|---|---|---|---|---|---|---|'];
    logWeeks().forEach(function (n) {
      var l = state.weeks['w' + n].log, r = weekRange(n), total = state.apps.filter(function (a) { return a.date <= r[1] && a.status !== 'withdrawn'; }).length;
      out.push('| ' + [fmtGreg(r[1]), l.applied || '', total, l.replies || '', l.calls || '', l.interviews || '', (l.dmSent || 0) + ' و ' + (l.dmReplied || 0), l.adsReviewed || '', l.hours || ''].map(fa).join(' | ') + ' |');
      out.push('', '```', 'هفتهۀ ' + fa(n) + ' (' + fmtGreg(r[1]) + ')', 'درخواست این هفته: ' + (l.companies || '…'), 'پاسخ‌های دریافتی و مرحله: ' + (l.responses || '…'),
        'یک چیز یاد گرفتم: ' + (l.lesson || '…'), 'هفتهۀ آینده: ' + (l.next || '…'), 'زمان صرف‌شده: ' + fa(l.hours || 0) + ' ساعت', '```', '');
    });
    return out.join('\n');
  }

  IJS.DATA = DATA; IJS.state = function () { return state; };
  IJS.fa = fa; IJS.en = en; IJS.fmtJal = fmtJal; IJS.fmtGreg = fmtGreg; IJS.weekday = weekday; IJS.faMoney = faMoney;
  IJS.today = today; IJS.valid = valid; IJS.addDays = addDays; IJS.addMonths = addMonths; IJS.diff = diff; IJS.toJal = toJal; IJS.rangeLabel = rangeLabel;
  IJS.weekRange = weekRange; IJS.weekOf = weekOf; IJS.currentWeek = currentWeek; IJS.monthKey = monthKey;
  IJS.load = load; IJS.commit = commit; IJS.subscribe = subscribe; IJS.reset = reset;
  IJS.exportText = exportText; IJS.importText = importText; IJS.restorePrevious = restorePrevious;
  IJS.taskKey = taskKey; IJS.taskEntry = taskEntry; IJS.taskStatus = taskStatus; IJS.setTask = setTask; IJS.setTaskNote = setTaskNote; IJS.isDone = isDone; IJS.depsMet = depsMet; IJS.taskDone = taskDone;
  IJS.phaseProgress = phaseProgress; IJS.overall = overall; IJS.currentPhase = currentPhase; IJS.recurringAuto = recurringAuto;
  IJS.STAGES = STAGES; IJS.STATUS_FA = STATUS_FA; IJS.STATUS_CSV = STATUS_CSV; IJS.stageOf = stageOf; IJS.isReply = isReply; IJS.appsInWeek = appsInWeek;
  IJS.addApp = addApp; IJS.updateApp = updateApp; IJS.appById = appById; IJS.removeApp = removeApp; IJS.oppApplied = oppApplied;
  IJS.allOpps = allOpps; IJS.oppById = oppById; IJS.addCustomOpp = addCustomOpp; IJS.removeCustomOpp = removeCustomOpp;
  IJS.followUpState = followUpState; IJS.triageInWeek = triageInWeek; IJS.setTriage = setTriage;
  IJS.week = week; IJS.toggleBlock = toggleBlock; IJS.saveLog = saveLog; IJS.computedWeek = computedWeek; IJS.streak = streak; IJS.logWeeks = logWeeks;
  IJS.kpis = kpis; IJS.metricValue = metricValue; IJS.stamps = stamps; IJS.alerts = alerts; IJS.exitCalc = exitCalc;
  IJS.toCsv = toCsv; IJS.parseCsv = parseCsv; IJS.importCsv = importCsv; IJS.logMarkdown = logMarkdown;
  IJS.storageOk = function () { return storageOk; };
  IJS.onThemeChange = null;
  IJS.theme = function () { return read(THEME) || state.settings.theme || 'dark'; };
  IJS.setTheme = function (t) { state.settings.theme = t; write(THEME, t); commit(); if (IJS.onThemeChange) IJS.onThemeChange(t); };
})();
