/* Ficus — ton humeur du jour. Data stays on the phone (localStorage), no account. */
(function () {
  'use strict';

  var KEY = 'ficus.v1';

  // ---------- texts ----------
  var TXT = {
    fr: {
      tabs: ['Aujourd’hui', 'Calendrier', 'Courbe', 'Stats'],
      howToday: 'Comment ça va aujourd’hui ?',
      moveSlider: 'Bouge le curseur pour noter ta journée.',
      saved: 'Enregistré',
      moods: ['Tout fané', 'Fatigué', 'Bof', 'Content', 'En fleur'],
      descs: ['Besoin d’un peu d’eau et de soleil. Ça ira mieux demain.', 'Ficus pique du nez, on y va doucement.', 'Ni bien ni mal, ça pousse tranquille.', 'Ça pousse bien aujourd’hui.', 'Pleine floraison, rien ne t’arrête !'],
      ends: ['Tout fané', 'En fleur'],
      tagsTitle: 'Qu’est-ce qui a compté ?',
      noteTitle: 'Une petite note',
      notePh: 'Ce que tu veux retenir de ta journée (facultatif)',
      thisWeek: 'Cette semaine',
      days: function (n) { return n + (n > 1 ? ' jours' : ' jour'); },
      streakAria: 'Série de jours notés',
      settings: 'Réglages',
      month: 'Mois', year: 'Année',
      avg: 'moyenne',
      noted: function (n) { return n + (n > 1 ? ' jours notés' : ' jour noté'); },
      noEntry: 'Pas encore noté ce jour-là.',
      noNote: 'Pas de note.',
      rate: 'Noter ce jour', edit: 'Modifier',
      prev: 'Mois précédent', next: 'Mois suivant',
      days7: '7 jours', days30: '30 jours',
      thisWeekLong: 'cette semaine', last30: '30 derniers jours',
      recapTitle: 'Le bilan de la semaine',
      best: 'Meilleur jour', worst: 'Plus dur',
      stats: 'Stats',
      avg30: 'moyenne sur 30 jours',
      streakKpi: function (b) { return 'd’affilée · record ' + b; },
      distTitle: 'Tes humeurs sur 30 jours',
      goodTitle: 'Ce qui te fait du bien',
      goodHint: 'Écart avec ta moyenne, d’après les étiquettes de tes journées.',
      goodEmpty: 'Ajoute des étiquettes à tes journées : après quelques jours, tu verras ce qui fait fleurir Ficus.',
      emptyData: 'Pas encore de données. Note ta première journée dans l’onglet Aujourd’hui !',
      reminder: 'Rappel du soir', reminderBtn: 'Ajouter le rappel de 20h', reminderHint: 'Ajoute à ton calendrier un rendez-vous chaque soir à 20h : ton téléphone te le rappellera. Pour l\u2019arrêter, supprime-le du calendrier.', reminderFile: 'ficus-rappel.ics',
      lang: 'Langue', theme: 'Apparence', auto: 'Auto', light: 'Clair', dark: 'Sombre',
      data: 'Tes données', dataHint: 'Tout reste sur ce téléphone. Fais une sauvegarde de temps en temps.',
      exportBtn: 'Sauvegarder', importBtn: 'Restaurer', reset: 'Tout effacer', resetArmed: 'Touche encore pour tout effacer',
      imported: 'Données restaurées', importError: 'Fichier illisible', close: 'Fermer', del: 'Effacer ce jour', done: 'OK',
      tags: { sport: 'Sport', friends: 'Potes', family: 'Famille', love: 'Amour', work: 'Boulot', study: 'Cours', sleep: 'Bien dormi', tired: 'Peu dormi', outside: 'Dehors', screens: 'Écrans' },
      recap: function (r) {
        if (!r.n) return 'Pas encore de journée notée cette semaine. Note ta première journée pour voir le bilan !';
        var q = r.avg >= 8 ? 'en pleine floraison' : r.avg >= 6.5 ? 'plutôt verdoyante' : r.avg >= 5 ? 'tranquille' : r.avg >= 3.5 ? 'un peu fanée' : 'difficile';
        var s = 'Semaine ' + q + ' (moyenne ' + fmt(r.avg) + '/10).';
        if (r.n >= 2 && r.best.level !== r.worst.level) s += ' Ficus était au top ' + r.best.day + ' et a piqué du nez ' + r.worst.day + '.';
        if (r.trend === 'up') s += ' Ça remonte ces derniers jours !';
        else if (r.trend === 'down') s += ' Petit coup de mou ces derniers jours, prends soin de toi.';
        else if (r.n >= 4) s += ' Une semaine plutôt stable.';
        return s;
      }
    },
    en: {
      tabs: ['Today', 'Calendar', 'Curve', 'Stats'],
      howToday: 'How are you today?',
      moveSlider: 'Move the slider to rate your day.',
      saved: 'Saved',
      moods: ['Wilted', 'Tired', 'Meh', 'Happy', 'In bloom'],
      descs: ['Needs a little water and sun. Tomorrow will be better.', 'Ficus is drooping, take it easy.', 'Not great, not bad, growing quietly.', 'Growing nicely today.', 'In full bloom, nothing can stop you!'],
      ends: ['Wilted', 'In bloom'],
      tagsTitle: 'What mattered today?',
      noteTitle: 'A little note',
      notePh: 'Something to remember about today (optional)',
      thisWeek: 'This week',
      days: function (n) { return n + (n > 1 ? ' days' : ' day'); },
      streakAria: 'Streak of rated days',
      settings: 'Settings',
      month: 'Month', year: 'Year',
      avg: 'average',
      noted: function (n) { return n + (n > 1 ? ' days rated' : ' day rated'); },
      noEntry: 'Not rated yet.',
      noNote: 'No note.',
      rate: 'Rate this day', edit: 'Edit',
      prev: 'Previous month', next: 'Next month',
      days7: '7 days', days30: '30 days',
      thisWeekLong: 'this week', last30: 'last 30 days',
      recapTitle: 'Your week in review',
      best: 'Best day', worst: 'Toughest',
      stats: 'Stats',
      avg30: '30-day average',
      streakKpi: function (b) { return 'in a row · best ' + b; },
      distTitle: 'Your moods, last 30 days',
      goodTitle: 'What makes you bloom',
      goodHint: 'Difference from your average, based on your day tags.',
      goodEmpty: 'Add tags to your days: after a few days you’ll see what makes Ficus bloom.',
      emptyData: 'No data yet. Rate your first day in the Today tab!',
      reminder: 'Evening reminder', reminderBtn: 'Add the 8 pm reminder', reminderHint: 'Adds a daily 8 pm event to your calendar, so your phone reminds you. To stop it, delete the event from your calendar.', reminderFile: 'ficus-reminder.ics',
      lang: 'Language', theme: 'Appearance', auto: 'Auto', light: 'Light', dark: 'Dark',
      data: 'Your data', dataHint: 'Everything stays on this phone. Make a backup now and then.',
      exportBtn: 'Back up', importBtn: 'Restore', reset: 'Erase everything', resetArmed: 'Tap again to erase everything',
      imported: 'Data restored', importError: 'Unreadable file', close: 'Close', del: 'Clear this day', done: 'OK',
      tags: { sport: 'Sport', friends: 'Friends', family: 'Family', love: 'Love', work: 'Work', study: 'Classes', sleep: 'Slept well', tired: 'Little sleep', outside: 'Outdoors', screens: 'Screens' },
      recap: function (r) {
        if (!r.n) return 'No day rated this week yet. Rate your first day to see your review!';
        var q = r.avg >= 8 ? 'in full bloom' : r.avg >= 6.5 ? 'pretty green' : r.avg >= 5 ? 'quiet' : r.avg >= 3.5 ? 'a bit wilted' : 'tough';
        var s = 'A ' + q + ' week (average ' + fmt(r.avg) + '/10).';
        if (r.n >= 2 && r.best.level !== r.worst.level) s += ' Ficus was at its best on ' + r.best.day + ' and drooped on ' + r.worst.day + '.';
        if (r.trend === 'up') s += ' Things are looking up lately!';
        else if (r.trend === 'down') s += ' A bit of a slump lately, take care of yourself.';
        else if (r.n >= 4) s += ' A pretty steady week.';
        return s;
      }
    }
  };
  var TAG_IDS = ['sport', 'friends', 'family', 'love', 'work', 'study', 'sleep', 'tired', 'outside', 'screens'];

  // ---------- helpers ----------
  function pad(n) { return String(n).padStart(2, '0'); }
  function key(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function parse(k) { var p = k.split('-').map(Number); return new Date(p[0], p[1] - 1, p[2]); }
  function addDays(d, n) { return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n); }
  function today() { var n = new Date(); return new Date(n.getFullYear(), n.getMonth(), n.getDate()); }
  function monday(d) { return addDays(d, -((d.getDay() + 6) % 7)); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function fmt(x) { var s = (Math.round(x * 10) / 10).toFixed(1); return S.settings.lang === 'fr' ? s.replace('.', ',') : s; }
  function $(s) { return document.querySelector(s); }
  function T() { return TXT[S.settings.lang] || TXT.fr; }
  function moodIdx(l) { return l >= 9 ? 4 : l >= 7 ? 3 : l >= 5 ? 2 : l >= 3 ? 1 : 0; }
  function moodName(l) { return T().moods[moodIdx(l)]; }
  var COLORS = ['#8C9DB4', '#B9AC9C', '#E3CC8E', '#E9A23C', '#D9622A'];
  function color(l) { return COLORS[moodIdx(l)]; }
  function locale() { return S.settings.lang === 'fr' ? 'fr-FR' : 'en-GB'; }
  function dfmt(d, opt) { return new Intl.DateTimeFormat(locale(), opt).format(d); }
  function weekdayName(d) { return dfmt(d, { weekday: 'long' }); }
  function cap(x) { return x.charAt(0).toUpperCase() + x.slice(1); }
  function colon() { return S.settings.lang === 'fr' ? '\u00a0: ' : ': '; }

  // ---------- state ----------
  function fresh() {
    var lang = (navigator.language || 'fr').toLowerCase().indexOf('fr') === 0 ? 'fr' : 'en';
    return { v: 1, entries: {}, settings: { lang: lang, theme: 'auto' } };
  }
  function load() {
    try { var s = JSON.parse(localStorage.getItem(KEY)); if (s && s.v === 1 && s.entries) return s; } catch (e) { /* ignore */ }
    return fresh();
  }
  var S = load();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* storage blocked */ } }
  function entry(k) { return S.entries[k] || null; }
  function setEntry(k, patch) {
    var e = S.entries[k] || { level: 6, note: '', tags: [] };
    for (var p in patch) e[p] = patch[p];
    S.entries[k] = e; save();
  }

  function streak() {
    var d = today();
    if (!entry(key(d))) d = addDays(d, -1);
    var n = 0;
    while (entry(key(d))) { n++; d = addDays(d, -1); }
    return n;
  }
  function bestStreak() {
    var keys = Object.keys(S.entries).sort(), best = 0, run = 0, prev = null;
    keys.forEach(function (k) {
      var d = parse(k);
      run = prev && key(addDays(prev, 1)) === k ? run + 1 : 1;
      best = Math.max(best, run); prev = d;
    });
    return best;
  }
  function range(days) {
    var out = [], d = addDays(today(), -(days - 1));
    for (var i = 0; i < days; i++) { var k = key(d); out.push({ d: d, k: k, e: entry(k) }); d = addDays(d, 1); }
    return out;
  }
  function average(list) {
    var v = list.filter(function (x) { return x.e; }).map(function (x) { return x.e.level; });
    return v.length ? v.reduce(function (a, b) { return a + b; }, 0) / v.length : null;
  }

  // ---------- theme ----------
  var mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  function applyTheme() {
    var t = S.settings.theme;
    var dark = t === 'dark' || (t === 'auto' && mq && mq.matches);
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
    document.documentElement.lang = S.settings.lang;
  }
  if (mq && mq.addEventListener) mq.addEventListener('change', applyTheme);

  // ---------- icons ----------
  var I = {
    sprout: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21v-9"/><path d="M12 12c0-4-3-6-7-6 0 4 3 6 7 6z"/><path d="M12 10c0-3 2-5 6-5 0 3-2 5-6 5z"/></svg>',
    cal: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
    curve: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 17l5-5 4 3 8-8"/><path d="M15 7h5v5"/></svg>',
    bars: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 20V11M12 20V5M19 20v-7"/></svg>',
    gear: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>',
    close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    left: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>',
    right: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>',
    flame: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-3 2-4 2-7 2 1 3 3 3 5" fill="#E8752A" stroke="#B8432B" stroke-width="1.5" stroke-linejoin="round"/></svg>',
    flameBig: '<svg class="flame" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-3 2-4 2-7 2 1 3 3 3 5" fill="#E8752A" stroke="#B8432B" stroke-width="1.2" stroke-linejoin="round"/></svg>'
  };
  var LEAF = '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M6 36 q0 -28 30 -30 q-2 28 -30 30z" fill="#5E9B6B"/></svg>';
  function wordmark() { return '<span class="wordmark">F<span class="i">ı' + LEAF + '</span>cus</span>'; }

  // ---------- shared editor (today + sheet) ----------
  function editorHTML(k, isToday) {
    var t = T(), e = entry(k), lvl = e ? e.level : 6;
    var tags = TAG_IDS.map(function (id) {
      var on = e && e.tags.indexOf(id) >= 0;
      return '<button class="tag' + (on ? ' on' : '') + '" data-action="tag" data-k="' + k + '" data-id="' + id + '" aria-pressed="' + on + '">' + esc(t.tags[id]) + '</button>';
    }).join('');
    return '' +
      '<div class="glass mood' + (e ? '' : ' pending') + '" id="mood-' + k + '">' +
        (isToday ? '<span class="kicker">' + esc(t.howToday) + '</span>' : '') +
        '<div class="ficus-slot">' + Ficus.svg(lvl, 'ficus-big', moodName(lvl)) + '</div>' +
        '<div class="mood-name"><b class="mname">' + esc(moodName(lvl)) + '</b><span class="mnum">' + lvl + '/10</span></div>' +
        '<span class="mood-desc">' + esc(e ? t.descs[moodIdx(lvl)] : t.moveSlider) + '</span>' +
        '<div class="slider"><input class="range" type="range" min="1" max="10" step="1" value="' + lvl + '" data-k="' + k + '" aria-label="' + esc(t.howToday) + '">' +
        '<div class="slider-ends"><span>' + esc(t.ends[0]) + '</span><span>' + esc(t.ends[1]) + '</span></div></div>' +
      '</div>' +
      '<div class="glass box"><span class="section-title">' + esc(t.tagsTitle) + '</span><div class="tags">' + tags + '</div></div>' +
      '<label class="glass box"><span class="section-title">' + esc(t.noteTitle) + '</span>' +
        '<textarea class="note" rows="2" data-k="' + k + '" placeholder="' + esc(t.notePh) + '" maxlength="280">' + esc(e ? e.note : '') + '</textarea></label>';
  }
  function updateMoodCard(k, lvl) {
    var card = document.getElementById('mood-' + k);
    if (!card) return;
    var t = T();
    card.classList.remove('pending');
    card.querySelector('.ficus-slot').innerHTML = Ficus.svg(lvl, 'ficus-big', moodName(lvl));
    card.querySelector('.mname').textContent = moodName(lvl);
    card.querySelector('.mnum').textContent = lvl + '/10';
    card.querySelector('.mood-desc').textContent = t.descs[moodIdx(lvl)];
  }

  // ---------- views ----------
  var current = 'today';
  var cal = { view: 'month', y: today().getFullYear(), m: today().getMonth(), sel: key(today()) };
  var curveRange = 7;

  function renderToday() {
    var t = T(), d = today(), k = key(d), st = streak();
    var mon = monday(d), L = [];
    for (var i = 0; i < 7; i++) {
      var day = addDays(mon, i), dk = key(day), e = entry(dk);
      L.push('<div class="' + (dk === k ? 'today' : '') + '"><span>' + esc(dfmt(day, { weekday: 'narrow' })) + '</span>' +
        (e ? Ficus.svg(e.level, 'ficus-mini', moodName(e.level)) : '<span class="empty-dot"></span>') + '</div>');
    }
    $('#view-today').innerHTML =
      '<header class="top"><div class="brand">' + wordmark() + '<span class="date">' + esc(cap(dfmt(d, { weekday: 'long', day: 'numeric', month: 'long' }))) + '</span></div>' +
        '<div class="top-right"><span class="glass pill" aria-label="' + esc(t.streakAria) + '">' + I.flame + esc(t.days(st)) + '</span>' +
        '<button class="icon-btn" data-action="settings" aria-label="' + esc(t.settings) + '">' + I.gear + '</button></div></header>' +
      editorHTML(k, true) +
      '<div class="glass box"><span class="section-title">' + esc(t.thisWeek) + '</span><div class="week">' + L.join('') + '</div></div>';
  }

  function renderCalendar() {
    var t = T(), html;
    var seg = '<div class="glass seg" role="tablist"><button role="tab" class="' + (cal.view === 'month' ? 'on' : '') + '" aria-selected="' + (cal.view === 'month') + '" data-action="cal-view" data-v="month">' + t.month + '</button>' +
      '<button role="tab" class="' + (cal.view === 'year' ? 'on' : '') + '" aria-selected="' + (cal.view === 'year') + '" data-action="cal-view" data-v="year">' + t.year + '</button></div>';
    html = '<div class="page-head"><h1>' + esc(t.tabs[1]) + '</h1>' + seg + '</div>';
    var tk = key(today());
    if (cal.view === 'month') {
      var first = new Date(cal.y, cal.m, 1), len = new Date(cal.y, cal.m + 1, 0).getDate();
      var off = (first.getDay() + 6) % 7, cells = [], vals = [];
      for (var i = 0; i < off; i++) cells.push('<span class="cell blank"></span>');
      for (var d = 1; d <= len; d++) {
        var dd = new Date(cal.y, cal.m, d), k = key(dd), e = entry(k), fut = k > tk;
        if (e) vals.push(e.level);
        var cls = 'cell' + (e ? ' has' : '') + (k === cal.sel ? ' sel' : '') + (fut ? ' future' : '');
        cells.push('<button class="' + cls + '" data-action="pick-day" data-k="' + k + '"' + (fut ? ' disabled' : '') + ' aria-label="' + esc(dfmt(dd, { day: 'numeric', month: 'long' }) + (e ? ', ' + moodName(e.level) : '')) + '">' +
          (e ? Ficus.svg(e.level, 'ficus-cell') : '') + '<span>' + d + '</span></button>');
      }
      while (cells.length % 7) cells.push('<span class="cell blank"></span>');
      var dow = [];
      for (var w = 0; w < 7; w++) dow.push('<span>' + esc(dfmt(addDays(monday(today()), w), { weekday: 'narrow' })) + '</span>');
      var avg = vals.length ? vals.reduce(function (a, b) { return a + b; }, 0) / vals.length : null;
      var nextDisabled = cal.y > today().getFullYear() || (cal.y === today().getFullYear() && cal.m >= today().getMonth());
      html += '<div class="glass cal"><div class="cal-head"><div><h2>' + esc(cap(dfmt(first, { month: 'long', year: 'numeric' }))) + '</h2>' +
        '<small>' + (avg !== null ? t.avg + ' ' + fmt(avg) : ' ') + '</small></div>' +
        '<div class="nav-arrows"><button class="icon-btn" data-action="month-prev" aria-label="' + esc(t.prev) + '">' + I.left + '</button>' +
        '<button class="icon-btn" data-action="month-next" aria-label="' + esc(t.next) + '"' + (nextDisabled ? ' disabled style="opacity:.4"' : '') + '>' + I.right + '</button></div></div>' +
        '<div class="dow">' + dow.join('') + '</div><div class="grid7">' + cells.join('') + '</div></div>';
      var se = entry(cal.sel), sd = parse(cal.sel);
      html += '<div class="glass detail">' + Ficus.svg(se ? se.level : 6, 'ficus-detail') +
        '<div class="txt"><small>' + esc(cap(dfmt(sd, { weekday: 'long', day: 'numeric', month: 'long' }))) + '</small>' +
        (se ? '<b>' + esc(moodName(se.level)) + ' · ' + se.level + '/10</b><span>' + esc(se.note || t.noNote) + '</span>' +
          (se.tags.length ? '<em>' + se.tags.map(function (id) { return esc(t.tags[id] || id); }).join(' · ') + '</em>' : '')
          : '<span>' + esc(t.noEntry) + '</span>') +
        '</div><button class="btn small' + (se ? '' : ' primary') + '" data-action="open-day" data-k="' + cal.sel + '">' + esc(se ? t.edit : t.rate) + '</button></div>';
    } else {
      var y = cal.y, months = [], count = 0;
      for (var m = 0; m < 12; m++) {
        var f = new Date(y, m, 1), l = new Date(y, m + 1, 0).getDate(), o = (f.getDay() + 6) % 7, dots = [];
        for (var j = 0; j < o; j++) dots.push('<i style="background:transparent"></i>');
        for (var dn = 1; dn <= l; dn++) {
          var ee = entry(key(new Date(y, m, dn)));
          if (ee) count++;
          dots.push('<i' + (ee ? ' style="background:' + color(ee.level) + '"' : '') + '></i>');
        }
        months.push('<button class="mini-month" data-action="goto-month" data-m="' + m + '"><span>' + esc(dfmt(f, { month: 'long' })) + '</span><div class="dots">' + dots.join('') + '</div></button>');
      }
      html += '<div class="glass year"><div class="cal-head"><div><h2>' + y + '</h2><small>' + esc(t.noted(count)) + '</small></div>' +
        '<div class="nav-arrows"><button class="icon-btn" data-action="year-prev" aria-label="' + (y - 1) + '">' + I.left + '</button>' +
        '<button class="icon-btn" data-action="year-next" aria-label="' + (y + 1) + '"' + (y >= today().getFullYear() ? ' disabled style="opacity:.4"' : '') + '>' + I.right + '</button></div></div>' +
        '<div class="months">' + months.join('') + '</div>' +
        '<div class="legend"><span>' + esc(t.ends[0]) + '</span><span class="scale">' + COLORS.map(function (c) { return '<i style="background:' + c + '"></i>'; }).join('') + '</span><span>' + esc(t.ends[1]) + '</span></div></div>';
    }
    $('#view-calendar').innerHTML = html;
  }

  function weekRecap() {
    var list = range(7).filter(function (x) { return x.e; });
    var r = { n: list.length };
    if (!r.n) return r;
    r.avg = list.reduce(function (a, x) { return a + x.e.level; }, 0) / r.n;
    var best = list[0], worst = list[0];
    list.forEach(function (x) { if (x.e.level > best.e.level) best = x; if (x.e.level < worst.e.level) worst = x; });
    r.best = { day: weekdayName(best.d), level: best.e.level };
    r.worst = { day: weekdayName(worst.d), level: worst.e.level };
    if (r.n >= 4) {
      var last = list.slice(-3), early = list.slice(0, -3);
      var a1 = early.reduce(function (a, x) { return a + x.e.level; }, 0) / early.length;
      var a2 = last.reduce(function (a, x) { return a + x.e.level; }, 0) / last.length;
      r.trend = a2 - a1 >= 1 ? 'up' : a1 - a2 >= 1 ? 'down' : 'flat';
    }
    return r;
  }

  function renderCurve() {
    var t = T(), list = range(curveRange), pts = [];
    var W = 300, top = 10, bot = 162;
    list.forEach(function (x, i) {
      if (!x.e) return;
      pts.push({ x: 6 + i * (W - 12) / (list.length - 1), y: bot - (x.e.level - 1) / 9 * (bot - top), i: i });
    });
    var line = '', area = '';
    if (pts.length) {
      line = 'M' + pts[0].x.toFixed(1) + ' ' + pts[0].y.toFixed(1);
      for (var i = 1; i < pts.length; i++) {
        var cx = (pts[i - 1].x + pts[i].x) / 2;
        line += ' C' + cx.toFixed(1) + ' ' + pts[i - 1].y.toFixed(1) + ' ' + cx.toFixed(1) + ' ' + pts[i].y.toFixed(1) + ' ' + pts[i].x.toFixed(1) + ' ' + pts[i].y.toFixed(1);
      }
      area = line + ' L' + pts[pts.length - 1].x.toFixed(1) + ' ' + bot + ' L' + pts[0].x.toFixed(1) + ' ' + bot + ' Z';
    }
    var labels = '';
    if (curveRange === 7) {
      labels = list.map(function (x, i) { return '<text x="' + (6 + i * (W - 12) / 6).toFixed(1) + '" y="184" text-anchor="middle">' + esc(dfmt(x.d, { weekday: 'narrow' })) + '</text>'; }).join('');
    } else {
      [0, 14, 29].forEach(function (i) {
        labels += '<text x="' + (6 + i * (W - 12) / 29).toFixed(1) + '" y="184" text-anchor="' + (i === 0 ? 'start' : i === 29 ? 'end' : 'middle') + '">' + esc(dfmt(list[i].d, { day: 'numeric', month: 'short' })) + '</text>';
      });
    }
    var dots = pts.map(function (p) { return '<circle cx="' + p.x.toFixed(1) + '" cy="' + p.y.toFixed(1) + '" r="' + (curveRange === 7 || p.i === list.length - 1 ? 5 : 0) + '" fill="#FFFFFF" stroke="#D9622A" stroke-width="3"/>'; }).join('');
    var avg = average(list);
    var seg = '<div class="glass seg" role="tablist"><button role="tab" class="' + (curveRange === 7 ? 'on' : '') + '" aria-selected="' + (curveRange === 7) + '" data-action="curve" data-n="7">' + t.days7 + '</button>' +
      '<button role="tab" class="' + (curveRange === 30 ? 'on' : '') + '" aria-selected="' + (curveRange === 30) + '" data-action="curve" data-n="30">' + t.days30 + '</button></div>';
    var r = weekRecap();
    var chips = '';
    if (r.n >= 2 && r.best.level !== r.worst.level) {
      chips = '<div class="chips"><span class="chip">' + Ficus.svg(r.best.level) + esc(t.best) + colon() + esc(r.best.day) + '</span>' +
        '<span class="chip low">' + Ficus.svg(r.worst.level) + esc(t.worst) + colon() + esc(r.worst.day) + '</span></div>';
    }
    $('#view-curve').innerHTML =
      '<div class="page-head"><h1>' + esc(t.tabs[2]) + '</h1>' + seg + '</div>' +
      '<div class="glass chart-card"><div class="avg"><b>' + (avg !== null ? fmt(avg) : '—') + '<small>/10</small></b><span>' + esc(t.avg) + ' · ' + esc(curveRange === 7 ? t.thisWeekLong : t.last30) + '</span></div>' +
        '<div class="chart-wrap"><div class="axis">' + Ficus.svg(10) + Ficus.svg(6) + Ficus.svg(1) + '</div>' +
        '<div class="chart"><svg viewBox="0 0 300 190" preserveAspectRatio="none" role="img" aria-label="' + esc(t.tabs[2]) + '">' +
          '<defs><linearGradient id="cv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E8752A" stop-opacity="0.45"/><stop offset="1" stop-color="#E9B44C" stop-opacity="0"/></linearGradient></defs>' +
          '<path d="M0 10 H300 M0 86 H300 M0 162 H300" stroke="currentColor" stroke-opacity="0.15" stroke-dasharray="4 4"/>' +
          (area ? '<path d="' + area + '" fill="url(#cv)"/><path d="' + line + '" fill="none" stroke="#D9622A" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>' : '') +
          dots + labels + '</svg></div></div></div>' +
      '<div class="glass box recap"><span class="section-title">' + esc(t.recapTitle) + '</span><p>' + esc(t.recap(r)) + '</p>' + chips + '</div>';
  }

  function renderStats() {
    var t = T(), list = range(30), withE = list.filter(function (x) { return x.e; });
    var avg = average(list), st = streak(), best = bestStreak();
    var html = '<div class="page-head"><h1>' + esc(t.stats) + '</h1></div>';
    if (!Object.keys(S.entries).length) {
      html += '<div class="glass empty">' + Ficus.svg(6) + esc(t.emptyData) + '</div>';
      $('#view-stats').innerHTML = html; return;
    }
    html += '<div class="kpis"><div class="glass kpi">' + Ficus.svg(avg || 6, 'ficus-kpi') + '<b>' + (avg !== null ? fmt(avg) : '—') + '</b><span>' + esc(t.avg30) + '</span></div>' +
      '<div class="glass kpi">' + I.flameBig + '<b>' + esc(t.days(st)) + '</b><span>' + esc(t.streakKpi(best)) + '</span></div></div>';
    var counts = [0, 0, 0, 0, 0];
    withE.forEach(function (x) { counts[moodIdx(x.e.level)]++; });
    var max = Math.max(1, Math.max.apply(null, counts));
    var lv = [10, 8, 6, 4, 2];
    html += '<div class="glass box"><span class="section-title">' + esc(t.distTitle) + '</span>' + [4, 3, 2, 1, 0].map(function (mi, j) {
      return '<div class="dist">' + Ficus.svg(lv[j]) + '<span class="lbl">' + esc(t.moods[mi]) + '</span><span class="bar"><i style="width:' + Math.round(counts[mi] / max * 100) + '%;background:' + COLORS[mi] + '"></i></span><span class="n">' + counts[mi] + '</span></div>';
    }).join('') + '</div>';
    // tag impact (all data)
    var all = Object.keys(S.entries).map(function (k) { return S.entries[k]; });
    var overall = all.reduce(function (a, e) { return a + e.level; }, 0) / all.length;
    var impacts = TAG_IDS.map(function (id) {
      var w = all.filter(function (e) { return e.tags && e.tags.indexOf(id) >= 0; });
      if (w.length < 2) return null;
      return { id: id, d: w.reduce(function (a, e) { return a + e.level; }, 0) / w.length - overall };
    }).filter(Boolean).filter(function (x) { return Math.abs(x.d) >= 0.2; }).sort(function (a, b) { return b.d - a.d; });
    html += '<div class="glass box"><span class="section-title">' + esc(t.goodTitle) + '</span>' +
      (impacts.length ? '<div class="chips">' + impacts.map(function (x) {
        var v = (x.d > 0 ? '+' : '−') + fmt(Math.abs(x.d));
        return '<span class="chip plain' + (x.d < 0 ? ' low' : '') + '">' + esc(t.tags[x.id]) + ' ' + v + '</span>';
      }).join('') + '</div><span class="hint">' + esc(t.goodHint) + '</span>' : '<span class="hint">' + esc(t.goodEmpty) + '</span>') + '</div>';
    $('#view-stats').innerHTML = html;
  }

  // ---------- sheet ----------
  var sheetMode = null, resetArmed = false;
  function openDay(k) {
    sheetMode = { type: 'day', k: k };
    var t = T();
    $('.sheet-panel').innerHTML =
      '<div class="sheet-head"><h2>' + esc(cap(dfmt(parse(k), { weekday: 'long', day: 'numeric', month: 'long' }))) + '</h2>' +
      '<button class="icon-btn" data-action="close-sheet" aria-label="' + esc(t.close) + '">' + I.close + '</button></div>' +
      editorHTML(k, false) +
      '<div class="row">' + (entry(k) ? '<button class="btn danger" data-action="clear-day" data-k="' + k + '">' + esc(t.del) + '</button>' : '') +
      '<button class="btn primary" data-action="close-sheet">' + esc(t.done) + '</button></div>';
    $('.sheet-panel').setAttribute('aria-label', dfmt(parse(k), { day: 'numeric', month: 'long' }));
    $('#sheet').hidden = false;
  }
  function openSettings() {
    sheetMode = { type: 'settings' }; resetArmed = false; renderSettings(); $('#sheet').hidden = false;
  }
  function renderSettings() {
    var t = T(), s = S.settings;
    function ch(name, val, label) { return '<button class="' + (s[name] === val ? 'on' : '') + '" data-action="set" data-name="' + name + '" data-val="' + val + '" aria-pressed="' + (s[name] === val) + '">' + esc(label) + '</button>'; }
    $('.sheet-panel').setAttribute('aria-label', t.settings);
    $('.sheet-panel').innerHTML =
      '<div class="sheet-head"><h2>' + esc(t.settings) + '</h2><button class="icon-btn" data-action="close-sheet" aria-label="' + esc(t.close) + '">' + I.close + '</button></div>' +
      '<div class="field"><span>' + esc(t.reminder) + '</span><a class="btn primary" href="' + t.reminderFile + '">' + esc(t.reminderBtn) + '</a><small>' + esc(t.reminderHint) + '</small></div>' +
      '<div class="field"><span>' + esc(t.lang) + '</span><div class="choice">' + ch('lang', 'fr', 'Français') + ch('lang', 'en', 'English') + '</div></div>' +
      '<div class="field"><span>' + esc(t.theme) + '</span><div class="choice">' + ch('theme', 'auto', t.auto) + ch('theme', 'light', t.light) + ch('theme', 'dark', t.dark) + '</div></div>' +
      '<div class="field"><span>' + esc(t.data) + '</span><div class="row"><button class="btn" data-action="export">' + esc(t.exportBtn) + '</button>' +
        '<button class="btn" data-action="import">' + esc(t.importBtn) + '</button></div>' +
        '<input type="file" id="import-file" accept="application/json,.json" hidden>' +
        '<small>' + esc(t.dataHint) + '</small></div>' +
      '<button class="btn danger' + (resetArmed ? ' armed' : '') + '" data-action="reset">' + esc(resetArmed ? t.resetArmed : t.reset) + '</button>';
  }
  function closeSheet() { $('#sheet').hidden = true; sheetMode = null; render(); }

  function toast(msg) {
    var el = document.createElement('div'); el.className = 'toast'; el.setAttribute('role', 'status'); el.textContent = msg;
    document.body.appendChild(el); setTimeout(function () { el.remove(); }, 1800);
  }

  // ---------- routing ----------
  function renderTabs() {
    var t = T(), icons = [I.sprout, I.cal, I.curve, I.bars], ids = ['today', 'calendar', 'curve', 'stats'];
    $('#tabbar').innerHTML = ids.map(function (id, i) {
      return '<button class="tab' + (current === id ? ' active' : '') + '" data-view="' + id + '"' + (current === id ? ' aria-current="page"' : '') + '>' + icons[i] + '<span>' + esc(t.tabs[i]) + '</span></button>';
    }).join('');
  }
  function render() {
    applyTheme(); renderTabs();
    if (current === 'today') renderToday();
    else if (current === 'calendar') renderCalendar();
    else if (current === 'curve') renderCurve();
    else renderStats();
  }
  function go(v) {
    current = v;
    ['today', 'calendar', 'curve', 'stats'].forEach(function (id) { $('#view-' + id).hidden = id !== v; });
    render(); window.scrollTo(0, 0);
  }

  // ---------- events ----------
  document.addEventListener('click', function (e) {
    var tab = e.target.closest('.tab');
    if (tab) { go(tab.getAttribute('data-view')); return; }
    var el = e.target.closest('[data-action]');
    if (!el || el.disabled) return;
    var a = el.getAttribute('data-action'), k = el.getAttribute('data-k');
    switch (a) {
      case 'tag': {
        var id = el.getAttribute('data-id'), en = entry(k), tags = en ? en.tags.slice() : [];
        var at = tags.indexOf(id);
        if (at >= 0) tags.splice(at, 1); else tags.push(id);
        setEntry(k, { tags: tags });
        el.classList.toggle('on', at < 0); el.setAttribute('aria-pressed', at < 0);
        updateMoodCard(k, entry(k).level);
        break;
      }
      case 'settings': openSettings(); break;
      case 'close-sheet': closeSheet(); break;
      case 'cal-view': cal.view = el.getAttribute('data-v'); renderCalendar(); break;
      case 'pick-day': cal.sel = k; renderCalendar(); break;
      case 'open-day': openDay(k); break;
      case 'clear-day': delete S.entries[k]; save(); closeSheet(); break;
      case 'month-prev': cal.m--; if (cal.m < 0) { cal.m = 11; cal.y--; } renderCalendar(); break;
      case 'month-next': cal.m++; if (cal.m > 11) { cal.m = 0; cal.y++; } renderCalendar(); break;
      case 'year-prev': cal.y--; renderCalendar(); break;
      case 'year-next': cal.y++; renderCalendar(); break;
      case 'goto-month': cal.m = Number(el.getAttribute('data-m')); cal.view = 'month'; renderCalendar(); break;
      case 'curve': curveRange = Number(el.getAttribute('data-n')); renderCurve(); break;
      case 'set':
        S.settings[el.getAttribute('data-name')] = el.getAttribute('data-val'); save(); applyTheme(); renderSettings(); renderTabs();
        break;
      case 'export': {
        var blob = new Blob([JSON.stringify(S, null, 2)], { type: 'application/json' });
        var url = URL.createObjectURL(blob), link = document.createElement('a');
        link.href = url; link.download = 'ficus-' + key(today()) + '.json';
        document.body.appendChild(link); link.click(); link.remove();
        setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
        break;
      }
      case 'import': $('#import-file').click(); break;
      case 'reset':
        if (!resetArmed) { resetArmed = true; renderSettings(); }
        else { var lang = S.settings.lang; S = fresh(); S.settings.lang = lang; save(); closeSheet(); }
        break;
    }
  });

  var noteTimer = null;
  document.addEventListener('input', function (e) {
    var el = e.target;
    if (el.classList.contains('range')) {
      var k = el.getAttribute('data-k'), lvl = Number(el.value);
      setEntry(k, { level: lvl });
      updateMoodCard(k, lvl);
    } else if (el.classList.contains('note')) {
      var nk = el.getAttribute('data-k'), val = el.value;
      clearTimeout(noteTimer);
      noteTimer = setTimeout(function () { setEntry(nk, { note: val }); }, 300);
    }
  });
  document.addEventListener('change', function (e) {
    var el = e.target;
    if (el.classList.contains('range') && current === 'today' && !sheetMode) renderTodayWeekOnly();
    if (el.classList.contains('note')) { clearTimeout(noteTimer); setEntry(el.getAttribute('data-k'), { note: el.value }); }
    if (el.id === 'import-file' && el.files && el.files[0]) {
      var reader = new FileReader();
      reader.onload = function () {
        try {
          var data = JSON.parse(reader.result);
          if (!data || data.v !== 1 || typeof data.entries !== 'object') throw new Error('bad');
          S = data; S.settings = S.settings || { lang: 'fr', theme: 'auto' }; save(); toast(T().imported); closeSheet();
        } catch (err) { toast(T().importError); }
      };
      reader.readAsText(el.files[0]);
    }
  });
  function renderTodayWeekOnly() {
    // refresh the streak + week strip after a rating without rebuilding the slider
    var active = document.activeElement;
    var y = window.scrollY;
    renderToday();
    window.scrollTo(0, y);
    if (active && active.classList && active.classList.contains('range')) {
      var r = document.querySelector('#view-today .range'); if (r) r.focus();
    }
  }
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !$('#sheet').hidden) closeSheet(); });
  document.addEventListener('visibilitychange', function () { if (!document.hidden) render(); });

  go('today');

  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); });
  }
})();
