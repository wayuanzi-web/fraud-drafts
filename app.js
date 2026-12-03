(function () {
  'use strict';
  const D = window.FRAUD_DRAFTS;
  const $ = (id) => document.getElementById(id);
  const SEGS = [
    { id: 'S1', label: '～112.5.25', p: 'P0',
      laws: ['刑法第339條之4第1項第1至3款（第4款尚未增訂）', '洗錢防制法（107年版）第14條；第16條第2項「偵查或審判中」自白減輕', '詐欺犯罪危害防制條例第43、44條：不適用（不溯及）', '組織犯罪防制條例第8條：修正前（112.5.26 修正）', '交付帳戶：尚無獨立刑責，只能論幫助犯'],
      cmp: '要比較：條例第46、47條（無規定／113版／115版）；洗錢三版整體比較（含舊法第14條第3項科刑上限）；組織犯罪條例第8條。',
      warn: { deepfake: '第339條之4第1項第4款（電腦合成影音）112.6.2 才增訂，例稿已拿掉第4款；事實如有電腦合成情節，不能論第4款。', overseas: '條例第44條不溯及，請刪。', minor: '條例第44條第1項第3款 115.1.23 才增訂，請刪。', account22: '112.6.15 以前無正當理由交付帳戶不罰（第15條之2 於 112.6.16 施行）。' } },
    { id: 'S2', label: '112.5.26～6.1', p: 'P0',
      laws: ['刑法第339條之4第1項第1至3款（第4款尚未增訂）', '洗錢防制法（107年版）第14條；自白「偵查或審判中」', '詐欺犯罪危害防制條例第43、44條：不適用（不溯及）', '組織犯罪防制條例第8條：修正後（偵查及歷次審判中均自白）', '交付帳戶：尚無獨立刑責，只能論幫助犯'],
      cmp: '要比較：條例第46、47條；洗錢三版整體比較。組織犯罪條例不用比較。',
      warn: { deepfake: '第339條之4第1項第4款（電腦合成影音）112.6.2 才增訂，例稿已拿掉第4款；事實如有電腦合成情節，不能論第4款。', overseas: '條例第44條不溯及，請刪。', minor: '條例第44條第1項第3款 115.1.23 才增訂，請刪。', account22: '112.6.15 以前無正當理由交付帳戶不罰。' } },
    { id: 'S3', label: '112.6.2～6.15', p: 'P0',
      laws: ['刑法第339條之4第1項第1至4款', '洗錢防制法（107年版）第14條；自白「偵查或審判中」', '詐欺犯罪危害防制條例第43、44條：不適用（不溯及）', '組織犯罪防制條例第8條：修正後', '交付帳戶：尚無獨立刑責，只能論幫助犯'],
      cmp: '要比較：條例第46、47條；洗錢三版整體比較。',
      warn: { overseas: '條例第44條不溯及，請刪。', minor: '條例第44條第1項第3款 115.1.23 才增訂，請刪。', account22: '112.6.15 以前無正當理由交付帳戶不罰。' } },
    { id: 'S4', label: '112.6.16～113.8.1', p: 'P0',
      laws: ['刑法第339條之4第1項第1至4款', '洗錢防制法（112年版）第14條；第16條第2項「偵查及歷次審判中均自白」', '無正當理由交付帳戶：洗錢防制法第15條之2（113.8.2 條次改為第22條，內容相同）', '詐欺犯罪危害防制條例第43、44條：不適用（不溯及）', '組織犯罪防制條例第8條：修正後'],
      cmp: '要比較：條例第46、47條三方比較；洗錢 112 版對 113 版整體比較。',
      warn: { overseas: '條例第44條不溯及，請刪。', minor: '條例第44條第1項第3款 115.1.23 才增訂，請刪。' } },
    { id: 'S5', label: '113.8.2～115.1.22', p: 'P1',
      laws: ['刑法第339條之4第1項第1至4款', '詐欺犯罪危害防制條例（113年版）：第43條 500萬元／1億元；第44條第1項第1、2款；第47條偵查及歷次審判均自白、有所得繳交者減輕', '洗錢防制法（113年版）第19條；第23條第3項', '無正當理由交付帳戶：洗錢防制法第22條', '組織犯罪防制條例第8條：修正後'],
      cmp: '要比較：條例 113 版對 115 版整體比較（通常 113 版有利，法條寫「修正前」）；洗錢不用比較。',
      warn: { minor: '條例第44條第1項第3款 115.1.23 才增訂，請刪。' } },
    { id: 'S6', label: '115.1.23～', p: 'P2',
      laws: ['刑法第339條之4第1項第1至4款', '詐欺犯罪危害防制條例（115年版）：第43條 100萬／1千萬／1億元三級；第44條第1項第1至3款；第46、47條偵查中首次自白起6個月內付清調解或和解金額，得減輕', '洗錢防制法（113年版）第19條；第23條第3項', '無正當理由交付帳戶：洗錢防制法第22條', '組織犯罪防制條例第8條：修正後'],
      cmp: '不用比較新舊法。',
      warn: {} },
  ];
  const NOTE_ALL = '106.6.28 以前的洗錢行為（96年版第11條）請人工確認。跨越分界日的，以行為終了日為準。';
  const st = { doc: D.docs[0].id, role: null, seg: 'S6', table: null, opt: {}, ch: {}, unit: '基隆', method: '', npOff: {}, npSel: ['', '', ''], nosummon: false, zoom: 0.75, tpl: true };
  try { const o = JSON.parse(localStorage.getItem('fraudDrafts.sel') || '{}'); ['doc', 'role', 'seg', 'unit', 'unitName', 'myUnit', 'zoom', 'tpl', 'layers'].forEach((k) => { if (o[k] != null) st[k] = o[k]; }); } catch (e) {}
  st.zoom = Math.min(1.4, Math.max(0.5, +st.zoom || 0.85));
  st.opt = st.opt || {}; st.ch = st.ch || {};
  const DOCS = ['indict', 'nonpros', 'summary', 'defer'].map((id) => D.docs.find((d) => d.id === id)).filter((d) => d && (D.showAll || ['indict', 'nonpros'].includes(d.id)));
  if (!DOCS.find((x) => x.id === st.doc)) st.doc = DOCS[0].id;
  const VERSION = 'v1.01';
  if (!SEGS.find((x) => x.id === st.seg)) st.seg = 'S6';
  const UNITS = {
    基隆: { office: '臺灣基隆地方檢察署', court: '臺灣基隆地方法院', courtSimple: '臺灣基隆地方法院基隆簡易庭' },
    新竹: { office: '臺灣新竹地方檢察署', court: '臺灣新竹地方法院', courtSimple: '臺灣新竹地方法院' },
  };
  st.unitName = st.unitName || '';
  if (st.unit === '其他') st.unit = unitNorm(st.unitName) || '基隆';
  if (!st.unit || !unitNorm(st.unit)) st.unit = '基隆';
  st.myUnit = UNITS[st.myUnit] ? '' : unitNorm(st.myUnit || (UNITS[st.unit] ? '' : st.unit));
  function unitNorm(x) { return String(x || '').replace(/台/g, '臺').replace(/\s/g, '').replace(/^(臺灣|福建)/, '').replace(/(地方)?(檢察署|地檢署|法院|地院|地檢).*$/, '').replace(/[^\u4e00-\u9fff]/g, '').slice(0, 4); }
  const unitDef = (u) => {
    if (UNITS[u]) return UNITS[u];
    const n = unitNorm(u) || '基隆';
    if (UNITS[n]) return UNITS[n];
    const pre = /^(金門|連江)$/.test(n) ? '福建' : '臺灣';
    return { office: pre + n + '地方檢察署', court: pre + n + '地方法院', courtSimple: pre + n + '地方法院' };
  };
  const SRC_COURT = '臺灣基隆地方法院';
  const HF_KEY = 'fraudDrafts.hf:';
  const hfDef = () => { const u = unitDef(st.unit); return Object.assign({}, HF_BASE, { office: u.office, court: u.court, courtSimple: u.courtSimple }); };
  const HF_BASE = {
    cause: '',
    caseNo: '　年度偵字第　　號',
    victim: '　　告　訴　人　乙○○　住居所詳卷',
    party: '　　被　　　告　甲○○　男　○歲（民國○年○月○日生）\n　　　　　　　　住○○市○○區○○路○○號\n　　　　　　　　國民身分證統一編號：【　】號',
    foot: '中　　華　　民　　國　　　　年　　　　月　　　　日\n檢　察　官',
    second: '',
    clerk: '',
    lawHead: '所犯法條',
    blank: '○',
  };
  let hf;
  function loadHF() { hf = hfDef(); try { Object.assign(hf, JSON.parse(localStorage.getItem(HF_KEY + st.unit) || '{}')); } catch (e) {} if (hf.blank === '○○') hf.blank = '○';
    hf.foot = hf.foot.replace(/(檢[　 ]*察[　 ]*官)[　 ]*○+$/, '$1');
    if (hf.second === '○○○') hf.second = '';
    if (!String(hf.office || '').trim()) hf.office = hfDef().office;
    if (!String(hf.court || '').trim()) hf.court = hfDef().court;
    if (hf.clerk === '本件正本證明與原本無異\n中　　華　　民　　國　　　　年　　　　月　　　　日\n書　記　官　○○○') hf.clerk = '';
  }
  loadHF();
  const FOOT_AFTER = ['致送', '處分理由', '緩起訴理由'];
  function headText() {
    const d = D.docs.find((x) => x.id === st.doc);
    const lines = [], hk = [];
    const add = (t, k) => t.split('\n').forEach((l) => { lines.push(l); hk.push(k); });
    if (hf.cause.trim()) add(hf.cause, 'text');
    add(hf.office + '檢察官' + d.name, 'title');
    if (hf.caseNo.trim()) add(hf.caseNo, 'case');
    const P = people();
    if (['nonpros', 'defer'].includes(st.doc) && hf.victim.trim()) P.sued.forEach((v, i) => add(hf.victim.replace(/^([　 ]*)(告[　 ]*訴[　 ]*人)([　 ]*)\S+/, (m0, a, lab, b) => a + (i ? '\u0002' : '') + lab + b + v.name), 'party'));
    if (hf.party.trim()) P.defs.forEach((nm) => add(hf.party.replace(/^([　 ]*被[　 ]*告[　 ]*)\S+/, '$1' + nm), 'party'));
    return { text: lines.join('\n'), title: hk.indexOf('title'), hk };
  }
  const courtFix = (t) => (hf.court && hf.court !== SRC_COURT ? t.split(SRC_COURT).join(hf.court) : t);
  const roles = () => D.roles[st.doc];
  const seg = () => SEGS.find((x) => x.id === st.seg);
  let FILL = {};
  const E = window.Fraud, R = window.FraudRules, MK = window.FraudMarkup, PRL = window.FraudPeople;
  const PPL = { nd: 1, defs: ['', '', '', '', ''], vics: [{ name: '', sue: true }], date: '' };
  const COND = { amts: [''], cnt: [1], cnt2: [1], gain: '', attempt: false, aggr: {} };
  const ROLE_TOP = { indict: ['help_account', 'face', 'runner', 'leader'], nonpros: ['help_account', 'help_phone', 'runner', 'account_withdraw'] };
  const AGGR_UI = [
    ['official', '冒用政府機關或公務員名義'], ['online', '以網路等傳播工具對公眾散布'], ['deepfake', '電腦合成不實影像、聲音'],
    ['overseas', '境外設備對境內犯罪'], ['minor', '利用或與未滿18歲、滿80歲、外籍人士共同犯罪'],
  ];
  const parseAmt = (x) => {
    const s = String(x || '').replace(/[,，\s元]/g, '').replace(/新臺幣|台幣|臺幣/g, '');
    const m = /^(\d+(?:\.\d+)?)(億|萬)?$/.exec(s);
    return m ? Math.round(+m[1] * (m[2] === '億' ? 1e8 : m[2] === '萬' ? 1e4 : 1)) : 0;
  };
  const curRole = () => roles().find((x) => x.id === st.role) || {};
  const condGang = () => ['gang', 'leader'].includes(curRole().kind);
  const ER = () => E.ROLES.find((x) => x.id === st.role) || {};
  const canAttempt = () => st.doc !== 'nonpros' && ((ER().kind === 'help' && !ER().phone) || ['face', 'coin'].includes(st.role));
  const aggrOk = (k) => !(k === 'deepfake' && seg().warn.deepfake) && !(k === 'overseas' && seg().p === 'P0') && !(k === 'minor' && seg().p !== 'P2');
  const amtList = () => PPL.vics.map((v, i) => parseAmt(COND.amts[i]));
  const condAggr = () => (condGang() ? Object.fromEntries(AGGR_UI.map(([k]) => [k, !!COND.aggr[k] && aggrOk(k)]).filter(([, v]) => v)) : {});
  const attemptOn = () => COND.attempt && canAttempt();
  const condActive = () => !!(R && st.doc === 'indict' && condGang() && amtList().some((x) => x > 0));
  const condJudge = () => R.judge({ period: seg().p, kind: curRole().kind, roleId: st.role, amounts: amtList(), attempt: attemptOn(), aggr: condAggr() });
  const people = () => PRL.people({ defs: PPL.defs.slice(0, PPL.nd), vics: PPL.vics });
  const methods = () => (E.METHOD_BY_ROLE[st.role] || []).map((id) => E.METHODS.find((m) => m.id === id));
  const npList = () => E.NONPROS.filter((x) => x.kinds.includes(ER().kind) && x.id !== 'nosummon' && !(x.noPhone && ER().phone) && !(x.roles && !x.roles.includes(st.role)));
  const npRanked = () => { const l = npList().map((x) => x.id); const t = ((E.NP_RANK || {})[ER().kind] || []).filter((x) => l.includes(x)); return t.concat(l.filter((x) => !t.includes(x))); };
  const npTop5 = () => npRanked().slice(0, 5);
  const npRest = () => npRanked().slice(5);
  const npPicked = () => { const r = npRest(); const a = npTop5().filter((x) => !st.npOff[x]); st.npSel.slice(0, Math.min(3, r.length)).forEach((x) => { if (r.includes(x) && !a.includes(x)) a.push(x); }); return a; };
  const layName = () => ({ multi: '第二層', runner: '提領', collector: '提領', book: '領取' })[ER().cols || ''] || '';
  const npName = (id) => (npList().find((x) => x.id === id) || {}).name || id;
  const curMethod = () => { const l = methods().map((m) => m.id); return l.includes(st.method) ? st.method : l[0] || ''; };
  let dCache = { k: null, d: null, J: null };
  function draft() {
    const J = condActive() ? condJudge() : null;
    const k = JSON.stringify([st.opt, st.doc, st.role, seg().p, PPL.nd, PPL.defs.slice(0, PPL.nd), PPL.vics, PPL.date, curMethod(), npPicked(), st.nosummon, amtList(), condAggr(), attemptOn(), COND.cnt, COND.cnt2, st.tpl, st.layers]);
    if (dCache.k === k) return dCache.d;
    const top = J ? J.art43 : '';
    const got = J ? J.victims.filter((v) => v.amt > 0) : [];
    const nos = got.filter((v) => top && v.tier === top).map((v) => v.no);
    const fixed = (s) => {
      s.defs = PPL.defs.slice(0, PPL.nd);
      s.vics = PPL.vics.map((v) => ({ name: v.name, sue: v.sue }));
      s.method = curMethod();
      if (PPL.date) s.date = PPL.date;
      s.vertical = 'h';
      s.amts = amtList();
      s.layers = st.layers || 2; s.cnt = COND.cnt.slice(0, PPL.vics.length); s.cnt2 = layName() ? COND.cnt2.slice(0, PPL.vics.length) : []; s.tpl = st.tpl !== false;
      if (st.doc === 'nonpros') { const pk = npPicked(); s.np = Object.assign(Object.fromEntries(pk.map((x) => [x, true])), st.nosummon ? { nosummon: true } : {}); s.npOrder = pk; }
      s.aggr = condAggr();
      if (attemptOn()) s.opts.attempt = true; else delete s.opts.attempt;
      if (J) {
        s.art43 = top;
        s.opts.sentence = true;
        s.cond = { nos43: nos, amts43: got.filter((v) => nos.includes(v.no)).map((v) => v.amt), allReach: nos.length === PPL.vics.length, money: R.money,
          terms: got.map((v) => ({ no: v.no, amt: v.amt, term: v.term, steps: v.steps, lawName: v.lawName })) };
      }
    };
    const on = (tags) => { firstRebut = tags.find((x) => /^反駁/.test(x)) || null; return new Set(tags.filter(isOn)); };
    const d = MK.build(E, st.doc, st.role, seg().p, { fixed, on });
    if (J) {
      const mixed = got.filter((v) => v.tier && v.tier !== top);
      if (mixed.length) d.sections[d.sections.length - 1].notes.push(`※附表編號${mixed.map((v) => v.no).join('、')}達第43條較低一段，例稿只寫了最高一段，請依進階「條例檢核」結果補寫。`);
      if (got.length < PPL.vics.length) d.sections[d.sections.length - 1].notes.push('※有被害人沒填金額：求刑只算有填金額的被害人。');
    }
    const twoAmt = amtList().map((a, i) => (a && COND.cnt[i] > 1 ? i + 1 : 0)).filter(Boolean);
    if (twoAmt.length) d.sections[d.sections.length - 1].notes.push(`※附表編號${twoAmt.join('、')}有多筆：進階填的是合計金額，請在附表把金額分填①②…。`);
    dCache = { k, d };
    return d;
  }
  function parseDate(x) {
    const t = String(x || '').trim().replace(/^民國/, '');
    const m = /^(\d{2,3})\D+(\d{1,2})\D+(\d{1,2})\D*$/.exec(t) || /^(\d{3})(\d{2})(\d{2})$/.exec(t);
    if (!m) return null;
    const y = +m[1], mo = +m[2], d = +m[3];
    if (mo < 1 || mo > 12 || d < 1 || d > 31 || y < 80 || y > 200) return null;
    return { y, mo, d, n: y * 10000 + mo * 100 + d, text: `${y}年${mo}月${d}日` };
  }
  const SEG_END = [['S1', 1120525], ['S2', 1120601], ['S3', 1120615], ['S4', 1130801], ['S5', 1150122], ['S6', 99999999]];
  const segOf = (n) => SEG_END.find(([, e]) => n <= e)[0];
  const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const pick3 = (cur, max, setA, stepA, unit) => [1, 2, 3].map((n) => chip(n === cur, setA(n), n + unit)).join('') + `<span class="stepper"><button type="button" class="chip step" ${stepA(-1)}${cur <= 1 ? ' disabled' : ''} aria-label="少一">－</button><b class="cnt">${cur}${unit}</b><button type="button" class="chip step" ${stepA(1)}${cur >= max ? ' disabled' : ''} aria-label="多一">＋</button></span>`;
  const chip = (on, attr, label) => `<button type="button" class="chip${on ? ' on' : ''}" ${attr}>${esc(label)}</button>`;
  function pickRow(list, cur, top, key) {
    const tops = list.filter((x) => top.includes(x.id)).sort((a, b) => top.indexOf(a.id) - top.indexOf(b.id));
    const rest = list.filter((x) => !top.includes(x.id));
    const inRest = rest.some((x) => x.id === cur);
    return tops.map((x) => chip(x.id === cur, `data-${key}="${x.id}"`, x.name)).join('')
      + (rest.length ? `<select class="more${inRest ? ' on' : ''}" data-${key}sel="1"><option value="">其他…</option>${rest.map((x) => `<option value="${x.id}"${x.id === cur ? ' selected' : ''}>${esc(x.name)}</option>`).join('')}</select>` : '');
  }
  function drawInputs() {
    $('doc').innerHTML = DOCS.map((d) => chip(d.id === st.doc, `data-doc="${d.id}"`, d.name)).join('');
    if (!roles().find((r) => r.id === st.role)) { st.role = (ROLE_TOP[st.doc] || [])[0] || roles()[0].id; st.table = null; }
    $('role').innerHTML = pickRow(roles(), st.role, ROLE_TOP[st.doc] || ROLE_TOP.indict, 'role');
    $('tl').innerHTML = SEGS.map((s) => `<button type="button" class="${s.id === st.seg ? 'on' : ''}" data-seg="${s.id}" title="${s.label}">${s.label.replace('～', '～<br>')}</button>`).join('');
    const P = people();
    $('defs').innerHTML = '<div class="row">人數 ' + pick3(PPL.nd, 5, (n) => `data-nd="${n}"`, (d) => `data-ndstep="${d}"`, '人') + '<span class="hint">最多 5 人</span></div>'
      + (PPL.nd > 1 || PPL.defs[0] ? Array.from({ length: PPL.nd }, (_, i) => `<div class="row"><span class="no">${i + 1}</span><input type="text" data-dname="${i}" value="${esc(PPL.defs[i])}" placeholder="${esc(PRL.code(i))}" size="8"></div>`).join('')
        : `<div class="row"><span class="no">1</span><input type="text" data-dname="0" value="" placeholder="${esc(PRL.code(0))}" size="8"><span class="hint">空白＝用代號</span></div>`);
    const nv = PPL.vics.length;
    $('vics').innerHTML = '<div class="row">人數 ' + pick3(nv, PRL.MAX_VIC, (n) => `data-nv="${n}"`, (d) => `data-nvstep="${d}"`, '人') + '<span class="hint">按住＋／－可連續加減</span></div>'
      + PPL.vics.map((v, i) => `<div class="row"><span class="no">${i + 1}</span><input type="text" data-vname="${i}" value="${esc(v.name)}" placeholder="${esc(P.vics[i].name && !v.name ? P.vics[i].name : PRL.code(PPL.nd + i))}" size="8"><label class="sue"><input type="checkbox" data-vsue="${i}"${v.sue ? ' checked' : ''}> 提告</label><span class="hint">${v.sue ? '告訴人' : '被害人'}</span></div>`).join('');
    const ms = methods();
    if (st.doc === 'nonpros') {
      $('mHead').textContent = '不起訴理由';
      const pk = npPicked();
      $('method').innerHTML = npList().length
        ? `<div class="hint" style="width:100%">${pk.length ? '已列出：' + pk.map((x) => '「' + esc(npName(x)) + '」').join('') + '。' : '沒有勾選理由。'}每個理由各寫一段（不編號），不需要的直接在右邊刪掉；要增減請到下面「進階」。</div>`
        : '<span class="hint">本角色用一般理由（犯意聯絡不足）。</span>';
    } else {
      $('mHead').textContent = '詐欺手法（附表）';
      $('method').innerHTML = (ms.length ? pickRow(ms, curMethod(), ms.slice(0, 3).map((m) => m.id), 'method') : '<span class="hint">電腦詐欺：附表依行為手法填寫。</span>')
        + (st.doc === 'indict' ? '<div class="row" style="width:100%">被告 ' + chip(!isOn('被告否認'), 'data-plea="confess"', '坦承') + chip(isOn('被告否認'), 'data-plea="deny"', '否認') + '</div>' : '')
        + (condGang() ? '<div class="hint" style="width:100%">加重情狀（冒用公務員、網路散布等）、各被害人金額與求刑：在下面「進階」填。</div>' : '');
    }
    const S = seg();
    const r = roles().find((x) => x.id === st.role);
    const w = Object.entries(S.warn).filter(([k]) => k === r.id || (k !== 'account22' && ['gang', 'leader'].includes(r.kind))).map(([, v]) => v);
    $('law').innerHTML = `<b>這段適用（${S.label}）</b><ul>${S.laws.map((x) => `<li>${esc(x)}</li>`).join('')}</ul><div>${esc(S.cmp)}</div><div>${esc(NOTE_ALL)}</div>` + (w.length ? `<div style="color:var(--warnink);margin-top:4px">${w.map((x) => '⚠ ' + esc(x)).join('<br>')}</div>` : '');
    if (!st.table || !D.tables.find((t) => t.id === st.table)) st.table = D.roleTable[st.role];
    drawCond();
  }
  const qa = (txt) => (txt ? `<details class="qa"><summary title="為什麼">？</summary><div>${esc(txt)}</div></details>` : '');
  function lawWhy() {
    const p = seg().p, k = ER().kind, gang = ['gang', 'leader'].includes(k);
    const T43 = { P1: '單一被害人達500萬元前段、達1億元後段（修正前，沒有中段）', P2: '單一被害人達100萬元前段、達1千萬元中段、達1億元後段' };
    const o = {};
    o.amt = '詐欺犯罪危害防制條例第43條以「詐欺獲取之財物或財產上利益」（每一被害人分別計算、不合計）定加重門檻：' + (p === 'P0' ? '本件行為在113年8月1日以前，條例尚未施行，不適用。' : T43[p] + '。') + (gang ? '' : '本角色不是三人以上共同詐欺之正犯，不論第43條，金額只填入附表。');
    if (!gang) {
      o.cond = '不適用詐欺犯罪危害防制條例：' + (k === 'help' || k === 'acct22' ? '提供帳戶、門號者論幫助普通詐欺取財或洗錢防制法之罪，不是刑法第339條之4之罪。' : '本角色不是三人以上共同詐欺之正犯。');
      o.condMore = '條例第43條、第44條以犯刑法第339條之4（加重詐欺）為前提；幫助犯或其他罪名依刑法、洗錢防制法論處。';
    } else if (p === 'P0') {
      o.cond = '不適用詐欺犯罪危害防制條例：行為在113年8月1日以前。';
      o.condMore = '條例於113年7月31日公布、同年8月2日施行；行為時沒有的加重規定不溯及既往（刑法第1條），只論行為時之刑法第339條之4；求刑也不超過該條最重本刑7年。';
    } else if (p === 'P1') {
      o.cond = '適用修正前詐欺犯罪危害防制條例：行為在113年8月2日至115年1月22日，條例115年1月23日修正後並未較有利，依刑法第2條第1項前段適用行為時（修正前）之規定。';
      o.condMore = '修正後第43條門檻由500萬元降為100萬元並增中段，第47條自白減刑由「必減」改「得減」且加條件，整體未較有利於被告。第43條：' + T43.P1 + '；第44條第1項：三人以上共同並有冒用公務員、網路散布、電腦合成影音（第1款）或境外設備（第2款），加重其刑二分之一。第43條與第44條同時符合為法條競合，依刑法第35條擇重論處。未遂不適用第43、44條。';
    } else {
      o.cond = '適用現行詐欺犯罪危害防制條例：行為在115年1月23日以後，直接適用，不必比較新舊法。';
      o.condMore = '第43條：' + T43.P2 + '；第44條第1項：三人以上共同並有冒用公務員、網路散布、電腦合成影音（第1款）、境外設備（第2款）、利用未滿18歲、滿80歲或外籍人士（第3款），加重其刑二分之一。第43條與第44條同時符合為法條競合，依刑法第35條擇重論處。未遂不適用第43、44條。';
    }
    const mlLaw = (seg().laws || []).find((x) => /^洗錢防制法/.test(x)) || '';
    const newML = /113年版/.test(mlLaw);
    o.ml = k === 'computer' ? '' : '洗錢防制法：' + (newML ? '行為在113年8月2日以後，直接適用現行第19條，不必比較新舊法。' : '行為後洗錢防制法於112年6月14日、113年7月31日修正，例稿已寫新舊法整體比較段，比較結果依個案（自白、繳回所得）選擇。');
    o.mlMore = newML ? '洗錢防制法113年7月31日修正公布、同年8月2日施行；行為在施行後，依刑法第2條第1項本文適用行為時法即現行法，無新舊法比較問題。現行第19條第1項後段：洗錢之財物或財產上利益未達1億元者，處6月以上5年以下有期徒刑；第23條第3項：偵查及歷次審判中均自白，如有所得並自動繳交全部所得財物者，減輕其刑。' : '行為時適用' + mlLaw + '。依刑法第2條第1項，應就法定刑、科刑上限、自白減刑要件等與罪刑有關之事項綜合比較、整體適用，不得割裂。修正前第14條第1項為7年以下有期徒刑，同條第3項宣告刑不得超過特定犯罪（普通詐欺）最重本刑5年；修正後第19條第1項後段，洗錢之財物未達1億元者為6月以上5年以下有期徒刑。自白減刑：107年版偵查或審判中自白；112年版須偵查及歷次審判中均自白；113年版另須自動繳交全部所得財物。' + (seg().cmp ? '（' + seg().cmp + '）' : '');
    o.sent = gang
      ? '求刑依求刑基準表：' + (p === 'P2' ? '115年1月23日以後之行為用115.03.16表' : '115年1月22日以前之行為用114.9.11表') + '，以每一被害人遭詐金額查表；未遂減三分之一、第44條第1項加二分之一，再以所論罪名之法定刑上下限調整。沒填金額時刑度留空。'
      : '基準表以正犯為準；幫助犯得依刑法第30條第2項減輕，刑度留空請參考基準表自行審酌。';
    return o;
  }
  function drawQx() {
    const T = R.TABLES;
    const tb = (x) => `<table><tr><th>每一被害人金額</th><th>求刑</th></tr>${x.rows.map(([v, m]) => `<tr><td>${v ? R.money(v) + '以上' : '未達' + R.money(x.rows[1][0])}</td><td>${R.fmt(m)}</td></tr>`).join('')}</table>`;
    $('qxBody').innerHTML = `<div class="hint">115年1月22日以前之行為用左表；115年1月23日以後之行為用右表。刑度再依所論罪名之法定刑上下限調整（例如113年8月1日以前之行為最重7年；第43條前段至少3年）。</div><div class="qxwrap"><div><b>${esc(T.old.name)}</b>${tb(T.old)}</div><div><b>${esc(T.new.name)}</b>${tb(T.new)}</div></div>`;
  }
  function drawTable() {
    const P = people();
    const ln = layName();
    const pay = ER().kind === 'computer' ? '筆數' : ['face', 'coin'].includes(ER().cols) ? '交付筆數' : ER().cols === 'book' ? '寄出筆數' : '匯款筆數';
    const stp = (k, i, n, lab) => `<span class="cntbox">${lab} ${pick3(n, 20, (v) => `data-cntset="${k}" data-i="${i}" data-v="${v}"`, (d) => `data-cnt="${k}" data-i="${i}" data-d="${d}"`, '筆')}</span>`;
    const layRow = ER().cols === 'multi' ? `<div class="row"><b>轉匯層數</b> ${pick3(st.layers || 2, 5, (v) => `data-layers="${v}"`, (d) => `data-layerstep="${d}"`, '層').replace('data-layers="1"', 'data-layers="1" disabled')}<span class="hint">第一層＝被害人匯入的帳戶；每多一層，附表多一欄</span></div>` : '';
    $('tbl').innerHTML = layRow + '<div class="hint">每列預設一筆；同一被害人交付兩次以上按＋（①②③…）。' + (ln ? `「${ln}」筆數另外加減。` : '') + '</div>'
      + PPL.vics.map((v, i) => `<div class="row"><span class="no">${i + 1}</span><span class="vn">${esc(P.vics[i].name)}</span>${stp('cnt', i, COND.cnt[i] || 1, pay)}${ln ? stp('cnt2', i, COND.cnt2[i] || 1, ln + '筆數') : ''}</div>`).join('')
      + `<div class="row"><label><input type="checkbox" data-tpl="1"${st.tpl !== false ? ' checked' : ''}> 最後多留一列空白範本（方便複製增列）</label></div>`;
  }
  function drawCond() {
    const h = [];
    const P = people();
    if (st.doc === 'nonpros') {
      const ms = methods();
      if (ms.length) h.push(`<div class="row"><b>詐欺手法（附表）</b><select data-methodsel="1">${ms.map((m) => `<option value="${m.id}"${m.id === curMethod() ? ' selected' : ''}>${esc(m.name)}</option>`).join('')}</select></div>`);
      if (npList().length) {
        const r = npRest();
        h.push('<div class="row"><b>不起訴理由</b><span class="hint">勾選的各寫一段，依常見程度排列</span></div><div class="row">' + npTop5().map((x) => `<label><input type="checkbox" data-npc="${x}"${st.npOff[x] ? '' : ' checked'}> ${esc(npName(x))}</label>`).join('') + '</div>');
        if (r.length) h.push('<div class="row">其他 ' + [0, 1, 2].slice(0, Math.min(3, r.length)).map((i) => `<select data-npx="${i}"><option value="">（不加）</option>${r.map((x) => `<option value="${x}"${st.npSel[i] === x ? ' selected' : ''}>${esc(npName(x))}</option>`).join('')}</select>`).join('') + '</div>');
      }
      h.push(`<div class="row"><label><input type="checkbox" data-nosummon="1"${st.nosummon ? ' checked' : ''}> 未傳喚被告，逕為不起訴（在「二、」最後加一句「末按…」）</label></div>`);
    } else {
      {
        h.push('<div class="row"><b>各被害人遭詐金額</b><span class="hint">（判斷條例第43條、查求刑基準表用）</span>' + qa(lawWhy().amt) + '<span class="hint">同一人多次交付填合計（只算被告有參與的）。可寫 50萬、1200000。</span></div>');
        PPL.vics.forEach((v, i) => h.push(`<div class="row"><span class="no">${i + 1}</span><span class="vn">${esc(P.vics[i].name)}</span><input type="text" inputmode="numeric" data-amt="${i}" value="${esc(COND.amts[i] || '')}" placeholder="金額">元</div>`));
        h.push(`<div class="row"><b>被告實際取得之犯罪所得（報酬、分潤）</b><input type="text" inputmode="numeric" data-gain="1" value="${esc(COND.gain)}" placeholder="沒有就空白">元${qa('被告自己實際取得的報酬、分潤，用於沒收（刑法第38條之1）及自白減刑須繳交犯罪所得之提醒；與上面「遭詐金額」（判斷條例第43條用）不同。')}</div>`);
      }
      h.push(`<div class="row"><label><input type="checkbox" data-opt="求刑"${isOn('求刑') ? ' checked' : ''}> <b>具體求刑</b>（依求刑基準表）</label><button type="button" class="chip" data-qx="1">查求刑基準表</button>${qa(lawWhy().sent)}</div>`);
      h.push(`<div class="why">${esc(lawWhy().cond)}${qa(lawWhy().condMore)}</div>`);
      if (lawWhy().ml) h.push(`<div class="why">${esc(lawWhy().ml)}${qa(lawWhy().mlMore)}</div>`);
      if (canAttempt()) h.push(`<div class="row"><b>既遂／未遂</b><label><input type="radio" name="c_att" data-att="0"${COND.attempt ? '' : ' checked'}> 既遂</label><label><input type="radio" name="c_att" data-att="1"${COND.attempt ? ' checked' : ''}> 未遂${ER().kind === 'help' ? '（警示帳戶未及提領）' : '（配合警方誘捕；金額填預定收取的）'}</label></div>`);
      if (condGang()) h.push('<div class="row"><b>加重情狀（被告須知悉）</b></div><div class="row">' + AGGR_UI.filter(([k]) => aggrOk(k)).map(([k, n]) => `<label><input type="checkbox" data-aggr="${k}"${COND.aggr[k] ? ' checked' : ''}> ${esc(n)}</label>`).join('') + '</div>');
    }
    $('cond').innerHTML = h.join('');
    drawTable();
    drawJudge();
  }
  function drawJudge() {
    if (!condActive()) { $('judge').textContent = st.doc === 'indict' && condGang() ? '（沒填金額：論罪依勾選的加重情狀；求刑刑度留「【　】年【　】月」空格自行填寫）' : ''; return; }
    const J = condJudge();
    $('judge').textContent = '▶ ' + (J.summary || '') + (J.notes.length ? '\n' + J.notes.map((x) => '※' + x).join('\n') : '');
  }
  const UNTAGGED = [
    [/^證據清單編號/, null],
    [/^甲○○並知悉本案詐欺集團係以假冒/, '知悉加重手法'],
    [/^請審酌被告/, '求刑'],
    [/^[一二三四五六七八九十]、被告於偵查中自白/, '自白減刑'],
    [/^被告就附表編號1部分/, '附表多筆：分論併罰'],
  ];
  const RADIO = { '犯罪所得沒收': 'gain', '未獲報酬不聲請沒收': 'gain' };
  const RADIO_DEF = { gain: null };
  function prep(text, notes) {
    text = text.replace(/(^|\n)(【[^】\n]*不適用請刪→】)([一二三四五六七八九十]+、|[㈠-㈩])([^\n]*?【←】)(?=[^\n])/g, '$1$3$2$4');
    return text.replace(/【不適用請刪→】([\s\S]*?)【←】\n?/g, (m, body) => {
      for (const [re, tag] of UNTAGGED) if (re.test(body)) { if (!tag) { notes.push('※' + body); return ''; } return `【${tag}：不適用請刪→】${body}【←】${m.endsWith('\n') ? '\n' : ''}`; }
      return `【依案情：不適用請刪→】${body}【←】${m.endsWith('\n') ? '\n' : ''}`;
    });
  }
  let firstRebut = null;
  function isOn(tag) {
    if (RADIO[tag]) return (st.opt['radio:' + RADIO[tag]] || RADIO_DEF[RADIO[tag]]) === tag;
    if (/^反駁/.test(tag) && (!isOn('被告否認') || st.doc !== 'nonpros')) return false;
    if (tag in st.opt) return st.opt[tag];
    if (tag === '求刑') return true;
    if (tag === '被告否認') return !['indict', 'summary'].includes(st.doc);
    if (/^反駁/.test(tag)) return tag === firstRebut;
    return false;
  }
  const FW = '０１２３４５６７８９';
  const fwNum = (n) => String(n).split('').map((d) => FW[+d]).join('');
  function evRows(sec) {
    const L = sec.text.split('\n');
    const a = L.findIndex((l) => l[0] === '┌'); if (a < 0) return sec.text;
    let b = a; while (b + 1 < L.length && /^[│├└]/.test(L[b + 1])) b++;
    const tbl = L.slice(a, b + 1);
    const blocks = []; let blk = null;
    tbl.forEach((l, i) => { if (i === 0) return; if (/^[├└]/.test(l)) { blk = { sep: l, rows: [] }; blocks.push(blk); } else if (blk) blk.rows.push(l); else (blocks.head = blocks.head || []).push(l); });
    const data = blocks.filter((x) => x.rows.length);
    const keep = data.filter((x, i) => { const t = sec.rowTags[i]; return !t || isOn(t); });
    const bar = tbl[1].indexOf('│', 1);
    keep.forEach((x, i) => { x.rows = x.rows.map((r, j) => { if (j) return r; const w = bar - 1; let num = fwNum(i + 1); num = num + '　'.repeat(Math.max(0, w - num.length)); return '│' + num.slice(0, Math.max(w, num.length)) + r.slice(bar); }); });
    const out = [tbl[0]].concat(blocks.head || []);
    keep.forEach((x) => { out.push(x.sep); out.push(...x.rows); });
    out.push(tbl[tbl.length - 1]);
    return L.slice(0, a).concat(out, L.slice(b + 1)).join('\n');
  }
  const CN = '一二三四五六七八九十';
  const cnNum = (n) => (n <= 10 ? CN[n - 1] : n < 20 ? '十' + CN[n - 11] : CN[Math.floor(n / 10) - 1] + '十' + (n % 10 ? CN[n % 10 - 1] : ''));
  const SUB = '㈠㈡㈢㈣㈤㈥㈦㈧㈨㈩';
  const RENUM = ['犯罪事實', '證據並所犯法條', '處分理由', '緩起訴理由'];
  function renum(text) {
    let top = 0, sub = 0;
    return text.split('\n').map((l) => {
      if (/^[┌│├└]/.test(l)) return l;
      const m = l.match(/^([一二三四五六七八九十]+)、/);
      if (m) { top++; sub = 0; l = cnNum(top) + '、' + l.slice(m[0].length); }
      return l.replace(/(^|[：。])([㈠-㈩])/g, (s, p) => p + (SUB[sub++] || s.slice(p.length)));
    }).join('\n');
  }
  const TOK = /【([^】→]*?)：?不適用請刪→】|【←】|【依案情刪改(?:：[^】]*)?】|｛([^｝]*)｝|«([^»]*)»|【[^】]*】/g;
  let CTL = [];
  function proc(sec, si) {
    const L = sec.text.split('\n');
    const H = [], T = [];
    let tag = null, on = true, bi = 0, ci = 0;
    const key = `${st.doc}|${st.role}|${sec.title}`;
    L.forEach((line, li) => {
      if (/^[┌│├└]/.test(line)) { H.push(`<span class="${on ? '' : 'off'}">${markGrid(line)}</span>`); if (on) T.push(line.replace(/«|»/g, '')); return; }
      if (sec.head !== undefined && li === sec.head) { H.push(`<b class="title">${esc(line)}</b>`); T.push(line); return; }
      let h = '', t = '', last = 0, had = false;
      const emit = (s) => { h += on ? esc(s) : `<span class="off">${esc(s)}</span>`; if (on) t += s; if (s.trim()) had = true; };
      for (const m of line.matchAll(TOK)) {
        emit(line.slice(last, m.index)); last = m.index + m[0].length;
        const s = m[0];
        if (s.endsWith('不適用請刪→】')) {
          tag = m[1] || '依案情'; on = isOn(tag);
          const r = RADIO[tag];
          CTL.push(r ? { k: 'radio', r, tag } : { k: 'opt', tag });
          const ctl = r ? `<input type="radio" name="r_${r}" data-radio="${r}" value="${esc(tag)}"${on ? ' checked' : ''}>` : `<input type="checkbox" data-opt="${esc(tag)}"${on ? ' checked' : ''}>`;
          h += `<label class="ot${on ? '' : ' offl'}">${ctl}${esc(tag)}</label>`;
        } else if (s === '【←】') { tag = null; on = true; }
        else if (s.startsWith('【依案情刪改')) { h += `<span class="ot" title="這句要依案情改寫">✎</span>`; }
        else if (m[2] !== undefined) {
          const opts = m[2].split('／'); const k = `${key}|c${ci++}`; const v = st.ch[k] != null ? st.ch[k] : 0;
          if (on) CTL.push({ k: 'ch', key: k, opts, v, ctx: line.slice(Math.max(0, m.index - 10), m.index).replace(/【[^】]*】|[«»｛｝㈠-㈩]|^.*[：，。、]/g, '') });
          h += on ? `<select class="c" data-ch="${esc(k)}">${opts.map((o, i) => `<option value="${i}"${i == v ? ' selected' : ''}>${esc(o)}</option>`).join('')}</select>` : `<span class="off">${esc(s)}</span>`;
          if (on) t += opts[v] || opts[0]; had = true;
        } else if (m[3] !== undefined) { h += on ? `<span class="d">${esc(m[3])}</span>` : `<span class="off">${esc(m[3])}</span>`; if (on) t += m[3]; had = true; }
        else {
          const k = `${key}|b${bi++}`; const v = FILL[k] || '';
          const pol = '';
          h += on ? `<input class="fill"${pol} data-fill="${esc(k)}" value="${esc(v)}" placeholder="${esc(s.replace(/[【】]/g, '') || '　')}" size="${Math.max(4, v.length * 2 + 1)}">` : `<span class="off">${esc(s)}</span>`;
          if (on) t += v || s; had = true;
        }
      }
      emit(line.slice(last));
      H.push(h);
      if (/^[　 ]*[一二三四五六七八九十]+、[　 ]*$/.test(t)) return;
      if (t || !had) T.push(t);
    });
    const text = T.join('\n').replace(/\n+$/, '');
    const split = (x) => x.split('\n').map((l) => (/^[┌│├└]/.test(l) ? l : l.replace(/([：。】])(?=[㈠-㈩])/g, '$1\n'))).join('\n');
    return { html: H.join('\n'), text: RENUM.includes(sec.title) ? split(renum(text)) : text };
  }
  function markGrid(line) {
    let out = '', inB = false;
    for (const ch of line.replace(/«|»/g, '')) {
      if (ch === '【') inB = true;
      out += `<i class="g${inB ? ' b' : ''}${ch === '─' ? ' h' : ''}">${esc(ch)}</i>`;
      if (ch === '】') inB = false;
    }
    return out;
  }
  const noteHtml = (t) => esc(t).replace(/【[^】]*】/g, (m) => `<span class="b">${m}</span>`);
  const clean = (t) => t.replace(/«|»/g, '');
  let cur = null, out = null;
  const LAWRE = /(修正前)?(中華民國刑法|刑法|洗錢防制法|詐欺犯罪危害防制條例|組織犯罪防制條例|個人資料保護法|同法|同條例)|第(\d+)條(?:之(\d+))?/g;
  function lawList(texts) {
    const got = [], seen = new Set();
    for (const t of texts) for (const m of t.matchAll(/係犯([^。]*?)(?:罪嫌|罪(?=[。，；、])|。)/g)) {
      let law = null;
      for (const x of m[1].matchAll(LAWRE)) {
        if (x[2]) { if (!/^同/.test(x[2])) law = (x[1] || '') + (x[2] === '刑法' ? '中華民國刑法' : x[2]); continue; }
        if (!law) continue;
        const k = law + '第' + x[3] + '條' + (x[4] ? '之' + x[4] : '');
        if (!seen.has(k)) { seen.add(k); got.push({ law, a: +x[3], b: +(x[4] || 0), k }); }
      }
    }
    const crim = got.filter((o) => o.law === '中華民國刑法').sort((p, q) => p.a - q.a || p.b - q.b);
    return crim.concat(got.filter((o) => o.law !== '中華民國刑法')).map((o) => o.k);
  }
  function finish(secs) {
    const o = secs.map((x, i) => Object.assign({}, x, proc(x, i)));
    const ai = o.findIndex((x) => x.title === '附錄法條');
    if (ai >= 0) {
      const list = lawList(o.filter((x, i) => i !== ai && !ALT.test(x.title)).map((x) => clean(x.text)));
      const text = list.length ? [hf.lawHead.trim() || '所犯法條'].concat(list).join('\n') : '';
      o[ai] = Object.assign({}, o[ai], { title: '所犯法條', text, html: text ? esc(text) : '（沒有勾到「係犯…罪嫌」的段落）', notes: ['※依目前勾選的「係犯…罪嫌」自動列出，勾選改了會跟著變；標題在左邊設定改。'] });
    }
    return o;
  }
  const RK = ['得再議', '不得再議', '依職權送請再議'];
  function reconsider(secs) {
    const all = secs.filter((x) => !x.hk).map((x) => x.text).join('\n');
    const gs = people().sued.length > 0;
    const personal = /第339條|詐欺取財|詐欺罪/.test(all);
    const heavy = /組織犯罪防制條例第3條第1項前段|詐欺犯罪危害防制條例第43條/.test(all);
    let auto, why;
    if (st.doc === 'defer') {
      auto = '依職權送請再議';
      why = gs && personal ? '有告訴人：緩起訴多半經告訴人同意，不得聲請再議，改依職權送再議；告訴人沒有同意的，請切成「得再議」。' : '沒有得聲請再議的人：緩起訴依職權送再議（§256 III）。';
    } else if (gs && personal) { auto = '得再議'; why = '表頭有告訴人欄，且涉詐欺（個人法益）：告訴人得聲請再議（§256 I）。'; }
    else if (heavy) { auto = '依職權送請再議'; why = '沒有得聲請再議的人，且罪名最輕本刑 3 年以上（指揮主持犯罪組織等）：依職權送再議（§256 III）。'; }
    else { auto = '不得再議'; why = gs ? '雖有告訴人，但罪名不是個人法益（例如單純洗錢）：被害人不是告訴人，不得聲請再議。' : '沒有告訴人（未提告、告發、移送）：不得再議。'; }
    const names = people().sued.map((v) => v.name).join('、');
    const v = auto === '得再議' && names && st.doc === 'nonpros' ? '告訴人' + names + '得再議' : auto;
    return { text: v, auto, notes: ['※再議自動判斷：' + auto + '。' + why, '※給書記官看，貼上後書記官會改成正式教示。'] };
  }
  function render() {
    const key = `${st.doc}|${st.role}|${seg().p}`;
    if (render.k !== key) { FILL = {}; render.k = key; st.rk = ''; }
    const d = draft();
    const gainAmt = st.doc !== 'nonpros' ? parseAmt(COND.gain) : 0;
    RADIO_DEF.gain = gainAmt ? '犯罪所得沒收' : null;
    const t = D.tables.find((x) => x.id === st.table);
    cur = d.sections.map((x) => (x.title === '附表' && t && st.table !== D.roleTable[st.role] ? { title: '附表', text: t.text, notes: ['※已改用「' + t.name + '」格式；欄位請依案情調整。'] } : x));
    const S0 = seg();
    const no4 = (x) => (S0.warn && S0.warn.deepfake ? x.replace(/、第4款/g, '').replace(/、以電腦合成(?:不實|之[^、，。]{0,12}?)影像、聲音/g, '') : x);
    const gainFix = (x) => (gainAmt ? x.replace('被告之犯罪所得【　】元', '被告之犯罪所得' + gainAmt.toLocaleString('en-US') + '元') : x);
    cur = cur.map((x) => { const notes = x.notes.slice(); return Object.assign({}, x, { text: prep(courtFix(no4(gainFix(x.text))), notes), notes }); });
    const hd = headText();
    cur.unshift({ title: '表頭', text: hd.text, head: hd.title, hk: hd.hk, notes: ['※表頭、結尾格式在右上「設定」改；案號、年度請在書類系統補。'] });
    if (st.doc === 'summary' && hf.courtSimple.trim()) cur = cur.map((x) => (x.title === '致送' ? Object.assign({}, x, { text: x.text.replace(/[^\n]*$/, hf.courtSimple) }) : x));
    const ins = [];
    let rkSec = null;
    if (['nonpros', 'defer'].includes(st.doc)) {
      const ti = cur.findIndex((x) => x.title === '結尾教示');
      if (ti >= 0) cur.splice(ti, 1);
      const RKRE = /^[^\n]*接受本件[^\n]{0,12}處分書後[^\n]*聲請再議[^\n]*$/gm;
      cur = cur.map((x) => (x.text.search(RKRE) >= 0 ? Object.assign({}, x, { text: x.text.replace(RKRE, '').replace(/\n{2,}/g, '\n').replace(/^\n|\n$/g, '') }) : x));
      const rk = reconsider(cur);
      rkSec = { title: '再議', text: rk.text, notes: rk.notes, rk: true };
    }
    if (hf.foot.trim()) ins.push({ title: '日期、署名', text: hf.foot + (st.doc === 'nonpros' && hf.second.trim() ? '\n' + hf.second : ''), notes: [] });
    if (rkSec) ins.push(rkSec);
    if (hf.clerk.trim()) ins.push({ title: '正本、書記官', text: hf.clerk, notes: [] });
    const at = cur.findIndex((x) => FOOT_AFTER.includes(x.title));
    cur.splice(at < 0 ? cur.length : at + 1, 0, ...ins);
    const all = cur.map((x) => x.text).join('\n');
    cur = cur.map((x) => (x.rowTags ? Object.assign({}, x, { text: evRows(x), notes: x.notes.filter((y) => !/證據清單編號/.test(y)) }) : x));
    CTL = [];
    out = finish(cur);
    const r = roles().find((x) => x.id === st.role);
    const S = seg();
    const warns = Object.entries(S.warn).filter(([k]) => k === r.id).map(([, v]) => v);
    $('warns').innerHTML = warns.map((w) => `<div class="warn">⚠ ${esc(w)}</div>`).join('');
    drawResult();
    drawJudge();
    try { localStorage.setItem('fraudDrafts.sel', JSON.stringify({ doc: st.doc, role: st.role, seg: st.seg, unit: st.unit, myUnit: st.myUnit, zoom: st.zoom, tpl: st.tpl, layers: st.layers })); } catch (e) {}
  }
  let rt = null;
  const later = () => { clearTimeout(rt); rt = setTimeout(render, 120); };
  function update() { drawInputs(); render(); }
  function drawResult() {
    const d = D.docs.find((x) => x.id === st.doc), r = roles().find((x) => x.id === st.role);
    const P = people();
    $('sum').textContent = `${d.name}／${r.name}／${PPL.date ? PPL.date : seg().label}／被告${P.nd}人／被害人${P.nv}人（提告${P.sued.length}）`;
    const h = [], seen = new Set();
    const tagsAll = (dCache.d && dCache.d.allTags || []).filter((x) => !RADIO[x] && !/^(理由|加重)：/.test(x) && !(st.doc === 'nonpros' && Object.values(MK.OPTNAME).includes(x)) && !(/^反駁/.test(x) && (!isOn('被告否認') || st.doc !== 'nonpros')) && x !== '求刑');
    const opts = CTL.filter((c) => c.k === 'opt').concat(tagsAll.map((x) => ({ k: 'opt', tag: x }))).filter((c) => !seen.has(c.tag) && seen.add(c.tag));
    if (opts.length) h.push('<h4>依案情才放的段落</h4>' + opts.map((c) => `<label><input type="checkbox" data-opt="${esc(c.tag)}"${isOn(c.tag) ? ' checked' : ''}> ${esc(c.tag === '依案情' ? '其他依案情段落' : c.tag)}</label>`).join(''));
    const radios = {};
    (dCache.d && dCache.d.allTags || []).filter((x) => RADIO[x]).forEach((x) => (radios[RADIO[x]] = radios[RADIO[x]] || []).includes(x) || radios[RADIO[x]].push(x));
    CTL.filter((c) => c.k === 'radio').forEach((c) => { (radios[c.r] = radios[c.r] || []).includes(c.tag) || radios[c.r].push(c.tag); });
    Object.entries(radios).forEach(([g, tags]) => {
      const v = st.opt['radio:' + g] || RADIO_DEF[g] || '';
      h.push(`<h4>${g === 'gain' ? '沒收（擇一）' : '擇一'}</h4><label><input type="radio" name="r_${g}" data-radio="${g}" value=""${v ? '' : ' checked'}> 都不放</label>` + tags.map((t) => `<label><input type="radio" name="r_${g}" data-radio="${g}" value="${esc(t)}"${v === t ? ' checked' : ''}> ${esc(t)}</label>`).join(''));
    });
    const chs = CTL.filter((c) => c.k === 'ch');
    if (chs.length) h.push('<h4>擇一用語</h4>' + chs.map((c) => `<label>${esc(c.ctx ? '…' + c.ctx : '')}<select data-ch="${esc(c.key)}">${c.opts.map((o, i) => `<option value="${i}"${i == c.v ? ' selected' : ''}>${esc(o)}</option>`).join('')}</select></label>`).join(''));
    const rk = out.find((x) => x.rk);
    $('opts').innerHTML = h.join('');
    $('page').innerHTML = bodyHtml(ready());
    $('page').style.zoom = st.zoom;
    $('zoomTxt').textContent = Math.round(st.zoom * 100) + '%';
    $('page').querySelectorAll('table, td').forEach((e) => { const w = e.getAttribute('width'); if (w && w.endsWith('%')) e.style.width = (parseFloat(w) * LINEW) / 100 + 'em'; });
    const alts = out.filter((x) => ALT.test(x.title) && x.text.trim()).map((x) => `【${x.title}：取代原段落用，不會複製】\n${one(blankOut(x.text, false))}`);
    const notes = alts.concat(out.flatMap((x) => x.notes));
    $('notes').hidden = !notes.length;
    $('noteList').innerHTML = notes.map((y) => `<div style="white-space:pre-wrap;margin:4px 0">${esc(y)}</div>`).join('');
  }
  $('opts').addEventListener('change', (e) => {
    const x = e.target;
    if (x.dataset.opt) { st.opt[x.dataset.opt] = x.checked; render(); }
    else if (x.dataset.radio !== undefined) { st.opt['radio:' + x.dataset.radio] = x.value; render(); }
    else if (x.dataset.ch) { st.ch[x.dataset.ch] = +x.value; render(); }
    else if (x.dataset.rk) { st.rk = x.value; render(); }
  });
  const hEsc = (t) => esc(t).replace(/ /g, '\u00a0');
  const half = (t) => t.replace(/[０-９Ａ-Ｚａ-ｚ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xfee0));
  const LINEW = 28;
  const wid = (t) => [...t].reduce((a, c) => a + (/[\x20-\x7e]/.test(c) ? 0.5 : 1), 0);
  const spc = (x) => '　'.repeat(Math.floor(x)) + (x % 1 ? ' ' : '');
  const hang = (c) => `padding-left:${c}em;text-indent:-${c}em`;
  function blankOut(t, keepWidth) {
    const v = hf.blank === '【　】' ? null : hf.blank === '空白' ? '　' : '○';
    if (!v) return t;
    const r = t.replace(/【([^】\n]*)】/g, (m, x) => {
      const rep = /^[　 ]*$/.test(x) ? v : x;
      return keepWidth ? (rep + '　'.repeat(9)).slice(0, Math.max(rep.length, wid(m))) : rep;
    });
    return keepWidth ? r.replace(/[【】]/g, '　') : r;
  }
  const NUMS = '一二三四五六七八九十';
  const paren = (c) => '(' + NUMS[c.charCodeAt(0) - 0x3220] + ')';
  const one = (t, keepWidth) => {
    t = t.replace(/([甲乙丙丁戊己庚辛壬癸])○+/g, (m, a) => (keepWidth ? a + '　'.repeat(m.length - 1) : a));
    t = t.replace(/○{2,}/g, (m) => (keepWidth ? '○' + '　'.repeat(m.length - 1) : '○'));
    return keepWidth ? t : t.replace(/[㈠-㈩]/g, paren);
  };
  const PCOL = LINEW - wid('國民身分證統一編號：') - 5 - 1;
  const padR = (t) => { const r = Math.max(0, LINEW - wid(t)); return '　'.repeat(Math.floor(r)) + (r % 1 ? ' ' : '') + t; };
  const FOOTS = ['日期、署名', '正本、書記官', '正本、再議教示、書記官'];
  function fillDate(t) {
    let r = LINEW - wid(t);
    const keys = ['日', '月', '年'];
    let k = 0, guard = 0;
    while (r >= 1 && guard++ < 60) {
      const ch = keys[k++ % 3], i = t.lastIndexOf(ch);
      if (i > 0 && /[　 ]/.test(t[i - 1])) { t = t.slice(0, i) + '　' + t.slice(i); r -= 1; }
    }
    return t;
  }
  let nianCol = 15;
  const nameCol = () => nianCol + 4;
  function alignSign(t) {
    const ch = [...t];
    let seen = 0, col = 0;
    for (const c of ch) { if (!/[　 ]/.test(c)) { if (++seen === 2) break; } col += wid(c); }
    return spc(Math.max(0, nianCol - col)) + t;
  }
  function todayLine() {
    const n = new Date(), y = String(n.getFullYear() - 1911), mo = String(n.getMonth() + 1), d = String(n.getDate());
    const f = (x) => (x.length < 2 ? x + ' ' : x);
    return '中　　華　　民　　國　 ' + y + '　　年　　' + f(mo) + '　　月　　' + f(d) + '　　日';
  }
  const isDate = (t) => /^中[　 ]*華[　 ]*民[　 ]*國[\s\S]*日$/.test(t);
  function layout(p) {
    const L0 = clean(p.text).split('\n');
    const L = [];
    const LEAD = '\u0001';
    L0.forEach((l, i) => {
      const nx = (L0[i + 1] || '').trimStart();
      const m = false && /^[㈠-㈩⑴-⒇]/.test(nx) && l.match(/^(.*[。；])([^。；]{1,12}：)$/);
      if (m) { L.push(m[1], LEAD + m[2]); } else L.push(l);
    });
    const res = [];
    let c1 = null, c2 = null, n1 = null;
    const body = !p.hk && !FOOTS.includes(p.title) && p.title !== '致送';
    for (let i = 0; i < L.length; i++) {
      const l = L[i];
      if (l[0] === '┌') {
        const blk = [];
        while (i < L.length && /^[┌│├└]/.test(L[i])) { blk.push(L[i]); if (L[i++][0] === '└') break; }
        i--;
        res.push({ table: blk });
        continue;
      }
      const sp = l.match(/^[　 ]*/)[0], n = wid(sp), t = l.slice(sp.length);
      if (!t) { res.push({ t: '', raw: l }); continue; }
      if (p.hk) {
        const k = p.hk[i];
        if (k === 'title') res.push({ t, b: 1, raw: t });
        else if (k === 'case') res.push({ t: l, al: 'R', raw: padR(l) });
        else if (k === 'party') {
          const u = one(l);
          const m = u.match(/^([　 ]*)(\u0002?)(被[　 ]*告|告[　 ]*訴[　 ]*人|被[　 ]*害[　 ]*人|告[　 ]*發[　 ]*人)[　 ]+(\S+)[　 ]+(.*)$/);
          if (m) {
            m.splice(2, 2, m[2] ? spc(wid(m[3])) : m[3]);
            let h = m[1] + m[2] + '　' + m[3] + '　'.repeat(Math.max(0, 3 - wid(m[3])));
            h += spc(Math.max(1, PCOL - wid(h))) + m[4];
            res.push({ t: h, css: hang(PCOL), raw: h });
          } else if (n >= 6) {
            const tt = t.replace(/：【[^】\n]*】號$/, '：' + '　'.repeat(5) + '號');
            res.push({ t: spc(PCOL) + tt, css: hang(PCOL + 1), raw: spc(PCOL) + tt });
          } else res.push({ t: l, css: hang(n + 6), raw: l });
        } else res.push({ t: l, raw: l });
        continue;
      }
      if (FOOTS.includes(p.title)) {
        if (isDate(t)) { const d = fillDate(/\d/.test(t) ? t : todayLine()); nianCol = wid(d.slice(0, d.indexOf('年'))); res.push({ t: d, raw: d }); }
        else if (/官/.test(t) && wid(t) <= 14) { const a = alignSign(/^檢[　 ]*察[　 ]*官/.test(t) ? t.replace(/[　 ]*○+$/, '') : t); res.push({ t: a, raw: a }); }
        else if (hf.second.trim() && t === hf.second.trim()) { const a = spc(nameCol()) + t; res.push({ t: a, raw: a }); }
        else res.push({ t: l, raw: l });
        continue;
      }
      if (p.title === '致送') { const x = /^此/.test(t) ? '　　' + t : t; res.push({ t: x, raw: x }); continue; }
      if (!body) { res.push({ t: l, raw: l }); continue; }
      let m;
      if (t[0] === LEAD) {
        const tt = t.slice(1), nx = (L[i + 1] || '').trimStart();
        const c = /^[㈠-㈩]/.test(nx) ? (c1 == null ? n : c1) + 2 : (c2 != null ? c2 : c1 != null ? c1 : n) + 1;
        res.push({ t: spc(c) + tt, css: hang(c), raw: spc(c) + tt });
        continue;
      }
      if (n >= 2 && wid(t) <= 10 && !/[、。，：；]/.test(t)) { c1 = c2 = n1 = null; const h = '　'.repeat(4) + t; res.push({ t: h, raw: h }); continue; }
      if (/^上列/.test(t)) { c1 = c2 = n1 = null; res.push({ t: l, raw: l }); continue; }
      if ((m = t.match(/^[一二三四五六七八九十]+、/))) { c1 = n + wid(m[0]); c2 = null; n1 = n; res.push({ t: spc(n) + t, css: hang(c1), raw: l }); continue; }
      if (t.match(/^[㈠-㈩]/)) { const s0 = n1 != null ? n1 : n;  const tt = paren(t[0]) + t.slice(1); c2 = s0 + wid(paren(t[0])); res.push({ t: spc(s0) + tt, css: hang(c2), raw: spc(s0) + tt }); continue; }
      if ((m = t.match(/^([⑴-⒇]|\d+\.|[０-９]+．)/)) && c1 != null) { const s0 = c2 != null ? c2 : c1; res.push({ t: spc(s0) + t, css: hang(s0 + wid(m[0])), raw: spc(s0) + t }); continue; }
      if (c1 != null) { const c = c2 != null ? c2 : c1; res.push({ t: spc(c) + t, css: hang(c), raw: spc(c) + t }); continue; }
      res.push({ t: l, raw: l });
    }
    return res;
  }
  function boxToTable(lines) {
    const bars = (l) => [...l].reduce((a, c, i) => (c === '│' ? a.concat(i) : a), []);
    const first = lines.find((l) => l[0] === '│');
    const cols = bars(first);
    const widths = cols.slice(1).map((c, i) => Math.max(3, c - cols[i] - 1));
    const rows = [];
    let row = null;
    for (const l of lines) {
      if (l[0] === '│') {
        if (!row) { row = widths.map(() => ''); rows.push(row); }
        const ch = [...l];
        widths.forEach((w, i) => {
          let seg = ch.slice(cols[i] + 1, cols[i + 1]).join('');
          const open = (row[i] + seg).split('【').length - (row[i] + seg).split('】').length;
          if (open <= 0) seg = seg.replace(/[　 ]+$/, '');
          row[i] += seg;
        });
      } else row = null;
    }
    rows.forEach((r) => r.forEach((c, i) => { r[i] = half(c); }));
    rows.forEach((r) => r.forEach((c, i) => { r[i] = one(blankOut(c, false)); }));
    const numCol = /^編號/.test(rows[0][0]);
    const parts = (t) => t.split(/(?<=\S)(?=[①-⑳⑴-⒇])|(?<=[^\d.\s])(?=\d{1,2}\.(?!\d))|(?<=[^（\s])(?=（[^）]{1,5}）$)/).filter((x) => x)
      .map((x) => x.replace(/^（([^）]{1,5})）$/, '($1)'));
    const CELLPAD = 0.75;
    const body = rows.slice(1);
    const colParts = (i) => body.flatMap((r) => parts(r[i]));
    const maxW = (arr) => arr.reduce((m, x) => Math.max(m, wid(x)), 0);
    const isPh = (i) => body.every((r) => /^[○　 ]*$/.test(r[i]));
    const LONG = /手法|方式|方法|證據|待證|事實|內容|地點|備註|理由/;
    const need = rows[0].map((h, i) => {
      const ps = colParts(i);
      if (i === 0 && numCol) return Math.max(2, maxW(ps));
      if (/被害人|告訴人|姓名|被告/.test(h)) return Math.max(3, maxW(ps));
      if (/時間|日期/.test(h)) {
        const ds = ps.flatMap((x) => x.match(/^[①-⑳⑴-⒇]?\d{2,3}年\d{1,2}月\d{1,2}日/g) || []);
        return Math.max(6, maxW(ds));
      }
      if (/金額/.test(h)) return Math.max(4, maxW(ps));
      if (/帳戶|帳號/.test(h)) return Math.min(8, Math.max(4, maxW(ps)));
      const L = maxW(ps);
      if (/^編號\s*\d/.test(h)) return 15;
      if (LONG.test(h) || L > 8) return isPh(i) ? 8 : Math.min(15, Math.max(8, Math.ceil(L / 3)));
      return Math.max(isPh(i) ? 4 : 2, L, Math.ceil(wid(h.replace(/（[^）]*）$/, '')) / 2));
    });
    const fin = need.map((w) => w + CELLPAD);
    const cell = (t) => {
      const p = parts(t);
      if (p.length < 2) return hEsc(p[0] || '');
      return p.map((x) => { const m = x.match(/^([①-⑳⑴-⒇]|\d{1,2}\.)/); return m ? `<div style="${hang(wid(m[0]))}">${hEsc(x)}</div>` : `<div>${hEsc(x)}</div>`; }).join('');
    };
    const td = (t, w, i) => `<td width="${((w * 100) / LINEW).toFixed(1)}%"${i === 0 && numCol ? ' style="text-align:center"' : ''}>${cell(t)}</td>`;
    const sum = fin.reduce((a, b) => a + b, 0);
    const ITEM = /^[①-⑳]/;
    const trs = rows.map((r, ri) => {
      const its = r.map((c) => { const p = parts(c); return ri > 0 && p.length > 1 && p.every((x) => ITEM.test(x)) ? p : null; });
      const k = Math.max(1, ...its.map((p) => (p ? p.length : 1)));
      if (k < 2) return `<tr>${r.map((c, i) => td(c, fin[i], i)).join('')}</tr>`;
      const span = (i) => td(r[i], fin[i], i).replace('<td ', `<td rowspan="${k}" `);
      const sub = (i, j) => td(its[i][j] || '', fin[i], i);
      const out = [`<tr>${r.map((c, i) => (its[i] ? sub(i, 0) : span(i))).join('')}</tr>`];
      for (let j = 1; j < k; j++) out.push(`<tr>${r.map((c, i) => (its[i] ? sub(i, j) : '')).join('')}</tr>`);
      return out.join('');
    });
    return `<table width="${((sum * 100) / LINEW).toFixed(1)}%">${trs.join('')}</table>`;
  }
  const AL = { R: 'text-align:right', J: 'text-align:justify;text-align-last:justify', C: 'text-align:center' };
  function bodyHtml(parts) {
    const o = [];
    for (const p of parts) for (const x of layout(p)) {
      if (x.table) { o.push(boxToTable(x.table)); continue; }
      if (!x.t) { o.push('<div><br></div>'); continue; }
      const sty = [x.css, x.al && AL[x.al], x.b && 'text-align:left'].filter(Boolean).join(';');
      const tx = hEsc(half(one(blankOut(x.t, false))));
      o.push(x.b ? `<div class="he-h1" style="${sty}"><span ref="style" style="display:inline;-webkit-text-stroke-width:0.5px">${tx}</span></div>` : `<div${sty ? ` style="${sty}"` : ''}>${tx}</div>`);
    }
    return o.join('');
  }
  const toHtml = (parts) => `<html><body><!--StartFragment-->${bodyHtml(parts)}<!--EndFragment--></body></html>`;
  const toPlain = (parts) => parts.map((p) => layout(p).map((x) => (x.table ? x.table.map((l) => one(blankOut(l, true), true)).join('\n') : half(one(blankOut(x.raw, false))))).join('\n')).join('\n');
  async function copy(parts) {
    const t = toPlain(parts);
    let ok = false;
    try {
      if (window.ClipboardItem) {
        await navigator.clipboard.write([new ClipboardItem({ 'text/html': new Blob([toHtml(parts)], { type: 'text/html' }), 'text/plain': new Blob([t], { type: 'text/plain' }) })]);
        ok = true;
      }
    } catch (e) {}
    if (!ok) {
      const h = toHtml(parts);
      const on = (e) => { e.clipboardData.setData('text/html', h); e.clipboardData.setData('text/plain', t); e.preventDefault(); };
      document.addEventListener('copy', on);
      document.execCommand('copy');
      document.removeEventListener('copy', on);
    }
    const el = $('toast'); el.classList.add('on'); setTimeout(() => el.classList.remove('on'), 1200);
    $('copy').textContent = '已複製 ✓'; setTimeout(() => { $('copy').textContent = '複製全文'; }, 1500);
  }
  const ALT = /替換|加入）$/;
  const ready = () => out.filter((x) => x.text.trim() && !ALT.test(x.title));
  $('copy').onclick = () => copy(ready());
  const HF_FIELDS = ['cause', 'office', 'caseNo', 'court', 'courtSimple', 'victim', 'party', 'foot', 'second', 'clerk', 'lawHead', 'blank'];
  function drawHF() { HF_FIELDS.forEach((k) => { $('hf_' + k).value = hf[k]; }); }
  HF_FIELDS.forEach((k) => $('hf_' + k).addEventListener('input', (e) => {
    hf[k] = e.target.value;
    try { localStorage.setItem(HF_KEY + st.unit, JSON.stringify(hf)); } catch (x) {}
    render();
  }));
  $('hf_reset').onclick = () => { try { localStorage.removeItem(HF_KEY + st.unit); } catch (x) {} loadHF(); drawHF(); render(); };
  function drawUnit() {
    const list = (st.myUnit ? [st.myUnit] : []).concat(Object.keys(UNITS).filter((u) => u !== st.myUnit));
    $('unit').innerHTML = list.map((u) => `<button class="chip${u === st.unit ? ' on' : ''}" data-unit="${esc(u)}">${esc(u)}</button>`).join('')
      + `<span style="display:inline-flex;gap:4px;align-items:center;margin-left:6px">其他 <input id="unitName" placeholder="兩個字，例如：臺北、新北" size="10" style="width:9em;display:inline-block;margin:0"><button class="chip" type="button" id="unitGo">使用</button></span>`
      + `<div class="hint" style="margin-top:4px">表頭：${esc(unitDef(st.unit).office)}；法院：${esc(unitDef(st.unit).court)}</div>`;
    const go = () => {
      const n = unitNorm($('unitName').value);
      if (n.length < 2) { $('unitName').focus(); $('unitName').placeholder = '請輸入兩個字以上，例如：屏東'; $('unitName').value = ''; return; }
      st.unit = n; if (!UNITS[n]) st.myUnit = n;
      loadHF(); drawHF(); drawUnit(); render();
    };
    $('unitGo').onclick = go;
    $('unitName').onkeydown = (e) => { if (e.key === 'Enter') { e.preventDefault(); go(); } };
    $('hf_reset').textContent = '還原預設（' + st.unit + '）'; }
  $('unit').addEventListener('click', (e) => { const b = e.target.closest('button[data-unit]'); if (!b) return; st.unit = b.dataset.unit; loadHF(); drawHF(); drawUnit(); render(); });
  drawUnit();
  drawHF();
  const setVics = (n) => {
    n = Math.max(1, Math.min(PRL.MAX_VIC, n | 0 || 1));
    while (PPL.vics.length < n) PPL.vics.push({ name: '', sue: true });
    PPL.vics.length = n;
    while (COND.amts.length < n) COND.amts.push('');
    COND.amts.length = n;
    ['cnt', 'cnt2'].forEach((k) => { while (COND[k].length < n) COND[k].push(1); COND[k].length = n; });
  };
  $('inp').addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    const ds = b.dataset;
    if (ds.doc) st.doc = ds.doc;
    else if (ds.role) { st.role = ds.role; st.table = null; st.npOff = {}; st.npSel = ['', '', '']; }
    else if (ds.seg) { st.seg = ds.seg; PPL.date = ''; $('date').value = ''; $('dateMsg').textContent = ''; }
    else if (ds.nd) PPL.nd = +ds.nd;
    else if (ds.ndstep) PPL.nd = Math.max(1, Math.min(5, PPL.nd + +ds.ndstep));
    else if (ds.cnt) { const i = +ds.i; COND[ds.cnt][i] = Math.max(1, Math.min(20, (COND[ds.cnt][i] || 1) + +ds.d)); }
    else if (ds.cntset) COND[ds.cntset][+ds.i] = +ds.v;
    else if (ds.layers) st.layers = Math.max(2, +ds.layers);
    else if (ds.layerstep) st.layers = Math.max(2, Math.min(5, (st.layers || 2) + +ds.layerstep));
    else if (ds.qx) { drawQx(); $('qx').showModal(); return; }
    else if (ds.nv) setVics(+ds.nv);
    else if (ds.nvstep) { if (stepHeld) { stepHeld = false; return; } setVics(PPL.vics.length + +ds.nvstep); }
    else if (ds.plea) st.opt['被告否認'] = ds.plea === 'deny';
    else if (ds.method) st.method = ds.method;
    else return;
    update();
  });
  $('inp').addEventListener('change', (e) => {
    const x = e.target, ds = x.dataset;
    if (ds.rolesel) { if (!x.value) return; st.role = x.value; st.table = null; st.npOff = {}; st.npSel = ['', '', '']; }
    else if (ds.methodsel) { if (!x.value) return; st.method = x.value; }
    else if (ds.npc) st.npOff[ds.npc] = !x.checked;
    else if (ds.npx !== undefined) st.npSel[+ds.npx] = x.value;
    else if (ds.vsue !== undefined) PPL.vics[+ds.vsue].sue = x.checked;
    else if (ds.att !== undefined) COND.attempt = ds.att === '1';
    else if (ds.aggr) COND.aggr[ds.aggr] = x.checked;
    else if (ds.nosummon) st.nosummon = x.checked;
    else if (ds.tpl) st.tpl = x.checked;
    else return;
    update();
  });
  $('inp').addEventListener('input', (e) => {
    const x = e.target, ds = x.dataset;
    if (ds.dname !== undefined) PPL.defs[+ds.dname] = x.value;
    else if (ds.vname !== undefined) PPL.vics[+ds.vname].name = x.value;
    else if (ds.amt !== undefined) COND.amts[+ds.amt] = x.value;
    else if (ds.gain) COND.gain = x.value;
    else if (x.id === 'date') {
      const d = parseDate(x.value);
      PPL.date = d ? d.text : '';
      if (d) { st.seg = segOf(d.n); $('tl').querySelectorAll('button').forEach((b) => b.classList.toggle('on', b.dataset.seg === st.seg)); }
      $('dateMsg').textContent = x.value.trim() && !d ? '格式如 115/3/22' : d ? '→ ' + seg().label : '';
    } else return;
    later();
  });
  let stepTimer = null, stepHeld = false;
  const stopStep = () => { clearTimeout(stepTimer); clearInterval(stepTimer); stepTimer = null; };
  $('inp').addEventListener('pointerdown', (e) => {
    const b = e.target.closest('button[data-nvstep]'); if (!b) return;
    const dlt = +b.dataset.nvstep; stepHeld = false;
    stopStep();
    stepTimer = setTimeout(() => { stepTimer = setInterval(() => { stepHeld = true; const n0 = PPL.vics.length; setVics(n0 + dlt); if (PPL.vics.length !== n0) update(); else stopStep(); }, 120); }, 500);
  });
  ['pointerup', 'pointerleave', 'pointercancel'].forEach((ev) => $('inp').addEventListener(ev, stopStep));
  $('newCase').onclick = () => {
    Object.assign(PPL, { nd: 1, defs: ['', '', '', '', ''], vics: [{ name: '', sue: true }], date: '' });
    Object.assign(COND, { amts: [''], cnt: [1], cnt2: [1], gain: '', attempt: false, aggr: {} });
    Object.assign(st, { opt: {}, ch: {}, method: '', npOff: {}, npSel: ['', '', ''], nosummon: false, rk: '' });
    $('date').value = ''; $('dateMsg').textContent = '';
    update();
  };
  $('zoomIn').onclick = () => { st.zoom = Math.min(1.4, +(st.zoom + 0.1).toFixed(2)); drawResult(); };
  $('zoomOut').onclick = () => { st.zoom = Math.max(0.5, +(st.zoom - 0.1).toFixed(2)); drawResult(); };
  $('setBtn').onclick = () => $('set').showModal();
  $('setClose').onclick = () => $('set').close();
  $('qxClose').onclick = () => $('qx').close();
  const applyUnit = (u) => {
    u = String(u || '').trim();
    if (!u || /警|分局|派出所|大隊/.test(u)) return;
    const n = unitNorm(u); if (n.length < 2) return;
    st.unit = n; if (!UNITS[n]) st.myUnit = n;
    loadHF(); drawHF(); drawUnit();
  };
  window.FraudApp = {
    getPrefs: () => ({ doc: st.doc, role: st.role, seg: st.seg, zoom: st.zoom, tpl: st.tpl !== false, opt: Object.fromEntries(Object.entries(st.opt).filter(([, v]) => typeof v === 'boolean' || typeof v === 'string')) }),
    applyPrefs: (p) => {
      const x = (p && p.prefs) || {};
      ['doc', 'role', 'seg', 'zoom'].forEach((k) => { if (x[k] != null) st[k] = x[k]; });
      if ('tpl' in x) st.tpl = x.tpl !== false;
      if (x.opt && typeof x.opt === 'object') st.opt = Object.assign({}, x.opt);
      st.table = null;
      applyUnit(p && p.unit);
      update();
    },
    applyUnit: (u) => { applyUnit(u); update(); },
  };
  $('ver').textContent = $('ver2').textContent = VERSION;
  update();
})();
