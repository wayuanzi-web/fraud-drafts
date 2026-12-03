(function () {
  const A = window.FraudApp;
  if (!A) return;
  const KEY = 'fraudDrafts.acct';
  const $ = (id) => document.getElementById(id);
  const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  let avail = null, me = null, msg = '';
  const saved = () => { try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { return null; } };
  const keep = (x) => { try { if (x) localStorage.setItem(KEY, JSON.stringify(x)); else localStorage.removeItem(KEY); } catch (e) {} };
  async function api(body) {
    const r = await fetch('api/account', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
    let j = {};
    try { j = await r.json(); } catch (e) {}
    return j;
  }
  function label() { $('acctBtn').textContent = me ? (me.name || me.id) : '帳號'; }
  function draw() {
    const box = $('acctBody');
    if (avail === false) { box.innerHTML = '<p>帳號功能暫不提供。不用帳號也可以照常使用全部功能。</p>'; return; }
    if (avail === null) { box.innerHTML = '<p>連線中…</p>'; return; }
    const m = msg ? `<p class="amsg">${esc(msg)}</p>` : '';
    if (me) {
      box.innerHTML = `<p>已登入：<b>${esc(me.id)}</b>${me.name ? '（' + esc(me.name) + '）' : ''}</p>
        <label>單位 <input id="aUnit" value="${esc(me.unit)}" placeholder="例：屏東地檢" maxlength="30"></label>
        <label>名稱 <input id="aName" value="${esc(me.name)}" maxlength="30"></label>
        <p class="hint">「儲存為我的使用習慣」會記住：書類、角色、犯罪時間、單位、勾選的段落、附表範本設定、字的大小。不會存任何姓名、日期、金額。</p>
        <div class="arow"><button type="button" id="aSave">儲存為我的使用習慣</button><button type="button" class="ghost" id="aOut">登出</button></div>${m}`;
      $('aSave').onclick = async () => {
        const j = await api({ op: 'save', token: saved().token, prefs: A.getPrefs(), unit: $('aUnit').value, name: $('aName').value });
        if (j.ok) { me = j.profile; A.applyUnit(me.unit); msg = '已儲存。下次打開網站會自動套用。'; } else msg = j.error || '儲存失敗';
        label(); draw();
      };
      $('aOut').onclick = async () => { const s = saved(); if (s) await api({ op: 'logout', token: s.token }); keep(null); me = null; msg = '已登出。'; label(); draw(); };
      return;
    }
    box.innerHTML = `<p class="hint">不登入也能照常使用。登入只是為了記住你的使用習慣（勾選、單位等），不存任何書類內容。</p>
      <label>帳號 <input id="aId" maxlength="20" placeholder="英文或數字 3～20 字" autocomplete="username"></label>
      <label>密碼 <input id="aPin" type="password" maxlength="4" placeholder="4 個字" autocomplete="current-password"></label>
      <details><summary>第一次用：註冊（可填單位、名稱）</summary>
        <label>單位 <input id="aUnit" maxlength="30" placeholder="例：屏東地檢（選填）"></label>
        <label>名稱 <input id="aName" maxlength="30" placeholder="選填"></label>
        <div class="arow"><button type="button" id="aReg">註冊</button></div>
      </details>
      <div class="arow"><button type="button" id="aIn">登入</button></div>${m}`;
    const done = (j) => { if (j.ok) { keep({ id: j.profile.id, token: j.token }); me = j.profile; A.applyPrefs(me); msg = ''; } else msg = j.error || '失敗'; label(); draw(); };
    $('aIn').onclick = async () => done(await api({ op: 'login', id: $('aId').value.trim(), pin: $('aPin').value }));
    $('aReg').onclick = async () => done(await api({ op: 'register', id: $('aId').value.trim(), pin: $('aPin').value, unit: $('aUnit').value, name: $('aName').value }));
  }
  $('acctBtn').onclick = () => { msg = ''; draw(); $('acct').showModal(); };
  $('acctClose').onclick = () => $('acct').close();
  (async () => {
    try { const r = await fetch('api/account', { cache: 'no-store' }); avail = r.ok && !!(await r.json()).ok; } catch (e) { avail = false; }
    if (!avail) { label(); return; }
    const s = saved();
    if (s && s.token) {
      const j = await api({ op: 'me', token: s.token });
      if (j.ok) { me = j.profile; A.applyPrefs(me); } else if (/重新登入/.test(j.error || '')) keep(null);
    }
    label();
  })();
})();
