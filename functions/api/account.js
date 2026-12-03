const ITER = 100000;
const LOCK_N = 5, LOCK_SEC = 15 * 60;
const TOKEN_SEC = 180 * 24 * 3600;
const ID_RE = /^[A-Za-z0-9]{3,20}$/;
const PREF_KEYS = ['doc', 'role', 'seg', 'zoom', 'tpl', 'opt'];
const RADIO_VALS = ['犯罪所得沒收', '未獲報酬不聲請沒收'];
const IP_FAIL_MAX = 30, IP_REG_MAX = 10, IP_SEC = 3600;
const json = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });
const hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
const rand = (n) => hex(crypto.getRandomValues(new Uint8Array(n)));
const short = (x, n) => String(x == null ? '' : x).replace(/[\u0000-\u001f]/g, '').trim().slice(0, n);
async function pbkdf2(pin, salt, iter = ITER) {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(pin), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: new TextEncoder().encode(salt), iterations: iter }, key, 256);
  return hex(bits);
}
function same(a, b) {
  if (a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}
const pinOk = (pin) => typeof pin === 'string' && [...pin].length === 4 && !/[\u0000-\u001f]/.test(pin);
function cleanPrefs(p) {
  const o = {};
  if (!p || typeof p !== 'object') return o;
  for (const k of PREF_KEYS) {
    if (!(k in p)) continue;
    const v = p[k];
    if (k === 'opt') {
      if (!v || typeof v !== 'object') continue;
      const opt = {};
      Object.keys(v).slice(0, 80).forEach((name) => {
        const val = v[name];
        if (typeof name !== 'string' || name.length > 24 || /[0-9０-９@]/.test(name)) return;
        if (typeof val === 'boolean') opt[name] = val;
        else if (/^radio:/.test(name) && RADIO_VALS.includes(val)) opt[name] = val;
      });
      o.opt = opt;
    } else if (k === 'zoom') { if (typeof v === 'number' && v >= 0.3 && v <= 2) o.zoom = v; }
    else if (k === 'tpl') o.tpl = v !== false;
    else if (typeof v === 'string' && /^[\w-]{1,30}$/.test(v)) o[k] = v;
  }
  return JSON.stringify(o).length <= 4096 ? o : {};
}
const profile = (id, u) => ({ id, unit: u.unit || '', name: u.name || '', prefs: u.prefs || {} });
async function newToken(KV, id) {
  const t = rand(24);
  await KV.put('t:' + t, id, { expirationTtl: TOKEN_SEC });
  return t;
}
async function byToken(KV, token) {
  if (typeof token !== 'string' || !/^[0-9a-f]{48}$/.test(token)) return null;
  const id = await KV.get('t:' + token);
  if (!id) return null;
  const u = await KV.get('u:' + id, 'json');
  return u ? { id, u } : null;
}
async function ipKey(request, kind) {
  const ip = (request.headers.get('cf-connecting-ip') || request.headers.get('x-forwarded-for') || 'local').split(',')[0].trim();
  const h = hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode('fraud-drafts:' + ip)));
  return 'ip:' + kind + ':' + h.slice(0, 32);
}
async function ipCount(KV, key) { return +((await KV.get(key)) || 0); }
async function ipBump(KV, key) { await KV.put(key, String((await ipCount(KV, key)) + 1), { expirationTtl: IP_SEC }); }
export async function onRequestGet({ env }) {
  return json({ ok: !!(env && env.FRAUD_KV) });
}
export async function onRequestPost({ request, env }) {
  const KV = env && env.FRAUD_KV;
  if (!KV) return json({ ok: false, error: '帳號功能暫不提供' }, 503);
  let b;
  try { b = await request.json(); } catch (e) { return json({ ok: false, error: '資料格式錯誤' }, 400); }
  if (!b || typeof b !== 'object') return json({ ok: false, error: '資料格式錯誤' }, 400);
  const op = b.op;
  if (op === 'register') {
    if (!ID_RE.test(b.id || '')) return json({ ok: false, error: '帳號請用英文字母或數字 3～20 字' }, 400);
    if (!pinOk(b.pin)) return json({ ok: false, error: '密碼請剛好 4 個字' }, 400);
    const rk = await ipKey(request, 'reg');
    if ((await ipCount(KV, rk)) >= IP_REG_MAX) return json({ ok: false, error: '註冊太多次，請 1 小時後再試' }, 429);
    const id = b.id.toLowerCase();
    if (await KV.get('u:' + id)) return json({ ok: false, error: '這個帳號已有人使用，請換一個' }, 409);
    const salt = rand(16);
    const u = { salt, iter: ITER, hash: await pbkdf2(b.pin, salt), unit: short(b.unit, 30), name: short(b.name, 30), prefs: {}, created: Date.now(), updated: Date.now() };
    await KV.put('u:' + id, JSON.stringify(u));
    await ipBump(KV, rk);
    return json({ ok: true, token: await newToken(KV, id), profile: profile(id, u) });
  }
  if (op === 'login') {
    const id = String(b.id || '').toLowerCase();
    const FAIL = '帳號或密碼不對';
    if (!ID_RE.test(id) || !pinOk(b.pin)) return json({ ok: false, error: FAIL }, 401);
    const fk = await ipKey(request, 'fail');
    if ((await ipCount(KV, fk)) >= IP_FAIL_MAX) return json({ ok: false, error: '錯太多次，請 1 小時後再試' }, 429);
    const f = (await KV.get('f:' + id, 'json')) || { n: 0, until: 0 };
    if (f.until > Date.now()) return json({ ok: false, error: '錯太多次，請 ' + Math.ceil((f.until - Date.now()) / 60000) + ' 分鐘後再試' }, 429);
    const u = await KV.get('u:' + id, 'json');
    const good = u && same(await pbkdf2(b.pin, u.salt, u.iter || ITER), u.hash);
    if (!good) {
      const n = (f.until && f.until <= Date.now() ? 0 : f.n) + 1;
      const rec = n >= LOCK_N ? { n: 0, until: Date.now() + LOCK_SEC * 1000 } : { n, until: 0 };
      await KV.put('f:' + id, JSON.stringify(rec), { expirationTtl: LOCK_SEC + 60 });
      await ipBump(KV, fk);
      return json({ ok: false, error: n >= LOCK_N ? '錯太多次，請 15 分鐘後再試' : FAIL }, n >= LOCK_N ? 429 : 401);
    }
    if (f.n) await KV.delete('f:' + id);
    return json({ ok: true, token: await newToken(KV, id), profile: profile(id, u) });
  }
  const who = await byToken(KV, b.token);
  if (!who) return json({ ok: false, error: '請重新登入' }, 401);
  if (op === 'me') {
    await KV.put('t:' + b.token, who.id, { expirationTtl: TOKEN_SEC });
    return json({ ok: true, profile: profile(who.id, who.u) });
  }
  if (op === 'save') {
    const u = who.u;
    if ('prefs' in b) u.prefs = cleanPrefs(b.prefs);
    if ('unit' in b) u.unit = short(b.unit, 30);
    if ('name' in b) u.name = short(b.name, 30);
    u.updated = Date.now();
    await KV.put('u:' + who.id, JSON.stringify(u));
    return json({ ok: true, profile: profile(who.id, u) });
  }
  if (op === 'logout') {
    await KV.delete('t:' + b.token);
    return json({ ok: true });
  }
  return json({ ok: false, error: '不明的操作' }, 400);
}
