/**
 * Wedding site backend — Google Apps Script bound to ONE Google Sheet.
 *
 * Setup
 *  1. Create a Google Sheet → Extensions → Apps Script → replace Code.gs with this file.
 *  2. Deploy → New deployment → "Web app" · Execute as: Me · Who has access: Anyone.
 *  3. Copy the /exec URL into js/config.js → rsvp.endpoint.
 *  4. After editing this file: Deploy → Manage deployments → edit → Version: New version.
 *
 * Tabs are created automatically on first use:
 *   RSVPs, Blessings, Questions, Tug, Letters, Sangeeth, Quiz, Predictions, Guests
 *
 * Moderation
 *   Blessings / RSVPs: type "no" in the Show column to hide a message from the wall.
 *   Questions: type your reply in the Answer column — only answered questions appear on the site.
 *   Guests: paste the bulk list from the Studio "Links" tab (Name, Code, Link). Codes listed here
 *           let the tug-of-war, quiz and predictions count one entry per invited guest.
 *
 * Tug-of-war: ONE vote per person. Each guest (invite code, or device if no code) has one row;
 * switching side just updates that row. Totals = number of people on each side.
 */
const CFG = {
  TUG_CLOSES: '2027-02-11T06:00:00+05:30',   // keep in sync with config.js → tug.closes
  COUNT_NO_CODE: true,      // false = only guests whose invite code is in the Guests tab are counted
};

const TABS = {
  RSVPs:       ['Timestamp', 'name', 'phone', 'city', 'attending', 'guests', 'days', 'excited', 'message', 'invitedAs', 'side', 'theme', 'lang', 'g', 'device', 'Show'],
  Blessings:   ['Timestamp', 'name', 'message', 'kind', 'g', 'device', 'Show'],
  Questions:   ['Timestamp', 'question', 'nick', 'Answer', 'g', 'device'],
  Tug:         ['key', 'side', 'invited', 'updated', 'g', 'device'],
  Letters:     ['Timestamp', 'name', 'letter', 'g', 'device'],
  Sangeeth:    ['Timestamp', 'song', 'forWhom', 'note', 'perform', 'name', 'g', 'device'],
  Quiz:        ['key', 'name', 'score', 'total', 'grp', 'updated'],
  Predictions: ['key', 'qi', 'choice', 'updated'],
  Guests:      ['Name', 'Code', 'Link'],
};

/* ---------------- helpers ---------------- */
function sheet_(name) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(name);
  if (!sh) { sh = ss.insertSheet(name); sh.appendRow(TABS[name]); sh.setFrozenRows(1); }
  return sh;
}
function rows_(name) {
  const v = sheet_(name).getDataRange().getValues();
  const head = v.shift();
  return v.map(r => Object.fromEntries(head.map((h, i) => [h, r[i]])));
}
function clean_(v, max) {
  let s = String(v == null ? '' : v).trim().slice(0, max || 500);
  if (/^[=+\-@]/.test(s)) s = "'" + s;          // block formula injection
  return s;
}
function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function append_(name, p, fields) { sheet_(name).appendRow([new Date()].concat(fields.map(f => clean_(p[f], f === 'letter' ? 1500 : 500)))); }
function validCode_(code) {
  if (!code) return false;
  const cache = CacheService.getScriptCache();
  let list = cache.get('codes');
  if (!list) { list = rows_('Guests').map(r => String(r.Code).trim()).join(','); cache.put('codes', list, 600); }
  return list.split(',').indexOf(code) >= 0;
}
function key_(p) { return validCode_(p.g) ? 'g:' + p.g : 'd:' + clean_(p.device, 40); }
/** Insert or replace a row whose first column equals key. */
function upsert_(name, key, values) {
  const sh = sheet_(name);
  const found = sh.getRange('A:A').createTextFinder(key).matchEntireCell(true).findNext();
  if (found) sh.getRange(found.getRow(), 1, 1, values.length).setValues([values]);
  else sh.appendRow(values);
}

/* ---------------- POST ---------------- */
function doPost(e) {
  const p = (e && e.parameter) || {};
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    switch (p.type) {
      case 'rsvp':     append_('RSVPs', p, TABS.RSVPs.slice(1, -1)); break;   // last column "Show" left blank
      case 'blessing': append_('Blessings', p, ['name', 'message', 'kind', 'g', 'device']); break;
      case 'question': sheet_('Questions').appendRow([new Date(), clean_(p.question, 300), clean_(p.nick, 40), '', clean_(p.g), clean_(p.device)]); break;
      case 'letter':   append_('Letters', p, ['name', 'letter', 'g', 'device']); break;
      case 'sangeeth': append_('Sangeeth', p, ['song', 'forWhom', 'note', 'perform', 'name', 'g', 'device']); break;
      case 'tug':      tug_(p); break;
      case 'quiz':     upsert_('Quiz', key_(p), [key_(p), clean_(p.name, 40), Number(p.score) || 0, Number(p.total) || 0, clean_(p.grp, 30), new Date()]); break;
      case 'predict':  upsert_('Predictions', key_(p) + '#' + Number(p.qi), [key_(p) + '#' + Number(p.qi), Number(p.qi), Number(p.choice), new Date()]); break;
    }
    return json_({ ok: true });
  } finally {
    lock.releaseLock();
  }
}

function tug_(p) {
  if (new Date() > new Date(CFG.TUG_CLOSES)) return;
  const side = p.side === 'groom' ? 'groom' : p.side === 'bride' ? 'bride' : null;
  if (!side) return;
  const key = key_(p), invited = key.indexOf('g:') === 0 ? 'yes' : 'no';
  // One row per person: a second vote from the same guest/device replaces the first.
  upsert_('Tug', key, [key, side, invited, new Date(), clean_(p.g), clean_(p.device, 40)]);
  CacheService.getScriptCache().remove('tug');
}

/* ---------------- GET ---------------- */
function doGet(e) {
  const p = (e && e.parameter) || {};
  switch (p.action) {
    case 'wishes': {
      const fromR = rows_('RSVPs').filter(r => r.message && String(r.Show).toLowerCase() !== 'no').map(r => ({ name: r.name, message: r.message, kind: 'blessing', t: r.Timestamp }));
      const fromB = rows_('Blessings').filter(r => r.message && String(r.Show).toLowerCase() !== 'no').map(r => ({ name: r.name, message: r.message, kind: r.kind || 'blessing', t: r.Timestamp }));
      return json_(fromR.concat(fromB).sort((a, b) => new Date(b.t) - new Date(a.t)).slice(0, 60).map(({ t, ...w }) => w));
    }
    case 'answers':
      return json_(rows_('Questions').filter(r => String(r.Answer).trim()).reverse().slice(0, 40).map(r => ({ q: r.question, a: r.Answer, by: r.nick || 'Anonymous' })));
    case 'tug': {
      const cache = CacheService.getScriptCache(), hit = cache.get('tug');
      if (hit) return json_(JSON.parse(hit));
      const t = { bride: 0, groom: 0 };
      rows_('Tug').forEach(r => {
        if ((r.side === 'bride' || r.side === 'groom') && (CFG.COUNT_NO_CODE || r.invited === 'yes')) t[r.side]++;
      });
      cache.put('tug', JSON.stringify(t), 5);
      return json_(t);
    }
    case 'sangeeth': {
      const songs = {}; let perf = 0;
      rows_('Sangeeth').forEach(r => { const s = String(r.song).trim(); if (s) songs[s] = (songs[s] || 0) + 1; if (r.perform === 'yes') perf++; });
      const top = Object.keys(songs).map(s => ({ song: s, n: songs[s] })).sort((a, b) => b.n - a.n).slice(0, 5);
      return json_({ top: top, performers: perf });
    }
    case 'capsule':
      return json_({ count: Math.max(0, sheet_('Letters').getLastRow() - 1) });
    case 'cities': {
      const c = {};
      rows_('RSVPs').forEach(r => { const city = String(r.city || '').trim(); if (city && r.attending === 'Yes') c[city] = (c[city] || 0) + (Number(r.guests) || 1); });
      return json_(c);
    }
    case 'predictions': {
      const out = [];
      rows_('Predictions').forEach(r => { const q = Number(r.qi), ch = Number(r.choice); out[q] = out[q] || []; out[q][ch] = (out[q][ch] || 0) + 1; });
      return json_(out.map(a => Array.from({ length: Math.max(a ? a.length : 0, 4) }, (_, i) => (a && a[i]) || 0)));
    }
    case 'quiz':
      return json_(rows_('Quiz').filter(r => !p.grp || r.grp === p.grp).sort((a, b) => b.score - a.score).slice(0, 10).map(r => ({ name: r.name, score: r.score })));
  }
  return json_({ ok: true });
}
