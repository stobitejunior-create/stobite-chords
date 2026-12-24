'use strict';
(() => {
  const $ = (sel, el = document) => el.querySelector(sel);
  const $$ = (sel, el = document) => [...el.querySelectorAll(sel)];
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const enc = encodeURIComponent;

  /* ================= icons ================= */
  const ICONS = {
    music: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
    more: '<path stroke-width="3.4" d="M5 12h.01M12 12h.01M19 12h.01"/>',
    listMinus: '<path d="M11 12H3M16 6H3M16 18H3M21 12h-6"/>',
    listPlus: '<path d="M11 12H3M16 6H3M16 18H3M18 9v6M21 12h-6"/>',
    star: '<path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/>',
    sliders: '<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    play: '<path d="M7 4.5v15a1 1 0 0 0 1.5.86l12.5-7.5a1 1 0 0 0 0-1.72L8.5 3.64A1 1 0 0 0 7 4.5z"/>',
    pause: '<rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/>',
    metro: '<path d="M12 11.5 17.5 3M7.2 21h9.6a2 2 0 0 0 1.94-2.49L15.5 5.5A2 2 0 0 0 13.56 4h-3.12a2 2 0 0 0-1.94 1.5L5.26 18.5A2 2 0 0 0 7.2 21zM7 16h10"/>',
    scroll: '<path d="M12 5v14M19 12l-7 7-7-7"/>',
    share: '<path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8M16 6l-4-4-4 4M12 2v13"/>',
    edit: '<path d="M12 20h9M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    printer: '<path d="M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v8H6z"/>',
    cols: '<rect x="3" y="4" width="7.5" height="16" rx="1.5"/><rect x="13.5" y="4" width="7.5" height="16" rx="1.5"/>',
    stage: '<path d="M8 3H5a2 2 0 0 0-2 2v3M21 8V5a2 2 0 0 0-2-2h-3M3 16v3a2 2 0 0 0 2 2h3M16 21h3a2 2 0 0 0 2-2v-3"/>',
    chevL: '<path d="m15 18-6-6 6-6"/>',
    chevU: '<path d="m18 15-6-6-6 6"/>',
    chevR: '<path d="m9 18 6-6-6-6"/>',
    up: '<path d="m18 15-6-6-6 6"/>',
    down: '<path d="m6 9 6 6 6-6"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    transpose: '<path d="M7 4v16M7 4 3 8M7 4l4 4M17 20V4M17 20l-4-4M17 20l4-4"/>',
    cog: '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
    camera: '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
    image: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.09-3.09a2 2 0 0 0-2.82 0L6 21"/>',
    lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
    upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/>',
    trash: '<path d="M3 6h18M8 6V4h8v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
    copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/>',
    volume: '<path d="M11 5 6 9H2v6h4l5 4zM15.54 8.46a5 5 0 0 1 0 7.07M19.07 4.93a10 10 0 0 1 0 14.14"/>',
    mute: '<path d="M11 5 6 9H2v6h4l5 4zM22 9l-6 6M16 9l6 6"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
    help: '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3M12 17h.01"/>',
    hand: '<path d="M18 11V6a2 2 0 0 0-4 0M14 10V4a2 2 0 0 0-4 0v2M10 10.5V6a2 2 0 0 0-4 0v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/>',
    mic: '<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v3"/>',
    piano: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M8 4v10M12 4v16M16 4v10M6 14h4M14 14h4"/>',
    guitar: '<path d="m11.9 12.1 4.51-4.51M20.1 2.3a1 1 0 0 0-1.4 0l-1.11 1.1a1 1 0 0 0 0 1.4l1.1 1.1a1 1 0 0 0 1.41 0l1.1-1.1a1 1 0 0 0 0-1.4z"/><path d="M6 16h.01M10.1 11.3a3 3 0 0 0-4.25.9l-.03.06a3 3 0 0 1-2.6 1.7 2.12 2.12 0 0 0-1.5 3.62l4.99 5a2.12 2.12 0 0 0 3.62-1.5 3 3 0 0 1 1.7-2.6l.05-.03a3 3 0 0 0 .9-4.25z"/>',
  };
  const icon = (n, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n] || ''}</svg>`;

  const APP_VERSION = 82; // shown in Settings; keep in step with CACHE in sw.js

  /* ================= storage ================= */
  const LIB_KEY = 'stobite-chords:library';
  const SET_KEY = 'stobite-chords:setlists';
  const PREF_KEY = 'stobite-chords:prefs';
  const TEAM_KEY = 'stobite-chords:team';
  const ART_KEY = 'stobite-chords:artists';
  const SINGERS_KEY = 'stobite-chords:singers';

  function readJSON(key, fallback) {
    try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; } catch { return fallback; }
  }
  function writeJSON(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch { toast('Could not save on this device (storage blocked or full)'); return false; }
  }

  // The library is either personal (this device only) or a team's (synced through Supabase).
  // A team's songs are cached on the device too, so everything works offline.
  let team = readJSON(TEAM_KEY, null); // { id, name, code, role, myName }
  const spaceKey = (k) => `stobite-chords:team:${team.id}:${k}`;
  const libKey = () => (team ? spaceKey('songs') : LIB_KEY);
  const setKey = () => (team ? spaceKey('setlists') : SET_KEY);
  const syncedKey = () => spaceKey('synced');
  const sync = { client: null, channel: null, status: 'off', detail: '', timer: 0, pushing: false, again: false, members: [], userId: null, pendingRefresh: false };
  let synced = { songs: {}, sets: {}, artists: {}, singers: {} }; // what the server has: id -> { u: updated, d: deleted }

  const starterById = Object.fromEntries(STARTER_SONGS.map((s) => [s.id, s]));
  let songs = [], setlists = [], artists = [], singers = []; // singers: { id, name, top: highest comfortable note, updated }
  let trash = { songs: [], sets: [], artists: [], singers: [] }; // deleted items, kept in full so they can be restored: { item, at, sent }
  function trashKey() { return team ? spaceKey('trash') : 'stobite-chords:trash'; }
  function artistsKey() { return team ? spaceKey('artists') : ART_KEY; }
  function singersKey() { return team ? spaceKey('singers') : SINGERS_KEY; }
  function loadSpace() {
    songs = readJSON(libKey(), null);
    if (!Array.isArray(songs)) songs = team ? [] : STARTER_SONGS.map((s) => ({ ...s, tags: [...s.tags] }));
    for (const s of songs) {
      if (!Array.isArray(s.tags)) s.tags = !s.updated && starterById[s.id] ? [...starterById[s.id].tags] : [];
    }
    setlists = readJSON(setKey(), []);
    if (!Array.isArray(setlists)) setlists = [];
    synced = team ? readJSON(syncedKey(), { songs: {}, sets: {}, artists: {} }) : { songs: {}, sets: {}, artists: {} };
    if (!synced.artists) synced.artists = {};
    if (!synced.singers) synced.singers = {};
    singers = readJSON(singersKey(), []);
    if (!Array.isArray(singers)) singers = [];
    artists = readJSON(artistsKey(), []);
    if (!Array.isArray(artists)) artists = [];
    trash = readJSON(trashKey(), null) || {};
    for (const k of ['songs', 'sets', 'artists', 'singers']) if (!Array.isArray(trash[k])) trash[k] = [];
  }
  const saveTrash = () => writeJSON(trashKey(), trash);
  const trashFind = (kind, id) => trash[kind].find((t) => t.item.id === id);
  function trashPut(kind, item, sent = false, at = Date.now()) {
    trash[kind] = trash[kind].filter((t) => t.item.id !== item.id);
    trash[kind].push({ item: JSON.parse(JSON.stringify(item)), at, sent });
    if (trash[kind].length > 400) trash[kind] = trash[kind].slice(-400);
    saveTrash();
  }
  function trashTake(kind, id) {
    const t = trashFind(kind, id);
    if (t) { trash[kind] = trash[kind].filter((x) => x !== t); saveTrash(); }
    return t;
  }
  loadSpace();
  const prefs = Object.assign(
    { mode: 'numbers', part: 'keys', pictures: 'portrait', size: 20, theme: 'auto', favs: [], recent: [], metroSound: true, sort: 'title', scrollSpeed: 3 },
    readJSON(PREF_KEY, {}),
  );
  delete prefs.shift; delete prefs.defaultShift; // replaced by myKey / songKeys
  writeJSON(libKey(), songs);

  function saveLibrary() { const ok = writeJSON(libKey(), songs); scheduleSync(); return ok; }
  function saveSets() { const ok = writeJSON(setKey(), setlists); scheduleSync(); return ok; }
  function savePrefs() { writeJSON(PREF_KEY, prefs); }
  const byId = (id) => songs.find((s) => s.id === id);
  const setById = (id) => setlists.find((s) => s.id === id);
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  const isFav = (id) => prefs.favs.includes(id);

  const HUES = [258, 282, 312, 338, 8, 24, 152, 172, 196, 218];
  function hueOf(str) {
    let h = 0;
    for (const ch of String(str)) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    return HUES[h % HUES.length];
  }

  /* ================= music theory ================= */
  const NOTE_SEMI = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  const DEGREE_SEMI = { 1: 0, 2: 2, 3: 4, 4: 5, 5: 7, 6: 9, 7: 11 };
  const SEMI_DEGREE = ['1', 'b2', '2', 'b3', '3', '4', '#4', '5', 'b6', '6', 'b7', '7'];
  // Chromatic sol-fa by semitone above "do": do de re ma mi fa fi so zi la ta ti
  // The band's chromatic sol-fa, one name per semitone above "do" (editable in Settings → Chord language).
  const DEFAULT_SOLFA = ['do', 'di', 're', 'mo', 'mi', 'fa', 'fi', 'so', 'zi', 'la', 'to', 'ti'];
  const SOLFA_LABELS = ['1', '♯1 / ♭2', '2', '♯2 / ♭3', '3', '4', '♯4 / ♭5', '5', '♯5 / ♭6', '6', '♯6 / ♭7', '7'];
  const solfaOf = (semi) => (language.solfa && language.solfa[semi]) || DEFAULT_SOLFA[semi];
  const FLAT_KEYS = new Set(['F', 'Bb', 'Eb', 'Ab', 'Db', 'Gb', 'Dm', 'Gm', 'Cm', 'Fm', 'Bbm', 'Ebm']);
  const LETTERS = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];
  // The keys the band uses (minor keys from older songs still work).
  const KEYS = ['C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'];
  const TIMES = ['4/4', '3/4', '6/8', '2/4', '12/8', '9/8', '2/2'];
  const TAG_SUGGESTIONS = ['Praise', 'Worship', 'Hymn', 'Gospel', 'Communion', 'Offering', 'Altar call', 'Christmas', 'Easter', 'Kids', 'Opening', 'Closing'];

  const normAcc = (a) => (a === '♭' ? 'b' : a === '♯' ? '#' : a || '');
  const prettyAcc = (a) => (a === 'b' ? '♭' : a === '#' ? '♯' : '');
  const prettyKey = (k) => String(k || '').replace(/^([A-G])b/, '$1♭').replace(/^([A-G])#/, '$1♯');
  const prettyQual = (q) => q.replace(/b(?=\d)/g, '♭').replace(/#(?=\d)/g, '♯');

  /** Words and symbols people type -> one spelling: "flat6"/"6flat"/"♭6" -> b6, "aug" -> +, "dim" -> °. */
  function normTok(t) {
    return String(t)
      .replace(/flat/gi, 'b').replace(/sharp/gi, '#').replace(/♭/g, 'b').replace(/♯/g, '#')
      .replace(/half-?dim(?:inished)?/gi, 'ø')
      .replace(/aug(?:mented|ment)?/gi, '+')
      .replace(/dim(?:inished)?/gi, '°')
      .replace(/-?maj(?:or)?/gi, 'maj').replace(/-?min(?:or)?/gi, 'min') // 3Maj, 3major, 3-maj, 6minor
      .replace(/-?sus(?:pended|p)?/gi, 'sus'); // Sus4, SUS, 5-sus4
  }
  /** Turn typed words into symbols inside a chord, keeping everything else as written. */
  const symbolizeTok = (t) => String(t).replace(/flat/gi, '♭').replace(/sharp/gi, '♯');

  const QUAL_RE = /^(?:maj|min|m|M|Δ|sus|add|no|°|ø|\+|-|[b#](?=\d)|\d|\(|\)|,)*$/;
  // Accidental may come before (b6, #4) or after the number (6b, 5#); "7b9" keeps b9 as an extension.
  const NUM_RE = /^([b#]?)([1-7])([b#](?!\d))?([^/]*?)(?:\/([b#]?)([1-7])([b#](?!\d))?)?$/;
  const LET_RE = /^([A-G])([b#]?)([^/]*?)(?:\/([A-G])([b#]?))?$/;

  /** Bass written first: in 5#/3maj the "maj" belongs to the 3, so it's 3maj with 5# in the bass -> "3maj/5#". Otherwise null. */
  function bassFirst(n) {
    const m = /^([b#]?[1-7][b#]?)\/([b#]?[1-7](?:[b#](?!\d))?)([^/]+)$/.exec(n) || /^([A-G][b#]?)\/([A-G][b#]?)([^/]+)$/.exec(n);
    return m && QUAL_RE.test(m[3]) ? `${m[2]}${m[3]}/${m[1]}` : null;
  }
  function parseNum(tok) {
    const n = normTok(tok), m = NUM_RE.exec(bassFirst(n) || n);
    if (!m || !QUAL_RE.test(m[4])) return null;
    return {
      acc: m[1] || m[3] || '', post: !m[1] && !!m[3], deg: +m[2], qual: m[4],
      bass: m[6] ? { acc: m[5] || m[7] || '', post: !m[5] && !!m[7], deg: +m[6] } : null,
    };
  }
  const noteSemi = (letter, acc) => (NOTE_SEMI[letter] + (acc === '#' ? 1 : acc === 'b' ? -1 : 0) + 12) % 12;
  function parseLetter(tok) {
    const n = normTok(tok), m = LET_RE.exec(bassFirst(n) || n);
    if (!m || !QUAL_RE.test(m[3])) return null;
    return { root: noteSemi(m[1], m[2]), qual: m[3], bass: m[4] ? noteSemi(m[4], m[5]) : null };
  }
  function keyInfo(key) {
    const m = /^([A-G])([b#♭♯]?)(m?)$/.exec(String(key || '').trim());
    if (!m) return null;
    const acc = normAcc(m[2]);
    return { semi: noteSemi(m[1], acc), letter: LETTERS.indexOf(m[1]), minor: !!m[3], flat: acc === 'b' || FLAT_KEYS.has(m[1] + acc + m[3]) };
  }
  const numSemi = (acc, deg) => (DEGREE_SEMI[deg] + (acc === '#' ? 1 : acc === 'b' ? -1 : 0) + 12) % 12;

  /** "Em" in key G -> "6m", "C/E" in C -> "1/3" */
  function letterToNumber(tok, key) {
    const p = parseLetter(tok), k = keyInfo(key);
    if (!p || !k) return tok;
    const deg = (s) => SEMI_DEGREE[(s - k.semi + 12) % 12];
    return deg(p.root) + p.qual + (p.bass != null ? '/' + deg(p.bass) : '');
  }

  const ACC_SIGN = { '-2': '𝄫', '-1': '♭', 0: '', 1: '♯', 2: '𝄪' };
  /** Spell scale degree (with accidental) in a key using the right letter: 3 in C♯ is E♯, ♭7 in C is B♭. */
  function spellRoot(acc, deg, k) {
    const letter = LETTERS[(k.letter + deg - 1) % 7];
    const semi = (k.semi + numSemi(acc, deg)) % 12;
    const diff = ((semi - NOTE_SEMI[letter] + 18) % 12) - 6;
    return { name: letter + (ACC_SIGN[diff] ?? ''), semi, letter: LETTERS.indexOf(letter) };
  }

  /* ---------- the band's chord language ---------- */
  const LANG_KEY = 'stobite-chords:language';
  // [id, label, quality as written in a chord]
  const QUALITIES = [
    ['maj', 'Major', ''], ['min', 'Minor', 'm'], ['dim', 'Diminished', '°'], ['aug', 'Augmented', '+'],
    ['min#5', 'Minor ♯5', 'm#5'], ['sus4', 'Sus 4', 'sus4'], ['sus2', 'Sus 2', 'sus2'],
    ['7', 'Dominant 7', '7'], ['maj7', 'Major 7', 'maj7'], ['m7', 'Minor 7', 'm7'], ['dim7', 'Diminished 7', '°7'],
  ];
  const QCODE = Object.fromEntries(QUALITIES.map((q) => [q[0], q[2]]));
  const DEFAULT_LANGUAGE = {
    plain: { 1: 'maj', 2: 'min', 3: 'min', 4: 'maj', 5: 'maj', 6: 'min', 7: 'dim' },
    custom: [
      { name: '4m', root: '4', quality: 'min' },
      { name: '1#', root: '6', quality: 'maj' },
      { name: '4#', root: '2', quality: 'maj' },
      { name: '5#', root: '3', quality: 'maj' },
      { name: '6#', root: '2', quality: 'min#5' },
    ],
    solfa: DEFAULT_SOLFA.slice(),
    updated: 0,
  };
  let language = readJSON(LANG_KEY, null) || JSON.parse(JSON.stringify(DEFAULT_LANGUAGE));
  const customFor = (main) => language.custom.find((c) => c.name && normTok(c.name) === main);
  const sameQual = (a, b) => normTok(a).replace(/^(min|-)/, 'm') === normTok(b).replace(/^(min|-)/, 'm');

  function splitBass(n) {
    const i = n.lastIndexOf('/');
    if (i > 0) {
      const b = /^([b#]?)([1-7])([b#]?)$/.exec(n.slice(i + 1));
      if (b) return [n.slice(0, i), { acc: b[1] || b[3] || '', post: !b[1] && !!b[3], deg: +b[2] }];
    }
    return [n, null];
  }

  /**
   * Read a chord the way the band speaks it. Plain 2, 3, 6 are minor; special names like 1# or 6#
   * come from the language settings. Returns { acc, deg, qual (real quality), shown (quality to print), label, custom, bass }.
   */
  function resolveChord(tok, songKey) {
    const turned = /^[b#]?[1-7]/.test(normTok(tok)) && bassFirst(normTok(tok));
    if (turned) { const r = resolveChord(turned, songKey); return r && { ...r, bassFirst: true }; } // shown the way it was typed
    let n = normTok(tok);
    if (!/^[b#]?[1-7]/.test(n)) {
      if (!parseLetter(n) || !keyInfo(songKey)) return null;
      n = letterToNumber(n, songKey);
    }
    const [main, bass] = splitBass(n);
    const c = customFor(main);
    if (c) {
      const r = /^([b#]?)([1-7])$/.exec(normTok(c.root));
      if (r) return { acc: r[1], post: false, deg: +r[2], qual: QCODE[c.quality] ?? '', shown: '', label: c.name, solfa: (c.solfa || '').trim(), custom: true, bass };
    }
    const sus = /^([1-7][b#])(sus[24]?)$/.exec(main), sc = sus && customFor(sus[1]); // 4♯sus4: the band's 4♯, suspended
    const sr = sc && /^([b#]?)([1-7])$/.exec(normTok(sc.root));
    if (sr) return { acc: sr[1], post: false, deg: +sr[2], qual: sus[2], shown: sus[2], label: sc.name, solfa: (sc.solfa || '').trim(), custom: true, bass };
    const p = parseNum(main);
    if (!p) return null;
    const implied = p.acc ? '' : (QCODE[language.plain[p.deg]] ?? '');
    let qual = p.qual, shown = p.qual;
    if (!qual) qual = implied;
    else if (!p.acc && sameQual(qual, implied)) shown = '';
    return { acc: p.acc, post: p.post, deg: p.deg, qual, shown, label: null, custom: false, bass: bass || p.bass };
  }

  function degName(acc, deg, post, mode, key) {
    if (mode === 'solfa') return solfaOf(numSemi(acc, deg));
    if (mode === 'letters') { const k = keyInfo(key); if (k) return spellRoot(acc, deg, k).name; }
    return post ? deg + prettyAcc(acc) : prettyAcc(acc) + deg;
  }
  const prettyName = (label) => normTok(label).replace(/b(?=\d)|(?<=\d)b/g, '♭').replace(/#/g, '♯');

  /** One chord token -> display HTML for the current mode (numbers / solfa / letters) and part (keys / bass). */
  function chordHTML(tok, o) {
    const r = resolveChord(tok, o.songKey);
    if (!r) return esc(tok);
    if (r.bassFirst && o.part !== 'bass' && o.mode !== 'letters') {
      const turned = bassFirst(normTok(tok));
      return esc(degName(r.bass.acc, r.bass.deg, r.bass.post, o.mode, o.viewKey)) + '/' + chordHTML(turned.slice(0, turned.lastIndexOf('/')), o);
    }
    if (o.part === 'bass') {
      const b = r.bass || r;
      return esc(degName(b.acc, b.deg, b.post, o.mode, o.viewKey));
    }
    const bassHTML = r.bass ? '/' + esc(degName(r.bass.acc, r.bass.deg, r.bass.post, o.mode, o.viewKey)) : '';
    const q = (x) => (x ? `<span class="q">${esc(prettyQual(x))}</span>` : '');
    if (o.mode === 'letters') return esc(degName(r.acc, r.deg, false, 'letters', o.viewKey)) + q(r.qual) + bassHTML;
    if (r.custom) {
      if (o.mode === 'solfa' && r.solfa) return esc(r.solfa) + q(r.shown) + bassHTML;
      if (o.mode === 'solfa') {
        const m = /^([b#]?)([1-7])(.*)$/.exec(normTok(r.label));
        if (m) return esc(degName(m[1], +m[2], false, 'solfa')) + q(m[3].replace(/#/g, '♯').replace(/^b$/, '♭')) + q(r.shown) + bassHTML;
      }
      return esc(prettyName(r.label)) + q(r.shown) + bassHTML;
    }
    return esc(degName(r.acc, r.deg, r.post, o.mode, o.viewKey)) + q(r.shown) + bassHTML;
  }
  /** Clickable chord: tapping it opens the note spelling. */
  const oneChordBtn = (tok, o) => (resolveChord(tok, o.songKey) ? `<span class="ch" data-ch="${esc(tok)}">${chordHTML(tok, o)}</span>` : esc(tok));
  /** A quick run of chords written with dashes, e.g. 1-2-3: each one is its own chord (not "1" with "-2-3" as its type). */
  function runParts(tok) {
    const parts = String(tok).split(/[-–]/);
    return parts.length > 1 && parts.every((p) => p && resolveChord(p)) ? parts : null;
  }
  const chordBtn = (tok, o) => {
    const parts = runParts(tok);
    return parts ? `<span class="run">${parts.map((p) => oneChordBtn(p, o)).join('<i>-</i>')}</span>` : oneChordBtn(tok, o);
  };

  /* ================= chord spelling ================= */
  /** Chord quality -> chord tones as {semi above root, letter step above root, label}. */
  function chordTones(q) {
    let s = normTok(q).replace(/[()\s,]/g, '');
    let third = { semi: 4, step: 2, label: '3' }, fifth = { semi: 7, step: 4, label: '5' }, seventh = null, power = false;
    const ext = [];
    const eat = (re) => { const m = re.exec(s); if (m) s = s.slice(m[0].length); return m; };
    const tone = (n, acc = '') => {
      const base = { 2: [2, 1], 4: [5, 3], 6: [9, 5], 9: [14, 1], 11: [17, 3], 13: [21, 5] }[n];
      if (!base) return null;
      return { semi: base[0] + (acc === '#' ? 1 : acc === 'b' ? -1 : 0), step: base[1], label: prettyAcc(acc) + n };
    };
    const upper = (n) => { if (n >= 9) ext.push(tone(9)); if (n === 11) ext.push(tone(11)); if (n === 13) ext.push(tone(13)); };
    let m;
    if (eat(/^ø7?/)) { third = { semi: 3, step: 2, label: '♭3' }; fifth = { semi: 6, step: 4, label: '♭5' }; seventh = { semi: 10, step: 6, label: '♭7' }; }
    else if (eat(/^°/)) { third = { semi: 3, step: 2, label: '♭3' }; fifth = { semi: 6, step: 4, label: '♭5' }; if (eat(/^7/)) seventh = { semi: 9, step: 6, label: '𝄫7' }; }
    else if (eat(/^\+/)) { fifth = { semi: 8, step: 4, label: '♯5' }; }
    else if ((m = eat(/^(?:maj|M|Δ)(13|11|9|7)?/))) { if (m[1]) { seventh = { semi: 11, step: 6, label: '7' }; upper(+m[1]); } }
    else if (eat(/^(?:min|m|-)/)) { third = { semi: 3, step: 2, label: '♭3' }; }
    if (!seventh && (m = eat(/^(?:maj|M|Δ)(13|11|9|7)/))) { seventh = { semi: 11, step: 6, label: '7' }; upper(+m[1]); }
    else if (!seventh && (m = eat(/^(13|11|9|7)/))) { seventh = { semi: 10, step: 6, label: '♭7' }; upper(+m[1]); }
    else if ((m = eat(/^6(?:\/?9)?/))) { ext.push(tone(6)); if (m[0].includes('9')) ext.push(tone(9)); }
    else if (eat(/^5$/)) power = true;
    else if (eat(/^2(?!\d)/)) ext.push(tone(2));
    let guard = 0;
    while (s && guard++ < 20) {
      if (eat(/^sus2/)) { third = { semi: 2, step: 1, label: '2' }; continue; }
      if (eat(/^sus4?/)) { third = { semi: 5, step: 3, label: '4' }; continue; }
      if (eat(/^\+/)) { fifth = { semi: 8, step: 4, label: '♯5' }; continue; }
      if ((m = eat(/^(?:maj|M|Δ)7/))) { seventh = { semi: 11, step: 6, label: '7' }; continue; }
      if ((m = eat(/^add([b#]?)(\d+)/))) { const t = tone(+m[2], m[1]); if (t) ext.push(t); continue; }
      if ((m = eat(/^([b#])(\d+)/))) {
        const n = +m[2];
        if (n === 5) fifth = { semi: m[1] === 'b' ? 6 : 8, step: 4, label: prettyAcc(m[1]) + '5' };
        else { const t = tone(n, m[1]); if (t) ext.push(t); }
        continue;
      }
      if ((m = eat(/^(\d+)/))) {
        const n = +m[1];
        if (n === 7 && !seventh) seventh = { semi: 10, step: 6, label: '♭7' };
        else { const t = tone(n); if (t) ext.push(t); }
        continue;
      }
      s = s.slice(1);
    }
    const out = [{ semi: 0, step: 0, label: '1' }];
    if (!power) out.push(third);
    out.push(fifth);
    if (seventh) out.push(seventh);
    for (const e of ext) if (e && !out.some((x) => x.semi % 12 === e.semi % 12)) out.push(e);
    return out;
  }

  function qualityName(q) {
    const n = normTok(q).replace(/[()\s]/g, '');
    const names = {
      '': 'major', m: 'minor', min: 'minor', '-': 'minor', '°': 'diminished', '+': 'augmented', ø: 'half-diminished', ø7: 'half-diminished',
      m7b5: 'half-diminished', 7: 'dominant 7th', m7: 'minor 7th', maj7: 'major 7th', M7: 'major 7th', '°7': 'diminished 7th',
      sus: 'suspended 4th', sus4: 'suspended 4th', sus2: 'suspended 2nd', 5: 'power chord', 6: 'major 6th', m6: 'minor 6th',
      9: 'dominant 9th', m9: 'minor 9th', maj9: 'major 9th', add9: 'add 9', 2: 'add 2', '7sus4': '7 suspended 4th',
      'm#5': 'minor ♯5', M: 'major', maj: 'major',
    };
    return names[n] || names[n.replace(/^min/, 'm')] || prettyQual(n);
  }

  /** Notes of a chord built on a degree of a key, spelled with the right letters. */
  function chordNotes(acc, deg, qual, k) {
    const root = spellRoot(acc, deg, k);
    return chordTones(qual).map((t) => {
      const letter = LETTERS[(root.letter + t.step) % 7];
      const target = (root.semi + t.semi) % 12;
      const diff = ((target - NOTE_SEMI[letter] + 18) % 12) - 6;
      return { name: letter + (ACC_SIGN[diff] ?? ''), semi: target, interval: t.semi };
    });
  }

  /** Spell a chord in a key: its real name (e.g. "D major") and its notes as letters. */
  function spellChord(tok, songKey, viewKey) {
    const r = resolveChord(tok, songKey);
    const k = keyInfo(viewKey) || keyInfo(songKey) || keyInfo('C');
    if (!r) return null;
    const root = spellRoot(r.acc, r.deg, k);
    const notes = chordNotes(r.acc, r.deg, r.qual, k);
    let bass = null;
    if (r.bass) {
      const b = spellRoot(r.bass.acc, r.bass.deg, k);
      const inChord = notes.find((n) => n.semi === b.semi);
      bass = { name: inChord ? inChord.name : b.name, semi: b.semi };
    }
    return { r, key: k, rootName: root.name, rootSemi: root.semi, name: `${root.name} ${qualityName(r.qual)}`, notes, bass };
  }

  /** Small piano with the chord's notes lit up (bass note in its own colour, an octave below). */
  function pianoSVG(sp) {
    const lit = new Map();
    const start = sp.bass ? 12 : 0;
    if (sp.bass) lit.set(sp.bass.semi, 'bass');
    sp.notes.forEach((n, i) => {
      let abs = start + sp.rootSemi + (n.interval % 12);
      if (i > 0 && abs <= start + sp.rootSemi) abs += 12;
      if (!lit.has(abs)) lit.set(abs, i === 0 ? 'root' : 'tone');
    });
    const maxAbs = Math.max(...lit.keys());
    const octaves = Math.max(2, Math.ceil((maxAbs + 1) / 12));
    const WHITE = [0, 2, 4, 5, 7, 9, 11], BLACK = { 1: 0, 3: 1, 6: 3, 8: 4, 10: 5 };
    const ww = 24, wh = 96, bw = 15, bh = 60, W = ww * 7 * octaves;
    let whites = '', blacks = '';
    for (let o = 0; o < octaves; o++) {
      WHITE.forEach((sm, i) => {
        const abs = o * 12 + sm, c = lit.get(abs), x = (o * 7 + i) * ww;
        whites += `<rect x="${x + 0.5}" y="0.5" width="${ww - 1}" height="${wh}" rx="4" class="pk w ${c || ''}"/>`;
        if (c) whites += `<circle cx="${x + ww / 2}" cy="${wh - 14}" r="5" class="pd ${c}"/>`;
      });
      for (const [sm, i] of Object.entries(BLACK)) {
        const abs = o * 12 + +sm, c = lit.get(abs), x = (o * 7 + i + 1) * ww - bw / 2;
        blacks += `<rect x="${x}" y="0.5" width="${bw}" height="${bh}" rx="3" class="pk b ${c || ''}"/>`;
      }
    }
    return `<svg class="piano" viewBox="0 0 ${W + 1} ${wh + 1}" role="img" aria-label="Piano showing ${esc(sp.notes.map((n) => n.name).join(', '))}">${whites}${blacks}</svg>`;
  }

  /* ================= chart parsing ================= */
  const SECTION_RE = /^\s*(?:\{\s*(.+?)\s*\}|((?:verse|chorus|pre[- ]?chorus|post[- ]?chorus|bridge|intro|outro|tag|ending|interlude|refrain|coda|vamp|instrumental|hook|turnaround|breakdown)(?:\s*\d+)?(?:\s*\(.*\))?)\s*:?|<\s*([^<>]+?)\s*>)\s*$/i;
  const FILLER_RE = /^(?:\|+|-|\/|%|[x×]\d+|\([x×]\d+\)|N\.?C\.?|↩\w*|@\w*)$/iu;
  // "Go back" arrows: @ at the end of a line marks where to go back to, ↩ at the end of a line is where the arrow starts
  // "Go back" arrows: @A at the end of a line marks where to go back to, ↩A at the end of a line is where the arrow starts (letter optional).
  // x2 / (x2) / ×2 at the end of a line shows as a small tag.
  const JUMP_END = /(^|[\s\]])(↩|@)(\w*)\s*$/u, TIMES_END = /(^|[\s\]])\(?[x×](\d{1,2})\)?\s*$/iu;
  function splitJumps(line) {
    const marks = [];
    let times = '', m, go = true;
    while (go) {
      go = false;
      if ((m = JUMP_END.exec(line))) { marks.unshift(m[2] + m[3]); line = line.slice(0, m.index + m[1].length).replace(/\s+$/, ''); go = true; }
      else if (!times && (m = TIMES_END.exec(line)) && line.slice(0, m.index).trim()) { times = m[2]; line = line.slice(0, m.index + m[1].length).replace(/\s+$/, ''); go = true; }
    }
    return { line, marks, times };
  }
  const isChordTok = (t) => !!(parseNum(t) || parseLetter(t) || customFor(splitBass(normTok(t))[0]));

  function isChordLine(line) {
    if (!line || line.includes('[') || !line.trim()) return false;
    const toks = line.trim().split(/\s+/);
    return toks.some(isChordTok) && toks.every((t) => isChordTok(t) || FILLER_RE.test(t));
  }

  /** Chords typed on their own line above the lyric -> inline [chord] markers at the same columns. */
  function mergeChordLine(chordLine, lyric) {
    const toks = [];
    chordLine.replace(/\S+/g, (t, i) => { if (isChordTok(t)) toks.push({ t, i }); return t; });
    const len = lyric.trimEnd().length;
    let out = lyric.trimEnd();
    const inside = toks.filter((x) => x.i < len), beyond = toks.filter((x) => x.i >= len);
    for (let j = inside.length - 1; j >= 0; j--) out = out.slice(0, inside[j].i) + `[${inside[j].t}]` + out.slice(inside[j].i);
    for (const x of beyond) out += ` [${x.t}]`;
    const cj = splitJumps(chordLine.trimEnd()), oj = splitJumps(out); // an arrow mark or x2 typed on the chord line stays with the line
    if (cj.times && !oj.times) out += ` x${cj.times}`;
    if (cj.marks.length && !oj.marks.length) out += ' ' + cj.marks.join(' ');
    return out;
  }

  /** Chord types that ended up beside their chord: [5]sus4, [5 sus4], "5 sus4" above the words, or [sus4] alone (= the chord before it, suspended). */
  function tidyChords(line) {
    if (!/sus|maj|min|add9/i.test(line)) return line;
    if (!line.includes('[')) {
      const l = line.replace(/(\S) (sus[24]?|maj(?:or|7)?|min(?:or|7)?|add9)(?=\s|$)/gi, '$1$2 ');
      return isChordLine(l) ? l : line;
    }
    let root = '';
    return line
      .replace(/\[([^\]]*)\]/g, (m, c) => `[${c.replace(/(\S)\s+(?=(?:sus[24]?|maj(?:or|7)?|min(?:or|7)?|add9)(?:[\s/]|$))/gi, '$1')}]`)
      // careful here, lyrics follow: "sus" only with its number, "maj" / "min" never as the start of a word (majesty, mine)
      .replace(/\[([^\]]+)\] ?([Ss]us[24]|SUS[24]|[Mm]aj7|[Mm]in7|[Aa]dd9|(?:[Mm]aj|[Mm]in)(?![\p{Ll}'’]))(?!\d)/gu, (m, c, q) => (isChordTok(c.trim().split(/\s+/).pop()) ? `[${c.trim()}${q}]` : m))
      .replace(/\[([^\]]*)\]/g, (m, c) => {
        if (/^\s*sus[24]?\s*$/i.test(c) && root) return `[${root}${c.trim()}]`;
        const r = /^(?:[b#♭♯]?[1-7]|[A-G])[b#♭♯]?/.exec(c.trim().split(/[\s–-]+/).pop());
        if (r) root = r[0];
        return m;
      });
  }

  function toInlineLines(text) {
    const src = String(text || '').replace(/\r/g, '').replace(/\t/g, '    ').split('\n').map(tidyChords);
    const out = [];
    for (let i = 0; i < src.length; i++) {
      const line = src[i];
      if (isChordLine(line)) {
        const next = src[i + 1];
        if (next != null && next.trim() && !isChordLine(next) && !SECTION_RE.test(next) && !next.includes('[') && !next.trim().startsWith('#')) {
          out.push(mergeChordLine(line, next));
          i++;
        } else {
          out.push(line.trim().split(/\s+/).map((t) => (isChordTok(t) ? `[${t}]` : t)).join(' '));
        }
        continue;
      }
      out.push(line);
    }
    return out;
  }

  function parseInline(line) {
    const segs = [], re = /\[([^\]]*)\]/g;
    let last = 0, chord = null, m;
    while ((m = re.exec(line))) {
      const text = line.slice(last, m.index);
      if (chord !== null || text) segs.push({ chord, text });
      chord = m[1].trim();
      last = re.lastIndex;
    }
    segs.push({ chord, text: line.slice(last) });
    return segs;
  }

  const sectionKnown = (name) => /verse|chorus|hook|bridge|refrain|pre-?chorus/i.test(name);
  function sectionKind(name) {
    const n = name.toLowerCase();
    if (/pre[- ]?chorus/.test(n)) return 'pre';
    if (/refrain/.test(n)) return 'refrain';
    if (/chorus|hook/.test(n)) return 'chorus';
    if (/bridge/.test(n)) return 'bridge';
    if (/verse/.test(n)) return 'verse';
    return 'other';
  }

  function renderLine(line, o) {
    if (!line.trim()) return '<div class="gap"></div>';
    if (line.trim().startsWith('#')) return `<div class="note">${esc(line.trim().replace(/^#+\s*/, ''))}</div>`;
    const sj = splitJumps(line);
    line = sj.line;
    const times = sj.times ? `<span class="times">x${sj.times}</span>` : '';
    const jump = times + (o.part === 'lyrics' ? '' : sj.marks.map((k) => `<span class="${k[0] === '@' ? 'jh' : 'jb'}" data-j="${esc(k.slice(1).toUpperCase())}"></span>`).join(''));
    if (!line.trim()) return jump ? `<div class="ln only">${jump}</div>` : '';
    const segs = parseInline(line);
    if (o.part === 'lyrics') {
      const t = segs.map((s) => s.text).join('').replace(/\s+/g, ' ').trim();
      return t ? `<div class="plain">${esc(t)}${times}</div>` : '';
    }
    if (!segs.some((s) => s.chord !== null)) return `<div class="plain">${esc(line)}${jump}</div>`;
    const hasText = segs.some((s) => s.text.trim());
    // Pieces of one word ("a" + chord + "bove") are held together, so a long line never breaks inside a word.
    const words = [];
    for (const s of segs) {
      // First word sits under the chord; the rest become separate pieces so long lines wrap on phones.
      (s.text.match(/^\S*\s*|\S+\s*/g) || ['']).forEach((w, k) => {
        const c = k === 0 && s.chord !== null
          ? `<span class="c">${s.chord.split(/\s+/).map((t) => chordBtn(t, o)).join(' ')}</span>` : '';
        const last = words[words.length - 1], piece = `<span class="sg">${c}<span class="l">${esc(w)}</span></span>`;
        if (last && /\S$/.test(last.text) && /^\S/.test(w)) { last.html += piece; last.text = w; last.n++; }
        else words.push({ html: piece, text: w, n: 1 });
      });
    }
    return `<div class="ln${hasText ? '' : ' only'}">${words.map((w) => (w.n > 1 ? `<span class="wd">${w.html}</span>` : w.html)).join('')}${jump}</div>`;
  }

  function renderChart(text, o) {
    const blocks = [];
    let cur = { name: null, lines: [] };
    for (const raw of toInlineLines(text)) {
      const line = raw.replace(/\s+$/, '');
      const sec = line.trim() && SECTION_RE.exec(line);
      if (sec) { blocks.push(cur); cur = { name: sec[1] || sec[2] || sec[3], own: !!sec[3] && !sectionKnown(sec[3]), lines: [] }; continue; }
      cur.lines.push(line);
    }
    blocks.push(cur);
    let html = '';
    for (const b of blocks) {
      while (b.lines.length && !b.lines[0].trim()) b.lines.shift();
      while (b.lines.length && !b.lines[b.lines.length - 1].trim()) b.lines.pop();
      if (!b.name && !b.lines.length) continue;
      html += `<section class="blk k-${b.name ? (b.own ? 'own' : sectionKind(b.name)) : 'none'}"${b.own ? ` style="--k:hsl(${hueOf(b.name)} 68% 52%)"` : ''}>`;
      if (b.name) html += `<div class="blk-label">${esc(b.name)}</div>`;
      for (const line of b.lines) html += renderLine(line, o);
      html += '</section>';
    }
    return html;
  }

  /** Curvy "go back" arrows down the left: from the start of each ↩A line to the start of the @A line (no letter: the @ above it in that part, or the part's top). */
  function drawJumps(box) {
    box.querySelector(':scope > svg.jump')?.remove();
    const marks = [...box.querySelectorAll('.jh, .jb')];
    if (!marks.some((m) => m.classList.contains('jb'))) return;
    const br = box.getBoundingClientRect();
    if (!br.width || !box.offsetWidth) return;
    const sc = br.width / box.offsetWidth;
    if (getComputedStyle(box).position === 'static') box.style.position = 'relative';
    const lineOf = (el) => el.closest('.ln, .plain, .blk-label') || el;
    const pos = (el) => { const r = el.getBoundingClientRect(), l = lineOf(el).getBoundingClientRect(); return { x: (l.left - br.left) / sc, y: ((r.top + r.bottom) / 2 - br.top) / sc }; };
    let d = '', heads = '', n = 0;
    marks.forEach((m, i) => {
      if (!m.classList.contains('jb')) return;
      const lab = m.dataset.j || '', blk = m.closest('.blk');
      const ok = (t) => t.classList.contains('jh') && (t.dataset.j || '') === lab && (lab || t.closest('.blk') === blk);
      let t = null;
      for (let k = i - 1; k >= 0 && !t; k--) if (ok(marks[k])) t = marks[k];
      if (!t && lab) t = marks.find(ok);
      if (!t && !lab) t = blk.querySelector(':scope > .blk-label') || blk.querySelector(':scope > .ln, :scope > .plain');
      if (!t || lineOf(t) === lineOf(m)) return;
      const a = pos(m), z = pos(t);
      if (Math.abs(a.x - z.x) > 60 || Math.abs(a.y - z.y) < 4) return; // in another column: no arrow
      const xs = a.x - 5, xe = z.x - 4, gx = Math.max(-30, Math.min(xs, xe) - 44 - (n++ % 3) * 9);
      d += `M${xs} ${a.y} C${gx} ${a.y} ${gx} ${z.y} ${xe - 7} ${z.y} `;
      heads += `<path d="M${xe} ${z.y} L${xe - 9} ${z.y - 5} L${xe - 9} ${z.y + 5} Z"/>`;
    });
    if (d) box.insertAdjacentHTML('beforeend', `<svg class="jump" aria-hidden="true"><path class="jl" d="${d}"/>${heads}</svg>`);
  }
  const jumpSeen = new WeakSet();
  let jumpQueued = false;
  function redrawJumps() {
    if (jumpQueued) return;
    jumpQueued = true;
    setTimeout(() => { // a timer, not a frame callback: still runs when the page is in the background
      jumpQueued = false;
      new Set([...document.querySelectorAll('.blk')].map((b) => b.parentElement)).forEach((b) => {
        if (!b || !b.querySelector('.jb')) { b?.querySelector(':scope > svg.jump')?.remove(); return; }
        if (!jumpSeen.has(b)) { jumpSeen.add(b); jumpRO.observe(b); }
        drawJumps(b);
      });
    }, 0);
  }
  const jumpRO = new ResizeObserver(redrawJumps);
  const onlyArrows = (n) => n.nodeType === 1 && n.matches('svg.jump');
  new MutationObserver((list) => {
    if (list.every((r) => r.type === 'childList' && [...r.addedNodes, ...r.removedNodes].every(onlyArrows))) return;
    redrawJumps();
  }).observe(document.body, { childList: true, subtree: true });
  addEventListener('resize', redrawJumps);
  document.fonts?.ready.then(redrawJumps);

  function chordsUsed(text, o) {
    const seen = new Set(), out = [];
    for (const line of toInlineLines(text)) {
      line.replace(/\[([^\]]*)\]/g, (m, c) => {
        for (const t of c.trim().split(/\s+/).flatMap((x) => runParts(x) || [x])) {
          if (!isChordTok(t)) continue;
          const h = chordHTML(t, o);
          if (!seen.has(h)) { seen.add(h); out.push(`<b class="ch" data-ch="${esc(t)}">${h}</b>`); }
        }
        return m;
      });
    }
    return out;
  }

  /** On save: letter chords (G, C/E, Em) become numbers in the song's key, keeping chord-line columns. */
  function convertLetters(text, key) {
    let changed = 0;
    const conv = (t) => {
      if (!parseNum(t) && parseLetter(t) && keyInfo(key)) { changed++; return letterToNumber(symbolizeTok(t), key); }
      return isChordTok(t) ? symbolizeTok(t) : t;
    };
    const out = String(text).split('\n').map(tidyChords).map((line) => {
      if (isChordLine(line)) {
        let res = '';
        line.replace(/\S+/g, (t, i) => {
          const col = res.length ? Math.max(i, res.length + 1) : i;
          res = res.padEnd(col, ' ') + conv(t);
          return t;
        });
        return res;
      }
      return line.replace(/\[([^\]]+)\]/g, (m, t) => '[' + t.trim().split(/\s+/).map(conv).join(' ') + ']');
    }).join('\n');
    return { text: out, changed };
  }

  const stripChords = (t) => String(t || '').replace(/\[[^\]]*\]/g, '');

  /** Settings button: throw away the saved copy of the app and load the newest one. Songs and settings are kept. */
  async function forceUpdate(e) {
    const b = e?.currentTarget;
    if (!navigator.onLine) { toast('You need the internet to get the newest version.'); return; }
    if (b) { b.disabled = true; b.textContent = 'Getting the newest version…'; }
    try {
      const src = await (await fetch(`app.js?fresh=${Date.now()}`, { cache: 'no-store' })).text();
      const v = +(/APP_VERSION = (\d+)/.exec(src) || [])[1];
      for (const r of (await navigator.serviceWorker?.getRegistrations?.()) || []) await r.unregister();
      for (const k of await caches.keys()) if (k.startsWith('stobite-chords')) await caches.delete(k);
      await Promise.all(['./', 'index.html', 'app.js', 'styles.css', 'sw.js', 'songs.js', 'config.js'].map((f) => fetch(f, { cache: 'reload' }).catch(() => {})));
      toast(v > APP_VERSION ? `Updating to version ${v}…` : `You have the newest version (${APP_VERSION}). Reloading…`);
      setTimeout(() => location.reload(), 700);
    } catch {
      toast('Couldn’t reach the internet. Try again in a moment.');
      if (b) { b.disabled = false; b.textContent = 'Get the newest version'; }
    }
  }

  /* ================= shell ================= */
  const state = { part: prefs.part, route: null, query: '', tag: null, selecting: false, selected: new Set(), visible: [], song: null, set: null, setIdx: 0, viewKey: null, viewKeyFor: null, scrollMode: false, wake: null };

  $('#app').innerHTML = `
    <aside class="side" id="side"></aside>
    <main class="main" id="main"></main>
    <nav class="tabs" id="tabs"></nav>`;
  const main = $('#main');
  const dock = document.createElement('div');
  dock.className = 'dock';
  dock.id = 'dock';
  document.body.append(dock);

  const cogBtn = () => `<a class="btn ghost icon-only cog" href="#/settings" title="Settings" aria-label="Settings">${icon('cog')}</a>`; // phones: Settings lives top right
  const NAV = [
    { key: 'songs', href: '#/', icon: 'music', label: 'Songs' },
    { key: 'artists', href: '#/artists', icon: 'users', label: 'Artists' },
    { key: 'sets', href: '#/sets', icon: 'list', label: 'Setlists' },
    { key: 'singers', href: '#/singers', icon: 'mic', label: 'Singers' },
    { key: 'settings', href: '#/settings', icon: 'sliders', label: 'Settings' },
  ];

  function navKey(r) {
    if (r.name === 'singers' || r.name === 'singer') return 'singers';
    if (r.name === 'artists' || r.name === 'artist') return 'artists';
    if (r.name === 'sets' || r.name === 'set' || (r.name === 'song' && r.setId)) return 'sets';
    if (r.name === 'settings' || r.name === 'language' || r.name === 'audit') return 'settings';
    return 'songs';
  }

  function renderNav() {
    const active = navKey(state.route);
    const counts = { songs: songs.length, artists: artists.length, sets: setlists.length, singers: singers.length };
    const recentSets = [...setlists].sort(bySetDate).slice(0, 6);
    $('#side').innerHTML = `
      <a class="brand" href="#/"><span class="logo"><img src="icon.svg" alt=""></span><span>Stobite Chords<small>Chord charts for worship</small></span></a>
      <a class="btn primary new" href="#/new">${icon('plus')}New song</a>
      <nav class="nav">${NAV.map((n) => `<a href="${n.href}" class="${n.key === active ? 'on' : ''}">${icon(n.icon)}${n.label}${counts[n.key] != null ? `<span class="n">${counts[n.key]}</span>` : ''}</a>`).join('')}</nav>
      ${recentSets.length ? `<div class="side-h">Setlists</div><div class="side-sets">${recentSets.map((s) => `<a href="#/set/${enc(s.id)}" style="--h:${hueOf(s.id)}"><i></i><span>${esc(s.name)}</span></a>`).join('')}</div>` : ''}
      <a class="side-foot sync-pill" href="#/settings" data-sync>${syncPill()}</a>`;
    const tab = (n) => `<a href="${n.href}" class="${n.key === active ? 'on' : ''}">${icon(n.icon)}${n.label}</a>`;
    const by = (k) => NAV.find((n) => n.key === k);
    $('#tabs').innerHTML = [tab(by('songs')), tab(by('artists')), `<a class="tab-plus" href="#/new" aria-label="New song"><span>${icon('plus')}</span></a>`, tab(by('sets')), tab(by('singers'))].join('');
  }

  function applyTheme() {
    if (prefs.theme === 'auto') delete document.documentElement.dataset.theme;
    else document.documentElement.dataset.theme = prefs.theme;
    const dark = prefs.theme === 'dark' || (prefs.theme === 'auto' && matchMedia('(prefers-color-scheme: dark)').matches);
    $('meta[name="theme-color"]').setAttribute('content', dark ? '#0e0c18' : '#f5f4fb');
  }
  applyTheme();
  matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', applyTheme);

  /* ================= routing ================= */
  function parseRoute() {
    const h = location.hash || '#/';
    if (h.startsWith('#import=')) return { name: 'import', code: h.slice(8) };
    if (h.startsWith('#join=')) return { name: 'join', code: decodeURIComponent(h.slice(6)) };
    const p = h.replace(/^#\/?/, '').split('/').map((x) => decodeURIComponent(x));
    switch (p[0]) {
      case 'singers': return { name: 'singers' };
      case 'singer': return { name: 'singer', id: p[1] };
      case 'scan': return { name: 'scan' };
      case 'artists': return { name: 'artists' };
      case 'artist': return { name: 'artist', id: p[1] };
      case 'sets': return { name: 'sets' };
      case 'set': return p[2] != null && p[2] !== '' ? { name: p[3] === 'sing' ? 'sing' : 'song', setId: p[1], index: +p[2] || 0 } : { name: 'set', id: p[1] };
      case 's': return { name: p[2] === 'sing' ? 'sing' : 'song', id: p[1] };
      case 'e': return { name: 'edit', id: p[1] };
      case 'new': return { name: 'edit', id: null };
      case 'settings': return { name: 'settings' };
      case 'language': return { name: 'language' };
      case 'audit': return { name: 'audit' };
      default: return { name: 'songs' };
    }
  }

  function route() {
    const r = parseRoute();
    if (r.name === 'import') { handleIncomingLink(r.code); return; }
    if (r.name === 'join') {
      history.replaceState(null, '', location.pathname + location.search + '#/');
      route();
      if (team && team.code === r.code.replace(/[^A-Za-z0-9]/g, '').toUpperCase()) toast(`You're already in ${team.name}`);
      else if (!cloudReady()) toast('Team sync isn’t switched on in this copy of the app');
      else openJoinTeam(r.code);
      return;
    }
    state.leaveEditor?.();
    $$('dialog.view-sheet, dialog.more-menu, dialog.fit-sheet').forEach((d) => d.close());
    leaveSing();
    if (r.name === 'sing' && state.route?.name !== 'sing') state.singBack = state.route?.name === 'singer' ? '#/singer/' + enc(state.route.id) : ''; // back to the singer's page when they came from there
    state.route = r;
    stopScroll(true);
    toggleMetro(false);
    if (r.name !== 'song') { exitStage(); releaseWake(); }
    document.body.classList.toggle('focus', r.name === 'song' || r.name === 'edit' || r.name === 'scan' || r.name === 'sing');
    document.body.classList.toggle('sing', r.name === 'sing');
    document.body.classList.remove('bass', 'lyrics');
    renderNav();
    if (r.name !== 'set') editingSet = '';
    if (r.name !== 'songs') { state.selecting = false; state.selected = new Set(); $('#selbar')?.remove(); }
    if (r.name === 'songs') viewSongs();
    else if (r.name === 'sets') viewSets();
    else if (r.name === 'artists') viewArtists();
    else if (r.name === 'artist') viewArtist(r.id);
    else if (r.name === 'singers') viewSingers();
    else if (r.name === 'singer') viewSinger(r.id);
    else if (r.name === 'set') viewSet(r.id);
    else if (r.name === 'song') viewSong(r);
    else if (r.name === 'sing') viewSing(r);
    else if (r.name === 'scan') viewScan();
    else if (r.name === 'edit') viewEditor(r.id);
    else if (r.name === 'settings') viewSettings();
    else if (r.name === 'language') viewLanguage();
    else if (r.name === 'audit') viewAudit();
    window.scrollTo(0, 0);
    renderDock();
  }
  const go = (hash) => { location.hash = hash; };

  /* ================= songs view ================= */
  // a song with no chords yet (or no words at all) always counts as "Needs chords", without anyone tagging it
  const NEEDS = 'Needs chords';
  const chordMemo = new Map();
  function hasChords(chart) {
    const key = String(chart || '');
    if (!chordMemo.has(key)) {
      if (chordMemo.size > 3000) chordMemo.clear();
      chordMemo.set(key, toInlineLines(key).some((l) => /\[([^\]]*)\]/.test(l) && [...l.matchAll(/\[([^\]]*)\]/g)].some((m) => m[1].trim().split(/\s+/).some((t) => t && isChordTok(t)))));
    }
    return chordMemo.get(key);
  }
  // the words of the song (not chords, section names or # notes)
  const hasWords = (chart) => stripChords(chart).split('\n').some((l) => l.trim() && !SECTION_RE.test(l) && !l.trim().startsWith('#') && !isChordLine(l) && /\p{L}{2,}/u.test(l));
  const hasTempo = (s) => +s.tempo > 0;
  const NEED_LYRICS = 'Needs lyrics', NEED_BPM = 'Needs BPM', NEED_KEY = 'Needs key';
  const same = (a, b) => a.toLowerCase() === b.toLowerCase();
  // automatic "to do" tags: worked out from the song, never stored, so they come and go by themselves.
  // A stored Needs lyrics / Needs BPM is hidden once the song has them; Needs key stays until the key is changed or the tag removed.
  const tagsOf = (s) => {
    const words = hasWords(s.chart), tempo = hasTempo(s);
    const t = (s.tags || []).filter((x) => !(same(x, NEED_LYRICS) && words) && !(same(x, NEED_BPM) && tempo));
    const add = [];
    if (!hasChords(s.chart)) add.push(NEEDS);
    if (!words) add.push(NEED_LYRICS);
    if (!tempo) add.push(NEED_BPM);
    if (!keyInfo(s.key)) add.push(NEED_KEY);
    return [...t, ...add.filter((a) => !t.some((x) => same(x, a)))];
  };
  function allTags() {
    const set = new Map();
    for (const s of songs) for (const t of tagsOf(s)) set.set(t.toLowerCase(), t);
    const lead = (x) => (same(x, 'Praise') ? 0 : same(x, 'Worship') ? 1 : 2); // the two used most come first
    return [...set.values()].sort((a, b) => lead(a) - lead(b) || a.localeCompare(b));
  }

  function songCard(s, picked) {
    return `<a class="song-card${picked ? ' picked' : ''}" href="#/s/${enc(s.id)}" data-id="${esc(s.id)}" style="--h:${hueOf(s.title)}">
      <span class="pick">${icon('check')}</span>
      ${avHTML(s)}
      <span class="sc-body">
        <span class="sc-title">${esc(s.title)}</span>
        <span class="sc-artist">${esc(byline(s) || 'Unknown artist')}</span>
        ${tagsOf(s).length ? `<span class="sc-tags">${tagsOf(s).slice(0, 3).map((t) => `<i>${esc(t)}</i>`).join('')}</span>` : ''}
      </span>
      <span class="sc-meta">${isFav(s.id) ? icon('star', 'fill star') : ''}${s.tempo ? `<span>${esc(s.tempo)} bpm</span>` : ''}${s.time ? `<span>${esc(s.time)}</span>` : ''}</span>
    </a>`;
  }

  /** The next service's setlist (or both, when there are two that day), one tap from the Songs page. */
  function nextSetsHTML() {
    const today = isoDay(new Date());
    const coming = setlists.filter((x) => (x.date || '') >= today && x.items.some((i) => byId(i.songId))).sort((a, b) => a.date.localeCompare(b.date));
    return coming.filter((x) => x.date === coming[0].date).slice(0, 3).map((x) => {
      const d = dateParts(x.date), n = x.items.filter((i) => byId(i.songId)).length;
      const days = Math.round((new Date(x.date + 'T12:00:00') - new Date(today + 'T12:00:00')) / 864e5);
      const day = new Date(x.date + 'T12:00:00').toLocaleDateString(undefined, { weekday: 'long' });
      const when = days === 0 ? 'Today' : days === 1 ? 'Tomorrow' : days < 7 ? `This ${day}` : d.long;
      return `<a class="next-set" href="#/set/${enc(x.id)}" style="--h:${hueOf(x.id)}">
        <span class="date-pill"><small>${esc(d.wd)}</small><b>${esc(d.day)}</b></span>
        <span class="ns-b"><small>${esc(when)}</small><b>${esc(x.name)}</b><span>${n} song${n === 1 ? '' : 's'}</span></span>${icon('chevR')}</a>`;
    }).join('');
  }

  const FAV = '*favorites*'; // the Favorites filter sits with the tags but isn't one
  function viewSongs() {
    document.title = 'Stobite Chords';
    const recent = prefs.recent.map(byId).filter(Boolean).slice(0, 8);
    const tags = allTags();
    const favs = songs.some((s) => isFav(s.id));
    if (state.tag && !(state.tag === FAV ? favs : tags.includes(state.tag))) state.tag = null;
    main.innerHTML = `
      <header class="topbar">
        <div class="tb-title"><h1>Songs</h1><p class="sub"><span id="count"></span>${team ? ` · <a class="sync-pill inline" href="#/settings" data-sync>${syncPill()}</a>` : ''}</p></div>
        <div class="tb-actions">
          <button class="btn ${state.selecting ? 'primary' : 'soft'}" data-act="select" title="Choose several songs">${icon('check')}<span>${state.selecting ? 'Done' : 'Select'}</span></button>
          ${cogBtn()}
        </div>
      </header>
      <div class="content">
        ${!team && cloudReady() ? `<a class="warn-bar" href="#/settings">${icon('info')}<span><b>These songs are only on this device.</b> Create or join your team so they're kept safely online.</span></a>` : ''}
        ${state.selecting ? '' : nextSetsHTML()}
        ${recent.length > 1 ? `<h2 class="h-sm">Jump back in</h2><div class="rail">${recent.map((s) => `
          <a class="rc" href="#/s/${enc(s.id)}" style="--h:${hueOf(s.title)}"><b>${esc(s.title)}</b></a>`).join('')}</div>` : ''}
        <div class="searchbar">${icon('search')}<input type="search" id="q" placeholder="Search title, artist or lyrics…" value="${esc(state.query)}" autocomplete="off"></div>
        <div class="filters">
          <div class="chips" id="chips">
            <button class="chip${state.tag ? '' : ' on'}" data-tag="">All</button>
            ${favs ? `<button class="chip${state.tag === FAV ? ' on' : ''}" data-tag="${FAV}">Favorites</button>` : ''}
            ${tags.map((t) => `<button class="chip${state.tag === t ? ' on' : ''}" data-tag="${esc(t)}">${esc(t)}</button>`).join('')}
          </div>
          <select class="sort" id="sort" aria-label="Sort songs">
            ${[['title', 'A–Z'], ['artist', 'Artist'], ['key', 'Key'], ['recent', 'Newest']].map(([v, l]) => `<option value="${v}"${prefs.sort === v ? ' selected' : ''}>${l}</option>`).join('')}
          </select>
        </div>
        <div class="song-grid" id="list"></div>
      </div>`;
    const q = $('#q');
    q.addEventListener('input', () => { state.query = q.value; fillList(); });
    $('#list').addEventListener('click', (e) => {
      if (!state.selecting) return;
      const c = e.target.closest('.song-card');
      if (!c) return;
      e.preventDefault();
      const id = c.dataset.id;
      state.selected.has(id) ? state.selected.delete(id) : state.selected.add(id);
      c.classList.toggle('picked', state.selected.has(id));
      drawSelectBar();
    });
    $('#sort').addEventListener('change', (e) => { prefs.sort = e.target.value; savePrefs(); fillList(); });
    $('#chips').addEventListener('click', (e) => {
      const c = e.target.closest('[data-tag]');
      if (!c) return;
      state.tag = c.dataset.tag || null;
      $$('#chips .chip').forEach((x) => x.classList.toggle('on', (x.dataset.tag || null) === state.tag));
      fillList();
    });
    fillList();
  }

  /** Search order: title starts with it, title has it, artist/featured/tags have it, then lyrics. 9 = no match. */
  function searchRank(s, q) {
    if (!q) return 0;
    const t = (s.title || '').toLowerCase();
    if (t.startsWith(q)) return 0;
    if (t.includes(q)) return 1;
    if (`${s.artist || ''} ${featOf(s).join(' ')} ${tagsOf(s).join(' ')}`.toLowerCase().includes(q)) return 2;
    return stripChords(s.chart).toLowerCase().includes(q) ? 3 : 9;
  }

  function fillList() {
    const q = state.query.trim().toLowerCase();
    const base = songs;
    const sorters = {
      title: (a, b) => a.title.localeCompare(b.title),
      artist: (a, b) => (a.artist || '~').localeCompare(b.artist || '~') || a.title.localeCompare(b.title),
      key: (a, b) => (!bandKey(a) - !bandKey(b)) || bandKey(a).localeCompare(bandKey(b)) || a.title.localeCompare(b.title), // no key: last
      recent: (a, b) => (b.updated || 0) - (a.updated || 0) || a.title.localeCompare(b.title),
    };
    const list = base
      .filter((s) => !state.tag || (state.tag === FAV ? isFav(s.id) : tagsOf(s).includes(state.tag)))
      .map((s) => [s, searchRank(s, q)])
      .filter(([, r]) => r < 9)
      .sort(([a, ra], [b, rb]) => ra - rb || (sorters[prefs.sort] || sorters.title)(a, b))
      .map(([s]) => s);
    $('#count').textContent = `${list.length === base.length ? '' : list.length + ' of '}${base.length} song${base.length === 1 ? '' : 's'}`;
    state.visible = list.map((s) => s.id);
    $('#list').classList.toggle('selecting', !!state.selecting);
    $('#list').innerHTML = list.map((s) => songCard(s, state.selecting && state.selected.has(s.id))).join('') || emptyState('search', 'No songs found', songs.length ? 'Try a different search or filter.' : 'Add your first song to get started.', '<a class="btn primary" href="#/new">' + icon('plus') + 'New song</a>');
    drawSelectBar();
  }

  function drawSelectBar() {
    let bar = $('#selbar');
    if (!state.selecting) { bar?.remove(); return; }
    if (!bar) { bar = document.createElement('div'); bar.id = 'selbar'; bar.className = 'selbar'; main.append(bar); }
    const n = state.selected.size;
    const everything = state.visible.length && state.visible.every((id) => state.selected.has(id));
    bar.innerHTML = `<div class="sel-top"><span><b>${n}</b> selected</span>
        ${everything ? '' : '<button class="btn ghost" data-act="select-all">Select all</button>'}
        ${n ? '<button class="btn ghost" data-act="select-clear">Clear</button>' : ''}</div>
      <div class="sel-acts">
        <button class="btn soft" data-act="set-selected" ${n ? '' : 'disabled'}>${icon('listPlus')}Add to setlist</button>
        <button class="btn soft" data-act="tag-selected" ${n ? '' : 'disabled'}>Tag</button>
        <button class="btn danger-fill" data-act="delete-selected" ${n ? '' : 'disabled'}>${icon('trash')}Delete</button></div>`;
  }

  function endSelect() {
    state.selecting = false; state.selected = new Set();
    if (state.route.name === 'songs') viewSongs();
  }

  /** Add or remove tags on several songs at once. */
  function openTagSongs(list, done) {
    const auto = [NEEDS, NEED_LYRICS, NEED_BPM, NEED_KEY]; // these come and go by themselves
    const names = new Map();
    for (const x of [...TAG_SUGGESTIONS, ...allTags(), ...list.flatMap((s) => s.tags || [])]) if (!auto.some((a) => same(a, x)) && !names.has(x.toLowerCase())) names.set(x.toLowerCase(), x);
    const has = (s, x) => (s.tags || []).some((y) => same(y, x));
    const want = new Map(); // tag -> true (put on all) / false (take off all); not listed = leave alone
    const d = modal(`
      <h2>Tag ${list.length} song${list.length === 1 ? '' : 's'}</h2>
      <p>Tap a tag to put it on ${list.length === 1 ? 'this song' : 'all of these songs'}. Tap again to take it off.</p>
      <div class="tag-suggest" id="tgs"></div>
      <div class="field"><div class="with-btn"><input id="tgNew" placeholder="Another tag…" autocomplete="off" aria-label="Another tag"><button type="button" class="btn soft" id="tgAdd">Add</button></div></div>
      <div class="row"><form method="dialog"><button class="btn ghost" autofocus>Cancel</button></form><button class="btn primary" id="tgSave" disabled>Save</button></div>`, 'tag-songs');
    const draw = () => {
      $('#tgs', d).innerHTML = [...names].map(([k, x]) => {
        const n = list.filter((s) => has(s, x)).length, on = want.has(k) ? want.get(k) : n === list.length;
        return `<button type="button" class="chip${on ? ' on' : ''}" data-tag="${esc(k)}" aria-pressed="${on}">${esc(x)}${!want.has(k) && n && !on ? `<small>${n} of ${list.length}</small>` : ''}</button>`;
      }).join('');
      $('#tgSave', d).disabled = !want.size;
    };
    const addNew = () => {
      const inp = $('#tgNew', d);
      for (const x of inp.value.split(',').map((y) => y.trim()).filter(Boolean)) {
        const k = x.toLowerCase();
        if (auto.some((a) => same(a, x))) { toast(`“${x}” is put on by itself`); continue; }
        if (!names.has(k)) names.set(k, x);
        want.set(k, true);
      }
      inp.value = ''; draw();
    };
    $('#tgs', d).addEventListener('click', (e) => {
      const k = e.target.closest('[data-tag]')?.dataset.tag;
      if (!k) return;
      const all = list.every((s) => has(s, names.get(k)));
      want.set(k, !(want.has(k) ? want.get(k) : all));
      if (want.get(k) === all && (all || !list.some((s) => has(s, names.get(k))))) want.delete(k); // back to how it was
      draw();
    });
    $('#tgAdd', d).addEventListener('click', addNew);
    $('#tgNew', d).addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); addNew(); } });
    $('#tgNew', d).addEventListener('input', (e) => { $('#tgSave', d).disabled = !want.size && !e.target.value.trim(); });
    $('#tgSave', d).addEventListener('click', () => {
      addNew(); // a tag typed but not added yet still counts
      if (!want.size) return;
      const before = new Map(), now = Date.now();
      for (const { id } of list) {
        const s = byId(id); // the team may have changed it while this was open
        if (!s) continue;
        const old = s.tags || [];
        const next = old.filter((x) => want.get(x.toLowerCase()) !== false);
        for (const [k, on] of want) if (on && !next.some((x) => same(x, k))) next.push(names.get(k));
        if (next.join('|') === old.join('|')) continue;
        before.set(s.id, old);
        s.tags = next; s.updated = now;
      }
      saveLibrary(); d.close(); done?.();
      const n = before.size;
      toast(n ? `Changed the tags on ${n} song${n === 1 ? '' : 's'}` : 'Those songs already had those tags', 'Undo', n ? () => {
        for (const [id, tags] of before) { const s = byId(id); if (s) { s.tags = tags; s.updated = Date.now(); } }
        saveLibrary(); if (state.route.name === 'songs') viewSongs();
        toast('Tags put back');
      } : null);
    });
    draw();
  }

  /** Delete songs (after asking), removing them from favorites, recents and setlists. Offers Undo. */
  function confirmDelete(ids) {
    const list = ids.map(byId).filter(Boolean);
    if (!list.length) return false;
    const what = list.length === 1 ? `“${list[0].title}”` : `${list.length} songs`;
    const inSets = setlists.filter((st) => st.items.some((i) => ids.includes(i.songId))).length;
    const also = inSets ? `\n\n${list.length === 1 ? 'It' : 'They'} will also come out of ${inSets} setlist${inSets === 1 ? '' : 's'}.` : '';
    if (!confirm((team ? `Delete ${what} for everyone in ${team.name}?` : `Delete ${what} from your library?`) + also)) return false;
    const snap = { songs: [...songs], setlists: JSON.parse(JSON.stringify(setlists)), favs: [...prefs.favs], recent: [...prefs.recent] };
    const gone = new Set(ids);
    for (const sg of list) trashPut('songs', sg); // kept in full, so it can always be restored
    songs = songs.filter((s) => !gone.has(s.id));
    prefs.favs = prefs.favs.filter((x) => !gone.has(x));
    prefs.recent = prefs.recent.filter((x) => !gone.has(x));
    const stamp = Date.now();
    for (const st of setlists) {
      const n = st.items.length;
      st.items = st.items.filter((i) => !gone.has(i.songId));
      if (st.items.length !== n) st.updated = stamp;
    }
    saveLibrary(); saveSets(); savePrefs(); renderNav();
    toast(`Deleted ${what}`, 'Undo', () => {
      songs = snap.songs; setlists = snap.setlists; prefs.favs = snap.favs; prefs.recent = snap.recent;
      const now = Date.now(); // newer than the delete, so teammates get the songs back too
      for (const id of gone) trashTake('songs', id);
      for (const x of songs) if (gone.has(x.id)) x.updated = now;
      for (const st of setlists) if (st.items.some((i) => gone.has(i.songId))) st.updated = now;
      saveLibrary(); saveSets(); savePrefs(); route();
      toast('Restored');
    });
    return true;
  }

  const emptyState = (ic, title, text, action = '') =>
    `<div class="empty"><div class="bubble">${icon(ic)}</div><h3>${title}</h3><p>${text}</p>${action}</div>`;

  /* ================= song view ================= */
  function viewOpts(s) {
    return { mode: prefs.mode, part: state.part, songKey: s.key, viewKey: myKey(s) };
  }
  /** The song's usual key for the band, before any setlist changes it. */
  const bandKey = (s) => s.playKey || s.key || '';
  /** The key the band plays the song in: the setlist's key, else the song's "we play it in", else the original. */
  function songKeyInContext(s) {
    const item = state.set && state.set.items[state.setIdx];
    return (item && item.key) || bandKey(s);
  }
  const KEY_BY_SEMI = ['C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'];
  function keyFromSemi(semi, minor) { return KEY_BY_SEMI[((semi % 12) + 12) % 12] + (minor ? 'm' : ''); }
  /** My key: the band's key moved by my personal transposition for this song (kept on this device only). */
  /** My key for a song: the key I picked for this song, else my usual key (Settings), else the band's key. Device only. */
  function myKey(s) {
    const band = songKeyInContext(s), k = keyInfo(band);
    if (!k) return band;
    const pick = (prefs.songKeys || {})[s.id] || prefs.myKey;
    const p = keyInfo(pick);
    return p ? keyFromSemi(p.semi, k.minor) : band;
  }
  /** What a song follows when it has no key of its own: my usual key, or the band's key. */
  const defaultKeyFor = (s) => { const k = keyInfo(songKeyInContext(s)), p = keyInfo(prefs.myKey); return p && k ? keyFromSemi(p.semi, k.minor) : songKeyInContext(s); };

  function pushRecent(id) {
    prefs.recent = [id, ...prefs.recent.filter((x) => x !== id)].slice(0, 10);
    savePrefs();
  }

  function viewSong(r) {
    let s, set = null, idx = 0;
    if (r.setId) {
      set = setById(r.setId);
      if (!set || !set.items.length) { go(set ? '#/set/' + enc(set.id) : '#/sets'); return; }
      idx = Math.max(0, Math.min(r.index, set.items.length - 1));
      s = byId(set.items[idx].songId);
      if (!s) { toast('That song is no longer in your library'); go('#/set/' + enc(set.id)); return; }
    } else {
      s = byId(r.id);
      if (!s) { go('#/'); return; }
    }
    state.song = s; state.set = set; state.setIdx = idx;
    pushRecent(s.id);
    const ctx = set ? `${set.id}:${idx}` : s.id;
    state.viewKeyFor = ctx;
    const key = songKeyInContext(s);
    const fav = isFav(s.id);
    const prev = set && idx > 0 ? byId(set.items[idx - 1].songId) : null;
    const next = set && idx < set.items.length - 1 ? byId(set.items[idx + 1].songId) : null;
    document.title = `${s.title} · Stobite Chords`;
    main.innerHTML = `
      <header class="topbar">
        <a class="btn ghost" href="${set ? '#/set/' + enc(set.id) : '#/'}">${icon('chevL')}<span>${set ? 'Setlist' : 'Songs'}</span></a>
        <div class="tb-actions">
          <button class="btn ghost icon-only${fav ? ' on' : ''}" data-act="fav" title="${fav ? 'Remove from favorites' : 'Add to favorites'}">${icon('star', fav ? 'fill star' : '')}</button>
          <button class="btn ghost icon-only" data-act="more" title="More" aria-haspopup="dialog">${icon('more')}</button>
          <a class="btn soft" href="#/e/${enc(s.id)}">${icon('edit')}<span class="hide-sm">Edit</span></a>
        </div>
      </header>
      <div class="content narrow">
        <section class="hero" style="--h:${hueOf(s.title)}">
          ${prefs.pictures !== 'key' && s.artist ? avHTML(s, 'hero-av') : ''}
          <div>
            ${set ? `<a class="eyebrow" href="#/set/${enc(set.id)}">${icon('list')}${esc(set.name)}${PARTS[set.items[idx].part] ? ` · ${PARTS[set.items[idx].part]}` : ''} · ${idx + 1} of ${set.items.length}</a>`
              : tagsOf(s).length ? `<span class="eyebrow tags-eb">${esc(tagsOf(s).join(' · '))}</span>` : ''}
            <h1>${esc(s.title)}</h1>
            ${byline(s) ? `<p class="hero-artist">${bylineLinks(s)}</p>` : ''}
          </div>
          <div class="stats">
            <button class="stat stat-btn key-flip" data-act="flip-key" title="Tap to see the original key">
              <span class="flip"><span class="face"><span>Key</span><b>${esc(prettyKey(key) || '—')}</b><small class="mine" id="mineKey"></small></span>
              <span class="face back"><span>Original</span><b>${esc(prettyKey(s.key) || '—')}</b></span></span></button>
            <button class="stat stat-btn" data-act="metro" title="Start metronome"><span>Tempo</span><b>${esc(s.tempo || '—')}<small> bpm</small></b><i class="beat" id="heroBeat"></i></button>
            <div class="stat"><span>Time</span><b>${esc(s.time || '—')}</b></div>
            <button class="stat stat-btn" data-act="listen" title="${s.video ? 'Play the YouTube video' : 'Search YouTube for this song'}"><span>Listen</span><b class="listen-b">${icon('play', 'fill')}<small>${s.video ? 'YouTube' : 'Find'}</small></b></button>
          </div>
        </section>
        ${s.info ? `<div class="info-card" data-act="info">${icon('info')}<div>${esc(s.info)}</div></div>` : ''}
        ${songFit(s, set && set.items[idx], key)}
        <div class="controls" id="controls"></div>
        <div class="used" id="used"></div>
        <article class="chart-card" id="chartCard">
          <div class="stage-title">${esc(s.title)}${set ? ` · ${idx + 1}/${set.items.length}` : ''}</div>
          <div class="chart" id="chart"></div>
        </article>
        ${set ? `<nav class="set-nav">
          ${prev ? `<a href="#/set/${enc(set.id)}/${idx - 1}"><small>${icon('chevL')}Previous</small><b>${esc(prev.title)}</b></a>` : '<span class="dim"></span>'}
          ${next ? `<a class="next" href="#/set/${enc(set.id)}/${idx + 1}"><small>${icon('chevR')}Next up</small><b>${esc(next.title)}</b></a>` : ''}
        </nav>` : ''}
      </div>`;
    drawSong();
    $('.hero-av.pic')?.closest('.hero').classList.add('has-pic');
    $('.hero-av')?.addEventListener('click', (e) => { const id = e.currentTarget.dataset.artist; if (id) { e.preventDefault(); go('#/artist/' + id); } }); // keep the title clear of a saved portrait
    requestWake();
    bindSwipe($('#chartCard'));
  }

  function drawSong() {
    const s = state.song;
    if (!s) return;
    const band = songKeyInContext(s), bk = keyInfo(band), mine = myKey(s);
    const lyrics = state.part === 'lyrics';
    const v = viewBits(s);
    // Order chosen by the band: full screen, text size, transpose, keys/bass/lyrics, chord names. On a phone all but full screen sit behind View.
    $('#controls').innerHTML = `
      <button class="tool" data-act="stage" title="Full screen (F)">${icon('stage')}<span>Full screen</span></button>
      <a class="tool sing-btn" href="${state.set ? `#/set/${enc(state.set.id)}/${state.setIdx}` : `#/s/${enc(s.id)}`}/sing" title="Find your key and practise with the piano">${icon('mic')}<span>Singer</span></a>
      <button class="tool view-btn" data-act="view" aria-haspopup="dialog">${icon('sliders')}<span>View</span><small>${esc(viewSummary(s))}</small></button>
      <div class="wide-tools">${v.size}${v.key}${v.part}${v.names}</div>`;
    const mk = $('#mineKey');
    if (mk) mk.textContent = mine !== band ? `You: ${prettyKey(mine)}` : '';
    document.body.classList.toggle('bass', state.part === 'bass');
    document.body.classList.toggle('lyrics', lyrics);
    document.documentElement.style.setProperty('--lyric', prefs.size + 'px');
    const o = viewOpts(s);
    const used = lyrics ? [] : chordsUsed(s.chart, o);
    $('#used').innerHTML = used.length ? `<span>${state.part === 'bass' ? 'Bass notes' : 'Chords'}</span>${used.join('')}` : '';
    $('#chart').innerHTML = (prefs.mode === 'letters' && !keyInfo(o.viewKey || o.songKey) ? '<p class="sub key-note">This song has no key yet, so letters can’t be shown. Tap Edit and pick the key.</p>' : '')
      + (renderChart(s.chart, o) || '<p class="sub">This song has no lyrics yet. Tap Edit to add them.</p>');
    layoutStage();
    $('#controls .tp')?.addEventListener('change', (e) => pickMyKey(s, e.target.value));
  }

  /** The view choices for a song, used by the song bar (big screens) and the View sheet (phones, full screen). */
  function viewBits(s) {
    const band = songKeyInContext(s), bk = keyInfo(band), mine = myKey(s);
    const keyOpts = bk ? KEY_BY_SEMI.map((x) => {
      const kk = x + (bk.minor ? 'm' : '');
      const tags = [kk === band ? 'band' : '', kk === s.key && kk !== band ? 'original' : ''].filter(Boolean).join(', ');
      return `<option value="${esc(kk)}"${kk === mine ? ' selected' : ''}>${esc(prettyKey(kk))}${tags ? ` (${tags})` : ''}</option>`;
    }).join('') : '';
    return {
      size: '<div class="seg" role="group" aria-label="Text size"><button data-size="-2" aria-label="Smaller text">A−</button><button data-size="2" aria-label="Bigger text">A+</button></div>',
      key: bk ? `<label class="tp-wrap${mine !== band ? ' moved' : ''}" title="Transpose for me (only on this device)">${icon('transpose')}<select class="pill-select tp" aria-label="Transpose for me">${keyOpts}</select></label>` : '',
      part: `<div class="seg part" role="group" aria-label="Show chords for">
        ${[['keys', 'piano', 'Keys'], ['bass', 'guitar', 'Bass'], ['lyrics', 'mic', 'Lyrics']].map(([v, ic, l]) =>
          `<button data-part="${v}" aria-pressed="${state.part === v}">${icon(ic)}${l}</button>`).join('')}
      </div>`,
      names: state.part === 'lyrics' ? '' : `<div class="seg" role="group" aria-label="Chord names">
        ${[['numbers', '1 2 3'], ['solfa', 'do re mi'], ['letters', 'C D E']].map(([v, l]) =>
          `<button data-mode="${v}" aria-pressed="${prefs.mode === v}">${l}</button>`).join('')}
      </div>`,
    };
  }
  /** What the View button says is showing now, e.g. "Bass · 1 2 3 · G". */
  function viewSummary(s) {
    const part = { keys: 'Keys', bass: 'Bass', lyrics: 'Lyrics' }[state.part] || 'Keys';
    if (state.part === 'lyrics') return part;
    return [part, { numbers: '1 2 3', solfa: 'do re mi', letters: 'C D E' }[prefs.mode], prettyKey(myKey(s))].filter(Boolean).join(' · ');
  }
  function pickMyKey(s, v) {
    prefs.songKeys = prefs.songKeys || {};
    if (v === defaultKeyFor(s)) delete prefs.songKeys[s.id]; // same as usual: just follow it
    else prefs.songKeys[s.id] = v;
    savePrefs();
    drawSong();
    toast(v === songKeyInContext(s) ? 'Back to the band’s key' : `Showing ${prettyKey(v)} for you`);
  }
  /** Everything about how the song looks, in one place. The song stays visible and changes behind it. */
  function openView() {
    const s = state.song;
    const d = modal('<div class="vs"></div>', 'sheet view-sheet');
    const draw = () => {
      const v = viewBits(s), inStage = document.body.classList.contains('stage');
      const row = (label, html) => (html ? `<div class="vs-row"><span>${label}</span>${html}</div>` : '');
      $('.vs', d).innerHTML = `<div class="vs-h"><h2>View</h2><form method="dialog"><button class="btn primary">Done</button></form></div>
        ${row('Show', v.part)}${row('Chords', v.names)}${row('My key', v.key)}${row('Text size', v.size)}
        ${inStage ? row('Columns', `<div class="seg" role="group" aria-label="Columns">${['auto', '1', '2', ...(innerWidth < 600 ? [] : ['3'])].map((c) =>
          `<button data-cols-set="${c}" aria-pressed="${String(prefs.stageCols || 'auto') === c}">${COL_NAMES[c]}</button>`).join('')}</div>`) : ''}`;
    };
    d.addEventListener('click', (e) => {
      const b = e.target.closest('[data-part],[data-mode],[data-size],[data-cols-set]');
      if (!b) return;
      if (b.dataset.colsSet) setCols(b.dataset.colsSet); else onAct(e);
      if (!b.dataset.size) draw();
    });
    d.addEventListener('change', (e) => { if (e.target.matches('.tp')) { pickMyKey(s, e.target.value); draw(); } });
    draw();
  }
  /** The song's other actions, out of the way until needed. */
  function openMore() {
    const item = (act, ic, label, cls = '') => `<button class="btn ghost ${cls}" data-act="${act}">${icon(ic)}${label}</button>`;
    const d = modal(`<div class="stack">
      ${item('add-to-set', 'listPlus', state.set ? 'Add to another setlist' : 'Add to a setlist')}
      ${item('fit', 'mic', 'Who can sing it?')}
      ${item('share-song', 'share', 'Share song')}
      ${item('print', 'printer', 'Print')}
      ${state.set ? item('unset-song', 'listMinus', 'Take out of this setlist') : item('delete-song', 'trash', 'Delete song', 'danger')}
      </div><form method="dialog"><button class="btn soft">Cancel</button></form>`, 'sheet more-menu');
    d.addEventListener('click', (e) => {
      if (!e.target.closest('[data-act]')) return;
      d.close();
      setTimeout(() => onAct(e), 30); // let the menu go first, so it isn't in a print
    });
  }

  function setStep(delta) {
    if (!state.set) return;
    const i = state.setIdx + delta;
    if (i < 0 || i >= state.set.items.length) return;
    go(`#/set/${enc(state.set.id)}/${i}`);
  }

  function bindSwipe(el) {
    if (!el || !state.set) return;
    let x0 = 0, y0 = 0, t0 = 0;
    el.addEventListener('touchstart', (e) => { const t = e.touches[0]; x0 = t.clientX; y0 = t.clientY; t0 = Date.now(); }, { passive: true });
    el.addEventListener('touchend', (e) => {
      const t = e.changedTouches[0], dx = t.clientX - x0, dy = t.clientY - y0;
      if (Date.now() - t0 < 600 && Math.abs(dx) > 80 && Math.abs(dy) < 60) setStep(dx < 0 ? 1 : -1);
    }, { passive: true });
  }

  /* ---------- autoscroll ---------- */
  const scroller = { on: false, raf: 0, last: 0, acc: 0 };
  const SCROLL_MAX = 15;
  const speedPx = () => 3 + Math.min(SCROLL_MAX, prefs.scrollSpeed) * 4; // pixels per second
  function scrollStep(t) {
    const dt = Math.min(0.1, (t - scroller.last) / 1000);
    scroller.last = t;
    scroller.acc += dt * speedPx();
    const whole = Math.floor(scroller.acc);
    if (whole >= 1) { window.scrollBy(0, whole); scroller.acc -= whole; }
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) { playScroll(false); return; }
    scroller.raf = requestAnimationFrame(scrollStep);
  }
  function playScroll(on) {
    if (on === scroller.on) return;
    scroller.on = on;
    cancelAnimationFrame(scroller.raf);
    if (on) { scroller.last = performance.now(); scroller.acc = 0; scroller.raf = requestAnimationFrame(scrollStep); }
    renderDock();
  }
  function startScroll() {
    if (!state.scrollMode) { state.scrollMode = true; playScroll(true); }
    else playScroll(!scroller.on);
    markTools();
  }
  function stopScroll(silent) {
    state.scrollMode = false;
    playScroll(false);
    if (!silent) { markTools(); renderDock(); }
  }

  /* ---------- metronome ---------- */
  const metro = { on: false, ctx: null, timer: 0, next: 0, beat: 0, beats: 4, bpm: 80, bpmFor: null };
  function beatsFor(time) {
    const [n, d] = String(time || '4/4').split('/').map(Number);
    if (!n) return 4;
    if (d === 8 && n % 3 === 0 && n >= 6) return n / 3;
    return Math.min(n, 12);
  }
  const metroNow = () => (metro.ctx ? metro.ctx.currentTime : performance.now() / 1000);
  function metroClick(t, accent) {
    const ctx = metro.ctx, osc = ctx.createOscillator(), g = ctx.createGain();
    osc.frequency.value = accent ? 1760 : 1180;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(accent ? 0.5 : 0.3, t + 0.002);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.06);
    osc.connect(g).connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.07);
  }
  function metroTick() {
    while (metro.next < metroNow() + 0.12) {
      const b = metro.beat;
      if (metro.ctx && prefs.metroSound) metroClick(metro.next, b === 0);
      setTimeout(() => { if (metro.on) flashBeat(b); }, Math.max(0, (metro.next - metroNow()) * 1000));
      metro.beat = (metro.beat + 1) % metro.beats;
      metro.next += 60 / metro.bpm;
    }
  }
  function flashBeat(b) {
    const dots = $$('#dock .beat-dots i');
    dots.forEach((d, i) => { d.classList.toggle('hit', i === b); d.classList.toggle('acc', i === 0); });
    const hb = $('#heroBeat');
    if (hb) { hb.classList.remove('hit'); void hb.offsetWidth; hb.classList.add('hit'); hb.classList.toggle('acc', b === 0); setTimeout(() => hb.classList.remove('hit'), 110); }
  }
  function toggleMetro(force) {
    const on = force ?? !metro.on;
    if (on === metro.on) return;
    if (on) {
      const s = state.song;
      if (!s) return;
      if (metro.bpmFor !== s.id) { metro.bpm = Number(s.tempo) || 80; metro.bpmFor = s.id; }
      metro.beats = beatsFor(s.time);
      try {
        metro.ctx = metro.ctx || new (window.AudioContext || window.webkitAudioContext)();
        metro.ctx.resume();
      } catch { metro.ctx = null; }
      metro.beat = 0;
      metro.next = metroNow() + 0.06;
      metro.on = true;
      metro.timer = setInterval(metroTick, 25);
      metroTick();
    } else {
      clearInterval(metro.timer);
      metro.on = false;
    }
    renderDock();
    markTools();
  }

  function markTools() {
    const c = $('#controls');
    if (!c) return;
    c.querySelector('[data-act="scroll"]')?.classList.toggle('on', state.scrollMode);
    c.querySelector('[data-act="metro"]')?.classList.toggle('on', metro.on);
  }

  /* ---------- stage mode ---------- */
  const COL_NAMES = { auto: 'Auto', 1: '1', 2: '2', 3: '3' };
  const applyCols = () => { document.body.dataset.cols = prefs.stageCols || 'auto'; };
  applyCols();
  function setCols(c) { prefs.stageCols = c; savePrefs(); applyCols(); layoutStage(); renderDock(); }
  /** How many columns full screen uses right now (Auto: 2 on a landscape iPad or laptop, 3 on very wide screens). */
  function stageCols() {
    const c = prefs.stageCols || 'auto';
    if (c !== 'auto') return innerWidth < 600 ? Math.min(2, +c) : +c;
    if (!matchMedia('(orientation: landscape)').matches || innerWidth < 900) return 1;
    return innerWidth >= 1500 ? 3 : 2;
  }
  /**
   * Full screen with columns: verses (and the intro) on the left, chorus, bridge, tag… on the right,
   * each part shown once, and the parts shared out evenly (2:2, 2:3, never 1:3).
   */
  function layoutStage() {
    const chart = $('#chart');
    if (!chart) return;
    chart.querySelector(':scope > .split')?.remove();
    chart.classList.remove('is-split');
    const k = document.body.classList.contains('stage') ? stageCols() : 1;
    const blocks = [...chart.querySelectorAll(':scope > section.blk')];
    if (k < 2 || blocks.length < 2) return;
    const label = (b) => (b.querySelector('.blk-label')?.textContent || '').trim();
    const seen = new Set();
    const parts = blocks.filter((b) => { // a chorus sung three times is shown once
      const key = label(b).toLowerCase().replace(/\s*\d+$/, '') + '|' + b.textContent.replace(label(b), '').replace(/\s+/g, ' ').trim().toLowerCase();
      if (seen.has(key)) return false;
      seen.add(key); return true;
    });
    const left = parts.filter((b) => b.classList.contains('k-verse') || /^intro/i.test(label(b)) || b.classList.contains('k-none'));
    const order = [...left, ...parts.filter((b) => !left.includes(b))];
    const split = document.createElement('div');
    split.className = 'split';
    split.style.setProperty('--k', k);
    let from = 0;
    for (let c = 0; c < k; c++) { // first columns get the extra part when they can't be equal
      const n = Math.ceil((order.length - from) / (k - c));
      const col = document.createElement('div');
      col.className = 'split-col';
      order.slice(from, from + n).forEach((b) => col.appendChild(b.cloneNode(true)));
      from += n;
      split.appendChild(col);
    }
    chart.appendChild(split);
    chart.classList.add('is-split');
  }
  let colTimer = 0;
  addEventListener('resize', () => { clearTimeout(colTimer); colTimer = setTimeout(() => { if (document.body.classList.contains('stage')) layoutStage(); }, 150); });
  function enterStage() {
    document.body.classList.add('stage');
    try { document.documentElement.requestFullscreen?.().catch(() => {}); } catch { /* unsupported */ }
    layoutStage();
    renderDock();
  }
  function exitStage() {
    if (!document.body.classList.contains('stage')) return;
    document.body.classList.remove('stage');
    try { if (document.fullscreenElement) document.exitFullscreen(); } catch { /* ignore */ }
    layoutStage();
    renderDock();
  }
  document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement) exitStage(); });

  /* ---------- dock ---------- */
  function renderDock() {
    const inSong = state.route && state.route.name === 'song' && state.song;
    const g = [];
    if (inSong && document.body.classList.contains('stage')) {
      const set = state.set, i = state.setIdx;
      g.push(`<div class="dg stage-dock">
        ${set ? `<button class="db" data-d="prev" title="Previous song" aria-label="Previous song"${i > 0 ? '' : ' disabled'}>${icon('chevL')}</button>` : ''}
        <span class="dt title">${esc(state.song.title)}${set ? ` <small>${i + 1} / ${set.items.length}</small>` : ''}</span>
        ${set ? `<button class="db" data-d="next" title="Next song" aria-label="Next song"${i < set.items.length - 1 ? '' : ' disabled'}>${icon('chevR')}</button>` : ''}
        <button class="db go" data-d="stage-scroll" title="${scroller.on ? 'Pause auto-scroll' : 'Start auto-scroll'}">${icon(scroller.on ? 'pause' : 'play', 'fill')}</button>
        <span class="size-pair"><button class="db" data-d="size-" title="Smaller text">A−</button><button class="db" data-d="size+" title="Bigger text">A+</button></span>
        <button class="db cols-b" data-d="cols" title="Columns: tap to change (Auto splits the song on big screens)">${icon('cols')}<small>${COL_NAMES[prefs.stageCols] || 'Auto'}</small></button>
        <button class="db view-b" data-d="view" title="Keys, bass, lyrics, chord names, key, text size and columns">${icon('sliders')}<small>View</small></button>
        <button class="db" data-d="stage-off" title="Leave full screen">${icon('x')}</button></div>`);
    }
    if (inSong && state.scrollMode) {
      const inStage = document.body.classList.contains('stage');
      g.unshift(`<div class="dg">
        ${inStage ? '' : `<button class="db go" data-d="scroll-toggle" title="${scroller.on ? 'Pause' : 'Play'}">${icon(scroller.on ? 'pause' : 'play', 'fill')}</button>`}
        <button class="db" data-d="slower" title="Slower">−</button>
        <span class="dt"><small>Speed</small>${prefs.scrollSpeed}</span>
        <button class="db" data-d="faster" title="Faster">+</button>
        <button class="db" data-d="scroll-off" title="Stop auto-scroll">${icon('x')}</button></div>`);
    }
    if (inSong && metro.on) {
      g.push(`<div class="dg">
        <span class="beat-dots">${'<i></i>'.repeat(metro.beats)}</span>
        <button class="db" data-d="bpm-" title="Slower">−</button>
        <span class="dt"><small>BPM</small>${metro.bpm}</span>
        <button class="db" data-d="bpm+" title="Faster">+</button>
        <button class="db${prefs.metroSound ? '' : ' muted'}" data-d="sound" title="${prefs.metroSound ? 'Mute click' : 'Unmute click'}">${icon(prefs.metroSound ? 'volume' : 'mute')}</button>
        <button class="db" data-d="metro-off" title="Stop metronome">${icon('x')}</button></div>`);
    }
    dock.innerHTML = g.join('');
    dock.classList.toggle('show', g.length > 0);
  }

  dock.addEventListener('click', (e) => {
    const b = e.target.closest('[data-d]');
    if (!b) return;
    switch (b.dataset.d) {
      case 'prev': setStep(-1); break;
      case 'next': setStep(1); break;
      case 'stage-off': exitStage(); break;
      case 'cols': { // Auto -> 1 -> 2 -> 3 -> Auto
        const order = ['auto', '1', '2', '3'];
        setCols(order[(order.indexOf(prefs.stageCols || 'auto') + 1) % order.length]);
        toast(prefs.stageCols === 'auto' ? 'Columns: automatic (split on big screens)' : `${prefs.stageCols} column${prefs.stageCols === '1' ? '' : 's'}`);
        break;
      }
      case 'view': openView(); break;
      case 'size-': case 'size+': changeSize(b.dataset.d === 'size+' ? 2 : -2); break;
      case 'scroll-toggle': playScroll(!scroller.on); break;
      case 'stage-scroll': if (!state.scrollMode) startScroll(); else playScroll(!scroller.on); renderDock(); break;
      case 'slower': case 'faster':
        prefs.scrollSpeed = Math.min(SCROLL_MAX, Math.max(1, prefs.scrollSpeed + (b.dataset.d === 'faster' ? 1 : -1)));
        savePrefs(); renderDock(); break;
      case 'scroll-off': stopScroll(); break;
      case 'bpm-': case 'bpm+':
        metro.bpm = Math.min(260, Math.max(30, metro.bpm + (b.dataset.d === 'bpm+' ? 2 : -2)));
        renderDock(); break;
      case 'sound': prefs.metroSound = !prefs.metroSound; savePrefs(); renderDock(); break;
      case 'metro-off': toggleMetro(false); break;
    }
  });

  // Text sizes from very small (whole song on one screen) to very big (reading from a distance).
  const SIZES = [6, 7, 8, 9, 10, 11, 12, 14, 16, 18, 20, 22, 24, 27, 30, 34, 38, 43, 48, 54, 60, 68, 76];
  function changeSize(d) {
    const i = SIZES.findIndex((x) => x >= prefs.size);
    const at = i < 0 ? SIZES.length - 1 : i;
    prefs.size = SIZES[Math.min(SIZES.length - 1, Math.max(0, at + (d > 0 ? 1 : -1)))];
    savePrefs();
    document.documentElement.style.setProperty('--lyric', prefs.size + 'px');
  }

  document.addEventListener('keydown', (e) => {
    if (!state.route || state.route.name !== 'song' || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.target.closest && e.target.closest('input, textarea, select, dialog')) return;
    switch (e.key) {
      case ' ': e.preventDefault(); startScroll(); break;
      case 'ArrowRight': if (state.set) { e.preventDefault(); setStep(1); } break;
      case 'ArrowLeft': if (state.set) { e.preventDefault(); setStep(-1); } break;
      case '+': case '=': changeSize(2); break;
      case '-': changeSize(-2); break;
      case 'm': case 'M': toggleMetro(); break;
      case 'f': case 'F': document.body.classList.contains('stage') ? exitStage() : enterStage(); break;
      case 'e': case 'E': go('#/e/' + enc(state.song.id)); break;
      case 'Escape': exitStage(); break;
    }
  });

  /* ================= global click actions ================= */
  main.addEventListener('click', onAct);
  function onAct(e) {
    const ch = e.target.closest('.ch');
    if (ch && state.route && (state.route.name === 'song' || state.route.name === 'edit')) {
      if (state.route.name === 'song') openChord(ch.dataset.ch, state.song.key, viewOpts(state.song).viewKey);
      else { const k = $('#f').key.value; openChord(ch.dataset.ch, k, k); }
      return;
    }
    const b = e.target.closest('[data-act],[data-mode],[data-part],[data-size],[data-theme-set],[data-pictures]');
    if (!b) return;
    const s = state.song;
    const inSong = state.route && state.route.name === 'song';
    if (b.dataset.mode) { prefs.mode = b.dataset.mode; savePrefs(); inSong ? drawSong() : viewSettings(); return; }
    if (b.dataset.part) {
      state.part = b.dataset.part;
      if (!inSong) { prefs.part = b.dataset.part; savePrefs(); viewSettings(); } else drawSong();
      return;
    }
    if (b.dataset.size) { changeSize(+b.dataset.size); if (!inSong) viewSettings(); return; }
    if (b.dataset.pictures) { prefs.pictures = b.dataset.pictures; savePrefs(); refreshView(); return; }
    if (b.dataset.themeSet) { prefs.theme = b.dataset.themeSet; savePrefs(); applyTheme(); viewSettings(); return; }
    switch (b.dataset.act) {
      case 'import': openImport(); break;
      case 'select':
        state.selecting = !state.selecting; state.selected = new Set();
        viewSongs(); break;
      case 'select-all': state.selected = new Set(state.visible); fillList(); break;
      case 'select-clear': state.selected = new Set(); fillList(); break;
      case 'delete-selected':
        if (confirmDelete([...state.selected])) { state.selecting = false; state.selected = new Set(); viewSongs(); }
        break;
      case 'set-selected': openAddToSet([...state.selected].map(byId).filter(Boolean), endSelect); break;
      case 'tag-selected': openTagSongs([...state.selected].map(byId).filter(Boolean), endSelect); break;
      case 'delete-song': if (confirmDelete([s.id])) go('#/'); break;
      case 'unset-song': {
        const set = state.set, at = state.setIdx, item = set.items[at];
        if (!confirm(`Take “${s.title}” out of “${set.name}”?\n\nThe song stays in your library.`)) break;
        set.items.splice(at, 1);
        set.updated = Date.now(); saveSets();
        go('#/set/' + enc(set.id));
        toast(`Taken out of “${set.name}”`, 'Undo', () => {
          const now = setById(set.id);
          if (!now) return;
          now.items.splice(Math.min(at, now.items.length), 0, item);
          now.updated = Date.now(); saveSets(); route();
        });
        break;
      }
      case 'share-lib': openShare(songs, 'your library', setlists); break;
      case 'fav': toggleFav(s); break;
      case 'add-to-set': openAddToSet([s]); break;
      case 'share-song': openShare([s], `“${s.title}”`); break;
      case 'print': window.print(); break;
      case 'listen': openListen(s); break;
      case 'flip-key': {
        const flips = $$('.key-flip', main);
        const show = !flips.some((f) => f.classList.contains('flipped'));
        flips.forEach((f) => f.classList.toggle('flipped', show));
        clearTimeout(state.flipTimer);
        if (show) state.flipTimer = setTimeout(() => flips.forEach((f) => f.classList.remove('flipped')), 3000);
        break;
      }
      case 'scroll': startScroll(); break;
      case 'metro': toggleMetro(); break;
      case 'stage': enterStage(); break;
      case 'new-set': newSet(); break;
      case 'view': openView(); break;
      case 'more': openMore(); break;
      case 'fit': openFit(s, state.set, state.setIdx); break;
      case 'info': b.classList.toggle('open'); break;
    }
  }

  function toggleFav(s) {
    if (!s) return;
    const on = !isFav(s.id);
    prefs.favs = on ? [...prefs.favs, s.id] : prefs.favs.filter((x) => x !== s.id);
    savePrefs();
    const b = main.querySelector('[data-act="fav"]');
    if (b) { b.classList.toggle('on', on); b.innerHTML = icon('star', on ? 'fill star' : ''); b.title = on ? 'Remove from favorites' : 'Add to favorites'; }
    renderNav();
    toast(on ? 'Added to favorites' : 'Removed from favorites');
  }

  /* ================= setlists ================= */
  function isoDay(d) {
    const pad = (n) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  }
  function nextSunday() {
    const d = new Date();
    d.setDate(d.getDate() + ((7 - d.getDay()) % 7));
    return isoDay(d);
  }
  const bySetDate = (a, b) => (b.date || '').localeCompare(a.date || '') || (b.updated || 0) - (a.updated || 0);
  function dateParts(iso) {
    const d = iso ? new Date(iso + 'T12:00:00') : null;
    if (!d || isNaN(d)) return { wd: 'Set', day: '•', long: 'No date' };
    return {
      wd: d.toLocaleDateString(undefined, { weekday: 'short' }),
      day: d.getDate(),
      long: d.toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }),
    };
  }

  /* A setlist can be split into Worship and Praise. Each item then carries its part, so the split syncs and shares with the songs. */
  const PARTS = { worship: 'Worship', praise: 'Praise' };
  const otherPart = (p) => (p === 'praise' ? 'worship' : 'praise');
  const isSplit = (set) => set.items.some((i) => PARTS[i.part]);
  const cleanItem = (i) => ({ songId: i.songId, key: String(i.key || ''), ...(PARTS[i.part] ? { part: i.part } : {}),
    ...(i.singer ? { singer: String(i.singer) } : {}), ...(Array.isArray(i.low) ? { low: i.low.map(String) } : {}) });
  /** The part a song's own tags suggest, or '' when they say nothing (or both). */
  function tagPart(song) {
    const tags = song ? tagsOf(song).map((x) => x.toLowerCase()) : [];
    const w = tags.includes('worship'), p = tags.includes('praise');
    return w === p ? '' : w ? 'worship' : 'praise';
  }
  /** Keep each part's songs together, in the given order. A song with no part joins the one before it. */
  function groupParts(set, first) {
    let last = first;
    for (const i of set.items) { if (!PARTS[i.part]) i.part = last; last = i.part; }
    set.items = [...set.items.filter((i) => i.part === first), ...set.items.filter((i) => i.part !== first)];
  }
  const firstPart = (set) => (set.items.find((i) => PARTS[i.part]) || {}).part || 'worship';
  function addToSet(set, ids, part) {
    const split = part || isSplit(set), first = firstPart(set), singer = setSingerOf(set);
    for (const id of ids) {
      const it = { songId: id, key: '', ...(singer ? { singer } : {}) };
      if (split) it.part = part || tagPart(byId(id)) || (set.items[set.items.length - 1] || {}).part || first;
      set.items.push(it);
    }
    if (split) groupParts(set, first);
  }

  function newSet(withSongs = []) {
    const date = nextSunday();
    const set = { id: uid(), name: 'Sunday Service', date, notes: '', items: withSongs.map((s) => ({ songId: s.id, key: '' })), updated: Date.now() };
    setlists.push(set);
    saveSets();
    return set;
  }

  let editingSet = ''; // id of the setlist open for editing; every other setlist shows as a clean list

  function viewSets() {
    document.title = 'Setlists · Stobite Chords';
    const list = [...setlists].sort(bySetDate);
    main.innerHTML = `
      <header class="topbar">
        <div class="tb-title"><h1>Setlists</h1><p class="sub">${list.length} setlist${list.length === 1 ? '' : 's'}</p></div>
        <div class="tb-actions"><button class="btn primary" id="newSet">${icon('plus')}<span>New setlist</span></button>${cogBtn()}</div>
      </header>
      <div class="content">
        ${list.length ? `<div class="set-grid">${list.map((s) => {
          const d = dateParts(s.date);
          const items = s.items.map((it) => ({ it, song: byId(it.songId) })).filter((x) => x.song);
          return `<a class="set-card" href="#/set/${enc(s.id)}" style="--h:${hueOf(s.id)}">
            <span class="date-pill"><small>${esc(d.wd)}</small><b>${esc(d.day)}</b></span>
            <span class="sb"><h3>${esc(s.name)}</h3><p>${esc(d.long)} · ${items.length} song${items.length === 1 ? '' : 's'}</p>
              ${items.length ? `<ol>${items.slice(0, 4).map((x, n) => `${PARTS[x.it.part] && x.it.part !== (items[n - 1] || { it: {} }).it.part ? `<li class="pt">${PARTS[x.it.part]}</li>` : ''}<li><b>${esc(prettyKey(x.it.key || bandKey(x.song)))}</b>${esc(x.song.title)}</li>`).join('')}${items.length > 4 ? `<li>+ ${items.length - 4} more</li>` : ''}</ol>` : ''}
            </span></a>`;
        }).join('')}</div>`
          : emptyState('list', 'Plan your next service', 'Group songs into a setlist, choose the key for each one, then flip through them on stage.', `<button class="btn primary" id="newSet2">${icon('plus')}New setlist</button>`)}
      </div>`;
    const make = () => { const s = newSet(); editingSet = s.id; go('#/set/' + enc(s.id)); };
    $('#newSet').addEventListener('click', make);
    $('#newSet2')?.addEventListener('click', make);
  }

  /** A setlist in plain words, for a text or WhatsApp message: songs, keys and order. */
  // Messages can't carry formatting from here, so the headings use bold letter shapes, which look bold in any app.
  const boldCaps = (x) => x.toUpperCase().replace(/[A-Z]/g, (c) => String.fromCodePoint(0x1D5D4 + c.charCodeAt(0) - 65));
  /** Is the setlist's name just its date ("Wednesday, December 23, 2026", "Wed 23 Dec", "Wednesday"), or does it have the date in it? */
  function dateInName(set) {
    if (!set.date) return '';
    const d = new Date(set.date + 'T12:00:00');
    const words = (set.name.toLowerCase().match(/\p{L}+|\d+/gu) || []).map((w) => w.replace(/^0+(?=\d)/, ''));
    const forms = (o) => ['en-US', undefined].map((l) => d.toLocaleDateString(l, o).toLowerCase().replace(/\./g, ''));
    const months = [...forms({ month: 'long' }), ...forms({ month: 'short' })], days = [...forms({ weekday: 'long' }), ...forms({ weekday: 'short' })];
    const num = String(d.getDate()), mon = String(d.getMonth() + 1), yr = String(d.getFullYear());
    if (words.length && words.every((w) => days.includes(w))) return 'only'; // just "Wednesday", and the date is a Wednesday
    const numeric = /\d+[/.-]\d+/.test(set.name) && words.includes(num) && words.includes(mon);
    if (!numeric && !(words.includes(num) && words.some((w) => months.includes(w)))) return '';
    const known = new Set([...months, ...days, num, yr, yr.slice(2), ...(numeric ? [mon] : []), 'st', 'nd', 'rd', 'th', 'of', 'the']);
    return words.every((w) => known.has(w)) ? 'only' : 'has';
  }
  function setMessage(set) {
    const long = set.date ? dateParts(set.date).long : '', named = dateInName(set);
    const out = named === 'only' ? [long] : named === 'has' || !long ? [set.name] : [set.name, long]; // the date is said once
    let part = '', n = 0;
    out.push('');
    for (const it of set.items) {
      const s = byId(it.songId);
      if (!s) continue;
      if (PARTS[it.part] && it.part !== part) { if (n) out.push(''); out.push(boldCaps(PARTS[part = it.part])); }
      const key = it.key || bandKey(s);
      const info = [key && prettyKey(key), hasTempo(s) && `${s.tempo}bpm`].filter(Boolean).join(', ');
      out.push(`${++n}. ${s.title}${info ? ` (${info})` : ''}`);
    }
    if ((set.notes || '').trim()) out.push('', set.notes.trim());
    return out.join('\n');
  }
  function openSetMessage(set) {
    const text = setMessage(set);
    const d = modal(`
      <h2>Send as message</h2>
      <pre class="msg">${esc(text)}</pre>
      <div class="row"><form method="dialog"><button class="btn ghost">Close</button></form>
        <button class="btn ${navigator.share ? 'soft' : 'primary'}" data-m="copy">${icon('copy')}Copy</button>
        ${navigator.share ? `<button class="btn primary" data-m="send">${icon('share')}Send</button>` : ''}</div>`);
    d.addEventListener('click', async (e) => {
      const m = e.target.closest('[data-m]')?.dataset.m;
      if (!m) return;
      if (m === 'send') {
        try { await navigator.share({ text }); d.close(); } catch (err) { if (err && err.name !== 'AbortError') toast('Could not open sending. Tap Copy instead'); }
        return;
      }
      const ok = await copyText(text);
      if (ok) d.close();
      toast(ok ? 'Copied. Paste it in a message' : 'Could not copy on this browser');
    });
  }
  /** The setlist as a plain list to read and play from. Edit opens the controls. */
  function showSet(set) {
    const n = set.items.length;
    let part = '';
    const rows = set.items.map((it, i) => {
      const s = byId(it.songId), key = s && (it.key || bandKey(s));
      const head = PARTS[it.part] && it.part !== part ? `<div class="part-h"><h2>${PARTS[part = it.part]}</h2></div>` : '';
      return head + (s ? `<a class="set-item" href="#/set/${enc(set.id)}/${i}" style="--h:${hueOf(s.title)}">
          <span class="num">${i + 1}</span>
          <span class="si-body"><b>${esc(s.title)}</b><small>${esc(byline(s))}${s.tempo ? ` · ${esc(s.tempo)} bpm` : ''}</small>${fitLine(s, it, i)}</span>
          ${key ? `<span class="si-keyv">${esc(prettyKey(key))}</span>` : ''}</a>`
        : `<div class="set-item" style="--h:0"><span class="num">${i + 1}</span><span class="si-body"><b>Missing song</b><small>It was deleted from the library</small></span></div>`);
    }).join('');
    main.innerHTML = `
      <header class="topbar">
        <a class="btn ghost" href="#/sets">${icon('chevL')}<span>Setlists</span></a>
        <div class="tb-actions">
          <button class="btn ghost icon-only" id="shareSet" title="Share setlist">${icon('share')}</button>
          <button class="btn soft" id="editSet">${icon('edit')}<span>Edit</span></button>
          <a class="btn primary" href="#/set/${enc(set.id)}/0">${icon('play', 'fill')}<span>Start</span></a>
        </div>
      </header>
      <div class="content narrow set-view">
        <h1>${esc(set.name)}</h1>
        <p class="sub">${set.date ? `${esc(dateParts(set.date).long)} · ` : ''}${n} song${n === 1 ? '' : 's'}</p>
        ${(set.notes || '').trim() ? `<p class="set-notes">${esc(set.notes.trim())}</p>` : ''}
        <div class="set-acts">
          <button class="btn soft" id="msgSet">${icon('share')}Send as message</button>
        </div>
        <div class="set-items">${rows}</div>
      </div>`;
    $('#msgSet').addEventListener('click', () => openSetMessage(set));
    const tapFit = (e) => {
      const b = e.target.closest('[data-fit]');
      if (!b || (e.type === 'keydown' && e.key !== 'Enter')) return;
      e.preventDefault(); e.stopPropagation();
      openFit(byId(set.items[+b.dataset.fit].songId), set, +b.dataset.fit);
    };
    $('.set-items').addEventListener('click', tapFit);
    $('.set-items').addEventListener('keydown', tapFit);
    $('#shareSet').addEventListener('click', () => openShare(set.items.map((it) => byId(it.songId)).filter(Boolean), `“${set.name}”`, [set]));
    $('#editSet').addEventListener('click', () => { editingSet = set.id; viewSet(set.id); window.scrollTo(0, 0); });
  }

  function viewSet(id) {
    const set = setById(id);
    if (!set) { go('#/sets'); return; }
    document.title = `${set.name} · Stobite Chords`;
    if (!set.items.length) editingSet = set.id; // nothing to show yet, so go straight to adding songs
    if (editingSet !== set.id) { showSet(set); return; }
    main.innerHTML = `
      <header class="topbar">
        <a class="btn ghost" href="#/sets">${icon('chevL')}<span>Setlists</span></a>
        <div class="tb-actions">
          <button class="btn ghost icon-only danger" id="delSet" title="Delete setlist">${icon('trash')}</button>
          <button class="btn primary" id="doneSet">Done</button>
        </div>
      </header>
      <div class="content narrow">
        <div class="card set-head">
          <input class="field title-input" id="setName" value="${esc(set.name)}" aria-label="Setlist name" placeholder="Setlist name">
          <div class="set-meta">
            <label class="pill-input">${icon('calendar')}<input type="date" id="setDate" value="${esc(set.date || '')}"></label>
            <span id="singAll"></span>
            <span class="count" id="setCount"></span>
            <span class="split-btns" id="splitBtns"></span>
          </div>
          <div class="field"><textarea id="setNotes" rows="2" placeholder="Notes for the team — who's leading, special moments…">${esc(set.notes || '')}</textarea></div>
        </div>
        <div class="set-items" id="items"></div>
        <button class="btn add-songs" id="addSongs">${icon('plus')}Add songs</button>
      </div>`;
    const save = () => { set.updated = Date.now(); saveSets(); };
    $('#setName').addEventListener('input', (e) => { set.name = e.target.value.trim() || 'Untitled setlist'; save(); });
    $('#setName').addEventListener('change', renderNav);
    $('#setDate').addEventListener('change', (e) => { set.date = e.target.value; save(); });
    $('#setNotes').addEventListener('input', (e) => { set.notes = e.target.value; save(); });
    $('#doneSet').addEventListener('click', () => {
      if (!set.items.length) { go('#/sets'); return; }
      editingSet = ''; viewSet(set.id); window.scrollTo(0, 0);
    });
    $('#delSet').addEventListener('click', () => {
      if (!confirm(`Delete the setlist “${set.name}”? Your songs stay in the library.`)) return;
      trashPut('sets', set);
      setlists = setlists.filter((x) => x !== set);
      saveSets(); toast('Setlist deleted. You can bring it back in Settings → Recently deleted.'); go('#/sets');
    });
    $('#addSongs').addEventListener('click', () => openPicker(set, drawItems));
    let split = isSplit(set), first = firstPart(set); // remembered here so the headings stay while a part is empty
    $('#splitBtns').addEventListener('click', (e) => {
      const b = e.target.closest('[data-split]');
      if (!b) return;
      if (b.dataset.split === 'on') {
        split = true;
        for (const i of set.items) { const p = tagPart(byId(i.songId)); if (p) i.part = p; }
        first = set.items.length && PARTS[set.items[0].part] ? set.items[0].part : 'worship';
      } else if (b.dataset.split === 'swap') first = otherPart(first);
      else { split = false; for (const i of set.items) delete i.part; }
      if (split) groupParts(set, first);
      save(); drawItems();
    });

    function drawItems() {
      if (split) groupParts(set, first);
      const n = set.items.length, inPart = (p) => set.items.filter((i) => i.part === p).length;
      $('#addSongs').hidden = split;
      $('#splitBtns').innerHTML = split
        ? `${inPart('worship') && inPart('praise') ? `<button class="btn ghost" data-split="swap">${PARTS[otherPart(first)]} first</button>` : ''}<button class="btn ghost" data-split="off">Remove split</button>`
        : `<button class="btn soft" data-split="on">Split Worship / Praise</button>`;
      const all = setSingerOf(set), people = sortedSingers();
      $('#singAll').innerHTML = `<label class="pill-input">${icon('mic')}<select id="setSinger" aria-label="Who is singing"><option value="">${people.length ? 'Who’s singing?' : 'Singer'}</option>
        ${all === null ? '<option value="__mix" selected disabled>Different singers</option>' : ''}${people.map((x) => `<option value="${esc(x.id)}"${x.id === all ? ' selected' : ''}>${esc(x.name)}</option>`).join('')}<option value="__new">Add a singer…</option></select></label>`;
      $('#setCount').textContent = `${n} song${n === 1 ? '' : 's'}`;
      const rows = set.items.map((it, i) => {
        const s = byId(it.songId);
        if (!s) {
          return `<div class="set-item" style="--h:0"><span class="num">${i + 1}</span><span class="si-body"><b>Missing song</b><small>It was deleted from the library</small></span>
            <div class="si-btns"><button data-rm="${i}" title="Remove">${icon('x')}</button></div></div>`;
        }
        const usual = bandKey(s), k = keyInfo(usual), now = it.key || usual;
        const opts = k ? KEYS.filter((x) => keyInfo(x).minor === k.minor) : [];
        for (const x of [usual, now]) if (k && !opts.includes(x)) opts.unshift(x);
        return `<div class="set-item ed" style="--h:${hueOf(s.title)}">
          <span class="num">${i + 1}</span>
          <a class="si-body" href="#/set/${enc(set.id)}/${i}"><b>${esc(s.title)}</b><small>${esc(byline(s))}${s.tempo ? ` · ${esc(s.tempo)} bpm` : ''}</small></a>
          ${k ? `<select class="si-key" data-key="${i}" aria-label="Key for this service">${opts.map((x) =>
            `<option value="${x === usual ? '' : esc(x)}"${now === x ? ' selected' : ''}>${esc(prettyKey(x))}</option>`).join('')}</select>` : ''}
          <div class="si-btns">
            ${split ? `<button class="to-part" data-to="${i}" title="Move to ${PARTS[otherPart(it.part)]}">${it.part === first ? '↓' : '↑'} ${PARTS[otherPart(it.part)]}</button>` : ''}
            <button data-mv="${i}" data-d="-1" title="Move up" ${i === 0 && (!split || it.part === first) ? 'disabled' : ''}>${icon('up')}</button>
            <button data-mv="${i}" data-d="1" title="Move down" ${i === n - 1 && (!split || it.part !== first) ? 'disabled' : ''}>${icon('down')}</button>
            <button data-rm="${i}" title="Remove from setlist">${icon('x')}</button>
          </div>
          ${people.length ? `<div class="si-sing"><select class="si-key" data-singer-of="${i}" aria-label="Who sings this song"><option value="">No singer</option>${people.map((x) => `<option value="${esc(x.id)}"${x.id === it.singer ? ' selected' : ''}>${esc(x.name)}</option>`).join('')}</select>${fitLine(s, it, i, false)}</div>` : ''}
          </div>`;
      });
      $('#items').innerHTML = split
        ? [first, otherPart(first)].map((p) => {
          const c = inPart(p);
          return `<div class="part-h ${p}"><h2>${PARTS[p]}</h2><small>${c} song${c === 1 ? '' : 's'}</small><button class="btn ghost" data-add="${p}">${icon('plus')}Add songs</button></div>
            ${rows.filter((_, i) => set.items[i].part === p).join('') || `<div class="part-empty">No ${p} songs yet</div>`}`;
        }).join('')
        : rows.join('') || `<div class="empty" style="padding:28px 20px"><p style="margin:0">No songs yet. Add a few below.</p></div>`;
    }
    $('#items').addEventListener('click', (e) => {
      const mv = e.target.closest('[data-mv]'), rm = e.target.closest('[data-rm]'), to = e.target.closest('[data-to]'), add = e.target.closest('[data-add]'), fit = e.target.closest('[data-fit]');
      if (fit) openFit(byId(set.items[+fit.dataset.fit].songId), set, +fit.dataset.fit, () => { if (document.contains($('#items'))) drawItems(); });
      else if (add) openPicker(set, drawItems, add.dataset.add);
      else if (to) {
        // up into the first part = its last song; down into the second = its first song
        const it = set.items[+to.dataset.to];
        it.part = otherPart(it.part);
        set.items = set.items.filter((x) => x !== it);
        const at = set.items.filter((x) => x.part === first).length;
        set.items.splice(at, 0, it);
        save(); drawItems();
      } else if (mv) {
        const i = +mv.dataset.mv, j = i + +mv.dataset.d;
        // at the edge of a part, the arrow carries the song over into the other one
        if (split && (set.items[j] || {}).part !== set.items[i].part) set.items[i].part = otherPart(set.items[i].part);
        else [set.items[i], set.items[j]] = [set.items[j], set.items[i]];
        save(); drawItems();
      } else if (rm) {
        set.items.splice(+rm.dataset.rm, 1);
        save(); drawItems();
      }
    });
    $('#items').addEventListener('change', (e) => {
      const sel = e.target.closest('[data-key]'), who = e.target.closest('[data-singer-of]');
      if (who) { const it = set.items[+who.dataset.singerOf]; if (who.value) it.singer = who.value; else delete it.singer; }
      else if (sel) set.items[+sel.dataset.key].key = sel.value;
      else return;
      save(); drawItems();
    });
    $('#singAll').addEventListener('change', (e) => {
      const give = (id) => { set.singer = id; for (const it of set.items) { if (id) it.singer = id; else delete it.singer; } save(); drawItems(); };
      if (e.target.value === '__new') { openSingerEditor(null, (x) => { if (x) give(x.id); }); drawItems(); } else give(e.target.value);
    });
    drawItems();
  }

  function openPicker(set, done, part) {
    const chosen = new Set();
    const inSet = new Set(set.items.map((x) => x.songId));
    const d = modal(`
      <h2>Add songs</h2>
      <p>Pick ${part ? `${part} ` : ''}songs for “${esc(set.name)}”.</p>
      <div class="searchbar sm">${icon('search')}<input type="search" id="pq" placeholder="Search songs…" autocomplete="off"></div>
      <div class="pick-list" id="pl"></div>
      <div class="row"><form method="dialog"><button class="btn ghost" autofocus>Cancel</button></form><button class="btn primary" id="pAdd" disabled>Add</button></div>`); // autofocus on Cancel keeps the phone keyboard closed until the search box is tapped
    const draw = () => {
      const q = $('#pq', d).value.trim().toLowerCase();
      const r = (s) => { const t = s.title.toLowerCase(); return !q || t.startsWith(q) ? 0 : t.includes(q) ? 1 : `${s.artist} ${featOf(s).join(' ')}`.toLowerCase().includes(q) ? 2 : 9; };
      $('#pl', d).innerHTML = [...songs].filter((s) => r(s) < 9).sort((a, b) => r(a) - r(b) || a.title.localeCompare(b.title))
        .map((s) => `<label class="pick-row" style="--h:${hueOf(s.title)}"><input type="checkbox" value="${esc(s.id)}"${chosen.has(s.id) ? ' checked' : ''}>
          <span class="av">${esc(prettyKey(bandKey(s)))}</span><span><b>${esc(s.title)}</b><small>${esc(byline(s))}</small></span>${inSet.has(s.id) ? '<em>In set</em>' : ''}</label>`).join('')
        || '<p style="padding:12px 8px">No songs match.</p>';
    };
    $('#pq', d).addEventListener('input', draw);
    $('#pl', d).addEventListener('change', (e) => {
      if (e.target.checked) chosen.add(e.target.value); else chosen.delete(e.target.value);
      const b = $('#pAdd', d);
      b.disabled = !chosen.size;
      b.textContent = chosen.size ? `Add ${chosen.size} song${chosen.size > 1 ? 's' : ''}` : 'Add';
    });
    $('#pAdd', d).addEventListener('click', () => {
      addToSet(set, chosen, part);
      set.updated = Date.now(); saveSets();
      toast(`Added ${chosen.size} song${chosen.size > 1 ? 's' : ''}`);
      d.close(); done();
    });
    draw();
  }

  /** Add one song, or several picked on the Songs page, to a setlist. */
  function openAddToSet(list, done) {
    const one = list.length === 1, what = one ? `“${list[0].title}”` : `${list.length} songs`;
    const sets = [...setlists].sort(bySetDate);
    const d = modal(`
      <h2>Add to setlist</h2>
      <p>Add ${esc(what)} to a service.</p>
      <div class="stack">
        ${sets.map((x) => { const n = list.filter((s) => x.items.some((i) => i.songId === s.id)).length;
          return `<button class="btn" data-set="${esc(x.id)}">${icon('list')}<span style="flex:1;text-align:left">${esc(x.name)}<br><small class="sub">${esc(dateParts(x.date).long)}</small></span>${n ? `<small class="sub">${one ? 'Already in' : `${n} already in`}</small>` : ''}</button>`; }).join('')}
        <button class="btn soft" data-set="__new">${icon('plus')}New setlist</button>
      </div>
      <div class="row"><form method="dialog"><button class="btn ghost">Close</button></form></div>`);
    d.addEventListener('click', (e) => {
      const b = e.target.closest('[data-set]');
      if (!b) return;
      if (b.dataset.set === '__new') {
        const set = newSet(list);
        d.close(); renderNav(); toast('New setlist created'); go('#/set/' + enc(set.id));
        return;
      }
      const set = setById(b.dataset.set);
      // several at once: the ones already in that setlist aren't added twice
      const add = one ? list : list.filter((s) => !set.items.some((i) => i.songId === s.id));
      d.close();
      if (!add.length) { toast(`They are all in “${set.name}” already`); return; }
      const before = set.items.map((i) => ({ ...i }));
      addToSet(set, add.map((s) => s.id));
      set.updated = Date.now(); saveSets();
      done?.();
      const skipped = list.length - add.length;
      toast(`Added ${one ? '' : `${add.length} song${add.length === 1 ? '' : 's'} `}to “${set.name}”${skipped ? ` (${skipped} already there)` : ''}`, 'Undo', () => {
        const now = setById(set.id);
        if (!now) return;
        now.items = before; now.updated = Date.now(); saveSets(); toast('Taken out again');
      });
    });
  }

  /* ================= editor ================= */
  const CHORD_GROUPS = () => [
    { label: 'Chords', sets: [{ items: ['1', '2', '3', '4', '5', '6', '7'] }, { items: [...new Set([...language.custom.map((c) => c.name).filter(Boolean), 'b7', 'b3', 'b6', '#4'])] }] },
    { label: 'Bass', sets: [{ items: ['5/4', '1/5', '4/1', '1/3', '4/5', '5/7', '2/5', '6/5', 'b7/5'] }, { kind: 'sym', items: ['[ ]', '♭', '♯', 'maj', 'min', 'm', '7', 'maj7', 'sus2', 'sus4', 'add9', '+', '°', '/'] }] },
    { label: 'Parts', sets: [{ kind: 'jump', items: ['@ Back here', '↩ Go back'] }, { kind: 'own', items: ['<Your own>'] }, { kind: 'sec', items: ['Intro', 'Verse', 'Pre-Chorus', 'Chorus', 'Bridge', 'Tag', 'Turnaround', 'Interlude', 'Instrumental', 'Refrain', 'Vamp', 'Outro', 'Ending'] }] },
  ];

  // Typing in the editor is kept on this device until it's saved, so closing it by accident loses nothing.
  const draftKey = () => (team ? spaceKey('drafts') : 'stobite-chords:drafts');
  function putDraft(key, id, draft) {
    const all = readJSON(key, {});
    if (draft) all[id] = draft; else if (all[id]) delete all[id]; else return;
    try { localStorage.setItem(key, JSON.stringify(all)); } catch { /* full: the editor still works, Save will say so */ }
  }
  addEventListener('pagehide', () => state.keepDraft?.());
  document.addEventListener('visibilitychange', () => { if (document.hidden) state.keepDraft?.(); });

  function viewEditor(id) {
    const existing = id ? byId(id) : null;
    if (id && !existing) { go('#/'); return; }
    const dKey = draftKey(), dId = id || 'new', draft = readJSON(dKey, {})[dId];
    const blank = { title: '', artist: '', key: '', tempo: '', time: '4/4', info: '', chart: '', tags: [] };
    const s = { ...(existing || blank), ...(draft ? draft.song : {}) };
    const changedSince = draft && existing && (existing.updated || 0) !== draft.updated;
    const keys = !s.key || KEYS.includes(s.key) ? KEYS : [s.key, ...KEYS];
    const times = TIMES.includes(s.time) ? TIMES : [s.time, ...TIMES];
    document.title = `${existing ? 'Edit' : 'New song'} · Stobite Chords`;
    document.body.classList.toggle('bass', state.part === 'bass');
    main.innerHTML = `
      <header class="topbar lined">
        <a class="btn ghost" href="${existing ? '#/s/' + enc(id) : '#/'}">${icon('x')}<span>Cancel</span></a>
        <div class="tb-title" style="text-align:center"><b>${existing ? 'Edit song' : 'New song'}</b></div>
        <div class="tb-actions">
          ${existing ? `<button class="btn ghost icon-only danger" id="del" title="Delete song">${icon('trash')}</button>` : ''}
          <button class="btn primary" id="save">Save</button>
        </div>
      </header>
      <div class="content wrap-editor" style="padding-top:16px">
        ${draft ? `<div class="warn-bar draft-bar">${icon('info')}<span><b>Your unsaved ${existing ? 'changes are' : 'song is'} back.</b> ${changedSince ? 'This song was also changed somewhere else since then. Saving replaces that.' : `Tap Save to keep ${existing ? 'them' : 'it'}.`}</span>
          <button type="button" class="btn ghost" id="dropDraft">${existing ? 'Use the saved song' : 'Start again'}</button></div>` : ''}
        <form class="card" id="f" onsubmit="return false">
          <div class="fields">
            <label class="field full">Title<input name="title" required value="${esc(s.title)}" placeholder="Song title"></label>
            <div class="field full">Artist / writer
              <span class="apick"><select name="artistSel" aria-label="Artist"></select></span>
              <input type="hidden" name="artist" value="${esc(s.artist)}">
              <div id="portraitBox"></div></div>
            <label class="field">Original key<select name="key"><option value=""${s.key ? '' : ' selected'}>Not set</option>${keys.map((k) => `<option value="${esc(k)}"${k === s.key ? ' selected' : ''}>${esc(prettyKey(k))}</option>`).join('')}</select></label>
            <label class="field">We play it in<select name="playKey"><option value="">Same key</option>${keys.map((k) => `<option value="${esc(k)}"${k === s.playKey ? ' selected' : ''}>${esc(prettyKey(k))}</option>`).join('')}</select></label>
          </div>
          <details class="more-d" id="moreD">
          <summary><b>More details</b><small id="moreSum"></small>${icon('down')}</summary>
          <div class="fields">
            <div class="field full">Featuring (optional)
              <div class="feat-chips" id="featChips"></div>
              <span class="apick"><select name="featSel" aria-label="Add a featured artist"></select></span>
              <input type="hidden" name="featuring" value="${esc(s.featuring || '')}"></div>
            <div class="field">Tempo (bpm)<div class="with-btn"><input name="tempo" type="number" inputmode="numeric" min="20" max="300" value="${esc(s.tempo)}" placeholder="72" aria-label="Tempo"><button type="button" class="btn soft" id="tap" title="Tap along to the beat">${icon('hand')}Tap</button></div></div>
            <label class="field time">Time<select name="time">${times.map((t) => `<option${t === s.time ? ' selected' : ''}>${esc(t)}</option>`).join('')}</select></label>
            <div class="field full">Tags<input name="tags" value="${esc((s.tags || []).join(', '))}" placeholder="Worship, Communion…" autocomplete="off">
              <div class="tag-suggest" id="tagSug"></div></div>
 <div class="field full">YouTube link<div class="with-btn"><input name="video" inputmode="url" autocapitalize="off" value="${esc(s.video || '')}" placeholder="Paste a YouTube link (optional)"><button type="button" class="btn soft" id="ytFind" title="Search YouTube, then copy the link back here">${icon('search')}Find</button></div></div>
            <label class="field full">Info<textarea name="info" rows="2" placeholder="Feel, arrangement, capo, who leads it…">${esc(s.info)}</textarea></label>
          </div>
          </details>
          <details class="more-d" id="peakD"${state.openPeaks ? ' open' : ''}>
          <summary><b>Highest notes</b><small id="peakSum"></small>${icon('down')}</summary>
          <div id="peakBox"></div>
          </details>
        </form>
        <div class="split${prefs.edPreview === false ? ' no-pv' : ''}" id="edSplit">
          <div class="card pane">
            <div class="pane-h"><h2>Lyrics &amp; chords</h2><span class="pane-acts"><button type="button" class="link" id="pvToggle">${prefs.edPreview === false ? 'Show preview' : 'Hide preview'}</button><button type="button" class="link" id="helpBtn"><span class="hide-sm">How to write chords</span><span class="only-sm">Help</span></button></span></div>
            <div class="get-lyrics">
              <button type="button" class="btn soft" id="findBtn">${icon('globe')}Find lyrics online</button>
            </div>
            <div class="chordbar" id="cbar">
              ${CHORD_GROUPS().map((g) => `<div class="cb-group"><span class="cb-label">${g.label}</span><div class="cb-row">${g.sets.map((st) => st.items.map((x) => st.kind === 'own' ? `<button type="button" class="secb own" data-own="1" title="Make your own section, e.g. &lt;Way Maker&gt;">${esc(x)}</button>`
                : st.kind === 'sec'
                ? `<button type="button" class="secb" data-sec="${esc(x)}">${esc(x)}</button>`
                : st.kind === 'jump' ? `<button type="button" class="secb jumpb" data-jump="${esc(x[0])}" title="${x[0] === '@' ? 'Put at the end of the line to go back to' : 'Put at the end of the line the arrow starts from'}">${esc(x)}</button>`
                : st.kind === 'sym' ? `<button type="button" class="symb" data-ins="${esc(x)}" title="Type ${esc(x)}">${esc(x)}</button>`
                : `<button type="button" data-ins="[${esc(x)}]">${esc(prettyName(x))}</button>`).join('')).join('<i class="cb-sep"></i>')}</div></div>`).join('')}
              <button type="button" class="cb-toggle" id="cbToggle" aria-label="Hide buttons">${icon('chevU')}</button>
            </div>
            <textarea id="chartInput" spellcheck="false" autocapitalize="sentences" placeholder="Verse 1&#10;[1]Jesus is the [7]answer&#10;&#10;— or put the chords on the line above —&#10;&#10;1                   7&#10;Jesus is the answer">${esc(s.chart)}</textarea>
          </div>
          <div class="card pane preview-card">
            <div class="pane-h"><h2>Preview</h2><span class="sub">${state.part === 'bass' ? 'Bass view' : state.part === 'lyrics' ? 'Lyrics view' : 'Keys view'} · ${{ numbers: 'numbers', solfa: 'solfa', letters: 'letters' }[prefs.mode]}</span></div>
            <div class="chart preview" id="preview"></div>
          </div>
        </div>
        <details class="card help" id="help">
          <summary>${icon('help')}How to write chords</summary>
          <p><b>Option 1: brackets.</b> Put the chord in square brackets right before the word or syllable where it's played:</p>
          <pre>[1]Jesus is the [7]answer
for the world to[6]day [b7/5]</pre>
          <p><b>Option 2: chords above.</b> Type the chords on their own line and line them up with spaces over the lyric (the box uses fixed-width letters so it lines up):</p>
          <pre>1                   7
Jesus is the answer</pre>
          <p><b>Numbers:</b> <code>1</code>–<code>7</code>. Add <code>m</code> for minor (<code>6m</code>), plus anything like <code>7</code>, <code>maj7</code>, <code>sus4</code>, <code>°</code>, <code>add9</code>. Flats and sharps can go before or after the number: <code>♭7</code>, <code>6♭</code>, <code>5♯</code>, <code>♯4</code>. Type the word <code>flat</code> or <code>sharp</code> (or <code>b</code> / <code>#</code>) and it turns into ♭ / ♯.</p>
          <p><b>Augmented &amp; diminished:</b> type <code>aug</code> or <code>+</code> (<code>1+</code>), and <code>dim</code> or <code>°</code> (<code>2°</code>, <code>7°7</code>). Half-diminished: <code>ø</code> or <code>m7b5</code>.</p>
          <p><b>Tap any chord</b> on a song to see the notes in it, on a keyboard, with their numbers and sol-fa.</p>
          <p><b>Slash chords:</b> <code>1/5</code> means 1 over 5 in the bass. Keys see <code>1/5</code>; bass sees just <code>5</code>.</p>
          <p><b>Letter chords</b> like <code>G</code>, <code>C/E</code>, <code>Em</code> are fine too. They're turned into numbers using the song's key when you save.</p>
          <p><b>Sections:</b> put <code>Verse 1</code>, <code>Chorus</code>, <code>Bridge</code>… on their own line, or anything in braces like <code>{Vamp}</code>. Each gets its own colour. Lines starting with <code>#</code> are small notes.</p>
          <p><b>Go back arrow:</b> put <code>@A</code> at the end of the line to go back to, and <code>↩A</code> at the end of the line where they go back from (or tap <b>@ Back here</b> and <b>↩ Go back</b>). A curvy arrow down the left joins them. Use a different letter for each one (<code>@B</code> / <code>↩B</code>…), even into another part. A <code>↩</code> with no letter goes back to the top of that part.</p>
          <p><b>Repeats:</b> put <code>x2</code> at the end of a line and it shows as a small tag.</p>
        </details>
      </div>`;

    const f = $('#f'), ta = $('#chartInput'), pv = $('#preview');
    const draw = () => {
      if (prefs.edPreview === false) return; // preview turned off: skip the work
      const key = f.key.value;
      pv.innerHTML = renderChart(ta.value, { mode: prefs.mode, part: state.part, songKey: key, viewKey: key })
        || '<p class="sub">Your chart will show here as you type.</p>';
    };
    $('#pvToggle').addEventListener('click', (e) => {
      prefs.edPreview = prefs.edPreview === false; savePrefs();
      $('#edSplit').classList.toggle('no-pv', !prefs.edPreview);
      e.currentTarget.textContent = prefs.edPreview ? 'Hide preview' : 'Show preview';
      draw();
    });
    // Typing "flat" or "sharp" inside a chord turns into ♭ / ♯ straight away (lyrics are left alone).
    ta.addEventListener('input', () => {
      const before = ta.value;
      if (/flat|sharp/i.test(before)) {
        const after = before.split('\n').map((line) => {
          if (isChordLine(line)) {
            // keep each chord in the same column so it stays over the right word
            return line.replace(/\S+/g, (t) => { const n = isChordTok(t) ? symbolizeTok(t) : t; return n + ' '.repeat(t.length - n.length); });
          }
          return line.replace(/\[([^\]]*)\]/g, (m, c) => '[' + symbolizeTok(c) + ']');
        }).join('\n');
        if (after !== before) {
          const pos = ta.selectionStart + (after.length - before.length);
          ta.value = after;
          ta.setSelectionRange(pos, pos);
        }
      }
      draw();
    });
    f.key.addEventListener('change', draw);
    draw();

    // tags
    const parseTags = () => f.tags.value.split(',').map((t) => t.trim()).filter(Boolean);
    const drawTags = () => {
      const cur = parseTags().map((t) => t.toLowerCase());
      const sugg = [...new Set([...TAG_SUGGESTIONS, ...allTags()])];
      $('#tagSug').innerHTML = sugg.map((t) => `<button type="button" class="chip${cur.includes(t.toLowerCase()) ? ' on' : ''}" data-tag="${esc(t)}">${esc(t)}</button>`).join('');
    };
    $('#tagSug').addEventListener('click', (e) => {
      const c = e.target.closest('[data-tag]');
      if (!c) return;
      const t = c.dataset.tag, cur = parseTags();
      const has = cur.some((x) => x.toLowerCase() === t.toLowerCase());
      f.tags.value = (has ? cur.filter((x) => x.toLowerCase() !== t.toLowerCase()) : [...cur, t]).join(', ');
      drawTags();
    });
    f.tags.addEventListener('input', drawTags);
    drawTags();

    // More details stays shut until wanted; the line says what's filled in
    const drawMore = () => {
      const n = f.featuring.value.split('|').filter((x) => x.trim()).length;
      $('#moreSum').textContent = [n ? `ft. ${n}` : '', f.tempo.value ? `${f.tempo.value} bpm` : '', existing || f.tempo.value ? f.time.value : '', ...parseTags(),
        f.video.value.trim() ? 'YouTube' : '', f.info.value.trim() ? 'Info' : ''].filter(Boolean).join(' · ') || 'Tempo, time, tags, featuring, YouTube, info';
    };
    $('#moreD').addEventListener('toggle', drawMore);

    // tap tempo
    let taps = [];
    $('#tap').addEventListener('click', (e) => {
      const now = performance.now();
      if (taps.length && now - taps[taps.length - 1] > 2000) taps = [];
      taps.push(now);
      taps = taps.slice(-6);
      if (taps.length >= 2) {
        const avg = (taps[taps.length - 1] - taps[0]) / (taps.length - 1);
        f.tempo.value = Math.round(60000 / avg);
      }
      const b = e.currentTarget;
      b.classList.remove('tap-flash'); void b.offsetWidth; b.classList.add('tap-flash');
    });

    // Keep the phone keyboard open while tapping chord buttons.
    $('#cbar').addEventListener('pointerdown', (e) => { if (e.target.closest('button')) e.preventDefault(); });
    $('#cbar').addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      if (b.id === 'cbToggle') { const c = $('#cbar'); c.classList.toggle('closed'); b.setAttribute('aria-label', c.classList.contains('closed') ? 'Show buttons' : 'Hide buttons'); return; }
      const start = ta.selectionStart, end = ta.selectionEnd;
      let ins = b.dataset.ins;
      if (ins === '[ ]') ins = '[]', b.dataset.back = '1'; else delete b.dataset.back;
      if (b.dataset.jump) {
        // goes at the end of the line the cursor is on. @ gets the next free letter; ↩ takes the letter of the nearest @ above
        const v = ta.value, eol = v.indexOf('\n', end) < 0 ? v.length : v.indexOf('\n', end);
        const sol = v.lastIndexOf('\n', start - 1) + 1, cur = v.slice(sol, eol);
        const all = v.split('\n').map((l) => splitJumps(l).marks).flat();
        let mark;
        if (b.dataset.jump === '@') {
          const used = new Set(all.filter((k) => k[0] === '@').map((k) => k.slice(1).toUpperCase()));
          mark = '@' + ([...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].find((c) => !used.has(c)) || '');
        } else {
          const above = v.slice(0, eol).split('\n').map((l) => splitJumps(l).marks).flat().filter((k) => k[0] === '@');
          mark = '↩' + (above.length ? above[above.length - 1].slice(1) : '');
        }
        if (!splitJumps(cur).marks.some((k) => k[0] === mark[0])) {
          const trimmed = cur.replace(/\s+$/, '');
          ta.setRangeText((trimmed ? trimmed + ' ' : '') + mark, sol, eol, 'end');
        }
        ta.focus(); draw(); return;
      }
      if (b.dataset.own) {
        const before = ta.value[start - 1], after = ta.value[end];
        const lead = before && before !== '\n' ? '\n' : '';
        ta.setRangeText(lead + '<>' + (after && after !== '\n' ? '\n' : ''), start, end, 'end');
        const at = start + lead.length + 1;
        ta.setSelectionRange(at, at); ta.focus(); draw(); return;
      }
      if (b.dataset.sec) {
        // A heading needs its own line, but no blank lines around it.
        const before = ta.value[start - 1], after = ta.value[end];
        ins = (before && before !== '\n' ? '\n' : '') + b.dataset.sec + (after && after !== '\n' ? '\n' : '');
      }
      // just after a chord, "sus4", "m", "/" and so on belong to that chord: [5] + sus4 = [5sus4], [1/] + 3 = [1/3]
      const prev = start === end && /\[([^\][\n]+)\]$/.exec(ta.value.slice(0, start));
      const num = /^\[([^\]/]+)\]$/.exec(ins);
      if (prev && (b.classList.contains('symb') && ins !== '[]' || num && prev[1].endsWith('/'))) {
        ta.setRangeText(`[${prev[1]}${num ? num[1] : ins}]`, start - prev[0].length, start, 'end');
        ta.focus(); draw(); return;
      }
      ta.setRangeText(ins, start, end, 'end');
      if (b.dataset.back) ta.setSelectionRange(start + 1, start + 1);
      ta.focus();
      draw();
    });
    wireEditorExtras(f, ta, draw);
    drawMore();
    const peaks = wirePeaks(f, ta, s.peaks);
    if (state.openPeaks) { state.openPeaks = false; setTimeout(() => $('#peakD')?.scrollIntoView({ block: 'center' }), 50); }
    $('#helpBtn').addEventListener('click', () => { const h = $('#help'); h.open = true; h.scrollIntoView({ behavior: 'smooth' }); });

    const collect = () => ({
      title: f.title.value, artist: f.artist.value, featuring: f.featuring.value, key: f.key.value, playKey: f.playKey.value, tempo: f.tempo.value,
      time: f.time.value, tags: parseTags(), video: f.video.value, info: f.info.value, chart: ta.value, peaks: peaks.get(),
    });
    const base = draft ? draft.base : JSON.stringify(collect()); // the song before any typing
    let kept = draft ? JSON.stringify(draft.song) : base;
    const keep = () => {
      const song = collect(), now = JSON.stringify(song);
      if (now !== kept) {
        kept = now;
        putDraft(dKey, dId, now === base ? null : { song, base, updated: draft ? draft.updated : existing ? existing.updated || 0 : 0 });
      }
      return now !== base;
    };
    const timer = setInterval(keep, 1000);
    const stopKeeping = () => { clearInterval(timer); state.keepDraft = state.leaveEditor = null; };
    const dropDraft = () => { stopKeeping(); putDraft(dKey, dId, null); };
    state.keepDraft = keep;
    state.leaveEditor = () => {
      if (keep()) toast(existing ? 'Not saved yet. Your changes are kept for when you tap Edit again' : 'Not saved yet. Your song is kept: tap + to carry on');
      stopKeeping();
    };
    $('#dropDraft')?.addEventListener('click', () => {
      if (!confirm(existing ? 'Throw away your unsaved changes?' : 'Throw away this unsaved song?')) return;
      dropDraft(); viewEditor(id);
    });

    $('#save').addEventListener('click', () => {
      const title = f.title.value.trim();
      if (!title) { f.title.focus(); toast('Give the song a title'); return; }
      if (f.video.value.trim() && !ytParse(f.video.value)) { $('#moreD').open = true; f.video.focus(); toast('That doesn’t look like a YouTube link'); return; }
      const key = f.key.value;
      // letter chords are turned into numbers from the key, so they need one
      if (!key && convertLetters(ta.value, 'C').changed) { f.key.focus(); toast('Pick the key first: letter chords like G or Em are turned into numbers from it'); return; }
      const { text, changed } = convertLetters(ta.value.replace(/\s+$/, ''), key);
      const data = {
        title, artist: f.artist.value.trim(), key,
        featuring: [...new Set(f.featuring.value.split('|').map((x) => x.trim()).filter((x) => x && normName(x) !== normName(f.artist.value)))].join('|'),
        tempo: f.tempo.value ? Math.round(+f.tempo.value) : '',
        time: f.time.value, info: f.info.value.trim(), chart: text,
        // chords just went in: it doesn't need chords any more
        // chords just went in: it doesn't need chords any more; the key was changed: it's been checked
        tags: [...new Set(parseTags())].filter((t) => !(same(t, NEEDS) && hasChords(text) && !hasChords(existing ? existing.chart : ''))
          && !(same(t, NEED_KEY) && existing && key !== existing.key)
          && !(same(t, NEED_LYRICS) && hasWords(text)) && !(same(t, NEED_BPM) && +f.tempo.value > 0)), updated: Date.now(),
        playKey: f.playKey.value && f.playKey.value !== key ? f.playKey.value : '',
        video: f.video.value.trim(), peaks: peaks.get(),
      };
      let sid;
      if (existing) { Object.assign(existing, data); sid = existing.id; }
      else { sid = uid(); songs.push({ id: sid, ...data }); }
      if (!saveLibrary()) return;
      dropDraft();
      ensureArtists();
      toast(changed ? `Saved. ${changed} letter chord${changed > 1 ? 's' : ''} turned into numbers (key of ${prettyKey(key)})` : 'Saved');
      go('#/s/' + enc(sid));
    });
    $('#del')?.addEventListener('click', () => {
      if (confirmDelete([existing.id])) { dropDraft(); go('#/'); }
    });
  }

  /* ================= artists tab ================= */
  const initials = (n) => (String(n).replace(/\(.*?\)/g, '').match(/[A-Za-z0-9]+/g) || ['?']).slice(0, 2).map((w) => w[0].toUpperCase()).join('');
  const artistPic = (a, cls = '') => `<span class="art-pic ${cls}" style="--h:${hueOf(a.name)}">${a.photo ? `<img src="${esc(a.photo)}" alt="">` : `<i>${esc(initials(a.name))}</i>`}</span>`;

  function viewArtists() {
    document.title = 'Artists · Stobite Chords';
    const list = sortedArtists();
    main.innerHTML = `
      <header class="topbar">
        <div class="tb-title"><h1>Artists</h1><p class="sub">${list.length} artist${list.length === 1 ? '' : 's'}${team ? ' · shared with the team' : ''}</p></div>
        <div class="tb-actions"><button class="btn primary" id="artAdd">${icon('plus')}<span>Add artist</span></button>${cogBtn()}</div>
      </header>
      <div class="content">
        <div class="art-opts">
          <div class="searchbar sm">${icon('search')}<input type="search" id="artQ" placeholder="Search artists…" autocomplete="off"></div>
          <div class="seg" role="group" aria-label="Song pictures"><button data-pictures="portrait" aria-pressed="${prefs.pictures !== 'key'}">Show portraits</button><button data-pictures="key" aria-pressed="${prefs.pictures === 'key'}">Show keys</button></div>
        </div>
        <div class="art-grid" id="artGrid"></div>
      </div>`;
    const add = () => openArtistEditor(null, (out) => { if (out) go('#/artist/' + enc(out.id)); });
    const draw = () => {
      const q = normName($('#artQ').value);
      const shown = list.filter((a) => !q || normName(a.name).includes(q));
      $('#artGrid').innerHTML = shown.map((a) => {
        const n = songsBy(a).length;
        return `<a class="art-tile" href="#/artist/${enc(a.id)}">${artistPic(a)}<b>${esc(a.name)}</b><small>${n} song${n === 1 ? '' : 's'}</small></a>`;
      }).join('') || emptyState('mic', list.length ? 'No artists found' : 'No artists yet', list.length ? 'Try a different name.' : 'Artists appear when you add a song, or add one now.', list.length ? '' : `<button class="btn primary" id="artAdd2">${icon('plus')}Add artist</button>`);
      $('#artAdd2')?.addEventListener('click', add);
    };
    $('#artAdd').addEventListener('click', add);
    $('#artQ').addEventListener('input', draw);
    draw();
  }

  function viewArtist(id) {
    const a = artistById(id);
    if (!a) { go('#/artists'); return; }
    document.title = `${a.name} · Stobite Chords`;
    const list = songsBy(a).sort((x, y) => x.title.localeCompare(y.title));
    main.innerHTML = `
      <header class="topbar">
        <a class="btn ghost" href="#/artists">${icon('chevL')}<span>Artists</span></a>
        <div class="tb-actions"><button class="btn soft" id="artFind">${icon('globe')}<span>Find songs</span></button><button class="btn soft" id="artEdit">${icon('edit')}<span>Edit artist</span></button></div>
      </header>
      <div class="content">
        <div class="artist-head">${artistPic(a, 'lg')}<div><h1>${esc(a.name)}</h1><p class="sub">${list.length} song${list.length === 1 ? '' : 's'}${a.photo ? '' : ' · no portrait yet. Tap Edit artist to add one.'}</p></div></div>
        <div class="song-grid">${list.map((x) => songCard(x, false)).join('') || emptyState('music', 'No songs yet', 'Songs you add with this artist show up here.', '<a class="btn primary" href="#/new">' + icon('plus') + 'New song</a>')}</div>
      </div>`;
    $('#artFind').addEventListener('click', () => openArtistSongs(a));
    $('#artEdit').addEventListener('click', () => openArtistEditor(a, (out) => { if (out) viewArtist(out.id); else go('#/artists'); }));
  }

  /* ================= find an artist's songs online ================= */
  /** "Chris Tomlin - Good Good Father (Audio) (feat. X)" -> { title: "Good Good Father", feat: ["X"] } */
  function cleanTrack(name, artist) {
    let t = String(name || '').trim();
    const feat = [];
    t = t.replace(/\s*[([]\s*(?:feat\.?|ft\.?|featuring)\s+([^)\]]+)[)\]]/gi, (m, f) => { feat.push(...f.split(/\s*(?:,|&|\band\b)\s*/).map((x) => x.trim()).filter(Boolean)); return ''; });
    t = t.replace(/\s*[([]\s*(?:official|audio|lyrics?|lyric video|live|with chords|lyrics and chords|intro|video|acoustic|radio|single|remaster|stripped|demo|apple music|spotify|amazon|deluxe|bonus|edit\b|[^)\]]*\b(?:sessions?|version|mix|edit)\s*[)\]])[^)\]]*[)\]]/gi, '');
    t = t.replace(/\s+[-–]\s+(?:live|acoustic|radio edit|single version|remaster(?:ed)?|[^-–]*\b(?:version|session|mix))\b.*$/i, '');
    t = t.replace(/\s*[([]\s*\d{4}[_-].*?[)\]]/g, '').replace(/\s*[([][^)\]]*album version[)\]]/gi, '').replace(/\s+[-–]\s+[^-–]*album version$/i, '').replace(/\s+lyrics\s*(?:&|and)\s*chords$/i, '');
    const pre = normName(artist);
    if (normName(t).startsWith(pre + ' - ')) t = t.slice(pre.length + 3);
    else if (normName(t).startsWith(pre + ' ') && t.length > pre.length + 3) t = t.slice(pre.length + 1);
    return { title: t.replace(/\s+/g, ' ').trim(), feat };
  }

  /** Deezer's public API has no CORS headers, but it answers JSONP (a script tag), which works from any page. */
  async function jsonp(url, tries = 5) {
    for (let i = 0; i < tries; i++) {
      const v = await jsonpOnce(url);
      if (v !== 'busy') return v;
      await new Promise((r) => setTimeout(r, 1200 * (i + 1))); // Deezer allows about 50 requests per 5 seconds: wait and try again
    }
    return null;
  }
  function jsonpOnce(url, ms = 12000) {
    return new Promise((resolve) => {
      const cb = 'dz' + Math.random().toString(36).slice(2), sc = document.createElement('script');
      const done = (v) => { clearTimeout(t); delete window[cb]; sc.remove(); resolve(v); };
      const t = setTimeout(() => done(null), ms);
      window[cb] = (v) => done(v && v.error ? (v.error.code === 4 ? 'busy' : null) : v || null);
      sc.onerror = () => done(null);
      sc.src = url + (url.includes('?') ? '&' : '?') + 'output=jsonp&callback=' + cb;
      document.head.appendChild(sc);
    });
  }
  /** Run jobs n at a time. */
  async function pool(items, n, job) {
    const out = new Array(items.length); let next = 0;
    await Promise.all(Array.from({ length: Math.min(n, items.length) }, async () => { while (next < items.length) { const i = next++; out[i] = await job(items[i], i).catch(() => null); } }));
    return out;
  }

  /** Apple Music tracks, as { name, artist, album, date, secs }. */
  async function appleTracks(who, want) {
    const it = (u) => fetch(u).then((r) => (r.ok ? r.json() : {})).then((d) => d.results || []).catch(() => []);
    const ids = (await it(`https://itunes.apple.com/search?entity=musicArtist&limit=10&term=${enc(who)}`))
      .filter((x) => normName(x.artistName) === want).map((x) => x.artistId).slice(0, 2);
    const lists = await Promise.all([
      ...ids.map((id) => it(`https://itunes.apple.com/lookup?id=${id}&entity=song&limit=200`)),
      it(`https://itunes.apple.com/search?entity=song&attribute=artistTerm&limit=200&term=${enc(who)}`),
    ]);
    return lists.flat().filter((x) => x.wrapperType === 'track' && x.kind === 'song')
      .map((x) => ({ name: x.trackName, artist: x.artistName || '', album: x.collectionName || '', date: x.releaseDate || '', secs: Math.round((x.trackTimeMillis || 0) / 1000) }));
  }
  /** Deezer tracks (every album, EP and single of the artist), same shape. */
  async function deezerTracks(who, want) {
    const found = await jsonp(`https://api.deezer.com/search/artist?q=${enc(who)}&limit=10`);
    const art = ((found && found.data) || []).filter((x) => normName(x.name) === want).sort((p, q) => (q.nb_fan || 0) - (p.nb_fan || 0))[0]; // same name twice: the real one has the fans
    if (!art) return [];
    const albums = [];
    for (let url = `https://api.deezer.com/artist/${art.id}/albums?limit=100`, n = 0; url && n < 3; n++) {
      const page = await jsonp(url);
      if (!page) break;
      albums.push(...(page.data || []));
      url = page.next || '';
    }
    const lists = await pool(albums.slice(0, 120), 4, (al) => jsonp(`https://api.deezer.com/album/${al.id}/tracks?limit=100`)
      .then((r) => ((r && r.data) || []).map((x) => ({ name: x.title, artist: (x.artist && x.artist.name) || art.name, album: al.title || '', date: al.release_date || '', secs: x.duration || 0 }))));
    return lists.flat().filter(Boolean);
  }

  /** The artist's real releases from Apple Music and Deezer together (one entry per song, the studio version when there is one). */
  async function artistTracks(artist) {
    const who = artistQuery(artist), want = normName(who);
    const [apple, deezer] = await Promise.all([appleTracks(who, want).catch(() => []), deezerTracks(who, want).catch(() => [])]);
    const out = new Map();
    for (const x of [...apple, ...deezer]) {
      if (!x.name || /instrumental|karaoke|backing track|accompaniment|performance track|split track|demonstration/i.test(`${x.name} ${x.album}`)) continue;
      const { title, feat } = cleanTrack(x.name, who);
      // "Chris Tomlin & Pat Barrett" -> Chris Tomlin ft. Pat Barrett; a song where they're only featured stays under its own artist
      const credit = x.artist.split(/\s*(?:,|&|\band\b)\s*/).map((n) => n.trim()).filter(Boolean);
      if (!credit.some((n) => normName(n) === want) && !normName(x.artist).includes(want) && !feat.some((n) => normName(n) === want)) continue;
      const main = credit.length > 1 && credit.some((n) => normName(n) === want) ? credit[0] : x.artist;
      const k = plainTitle(title);
      if (!k) continue;
      const item = { title, main, feat: [...new Set([...credit.slice(main === credit[0] ? 1 : credit.length), ...feat])], album: x.album.replace(/\s+-\s+(Single|EP)$/i, ''), year: x.date.slice(0, 4), secs: x.secs, alt: NOT_STUDIO.test(`${x.name} ${x.album}`) };
      const had = out.get(k);
      if (!had || (had.alt && !item.alt) || (had.alt === item.alt && item.year && (!had.year || item.year < had.year))) out.set(k, item); // studio first, then the first release
    }
    return { list: [...out.values()].sort((p, q) => p.title.localeCompare(q.title)), apple: apple.length > 0, deezer: deezer.length > 0 };
  }

  /** Lyrics for that exact recording (same artist, title and length), or '' when the lyrics service hasn't got it. */
  async function lyricsFor(x) {
    const ask = (path, q) => fetch(`https://lrclib.net/api/${path}?` + new URLSearchParams(q)).then((r) => (r.ok ? r.json() : null)).catch(() => null);
    const exact = await ask('get', { artist_name: x.main, track_name: x.title, album_name: x.album, duration: x.secs });
    if (exact && exact.plainLyrics) return exact.plainLyrics;
    const list = (await ask('search', { artist_name: artistQuery(x.main), track_name: x.title })) || [];
    const best = list.filter((y) => y.plainLyrics && creditedTo(y.artistName, x.main) && plainTitle(cleanTrack(y.trackName, x.main).title) === plainTitle(x.title) && !/instrumental/i.test(y.trackName))
      .sort((a, b) => (NOT_STUDIO.test(a.trackName + ' ' + a.albumName) - NOT_STUDIO.test(b.trackName + ' ' + b.albumName)) || Math.abs((a.duration || 0) - x.secs) - Math.abs((b.duration || 0) - x.secs));
    if (best[0]) return best[0].plainLyrics;
    // wider net: LRCLIB free-text search and lyrics.ovh, keeping only the same title by the same artist
    const more = await lyricsLookup(x.title, x.main).catch(() => []);
    const hit = more.find((y) => y.mine && plainTitle(y.title) === plainTitle(x.title));
    return hit ? hit.text : '';
  }

  function openArtistSongs(a) {
    const d = modal(`
      <h2>Songs by ${esc(a.name)}</h2>
      <p class="sub" id="afNote">Looking for songs…</p>
      <div class="pick-list" id="afList"></div>
      <div class="row"><form method="dialog"><button class="btn ghost" autofocus>Close</button></form><button class="btn primary" id="afAdd" disabled>Add</button></div>`);
    const have = (t) => songs.some((x) => plainTitle(x.title) === plainTitle(t));
    let found = [], busy = false;
    const chosen = new Set();
    const refresh = () => {
      const b = $('#afAdd', d), n = [...chosen].filter((i) => !have(found[i].title)).length;
      b.disabled = !chosen.size || busy;
      if (!busy) b.textContent = n ? `Add ${n} song${n > 1 ? 's' : ''}` : 'Add';
    };
    artistTracks(a.name).then(({ list, apple, deezer }) => {
      found = list;
      const from = [apple && 'Apple Music', deezer && 'Deezer'].filter(Boolean).join(' and ');
      const newOnes = list.filter((x) => !have(x.title)).length;
      $('#afNote', d).textContent = list.length
        ? `${list.length} songs from ${from} (${list.length - newOnes} already in your library). Tick the ones to add. Songs you already have are never changed. The lyrics come with them; add the key, tempo and chords yourself.`
        : 'No songs found. Check the artist’s spelling, or try again later.';
      $('#afList', d).innerHTML = list.map((x, i) => `<label class="pick-row" style="--h:${hueOf(x.title)}"><input type="checkbox" value="${i}">
        <span class="av">${icon('music')}</span><span><b>${esc(x.title)}</b><small>${[normName(x.main) !== normName(a.name) ? esc(x.main) : '', esc(x.album), x.year, x.feat.length ? 'ft. ' + esc(x.feat.join(', ')) : ''].filter(Boolean).join(' · ')}</small></span>${have(x.title) ? '<em>In library</em>' : ''}</label>`).join('');
    }).catch(() => { $('#afNote', d).textContent = 'Couldn’t reach the music catalogues. Check your connection and try again.'; });
    $('#afList', d).addEventListener('change', (e) => { if (e.target.checked) chosen.add(+e.target.value); else chosen.delete(+e.target.value); refresh(); });
    $('#afAdd', d).addEventListener('click', async () => {
      const todo = [...chosen].map((i) => found[i]).filter((x) => !have(x.title));
      const kept = chosen.size - todo.length;
      busy = true; refresh();
      const btn = $('#afAdd', d);
      let done = 0;
      const texts = new Array(todo.length);
      let next = 0;
      const worker = async () => { // four at a time, so the lyrics service isn't flooded
        while (next < todo.length) {
          const i = next++;
          texts[i] = await lyricsFor(todo[i]).catch(() => '');
          btn.textContent = `Getting lyrics ${++done} of ${todo.length}…`;
        }
      };
      await Promise.all([1, 2, 3, 4].map(worker));
      const now = Date.now();
      let added = 0, noWords = 0;
      todo.forEach((x, i) => {
        if (have(x.title)) return; // added from another phone meanwhile: still never overwritten
        const text = texts[i] || '';
        if (!text) noWords++;
        songs.push({ id: uid(), title: x.title, artist: x.main, featuring: [...(normName(x.main) !== normName(a.name) ? [a.name] : []), ...x.feat].filter((n, k, all) => normName(n) !== normName(x.main) && all.findIndex((m) => normName(m) === normName(n)) === k).join('|'),
          key: '', tempo: '', time: '4/4', info: '', tags: [], chart: text ? structureLyrics(text) : '', updated: now + added });
        added++;
      });
      if (added) { ensureArtists(); saveLibrary(); }
      d.close();
      toast(`${added ? `Added ${added} song${added > 1 ? 's' : ''}` : 'Nothing new to add'}${noWords ? ` (${noWords} without lyrics: tagged Needs lyrics)` : ''}${kept ? ` · ${kept} already in your library, left as they were` : ''}`);
      viewArtist(a.id);
    });
  }

  /* ================= recently deleted ================= */
  const MARKS = { songs: 'songs', sets: 'sets', artists: 'artists', singers: 'singers' };
  function recentlyDeletedHTML() {
    const rows = [];
    for (const [kind, label] of [['songs', 'Song'], ['sets', 'Setlist'], ['artists', 'Artist'], ['singers', 'Singer']]) {
      for (const t of trash[kind]) rows.push({ kind, label, t, name: kind === 'songs' ? t.item.title : t.item.name });
    }
    rows.sort((x, y) => y.t.at - x.t.at);
    if (!rows.length) return '';
    return `<div class="rd"><h3>Recently deleted</h3>
      <p class="sub" style="margin-bottom:10px">Nothing is ever really gone. Restore brings it back${team ? ' for everyone in the team' : ''}.</p>
      <div class="art-list">${rows.slice(0, 60).map((r) => `
        <div class="art-row"><span class="art-name"><b>${esc(r.name || 'Untitled')}</b><small>${r.label} · ${new Date(r.t.at).toLocaleDateString(undefined, { day: 'numeric', month: 'short' })}</small></span>
          <button class="btn soft" data-restore="${r.kind}" data-id="${esc(r.t.item.id)}">Restore</button></div>`).join('')}</div>
      ${rows.length > 60 ? `<p class="sub">…and ${rows.length - 60} more.</p>` : ''}</div>`;
  }
  function restoreTrash(kind, id) {
    const t = trashTake(kind, id);
    if (!t) return;
    const prior = ((synced[MARKS[kind]] || {})[id] || {}).u || 0;
    const item = { ...JSON.parse(JSON.stringify(t.item)), updated: Math.max(Date.now(), prior + 1) }; // newer than the delete, so the whole team gets it back
    if (kind === 'songs') { songs.push(item); saveLibrary(); ensureArtists(); }
    else if (kind === 'sets') { setlists.push(item); saveSets(); }
    else if (kind === 'singers') { singers.push(item); saveSingers(); }
    else { delete item.derived; artists.push(item); saveArtists(); }
    renderNav();
    toast('Restored');
  }

  /* ================= settings ================= */
  function viewSettings() {
    document.title = 'Settings · Stobite Chords';
    const ownKeys = Object.keys(prefs.songKeys || {}).filter(byId).length;
    const seg = (attr, cur, opts) => `<div class="seg">${opts.map(([v, l]) => `<button data-${attr}="${v}" aria-pressed="${cur === v}">${l}</button>`).join('')}</div>`;
    const open = state.setOpen || (state.setOpen = { team: false, appearance: false, preferences: false, library: false }); // everything starts tucked away; open what you need
    const sec = (key, ic, title, summary, body) => `
      <details class="set-sec" data-sec="${key}"${open[key] ? ' open' : ''}>
        <summary><span class="set-ic">${icon(ic)}</span><span class="set-t"><b>${title}</b><small>${summary}</small></span><span class="chev">${icon('chevR')}</span></summary>
        <div class="set-body">${body}</div>
      </details>`;
    const modeLabel = { numbers: '1 2 3', solfa: 'do re mi', letters: 'C D E' }[prefs.mode];
    const partLabel = { keys: 'Keys', bass: 'Bass', lyrics: 'Lyrics' }[prefs.part];
    const teamSummary = !cloudReady() ? 'Not switched on' : team ? `${esc(team.name)} · ${team.role === 'leader' ? 'Leader' : 'Member'}` : 'Not in a team yet';
    main.innerHTML = `
      <header class="topbar"><div class="tb-title"><h1>Settings</h1><p class="sub">Make it yours</p></div></header>
      <div class="content narrow">
        ${sec('team', 'users', 'Team', teamSummary, teamCardHTML())}
        ${sec('appearance', 'sliders', 'Appearance', `${{ auto: 'Auto', light: 'Light', dark: 'Dark' }[prefs.theme]} theme · text ${prefs.size}px`, `
          <div class="srow"><div><b>Theme</b><small>Follow your device, or choose one</small></div>
            ${seg('theme-set', prefs.theme, [['auto', 'Auto'], ['light', 'Light'], ['dark', 'Dark']])}</div>
          <div class="srow"><div><b>Text size</b><small>Currently ${prefs.size}px</small></div>
            <div class="seg"><button data-size="-2">A−</button><button data-size="2">A+</button></div></div>
          <div class="srow"><div><b>Song pictures</b><small>The artist's portrait on their songs, or the key. Portraits are added in the Artists tab.</small></div>
            ${seg('pictures', prefs.pictures === 'key' ? 'key' : 'portrait', [['portrait', 'Portrait'], ['key', 'Key']])}</div>`)}
        ${sec('preferences', 'music', 'Preferences', `${modeLabel} · ${partLabel}${prefs.myKey ? ' · my key ' + esc(prettyKey(prefs.myKey)) : ''}`, `
          <div class="srow"><div><b>Chord names</b><small>How chords are written</small></div>
            ${seg('mode', prefs.mode, [['numbers', '1 2 3'], ['solfa', 'do re mi'], ['letters', 'C D E']])}</div>
          <div class="srow"><div><b>My default view</b><small>What opens for you on this device. Bass shows only the bass note (1/5 → 5)</small></div>
            ${seg('part', prefs.part, [['keys', 'Keys'], ['bass', 'Bass'], ['lyrics', 'Lyrics']])}</div>
          <div class="srow"><div><b>My key</b><small>Every song shows in this key for you, so tapping a chord shows it in this key. Only on this device. ${ownKeys ? `${ownKeys} song${ownKeys > 1 ? 's have' : ' has'} a key of its own. <button class="link" id="clearSongKeys">Use my key for all</button>` : 'A song you change yourself keeps its own key.'}</small></div>
            <select class="pill-select" id="myKeySel" aria-label="My key"><option value="">Band’s key</option>${KEYS.map((k) =>
              `<option value="${k}"${k === prefs.myKey ? ' selected' : ''}>${esc(prettyKey(k))}</option>`).join('')}</select></div>
          <div class="srow"><div><b>Auto-scroll speed</b><small>Used by the play button in full screen (and the space bar). 1 is very slow.</small></div>
            <label class="speed"><input type="range" id="scrollSpeed" min="1" max="${SCROLL_MAX}" step="1" value="${Math.min(SCROLL_MAX, prefs.scrollSpeed)}" aria-label="Auto-scroll speed"><b id="scrollSpeedVal">${Math.min(SCROLL_MAX, prefs.scrollSpeed)}</b></label></div>
          <div class="srow"><div><b>Metronome click</b><small>Off = flashing light only</small></div>
            <button class="switch" role="switch" id="snd" aria-checked="${prefs.metroSound}" aria-label="Metronome click sound"></button></div>
          <div class="srow"><div><b>Chord language</b><small>${esc(languageSummary())}</small></div>
            <button class="btn soft" id="langEdit">${icon('lock')}Edit</button></div>
          ${team ? `<div class="srow"><div><b>Audit (admin)</b><small>See who last edited each song, and bring back an older version</small></div>
            <button class="btn soft" id="auditOpen">${icon('lock')}Open</button></div>` : ''}`)}
        ${sec('library', 'file', 'Library', `${songs.length} song${songs.length === 1 ? '' : 's'} · ${setlists.length} setlist${setlists.length === 1 ? '' : 's'}`, `
          <div class="srow"><div><b>Share or back up</b><small>${songs.length} songs and ${setlists.length} setlists as one file</small></div>
            <button class="btn soft" data-act="share-lib">${icon('share')}Share library</button></div>
          <div class="srow"><div><b>Scan your paper folder</b><small>Photograph many pages at once and turn them into songs</small></div>
            <a class="btn soft" href="#/scan">${icon('camera')}Scan pages</a></div>
          <div class="srow"><div><b>Import</b><small>Add songs someone shared with you</small></div>
            <button class="btn" data-act="import">${icon('download')}Import</button></div>
          <div class="srow"><div><b>Starter hymns</b><small>Put back any of the included hymns you deleted</small></div>
            <button class="btn" id="restore">Restore</button></div>
          ${recentlyDeletedHTML()}
          ${team ? '' : `<div class="srow"><div><b>Erase everything</b><small>Removes all songs and setlists from this device</small></div>
            <button class="btn danger" id="wipe">${icon('trash')}Erase</button></div>`}`)}
        <p class="about"><b>Stobite Chords</b> <span class="ver">version ${APP_VERSION}</span> · ${team ? `Songs are shared with ${esc(team.name)} and kept on this device for offline use.` : 'Your songs stay on this device.'}<br>Keyboard: Space scroll · ←/→ setlist · M metronome · F stage · +/− size</p>
        <p class="about"><button class="btn soft" id="getUpdate">${icon('download')}Get the newest version</button></p>
      </div>`;
    for (const d of $$('.set-sec')) d.addEventListener('toggle', () => { state.setOpen[d.dataset.sec] = d.open; });
    $('#getUpdate').addEventListener('click', forceUpdate);
    $('#snd').addEventListener('click', () => { prefs.metroSound = !prefs.metroSound; savePrefs(); viewSettings(); });
    $('#restore').addEventListener('click', () => { mergeAll({ songs: STARTER_SONGS.map((s) => ({ ...s, tags: [...s.tags], updated: Date.now() })), setlists: [] }); viewSettings(); });
    bindTeamCard();
    $('#langEdit').addEventListener('click', unlockLanguage);
    $('#auditOpen')?.addEventListener('click', () => askAdminPassword('Audit', 'For the music director: see who last edited every song.', (pw) => { state.adminPw = pw; go('#/audit'); }));
    for (const b of $$('[data-restore]')) b.addEventListener('click', () => { restoreTrash(b.dataset.restore, b.dataset.id); viewSettings(); });
    $('#scrollSpeed').addEventListener('input', (e) => { prefs.scrollSpeed = +e.target.value; $('#scrollSpeedVal').textContent = e.target.value; });
    $('#scrollSpeed').addEventListener('change', savePrefs);
    $('#myKeySel').addEventListener('change', (e) => {
      prefs.myKey = e.target.value;
      savePrefs();
      toast(prefs.myKey ? `Every song now shows in ${prettyKey(prefs.myKey)} for you` : 'Songs show in the band’s key');
      viewSettings();
    });
    $('#clearSongKeys')?.addEventListener('click', () => { prefs.songKeys = {}; savePrefs(); toast('All songs use your key'); viewSettings(); });
    $('#wipe')?.addEventListener('click', () => {
      if (!confirm('Erase ALL songs and setlists on this device? This cannot be undone. Share your library first if you want a backup.')) return;
      songs = []; setlists = []; prefs.favs = []; prefs.recent = [];
      localStorage.removeItem(draftKey());
      saveLibrary(); saveSets(); savePrefs(); renderNav(); toast('Everything erased'); viewSettings();
    });
  }

  /* ================= singers and highest notes ================= */
  // A singer has the highest note they reach comfortably. A song has the highest note of each part, written down in one key
  // (peaks.at), and those notes move with the key. Notes are counted in half steps with middle C (C4) = 60.
  const MIX = ['C', 'C♯', 'D', 'E♭', 'E', 'F', 'F♯', 'G', 'A♭', 'A', 'B♭', 'B'];
  const FLATS = ['C', 'D♭', 'D', 'E♭', 'E', 'F', 'G♭', 'G', 'A♭', 'A', 'B♭', 'B'];
  const SHARPS = ['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'A♯', 'B'];
  const namesIn = (key) => { const k = keyInfo(key); return !k || k.semi === 0 ? MIX : k.flat ? FLATS : SHARPS; };
  const noteName = (n, key) => namesIn(key)[n % 12] + (Math.floor(n / 12) - 1);
  /** Half steps from one key to another, the short way round (-6 to +5). */
  function keyShift(from, to) {
    const a = keyInfo(from), b = keyInfo(to);
    if (!a || !b) return 0;
    const d = (b.semi - a.semi + 12) % 12;
    return d > 5 ? d - 12 : d;
  }
  const PART_NAMES = { verse: 'Verse', pre: 'Pre-Chorus', chorus: 'Chorus', bridge: 'Bridge', refrain: 'Refrain' };
  const NOT_SUNG = /^(intro|interlude|instrumental|turnaround|breakdown)$/;
  const partLabel = (id) => PART_NAMES[id] || id.charAt(0).toUpperCase() + id.slice(1);
  /** Verse 1 and Verse 2 share one highest note; so does anything else that only differs by its number. */
  function partId(name) {
    const k = sectionKind(name);
    return k !== 'other' ? k : name.toLowerCase().replace(/\(.*?\)/g, '').replace(/\s*\d+\s*$/, '').trim();
  }
  function sungParts(chart, notes = {}) {
    const ids = [];
    for (const l of String(chart || '').split('\n')) {
      const m = l.trim() && SECTION_RE.exec(l), id = m && partId(m[1] || m[2] || m[3]);
      if (id && !NOT_SUNG.test(id) && !ids.includes(id)) ids.push(id);
    }
    if (!ids.length) ids.push('verse', 'chorus', 'bridge');
    for (const id of Object.keys(notes)) if (!ids.includes(id)) ids.push(id);
    return ids;
  }
  function cleanPeaks(p) {
    if (!p || typeof p !== 'object') return null;
    const n = {}, keys = {}, obj = (x) => (x && typeof x === 'object' ? Object.entries(x) : []);
    if (keyInfo(p.at)) for (const [id, v] of obj(p.n).slice(0, 30)) if (Number.isInteger(v) && v >= 12 && v <= 119) n[String(id).slice(0, 60)] = v;
    for (const [id, k] of obj(p.keys).slice(0, 60)) if (keyInfo(k)) keys[String(id).slice(0, 64)] = String(k);
    const out = { at: Object.keys(n).length ? String(p.at) : '', n, low: (Array.isArray(p.low) ? p.low : []).map(String).filter((id) => id in n) };
    if (Object.keys(keys).length) out.keys = keys; // the key each singer practises it in
    const b = p.beats, len = (x) => (typeof x === 'number' && x >= 0.5 && x <= 64 ? x : 0);
    if (b && typeof b === 'object' && len(b.all)) out.beats = { all: b.all, sig: String(b.sig || '').slice(0, 8000), b: (Array.isArray(b.b) ? b.b : []).slice(0, 1500).map(len) }; // how long each chord lasts
    return out.at || out.keys || out.beats ? out : null;
  }
  const singerById = (id) => (id ? singers.find((x) => x.id === id) : null) || null;
  const sortedSingers = () => [...singers].sort((a, b) => a.name.localeCompare(b.name));
  // Each login (team member) can belong to a singer, set by the leader or by that person. Someone who signs in on a phone and
  // an iPad has two logins, both for the same singer. null = nobody has chosen, so a login with the singer's exact name counts.
  const singerFor = (id, name) => (id == null ? singers.find((x) => normName(x.name) === normName(name || '')) || null : singerById(id));
  const memberSinger = (m) => singerFor(m.singer_id, m.display_name);
  const mySinger = () => (team ? singerFor(team.singerId, team.myName) : null);
  const loginsOf = (x) => sync.members.filter((m) => memberSinger(m) === x);
  async function linkLogin(userId, singerId) {
    if (!sync.client || !navigator.onLine) { toast('You need to be online to do this'); return false; }
    const { error } = await sync.client.rpc('set_member_singer', { t: team.id, u: userId, singer: singerId });
    if (error) {
      toast(error.code === 'PGRST202' || /schema cache|does not exist/i.test(error.message) ? 'Your team’s database needs its one-time update before logins can be linked' : 'Could not save: ' + error.message);
      return false;
    }
    const m = sync.members.find((x) => x.user_id === userId);
    if (m) m.singer_id = singerId;
    if (userId === sync.userId) { team.singerId = singerId; writeJSON(TEAM_KEY, team); }
    return true;
  }
  /** Leaders: which logins are this singer. */
  function openLogins(x) {
    const d = modal('<div class="fit-in"></div>', 'sheet fit-sheet');
    const draw = () => {
      $('.fit-in', d).innerHTML = `<div class="vs-h"><h2>Which login is ${esc(x.name)}?</h2><form method="dialog"><button class="btn primary">Done</button></form></div>
        <p>Pick every phone or iPad they use. The app then knows it’s them, and shows their best key without asking.</p>
        <div class="fit-list">${sync.members.map((m) => {
          const s = memberSinger(m), on = s === x, joined = m.joined_at ? new Date(m.joined_at).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' }) : '';
          return `<div class="fit-row"><div><b>${esc(m.display_name)}${m.user_id === sync.userId ? ' (you)' : ''}</b><br><small>${s && !on ? `Now ${esc(s.name)}` : joined ? `Joined ${esc(joined)}` : ''}</small></div>
            <button class="btn ${on ? 'primary' : 'ghost'}" data-login="${esc(m.user_id)}" aria-pressed="${on}">${on ? `${icon('check')}Chosen` : 'Choose'}</button></div>`;
        }).join('') || '<p>Loading logins…</p>'}</div>
        <p class="fine">Not here? They need to join the team first: Settings → Team → Invite.</p>`;
    };
    d.addEventListener('click', async (e) => {
      const b = e.target.closest('[data-login]');
      if (!b) return;
      b.disabled = true;
      const m = sync.members.find((y) => y.user_id === b.dataset.login);
      if (m) await linkLogin(m.user_id, memberSinger(m) === x ? '' : x.id);
      draw();
    });
    d.addEventListener('close', refreshView);
    draw();
  }
  const saveSingers = () => { writeJSON(singersKey(), singers); scheduleSync(); };
  /** Parts sung an octave lower: what this service chose, else what the song says. */
  const lowParts = (song, item) => (item && Array.isArray(item.low) ? item.low : (cleanPeaks(song.peaks) || { low: [] }).low);
  /** The singer everyone in the setlist shares, '' for none, null when they differ. */
  function setSingerOf(set) {
    const ids = [...new Set(set.items.map((i) => (singerById(i.singer) ? i.singer : '')))];
    return ids.length > 1 ? null : ids.length ? ids[0] : singerById(set.singer) ? set.singer : '';
  }
  const steps = (n) => `${n} half step${n === 1 ? '' : 's'}`;
  const listOf = (a) => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`);

  /** The notes each part reaches in a key, highest first. null when the song has no highest notes or no key. */
  function reachIn(song, key, low) {
    const p = cleanPeaks(song.peaks);
    if (!p || !p.at || !keyInfo(key)) return null;
    const d = keyShift(p.at, key);
    return Object.entries(p.n).map(([id, v]) => ({ id, low: low.includes(id), note: v + d - (low.includes(id) ? 12 : 0) })).sort((a, b) => b.note - a.note);
  }
  /** Can this singer sing it in this key? */
  function checkFit(song, key, low, singer) {
    const parts = reachIn(song, key, low);
    if (!parts || !singer || singer.top == null) return null;
    const p = cleanPeaks(song.peaks), d = keyShift(p.at, key), top = parts[0].note, over = top - singer.top;
    // the highest key that still keeps every part inside their range
    const best = Math.min(5, d - over), k = keyInfo(p.at);
    const bestKey = best >= -6 ? keyFromSemi(k.semi + best, keyInfo(key).minor) : '';
    const high = parts.filter((x) => x.note > singer.top);
    const dropFix = high.length && high.every((x) => !x.low && x.note - 12 <= singer.top) ? high.map((x) => partLabel(x.id)) : [];
    const who = high.length > 1 ? `${listOf(high.map((x) => partLabel(x.id)))} go too high, up to` : `${partLabel(parts[0].id)} reaches`;
    return {
      cls: over <= 0 ? 'ok' : over <= 2 ? 'strain' : 'high', word: over <= 0 ? 'Comfortable' : over <= 2 ? 'Will strain' : 'Too high',
      over, bestKey, room: over <= 0 && best > d, dropFix,
      why: over > 0 ? `${who} ${noteName(top, key)}, ${steps(over)} above their ${noteName(singer.top)}`
        : `${partLabel(parts[0].id)} reaches ${noteName(top, key)}, ${over ? `${steps(-over)} below their ${noteName(singer.top)}` : 'right at their highest note'}`,
      fix: over <= 0 ? '' : [bestKey && `Try ${prettyKey(bestKey)}`, dropFix.length && `${bestKey ? 'or sing' : 'Sing'} the ${listOf(dropFix)} an octave lower`].filter(Boolean).join(', ') || 'No key fits. Try another singer',
    };
  }
  /** The line under a song in a setlist. */
  function fitLine(song, item, i, named = true) {
    const who = singerById(item.singer);
    if (!who) return '';
    const key = item.key || bandKey(song), f = checkFit(song, key, lowParts(song, item), who), mine = savedKey(song, who.id);
    const own = mine && !sameKey(mine, key) ? `They practise it in ${esc(prettyKey(mine))}` : '';
    return `<span class="fit ${f ? f.cls : 'none'}" role="button" tabindex="0" data-fit="${i}">${named ? `<b>${esc(who.name)}</b> ` : ''}${f ? `<b>${f.word}</b>${f.over > 0 ? `. ${esc(f.why)}. ${esc(f.fix)}` : ''}${own ? `. ${own}` : ''}` : own || (!keyInfo(key) ? 'The song needs a key first' : who.top == null ? 'Add their highest note to check' : 'Add the song’s highest notes to check')}</span>`;
  }
  /** The line on the song page. */
  function songFit(s, item, key) {
    if (!keyInfo(key)) return '';
    const low = lowParts(s, item), parts = reachIn(s, key, low), who = item && singerById(item.singer);
    if (who) {
      const f = checkFit(s, key, low, who);
      return `<button class="fit-card ${f ? f.cls : 'none'}" data-act="fit">${icon('mic')}<span><b>${esc(who.name)}: ${f ? f.word : 'not checked yet'}</b><small>${f ? `${esc(f.why)}${f.fix ? `. ${esc(f.fix)}` : ''}` : who.top == null ? 'Add their highest note in the Singers tab' : 'Add the song’s highest notes'}</small></span></button>`;
    }
    const me = mySinger(), mine = me && singerKey(s, me);
    if (mine) {
      const f = checkFit(s, key, low, me);
      return `<button class="fit-card ${f ? f.cls : 'none'}" data-act="fit">${icon('mic')}<span><b>${mine.key ? `Your key: ${esc(prettyKey(mine.key))}` : 'No key fits you yet'}</b><small>${f ? `In ${esc(prettyKey(key))}: ${f.word}. ${esc(f.why.replace(/ their /g, ' your '))}` : 'The key you saved'}</small></span></button>`;
    }
    if (!parts) return '';
    const known = singers.filter((x) => x.top != null), fits = known.filter((x) => checkFit(s, key, low, x).over <= 0).length;
    return `<button class="fit-card" data-act="fit">${icon('mic')}<span><b>Highest note ${noteName(parts[0].note, key)}</b><small>${partLabel(parts[0].id)}${known.length ? ` · comfortable for ${fits} of ${known.length} singer${known.length === 1 ? '' : 's'}` : singers.length ? ' · add your singers’ highest notes to see who fits' : ' · add your singers to see who fits'}</small></span></button>`;
  }

  /** Where a note is, in words. */
  function plainNote(n) {
    const o = Math.floor(n / 12) - 1, l = MIX[n % 12];
    if (n === 60) return 'middle C';
    if (n % 12 === 0 && n > 60) return n === 72 ? 'the next C above middle C' : 'a very high C';
    return o === 4 ? `the ${l} just above middle C` : o === 3 ? `the ${l} just below middle C` : o < 3 ? `a low ${l}` : o === 5 ? `the second ${l} above middle C` : `a very high ${l}`;
  }
  /** One short piano note: long enough to match, then it gets out of the way. */
  const NOTE_HOLD = 0.55, NOTE_FADE = 0.09;
  let noteOver = 0;
  function playNote(n) {
    if (n == null || !soundOn()) return;
    const t = audio.ctx.currentTime + 0.01;
    strike([n], t, 2);
    for (const x of audio.live) { x.g.gain.setTargetAtTime(0, t + NOTE_HOLD, NOTE_FADE); x.src.stop(t + NOTE_HOLD + NOTE_FADE * 6); } // still in audio.live, so the next key cuts it off cleanly
    clearTimeout(noteOver);
    noteOver = setTimeout(() => { try { if (!sing && navigator.audioSession) navigator.audioSession.type = 'auto'; } catch { /* only newer iPhones */ } }, 1800); // give other apps their sound back
  }
  /** A real piano to pick a note from: press a key to hear it and choose it. Returns { get }. */
  const KB_LOW = 36, KB_HIGH = 84, KB_W = 46;
  function pianoPicker(box, start, key, onPick) {
    let n = start, w = 0;
    const names = namesIn(key), keys = [];
    for (let k = KB_LOW; k <= KB_HIGH; k++) {
      const black = MIX[k % 12].length > 1, label = `${names[k % 12]}${k === 60 ? ', middle C' : ''}`;
      keys.push(`<button type="button" class="${black ? 'kb-b' : 'kb-w'}${k === 60 ? ' mid' : ''}" data-k="${k}" aria-label="${esc(label)}" aria-pressed="false"${black ? ` style="left:${w * KB_W - 15}px"` : ''}><span>${esc(names[k % 12])}</span></button>`);
      if (!black) w++;
    }
    box.innerHTML = `<div class="kb-now" aria-live="polite"></div>
      <div class="kb"><div class="kb-in" style="width:${w * KB_W}px">${keys.join('')}</div></div>
      <div class="kb-acts"><button type="button" class="btn soft" data-kb="-1">${icon('chevL')}Lower</button><button type="button" class="btn soft" data-kb="0">${icon('volume')}Hear it</button><button type="button" class="btn soft" data-kb="1">Higher${icon('chevR')}</button></div>`;
    const kb = $('.kb', box), el = (k) => $(`[data-k="${k}"]`, box);
    const show = (k, smooth) => { const e = el(k); if (e) kb.scrollTo({ left: e.offsetLeft + e.offsetWidth / 2 - kb.clientWidth / 2, behavior: smooth ? 'smooth' : 'auto' }); };
    const draw = () => {
      for (const b of $$('[aria-pressed]', kb)) b.setAttribute('aria-pressed', +b.dataset.k === n);
      $('.kb-now', box).innerHTML = n == null ? '<span>Press a key, or swipe for more</span>' : `<b>${esc(noteName(n, key))}</b><span>${esc(plainNote(n))}</span><button type="button" class="link" data-kb="x">Clear</button>`;
      $('[data-kb="-1"]', box).disabled = n != null && n <= KB_LOW;
      $('[data-kb="1"]', box).disabled = n != null && n >= KB_HIGH;
      $('[data-kb="0"]', box).disabled = n == null;
    };
    const pick = (k) => { n = k; draw(); playNote(k); onPick?.(k); };
    box.addEventListener('click', (e) => {
      const k = e.target.closest('[data-k]'), a = e.target.closest('[data-kb]');
      if (k) pick(+k.dataset.k);
      else if (a && a.dataset.kb === 'x') pick(null);
      else if (a && a.dataset.kb === '0') playNote(n);
      else if (a) { pick(n == null ? 60 : Math.min(KB_HIGH, Math.max(KB_LOW, n + +a.dataset.kb))); show(n, true); }
    });
    draw(); show(n ?? 64); // middle C is in view to begin with
    return { get: () => n };
  }

  function openSingerEditor(a, done) {
    const d = modal(`
      <h2${a ? ' tabindex="-1" autofocus' : ''}>${a ? 'Edit singer' : 'Add a singer'}</h2>
      <div class="fields one"><label class="field">Name<input id="sgName" maxlength="80" value="${esc(a ? a.name : '')}" placeholder="e.g. Grace" autocomplete="off"></label>
        <div class="field"><span>Highest comfortable note <i>(optional)</i></span></div></div>
      <p class="kb-how">Press a key and have them sing that same sound. Keep going higher, and stop on the last note that still feels easy.</p>
      <div id="sgKb"></div>
      <div class="row" style="justify-content:space-between">${a ? '<button type="button" class="btn danger" id="sgDel">Delete</button>' : '<span></span>'}
        <span style="display:flex;gap:8px"><form method="dialog"><button class="btn ghost">Cancel</button></form><button type="button" class="btn primary" id="sgSave">Save</button></span></div>`, 'kb-dialog');
    const kb = pianoPicker($('#sgKb', d), a ? a.top : null, 'C');
    $('#sgDel', d)?.addEventListener('click', () => {
      if (!confirm(`Delete ${a.name} from your singers?`)) return;
      trashPut('singers', a);
      singers = singers.filter((x) => x !== a);
      saveSingers(); d.close(); toast('Singer deleted. You can bring them back in Settings → Recently deleted.'); done?.(null);
    });
    $('#sgSave', d).addEventListener('click', () => {
      const name = $('#sgName', d).value.trim().replace(/\s+/g, ' ');
      if (!name) { $('#sgName', d).focus(); toast('Give the singer a name'); return; }
      if (singers.some((x) => x !== a && normName(x.name) === normName(name))) { toast(`${name} is already in your singers`); return; }
      const out = a || { id: uid() };
      Object.assign(out, { name, top: kb.get(), updated: Date.now() });
      if (!a) singers.push(out);
      saveSingers(); d.close(); toast('Singer saved'); done?.(out);
    });
  }

  function viewSingers() {
    document.title = 'Singers · Stobite Chords';
    const me = mySinger(), list = sortedSingers().sort((a, b) => (b === me) - (a === me)), leads = team && team.role === 'leader' && sync.members.length;
    main.innerHTML = `
      <header class="topbar">
        <div class="tb-title"><h1>Singers</h1><p class="sub">${list.length} singer${list.length === 1 ? '' : 's'}${team && !sync.noSingers ? ' · shared with the team' : ''}</p></div>
        <div class="tb-actions"><button class="btn primary" data-sgadd>${icon('plus')}<span>Add singer</span></button>${cogBtn()}</div>
      </header>
      <div class="content">
        ${team && (sync.noSingers || sync.noPeaks) ? '<p class="warn">Singers and highest notes are only on this device for now. Your team’s database needs its one-time update before they are shared.</p>' : ''}
        ${list.length ? '<p class="sub sg-hint">Tap a name to see their best key for each song.</p>' : ''}
        <div class="${list.length ? 'art-grid' : ''}">${list.map((x) => `<a class="art-tile" href="#/singer/${enc(x.id)}">${artistPic(x)}<b>${esc(x.name)}${x === me ? ' (you)' : ''}</b><small>${x.top == null ? 'No highest note yet' : `Up to ${noteName(x.top)}`}</small>${leads && !loginsOf(x).length ? '<small class="sg-none">No login yet</small>' : ''}</a>`).join('')
          || emptyState('mic', 'No singers yet', 'Add the people who sing at your church and the highest note each one sings comfortably.', `<button class="btn primary" data-sgadd>${icon('plus')}Add singer</button>`)}</div>
      </div>`;
    for (const b of $$('[data-sgadd]')) b.addEventListener('click', () => openSingerEditor(null, (x) => { if (x) go('#/singer/' + enc(x.id)); }));
  }

  /** The key a song should be in for this singer: { key, note, cls }, or null when it can't be worked out yet. */
  function singerKey(s, x) {
    const usual = bandKey(s), mine = savedKey(s, x.id), f = checkFit(s, usual, lowParts(s), x);
    if (mine) return { key: mine, note: 'Their saved key', cls: 'ok' };
    if (!f) return null;
    if (f.over <= 0) return { key: usual, note: 'Comfortable in the usual key', cls: 'ok' };
    return { key: f.bestKey, note: f.bestKey ? `Best key. ${f.word} in ${prettyKey(usual)}` : `${f.word} in ${prettyKey(usual)}, and no key fits`, cls: f.cls };
  }
  function viewSinger(id) {
    const x = singerById(id);
    if (!x) { go('#/singers'); return; }
    document.title = `${x.name} · Stobite Chords`;
    const isMe = mySinger() === x, leads = team && team.role === 'leader', names = [...new Set(loginsOf(x).map((m) => m.display_name))];
    const all = [...songs].sort((a, b) => a.title.localeCompare(b.title)).map((s) => [s, singerKey(s, x)]);
    main.innerHTML = `
      <header class="topbar">
        <a class="btn ghost" href="#/singers">${icon('chevL')}<span>Singers</span></a>
        <div class="tb-actions"><button class="btn soft" id="sgEdit">${icon('edit')}<span>Edit singer</span></button></div>
      </header>
      <div class="content">
        <div class="artist-head">${artistPic(x, 'lg')}<div><h1>${esc(x.name)}</h1>${x.top == null ? `<p class="sub">Highest note not added yet</p><button class="btn soft" id="sgTop">${icon('plus')}Add highest note</button>`
          : `<p class="sub">Comfortable up to <b>${noteName(x.top)}</b> <button class="btn ghost icon-only" id="sgHear" title="Hear this note" aria-label="Hear ${noteName(x.top)}">${icon('volume')}</button></p><p class="sub">${plainNote(x.top).replace(/^./, (c) => c.toUpperCase())}</p>`}</div></div>
        ${team ? `<div class="sg-login"><span>${isMe ? `<b>This is you.</b> Songs open with your key.` : names.length ? `Login: <b>${esc(names.join(', '))}</b>` : leads ? 'No login chosen yet' : 'Is this you?'}</span>
          ${leads ? `<button class="btn soft" id="sgLogins">${names.length ? 'Change login' : 'Choose login'}</button>` : isMe ? '<button class="btn ghost" id="sgNotMe">Not me</button>' : names.length ? '' : '<button class="btn soft" id="sgMe">This is me</button>'}</div>` : ''}
        <div class="searchbar">${icon('search')}<input type="search" id="sgQ" placeholder="Search songs…" autocomplete="off"></div>
        <div id="sgSongs"></div>
      </div>`;
    const row = ([s, k]) => `<a class="song-card" href="#/s/${enc(s.id)}/sing" data-id="${esc(s.id)}" style="--h:${hueOf(s.title)}">
        <span class="sg-key ${k ? k.cls : ''}">${k && k.key ? esc(prettyKey(k.key)) : '–'}</span>
        <span class="sc-body"><span class="sc-title">${esc(s.title)}</span><span class="sc-artist">${k ? esc(k.note) : esc(byline(s) || 'Unknown artist')}</span></span>${icon('chevR')}</a>`;
    const draw = () => {
      const q = $('#sgQ').value.trim().toLowerCase();
      const hit = all.filter(([s]) => searchRank(s, q) < 3), known = hit.filter(([, k]) => k), rest = hit.filter(([, k]) => !k); // titles and artists, not lyrics
      const part = (title, sub, list) => (list.length ? `<h2 class="h-sm">${title}</h2>${sub ? `<p class="sub sg-hint">${sub}</p>` : ''}<div class="song-grid sg-list">${list.map(row).join('')}</div>` : '');
      $('#sgSongs').innerHTML = part('Their keys', 'Tap a song to practise it with the piano.', known)
        + part('Key not known yet', x.top == null ? 'Add their highest note and the app can work these out. Or tap a song, try keys and save the one that feels right.' : 'Tap a song to try keys and save the one that feels right, or add the song’s highest notes in its editor.', rest)
        || emptyState('search', 'No songs found', songs.length ? 'Try a different search.' : 'Songs you add show up here.');
    };
    $('#sgSongs').addEventListener('click', (e) => { if (e.target.closest('.song-card')) state.singAs = x.id; }); // practise as this person
    $('#sgQ').addEventListener('input', draw);
    $('#sgLogins')?.addEventListener('click', () => openLogins(x));
    $('#sgMe')?.addEventListener('click', async () => { if (await linkLogin(sync.userId, x.id)) { toast(`You’re ${x.name}`); viewSinger(x.id); } });
    $('#sgNotMe')?.addEventListener('click', async () => { if (await linkLogin(sync.userId, '')) viewSinger(x.id); });
    $('#sgHear')?.addEventListener('click', () => playNote(x.top));
    const edit = () => openSingerEditor(x, (out) => { if (out) viewSinger(out.id); else go('#/singers'); });
    $('#sgEdit').addEventListener('click', edit);
    $('#sgTop')?.addEventListener('click', edit);
    draw();
  }

  /** The highest notes of a song, in the editor. Returns { get, draw }. */
  function wirePeaks(f, ta, start) {
    const box = $('#peakBox'), sum = $('#peakSum');
    let p = cleanPeaks(start) || { at: '', n: {}, low: [] };
    const key = () => f.playKey.value || f.key.value;
    const now = (id) => (p.n[id] == null ? null : p.n[id] + keyShift(p.at, key()));
    const drawSum = () => {
      sum.textContent = keyInfo(key()) && Object.keys(p.n).length
        ? sungParts(ta.value, p.n).filter((id) => p.n[id] != null).map((id) => `${partLabel(id)} ${noteName(now(id), key())}`).join(' · ') : 'To see which singers and keys fit';
    };
    const draw = () => {
      drawSum();
      if (!keyInfo(key())) { box.innerHTML = '<p class="sub">Pick the song’s key first. The notes move with it.</p>'; return; }
      box.innerHTML = `<p class="sub">The highest note sung in each part, <b>in ${esc(prettyKey(key()))}</b>. Change the key and these move with it.</p>
        ${sungParts(ta.value, p.n).map((id) => `<div class="pk-row"><b>${esc(partLabel(id))}</b><button type="button" class="btn soft pk-note" data-pick="${esc(id)}">${p.n[id] == null ? 'Pick on the piano' : `<b>${esc(noteName(now(id), key()))}</b>`}</button>
          <button type="button" class="btn ghost icon-only" data-hear="${esc(id)}" title="Hear this note" aria-label="Hear the highest note in the ${esc(partLabel(id))}"${p.n[id] == null ? ' hidden' : ''}>${icon('volume')}</button>
          <button type="button" class="chip${p.low.includes(id) ? ' on' : ''}" data-low="${esc(id)}" aria-pressed="${p.low.includes(id)}"${p.n[id] == null ? ' hidden' : ''}>Sing an octave lower</button></div>`).join('')}`;
    };
    const pickPart = (id) => {
      const d = modal(`<h2 tabindex="-1" autofocus>Highest note in the ${esc(partLabel(id))}</h2>
        <p class="kb-how">Sing the highest bit, then press keys until you hear that same note. This is in ${esc(prettyKey(key()))}.</p>
        <div id="pkKb"></div>
        <form method="dialog" class="row" style="justify-content:flex-end"><button class="btn primary">Done</button></form>`, 'kb-dialog');
      pianoPicker($('#pkKb', d), now(id), key(), (n) => {
        if (!Object.keys(p.n).length) p.at = key();
        if (n == null) { delete p.n[id]; p.low = p.low.filter((x) => x !== id); } else p.n[id] = n - keyShift(p.at, key());
        draw();
      });
    };
    box.addEventListener('click', (e) => {
      const low = e.target.closest('[data-low]'), hear = e.target.closest('[data-hear]'), pick = e.target.closest('[data-pick]');
      if (hear) playNote(now(hear.dataset.hear));
      if (pick) pickPart(pick.dataset.pick);
      if (!low) return;
      const id = low.dataset.low, on = !p.low.includes(id);
      p.low = on ? [...p.low, id] : p.low.filter((x) => x !== id);
      low.classList.toggle('on', on); low.setAttribute('aria-pressed', on);
    });
    f.key.addEventListener('change', draw);
    f.playKey.addEventListener('change', draw);
    $('#peakD').addEventListener('toggle', draw);
    ta.addEventListener('change', draw);
    draw();
    return { get: () => cleanPeaks(p) };
  }

  /** Who can sing this, in which key, with which parts an octave lower. In a setlist the choices are saved for that service. */
  function openFit(song, set, i, done) {
    const item = () => { const it = set && (setById(set.id) || set).items[i]; return it && it.songId === song.id ? it : null; };
    let key = (item() && item().key) || bandKey(song), low = [...lowParts(song, item())];
    const usual = bandKey(song), d = modal('<div class="fit-in"></div>', 'sheet fit-sheet');
    const save = () => { const st = setById(set.id); st.updated = Date.now(); saveSets(); };
    const draw = () => {
      const parts = reachIn(song, key, low), it = item(), k = keyInfo(key), order = sungParts(song.chart, (cleanPeaks(song.peaks) || { n: {} }).n);
      const opts = k ? KEY_BY_SEMI.map((x) => x + (k.minor ? 'm' : '')) : [];
      if (k && !opts.includes(key)) opts.unshift(key);
      $('.fit-in', d).innerHTML = `<div class="vs-h"><h2>Who can sing it?</h2><form method="dialog"><button class="btn primary">Done</button></form></div>
        <p>${esc(song.title)}${it ? ` in “${esc(set.name)}”. Your choices are saved for this setlist.` : '. Try keys and parts here. Nothing is saved.'}</p>
        ${!k ? '<p>This song needs a key first.</p>' : `<div class="vs-row"><span>Key</span><select class="pill-select" id="fitKey" aria-label="Key">${opts.map((x) => `<option value="${esc(x)}"${x === key ? ' selected' : ''}>${esc(prettyKey(x))}${x === usual ? ' (usual)' : ''}</option>`).join('')}</select></div>`}
        ${parts ? [...parts].sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id)).map((x) => `<div class="vs-row"><span>${esc(partLabel(x.id))} <b class="fit-n">${noteName(x.note, key)}</b></span><button class="chip${x.low ? ' on' : ''}" data-flow="${esc(x.id)}" aria-pressed="${x.low}">Octave lower</button></div>`).join('') : ''}
        ${parts ? '' : `<p><a class="btn soft" href="#/e/${enc(song.id)}" data-peaks>${icon('edit')}Add the song’s highest notes</a></p>`}
        <div class="fit-list">${sortedSingers().map((x) => {
          const c = checkFit(song, key, low, x), on = it && it.singer === x.id, mine = savedKey(song, x.id), use = mine && !sameKey(mine, key) ? mine : c && c.over > 0 ? c.bestKey : '';
          return `<div class="fit-row${on ? ' on' : ''}"><div><b>${esc(x.name)}</b> <small>${x.top == null ? 'highest note not added yet' : `up to ${noteName(x.top)}`}${mine ? ` · practises it in ${esc(prettyKey(mine))}` : ''}</small>${c ? `<span class="fit ${c.cls}"><b>${c.word}</b> ${esc(c.why)}${c.room ? `. Can go up to ${esc(prettyKey(c.bestKey))}` : ''}${c.fix ? `. ${esc(c.fix)}` : ''}</span>` : ''}</div>
            ${use ? `<button class="btn soft" data-usekey="${esc(use)}">${it ? 'Use' : 'Try'} ${esc(prettyKey(use))}</button>` : ''}
            ${it ? `<button class="btn ${on ? 'primary' : 'ghost'}" data-sing="${esc(x.id)}" aria-pressed="${!!on}">${on ? 'Singing' : 'Choose'}</button>` : ''}</div>`;
        }).join('')}</div>
        <button class="btn ghost" data-addsinger>${icon('plus')}Add a singer</button>`;
    };
    const setKeyTo = (x) => { key = x; if (item()) { item().key = x === usual ? '' : x; save(); } draw(); };
    d.addEventListener('change', (e) => { if (e.target.id === 'fitKey') setKeyTo(e.target.value); });
    d.addEventListener('click', (e) => {
      const b = e.target.closest('[data-flow],[data-usekey],[data-sing],[data-addsinger],[data-peaks]');
      if (!b) return;
      if (b.dataset.usekey) setKeyTo(b.dataset.usekey);
      else if (b.dataset.flow) {
        const id = b.dataset.flow;
        low = low.includes(id) ? low.filter((x) => x !== id) : [...low, id];
        if (item()) { item().low = low; save(); }
        draw();
      } else if (b.dataset.sing) {
        if (!item()) return;
        if (item().singer === b.dataset.sing) delete item().singer; else item().singer = b.dataset.sing;
        save(); draw();
      } else if ('peaks' in b.dataset) { state.openPeaks = true; d.close(); }
      else openSingerEditor(null, draw);
    });
    d.addEventListener('close', () => { if (done) done(); else refreshView(); });
    draw();
  }

  /* ================= singing practice ================= */
  // Big words, a soft piano under every chord, and the key that suits whoever is singing. Singers tap through the chords
  // themselves: Next, Previous, any chord, or any row to carry on from there.
  // The key each singer saves travels with the song (peaks.keys). peaks.beats is chord timing from version 77's Play button,
  // which was taken out for now; it is kept with the song so nothing people taught it is lost.
  let audio = null; // { ctx, out, live }
  function soundOn() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!audio) {
      const ctx = new AC(), out = ctx.createDynamicsCompressor(), vol = ctx.createGain();
      out.threshold.value = -16; out.ratio.value = 4;
      vol.gain.value = 0.9;
      out.connect(vol).connect(ctx.destination);
      audio = { ctx, out, live: [] };
    }
    try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch { /* only newer iPhones */ } // heard even with the silent switch on
    if (audio.ctx.state !== 'running') audio.ctx.resume().catch(() => {});
    return audio;
  }
  /** One soft piano note, worked out once and kept: a handful of overtones, the higher ones fading sooner. */
  const pianoNotes = new Map();
  function pianoNote(n) {
    if (pianoNotes.has(n)) return pianoNotes.get(n);
    const rate = 22050, len = rate * 5, buf = new AudioBuffer({ length: len, numberOfChannels: 1, sampleRate: rate }), d = buf.getChannelData(0);
    const f = 440 * 2 ** ((n - 69) / 12), life = 1.5 * 2 ** ((60 - n) / 24);
    [1, 0.5, 0.26, 0.15, 0.08, 0.05, 0.03].forEach((amp, i) => {
      const h = i + 1, w = 2 * Math.PI * f * h * Math.sqrt(1 + 0.0004 * h * h) / rate;
      if (w > 2.4) return;
      const tau = life / (1 + 0.45 * i), k1 = Math.exp(-1 / (rate * tau * 0.45)), k2 = Math.exp(-1 / (rate * tau * 1.9)), c = 2 * Math.cos(w);
      let e1 = amp * 0.6, e2 = amp * 0.4, a = 0, b = Math.sin(w);
      for (let t = 0; t < len; t++) { d[t] += a * (e1 + e2); const nx = c * b - a; a = b; b = nx; e1 *= k1; e2 *= k2; }
    });
    const rise = rate * 0.006, fall = rate * 0.4;
    let top = 0;
    for (let t = 0; t < len; t++) { if (t < rise) d[t] *= t / rise; if (t > len - fall) d[t] *= (len - t) / fall; top = Math.max(top, Math.abs(d[t])); }
    for (let t = 0; t < len; t++) d[t] /= top;
    pianoNotes.set(n, buf);
    return buf;
  }
  /** Where to put a chord on the piano: a low bass note, and the chord itself close together around middle C. */
  function voicing(sp) {
    const at = (semi, from) => from + ((semi - from) % 12 + 12) % 12;
    return [at(sp.bass ? sp.bass.semi : sp.rootSemi, 41), ...new Set(sp.notes.map((x) => at(x.semi, 55)))];
  }
  function hush(t, fade = 0.18) {
    if (!audio) return;
    for (const x of audio.live) { x.g.gain.cancelScheduledValues(t); x.g.gain.setTargetAtTime(0, t, fade / 3); try { x.src.stop(t + fade * 3); } catch { /* already over */ } }
    audio.live = [];
  }
  function strike(notes, t, vol = 1) {
    if (!soundOn()) return;
    hush(t);
    notes.forEach((n, i) => {
      const src = audio.ctx.createBufferSource(), g = audio.ctx.createGain();
      src.buffer = pianoNote(n);
      g.gain.value = (i ? 0.2 : 0.3) * vol;
      src.connect(g).connect(audio.out);
      src.start(t + i * 0.006);
      audio.live.push({ src, g });
    });
  }
  const sameKey = (a, b) => { const x = keyInfo(a), y = keyInfo(b); return !!x && !!y && x.semi === y.semi; };
  /** The key this singer settled on while practising, if they saved one. */
  const savedKey = (song, id) => { const p = cleanPeaks(song.peaks); return (p && p.keys && p.keys[id]) || ''; };
  function saveExtra(song, change) {
    const p = cleanPeaks(song.peaks) || { at: '', n: {}, low: [] };
    change(p);
    song.peaks = cleanPeaks(p);
    song.updated = Date.now();
    saveLibrary();
  }

  let sing = null;
  function leaveSing() {
    if (!sing) return;
    if (audio) hush(audio.ctx.currentTime);
    sing = null;
    try { if (navigator.audioSession) navigator.audioSession.type = 'auto'; } catch { /* only newer iPhones */ }
  }
  function viewSing(r) {
    const set = r.setId ? setById(r.setId) : null, item = set && set.items[r.index], s = byId(r.setId ? item && item.songId : r.id);
    if (!s) { go(set ? '#/set/' + enc(set.id) : '#/'); return; }
    state.song = s; state.set = set; state.setIdx = set ? r.index : 0;
    pushRecent(s.id);
    const usual = songKeyInContext(s);
    const who = singerById(state.singAs) || mySinger() || singerById(prefs.singer) || singerById(item && item.singer);
    state.singAs = '';
    sing = { s, item, usual, who, key: usual, at: -1 };
    sing.key = startKey();
    document.title = `Sing ${s.title} · Stobite Chords`;
    const back = state.singBack || (set ? `#/set/${enc(set.id)}/${r.index}` : '#/s/' + enc(s.id));
    main.innerHTML = `
      <header class="topbar sing-top">
        <a class="btn ghost icon-only" href="${back}" title="Back" aria-label="Back">${icon('chevL')}</a>
        <div class="tb-title"><h1>${esc(s.title)}</h1></div>
        <div class="seg" role="group" aria-label="Text size"><button data-s="smaller" aria-label="Smaller text">A−</button><button data-s="bigger" aria-label="Bigger text">A+</button></div>
      </header>
      <div class="content sing-in"><div id="singTip"></div><div class="chart" id="chart"></div></div>
      <div class="sing-bar" id="singBar"></div>`;
    document.documentElement.style.setProperty('--lyric', prefs.size + 'px');
    singChart(); singTip(); singBar();
    requestWake();
  }
  /** Which key to begin in: the setlist's key; otherwise the singer's saved key, the usual key if it suits them, or their best key. */
  function startKey() {
    const { s, item, usual, who } = sing;
    if (item || !who) return usual;
    const mine = savedKey(s, who.id), f = checkFit(s, usual, lowParts(s, item), who);
    return mine || (f && f.over > 0 && f.bestKey) || usual;
  }
  function singChart() {
    const { s, key } = sing, box = $('#chart');
    box.innerHTML = renderChart(s.chart, { mode: prefs.mode, part: 'keys', songKey: s.key, viewKey: key }) || '<p class="sub">This song has no lyrics yet.</p>';
    sing.els = $$('.ch', box);
    sing.notes = sing.els.map((el) => voicing(spellChord(el.dataset.ch, s.key, key)));
    // the order they are played in: a line marked x2 is played twice
    sing.order = [];
    let i = 0;
    while (i < sing.els.length) {
      const ln = sing.els[i].closest('.ln');
      let j = i;
      while (j < sing.els.length && sing.els[j].closest('.ln') === ln) j++;
      const mark = ln && ln.querySelector('.times'), times = mark ? Math.min(12, Math.max(1, parseInt(mark.textContent.slice(1), 10) || 1)) : 1;
      for (let k = 0; k < times; k++) for (let x = i; x < j; x++) sing.order.push(x);
      i = j;
    }
    singMark();
    // work the notes out quietly beforehand, so the first tap answers at once
    const need = [...new Set(sing.notes.flat())], mine = sing;
    const warm = () => { if (sing !== mine || !need.length) return; pianoNote(need.pop()); setTimeout(warm, 15); };
    setTimeout(warm, 300);
  }
  function singTip() {
    const { s, item, usual, who, key } = sing, low = lowParts(s, item), people = sortedSingers();
    const f = who && checkFit(s, usual, low, who), now = who && checkFit(s, key, low, who), saved = who ? savedKey(s, who.id) : '';
    const best = f ? (f.over <= 0 ? usual : f.bestKey) : '';
    const dropped = (reachIn(s, key, low) || []).filter((x) => x.low).map((x) => partLabel(x.id));
    let head = '', small = '';
    if (!keyInfo(usual)) { head = 'This song needs a key first'; small = 'Tap Edit on the song page and pick it. Until then the chords sound in C.'; }
    else if (!who) { head = people.length ? 'Who’s singing?' : 'Add the people who sing'; small = people.length ? 'Pick your name to see your best key.' : 'Then each song can show their best key.'; }
    else if (!f) { head = 'Best key not known yet'; small = `It needs ${who.top == null ? `${who.name}’s highest note` : 'the song’s highest notes'}. Until then, try keys below and save the one that feels right.`; }
    else {
      head = best ? `Best key for ${who.name}: ${prettyKey(best)}` : `No key keeps it all in reach for ${who.name}`;
      small = `In ${prettyKey(key)}: ${now.word}. ${now.why}.${now.room ? ` Can go up to ${prettyKey(now.bestKey)}.` : ''}${!best ? ` ${now.fix}.` : ''}${dropped.length ? ` Sing the ${listOf(dropped)} an octave lower.` : ''}`;
    }
    $('#singTip').innerHTML = `<div class="sing-tip ${now ? now.cls : ''}">
      <div class="st-top"><select class="pill-select" id="singWho" aria-label="Who's singing"><option value="">Who’s singing?</option>${people.map((x) => `<option value="${esc(x.id)}"${x === who ? ' selected' : ''}>${esc(x.name)}${x === mySinger() ? ' (you)' : ''}</option>`).join('')}<option value="+">Add a singer…</option></select>
        <div><b>${esc(head)}</b><small>${esc(small)}</small></div></div>
      <div class="st-acts">
        ${best && !sameKey(best, key) ? `<button class="btn soft" data-s="use" data-k="${esc(best)}">Try ${esc(prettyKey(best))}</button>` : ''}
        ${saved && !sameKey(saved, key) && !sameKey(saved, best) ? `<button class="btn soft" data-s="use" data-k="${esc(saved)}">${esc(who.name)}’s saved key: ${esc(prettyKey(saved))}</button>` : ''}
        ${who && keyInfo(key) ? (sameKey(saved, key) ? `<span class="st-ok">${icon('check')}${esc(prettyKey(key))} is saved as ${esc(who.name)}’s key</span>` : `<button class="btn soft" data-s="save">Save ${esc(prettyKey(key))} as ${esc(who.name)}’s key</button>`) : ''}
        ${who && who.top == null ? `<button class="btn ghost" data-s="top">Add ${esc(who.name)}’s highest note</button>` : who && !f && keyInfo(usual) ? `<a class="btn ghost" href="#/e/${enc(s.id)}" data-s="peaks">Add highest notes</a>` : ''}
      </div></div>`;
  }
  function singBar() {
    const { key, usual, order, at } = sing, d = keyInfo(key) ? keyShift(usual, key) : 0, off = keyInfo(key) ? '' : ' disabled';
    $('#singBar').innerHTML = `
      <div class="sb-row">
        <div class="sb-step"><button data-s="key-" aria-label="Lower key"${off}>−</button><span><small>${d ? `${Math.abs(d)} ${d < 0 ? 'lower' : 'higher'}` : 'Key'}</small><b>${esc(prettyKey(key) || 'C')}</b></span><button data-s="key+" aria-label="Higher key"${off}>+</button></div>
      </div>
      <div class="sb-row">
        <button class="sb-prev" data-s="prev"${at > 0 ? '' : ' disabled'}>${icon('chevL')}<span>Previous</span></button>
        <button class="sb-next" data-s="next"${order.length ? '' : ' disabled'}>${at < 0 ? 'Tap first chord' : at >= order.length - 1 ? 'Back to the top' : 'Next chord'}</button>
      </div>`;
  }

  /** Light up where we are and keep that line in view. */
  function singMark(scroll) {
    $$('.now', main).forEach((x) => x.classList.remove('now'));
    const el = sing.at >= 0 && sing.els[sing.order[sing.at]];
    if (!el) return;
    el.classList.add('now');
    el.closest('.ln')?.classList.add('now');
    if (!scroll) return;
    const y = el.getBoundingClientRect().top, h = innerHeight;
    if (y < h * 0.18 || y > h * 0.5) window.scrollTo({ top: window.scrollY + y - h * 0.3, behavior: 'smooth' });
  }
  /** Play one chord and carry on from there. */
  function singTap(n) {
    if (n < 0 || n >= sing.order.length || !soundOn()) return;
    sing.at = n;
    strike(sing.notes[sing.order[n]], audio.ctx.currentTime + 0.01);
    singMark(true); singBar();
  }
  const singNext = () => singTap(sing.at + 1 >= sing.order.length ? 0 : sing.at + 1);
  /** Tapping a row starts from its first chord (a row or heading without chords: the next chord after it). */
  function singRow(row) {
    const i = sing.els.findIndex((el) => row.contains(el) || (row.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING));
    if (i >= 0) singTap(sing.order.indexOf(i));
  }
  function singKey(k) {
    sing.key = k;
    singChart(); singTip(); singBar();
    if (sing.at >= 0 && soundOn()) strike(sing.notes[sing.order[sing.at]], audio.ctx.currentTime + 0.01); // hear the new key straight away
  }
  main.addEventListener('click', (e) => {
    if (!sing) return;
    const ch = e.target.closest('#chart .ch');
    if (ch) { singTap(sing.order.indexOf(sing.els.indexOf(ch))); return; }
    const row = e.target.closest('#chart :is(.ln, .plain, .blk-label)');
    if (row) { singRow(row); return; }
    const b = e.target.closest('[data-s]');
    if (!b) return;
    const act = b.dataset.s, k = keyInfo(sing.key);
    switch (act) {
      case 'smaller': case 'bigger': changeSize(act === 'bigger' ? 2 : -2); break;
      case 'key-': case 'key+': if (k) singKey(keyFromSemi(k.semi + (act === 'key+' ? 1 : -1), k.minor)); break;
      case 'use': singKey(b.dataset.k); break;
      case 'save': {
        const { who, key, s } = sing;
        saveExtra(s, (p) => { p.keys = { ...p.keys, [who.id]: key }; });
        singTip(); toast(`Saved. ${who.name} sings “${s.title}” in ${prettyKey(key)}`);
        break;
      }
      case 'peaks': state.openPeaks = true; break;
      case 'top': openSingerEditor(sing.who, (x) => { if (!sing) return; if (x) singTip(); else singFor(null); }); break;
      case 'prev': singTap(sing.at - 1); break;
      case 'next': singNext(); break;
    }
  });
  main.addEventListener('change', (e) => {
    if (!sing || e.target.id !== 'singWho') return;
    const v = e.target.value;
    if (v === '+') {
      e.target.value = sing.who ? sing.who.id : '';
      openSingerEditor(null, (x) => { if (x && sing) singFor(x); });
    } else singFor(singerById(v));
  });
  function singFor(x) {
    sing.who = x;
    if (!mySinger()) { prefs.singer = x ? x.id : ''; savePrefs(); } // a linked login always starts as its own singer
    singKey(startKey());
  }
  document.addEventListener('keydown', (e) => {
    if (!sing || e.metaKey || e.ctrlKey || e.altKey || (e.target.closest && e.target.closest('input, textarea, select, dialog'))) return;
    if (e.key === 'ArrowRight' || e.key === ' ') { e.preventDefault(); if (!e.repeat) singNext(); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); singTap(sing.at - 1); }
  });

  /** Merge singers from the team into this device (newest edit wins). */
  const singerToRow = (x) => ({ team_id: team.id, id: x.id, name: x.name.slice(0, 80), top: x.top ?? 0, updated: x.updated || 0, deleted: false }); // the database needs a number: 0 means not added yet
  function applyRemoteSingers(rows) {
    let changed = false;
    for (const r of rows) {
      const u = Number(r.updated) || 0, mine = singerById(r.id), t = trashFind('singers', r.id), local = { id: r.id, name: r.name, top: Number(r.top) || null, updated: u };
      if (mine && u < (mine.updated || 0)) continue; // ours is newer: it will be sent
      if (r.deleted) {
        if (mine) { trashPut('singers', mine, true, u); singers = singers.filter((x) => x !== mine); changed = true; }
      } else if (!mine) {
        if (t && !t.sent && u <= (t.at || 0)) continue; // deleted here, not sent yet
        if (t) trashTake('singers', r.id);
        singers.push(local); changed = true;
      } else if (u > (mine.updated || 0)) { Object.assign(mine, local); changed = true; }
      synced.singers[r.id] = { u, d: !!r.deleted };
    }
    if (changed) writeJSON(singersKey(), singers);
    writeJSON(syncedKey(), synced);
    return changed;
  }
  const missingSingers = (err) => /singers|schema cache|relation/i.test((err && err.message) || '');
  async function pullSingers() {
    if (!team || !sync.client) return;
    try {
      const changed = applyRemoteSingers(await fetchAll('singers'));
      sync.noSingers = false;
      if (changed) refreshView();
      if (sync.singChannel) sync.client.removeChannel(sync.singChannel);
      sync.singChannel = sync.client.channel('team-sing-' + team.id)
        .on('postgres_changes', { event: '*', schema: 'public', table: 'singers', filter: `team_id=eq.${team.id}` }, (p) => { if (p.new && p.new.id && applyRemoteSingers([p.new])) refreshView(); })
        .subscribe();
    } catch (err) { if (missingSingers(err)) sync.noSingers = true; } // database not updated yet: singers stay on this device
  }
  async function pushSingers() {
    if (!team || !sync.client || sync.noSingers || !sync.pulled) return;
    const rows = singers.filter((x) => { const m = synced.singers[x.id]; return !m || m.d || (x.updated || 0) > m.u; }).map(singerToRow);
    for (const t of trash.singers) if (!t.sent) rows.push({ ...singerToRow(t.item), updated: Math.max(t.at, ((synced.singers[t.item.id] || {}).u || 0) + 1), deleted: true });
    if (!rows.length) return;
    const { error } = await sync.client.from('singers').upsert(rows, { onConflict: 'team_id,id' });
    if (error) { if (missingSingers(error)) { sync.noSingers = true; return; } throw error; }
    for (const r of rows) { synced.singers[r.id] = { u: r.updated, d: r.deleted }; if (r.deleted) { const t = trashFind('singers', r.id); if (t) t.sent = true; } }
    saveTrash(); writeJSON(syncedKey(), synced);
  }
  /** Once per team: send highest notes that were saved before the database had room for them. */
  async function backfillPeaks() {
    const { error } = await sync.client.from('songs').select('peaks').eq('team_id', team.id).limit(1);
    if (error) { if (/peaks/.test(error.message)) sync.noPeaks = true; return; }
    sync.noPeaks = false;
    if (readJSON(spaceKey('peaks-backfill'), false)) return;
    const rows = songs.filter((x) => cleanPeaks(x.peaks)).map(songToRow);
    if (rows.length && (await sync.client.from('songs').upsert(rows, { onConflict: 'team_id,id' })).error) return;
    writeJSON(spaceKey('peaks-backfill'), true);
  }

  /* ================= sharing ================= */
  const APP_ID = 'stobite-chords';
  const cleanSong = (s) => ({
    id: s.id, title: s.title, artist: s.artist || '', key: s.key || '', tempo: s.tempo || '', time: s.time || '',
    info: s.info || '', tags: s.tags || [], chart: s.chart || '', updated: s.updated || 0, playKey: s.playKey || '', video: s.video || '', featuring: s.featuring || '', ...(cleanPeaks(s.peaks) ? { peaks: cleanPeaks(s.peaks) } : {}),
  });
  const cleanSet = (s) => ({ id: s.id, name: s.name, date: s.date || '', notes: s.notes || '', items: s.items.map(cleanItem), updated: s.updated || 0 });
  const cleanArtist = (a) => ({ id: a.id, name: a.name, photo: a.photo || '', src: a.src || '', updated: a.updated || 0 });
  const pack = (list, sets = []) => ({
    app: APP_ID, version: 3, exported: new Date().toISOString(), songs: list.map(cleanSong), setlists: sets.map(cleanSet),
    artists: [...new Set(list.map(artistOf).filter(Boolean))].map(cleanArtist),
  });
  const safeName = (s) => s.replace(/[^\w\- ]+/g, '').trim().replace(/\s+/g, '-') || 'songs';

  function b64u(bytes) {
    let s = '';
    for (let i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]);
    return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  function unb64u(str) {
    str = str.replace(/-/g, '+').replace(/_/g, '/');
    while (str.length % 4) str += '=';
    return Uint8Array.from(atob(str), (c) => c.charCodeAt(0));
  }
  async function encodeLink(obj) {
    const bytes = new TextEncoder().encode(JSON.stringify(obj));
    if ('CompressionStream' in window) {
      try {
        const stream = new Blob([bytes]).stream().pipeThrough(new CompressionStream('deflate-raw'));
        return 'z' + b64u(new Uint8Array(await new Response(stream).arrayBuffer()));
      } catch { /* fall through to plain */ }
    }
    return 'j' + b64u(bytes);
  }
  async function decodeLink(code) {
    const bytes = unb64u(code.slice(1));
    if (code[0] === 'z') {
      const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
      return JSON.parse(await new Response(stream).text());
    }
    return JSON.parse(new TextDecoder().decode(bytes));
  }
  const canLink = () => /^https?:$/.test(location.protocol);

  async function copyText(text) {
    try { await navigator.clipboard.writeText(text); return true; } catch {
      const t = document.createElement('textarea');
      t.value = text; t.style.position = 'fixed'; t.style.opacity = '0';
      document.body.append(t); t.select();
      let ok = false;
      try { ok = document.execCommand('copy'); } catch { /* ignore */ }
      t.remove();
      return ok;
    }
  }

  function download(name, text) {
    const url = URL.createObjectURL(new Blob([text], { type: 'application/json' }));
    const a = Object.assign(document.createElement('a'), { href: url, download: name });
    document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  }

  function modal(html, cls = '') {
    const d = document.createElement('dialog');
    d.className = 'modal ' + cls;
    d.innerHTML = html;
    document.body.append(d);
    d.addEventListener('close', () => d.remove());
    d.addEventListener('click', (e) => { if (e.target === d) d.close(); });
    d.showModal();
    return d;
  }

  function openShare(list, label, sets = []) {
    if (!list.length && !sets.length) { toast('Nothing to share yet'); return; }
    const payload = pack(list, sets);
    const json = JSON.stringify(payload, null, 1);
    const base = sets.length === 1 && list.length !== songs.length ? safeName(sets[0].name)
      : list.length === 1 ? safeName(list[0].title) : `stobite-chords-library-${new Date().toISOString().slice(0, 10)}`;
    const name = base + '.json';
    const file = typeof File === 'function' ? new File([json], name, { type: 'application/json' }) : null;
    const nativeFiles = !!(file && navigator.canShare && navigator.canShare({ files: [file] }));
    const link = canLink() && json.length < 60000;
    const oneSet = sets.length === 1 && list.length !== songs.length ? sets[0] : null;
    const d = modal(`
      <h2>Share ${esc(label)}</h2>
      <p>${list.length} song${list.length === 1 ? '' : 's'}${sets.length ? ` · ${sets.length} setlist${sets.length > 1 ? 's' : ''}` : ''}. The other person opens Stobite Chords, taps <b>Import</b>, and picks the file or pastes what you sent.${link ? ' A link imports with one tap.' : ''}</p>
      <div class="stack">
        ${nativeFiles ? `<button class="btn primary" data-x="native">${icon('share')}Share file…</button>` : ''}
        ${link ? `<button class="btn${nativeFiles ? '' : ' primary'}" data-x="link">${icon('link')}Copy share link</button>` : ''}
        <button class="btn" data-x="download">${icon('file')}Download file</button>
        ${oneSet ? `<button class="btn" data-x="message">${icon('copy')}Send as message (songs and keys)</button>` : `<button class="btn" data-x="copy">${icon('copy')}Copy code to paste into Import</button>`}
      </div>
      <div class="row"><form method="dialog"><button class="btn ghost">Close</button></form></div>`);
    d.addEventListener('click', async (e) => {
      const x = e.target.closest('[data-x]')?.dataset.x;
      if (!x) return;
      try {
        if (x === 'native') await navigator.share({ files: [file], title: name });
        else if (x === 'message') { d.close(); openSetMessage(oneSet); return; }
        else if (x === 'download') { download(name, json); toast('File saved'); }
        else if (x === 'copy') toast((await copyText(json)) ? 'Copied. Paste it in a message' : 'Could not copy on this browser');
        else if (x === 'link') {
          const url = location.origin + location.pathname + '#import=' + (await encodeLink(payload));
          toast((await copyText(url)) ? 'Link copied' : 'Could not copy on this browser');
        }
        d.close();
      } catch (err) {
        if (err && err.name !== 'AbortError') toast('Sharing failed: ' + err.message);
      }
    });
  }

  function extractPayload(obj) {
    const list = Array.isArray(obj) ? obj : Array.isArray(obj?.songs) ? obj.songs : obj?.song ? [obj.song] : obj?.title ? [obj] : null;
    if (!list) throw new Error('No songs found');
    const outSongs = list.filter((s) => s && typeof s.title === 'string' && s.title.trim()).map((s) => ({
      id: typeof s.id === 'string' && s.id ? s.id : uid(),
      title: s.title.trim().slice(0, 200),
      artist: String(s.artist || '').slice(0, 200),
      featuring: String(s.featuring || '').slice(0, 200),
      key: String(s.key || ''),
      tempo: Number(s.tempo) ? Math.round(Number(s.tempo)) : '',
      time: String(s.time || ''),
      info: String(s.info || ''),
      tags: Array.isArray(s.tags) ? s.tags.map(String).slice(0, 20) : [],
      chart: String(s.chart ?? s.lyrics ?? ''),
      playKey: String(s.playKey || '').slice(0, 8),
      video: String(s.video || '').slice(0, 300),
      updated: Number(s.updated) || 0,
      peaks: cleanPeaks(s.peaks),
    }));
    const outSets = (Array.isArray(obj?.setlists) ? obj.setlists : [])
      .filter((s) => s && typeof s.name === 'string' && Array.isArray(s.items))
      .map((s) => ({
        id: typeof s.id === 'string' && s.id ? s.id : uid(), name: s.name.slice(0, 200), date: String(s.date || ''), notes: String(s.notes || ''),
        items: s.items.filter((i) => i && typeof i.songId === 'string').map(cleanItem),
        updated: Number(s.updated) || 0,
      }));
    const outArtists = (Array.isArray(obj?.artists) ? obj.artists : [])
      .filter((a) => a && typeof a.name === 'string' && a.name.trim() && typeof a.photo === 'string' && a.photo.length < 90000)
      .map((a) => ({ id: typeof a.id === 'string' && a.id ? a.id : 'a-' + nameHash(normName(a.name)), name: a.name.trim().slice(0, 200), photo: a.photo, src: a.src === 'own' ? 'own' : a.src === 'auto' ? 'auto' : '', updated: Number(a.updated) || 0, derived: false }));
    return { songs: outSongs, setlists: outSets, artists: outArtists };
  }

  async function parseImportText(text) {
    text = text.trim();
    const m = /#import=([A-Za-z0-9_-]+)/.exec(text);
    if (m) return decodeLink(m[1]);
    return JSON.parse(text);
  }

  const sameSong = (a, b) => ['title', 'artist', 'featuring', 'key', 'tempo', 'time', 'info', 'chart'].every((k) => String(a[k] ?? '') === String(b[k] ?? ''));

  /** Adds new items; replaces something you already have only when the incoming copy is newer. */
  function mergeAll(data) {
    let added = 0, updated = 0, skipped = 0, setsAdded = 0;
    for (const s of data.songs) {
      const mine = byId(s.id);
      if (!mine) {
        if (songs.some((x) => sameSong(x, s))) { skipped++; continue; }
        songs.push(s); added++;
      } else if ((sameSong(mine, s) && JSON.stringify(cleanPeaks(mine.peaks)) === JSON.stringify(cleanPeaks(s.peaks))) || (s.updated || 0) <= (mine.updated || 0)) skipped++;
      else { Object.assign(mine, s); updated++; }
    }
    for (const st of data.setlists) {
      const mine = setById(st.id);
      if (!mine) { setlists.push(st); setsAdded++; }
      else if ((st.updated || 0) > (mine.updated || 0)) { Object.assign(mine, st); setsAdded++; }
    }
    // artists that came with the songs: add the ones we don't have; fill in a missing portrait
    for (const a of data.artists || []) {
      const mine = artistByName(a.name);
      if (!mine) { artists.push({ ...a, updated: Math.max(a.updated || 0, 2) }); }
      else if (!mine.photo && a.photo) { mine.photo = a.photo; mine.src = a.src; mine.updated = Date.now(); mine.derived = false; }
    }
    saveLibrary(); saveSets(); ensureArtists(); saveArtists(); renderNav();
    const parts = [];
    if (added) parts.push(`${added} song${added > 1 ? 's' : ''} added`);
    if (updated) parts.push(`${updated} updated`);
    if (setsAdded) parts.push(`${setsAdded} setlist${setsAdded > 1 ? 's' : ''}`);
    if (skipped) parts.push(`${skipped} already had`);
    toast(parts.join(' · ') || 'Nothing to import');
  }

  function openImport() {
    const d = modal(`
      <h2>Import songs</h2>
      <p>Pick a file someone shared with you, or paste the text or link they sent. Songs you already have aren't duplicated.</p>
      <div class="stack"><label class="btn primary">${icon('upload')}Choose file…<input type="file" id="imf" accept=".json,application/json,text/plain" multiple hidden></label></div>
      <textarea id="imt" rows="4" placeholder="…or paste here"></textarea>
      <div class="row"><form method="dialog"><button class="btn ghost">Cancel</button></form><button class="btn" data-x="paste">Import pasted</button></div>`);
    const done = () => { d.close(); route(); };
    $('#imf', d).addEventListener('change', async (e) => {
      try {
        const all = { songs: [], setlists: [], artists: [] };
        for (const file of e.target.files) {
          const p = extractPayload(JSON.parse(await file.text()));
          all.songs.push(...p.songs); all.setlists.push(...p.setlists); all.artists.push(...p.artists);
        }
        mergeAll(all); done();
      } catch (err) { toast('Could not read that file: ' + err.message); }
    });
    d.addEventListener('click', async (e) => {
      if (e.target.closest('[data-x="paste"]')) {
        try { mergeAll(extractPayload(await parseImportText($('#imt', d).value))); done(); }
        catch (err) { toast('That doesn’t look like a shared song: ' + err.message); }
      }
    });
  }

  async function handleIncomingLink(code) {
    history.replaceState(null, '', location.pathname + location.search + '#/');
    route();
    let data;
    try { data = extractPayload(await decodeLink(code)); } catch { toast('That share link is broken or incomplete'); return; }
    const n = data.songs.length;
    const d = modal(`
      <h2>Import ${data.setlists.length ? 'setlist' : `${n} song${n > 1 ? 's' : ''}`}?</h2>
      <p>Someone shared this with you.${data.setlists.length ? ` Setlist: <b>${esc(data.setlists[0].name)}</b>.` : ''}</p>
      <ul class="titles">${data.songs.map((s) => `<li><b>${esc(s.title)}</b>${byline(s) ? ` · ${esc(byline(s))}` : ''}</li>`).join('')}</ul>
      <div class="row"><form method="dialog"><button class="btn ghost">Not now</button></form><button class="btn primary" data-x="go">Add to my library</button></div>`);
    d.addEventListener('click', (e) => {
      if (!e.target.closest('[data-x="go"]')) return;
      mergeAll(data);
      d.close();
      if (data.setlists.length) go('#/set/' + enc(data.setlists[0].id));
      else if (n === 1 && byId(data.songs[0].id)) go('#/s/' + enc(data.songs[0].id));
      else route();
    });
  }

  /* ================= team sync (Supabase) ================= */
  const CFG = window.STOBITE_SUPABASE || {};
  const cloudReady = () => !!(CFG.url && CFG.anonKey);
  const SUPABASE_JS = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.117.2/dist/umd/supabase.js';

  function loadSupabase() {
    if (window.supabase && window.supabase.createClient) return Promise.resolve();
    return new Promise((resolve, reject) => {
      const el = document.createElement('script');
      el.src = SUPABASE_JS;
      el.onload = resolve;
      el.onerror = () => { el.remove(); reject(new Error('No internet connection')); };
      document.head.append(el);
    });
  }

  /** Supabase client with a signed-in (anonymous) user for this device. */
  async function cloud() {
    if (!cloudReady()) throw new Error('Team sync is not switched on yet');
    if (!sync.client) {
      await loadSupabase();
      sync.client = window.supabase.createClient(CFG.url, CFG.anonKey, {
        auth: { persistSession: true, autoRefreshToken: true, storageKey: 'stobite-chords:auth' },
      });
    }
    const { data: { session } } = await sync.client.auth.getSession();
    if (session) sync.userId = session.user.id;
    else {
      const { data, error } = await sync.client.auth.signInAnonymously();
      if (error) throw error;
      sync.userId = data.user.id;
    }
    return sync.client;
  }

  function setSync(status, detail = '') {
    sync.status = status;
    sync.detail = detail;
    for (const el of $$('[data-sync]')) el.innerHTML = syncPill();
  }
  function syncPill() {
    if (!team) return `<i class="dot off"></i>On this device only`;
    const label = { synced: esc(team.name), syncing: 'Syncing…', offline: 'Offline · changes will sync', error: 'Sync problem', off: esc(team.name) }[sync.status] || esc(team.name);
    return `<i class="dot ${sync.status}"></i>${label}`;
  }

  const songToRow = (s) => ({
    team_id: team.id, id: s.id, title: (s.title || '').slice(0, 200), artist: (s.artist || '').slice(0, 200), key: (s.key || '').slice(0, 8),
    tempo: Number(s.tempo) ? Math.round(Number(s.tempo)) : null, time: (s.time || '').slice(0, 8), info: s.info || '', tags: s.tags || [],
    chart: s.chart || '', updated: s.updated || 0, deleted: false,
    ...(sync.noPlayKey ? {} : { play_key: (s.playKey || '').slice(0, 8) }),
    ...(sync.noVideo ? {} : { video: (s.video || '').slice(0, 300) }),
    ...(sync.noFeaturing ? {} : { featuring: (s.featuring || '').slice(0, 200) }),
    ...(sync.noPeaks ? {} : { peaks: cleanPeaks(s.peaks) }),
  });
  const rowToSong = (r) => ({
    id: r.id, title: r.title, artist: r.artist, key: r.key, tempo: r.tempo ?? '', time: r.time, info: r.info, tags: r.tags || [], chart: r.chart, updated: Number(r.updated) || 0,
    playKey: r.play_key ?? (byId(r.id) || {}).playKey ?? '',
    video: r.video ?? (byId(r.id) || {}).video ?? '',
    featuring: r.featuring ?? (byId(r.id) || {}).featuring ?? '',
    peaks: cleanPeaks(r.peaks) || (readJSON(spaceKey('peaks-backfill'), false) ? null : cleanPeaks((byId(r.id) || {}).peaks)), // until ours have been sent once, an empty one doesn't wipe them
  });
  const setToRow = (st) => ({
    team_id: team.id, id: st.id, name: (st.name || '').slice(0, 200), date: (st.date || '').slice(0, 10), notes: st.notes || '',
    items: (st.items || []).map(cleanItem), updated: st.updated || 0, deleted: false,
  });
  const rowToSet = (r) => ({ id: r.id, name: r.name, date: r.date, notes: r.notes, items: Array.isArray(r.items) ? r.items : [], updated: Number(r.updated) || 0 });

  /** Merge rows from the server into this device. Newest edit wins. Returns true if anything changed here. */
  const artistToRow = (a) => ({ team_id: team.id, id: a.id, name: (a.name || '').slice(0, 200), photo: a.photo || '', src: a.src || '', updated: a.updated || 0, deleted: false });
  const rowToArtist = (r) => { // the live feed can leave out big unchanged fields: a missing photo means "unchanged", not "none"
    const mine = artistById(r.id);
    return { id: r.id, name: r.name, photo: r.photo != null ? r.photo : (mine ? mine.photo : ''), src: r.src != null ? r.src : (mine ? mine.src : ''), updated: Number(r.updated) || 0, derived: false };
  };
  const missingArtistsTable = (err) => /artists|schema cache|relation/i.test((err && err.message) || '');

  /** Merge artist rows from the team into this device (newest edit wins). */
  function applyRemoteArtists(rows) {
    let changed = false, healed = false;
    for (const r of rows) {
      const u = Number(r.updated) || 0, mine = artistById(r.id), t = trashFind('artists', r.id);
      if (r.deleted) {
        if (mine && (mine.updated || 0) <= u) { trashPut('artists', mine, true, u); artists.splice(artists.indexOf(mine), 1); changed = true; }
        if (!mine || (mine.updated || 0) <= u) synced.artists[r.id] = { u, d: true };
      } else if (!mine) {
        if (t && !t.sent && u <= (t.at || 0)) continue; // deleted here, not sent yet
        if (t) trashTake('artists', r.id);
        artists.push(rowToArtist(r)); synced.artists[r.id] = { u, d: false }; changed = true;
      } else if (u > (mine.updated || 0)) {
        const keep = mine.photo, keepSrc = mine.src;
        Object.assign(mine, rowToArtist(r));
        if (keep && !mine.photo && r.src !== 'removed') { mine.photo = keep; mine.src = keepSrc; mine.updated = Math.max(u + 1, Date.now()); healed = true; } // heal: send our photo back to the team
        else synced.artists[r.id] = { u, d: false };
        changed = true;
      } else if (u === (mine.updated || 0)) synced.artists[r.id] = { u, d: false };
    }
    if (changed) writeJSON(artistsKey(), artists);
    writeJSON(syncedKey(), synced);
    if (healed) scheduleSync();
    return changed;
  }

  async function pullArtists() {
    if (!team || !sync.client || sync.noArtists) return;
    try {
      const rows = await fetchAll('artists');
      const changed = applyRemoteArtists(rows);
      ensureArtists();
      if (changed) refreshView();
      if (!sync.artChannel) subscribeArtists();
    } catch (err) { if (missingArtistsTable(err)) sync.noArtists = true; } // database not updated yet: artists stay on this device
  }

  async function pushArtists() {
    if (!team || !sync.client || sync.noArtists || !sync.pulled) return;
    try {
      const dirty = artists.filter((a) => { const m = synced.artists[a.id]; return !m || m.d || (a.updated || 0) > m.u; });
      const toRow = (a) => { const r = artistToRow(a); if (sync.noRemovedSrc && r.src === 'removed') r.src = ''; return r; };
      const real = dirty.filter((a) => !a.derived).map(toRow);
      const soft = dirty.filter((a) => a.derived).map(toRow); // made automatically from song names: never overwrite what the team already has
      for (const t of trash.artists) if (!t.sent) real.push({ ...artistToRow(t.item), updated: Math.max(t.at, ((synced.artists[t.item.id] || {}).u || 0) + 1), deleted: true });
      for (const [list, opts] of [[real, { onConflict: 'team_id,id' }], [soft, { onConflict: 'team_id,id', ignoreDuplicates: true }]]) {
        for (let i = 0; i < list.length; i += 100) {
          const chunk = list.slice(i, i + 100);
          const { error } = await sync.client.from('artists').upsert(chunk, opts);
          if (error) throw error;
          for (const r of chunk) { synced.artists[r.id] = { u: r.updated, d: r.deleted }; if (r.deleted) { const t = trashFind('artists', r.id); if (t) t.sent = true; } }
        }
      }
      if (real.length || soft.length) { saveTrash(); writeJSON(syncedKey(), synced); }
    } catch (err) {
      if (/src_check|check constraint/i.test((err && err.message) || '') && !sync.noRemovedSrc) { sync.noRemovedSrc = true; return pushArtists(); } // database not updated yet: send removed photos the old way
      if (missingArtistsTable(err)) sync.noArtists = true;
    }
  }

  function subscribeArtists() {
    if (sync.artChannel) sync.client.removeChannel(sync.artChannel);
    sync.artChannel = sync.client.channel('team-art-' + team.id)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'artists', filter: `team_id=eq.${team.id}` }, async (p) => {
        if (!p.new || !p.new.id) return;
        const row = await fullRow('artists', p.new);
        if (applyRemoteArtists([row])) { ensureArtists(); refreshView(); }
      })
      .subscribe();
  }

  function applyRemote(songRows = [], setRows = []) {
    let changed = false;
    const hasWords = (kind, r) => (kind === 'sets' ? !!r.name : !!(r.title || r.chart));
    const merge = (rows, list, marks, toLocal, find, kind) => {
      for (const r of rows) {
        const u = Number(r.updated) || 0, mine = find(r.id), t = trashFind(kind, r.id);
        if (r.deleted) {
          if (mine && (mine.updated || 0) <= u) { trashPut(kind, mine, true, u); list.splice(list.indexOf(mine), 1); changed = true; }
          else if (!mine && !t && hasWords(kind, r)) { trashPut(kind, toLocal(r), true, u); } // keep it so it can be restored on this device too
          if (!mine || (mine.updated || 0) <= u) marks[r.id] = { u, d: true };
        } else if (!mine) {
          if (t && !t.sent && u <= (t.at || 0)) continue; // deleted on this device and not sent yet: keep it deleted
          if (t) trashTake(kind, r.id); // someone restored it
          list.push(toLocal(r)); marks[r.id] = { u, d: false }; changed = true;
        } else if (u > (mine.updated || 0)) {
          Object.assign(mine, toLocal(r)); marks[r.id] = { u, d: false }; changed = true;
        } else if (u === (mine.updated || 0)) marks[r.id] = { u, d: false };
      }
    };
    merge(songRows, songs, synced.songs, rowToSong, byId, 'songs');
    merge(setRows, setlists, synced.sets, rowToSet, setById, 'sets');
    if (changed) { writeJSON(libKey(), songs); writeJSON(setKey(), setlists); ensureArtists(); }
    writeJSON(syncedKey(), synced);
    return changed;
  }

  async function fetchAll(table) {
    const out = [];
    for (let from = 0; ; from += 1000) {
      const { data, error } = await sync.client.from(table).select('*').eq('team_id', team.id).range(from, from + 999);
      if (error) throw error;
      out.push(...data);
      if (data.length < 1000) return out;
    }
  }

  async function pullAll() {
    const [songRows, setRows] = await Promise.all([fetchAll('songs'), fetchAll('setlists')]);
    if (applyRemote(songRows, setRows)) refreshView();
    sync.pulled = true;
  }

  /** Send everything that changed on this device since the last sync. */
  async function pushDirty() {
    if (!team || !sync.client || !sync.pulled) return; // never send anything before this device has first received what the team already has
    if (sync.pushing) { sync.again = true; return; }
    sync.pushing = true;
    try {
      do {
        sync.again = false;
        const songRows = songs.filter((x) => { const m = synced.songs[x.id]; return !m || m.d || (x.updated || 0) > m.u; }).map(songToRow);
        // Deletions: ONLY what you deleted on purpose, sent with all its words (a missing song is never read as a deletion).
        for (const t of trash.songs) if (!t.sent) songRows.push({ ...songToRow(t.item), updated: Math.max(t.at, ((synced.songs[t.item.id] || {}).u || 0) + 1), deleted: true });
        const setRows = setlists.filter((x) => { const m = synced.sets[x.id]; return !m || m.d || (x.updated || 0) > m.u; }).map(setToRow);
        for (const t of trash.sets) if (!t.sent) setRows.push({ ...setToRow(t.item), updated: Math.max(t.at, ((synced.sets[t.item.id] || {}).u || 0) + 1), deleted: true });
        if (!songRows.length && !setRows.length) break;
        setSync('syncing');
        for (const [table, rows, marks] of [['songs', songRows, synced.songs], ['setlists', setRows, synced.sets]]) {
          for (let i = 0; i < rows.length; i += 200) {
            let chunk = rows.slice(i, i + 200);
            let { error } = await sync.client.from(table).upsert(chunk, { onConflict: 'team_id,id' });
            for (let tries = 0; error && table === 'songs' && tries < 4; tries++) {
              // The database may not have the newest optional columns yet: sync everything else.
              if (/play_key/.test(error.message)) sync.noPlayKey = true; else if (/video/.test(error.message)) sync.noVideo = true; else if (/featuring/.test(error.message)) sync.noFeaturing = true; else if (/peaks/.test(error.message)) sync.noPeaks = true; else break;
              chunk = chunk.map(({ play_key, video, featuring, peaks, ...rest }) => ({ ...rest, ...(sync.noPlayKey ? {} : { play_key }), ...(sync.noVideo ? {} : { video }), ...(sync.noFeaturing ? {} : { featuring }), ...(sync.noPeaks ? {} : { peaks }) }));
              ({ error } = await sync.client.from(table).upsert(chunk, { onConflict: 'team_id,id' }));
            }
            if (error) throw error;
            for (const r of chunk) {
              marks[r.id] = { u: r.updated, d: r.deleted };
              if (r.deleted) { const t = trashFind(table === 'songs' ? 'songs' : 'sets', r.id); if (t) t.sent = true; }
            }
          }
        }
        saveTrash();
        writeJSON(syncedKey(), synced);
      } while (sync.again);
      await pushArtists();
      await pushSingers();
      setSync('synced');
    } catch (err) {
      setSync(navigator.onLine ? 'error' : 'offline', err.message || String(err));
      clearTimeout(sync.retry);
      sync.retry = setTimeout(pushDirty, 15000); // patchy signal: try again shortly
    } finally {
      sync.pushing = false;
    }
  }

  function scheduleSync() {
    if (!team) return;
    clearTimeout(sync.timer);
    if (!navigator.onLine) { setSync('offline'); return; }
    if (!sync.client) return; // startSync() will push once connected
    sync.timer = setTimeout(pushDirty, 500);
  }

  function subscribe() {
    if (sync.channel) sync.client.removeChannel(sync.channel);
    const f = `team_id=eq.${team.id}`;
    sync.channel = sync.client.channel('team-' + team.id)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'songs', filter: f }, (p) => onRemote('songs', p.new))
      .on('postgres_changes', { event: '*', schema: 'public', table: 'setlists', filter: f }, (p) => onRemote('setlists', p.new))
      .on('postgres_changes', { event: '*', schema: 'public', table: 'team_members', filter: f }, () => loadMembers())
      .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'teams', filter: `id=eq.${team.id}` }, (p) => { if (p.new && p.new.language) applyTeamLanguage(p.new.language); })
      .subscribe();
  }

  /** A live update can arrive without its large fields (photo, chart): fetch the whole row instead. */
  async function fullRow(table, row) {
    try {
      const { data } = await sync.client.from(table).select('*').eq('team_id', team.id).eq('id', row.id).maybeSingle();
      return data || row;
    } catch { return row; }
  }

  async function onRemote(table, row0) {
    if (!row0 || !row0.id) return;
    const row = await fullRow(table, row0);
    const editing = state.route && state.route.name === 'edit' && table === 'songs' && state.route.id === row.id;
    const changed = table === 'songs' ? applyRemote([row], []) : applyRemote([], [row]);
    if (!changed) return;
    const who = sync.members.find((m) => m.user_id === row.updated_by);
    if (editing) toast(`${who ? who.display_name : 'Someone'} just changed this song. Saving will keep your version.`);
    refreshView();
  }

  async function loadMembers() {
    if (!team || !sync.client) return;
    const get = (cols) => sync.client.from('team_members').select(cols).eq('team_id', team.id).order('joined_at');
    let { data, error } = await get('user_id, display_name, role, joined_at, singer_id');
    if (error && /singer_id/.test(error.message)) ({ data } = await get('user_id, display_name, role, joined_at')); // database not updated yet
    if (!data || !team) return;
    const was = JSON.stringify([sync.members, team.role, team.singerId]);
    sync.members = data;
    const me = data.find((m) => m.user_id === sync.userId);
    if (me && me.role !== team.role) { team.role = me.role; writeJSON(TEAM_KEY, team); }
    if (me && (me.singer_id ?? null) !== (team.singerId ?? null)) { team.singerId = me.singer_id ?? null; writeJSON(TEAM_KEY, team); }
    if (state.route && ['singers', 'singer', 'song'].includes(state.route.name) && was !== JSON.stringify([sync.members, team.role, team.singerId])) refreshView();
    if (state.route && state.route.name === 'settings' && !main.contains(document.activeElement)) viewSettings();
  }

  /** Connect, re-join if this device lost its sign-in, then pull, push and listen for live changes. */
  async function startSync() {
    if (!team || !cloudReady()) return;
    try {
      setSync('syncing');
      const c = await cloud();
      let { data: t, error } = await c.from('teams').select('id, name, join_code, language').eq('id', team.id).maybeSingle();
      if (error && /language/.test(error.message)) {
        sync.noLangColumn = true;
        ({ data: t, error } = await c.from('teams').select('id, name, join_code').eq('id', team.id).maybeSingle());
      }
      if (error) throw error;
      if (t) Object.assign(team, { name: t.name, code: t.join_code });
      if (t && t.language) applyTeamLanguage(t.language);
      else if (t && (sync.langPending || (language.updated || 0) > 0)) pushLanguage();
      else {
        const { data: j, error: e2 } = await c.rpc('join_team', { code: team.code, my_name: team.myName });
        if (e2) throw new Error(/code/i.test(e2.message) ? 'This team’s code has changed. Ask your leader for the new one.' : e2.message);
        Object.assign(team, { name: j.name, code: j.join_code });
      }
      writeJSON(TEAM_KEY, team);
      await pullAll();
      await pullArtists();
      await pullSingers();
      await backfillPeaks();
      await backfillPlayKeys();
      subscribe();
      loadMembers();
      await pushDirty();
      setSync('synced');
      renderNav();
    } catch (err) {
      setSync(navigator.onLine ? 'error' : 'offline', err.message || String(err));
    }
  }

  /** Once per team: send "we play it in" keys that were saved before the database had room for them. */
  async function backfillPlayKeys() {
    const flag = spaceKey('playkey-backfill');
    if (readJSON(flag, false)) return;
    const withKey = songs.filter((x) => x.playKey);
    if (withKey.length) {
      const { error } = await sync.client.from('songs').upsert(withKey.map(songToRow), { onConflict: 'team_id,id' });
      if (error) { if (/play_key/.test(error.message)) sync.noPlayKey = true; else if (/video/.test(error.message)) sync.noVideo = true; else if (/featuring/.test(error.message)) sync.noFeaturing = true; else if (/peaks/.test(error.message)) sync.noPeaks = true; return; }
    }
    writeJSON(flag, true);
  }

  /** Re-draw whatever is on screen after a teammate's change (never mid-typing). */
  function refreshView() {
    renderNav();
    const r = state.route;
    if (!r || r.name === 'edit') return;
    const a = document.activeElement;
    if (a && main.contains(a) && /INPUT|TEXTAREA|SELECT/.test(a.tagName)) { sync.pendingRefresh = true; return; }
    const y = window.scrollY;
    if (r.name === 'songs') viewSongs();
    else if (r.name === 'sets') viewSets();
    else if (r.name === 'artists') viewArtists();
    else if (r.name === 'artist') viewArtist(r.id);
    else if (r.name === 'singers') viewSingers();
    else if (r.name === 'singer') viewSinger(r.id);
    else if (r.name === 'set') viewSet(r.id);
    else if (r.name === 'song') viewSong(r);
    else if (r.name === 'settings') viewSettings();
    window.scrollTo(0, y);
  }
  document.addEventListener('focusout', () => { if (sync.pendingRefresh) { sync.pendingRefresh = false; setTimeout(refreshView, 50); } });

  /** Switch this device into a team's library (or back to personal when t is null). */
  function enterTeam(t, startingSongs, startingSets, startingArtists, startingSingers) {
    if (sync.channel && sync.client) { sync.client.removeChannel(sync.channel); sync.channel = null; }
    if (sync.artChannel && sync.client) { sync.client.removeChannel(sync.artChannel); sync.artChannel = null; }
    if (sync.singChannel && sync.client) { sync.client.removeChannel(sync.singChannel); sync.singChannel = null; }
    sync.noArtists = sync.noSingers = sync.noPeaks = false;
    sync.pulled = false;
    team = t;
    if (team) {
      writeJSON(TEAM_KEY, team);
      if (startingSongs) writeJSON(libKey(), startingSongs);
      if (startingSets) writeJSON(setKey(), startingSets);
      if (startingArtists) writeJSON(artistsKey(), startingArtists);
      if (startingSingers) writeJSON(singersKey(), startingSingers);
    } else {
      try { localStorage.removeItem(TEAM_KEY); } catch { /* ignore */ }
    }
    loadSpace();
    ensureArtists();
    sync.members = [];
    setSync(team ? 'syncing' : 'off');
    renderNav();
    if (team) startSync();
  }

  const copyOf = (x) => JSON.parse(JSON.stringify(x));
  const inviteLink = () => location.origin + location.pathname + '#join=' + team.code;
  const prettyCode = (c) => String(c || '').replace(/(.{4})(?=.)/g, '$1-');

  function openCreateTeam() {
    const d = modal(`
      <h2>Create a team</h2>
      <p>Everyone who joins sees the same songs and setlists, and changes show up on every phone straight away.</p>
      <div class="fields one">
        <label class="field">Team name<input id="tName" placeholder="e.g. Grace Chapel Band" maxlength="80"></label>
        <label class="field">Your name<input id="tMe" placeholder="How the team sees you" maxlength="60" value="${esc(prefs.myName || '')}"></label>
        <label class="check"><input type="checkbox" id="tCopy" checked> Put my ${songs.length} songs${setlists.length ? ` and ${setlists.length} setlists` : ''} in the team library</label>
      </div>
      <div class="row"><form method="dialog"><button class="btn ghost">Cancel</button></form><button class="btn primary" id="tGo">Create team</button></div>`);
    $('#tGo', d).addEventListener('click', async (e) => {
      const name = $('#tName', d).value.trim(), me = $('#tMe', d).value.trim();
      if (!name || !me) { toast('Add a team name and your name'); return; }
      e.currentTarget.disabled = true;
      try {
        const c = await cloud();
        const { data, error } = await c.rpc('create_team', { team_name: name, my_name: me });
        if (error) throw error;
        prefs.myName = me; savePrefs();
        const copy = $('#tCopy', d).checked;
        enterTeam({ id: data.id, name: data.name, code: data.join_code, role: 'leader', myName: me }, copy ? copyOf(songs) : [], copy ? copyOf(setlists) : [], copy ? copyOf(artists) : [], copy ? copyOf(singers) : []);
        d.close();
        toast(`Team “${data.name}” created`);
        go('#/settings');
        viewSettings();
      } catch (err) {
        e.currentTarget.disabled = false;
        toast('Could not create the team: ' + (err.message || err));
      }
    });
  }

  function openJoinTeam(code = '') {
    const d = modal(`
      <h2>Join a team</h2>
      <p>Enter the code your team leader shared. You'll see the team's songs and setlists, and your changes are shared with them.</p>
      <div class="fields one">
        <label class="field">Team code<input id="jCode" placeholder="ABCD-2345" value="${esc(prettyCode(code))}" autocapitalize="characters" autocomplete="off"></label>
        <label class="field">Your name<input id="jMe" placeholder="How the team sees you" maxlength="60" value="${esc(prefs.myName || '')}"></label>
        ${songs.length ? `<label class="check"><input type="checkbox" id="jCopy"> Also add my ${songs.length} songs to the team</label>` : ''}
        ${team ? `<p class="warn">You'll leave “${esc(team.name)}” on this device.</p>` : ''}
      </div>
      <div class="row"><form method="dialog"><button class="btn ghost">Cancel</button></form><button class="btn primary" id="jGo">Join team</button></div>`);
    $('#jGo', d).addEventListener('click', async (e) => {
      const c0 = $('#jCode', d).value.trim(), me = $('#jMe', d).value.trim();
      if (!c0 || !me) { toast('Add the team code and your name'); return; }
      e.currentTarget.disabled = true;
      try {
        const c = await cloud();
        const { data, error } = await c.rpc('join_team', { code: c0, my_name: me });
        if (error) throw new Error(/no team/i.test(error.message) ? 'No team has that code. Check it with your leader.' : error.message);
        prefs.myName = me; savePrefs();
        const copy = $('#jCopy', d)?.checked;
        const personalSongs = team ? readJSON(LIB_KEY, []) : songs;
        enterTeam({ id: data.id, name: data.name, code: data.join_code, role: 'member', myName: me }, copy ? copyOf(personalSongs) : readJSON(`stobite-chords:team:${data.id}:songs`, []), undefined);
        d.close();
        toast(`Welcome to ${data.name}`);
        go('#/');
      } catch (err) {
        e.currentTarget.disabled = false;
        toast(err.message || String(err));
      }
    });
  }

  function openLeaveTeam() {
    const d = modal(`
      <h2>Leave “${esc(team.name)}”?</h2>
      <p>The team keeps its songs. You can rejoin later with the code. Do you want a copy of the team's ${songs.length} songs on this phone?</p>
      <div class="stack">
        <button class="btn primary" data-x="keep">Leave and keep a copy</button>
        <button class="btn danger" data-x="drop">Leave without a copy</button>
      </div>
      <div class="row"><form method="dialog"><button class="btn ghost">Cancel</button></form></div>`);
    d.addEventListener('click', async (e) => {
      const x = e.target.closest('[data-x]')?.dataset.x;
      if (!x) return;
      const teamSongs = copyOf(songs), teamSets = copyOf(setlists), teamSingers = copyOf(singers), old = team;
      try {
        if (sync.client && sync.userId) await sync.client.from('team_members').delete().eq('team_id', old.id).eq('user_id', sync.userId);
      } catch { /* offline: leaving locally is still fine */ }
      for (const k of ['songs', 'setlists', 'artists', 'singers', 'peaks-backfill', 'trash', 'synced', 'drafts']) { try { localStorage.removeItem(`stobite-chords:team:${old.id}:${k}`); } catch { /* ignore */ } }
      enterTeam(null);
      if (x === 'keep') {
        for (const g of teamSingers) if (!singerById(g.id)) singers.push(g);
        saveSingers();
        mergeAll({ songs: teamSongs, setlists: teamSets });
      }
      d.close();
      toast(`You left ${old.name}`);
      viewSettings();
    });
  }

  function teamCardHTML() {
    if (!cloudReady()) {
      return `<div class="team-card"><div class="srow"><div><b>Team sync isn't switched on yet</b><small>Songs stay on this device. Use Share to send them to people.</small></div></div></div>`;
    }
    if (!team) {
      return `<div class="team-card">
        <div class="team-empty">
          <div class="bubble">${icon('users')}</div>
          <div><b>Share one library with your band</b><small>Everyone sees the same songs and setlists, and edits show up on every phone straight away.</small></div>
        </div>
        <div class="team-actions"><button class="btn primary" id="tCreate">${icon('plus')}Create a team</button><button class="btn" id="tJoin">${icon('users')}Join a team</button></div>
        <p class="team-note">Lost the code? <button class="link" id="tFind">Find our team</button> (needs the admin password).</p>
      </div>`;
    }
    const leader = team.role === 'leader';
    return `<div class="team-card">
      <div class="team-head">
        <div class="logo sm">${esc((team.name || '?')[0].toUpperCase())}</div>
        <div><b>${esc(team.name)}</b><small>You're ${esc(team.myName)} · ${leader ? 'Leader' : 'Member'}</small></div>
        <span class="sync-pill" data-sync>${syncPill()}</span>
      </div>
      ${sync.status === 'error' && sync.detail ? `<p class="warn">${esc(sync.detail)}</p>` : ''}
      <div class="code-box">
        <div><small>Team code</small><b>${esc(prettyCode(team.code))}</b></div>
        <div class="code-btns">
          <button class="btn soft" id="tInvite">${icon('share')}Invite</button>
          ${leader ? `<button class="btn ghost" id="tNewCode" title="Make a new code (the old one stops working)">New code</button>` : ''}
        </div>
      </div>
      <div class="members">${sync.members.length ? sync.members.map((m) => `
        <div class="member"><span class="av" style="--h:${hueOf(m.user_id)}">${esc((m.display_name || '?')[0].toUpperCase())}</span>
          <span><b>${esc(m.display_name)}${m.user_id === sync.userId ? ' (you)' : ''}</b><small>${m.role === 'leader' ? 'Leader' : 'Member'}${memberSinger(m) ? ` · sings as ${esc(memberSinger(m).name)}` : ''}</small></span>
          ${leader && m.user_id !== sync.userId ? `<button class="btn ghost icon-only danger" data-rm-member="${esc(m.user_id)}" title="Remove from team">${icon('x')}</button>` : ''}
        </div>`).join('') : '<p class="sub">Loading members…</p>'}</div>
      <div class="team-actions">
        ${leader ? '' : `<button class="btn soft" id="tClaim">${icon('lock')}Make me leader</button>`}
        <button class="btn" id="tSync">${icon('scroll')}Sync now</button><button class="btn danger" id="tLeave">Leave team</button>
      </div>
      <p class="team-note">Removing the app from your home screen signs this phone out. The team's songs stay safe: rejoin with the code${leader ? ', then use Make me leader with the admin password' : ''}.</p>
    </div>`;
  }

  function bindTeamCard() {
    $('#tCreate')?.addEventListener('click', openCreateTeam);
    $('#tJoin')?.addEventListener('click', () => openJoinTeam());
    $('#tFind')?.addEventListener('click', recoverTeam);
    $('#tLeave')?.addEventListener('click', openLeaveTeam);
    $('#tSync')?.addEventListener('click', () => startSync());
    $('#tClaim')?.addEventListener('click', claimLeader);
    $('#tInvite')?.addEventListener('click', async () => {
      const text = `Join ${team.name} on Stobite Chords: ${inviteLink()}  (team code ${prettyCode(team.code)})`;
      try {
        if (navigator.share) { await navigator.share({ title: `Join ${team.name}`, text, url: inviteLink() }); return; }
      } catch (err) { if (err.name === 'AbortError') return; }
      toast((await copyText(text)) ? 'Invite copied. Paste it in your team chat' : 'Code: ' + prettyCode(team.code));
    });
    $('#tNewCode')?.addEventListener('click', async () => {
      if (!confirm('Make a new team code? The old code and invite links stop working. People already in the team stay in.')) return;
      try {
        const { data, error } = await sync.client.rpc('new_team_code', { t: team.id });
        if (error) throw error;
        team.code = data; writeJSON(TEAM_KEY, team); viewSettings(); toast('New code made');
      } catch (err) { toast('Could not change the code: ' + (err.message || err)); }
    });
    for (const b of $$('[data-rm-member]')) {
      b.addEventListener('click', async () => {
        const m = sync.members.find((x) => x.user_id === b.dataset.rmMember);
        if (!m || !confirm(`Remove ${m.display_name} from the team? Also make a new code if they shouldn't rejoin.`)) return;
        const { error } = await sync.client.from('team_members').delete().eq('team_id', team.id).eq('user_id', m.user_id);
        if (error) toast('Could not remove: ' + error.message); else loadMembers();
      });
    }
  }

  /* ---------- chord language: shared with the team, editable behind a password ---------- */
  const ROOTS = ['1', 'b2', '2', 'b3', '3', '4', '#4', '5', 'b6', '6', 'b7', '7'];
  /** What a special name sounds like in sol-fa if nobody has named it: 1# -> do♯. */
  function solfaGuess(name) {
    const m = /^([b#]?)([1-7])(.*)$/.exec(normTok(name || ''));
    return m ? solfaOf(numSemi(m[1], +m[2])) + m[3].replace(/#/g, '♯').replace(/^b$/, '♭') : '';
  }
  const qualLabel = (id) => (QUALITIES.find((q) => q[0] === id) || [, id])[1];

  function languageSummary() {
    const minors = Object.entries(language.plain).filter(([, q]) => q === 'min').map(([d]) => d);
    const parts = [];
    if (minors.length) parts.push(`${minors.join(', ')} are minor`);
    for (const [d, q] of Object.entries(language.plain)) if (q !== 'min' && q !== 'maj') parts.push(`${d} is ${qualLabel(q).toLowerCase()}`);
    if (language.custom.length) parts.push('special: ' + language.custom.map((c) => prettyName(c.name)).join(', '));
    return parts.join(' · ');
  }

  function applyTeamLanguage(l) {
    if (!l || !l.plain || !Array.isArray(l.custom)) return;
    if ((l.updated || 0) <= (language.updated || 0)) { if ((language.updated || 0) > (l.updated || 0)) pushLanguage(); return; }
    language = l;
    writeJSON(LANG_KEY, language);
    refreshView();
  }

  async function pushLanguage() {
    if (!team) return;
    sync.langPending = true;
    if (!sync.client || sync.noLangColumn) {
      if (sync.noLangColumn) toast('Saved on this phone. Run the small database update to share it with the team.');
      return;
    }
    const { data, error } = await sync.client.from('teams').update({ language }).eq('id', team.id).select('id');
    if (error) {
      if (/language/.test(error.message)) { sync.noLangColumn = true; toast('Saved on this phone. Run the small database update to share it with the team.'); }
      else toast('Saved on this phone. Could not share it yet: ' + error.message);
      return;
    }
    sync.langPending = false;
    if (!data || !data.length) toast('Saved on this phone. Only the team leader can change the team’s language.');
  }

  const isUnlocked = () => { try { return sessionStorage.getItem('stobite-chords:lang-unlocked') === '1'; } catch { return false; } };

  /** Ask the database whether this is the admin password (it's never stored in the app). */
  async function checkAdmin(pw) {
    const c = await cloud();
    const { data, error } = await c.rpc('check_admin', { pw });
    if (error) throw new Error(/check_admin|function/i.test(error.message) ? 'The database needs its latest update first' : error.message);
    return data === true;
  }

  /** Password prompt for admin-only actions. onOk(password) runs after the database accepts it. */
  function askAdminPassword(title, text, onOk) {
    const d = modal(`
      <div class="chord-head"><div class="chord-big lockbig">${icon('lock')}</div>
        <div><h2>${esc(title)}</h2><p>${esc(text)}</p></div></div>
      <div class="fields one"><label class="field">Admin password<input type="password" id="pw" autocomplete="current-password"></label></div>
      <div class="row"><form method="dialog"><button class="btn ghost">Cancel</button></form><button class="btn primary" id="pwGo">Unlock</button></div>`);
    const input = $('#pw', d), go1 = $('#pwGo', d);
    setTimeout(() => input.focus(), 50);
    const tryIt = async () => {
      if (!cloudReady()) { toast('Needs the online version of the app'); return; }
      go1.disabled = true; go1.textContent = 'Checking…';
      try {
        if (await checkAdmin(input.value)) { d.close(); await onOk(input.value); }
        else { toast('That password isn’t right'); input.select(); }
      } catch (err) {
        toast(navigator.onLine ? (err.message || String(err)) : 'Connect to the internet to check the password');
      } finally {
        go1.disabled = false; go1.textContent = 'Unlock';
      }
    };
    go1.addEventListener('click', tryIt);
    input.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); tryIt(); } });
  }

  function unlockLanguage() {
    if (isUnlocked()) { go('#/language'); return; }
    askAdminPassword('Chord language', 'Only the music director can change how chords are named.', () => {
      try { sessionStorage.setItem('stobite-chords:lang-unlocked', '1'); } catch { /* ignore */ }
      go('#/language');
    });
  }

  /** If nobody has the team code any more: the music director can list every team (name + code) and jump back in. */
  function recoverTeam() {
    askAdminPassword('Find our team', 'For the music director. Lists every team in the database, with its code, so you can jump back in.', async (pw) => {
      const { data, error } = await sync.client.rpc('admin_list_teams', { pw });
      if (error) { toast(/admin_list_teams|function/i.test(error.message) ? 'The database needs its latest update first' : error.message); return; }
      if (!data || !data.length) { toast('No teams found in the database'); return; }
      const d = modal(`
        <h2>Your teams</h2>
        <p>Tap the one to rejoin. You'll be the leader.</p>
        <div class="fields one"><label class="field">Your name<input id="rtMe" maxlength="60" value="${esc(prefs.myName || '')}" placeholder="How the team sees you"></label></div>
        <div class="pick-list">${data.map((t, i) => `
          <button class="result" data-i="${i}"><b>${esc(t.team_name)}</b><span>Code ${esc(prettyCode(t.code))} · ${t.songs} song${t.songs == 1 ? '' : 's'} · ${t.members} member${t.members == 1 ? '' : 's'}</span></button>`).join('')}</div>
        <div class="row"><form method="dialog"><button class="btn ghost">Close</button></form></div>`);
      d.addEventListener('click', async (e) => {
        const b = e.target.closest('[data-i]');
        if (!b) return;
        const me = $('#rtMe', d).value.trim();
        if (!me) { toast('Add your name first'); $('#rtMe', d).focus(); return; }
        const t = data[+b.dataset.i];
        const { data: r, error: err } = await sync.client.rpc('admin_join_team', { t: t.team_id, pw, my_name: me });
        if (err) { toast(err.message); return; }
        prefs.myName = me; savePrefs();
        d.close();
        enterTeam({ id: r.id, name: r.name, code: r.join_code, role: 'leader', myName: me }, undefined, undefined, undefined);
        toast(`Back in ${r.name}`);
        go('#/');
      });
    });
  }

  /* ---------- audit: who last edited what (admin only) ---------- */
  const ago = (ms) => {
    const d = Date.now() - ms, m = Math.round(d / 60000);
    if (m < 1) return 'just now';
    if (m < 60) return `${m} min ago`;
    if (m < 1440) return `${Math.round(m / 60)} h ago`;
    if (m < 43200) return `${Math.round(m / 1440)} day${Math.round(m / 1440) === 1 ? '' : 's'} ago`;
    return new Date(ms).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });
  };
  const whenFull = (ms) => new Date(Number(ms)).toLocaleString(undefined, { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  const editorName = (name, id) => name || (id ? 'A former member' : 'Unknown');
  const auditError = (err) => /admin_audit|admin_song_history|function/i.test(err.message) ? 'The database needs its latest update first (supabase/run-this-now.sql).' : err.message;

  async function viewAudit() {
    if (!team || !state.adminPw) { go('#/settings'); return; }
    document.title = 'Audit · Stobite Chords';
    main.innerHTML = `
      <header class="topbar lined"><a class="btn ghost" href="#/settings">${icon('chevL')}<span>Settings</span></a>
        <div class="tb-title" style="text-align:center"><b>Audit</b></div><div class="tb-actions"><span style="width:40px"></span></div></header>
      <div class="content narrow" style="padding-top:16px"><p class="sub" id="auditLoad">Loading…</p></div>`;
    try {
      const c = await cloud();
      const { data, error } = await c.rpc('admin_audit', { pw: state.adminPw, t: team.id });
      if (error) throw error;
      renderAudit(data || []);
    } catch (err) {
      if (/wrong password/i.test(err.message)) state.adminPw = '';
      toast(auditError(err));
      go('#/settings');
    }
  }

  function renderAudit(rows) {
    const wrap = $('.content');
    wrap.innerHTML = `
      <p class="sub" style="margin-bottom:12px">${rows.length} song${rows.length === 1 ? '' : 's'} in ${esc(team.name)}. Tap one to see every version and who made it.</p>
      <div class="searchbar sm" style="margin-bottom:12px">${icon('search')}<input type="search" id="auditQ" placeholder="Search songs…" autocomplete="off"></div>
      <div class="audit-list" id="auditList"></div>`;
    const draw = () => {
      const q = normName($('#auditQ').value);
      $('#auditList').innerHTML = rows.filter((r) => !q || normName(`${r.song_title} ${r.song_artist} ${r.last_name || ''}`).includes(q)).map((r, i) => `
        <button class="audit-row" data-i="${rows.indexOf(r)}">
          <span class="art-name"><b>${esc(r.song_title || '(blank)')}${r.is_deleted ? ' <em class="tagdel">deleted</em>' : ''}</b>
            <small>${esc(r.song_artist || '')}</small>
            <small class="who">Last edited by <b>${esc(editorName(r.last_name, r.last_by))}</b> · ${esc(ago(Number(r.last_at)))}${Number(r.versions) ? ` · ${r.versions} earlier version${Number(r.versions) === 1 ? '' : 's'}` : ''}</small></span>
          ${icon('chevR')}</button>`).join('') || '<p class="sub">No songs match.</p>';
    };
    $('#auditQ').addEventListener('input', draw);
    $('#auditList').addEventListener('click', (e) => { const b = e.target.closest('[data-i]'); if (b) openSongHistory(rows[+b.dataset.i]); });
    draw();
  }

  const CHANGE_FIELDS = [['title', 'title'], ['artist', 'artist'], ['key', 'key'], ['tempo', 'tempo'], ['time', 'time signature'], ['info', 'notes'], ['play_key', 'band key'], ['video', 'YouTube link'], ['featuring', 'featured artist']];
  /** What differs between a version and the one before it. */
  function describeChange(cur, older) {
    if (!older) return 'First version';
    if (cur.deleted && !older.deleted) return 'Deleted';
    if (!cur.deleted && older.deleted) return 'Restored';
    const out = CHANGE_FIELDS.filter(([k]) => String(cur[k] ?? '') !== String(older[k] ?? '')).map(([, label]) => label);
    if (JSON.stringify(cur.peaks || null) !== JSON.stringify(older.peaks || null)) {
      const a = cleanPeaks(cur.peaks) || {}, b = cleanPeaks(older.peaks) || {}, same = (x, y) => JSON.stringify(x || null) === JSON.stringify(y || null);
      if (!same([a.at, a.n, a.low], [b.at, b.n, b.low])) out.push('highest notes');
      if (!same(a.keys, b.keys)) out.push('singers’ keys');
      if (!same(a.beats, b.beats)) out.push('chord timing');
    }
    if (JSON.stringify(cur.tags || []) !== JSON.stringify(older.tags || [])) out.push('tags');
    if ((cur.chart || '') !== (older.chart || '')) {
      const a = new Set((older.chart || '').split('\n')), b = new Set((cur.chart || '').split('\n'));
      const plus = [...b].filter((l) => !a.has(l)).length, minus = [...a].filter((l) => !b.has(l)).length;
      out.push(`words/chords (+${plus} −${minus} lines)`);
    }
    return out.length ? 'Changed ' + out.join(', ') : 'Saved without changes';
  }

  async function openSongHistory(row) {
    const busy = busyModal('Loading the history…', row.song_title || '');
    let list = [];
    try {
      const c = await cloud();
      const { data, error } = await c.rpc('admin_song_history', { pw: state.adminPw, t: team.id, sid: row.song_id });
      if (error) throw error;
      list = data || [];
    } catch (err) { busy.close(); toast(auditError(err)); return; }
    busy.close();
    const d = modal(`
      <h2>${esc(row.song_title || 'Song')}</h2>
      <p>Newest first. “Restore” puts that version back for the whole team.</p>
      <div class="pick-list">${list.map((v, i) => `
        <div class="ver-row">
          <span class="art-name"><b>${esc(whenFull(v.at))}</b>
            <small>by <b>${esc(editorName(v.name, v.by))}</b> · ${esc(describeChange(v.data, list[i + 1] && list[i + 1].data))}${i === 0 ? ' · current' : ''}</small></span>
          ${i === 0 && !v.data.deleted ? '' : `<button class="btn soft" data-v="${i}">Restore</button>`}
        </div>`).join('') || '<p class="sub">No history yet.</p>'}</div>
      <div class="row"><form method="dialog"><button class="btn ghost">Close</button></form></div>`);
    d.addEventListener('click', (e) => {
      const b = e.target.closest('[data-v]');
      if (!b) return;
      const picked = list[+b.dataset.v], v = picked.data, mine = byId(row.song_id);
      const prior = Math.max(Number(list[0].at) || 0, mine ? mine.updated || 0 : 0, ((synced.songs[row.song_id] || {}).u) || 0);
      const song = { id: row.song_id, title: v.title, artist: v.artist || '', key: v.key || '', tempo: v.tempo ?? '', time: v.time || '', info: v.info || '', tags: v.tags || [], chart: v.chart || '', playKey: v.play_key || '', video: v.video || '', featuring: v.featuring || '', peaks: cleanPeaks(v.peaks), updated: Math.max(Date.now(), prior + 1) };
      if (mine) Object.assign(mine, song);
      else { trashTake('songs', row.song_id); songs.push(song); }
      saveLibrary(); ensureArtists(); renderNav();
      d.close();
      toast(`Restored the version from ${whenFull(picked.at)}`);
    });
  }

  function claimLeader() {
    askAdminPassword('Make me leader', 'For the music director: take the leader role for this team, so you can manage members and the code.', async (pw) => {
      const { error } = await sync.client.rpc('claim_leader', { t: team.id, pw });
      if (error) { toast('Could not make you leader: ' + error.message); return; }
      team.role = 'leader';
      writeJSON(TEAM_KEY, team);
      await loadMembers();
      viewSettings();
      toast('You’re the leader now. Remove anyone who shouldn’t be in the team.');
    });
  }

  function viewLanguage() {
    if (!isUnlocked()) { go('#/settings'); return; }
    document.title = 'Chord language · Stobite Chords';
    const draft = JSON.parse(JSON.stringify(language));
    if (!Array.isArray(draft.solfa) || draft.solfa.length !== 12) draft.solfa = DEFAULT_SOLFA.slice();
    state.langKey = state.langKey || 'F';
    const qualOpts = (cur) => QUALITIES.map(([id, label]) => `<option value="${id}"${id === cur ? ' selected' : ''}>${label}</option>`).join('');
    const rootOpts = (cur) => ROOTS.map((r) => `<option value="${r}"${normTok(cur) === r ? ' selected' : ''}>${prettyName(r)}</option>`).join('');
    const example = (root, q) => {
      const r = /^([b#]?)([1-7])$/.exec(normTok(root || ''));
      const k = keyInfo(state.langKey);
      if (!r || !k) return '';
      const name = spellRoot(r[1], +r[2], k).name + prettyQual(QCODE[q] ?? '');
      return `<b>${esc(name)}</b> ${esc(chordNotes(r[1], +r[2], QCODE[q] ?? '', k).map((n) => n.name).join(' '))}`;
    };
    main.innerHTML = `
      <header class="topbar lined">
        <a class="btn ghost" href="#/settings">${icon('chevL')}<span>Settings</span></a>
        <div class="tb-title" style="text-align:center"><b>Chord language</b></div>
        <div class="tb-actions"><button class="btn primary" id="langSave">Save</button></div>
      </header>
      <div class="content narrow" id="langWrap" style="padding-top:16px">
        <div class="card lang-intro">
          <p>${team ? `Saved changes apply to everyone in <b>${esc(team.name)}</b>.` : 'Saved changes apply on this device.'} Examples are shown in the key of
            <select class="pill-select" id="langKey">${KEYS.map((k) => `<option value="${k}"${k === state.langKey ? ' selected' : ''}>${esc(prettyKey(k))}</option>`).join('')}</select></p>
        </div>
        <section class="card"><h2>A number on its own</h2>
          <div class="lang-list" id="plainRows">${[1, 2, 3, 4, 5, 6, 7].map((d) => `
            <div class="lang-row"><span class="num-badge">${d}</span>
              <select data-plain="${d}">${qualOpts(draft.plain[d])}</select>
              <span class="lang-ex" data-ex-plain="${d}">${example(String(d), draft.plain[d])}</span></div>`).join('')}
          </div>
        </section>
        <section class="card"><h2>Sol-fa names</h2>
          <p class="sub" style="margin-bottom:12px">What each note is called when you choose do re mi.</p>
          <div class="solfa-grid">${draft.solfa.map((n, i) => `
            <label class="solfa-cell"><small>${SOLFA_LABELS[i]}</small><input data-solfa="${i}" value="${esc(n)}" maxlength="6" aria-label="Sol-fa for ${SOLFA_LABELS[i]}"></label>`).join('')}
          </div>
        </section>
        <section class="card"><h2>Special names</h2>
          <p class="sub" style="margin-bottom:12px">A name the band says, and the chord it means. For example 1♯ = the 6 chord made major.</p>
          <div class="lang-list" id="customRows"></div>
          <button class="btn add-songs" id="addName">${icon('plus')}Add a name</button>
        </section>
        <div class="row" style="justify-content:space-between">
          <button class="btn ghost" id="langReset">Reset to the band's defaults</button>
          <button class="btn ghost" id="langLock">${icon('lock')}Lock</button>
        </div>
      </div>`;
    const drawCustom = () => {
      $('#customRows').innerHTML = draft.custom.map((c, i) => `
        <div class="lang-row custom">
          <input class="lang-name" data-cname="${i}" value="${esc(c.name)}" maxlength="8" placeholder="e.g. 2#" aria-label="Name">
          <span class="eq">=</span>
          <select data-croot="${i}" aria-label="Built on">${rootOpts(c.root)}</select>
          <select data-cq="${i}" aria-label="Chord type">${qualOpts(c.quality)}</select>
          <label class="lang-solfa"><span>Sol-fa</span><input data-csolfa="${i}" value="${esc(c.solfa || '')}" maxlength="10" placeholder="${esc(solfaGuess(c.name))}" aria-label="Sol-fa name"></label>
          <span class="lang-ex" data-ex-custom="${i}">${example(c.root, c.quality)}</span>
          <button class="btn ghost icon-only danger" data-cdel="${i}" title="Remove">${icon('x')}</button>
        </div>`).join('') || '<p class="sub">No special names yet.</p>';
    };
    const drawExamples = () => {
      for (const d of [1, 2, 3, 4, 5, 6, 7]) $(`[data-ex-plain="${d}"]`).innerHTML = example(String(d), draft.plain[d]);
      draft.custom.forEach((c, i) => { const el = $(`[data-ex-custom="${i}"]`); if (el) el.innerHTML = example(c.root, c.quality); });
    };
    drawCustom();
    $('#langKey').addEventListener('change', (e) => { state.langKey = e.target.value; drawExamples(); });
    $('#langWrap').addEventListener('change', (e) => {
      const t = e.target;
      if (t.dataset.plain) { draft.plain[t.dataset.plain] = t.value; drawExamples(); }
      else if (t.dataset.croot) { draft.custom[+t.dataset.croot].root = t.value; drawExamples(); }
      else if (t.dataset.cq) { draft.custom[+t.dataset.cq].quality = t.value; drawExamples(); }
    });
    $('#langWrap').addEventListener('input', (e) => {
      const t = e.target;
      if (t.dataset.cname) {
        draft.custom[+t.dataset.cname].name = t.value.trim();
        const so = $(`[data-csolfa="${t.dataset.cname}"]`);
        if (so) so.placeholder = solfaGuess(t.value.trim());
      } else if (t.dataset.csolfa) draft.custom[+t.dataset.csolfa].solfa = t.value.trim();
      else if (t.dataset.solfa) draft.solfa[+t.dataset.solfa] = t.value.trim();
    });
    $('#customRows').addEventListener('click', (e) => {
      const b = e.target.closest('[data-cdel]');
      if (b) { draft.custom.splice(+b.dataset.cdel, 1); drawCustom(); }
    });
    $('#addName').addEventListener('click', () => { draft.custom.push({ name: '', root: '1', quality: 'maj' }); drawCustom(); $$('.lang-name').pop()?.focus(); });
    $('#langReset').addEventListener('click', () => {
      if (!confirm('Put the chord language back to the defaults?')) return;
      Object.assign(draft, JSON.parse(JSON.stringify(DEFAULT_LANGUAGE)));
      $$('[data-plain]').forEach((el) => { el.value = draft.plain[el.dataset.plain]; });
      $$('[data-solfa]').forEach((el) => { el.value = draft.solfa[+el.dataset.solfa]; });
      drawCustom(); drawExamples();
    });
    $('#langLock').addEventListener('click', () => { try { sessionStorage.removeItem('stobite-chords:lang-unlocked'); } catch { /* ignore */ } go('#/settings'); });
    $('#langSave').addEventListener('click', () => {
      draft.custom = draft.custom.filter((c) => c.name);
      const names = draft.custom.map((c) => normTok(c.name));
      const bad = draft.custom.find((c) => !/^[b#]?[1-7]/.test(normTok(c.name)) || /^[1-7]$/.test(normTok(c.name)) || c.name.includes('/'));
      if (bad) { toast(`“${bad.name}” needs to start with a number and add something, like 2# or 5m`); return; }
      if (new Set(names).size !== names.length) { toast('Two special names are the same'); return; }
      draft.solfa = draft.solfa.map((n, i) => n || DEFAULT_SOLFA[i]);
      language = { ...draft, updated: Date.now() };
      writeJSON(LANG_KEY, language);
      pushLanguage();
      toast('Chord language saved');
      go('#/settings');
    });
  }

  window.addEventListener('online', () => startSync());
  window.addEventListener('offline', () => { if (team) setSync('offline'); });
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && team && sync.client) startSync(); });

  /* ================= YouTube, artist portraits, scanning paper, finding lyrics ================= */
  function loadScript(src) {
    return new Promise((resolve, reject) => {
      if (document.querySelector(`script[src="${src}"]`)) { resolve(); return; }
      const el = document.createElement('script');
      el.src = src; el.onload = resolve;
      el.onerror = () => { el.remove(); reject(new Error('No internet connection')); };
      document.head.append(el);
    });
  }

  /** Small "please wait" box we can update while something runs. */
  function busyModal(text, sub = '') {
    const d = modal(`<div class="busy"><div class="spin"></div><h2 id="busyT">${esc(text)}</h2><p id="busyS">${esc(sub)}</p></div>`, 'busy-modal');
    d.addEventListener('cancel', (e) => e.preventDefault());
    return { set: (t, sub2) => { const a = $('#busyT', d), b = $('#busyS', d); if (a) a.textContent = t; if (b && sub2 != null) b.textContent = sub2; }, close: () => { if (d.open) d.close(); d.remove(); } };
  }

  // ---------- YouTube ----------
  /** Understands youtu.be, youtube.com/watch, shorts, embed and music.youtube.com links. */
  function ytParse(input) {
    const raw = String(input || '').trim();
    if (!raw) return null;
    let u;
    try { u = new URL(/^https?:\/\//i.test(raw) ? raw : 'https://' + raw); } catch { return null; }
    const host = u.hostname.replace(/^(www|m|music)\./, '');
    let id = '';
    if (host === 'youtu.be') id = u.pathname.slice(1).split('/')[0];
    else if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
      if (u.pathname === '/watch') id = u.searchParams.get('v') || '';
      else { const m = /^\/(?:embed|shorts|live|v)\/([\w-]{11})/.exec(u.pathname); if (m) id = m[1]; }
    }
    if (!/^[\w-]{11}$/.test(id)) return null;
    const t = u.searchParams.get('t') || u.searchParams.get('start') || '';
    const hms = /^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?$/.exec(t);
    const start = /^\d+$/.test(t) ? +t : (hms && t ? (+hms[1] || 0) * 3600 + (+hms[2] || 0) * 60 + (+hms[3] || 0) : 0);
    return { id, start };
  }
  const ytSearchURL = (title, artist) => 'https://www.youtube.com/results?search_query=' + enc(`${title || ''} ${artist || ''}`.trim());

  function openListen(s) {
    const v = ytParse(s.video);
    if (!v) { window.open(ytSearchURL(s.title, s.artist), '_blank', 'noopener'); return; }
    const src = `https://www.youtube-nocookie.com/embed/${v.id}?rel=0&playsinline=1${v.start ? '&start=' + v.start : ''}`;
    modal(`
      <h2>${esc(s.title)}</h2>
      <div class="yt"><iframe src="${src}" title="YouTube video player" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>
      <div class="row" style="margin-top:14px;justify-content:space-between">
        <a class="btn ghost" href="https://www.youtube.com/watch?v=${v.id}${v.start ? '&t=' + v.start : ''}" target="_blank" rel="noopener">Open in YouTube</a>
        <form method="dialog"><button class="btn primary">Close</button></form>
      </div>`, 'video-modal');
  }

  // ---------- artists: shared items with a name and a portrait ----------
  const OLD_PORT_KEY = 'stobite-chords:portraits'; // before artists were shared
  const normName = (n) => String(n || '').toLowerCase().replace(/\s+/g, ' ').trim();
  const artistById = (id) => artists.find((x) => x.id === id);
  const artistByName = (n) => { const k = normName(n); return k ? artists.find((x) => normName(x.name) === k) || null : null; };
  const artistOf = (song) => artistByName(song.artist);
  const sortedArtists = () => [...artists].sort((x, y) => x.name.localeCompare(y.name));
  const featOf = (s) => String(s.featuring || '').split('|').map((x) => x.trim()).filter(Boolean); // featured artists are kept in one text field, split by |
  const songsBy = (a) => songs.filter((x) => normName(x.artist) === normName(a.name) || featOf(x).some((n) => normName(n) === normName(a.name))); // the main artist and every featured one get the song
  const byline = (s) => [s.artist, featOf(s).length ? 'ft. ' + featOf(s).join(', ') : ''].filter(Boolean).join(' ');
  const nameHash = (str) => { let h = 5381; for (const ch of str) h = ((h * 33) ^ ch.charCodeAt(0)) >>> 0; return h.toString(36); };
  const saveArtists = () => { writeJSON(artistsKey(), artists); scheduleSync(); };

  /** "John Newton (1779)" / "Chris Tomlin & Matt Redman" -> the first name we should look up. */
  function artistQuery(a) {
    return String(a || '').replace(/\(.*?\)/g, ' ').split(/\s*(?:,|&|\/|;|\+|\bfeat\.?\b|\bft\.?\b|\bwith\b|\band\b|\btr\.)\s*/i)[0].replace(/\s+/g, ' ').trim();
  }

  /** The same name makes the same id on every phone, so two people adding "Hillsong" end up with one artist. */
  function newArtist(name, extra = {}) {
    name = String(name).trim().replace(/\s+/g, ' ');
    let id = 'a-' + nameHash(normName(name));
    while (artistById(id)) id += Math.random().toString(36).slice(2, 4);
    const a = { id, name, photo: '', src: '', updated: Date.now(), derived: false, ...extra };
    artists.push(a);
    return a;
  }

  /** Every artist named on a song gets an artist item (made quietly from the song, so nothing is lost or retyped). */
  function ensureArtists() {
    let changed = false;
    for (const song of songs) for (const nm of [song.artist, ...featOf(song)]) {
      if (!nm || artistByName(nm)) continue;
      const a = newArtist(nm, { updated: 1, derived: true });
      if (synced.artists && synced.artists[a.id] && synced.artists[a.id].d) { a.updated = Date.now(); a.derived = false; } // it was deleted before: bring it back
      changed = true;
    }
    // two items with the same name (can happen while an edit is still travelling): keep the one with a portrait
    const seen = new Map();
    for (const a of [...artists]) {
      const k = normName(a.name), keep = seen.get(k);
      if (!keep) { seen.set(k, a); continue; }
      const better = (x, y) => (x.photo ? 2 : 0) + (x.derived ? 0 : 1) - ((y.photo ? 2 : 0) + (y.derived ? 0 : 1));
      const [win, lose] = better(a, keep) > 0 ? [a, keep] : [keep, a];
      seen.set(k, win);
      artists.splice(artists.indexOf(lose), 1);
      changed = true;
    }
    // portraits saved on this device before artists were shared
    const old = readJSON(OLD_PORT_KEY, null);
    if (old && typeof old === 'object') {
      for (const [k, v] of Object.entries(old)) {
        const a = v && v.u && artists.find((x) => normName(artistQuery(x.name)) === k && !x.photo);
        if (a) { a.photo = v.u; a.src = v.own ? 'own' : 'auto'; a.updated = Date.now(); a.derived = false; changed = true; }
      }
      try { localStorage.removeItem(OLD_PORT_KEY); } catch { /* ignore */ }
    }
    if (changed) saveArtists();
    return changed;
  }

  const keyLabel = (s) => esc(prettyKey(bandKey(s)) || '—');
  /**
   * The picture on song cards: the artist's portrait when there is one, otherwise the key.
   * (Settings → Song pictures can switch it back to always showing the key.)
   */
  /** The artist line with each name a link to that artist's page (a name with no artist page stays plain text). */
  function bylineLinks(s) {
    const one = (n) => { const a = artistByName(n); return a ? `<a class="alink" href="#/artist/${enc(a.id)}">${esc(n)}</a>` : esc(n); };
    return [s.artist ? one(s.artist) : '', featOf(s).length ? 'ft. ' + featOf(s).map(one).join(', ') : ''].filter(Boolean).join(' ');
  }

  function avHTML(s, extra = '') {
    const a = prefs.pictures === 'key' ? null : artistOf(s);
    if (!a) return `<span class="av ${extra}"><span class="kl">${keyLabel(s)}</span></span>`;
    const img = a.photo ? `<img class="pimg" src="${esc(a.photo)}" alt="" onerror="this.parentNode.classList.remove('pic');this.remove()">` : '';
    return `<span class="av ${extra}${img ? ' pic' : ''}" data-artist="${esc(a.id)}">${img}<span class="kl">${keyLabel(s)}</span></span>`;
  }

  /** Any image (file or URL) -> a small square JPEG data URL, so it is light and works offline. */
  function squareThumb(src, size = 160) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        const c = document.createElement('canvas'); c.width = c.height = size;
        const side = Math.min(img.naturalWidth, img.naturalHeight);
        const ctx = c.getContext('2d');
        ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, size, size);
        ctx.drawImage(img, (img.naturalWidth - side) / 2, (img.naturalHeight - side) * 0.2, side, side, 0, 0, size, size); // keep faces: crop a little above centre
        try { resolve(c.toDataURL('image/jpeg', 0.82)); } catch (e) { reject(e); }
      };
      img.onerror = () => reject(new Error('Could not load the picture'));
      img.src = src;
    });
  }

  /** Add or edit an artist: name + portrait. Renaming also renames them on their songs. */
  /* Artist boxes (.apick) open a searchable list instead of the long system menu. The <select> underneath still holds the choice. */
  let newArtistName = ''; // what was typed in the search, carried into "New artist"
  function openArtistPicker(sel) {
    if ($('dialog.artist-pick[open]')) return;
    const plain = (t) => String(t).normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim();
    const all = [...sel.options].filter((x) => x.value && x.value !== '__new').map((x) => {
      const a = artistByName(x.textContent);
      return { value: x.value, name: x.textContent, key: plain(x.textContent), photo: a ? a.photo : '', uses: a ? songsBy(a).length : 0 };
    });
    const top = all.length > 12 ? [...all].filter((a) => a.uses).sort((a, b) => b.uses - a.uses || a.name.localeCompare(b.name)).slice(0, 6) : [];
    const d = modal(`
      <h2>${sel.name === 'featSel' ? 'Add a featured artist' : 'Choose the artist'}</h2>
      <div class="searchbar sm">${icon('search')}<input type="search" placeholder="Type a name…" aria-label="Search artists" autocomplete="off" autocapitalize="words" spellcheck="false" autofocus></div>
      <div class="ap-list"></div>
      <div class="row" style="justify-content:space-between">${sel.value ? '<button type="button" class="btn ghost" data-v="">No artist</button>' : '<span></span>'}<form method="dialog"><button class="btn ghost">Cancel</button></form></div>`, 'artist-pick');
    const inp = $('input', d), box = $('.ap-list', d);
    const row = (a) => `<button type="button" class="ap-row${a.value === sel.value ? ' on' : ''}" data-v="${esc(a.value)}"><span class="pthumb">${a.photo ? `<img src="${esc(a.photo)}" alt="" loading="lazy">` : icon('mic')}</span><b>${esc(a.name)}</b>${a.value === sel.value ? icon('check') : ''}</button>`;
    const grid = (l) => `<div class="ap-grid">${l.map(row).join('')}</div>`;
    const mark = (b) => { $('.ap-row.at', d)?.classList.remove('at'); if (b) { b.classList.add('at'); b.scrollIntoView({ block: 'nearest' }); } };
    const draw = () => {
      const typed = inp.value.trim(), q = plain(typed);
      // names that start with it, then any word in the name that starts with it, then anywhere in the name
      const rank = (a) => (a.key.startsWith(q) ? 0 : a.key.split(/[^\p{L}\p{N}]+/u).some((w) => w.startsWith(q)) ? 1 : a.key.includes(q) ? 2 : 9);
      const add = `<button type="button" class="ap-row add" data-v="__new"><span class="pthumb">${icon('plus')}</span><b>${typed ? `Add “${esc(typed)}”` : 'Add a new artist'}</b></button>`;
      if (!q) box.innerHTML = `${top.length ? `<h3>Most used</h3>${grid(top)}<h3>Everyone</h3>` : ''}${grid(all)}${add}`;
      else {
        const hits = all.map((a) => ({ a, r: rank(a) })).filter((x) => x.r < 9).sort((x, y) => x.r - y.r || x.a.name.localeCompare(y.a.name)).map((x) => x.a);
        const have = artists.some((a) => plain(a.name) === q); // already on the list: no second copy
        box.innerHTML = `${hits.length ? grid(hits) : `<p>${artists.some((a) => plain(a.name).includes(q)) ? 'Already on this song.' : 'No artist by that name.'}</p>`}${have ? '' : add}`;
        mark($('.ap-row', box));
      }
      box.scrollTop = 0;
    };
    const choose = (v) => {
      const typed = inp.value.trim();
      d.close();
      if (v === sel.value) return;
      sel.value = v;
      newArtistName = v === '__new' ? typed : '';
      sel.dispatchEvent(new Event('change', { bubbles: true }));
      newArtistName = '';
    };
    inp.addEventListener('input', draw);
    inp.addEventListener('keydown', (e) => {
      const rows = $$('.ap-row', box), i = rows.findIndex((b) => b.classList.contains('at'));
      if (e.key === 'Enter') { e.preventDefault(); if (i >= 0) choose(rows[i].dataset.v); }
      else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); mark(rows[Math.max(0, Math.min(rows.length - 1, i + (e.key === 'ArrowDown' ? 1 : -1)))]); }
    });
    d.addEventListener('click', (e) => { const b = e.target.closest('[data-v]'); if (b) choose(b.dataset.v); });
    draw();
    inp.focus();
  }
  document.addEventListener('click', (e) => {
    const w = e.target.closest?.('.apick') || $('.apick', e.target.closest?.('label') || document.createElement('i')); // the label's words count too
    if (w) { e.preventDefault(); openArtistPicker($('select', w)); }
  });
  document.addEventListener('keydown', (e) => {
    if (!e.target.matches?.('.apick select') || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key.length === 1 || ['Enter', 'ArrowDown', 'ArrowUp'].includes(e.key)) { e.preventDefault(); openArtistPicker(e.target); }
  });

  function openArtistEditor(a, done) {
    const isNew = !a;
    const draft = { name: a ? a.name : newArtistName, photo: a ? a.photo : '', src: a ? a.src : '' };
    const uses = a ? songsBy(a).length : 0;
    const d = modal(`
      <h2>${isNew ? 'New artist' : 'Edit artist'}</h2>
      <div class="pbox big">
        <span class="pthumb lg" id="aThumb"></span>
        <div class="pbtns col">
          <button type="button" class="btn soft" id="aPick">${icon('image')}Choose photo</button>
          <button type="button" class="btn ghost" id="aNone">Remove photo</button>
        </div>
        <input type="file" id="aFile" accept="image/*" hidden>
      </div>
      <div class="fields one"><label class="field">Name<input id="aName" maxlength="120" value="${esc(draft.name)}" placeholder="e.g. Hillsong Worship" autocomplete="off"></label></div>
      <p class="fine" id="aNote">${isNew ? 'Everyone on the team will be able to pick this artist, with the same photo.' : uses ? `Used by ${uses} song${uses > 1 ? 's' : ''}. A new name is applied to all of them, and your team sees it too.` : 'Not used by any song yet.'}</p>
      <div class="row" style="justify-content:space-between">
        ${!isNew && !uses ? '<button type="button" class="btn danger" id="aDel">Delete</button>' : '<span></span>'}
        <span style="display:flex;gap:8px"><form method="dialog"><button class="btn ghost">Cancel</button></form><button type="button" class="btn primary" id="aSave">Save</button></span>
      </div>`);
    const nameIn = $('#aName', d);
    const paint = () => { $('#aThumb', d).innerHTML = draft.photo ? `<img src="${esc(draft.photo)}" alt="">` : icon('image'); $('#aNone', d).hidden = !draft.photo; };
    paint();
    $('#aPick', d).addEventListener('click', () => $('#aFile', d).click());
    $('#aFile', d).addEventListener('change', async (e) => {
      const file = e.target.files[0];
      if (!file) return;
      try { const url = URL.createObjectURL(file); draft.photo = await squareThumb(url); draft.src = 'own'; URL.revokeObjectURL(url); paint(); }
      catch (err) { toast(err.message || 'Could not use that photo'); }
    });
    $('#aNone', d).addEventListener('click', () => { draft.photo = ''; draft.src = 'removed'; paint(); }); // on purpose: the team database only accepts an empty photo when it says so
    $('#aDel')?.addEventListener('click', () => {
      if (!confirm(`Delete the artist “${a.name}”?`)) return;
      trashPut('artists', a);
      artists.splice(artists.indexOf(a), 1);
      saveArtists(); d.close(); toast('Artist deleted'); done && done(null);
    });
    $('#aSave', d).addEventListener('click', () => {
      const name = nameIn.value.trim().replace(/\s+/g, ' ');
      if (!name) { nameIn.focus(); toast('Give the artist a name'); return; }
      const clash = artistByName(name);
      if (clash && clash !== a) {
        d.close();
        toast(`“${clash.name}” is already in your list. Selected it.`);
        done && done(clash);
        return;
      }
      let out = a;
      if (isNew) out = newArtist(name, { photo: draft.photo, src: draft.src });
      else {
        const was = a.name;
        if (name !== was) {
          const stamp = Date.now();
          for (const sg of songsBy(a)) {
            if (normName(sg.artist) === normName(was)) sg.artist = name;
            if (featOf(sg).some((n) => normName(n) === normName(was))) sg.featuring = featOf(sg).map((n) => (normName(n) === normName(was) ? name : n)).join('|');
            sg.updated = stamp;
          }
          saveLibrary();
        }
        Object.assign(a, { name, photo: draft.photo, src: draft.src, updated: Date.now(), derived: false });
      }
      saveArtists();
      d.close();
      toast('Artist saved');
      done && done(out);
    });
  }

  // ---------- reading a photographed page ----------
  const TESS_JS = 'https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js';

  const isHeic = (f) => /heic|heif/i.test(f.type) || /\.(heic|heif)$/i.test(f.name || '');
  /** iPhone photos (HEIC) can't be opened by every browser: turn them into JPEG first. */
  async function openableImage(file) {
    if (!isHeic(file)) return file;
    try { const bmp = await createImageBitmap(file); bmp.close(); return file; } catch { /* this browser can't open HEIC itself */ }
    await loadScript('https://cdn.jsdelivr.net/npm/heic2any@0.0.4/dist/heic2any.min.js');
    const out = await window.heic2any({ blob: file, toType: 'image/jpeg', quality: 0.9 });
    return Array.isArray(out) ? out[0] : out;
  }

  /** Photo -> grey, contrast-stretched canvas (much easier for the reader to understand). */
  async function prepPhoto(file0) {
    const file = await openableImage(file0);
    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(file), img = new Image();
      img.onload = () => {
        const sc = Math.min(1, 2400 / Math.max(img.naturalWidth, img.naturalHeight));
        const c = document.createElement('canvas');
        c.width = Math.max(1, Math.round(img.naturalWidth * sc)); c.height = Math.max(1, Math.round(img.naturalHeight * sc));
        const ctx = c.getContext('2d', { willReadFrequently: true });
        ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height);
        ctx.drawImage(img, 0, 0, c.width, c.height);
        URL.revokeObjectURL(url);
        const im = ctx.getImageData(0, 0, c.width, c.height), px = im.data, hist = new Uint32Array(256);
        for (let i = 0; i < px.length; i += 4) { const g = (px[i] * 0.299 + px[i + 1] * 0.587 + px[i + 2] * 0.114) | 0; px[i] = g; hist[g]++; }
        const total = c.width * c.height;
        let lo = 0, hi = 255, acc = 0;
        for (let g = 0; g < 256; g++) { acc += hist[g]; if (acc > total * 0.02) { lo = g; break; } }
        acc = 0;
        for (let g = 255; g >= 0; g--) { acc += hist[g]; if (acc > total * 0.25) { hi = g; break; } } // paper is the bright majority
        const span = Math.max(40, hi - lo);
        for (let i = 0; i < px.length; i += 4) { const v = Math.max(0, Math.min(255, ((px[i] - lo) * 255) / span)); px[i] = px[i + 1] = px[i + 2] = v; }
        ctx.putImageData(im, 0, 0);
        resolve(c);
      };
      img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('Could not open that photo (try a JPEG or PNG)')); };
      img.src = url;
    });
  }

  function cleanScanned(raw) {
    const lines = String(raw || '').replace(/\r/g, '').replace(/[‘’]/g, "'").replace(/[“”]/g, '"').split('\n')
      .map((l) => l.replace(/\s+$/, '')).filter((l) => !/^[\W_]{1,3}$/.test(l.trim()) || !l.trim());
    const out = [];
    for (const l of lines) { if (!l.trim() && (!out.length || !out[out.length - 1])) continue; out.push(l.trim() ? l : ''); }
    while (out.length && !out[out.length - 1]) out.pop();
    return out.join('\n');
  }

  /** Read one page: the words, and any handwritten chord numbers over them. */
  async function readPage(worker, canvas) {
    const { data } = await worker.recognize(canvas, {}, { blocks: true });
    const plain = cleanScanned(data.text);
    try {
      const page = await chartFromPage(data, canvas, worker);
      if (page && page.text.replace(/\s/g, '').length >= 12) return { text: page.text, intro: page.intro, chords: page.chords };
    } catch (err) { console.warn('chart reading failed, using plain text', err); }
    return { text: plain, intro: '', chords: 0 };
  }

  async function scanPaper(file) {
    const busy = busyModal('Preparing the photo…', 'The first time it also downloads the reading tool (a few MB), so it needs internet.');
    try {
      const canvas = await prepPhoto(file);
      busy.set('Loading the reading tool…');
      await loadScript(TESS_JS);
      const worker = await window.Tesseract.createWorker('eng', 1, {
        logger: (m) => {
          if (m.status === 'recognizing text') busy.set(`Reading the page… ${Math.round(m.progress * 100)}%`, 'Keep this open. Longer pages take a little while.');
          else if (/load|initiali/i.test(m.status)) busy.set('Loading the reading tool…');
        },
      });
      const page = await readPage(worker, canvas);
      await worker.terminate();
      busy.close();
      scanPaper.lastIntro = page.intro; scanPaper.lastChords = page.chords;
      const text = page.text;
      if (text.replace(/\s/g, '').length < 12) { toast('Could not read any words. Try a brighter, flatter, closer photo.'); return null; }
      return text;
    } catch (err) {
      busy.close();
      toast(navigator.onLine ? 'Could not read the photo: ' + (err.message || err) : 'Reading a photo needs internet the first time');
      return null;
    }
  }

  // ---------- reading handwritten chord numbers on a page ----------
  // Printed words are read with the text reader; the handwritten numbers above them are found as separate marks
  // and each one is read by a tiny handwritten-digit network (digit-model.js). Then each number is placed over the word it was written above.
  function digitNetRun(inp) {
    const N = window.DIGIT_NET;
    const conv = (src, C, H, Wd, w, b, OC) => {
      const out = new Float32Array(OC * H * Wd);
      for (let oc = 0; oc < OC; oc++) for (let y = 0; y < H; y++) for (let x = 0; x < Wd; x++) {
        let sum = b[oc];
        for (let ic = 0; ic < C; ic++) for (let ky = 0; ky < 5; ky++) {
          const yy = y + ky - 2;
          if (yy < 0 || yy >= H) continue;
          for (let kx = 0; kx < 5; kx++) {
            const xx = x + kx - 2;
            if (xx < 0 || xx >= Wd) continue;
            sum += src[(ic * H + yy) * Wd + xx] * w[((oc * C + ic) * 5 + ky) * 5 + kx];
          }
        }
        out[(oc * H + y) * Wd + x] = sum > 0 ? sum : 0;
      }
      return out;
    };
    const pool = (src, C, H, Wd, k) => {
      const oh = Math.floor(H / k), ow = Math.floor(Wd / k), out = new Float32Array(C * oh * ow);
      for (let c = 0; c < C; c++) for (let y = 0; y < oh; y++) for (let x = 0; x < ow; x++) {
        let m = -1e9;
        for (let dy = 0; dy < k; dy++) for (let dx = 0; dx < k; dx++) { const v = src[(c * H + y * k + dy) * Wd + x * k + dx]; if (v > m) m = v; }
        out[(c * oh + y) * ow + x] = m;
      }
      return out;
    };
    let a = conv(inp, 1, 28, 28, N.c1w, N.c1b, 8);
    a = pool(a, 8, 28, 28, 2);
    a = conv(a, 8, 14, 14, N.c2w, N.c2b, 16);
    a = pool(a, 16, 14, 14, 3);
    const logits = new Float32Array(10);
    for (let k = 0; k < 10; k++) { let sum = N.fb[k]; for (let i = 0; i < 256; i++) sum += a[i] * N.fw[i * 10 + k]; logits[k] = sum; }
    const mx = Math.max(...logits), ex = [...logits].map((v) => Math.exp(v - mx)), tot = ex.reduce((p, q) => p + q, 0);
    return ex.map((v) => v / tot);
  }

  /** One handwritten mark -> the 28x28 picture the digit network expects (white ink on black, centred). */
  function markToInput(gray, W, lab, k) {
    const bw = k.x1 - k.x0 + 1, bh = k.y1 - k.y0 + 1, ids = new Set(k.ids);
    const t = document.createElement('canvas'); t.width = bw; t.height = bh;
    const tx = t.getContext('2d'), im = tx.createImageData(bw, bh);
    for (let yy = 0; yy < bh; yy++) for (let xx = 0; xx < bw; xx++) {
      const gi = (k.y0 + yy) * W + (k.x0 + xx), v = ids.has(lab[gi]) ? Math.max(0, Math.min(255, ((215 - gray[gi * 4]) / 155) * 255)) : 0, o = (yy * bw + xx) * 4;
      im.data[o] = im.data[o + 1] = im.data[o + 2] = v; im.data[o + 3] = 255;
    }
    tx.putImageData(im, 0, 0);
    const sc = 20 / Math.max(bw, bh), dw = Math.max(1, Math.round(bw * sc)), dh = Math.max(1, Math.round(bh * sc));
    const s1 = document.createElement('canvas'); s1.width = s1.height = 28;
    const x1 = s1.getContext('2d', { willReadFrequently: true });
    x1.fillStyle = '#000'; x1.fillRect(0, 0, 28, 28); x1.imageSmoothingQuality = 'high';
    x1.drawImage(t, 0, 0, bw, bh, Math.round((28 - dw) / 2), Math.round((28 - dh) / 2), dw, dh);
    let d = x1.getImageData(0, 0, 28, 28).data, m = 0, cx = 0, cy = 0;
    for (let y = 0; y < 28; y++) for (let x = 0; x < 28; x++) { const v = d[(y * 28 + x) * 4]; m += v; cx += v * x; cy += v * y; }
    if (m > 0) { // like the training pictures: put the centre of the ink in the middle
      const s2 = document.createElement('canvas'); s2.width = s2.height = 28;
      const x2 = s2.getContext('2d', { willReadFrequently: true });
      x2.fillStyle = '#000'; x2.fillRect(0, 0, 28, 28);
      x2.drawImage(s1, Math.round(13.5 - cx / m), Math.round(13.5 - cy / m));
      d = x2.getImageData(0, 0, 28, 28).data;
    }
    const inp = new Float32Array(784);
    for (let i = 0; i < 784; i++) inp[i] = Math.min(1, (d[i * 4] / 255) * 1.15);
    return inp;
  }

  const median = (arr) => { const a = [...arr].sort((x, y) => x - y); return a.length ? a[Math.floor(a.length / 2)] : 0; };

  /** Printed words from a text-reading result: one row per line the reader found. */
  function rowsFromWords(data) {
    const lines = data.lines || (data.blocks || []).flatMap((b) => (b.paragraphs || []).flatMap((p) => p.lines || []));
    const lineWords = lines.map((l) => (l.words || []).map((w) => ({ t: String(w.text || '').trim(), c: w.confidence, b: w.bbox })).filter((w) => w.t && w.b));
    const isWord = (w) => /[A-Za-z]{2,}/.test(w.t) || (/^[A-Za-z]$/.test(w.t) && w.c >= 70);
    const printed = lineWords.flat().filter(isWord);
    if (printed.length < 4) return null;
    const H = median(printed.filter((w) => w.c >= 90).map((w) => w.b.y1 - w.b.y0)) || median(printed.map((w) => w.b.y1 - w.b.y0));
    const rows = [];
    for (const ws of lineWords) {
      const words = ws.filter((w, i) => {
        if (isWord(w)) return true;
        // a capital I at the start of a line is often read as a bar
        const next = ws[i + 1];
        if (/^[|Il!]$/.test(w.t) && w.c >= 50 && next && isWord(next) && !ws.slice(0, i).some(isWord) && w.b.y1 - w.b.y0 > 0.6 * H && next.b.x0 - w.b.x1 < 1.4 * H) { w.t = 'I'; return true; }
        return false;
      });
      if (!words.some(isWord)) continue;
      // a "row" that is one unsure word is handwriting (like the word "Intro"), not print
      if (words.length === 1 && words[0].c < 60) continue;
      words.sort((x, y) => x.b.x0 - y.b.x0);
      const bottom = median(words.map((w) => w.b.y1));
      rows.push({ words, bottom, x0: words[0].b.x0, x1: words[words.length - 1].b.x1, cy: bottom - 0.55 * H });
    }
    if (!rows.length) return null;
    // a short, unsure row far to the right of where the other lines start is handwriting (like "Intro"), not print
    const left = median(rows.filter((r) => r.words.length >= 3).map((r) => r.x0));
    const wide = Math.max(...rows.map((r) => r.x1));
    for (let i = rows.length - 1; i >= 0 && left; i--) {
      const r = rows[i], conf = r.words.reduce((t, w) => t + w.c, 0) / r.words.length;
      if (r.words.length <= 2 && conf < 88 && r.x0 > left + 0.3 * wide) rows.splice(i, 1);
    }
    if (!rows.length) return null;
    rows.sort((x, y) => x.bottom - y.bottom);
    return { rows, H };
  }

  /** Everything on the page that is not a printed word: the handwriting. Returns its separate marks. */
  function findMarks(canvas, rows, H) {
    const W = canvas.width, HH = canvas.height;
    const mc = document.createElement('canvas'); mc.width = W; mc.height = HH;
    const mx = mc.getContext('2d', { willReadFrequently: true });
    mx.drawImage(canvas, 0, 0);
    mx.fillStyle = '#fff';
    for (const r of rows) for (const w of r.words) { const y0 = Math.max(w.b.y0, w.b.y1 - 1.3 * H) - 6; mx.fillRect(w.b.x0 - 8, y0, w.b.x1 - w.b.x0 + 16, w.b.y1 + 8 - y0); }
    const gray = mx.getImageData(0, 0, W, HH).data;
    const ink = new Uint8Array(W * HH);
    for (let i = 0; i < W * HH; i++) ink[i] = gray[i * 4] < 150 ? 1 : 0;
    const lab = new Int32Array(W * HH), comps = [], stack = new Int32Array(W * HH);
    for (let st = 0; st < W * HH; st++) {
      if (!ink[st] || lab[st]) continue;
      const id = comps.length + 1;
      let sp = 0, x0 = W, y0 = HH, x1 = 0, y1 = 0, area = 0;
      stack[sp++] = st; lab[st] = id;
      while (sp) {
        const p = stack[--sp], px = p % W, py = (p / W) | 0;
        area++; if (px < x0) x0 = px; if (px > x1) x1 = px; if (py < y0) y0 = py; if (py > y1) y1 = py;
        for (let dy = -1; dy <= 1; dy++) { const yy = py + dy; if (yy < 0 || yy >= HH) continue; for (let dx = -1; dx <= 1; dx++) { const xx = px + dx; if (xx < 0 || xx >= W) continue; const q = yy * W + xx; if (ink[q] && !lab[q]) { lab[q] = id; stack[sp++] = q; } } }
      }
      comps.push({ id, x0, y0, x1, y1, area });
    }
    const good = comps.filter((k) => { const w = k.x1 - k.x0 + 1, h = k.y1 - k.y0 + 1; return k.area >= 40 && h >= 0.65 * H && h <= 2.6 * H && w <= 2.2 * h && k.x0 > 0.02 * W && k.x1 < W - 0.03 * W; }).sort((a, b) => a.x0 - b.x0);
    const marks = []; // the strokes of one digit (a 4 or a 5 is often two strokes) are joined
    for (const k of good) {
      const m = marks.find((q) => { const gap = k.x0 - q.x1, vo = Math.min(q.y1, k.y1) - Math.max(q.y0, k.y0); return gap < 0.3 * H && gap > -0.9 * H && vo > 0.4 * Math.min(q.y1 - q.y0, k.y1 - k.y0) && Math.max(q.x1, k.x1) - Math.min(q.x0, k.x0) < 1.9 * H; });
      if (m) { m.x0 = Math.min(m.x0, k.x0); m.y0 = Math.min(m.y0, k.y0); m.x1 = Math.max(m.x1, k.x1); m.y1 = Math.max(m.y1, k.y1); m.ids.push(k.id); } else marks.push({ ...k, ids: [k.id] });
    }
    return { marks, comps, lab, gray, W, HH };
  }

  /** The photo with all the handwriting wiped out, so the printed words can be read cleanly. */
  function eraseHandwriting(canvas, found, marksToWipe, rows, H) {
    const { lab, W, HH } = found;
    // only what was recognised as a chord number or an arrow (never a printed letter), and only the part above the printed line it sits over
    const limit = new Map();
    for (const k of marksToWipe) {
      const below = rows.filter((r) => r.bottom > k.y1 - 0.5 * H && r.x1 + 1.5 * H > k.x0).sort((x, y) => x.bottom - y.bottom)[0];
      const lim = below ? below.bottom - 1.05 * H : HH;
      for (const id of k.ids) limit.set(id, lim);
    }
    let e = new Uint8Array(W * HH);
    for (let y = 0; y < HH; y++) for (let x = 0; x < W; x++) { const l = lab[y * W + x]; if (l && limit.has(l) && y < limit.get(l)) e[y * W + x] = 1; }
    const grow = (src, horizontal) => { // widen the wiped area by 1 pixel each way (any more eats the printed letters it crosses)
      const out = new Uint8Array(W * HH);
      for (let y = 0; y < HH; y++) for (let x = 0; x < W; x++) {
        if (!src[y * W + x]) continue;
        for (let d = -1; d <= 1; d++) { const xx = horizontal ? x + d : x, yy = horizontal ? y : y + d; if (xx >= 0 && xx < W && yy >= 0 && yy < HH) out[yy * W + xx] = 1; }
      }
      return out;
    };
    e = grow(grow(e, true), false);
    const c = document.createElement('canvas'); c.width = W; c.height = HH;
    const cx = c.getContext('2d', { willReadFrequently: true });
    cx.drawImage(canvas, 0, 0);
    const im = cx.getImageData(0, 0, W, HH);
    for (let i = 0; i < W * HH; i++) if (e[i]) im.data[i * 4] = im.data[i * 4 + 1] = im.data[i * 4 + 2] = 255;
    cx.putImageData(im, 0, 0);
    return c;
  }

  /**
   * The page, read as a chord chart: printed lines with the handwritten chord numbers placed over their words.
   * Returns { text, intro, chords } or null when the page has no printed words to work with.
   */
  async function chartFromPage(data, canvas, worker) {
    let first = rowsFromWords(data);
    if (!first) return null;
    let { rows, H } = first;
    const found = findMarks(canvas, rows, H);
    const chords = [], wipe = [];
    if (found.marks.length) {
      await loadScript('digit-model.js');
      for (const k of found.marks) {
        const w = k.x1 - k.x0 + 1, h = k.y1 - k.y0 + 1;
        if (w > 1.5 * h) { wipe.push(k); continue; } // arrows and dashes
        const p = digitNetRun(markToInput(found.gray, found.W, found.lab, k)), best = p.indexOf(Math.max(...p));
        if (best >= 1 && best <= 7 && p[best] >= 0.8) { chords.push({ d: best, cx: (k.x0 + k.x1) / 2, cy: (k.y0 + k.y1) / 2, h, w, p: Math.round(p[best] * 100) }); wipe.push(k); }
      }
    }
    // handwriting on top of printed words spoils their reading: wipe it out and read the words again
    if (chords.length >= 3 && worker) {
      try {
        const { data: again } = await worker.recognize(eraseHandwriting(canvas, found, wipe, rows, H), {}, { blocks: true });
        const second = rowsFromWords(again);
        if (second && second.rows.length >= 0.6 * rows.length) { rows = second.rows; H = second.H; }
      } catch (err) { console.warn('second reading failed', err); }
    }

    // put each number over the word below it; numbers that are over no line (the "Intro" note) are kept apart
    const placed = [], loose = [];
    const textLeft = Math.min(...rows.map((r) => r.x0)) - 1.2 * H, textRight = Math.max(...rows.map((r) => r.x1)) + 1.4 * H;
    for (const ch of chords) {
      let row = null;
      if (ch.cx >= textLeft && ch.cx <= textRight) {
        for (const r of rows) {
          if (r.cy - ch.cy < -0.2 * H || r.cy - ch.cy > 2.1 * H) continue;
          if (!row || r.cy < row.cy) row = r;
        }
      }
      if (row) {
        let best = row.words[0], bd = 1e9;
        for (const w of row.words) { const d = ch.cx < w.b.x0 ? w.b.x0 - ch.cx : ch.cx > w.b.x1 ? ch.cx - w.b.x1 : 0; if (d < bd) { bd = d; best = w; } }
        (best.chords = best.chords || []).push(ch);
        placed.push(ch);
      } else loose.push(ch);
    }
    const typical = median(placed.map((c) => c.h)) || H;
    const kept = loose.filter((c) => c.h >= 0.85 * typical && !loose.some((o) => o !== c && Math.abs(o.cy - c.cy) < 0.9 * H && Math.abs(o.cx - c.cx) < 2.2 * H)); // letters of a handwritten word sit side by side; chord numbers have an arrow or a gap between them
    loose.length = 0; loose.push(...kept);
    loose.sort((a, b) => a.cy - b.cy);
    const introRows = [];
    for (const ch of loose) { const r = introRows.find((q) => Math.abs(q.cy - ch.cy) < 0.9 * H); if (r) r.list.push(ch); else introRows.push({ cy: ch.cy, list: [ch] }); }
    const intro = introRows.map((r) => r.list.sort((a, b) => a.cx - b.cx).map((c) => `[${c.d}]`).join(' ')).join('\n');
    return { text: buildChartText(rows, placed, H), intro, chords: chords.length };
  }

  /** Rows of words (with their chords) -> chart text: [1]I will [4]exalt You, a blank line between verses. */
  function buildChartText(rows, placed, H) {
    const out = [];
    const gaps = rows.slice(1).map((r, i) => r.bottom - rows[i].bottom);
    const pitch = median(gaps) || 1.6 * H;
    rows.forEach((r, i) => {
      if (i > 0 && r.bottom - rows[i - 1].bottom > 1.45 * pitch) out.push('');
      out.push(r.words.map((w) => `${(w.chords || []).sort((a, b) => a.cx - b.cx).map((c) => `[${c.d}]`).join('')}${w.t.replace(/^[|]+/, 'I')}`).join(' '));
    });
    return out.join('\n');
  }

  // ---------- finding lyrics on the internet ----------
  const stanzaNorm = (x) => x.replace(/\[[^\]]*\]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  /** Plain lyrics -> Intro / Verse / Pre-Chorus / Chorus / Bridge / Tag, by spotting which stanzas come back and where. */
  function structureLyrics(text) {
    const out = [];
    let labelled = false;
    for (const l of String(text).replace(/\r/g, '').split('\n').map((x) => x.replace(/\s+$/, ''))) {
      const m = /^\s*\[(.+?)\]\s*$/.exec(l);
      if (m) { if (SECTION_RE.test(m[1])) { labelled = true; out.push('', m[1]); } continue; } // "[Chorus]" becomes a heading; "[Singer name]" is dropped
      if (SECTION_RE.test(l)) labelled = true;
      out.push(l);
    }
    const joined = out.join('\n').replace(/\n{3,}/g, '\n\n').trim();
    if (labelled || !joined) return joined;
    // lines compared loosely: ad-libs in brackets ignored, "And You're a good Father" = "You're a good Father"
    const words = (l) => stanzaNorm(l.replace(/\([^)]*\)/g, ' ')).split(' ').filter(Boolean);
    const lineEq = (a, b) => {
      if (!a || !b || !a.length || !b.length) return false;
      const A = a.join(' '), B = b.join(' ');
      if (A === B) return true;
      const [s, l] = A.length < B.length ? [A, B] : [B, A];
      if (s.split(' ').length >= 3 && (' ' + l + ' ').includes(' ' + s + ' ')) return true;
      const sa = new Set(a), sb = new Set(b);
      let n = 0; for (const w of sa) if (sb.has(w)) n++;
      return Math.min(sa.size, sb.size) >= 4 && n / (sa.size + sb.size - n) >= 0.66;
    };
    // lyrics with no blank lines: cut where a run of lines that comes back starts or ends
    const splitRuns = (block) => {
      const L = block.split('\n'), W = L.map(words), cut = new Set();
      for (let i = 1; i < L.length - 1; i++) for (let j = 0; j < i; j++) {
        if (!lineEq(W[i], W[j]) || !lineEq(W[i + 1], W[j + 1]) || (j > 0 && lineEq(W[i - 1], W[j - 1]))) continue;
        let k = 0; while (i + k < L.length && j + k < i && lineEq(W[i + k], W[j + k])) k++;
        if (k >= 3) [i, j, i + k, j + k].forEach((c) => cut.add(c));
      }
      const at = [...cut].filter((c) => c > 0 && c < L.length).sort((a, b) => a - b);
      const parts = [];
      [0, ...at].forEach((c, n) => { const seg = L.slice(c, at[n] ?? L.length); if (seg.length === 1 && parts.length) parts[parts.length - 1].push(...seg); else parts.push(seg); });
      return parts.flatMap((seg) => { const r = []; for (let c = 0; c < seg.length; c += seg.length > 10 ? 4 : seg.length) r.push(seg.slice(c, c + (seg.length > 10 ? 4 : seg.length)).join('\n')); return r; });
    };
    const st = joined.split(/\n{2,}/).map((x) => x.trim()).filter(Boolean).flatMap((x) => (x.split('\n').length > 12 ? splitRuns(x) : [x]));
    const lines = st.map((x) => x.split('\n').map(words).filter((w) => w.length));
    const alike = (i, j) => {
      const a = lines[i], b = lines[j];
      if (!a.length || !b.length || Math.min(a.length, b.length) < 2) return stanzaNorm(st[i]) === stanzaNorm(st[j]);
      let n = 0; for (const x of a) if (b.some((y) => lineEq(x, y))) n++;
      return n / Math.min(a.length, b.length) >= 0.75 && n / Math.max(a.length, b.length) >= 0.6;
    };
    // group stanzas that are the same part sung again
    const grp = st.map((_, i) => i);
    for (let i = 0; i < st.length; i++) for (let j = 0; j < i; j++) if (grp[i] === i && alike(i, j)) { grp[i] = grp[j]; break; }
    const occ = new Map();
    grp.forEach((g, i) => occ.set(g, [...(occ.get(g) || []), i]));
    const rep = [...occ.keys()].filter((g) => occ.get(g).length > 1);
    const leads = (x, y) => { const o = occ.get(x), n = o.filter((i) => grp[i + 1] === y).length; return grp[o[0] + 1] === y && n * 2 >= o.length; };
    let chorus = -1;
    if (rep.length) {
      // the chorus comes back word for word; a verse tune comes back with new words
      const same = (i, j) => stanzaNorm(st[i].replace(/\([^)]*\)/g, ' ')) === stanzaNorm(st[j].replace(/\([^)]*\)/g, ' '));
      const score = (g) => occ.get(g).reduce((t, i) => t + (occ.get(g).some((j) => j !== i && same(i, j)) ? 1 : 0.5), 0);
      const most = Math.max(...rep.map(score));
      const top = rep.filter((g) => score(g) === most);
      chorus = top.find((g) => !top.some((h) => h !== g && leads(g, h))) ?? top[0];
      // the part sung most often but only arriving late (after an earlier part already came back) is the bridge
      const first = occ.get(chorus)[0];
      const early = first >= 4 && rep.find((g) => g !== chorus && occ.get(g)[1] < first);
      if (early !== undefined && early !== false) chorus = early;
    }
    const tiny = (i) => st.length > 2 && (!lines[i].length || st[i].split('\n').every((l) => /^\s*\(.*\)\s*$/.test(l)) || (lines[i].length <= 2 && lines[i].every((w) => w.length <= 3)));
    const chorusAt = chorus < 0 ? [] : occ.get(chorus);
    const lastChorus = chorusAt.length ? Math.max(...rep.map((g) => Math.max(...occ.get(g)))) : -1; // the last time anything repeated was sung
    // how many times the chorus (with its pre-chorus) has gone round before stanza i
    const pre = new Set();
    const rounds = (i) => { let n = 0; for (let k = 0; k < i; k++) if (grp[k] === chorus || (pre.has(grp[k]) && grp[k + 1] !== chorus)) n++; return n; };
    // a pre-chorus leads into the chorus and is there from early on (one that only turns up late is part of the bridge)
    rep.forEach((g) => { if (g !== chorus && chorus >= 0 && leads(g, chorus) && rounds(occ.get(g)[0]) < 2) pre.add(g); });
    // straight after every chorus, never sung twice in a row: the chorus's second half (bridges get repeated back to back)
    const after = (g) => chorus >= 0 && occ.get(g).every((i) => grp[i - 1] === chorus) && !occ.get(g).some((i) => grp[i + 1] === g);
    const bridge = (i) => (/^Bridge/.test(labels[i - 1] || '') ? labels[i - 1] : ++count.Bridge > 1 ? `Bridge ${count.Bridge}` : 'Bridge');
    const name = new Map();
    const count = { Verse: 0, Bridge: 0, 'Chorus 2': 0 };
    const verseLens = [];
    const labels = [];
    st.forEach((_, i) => {
      const g = grp[i];
      if (name.has(g)) { labels.push(name.get(g)); return; }
      const before = rounds(i), n = lines[i].length;
      const nextIsChorusish = i + 1 < st.length && (grp[i + 1] === chorus || pre.has(grp[i + 1]));
      let lab;
      if (i > 0 && occ.get(g).length === 1 && lineEq(lines[i][0], lines[i - 1][0]) && !/^(Chorus|Pre)/.test(labels[i - 1])) lab = labels[i - 1]; // carries straight on from the stanza before
      else if (tiny(i) && occ.get(g).length === 1) lab = i === 0 ? 'Intro' : i === st.length - 1 ? 'Ending' : lastChorus >= 0 && i > lastChorus ? 'Tag' : 'Interlude';
      else if (g === chorus) lab = 'Chorus';
      else if (occ.get(g).length > 1) {
        if (pre.has(g)) lab = 'Pre-Chorus';
        else if (after(g)) lab = n <= 3 ? 'Tag' : (count['Chorus 2']++ ? 'Chorus 3' : 'Chorus 2');
        else if (before >= 2) lab = bridge(i);
        else lab = before === 0 || occ.get(g).some((k) => grp[k + 1] === chorus) ? 'Verse' : 'Refrain';
      } else if (n <= 2 && before >= 1 && (i > lastChorus || grp[i + 1] === chorus)) lab = i === st.length - 1 && i - 1 > lastChorus ? 'Ending' : 'Tag';
      else if (lastChorus >= 0 && i > lastChorus && n <= 4) lab = i === st.length - 1 && labels[i - 1] === 'Tag' ? 'Ending' : 'Tag';
      else if (chorus < 0 || before < 2) lab = 'Verse';
      else {
        // after two choruses: a new stanza that leads back into the chorus and is verse-sized is another verse, else the bridge
        const avg = verseLens.length ? verseLens.reduce((a, b) => a + b, 0) / verseLens.length : n;
        lab = nextIsChorusish && (Math.abs(n - avg) <= 1 || count.Bridge > 0) ? 'Verse' : bridge(i);
      }
      if (lab === 'Verse') { lab = `Verse ${++count.Verse}`; verseLens.push(n); }
      if (occ.get(g).length > 1) name.set(g, lab);
      labels.push(lab);
    });
    return st.map((x, i) => `${labels[i]}\n${x}`).join('\n\n');
  }

  // a title without brackets or " - Live" style endings, for matching the same song across versions
  const plainTitle = (t) => normName(String(t || '').replace(/\s*[([][^)\]]*[)\]]/g, ' ').replace(/\s+-\s+.*$/, ''));
  const NOT_STUDIO = /\blive\b|acoustic|instrumental|karaoke|remix|cover|sped up|slowed|reprise|demo|session/i;
  /** Is this credit ("X", "X & Y", "Y feat. X") by that artist? Whole names only; accents, case and punctuation don't matter. */
  function creditedTo(credit, artist) {
    const flat = (t) => ` ${String(t || '').normalize('NFKD').replace(/[\u0300-\u036f'’]/g, '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim()} `;
    const c = flat(credit), full = flat(String(artist || '').replace(/\(.*?\)/g, ' ')), first = flat(artistQuery(artist));
    if (!full.trim()) return false;
    // "Shane & Shane" must not match every Shane: a one-word first name only counts when it's the whole credit
    return c.includes(full) || (!!first.trim() && (first.trim().includes(' ') ? c.includes(first) : c === first));
  }
  /** Lyrics for a title. Each result has mine = true when it's by the artist asked for; those come first. */
  async function lyricsLookup(title, artist) {
    const who = artistQuery(artist);
    const ask = (q) => fetch('https://lrclib.net/api/search?' + new URLSearchParams(q)).then((r) => (r.ok ? r.json() : [])).catch(() => []);
    const lists = await Promise.all([who ? ask({ track_name: title, artist_name: who }) : [], ask({ track_name: title }), who ? ask({ q: `${title} ${who}` }) : []]);
    const found = lists.flat().filter((x) => x.plainLyrics && x.plainLyrics.trim().length > 20)
      .map((x) => ({ title: x.trackName, artist: x.artistName, album: x.albumName || '', text: x.plainLyrics, mine: creditedTo(x.artistName, artist) || creditedTo((/\b(?:feat|ft|with)\b.*$/i.exec(x.trackName) || [''])[0], artist) }));
    if (who && !found.some((x) => x.mine)) {
      try {
        const r = await fetch(`https://api.lyrics.ovh/v1/${enc(who)}/${enc(title)}`);
        if (r.ok) { const t = (await r.json()).lyrics; if (t && t.trim().length > 20) found.push({ title, artist: who, album: '', text: t, mine: true }); }
      } catch { /* nothing */ }
    }
    // best first: the exact title, by the right artist, the studio recording (not live, acoustic or a cover)
    const want = plainTitle(title), wa = normName(who);
    const score = (x) => (plainTitle(x.title) === want ? 4 : plainTitle(x.title).includes(want) ? 1 : 0)
      + (wa && normName(x.artist) === wa ? 4 : wa && normName(x.artist).includes(wa) ? 3 : 0)
      - (NOT_STUDIO.test(`${x.title} ${x.album}`) ? 2 : 0);
    found.sort((a, b) => b.mine - a.mine || score(b) - score(a));
    const seen = new Set();
    return found.filter((x) => { const k = stanzaNorm(x.text).slice(0, 120); if (seen.has(k)) return false; seen.add(k); return true; }).slice(0, 8);
  }

  /** Everything the song editor needs for photos, lyric search, pictures and the YouTube helper. */
  function wireEditorExtras(f, ta, draw) {
    const putLyrics = (text) => {
      if (ta.value.trim() && !confirm('Replace the lyrics you already have here?\n\nOK = replace them\nCancel = add these at the end')) ta.value = `${ta.value.replace(/\s+$/, '')}\n\n${text}`;
      else ta.value = text;
      ta.dispatchEvent(new Event('input'));
      ta.scrollTop = 0;
    };

    // scan a paper page
    $('#scanBtn')?.addEventListener('click', () => $('#scanFile').click());
    $('#scanFile')?.addEventListener('change', async (e) => {
      const file = e.target.files[0];
      e.target.value = '';
      if (!file) return;
      const text = await scanPaper(file);
      if (!text) return;
      let lines = text.split('\n');
      if (!f.title.value.trim() && lines.length > 3 && lines[0].length < 60) { // the title is usually the first line on the page
        f.title.value = lines.shift().trim();
        while (lines.length && !lines[0].trim()) lines.shift();
        f.title.dispatchEvent(new Event('input'));
      }
      const body = structureScanned(lines.join('\n').trim());
      putLyrics((scanPaper.lastIntro ? `Intro\n${scanPaper.lastIntro}\n\n` : '') + body);
      toast(scanPaper.lastChords ? `Added from the photo with ${scanPaper.lastChords} chords. Check them over.` : 'Added from the photo. Check it over for any mistakes, then add the chords.');
    });

    // find lyrics online
    const findLyrics = async () => {
      const title = f.title.value.trim(), artist = f.artist.value.trim();
      if (!title) { f.title.focus(); toast('Type the song title first'); return; }
      if (!navigator.onLine) { toast('Finding lyrics needs internet'); return; }
      const busy = busyModal('Looking for the lyrics…', `${title}${artist ? ' · ' + artist : ''}`);
      let results = [];
      try { results = await lyricsLookup(title, artist); } catch { /* none */ }
      busy.close();
      // with an artist picked, only that artist's songs; other artists only if there are none, and only when asked for
      const mine = results.filter((r) => r.mine);
      if (artist && mine.length) results = mine;
      else if (artist && results.length && !confirm(`No lyrics found for “${title}” by ${artist}.\n\nLook at songs with this title by other artists?`)) return;
      // other songs off the same album aren't wanted when the song itself is there ("Waymaker" = "Way Maker")
      const squash = (t) => plainTitle(t).replace(/[^\p{L}\p{N}]/gu, ''), st = squash(title);
      const titled = results.filter((r) => st && squash(r.title).includes(st));
      if (titled.length) results = titled;
      if (!results.length) { toast('No lyrics found. Check the spelling of the title and artist, or scan a paper copy.'); return; }
      const d = modal(`
        <h2>Which one?</h2>
        <p>Tap the right song. You can edit the lyrics afterwards.</p>
        <div class="pick-list">${results.map((r, i) => `
          <button class="result" data-i="${i}"><b>${esc(r.title)}</b><span>${esc(r.artist)}${r.album ? ' · ' + esc(r.album) : ''}</span><small>${esc(r.text.trim().split('\n').slice(0, 2).join(' / ').slice(0, 90))}</small></button>`).join('')}</div>
        <p class="fine">Lyrics come from a free public service. Make sure your church licence (for example CCLI) covers using them.</p>
        <div class="row"><form method="dialog"><button class="btn ghost">Cancel</button></form></div>`);
      d.addEventListener('click', (e) => {
        const b = e.target.closest('[data-i]');
        if (!b) return;
        const r = results[+b.dataset.i];
        d.close();
        if (!f.artist.value.trim()) { f.artist.value = r.artist; f.artist.dispatchEvent(new Event('fill')); }
        putLyrics(structureLyrics(r.text));
        toast('Lyrics added. Now add the chords.');
      });
    };
    $('#findBtn').addEventListener('click', findLyrics);

    // YouTube: search helper
    $('#ytFind').addEventListener('click', () => {
      if (!f.title.value.trim()) { f.title.focus(); toast('Type the song title first'); return; }
      window.open(ytSearchURL(f.title.value, f.artist.value), '_blank', 'noopener');
      toast('Copy the link of the right video, then paste it here');
    });

    // artist: pick from the list (or add a new one), so the name is always spelled the same way
    const sel = f.artistSel, box = $('#portraitBox');
    let lastSel = '';
    const fillArtistSelect = (pickId) => {
      const cur = pickId !== undefined ? pickId : (artistByName(f.artist.value) || {}).id || '';
      sel.innerHTML = `<option value="">No artist</option>${sortedArtists().map((a) => `<option value="${esc(a.id)}"${a.id === cur ? ' selected' : ''}>${esc(a.name)}</option>`).join('')}<option value="__new">＋ Add a new artist…</option>`;
      sel.value = cur || '';
      lastSel = sel.value;
    };
    const drawArtistBox = () => {
      const a = artistByName(f.artist.value);
      box.innerHTML = a ? `<div class="pbox"><span class="pthumb">${a.photo ? `<img src="${esc(a.photo)}" alt="">` : icon('image')}</span>
        <div class="ptext"><b>${esc(a.name)}</b><small>Artists and portraits are managed in the Artists tab</small></div></div>` : '';
    };
    const setArtist = (a) => {
      f.artist.value = a ? a.name : '';
      fillArtistSelect(a ? a.id : '');
      f.artist.dispatchEvent(new Event('input'));
      f.artist.dispatchEvent(new Event('change'));
      drawArtistBox();
    };
    // filled in from found lyrics: show it in the list too (a name we don't have yet becomes an artist)
    f.artist.addEventListener('fill', () => {
      const nm = f.artist.value.trim();
      if (!nm) return;
      setArtist(artistByName(nm) || newArtist(nm, { updated: 1, derived: true })); // kept only if the song is saved
    });
    // featured artists (any number): same list as the main artist, so names are always spelled the same
    const fsel = f.featSel;
    const feats = () => f.featuring.value.split('|').map((x) => x.trim()).filter(Boolean);
    const setFeats = (list) => { f.featuring.value = list.join('|'); fillFeat(); };
    const fillFeat = () => {
      const used = new Set([...feats(), f.artist.value].map(normName));
      $('#featChips').innerHTML = feats().map((n, i) => `<span class="chip on">${esc(n)}<button type="button" data-rm="${i}" aria-label="Remove ${esc(n)}">×</button></span>`).join('');
      fsel.innerHTML = `<option value="">${feats().length ? 'Add another featured artist…' : 'Add a featured artist…'}</option>${sortedArtists().filter((a) => !used.has(normName(a.name))).map((a) => `<option value="${esc(a.id)}">${esc(a.name)}</option>`).join('')}<option value="__new">＋ Add a new artist…</option>`;
      fsel.value = '';
    };
    fsel.addEventListener('change', () => {
      if (fsel.value === '__new') { fsel.value = ''; openArtistEditor(null, (out) => { if (out) setFeats([...feats(), out.name]); }); return; }
      const a = artistById(fsel.value);
      if (a) setFeats([...feats(), a.name]); else fillFeat();
    });
    $('#featChips').addEventListener('click', (e) => {
      const b = e.target.closest('[data-rm]');
      if (b) setFeats(feats().filter((_, i) => i !== +b.dataset.rm));
    });
    sel.addEventListener('change', () => {
      if (sel.value === '__new') { sel.value = lastSel; openArtistEditor(null, (out) => { if (out) setArtist(out); }); return; }
      lastSel = sel.value;
      setArtist(artistById(sel.value));
      fillFeat();
    });
    fillArtistSelect();
    fillFeat();
    drawArtistBox();
  }

  /* ================= scan a whole folder of pages ================= */
  const KEY_ALIASES = { Db: 'C#', 'D#': 'Eb', Gb: 'F#', 'G#': 'Ab', 'A#': 'Bb', 'C#': 'C#', Eb: 'Eb', 'F#': 'F#', Ab: 'Ab', Bb: 'Bb' };
  /** "Key of G", "Key: Bb" … -> one of our keys, else ''. */
  function keyFromText(text) {
    const m = /\bkey\s*(?:of|[:=-])?\s*([A-G][#b♭♯]?)(?![a-z])/i.exec(text);
    if (!m) return '';
    const k = m[1][0].toUpperCase() + m[1].slice(1).replace('♭', 'b').replace('♯', '#');
    const mapped = KEY_ALIASES[k] || k;
    return KEYS.includes(mapped) ? mapped : '';
  }
  /** Photos of widely spaced lines make a blank line after every line: if so, close the gaps. */
  function squeezeBlanks(text) {
    const groups = text.split(/\n{2,}/).map((g) => g.trim()).filter(Boolean);
    const lines = text.split('\n').filter((l) => l.trim());
    return groups.length >= 3 && lines.length / groups.length < 2.2 ? lines.join('\n') : text;
  }
  /** Page text -> { title, first, text, key }: a short first line is normally the title; a long one means the page continues a song. */
  function parseDraft(text) {
    const key = keyFromText(text);
    let lines = String(text).split('\n').filter((l) => !/^\s*key\s*(?:of|[:=-])?\s*[A-G][#b♭♯]?m?\s*$/i.test(l));
    let title = '', first = '';
    while (lines.length && !lines[0].trim()) lines.shift();
    const head = lines.length ? lines[0].trim() : '';
    if (lines.length > 3 && head.length > 1 && head.length < 40 && !/[,;:]$/.test(head) && !isChordLine(lines[0])) {
      first = lines.shift().trim();
      title = first.replace(/^[#*\-–—•\d.)\s]+/, '').replace(/[:;,\s]+$/, '');
      while (lines.length && !lines[0].trim()) lines.shift();
    }
    return { title, first, text: squeezeBlanks(lines.join('\n').trim()), key };
  }
  /** Keep headings the page already has; otherwise label the stanzas (a repeated stanza is the Chorus). */
  function structureScanned(text) {
    return text.split('\n').some((l) => l.trim() && SECTION_RE.test(l)) ? text : structureLyrics(text);
  }
  const bigThumb = (canvas) => { // a larger copy, kept only while you check the draft, so you can compare words and chords with the paper
    const h = Math.min(canvas.height, 1500), w = Math.round(canvas.width * h / canvas.height);
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    c.getContext('2d').drawImage(canvas, 0, 0, w, h);
    return c.toDataURL('image/jpeg', 0.7);
  };
  const miniThumb = (canvas) => {
    const c = document.createElement('canvas'), h = 120, w = Math.max(1, Math.round(canvas.width * h / canvas.height));
    c.width = w; c.height = h;
    c.getContext('2d').drawImage(canvas, 0, 0, w, h);
    return c.toDataURL('image/jpeg', 0.6);
  };

  function viewScan() {
    document.title = 'Scan pages · Stobite Chords';
    let drafts = [];
    const mine = () => state.route && state.route.name === 'scan';
    main.innerHTML = `
      <header class="topbar lined">
        <a class="btn ghost" href="#/">${icon('x')}<span>Cancel</span></a>
        <div class="tb-title" style="text-align:center"><b>Scan pages</b></div>
        <div class="tb-actions"><span style="width:40px"></span></div>
      </header>
      <div class="content narrow" style="padding-top:16px">
        <section class="card" id="scanStart">
          <h2>Your paper folder</h2>
          <p class="sub" style="font-size:14.5px;margin-bottom:14px">Photograph each page: one song per photo, or a long song over a few. Lay it flat in good light with the title at the top. Then choose all the photos at once.</p>
          <button class="btn primary" id="scanPick">${icon('camera')}Choose photos</button>
          <input type="file" id="scanFiles" accept="image/*,.heic,.heif" multiple hidden>
          <p class="fine" style="margin-top:14px">The words are read on this device. The photos aren't kept, only the text. The first time it downloads the reading tool, so it needs internet. Printed or neat typed pages work best.</p>
        </section>
        <section class="card" id="scanProg" hidden></section>
        <div id="scanReview" hidden></div>
      </div>`;

    const lines = [];
    const paintProg = (done, total, label) => {
      $('#scanProg').hidden = false;
      $('#scanProg').innerHTML = `<h2>Reading your pages</h2>
        <div class="bar"><i style="width:${Math.round((done / total) * 100)}%"></i></div>
        <p class="sub" style="margin:10px 0 0;font-size:14.5px"><b>${esc(label)}</b><br>Keep this screen open. Each page takes a few seconds.</p>
        <ul class="prog-list">${lines.map((l) => `<li class="${l.cls}"><span>${esc(l.name)}</span><em>${esc(l.note)}</em></li>`).join('')}</ul>`;
    };

    $('#scanPick').addEventListener('click', () => $('#scanFiles').click());
    $('#scanFiles').addEventListener('change', async (e) => {
      const files = [...e.target.files].filter((f) => /^image\//.test(f.type) || /\.(jpe?g|png|heic|heif|webp)$/i.test(f.name));
      e.target.value = '';
      if (!files.length) return;
      $('#scanStart').hidden = true;
      requestWake();
      let worker;
      try {
        paintProg(0, files.length, 'Loading the reading tool…');
        await loadScript(TESS_JS);
        worker = await window.Tesseract.createWorker('eng', 1);
        for (let i = 0; i < files.length; i++) {
          if (!mine()) break;
          const f = files[i], row = { name: f.name || `Page ${i + 1}`, note: 'reading…', cls: 'now' };
          lines.push(row);
          paintProg(i, files.length, `Page ${i + 1} of ${files.length}`);
          try {
            const canvas = await prepPhoto(f);
            const page = await readPage(worker, canvas);
            const text = page.text;
            if (text.replace(/\s/g, '').length < 12) { row.note = 'no words found'; row.cls = 'bad'; continue; }
            const d = parseDraft(text);
            drafts.push({ thumb: miniThumb(canvas), big: bigThumb(canvas), title: d.title, first: d.first, artist: '', key: d.key || '', merge: !d.title && drafts.length > 0, text: d.text, intro: page.intro || '', chords: page.chords || 0 }); // no title on the page: probably the next page of the song above
            row.note = (d.title ? `“${d.title}”` : 'continues the song above') + (page.chords ? ` · ${page.chords} chords` : ''); row.cls = 'ok';
          } catch (err) { row.note = 'could not open'; row.cls = 'bad'; }
        }
        paintProg(files.length, files.length, 'Done');
      } catch (err) {
        toast(navigator.onLine ? 'Could not start reading: ' + (err.message || err) : 'The first scan needs internet');
        $('#scanStart').hidden = false; $('#scanProg').hidden = true;
        return;
      } finally {
        try { worker && await worker.terminate(); } catch { /* ignore */ }
        releaseWake();
      }
      if (!mine()) return;
      if (!drafts.length) { toast('No words could be read. Try brighter, flatter, closer photos.'); $('#scanStart').hidden = false; $('#scanProg').hidden = true; return; }
      $('#scanProg').hidden = true;
      renderReview();
    });

    const artistOptions = (cur) => `<option value="">No artist</option>${sortedArtists().map((a) => `<option value="${esc(a.name)}"${normName(a.name) === normName(cur) ? ' selected' : ''}>${esc(a.name)}</option>`).join('')}<option value="__new">＋ Add a new artist…</option>`;
    const keyOptions = (cur) => `<option value=""${cur ? '' : ' selected'}>Not set</option>` + KEYS.map((k) => `<option value="${k}"${k === cur ? ' selected' : ''}>${esc(prettyKey(k))}</option>`).join('');

    function renderReview() {
      const rv = $('#scanReview');
      rv.hidden = false;
      const songsCount = drafts.filter((d, i) => !(d.merge && i > 0)).length;
      rv.innerHTML = `
        <section class="card">
          <h2>Check the songs</h2>
          <p class="sub" style="font-size:14.5px;margin-bottom:12px">${drafts.length} page${drafts.length === 1 ? '' : 's'} read. Fix any titles, choose the artist and key, and correct mistakes in the words. Chord numbers written above the words are read too and shown as [1] [4] before the word they sit over, so check those. Songs added without chords are tagged <b>Needs chords</b>.</p>
          <label class="field">Artist for all of them (optional)<span class="apick"><select id="allArtist">${artistOptions('')}</select></span></label>
        </section>
        ${drafts.map((d, i) => {
          const merged = d.merge && i > 0;
          const dup = !merged && d.title.trim() && songs.some((x) => normName(x.title) === normName(d.title) && (!d.artist || normName(x.artist) === normName(d.artist)));
          return `<section class="card draft" data-i="${i}">
            <div class="draft-h"><button class="dthumb-btn" data-d="zoom" title="Show the whole photo"><img class="dthumb" src="${d.thumb}" alt=""><span>${icon('search')}</span></button><b>Page ${i + 1}</b><span style="flex:1"></span><button class="btn ghost icon-only danger" data-d="rm" title="Leave this page out">${icon('x')}</button></div>
            ${i > 0 ? `<label class="check"><input type="checkbox" data-d="merge"${merged ? ' checked' : ''}> This is the same song as the page above</label>` : ''}
            ${merged ? '' : `<div class="fields" style="margin-top:12px">
              <label class="field full">Title<input data-d="title" value="${esc(d.title)}" placeholder="Song title"></label>
              <label class="field" style="grid-column: span 2">Artist<span class="apick"><select data-d="artist">${artistOptions(d.artist)}</select></span></label>
              <label class="field">Key<select data-d="key">${keyOptions(d.key)}</select></label>
            </div>${dup ? '<p class="warn" style="margin-top:8px">You already have a song with this title.</p>' : ''}`}
            ${d.intro && !merged ? `<label class="field full" style="margin-top:12px">Intro chords<textarea data-d="intro" rows="${Math.min(5, d.intro.split('\n').length + 1)}">${esc(d.intro)}</textarea></label>` : ''}
            <label class="field full" style="margin-top:12px">Words and chords<textarea data-d="text" rows="${merged ? 4 : 8}">${esc(d.text)}</textarea></label>
          </section>`;
        }).join('')}
        <div class="save-bar"><span><b>${songsCount}</b> song${songsCount === 1 ? '' : 's'}</span><button class="btn primary" id="scanSave">${icon('check')}Add to library</button></div>`;
    }

    const rv = $('#scanReview');
    const idx = (el) => +el.closest('.draft').dataset.i;
    rv.addEventListener('input', (e) => {
      const el = e.target, f = el.dataset.d;
      if (f === 'title' || f === 'text' || f === 'intro') drafts[idx(el)][f] = el.value;
    });
    rv.addEventListener('change', (e) => {
      const el = e.target;
      if (el.id === 'allArtist') {
        if (el.value === '__new') { el.value = ''; openArtistEditor(null, (out) => { if (out) { drafts.forEach((d) => { d.artist = out.name; }); renderReview(); } }); return; }
        drafts.forEach((d) => { d.artist = el.value; });
        renderReview();
        return;
      }
      const f = el.dataset.d;
      if (!f) return;
      const d = drafts[idx(el)];
      if (f === 'artist') {
        if (el.value === '__new') { el.value = d.artist; openArtistEditor(null, (out) => { if (out) { d.artist = out.name; renderReview(); } }); return; }
        d.artist = el.value;
      } else if (f === 'key') d.key = el.value;
      else if (f === 'merge') { d.merge = el.checked; renderReview(); }
    });
    rv.addEventListener('click', (e) => {
      const zoom = e.target.closest('[data-d="zoom"]');
      if (zoom) { modal(`<h2>Page ${idx(zoom) + 1}</h2><div class="photo-view"><img src="${drafts[idx(zoom)].big}" alt="The photo of this page"></div><div class="row"><form method="dialog"><button class="btn primary">Close</button></form></div>`, 'photo-modal'); return; }
      const rm = e.target.closest('[data-d="rm"]');
      if (rm) { drafts.splice(idx(rm), 1); if (!drafts.length) { go('#/'); return; } renderReview(); return; }
      if (!e.target.closest('#scanSave')) return;
      const out = [];
      drafts.forEach((d, i) => {
        if (d.merge && i > 0 && out.length) out[out.length - 1].chords += d.chords || 0, out[out.length - 1].text += '\n\n' + (d.first ? d.first + '\n' : '') + d.text.trim();
        else out.push({ title: d.title.trim(), artist: d.artist, key: d.key, text: d.text.trim(), intro: (d.intro || '').trim(), chords: d.chords || 0 });
      });
      const missing = out.findIndex((o) => !o.title);
      if (missing >= 0) {
        const card = $$('.draft', rv).filter((c) => !drafts[+c.dataset.i].merge || +c.dataset.i === 0)[missing];
        toast('Give every song a title first');
        const input = card && card.querySelector('[data-d="title"]');
        if (input) { input.scrollIntoView({ block: 'center' }); input.focus(); }
        return;
      }
      const now = Date.now();
      out.forEach((o, n) => songs.push({
        id: uid(), title: o.title, artist: o.artist, key: o.key || '', tempo: '', time: '4/4', info: '', tags: [],
        chart: (o.intro ? `Intro\n${o.intro}\n\n` : '') + structureScanned(o.text), updated: now + n,
      }));
      ensureArtists();
      saveLibrary();
      toast(`Added ${out.length} song${out.length === 1 ? '' : 's'}.${out.some((o) => !o.chords) ? ' Songs without chords are tagged Needs chords.' : ' Open them to check the chords.'}`);
      go('#/');
    });
  }

  /* ================= misc ================= */
  let toastTimer;
  function toast(msg, actionLabel, action) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.toggle('has-action', !!action);
    if (action) {
      const b = document.createElement('button');
      b.textContent = actionLabel;
      b.addEventListener('click', () => { t.classList.remove('show'); action(); }, { once: true });
      t.append(b);
    }
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), action ? 6000 : 2800);
  }

  /* ---------- chord sheet: tap a chord to see its notes ---------- */
  function openChord(tok, songKey, viewKey) {
    const sp = spellChord(tok, songKey, viewKey);
    if (!sp) return;
    const o = { mode: prefs.mode, part: 'keys', songKey, viewKey };
    modal(`
      <div class="chord-head">
        <div class="chord-big">${chordHTML(tok, o)}</div>
        <div><h2>${esc(sp.name)}${sp.bass ? ` <span class="over">over ${esc(sp.bass.name)}</span>` : ''}</h2><p>${keyInfo(viewKey || songKey) ? 'Key of ' + esc(prettyKey(viewKey || songKey)) : 'No key set yet: shown in C'}</p></div>
      </div>
      ${pianoSVG(sp)}
      <div class="notes">${sp.notes.map((n, i) => `<div class="note-chip${i === 0 ? ' first' : ''}"><b>${esc(n.name)}</b></div>`).join('')}</div>
      ${sp.bass ? `<div class="bass-line"><i></i>Bass plays <b>${esc(sp.bass.name)}</b></div>` : ''}
      <div class="row"><form method="dialog"><button class="btn primary">Done</button></form></div>`, 'sheet');
  }


  // Keep the screen awake while a song is open (phones on a music stand).
  async function requestWake() {
    try { if ('wakeLock' in navigator && !state.wake) state.wake = await navigator.wakeLock.request('screen'); } catch { /* not allowed */ }
  }
  function releaseWake() { try { state.wake?.release(); } catch { /* ignore */ } state.wake = null; }
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && state.route && /^(song|sing)$/.test(state.route.name)) { state.wake = null; requestWake(); }
  });

  // No accidental zooming while playing (iOS ignores the viewport setting, so block the gestures too).
  for (const ev of ['gesturestart', 'gesturechange', 'gestureend']) document.addEventListener(ev, (e) => e.preventDefault(), { passive: false });
  document.addEventListener('touchmove', (e) => { if (e.touches.length > 1) e.preventDefault(); }, { passive: false });
  // Double-tap zoom: iPhones still zoom on a quick second tap on text, so cancel that second tap
  // unless it lands on a button or field (so tapping A+ twice quickly still works).
  let lastTap = 0;
  document.addEventListener('touchend', (e) => {
    const now = Date.now();
    const onControl = e.target.closest && e.target.closest('button, a, input, textarea, select, label, .ch, .db, .sing-in .chart');
    if (now - lastTap < 350 && !onControl && e.touches.length === 0) e.preventDefault();
    lastTap = now;
  }, { passive: false });
  document.addEventListener('dblclick', (e) => e.preventDefault(), { passive: false });
  // Safety net (iPad Safari can still zoom): if the page ever ends up zoomed, snap it straight back.
  const vpMeta = document.querySelector('meta[name="viewport"]');
  const vpBase = vpMeta && vpMeta.content;
  let unzooming = false;
  window.visualViewport?.addEventListener('resize', () => {
    if (!vpMeta || unzooming || window.visualViewport.scale <= 1.01) return;
    unzooming = true;
    vpMeta.content = vpBase.replace('initial-scale=1', 'initial-scale=1.0001'); // changing it makes Safari re-apply the scale
    requestAnimationFrame(() => setTimeout(() => { vpMeta.content = vpBase; unzooming = false; }, 60));
  });

  if (location.hostname === 'localhost') window.__test = { sync, state, renderAudit, openSongHistory }; // test aid, local only
  window.addEventListener('hashchange', route);
  ensureArtists();
  route();
  if (team) startSync();

  if ('serviceWorker' in navigator && canLink()) navigator.serviceWorker.register('sw.js').catch(() => {});
})();
