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
  const st = { doc: D.docs[0].id, role: null, seg: 'S6', table: null, opt: {}, ch: {}, unit: '基隆', method: '', npOn: {}, npSel: ['', '', ''], nosummon: false, zoom: 0.75, tpl: true };
  try { localStorage.removeItem('fraudDrafts.acct'); } catch (e) {}
  try { const o = JSON.parse(localStorage.getItem('fraudDrafts.sel') || '{}'); ['doc', 'role', 'seg', 'unit', 'unitName', 'myUnit', 'zoom', 'tpl', 'layers', 'polBy'].forEach((k) => { if (o[k] != null) st[k] = o[k]; }); } catch (e) {}
  st.zoom = Math.min(1.4, Math.max(0.5, +st.zoom || 0.85));
  st.opt = st.opt || {}; st.ch = st.ch || {};
  const DOCS = ['indict', 'nonpros', 'summary', 'defer'].map((id) => D.docs.find((d) => d.id === id)).filter((d) => d && (D.showAll || ['indict', 'nonpros'].includes(d.id)));
  if (!DOCS.find((x) => x.id === st.doc)) st.doc = DOCS[0].id;
  const VERSION = 'v1.11';
  const VERSION_DATE = '115年12月12日';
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
  const OFFICES = ['臺北', '新北', '士林', '桃園', '新竹', '苗栗', '臺中', '彰化', '南投', '雲林', '嘉義', '臺南', '橋頭', '高雄', '屏東', '臺東', '花蓮', '宜蘭', '基隆', '澎湖', '金門', '連江'];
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
    if (hf.party.trim()) P.defs.forEach((nm, i) => {
      add(hf.party.replace(/^([　 ]*)(被[　 ]*告[　 ]*)\S+/, (m0, a, lab) => a + (i && !PPL.dfz[i - 1] ? '\u0002' : '') + lab + nm), 'party');
      if (PPL.dfz[i]) add('　　選任辯護人　○律師', 'party');
    });
    return { text: lines.join('\n'), title: hk.indexOf('title'), hk };
  }
  const courtFix = (t) => (hf.court && hf.court !== SRC_COURT ? t.split(SRC_COURT).join(hf.court) : t);
  const roles = () => D.roles[st.doc];
  const seg = () => SEGS.find((x) => x.id === st.seg);
  let FILL = {};
  const E = window.Fraud, R = window.FraudRules, MK = window.FraudMarkup, PRL = window.FraudPeople;
  const PPL = { nd: 1, defs: [''], dfz: [false], vics: [{ name: '', sue: true }], date: '' };
  const COND = { amts: [''], amw: [''], amy: [''], cnt: [1], cnt2: [1], gain: '', gw: '', gy: '', attempt: false, aggr: {} };
  const ROLE_TOP = { indict: ['help_account', 'face', 'runner', 'leader'], nonpros: ['help_account', 'help_phone', 'runner', 'account_withdraw'] };
  const AGGR_UI = [
    ['official', '冒用政府機關或公務員名義'], ['online', '以網路等傳播工具對公眾散布'], ['deepfake', '電腦合成不實影像、聲音'],
    ['overseas', '境外設備對境內犯罪'], ['minor', '利用或與未滿18歲、滿80歲、外籍人士共同犯罪'],
  ];
  const parseAmt = (x) => {
    const s = String(x || '').replace(/[０-９．]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xFEE0)).replace(/[,，、\s元]/g, '').replace(/新臺幣|台幣|臺幣/g, '').replace(/萬+/g, '萬');
    const w = /^(\d+(?:\.\d+)?)萬(\d+)$/.exec(s); if (w) return Math.round(+w[1] * 1e4 + +w[2]);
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
  const npPicked = () => { const r = npRest(); const a = npTop5().filter((x) => st.npOn[x]); st.npSel.slice(0, Math.min(3, r.length)).forEach((x) => { if (r.includes(x) && !a.includes(x)) a.push(x); }); return a; };
  const layName = () => ({ multi: '第二層', runner: '提領', collector: '提領', book: '領取' })[ER().cols || ''] || '';
  const npName = (id) => (npList().find((x) => x.id === id) || {}).name || id;
  const curMethod = () => { const l = methods().map((m) => m.id); return l.includes(st.method) ? st.method : l[0] || ''; };
  let dCache = { k: null, d: null, J: null };
  function draft() {
    const J = condActive() ? condJudge() : null;
    const k = JSON.stringify([st.opt, st.doc, st.role, seg().p, PPL.nd, PPL.defs.slice(0, PPL.nd), PPL.dfz.slice(0, PPL.nd), PPL.vics, PPL.date, polName(), curMethod(), npPicked(), st.nosummon, amtList(), condAggr(), attemptOn(), COND.cnt, COND.cnt2, st.tpl, st.layers]);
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
          terms: got.map((v) => ({ no: v.no, amt: v.amt, term: v.term, lawName: v.lawName })),
          victims: PPL.vics.map((_, i) => { const v = J.victims[i]; return { no: i + 1, amt: v ? v.amt : 0, tier: v && v.amt > 0 ? v.tier || '' : '' }; }) };
      }
    };
    const on = (tags) => { firstRebut = tags.find((x) => /^反駁/.test(x)) || null; return new Set(tags.filter(isOn)); };
    const d = MK.build(E, st.doc, st.role, seg().p, { fixed, on });
    if (J) {
      if (got.length < PPL.vics.length) d.sections[d.sections.length - 1].notes.push('※有被害人沒填金額：第43條門檻只判斷有填金額的被害人。');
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
  const pick3 = (cur, max, setA, stepA, unit) => [1, 2, 3].map((n) => chip(n === cur, setA(n), n + unit)).join('') + `<span class="stepper"><button type="button" class="chip step minus" ${stepA(-1)}${cur <= 1 ? ' disabled' : ''} aria-label="少一">－</button><b class="cnt">${cur}${unit}</b><button type="button" class="chip step plus" ${stepA(1)}${cur >= max ? ' disabled' : ''} aria-label="多一">＋</button></span>`;
  const chip = (on, attr, label) => `<button type="button" class="chip${on ? ' on' : ''}" ${attr}>${esc(label)}</button>`;
  function pickRow(list, cur, top, key, dis) {
    dis = dis || {};
    const tops = list.filter((x) => top.includes(x.id)).sort((a, b) => top.indexOf(a.id) - top.indexOf(b.id));
    const rest = list.filter((x) => !top.includes(x.id));
    const inRest = rest.some((x) => x.id === cur);
    return tops.map((x) => chip(x.id === cur, `data-${key}="${x.id}"` + (dis[x.id] ? ' disabled title="' + esc(dis[x.id]) + '"' : ''), x.name + (dis[x.id] ? '（本段不能選）' : ''))).join('')
      + (rest.length ? `<select class="more${inRest ? ' on' : ''}" data-${key}sel="1"><option value="">其他…</option>${rest.map((x) => `<option value="${x.id}"${x.id === cur ? ' selected' : ''}${dis[x.id] ? ' disabled' : ''}>${esc(x.name + (dis[x.id] ? '（本段不能選：' + dis[x.id] + '）' : ''))}</option>`).join('')}</select>` : '');
  }
  const early22 = () => ['S1', 'S2', 'S3'].includes(st.seg);
  let sw22 = false;
  function guard22() {
    if (st.role === 'account22' && early22() && roles().find((r) => r.id === 'help_account')) { st.role = 'help_account'; st.table = null; st.npOn = {}; st.npSel = ['', '', '']; sw22 = true; return true; }
    if (!early22()) sw22 = false;
    return false;
  }
  function drawInputs() {
    $('doc').innerHTML = DOCS.map((d) => chip(d.id === st.doc, `data-doc="${d.id}"`, d.name)).join('');
    if (!roles().find((r) => r.id === st.role)) { st.role = (ROLE_TOP[st.doc] || [])[0] || roles()[0].id; st.table = null; }
    guard22();
    $('role').innerHTML = pickRow(roles(), st.role, ROLE_TOP[st.doc] || ROLE_TOP.indict, 'role', early22() ? { account22: '行為時不罰' } : {})
      + (sw22 ? '<div class="warn" style="width:100%;margin:4px 0 0">⚠ 無正當理由交付帳戶（洗錢防制法第22條，原第15條之2）112年6月16日才施行，本段行為時不罰（刑法第1條），不能選；已改選「提供帳戶（幫助詐欺、幫助洗錢）」。</div>' : '');
    $('tl').innerHTML = SEGS.map((s) => `<button type="button" class="${s.id === st.seg ? 'on' : ''}" data-seg="${s.id}" title="${s.label}">${s.label.replace('～', '～<br>')}</button>`).join('');
    const P = people();
    $('defs').innerHTML = '<div class="row">人數 ' + pick3(PPL.nd, PRL.MAX_DEF, (n) => `data-nd="${n}"`, (d) => `data-ndstep="${d}"`, '人') + '<span class="hint">姓名空白＝用代號</span></div>'
      + '<div class="g3">' + Array.from({ length: PPL.nd }, (_, i) => `<div class="pc"><span class="no">${i + 1}</span><input type="text" data-dname="${i}" value="${esc(PPL.defs[i] || '')}" placeholder="${esc(PRL.code(i).replace(/○+$/, ''))}" size="5"><label class="sue" title="有選任辯護人"><input type="checkbox" data-dfz="${i}"${PPL.dfz[i] ? ' checked' : ''}>辯護人</label></div>`).join('') + '</div>';
    const nv = PPL.vics.length;
    $('vics').innerHTML = '<div class="row">人數 ' + pick3(nv, PRL.MAX_VIC, (n) => `data-nv="${n}"`, (d) => `data-nvstep="${d}"`, '人') + '<span class="hint">按住＋／－可連續加減</span></div>'
      + '<div class="g2">' + PPL.vics.map((v, i) => `<div class="pc"><span class="no">${i + 1}</span><input type="text" data-vname="${i}" value="${esc(v.name)}" placeholder="${esc(PRL.code(PPL.nd + i).replace(/○+$/, ''))}" size="5"><label class="sue"><input type="checkbox" data-vsue="${i}"${v.sue ? ' checked' : ''}> 提告</label><span class="hint">${v.sue ? '告訴人' : '被害人'}</span></div>`).join('') + '</div>';
    drawPol();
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
        + (condGang() ? '<div class="hint" style="width:100%">加重情狀（冒用公務員、網路散布等）、各被害人金額：在下面「進階」填。</div>' : '');
    }
    const S = seg();
    const r = roles().find((x) => x.id === st.role);
    const w = Object.entries(S.warn).filter(([k]) => k === r.id || (k !== 'account22' && ['gang', 'leader'].includes(r.kind))).map(([, v]) => v);
    $('law').innerHTML = `<b>這段適用（${S.label}）</b><ul>${S.laws.map((x) => `<li>${esc(x)}</li>`).join('')}</ul><div>${esc(S.cmp)}</div><div>${esc(NOTE_ALL)}</div>` + (w.length ? `<div style="color:var(--warnink);margin-top:4px">${w.map((x) => '⚠ ' + esc(x)).join('<br>')}</div>` : '');
    if (!st.table || !D.tables.find((t) => t.id === st.table)) st.table = D.roleTable[st.role];
    drawCond();
    hdrQA();
  }
  function hdrQA() {
    const np = st.doc === 'nonpros';
    setQ('q_role', '角色決定論罪：\n・提供帳戶、提供門號：幫助犯（刑法第30條），不具體求刑。\n・無正當理由交付帳戶：洗錢防制法第22條（沒有幫助詐欺、洗錢之不確定故意時才用；刑事處罰須期約或收受對價、交付合計3個以上帳戶，或經裁處告誡後5年內再犯）。\n・提款車手、收水、面交、取簿手、假幣商、話務、招募者、提供帳戶並自己提領：三人以上共同詐欺正犯（刑法第339條之4），可具體求刑；113年8月2日以後的行為，單一被害人金額達第43條門檻或有第44條情狀時，才改論條例之罪。\n・招募者：招募他人加入犯罪組織，另可能成立組織犯罪防制條例第4條第1項，請依案情自行加寫。\n・指揮、主持：另論組織犯罪防制條例第3條第1項前段；有條例第44條情狀時論條例第44條第3項。\n・電腦詐欺：刑法第339條之3。\n常用的放按鈕，其餘在「其他…」。');
    setQ('q_time', '犯罪時間決定適用哪一版法律，以行為終了日判斷（跨越分界日的也一樣）。輸入日期會自動選段；選段時看下面那排分界日。\n要不要新舊法比較、為什麼，見下方「新舊法比較」的「？」；詐欺犯罪危害防制條例適不適用，見下方「詐欺犯罪危害防制條例」的「？」。');
    setQ('q_defs', '姓名空白時用代號（甲、乙…），複製時「甲○○」寫成「甲」。勾「辯護人」會在表頭該被告下加「選任辯護人」一行。被告2人以上：全文第一次寫「甲、乙（下稱被告2人）」，以後寫「被告2人」。');
    setQ('q_vics', '勾「提告」＝告訴人，沒勾＝被害人。會影響：案經只列告訴人；不起訴表頭告訴人欄只列告訴人；再議依有無告訴人自動判斷；證據清單寫「證人即告訴人」或「被害人」。\n犯罪事實、意旨一律寫「如附表所示被害人」「致其陷於錯誤」，不列姓名、不分人數，改人數時本文不用動，只改附表。\n被害人2人以上：' + (condGang() || ER().kind === 'computer' ? '正犯每一被害人一罪，分論併罰（罪數＝被害人數）。' : ER().kind === 'acct22' ? '無正當理由交付帳戶只論一罪，被害人數不影響罪數。' : '幫助犯以一個提供行為幫助詐騙多人，是一行為觸犯數罪名的想像競合（刑法第55條），從一重處斷，不分論併罰。'));
    setQ('q_pol', '案經只列有提告的被害人（第5項勾「提告」）；沒有人提告時寫「案經○報告偵辦」。\n分局寫「報告偵辦」，警察局本身（六都、基隆市警察局、刑事警察局等）寫「移送偵辦」，會自動接上（警察局局長是刑事訴訟法第229條的司法警察官，調查結果要移送；分局長是第230條的警察官長，調查情形要報告）。基隆預設第一分局；清單外的機關在框內打全名。沒選時留「○報告偵辦」。');
    setQ('q_method', np ? '不起訴理由依角色列出常見的，預設都不勾，每個理由各寫一段（不編號）；不需要的在「進階」取消，或直接在右邊刪掉；較少用的在「進階」的「其他」下拉加入（最多3個）。' : '選的手法會填進附表「詐欺手法」欄，每位被害人同一手法，再依案情改。坦承／否認：否認時證據清單寫「供述」，並列坦承與否認部分；起訴書不寫反駁辯解段。');
    setQ('q_tbl', '附表每位被害人一列；同一人交付兩次以上按＋，以①②③分列。多層帳戶可設轉匯層數（每多一層多一欄）；車手、收水另有「提領」筆數，取簿手有「領取」筆數。勾「最後多留一列空白範本」方便在書類系統複製增列。欄位多時自動改直式（每位被害人一個小表）。');
    setQ('q_adv', np ? '不起訴：在這裡選詐欺手法（附表）、增減不起訴理由、是否未傳喚被告逕為處分。' : '填了更精確：金額用來判斷詐欺犯罪危害防制條例第43條門檻；不填時論罪依勾選的加重情狀。填了金額，求刑刑度自動填入；沒填留空格。姓名、日期、金額只在這次畫面，不儲存。' + (condGang() && seg().p !== 'P0' ? '\n\n【法條競合】條例第43條、第44條是刑法第339條之4的特別規定（同一被害人只論一罪），符合時優先論條例，不另論刑法第339條之4。第43條和第44條同時符合時，依刑法第35條擇重：先比最重主刑的最高度，相同再比最低度；仍相同時依同條第3項比較選科、併科及次重主刑（得併科罰金的上限）。不另論想像競合；被害人金額落在不同段次時分組寫。' : '') + (!condGang() ? '\n\n【求刑】' + lawWhy().sent : ''));
    setQ('q_copy', '右邊只放書類本身（就是貼上會得到的樣子）；說明一律在左邊各項的「？」，提醒（※）在左邊「提醒」。\n「複製全文」同時放格式版（給書類系統、Word）和純文字；左邊的說明、提醒、選項都不會被複製。沒填的【　】依「設定」換成○（可改）。\n所犯法條：依預覽中勾選的「係犯…罪嫌」自動列出：刑法在前、依條號排列，其餘依出現順序；勾選改了會跟著變。書類系統會帶出條文全文。');
    setQ('q_unit', '單位決定表頭機關、「此致」法院與移送機關清單。其他單位輸入兩字以上簡稱（臺北、屏東）自動組全名。各單位的表頭、結尾設定分開記在這台電腦。');
  }
  const wy = (kw, ky, i, w, y) => `<input type="text" inputmode="decimal" data-wy="${kw},${ky}" data-k="${kw}" data-i="${i}" value="${esc(w || '')}" size="4" class="wan">萬<input type="text" inputmode="numeric" data-wy="${kw},${ky}" data-k="${ky}" data-i="${i}" value="${esc(y || '')}" size="5" class="yuan">元`;
  const amtEcho = (i) => { const raw = String(COND.amts[i] || '').trim(); if (!raw) return ''; const a = parseAmt(raw); return a > 0 ? `<span class="hint" data-echo="${i}">＝${esc(R ? R.money(a) : a + '元')}</span>` : `<span class="hint" data-echo="${i}" style="color:var(--warnink)">看不懂，請只填數字</span>`; };
  const qa = (txt, cls) => (txt ? `<details class="qa${cls ? ' ' + cls : ''}"><summary title="說明">？</summary><div>${esc(txt)}</div></details>` : '');
  function setQ(id, txt) { const el = $(id); if (!el || el.dataset.t === txt) return; el.dataset.t = txt; el.innerHTML = qa(txt); }
  function oldNew() {
    const S = seg(), p = S.p, k = ER().kind, gang = ['gang', 'leader'].includes(k);
    const early = ['S1', 'S2', 'S3'].includes(S.id);
    const hasML = (gang && st.role !== 'bookcourier') || k === 'computer' || (k === 'help' && !ER().phone);
    const o = {};
    if (k === 'acct22') {
      o.ml = p !== 'P0' ? '【洗錢防制法第22條：不用比較】行為時就是現行第22條，直接適用。'
        : early ? '【無正當理由交付帳戶：行為時不罰】第15條之2（現第22條）112年6月16日才施行，本段行為在施行前，不能論本罪（刑法第1條），只能考慮是否成立幫助詐欺、幫助洗錢；本段已不能選這個角色。'
        : '【第15條之2→第22條：不用比較罪名】行為時是112年6月14日增訂公布的第15條之2；113年8月2日只是條次改為第22條（僅條次變更及文字修正），不是法律變更，直接寫現行第22條。\n【自白減刑要注意】行為時第16條第2項只要「偵查及歷次審判中均自白」；現行第23條第3項另要求有所得時自動繳交全部所得。被告有所得而沒有繳交時，修正前第16條第2項較有利（刑法第2條第1項前段）；自白減刑段的條號在「擇一用語」選，預設修正前。';
    } else if (!hasML) {
      o.ml = ER().phone ? '【洗錢防制法：不涉及】提供門號只論幫助詐欺取財（刑法第30條、第339條），沒有洗錢罪名；刑法第339條行為後未修正，不用比較新舊法。'
        : p === 'P0' ? '【洗錢防制法：不論一般洗錢】取簿手沒有金流，不論洗錢防制法第19條；112年6月16日以後之行為另論同法第21條第1項第5款（原第15條之1，113年8月2日只是條次變更，適用現行第21條，不用比較）；所論刑法第339條之4第1項第2款行為後未修正（112年6月2日只增訂第4款），不用比較新舊法。'
        : '【洗錢防制法：第21條不用比較】取簿手沒有金流，不論洗錢防制法第19條，另論同法第21條第1項第5款（行為後未修正）；所論刑法第339條之4第1項第2款行為後也未修正，不用比較新舊法。';
    } else if (p === 'P0') {
      o.ml = '【洗錢防制法：要比較】' + (early ? '行為後洗錢防制法經112年6月14日（6月16日施行）、113年7月31日（8月2日施行）兩次修正' : '行為後洗錢防制法於113年7月31日修正（8月2日施行）') + '，依刑法第2條第1項比較新舊法。比較時要把法定刑、修正前第14條第3項的科刑上限、自白減刑要件一併納入，綜合比較後整體適用，不得割裂（最高法院113年度台上字第2303號、第2720號判決意旨）。'
        + (k === 'computer' ? '\n・本角色是電腦詐欺：前置犯罪是刑法第339條之3（7年以下，得併科70萬元以下罰金），修正前第14條第1項最重7年，同條第3項的上限也是7年，所以不生限制；修正後第19條第1項後段最重5年，所以預設「修正後較有利」，依刑法第2條第1項但書適用現行第19條第1項後段。（想像競合時，第339條之3最重7年，比修正後洗錢罪重，從一重論刑法第339條之3。）'
          : k === 'help' ? '\n・本角色是幫助犯（提供帳戶）：前置犯罪是普通詐欺（最重5年）。修正前第14條第1項雖是7年以下，但依同條第3項不得超過5年，量刑框架是2月至5年；修正後第19條第1項後段是6月至5年。上限相同、修正前下限較低，所以預設「修正前較有利」，依刑法第2條第1項前段適用修正前第14條第1項。'
          : '\n・本角色是三人以上共同詐欺的正犯：前置犯罪是刑法第339條之4（最重7年），修正前第14條第3項的上限也是7年；修正後最重5年，所以預設「修正後較有利」，依刑法第2條第1項但書適用現行第19條第1項後段。（加重詐欺是重罪，想像競合後從一重論刑法第339條之4，洗錢擇哪一版主要影響輕罪的法條與自白減刑條號。）')
        + (early ? '\n・自白減刑有三版：行為時（112年6月14日修正前）第16條第2項「偵查或審判中」自白即減輕；112年6月16日施行版改為「偵查及歷次審判中均自白」；現行第23條第3項另要求有所得時自動繳交全部所得。本段行為時的規定最寬，被告有自白時常以行為時法較有利。'
          : '\n・自白：本段行為在112年6月16日以後，修正前第16條第2項要「偵查及歷次審判中均自白」；現行第23條第3項另要求有所得時自動繳交全部所得。被告有所得而沒有繳交時，修正前較有利。')
        + '\n・結論依個案（有無自白、有無繳回所得）可能不同：在左邊「擇一用語」改。論罪段的洗錢法條、自白減刑條號要跟結論一致。';
    } else {
      o.ml = '【洗錢防制法：不用比較】行為在113年8月2日以後，行為時法就是現行洗錢防制法（第19條、第23條第3項），行為後未修正，不生新舊法比較問題，逕適用現行法。';
    }
    if (!gang) {
      o.cond = '【詐欺犯罪危害防制條例：不適用，所以沒有比較】條例的第43、44、47條以犯刑法第339條之4（三人以上共同等加重詐欺）為前提；本角色論' + (k === 'help' ? '幫助犯（刑法第30條）' : k === 'acct22' ? '洗錢防制法第22條' : '刑法第339條之3電腦詐欺') + '，不是條例所稱的詐欺犯罪，不適用條例，也就不寫條例的新舊法比較。';
    } else if (p === 'P0') {
      o.cond = '【詐欺犯罪危害防制條例第43、44條：不比較、不適用】條例113年7月31日公布、8月2日施行。第43條（高額詐欺）、第44條（複合加重）是就刑法第339條之4另成立獨立罪名的分則加重，行為時沒有這些規定，依刑法第1條不溯及既往，沒有新舊法比較問題，只論刑法第339條之4（最高法院113年度台上字第3358號判決意旨）。所以論罪段沒有條例的比較段。';
      o.c47 = '【第47條自白減刑：用113年版（修正前）】刑法本身沒有加重詐欺的自白減刑，第47條是新增的減刑規定，113年8月2日施行的規定是行為後較有利於被告的法律，依刑法第2條第1項但書適用。115年1月21日修正後改為「得減」並增加6個月內付清調解或和解金額的條件，較不利，所以寫「修正前詐欺犯罪危害防制條例第47條前段」。所稱「犯罪所得」指被告實際取得的個人所得（最高法院113年度台上大字第4096號刑事大法庭裁定意旨）。';
    } else if (p === 'P1') {
      o.cond = '【詐欺犯罪危害防制條例：要比較，修正前較有利】行為時是113年版條例；115年1月21日修正公布、同月23日施行。修正後：第43條門檻由500萬元降為100萬元並增設中段（1千萬元），第44條第1項增訂第3款，第47條自白減刑由必減改為「得減輕」，並增加偵查中首次自白起6個月內付清調解或和解金額的條件。整體比較，修正後沒有較有利，依刑法第2條第1項前段整體適用行為時法，所以法條都寫「修正前詐欺犯罪危害防制條例」（最高法院114年度台上字第6848號判決意旨）。';
      o.c47 = '【第47條：修正前】修正前第47條前段：在偵查及歷次審判中均自白，如有犯罪所得，自動繳交其犯罪所得者，減輕其刑（必減）；修正後改為得減並加付清調解、和解金額條件，較不利，所以用修正前。犯罪所得指被告實際取得的個人所得（最高法院113年度台上大字第4096號刑事大法庭裁定意旨）。';
    } else {
      o.cond = '【詐欺犯罪危害防制條例：不用比較】行為在115年1月23日以後，直接適用現行條例（第43條三級門檻、第44條第1項第1至3款、第47條第1項）。';
      o.c47 = '【第47條第1項（現行）】偵查中首次自白、歷次審判中均自白，且於首次自白之日起6個月內支付與被害人達成調解或和解的全部金額，得減輕其刑；未經檢察官偵訊即起訴者，以起訴日視為首次自白之日。';
    }
    const ex = [];
    if (S.warn && S.warn.deepfake && gang) ex.push('【刑法第339條之4第1項第4款】以電腦合成不實影像、聲音犯之，112年6月2日才施行；本段行為在施行前，不能論第4款，例稿已自動拿掉。');
    if (S.id === 'S1' && k === 'leader') ex.push('【組織犯罪防制條例第8條】自白減刑規定112年5月26日修正施行，本段行為在修正前。修正前第8條第1項後段只要「偵查及審判中均自白」，修正後改為「偵查及歷次審判中均自白」，被告有自白時修正前較有利，依刑法第2條第1項前段適用修正前規定。');
    o.ex = ex.join('\n');
    o.forf = '【沒收：不比較】沒收適用裁判時之法律（刑法第2條第2項）。洗錢防制法第25條第1項' + (gang ? '、詐欺犯罪危害防制條例第48條都' : '') + '直接適用現行規定，不論行為在什麼時候，沒有新舊法比較問題；被告自己的犯罪所得依刑法第38條之1沒收、追徵。';
    if (hasML && k !== 'acct22' && !/自白/.test(o.ml || '')) o.mlConf = '【洗錢自白減刑】現行洗錢防制法第23條第3項：在偵查及歷次審判中均自白者，如有所得並自動繳交全部所得財物者，減輕其刑。' + (gang || k === 'computer' ? '與' + (gang ? '加重詐欺' : '電腦詐欺') + '想像競合時，洗錢是輕罪，只在量刑時一併審酌。' : '');
    if (p === 'P0' && hasML) o.mlDef = '洗錢預設：' + (k === 'help' ? '修正前較有利' : '修正後較有利') + '（可在進階「擇一用語」改）。';
    o.all = (p === 'P2' ? '本段是最新階段：行為時法就是現行法，不用比較新舊法。\n' : '本段（' + S.label + '）不是最新階段，各法律是否比較、結果與理由如下：\n') + [o.ml, o.mlDef, o.mlConf, o.cond, o.c47, o.ex, o.forf].filter(Boolean).join('\n') + '\n（時期以行為終了日判斷，跨越分界日的也一樣。106年6月28日以前的洗錢行為請人工確認。）';
    return o;
  }
  function lawWhy() {
    const p = seg().p, k = ER().kind, gang = ['gang', 'leader'].includes(k);
    const T43 = { P1: '單一被害人達500萬元前段、達1億元後段（修正前，沒有中段）', P2: '單一被害人達100萬元前段、達1千萬元中段、達1億元後段' };
    const o = {};
    o.amt = '詐欺犯罪危害防制條例第43條以' + (p === 'P2' ? '「使人交付之財物或財產上利益」' : '「詐欺獲取之財物或財產上利益」') + '（每一被害人分別計算、不合計；同一人多次交付合計）定加重門檻：' + (p === 'P0' ? '本件行為在113年8月1日以前，條例尚未施行，不適用。' : T43[p] + '。') + (gang ? '' : '本角色不是三人以上共同詐欺之正犯，不論第43條，金額只填入附表。');
    if (!gang) {
      o.cond = '不適用詐欺犯罪危害防制條例：' + (k === 'help' || k === 'acct22' ? '提供帳戶、門號者論幫助普通詐欺取財或洗錢防制法之罪，不是刑法第339條之4之罪。' : '本角色論刑法第339條之3（電腦詐欺），不是刑法第339條之4之罪。');
      o.condMore = '條例第43條、第44條以犯刑法第339條之4（加重詐欺）為前提；幫助犯或其他罪名依刑法、洗錢防制法論處。';
    } else if (p === 'P0') {
      o.cond = '不論條例第43、44條：行為在113年8月1日以前，不溯及（第47條減刑、第48條沒收仍可適用）。';
      o.condMore = '條例於113年7月31日公布、同年8月2日施行；行為時沒有的加重規定不溯及既往（刑法第1條），只論行為時之刑法第339條之4；求刑也不超過該條最重本刑7年。';
    } else if (p === 'P1') {
      o.cond = '條例版本：修正前（113年版）。有沒有論第43、44條，看第3項標題。';
      o.condMore = '修正後第43條門檻由500萬元降為100萬元並增中段，第47條自白減刑由「必減」改「得減」且加條件，整體未較有利於被告。第43條：' + T43.P1 + '；第44條第1項：三人以上共同並有冒用公務員、網路散布、電腦合成影音（第1款）或境外設備（第2款），加重其刑二分之一。第43條與第44條同時符合為法條競合，依刑法第35條擇重論處。未遂不適用第43、44條。';
    } else {
      o.cond = '條例版本：現行條例，不用比較新舊法。有沒有論第43、44條，看第3項標題。';
      o.condMore = '第43條：' + T43.P2 + '；第44條第1項：三人以上共同並有冒用公務員、網路散布、電腦合成影音（第1款）、境外設備（第2款）、利用未滿18歲、滿80歲或外籍人士（第3款），加重其刑二分之一。第43條與第44條同時符合為法條競合，依刑法第35條擇重論處。未遂不適用第43、44條。';
    }
    const mlLaw = (seg().laws || []).find((x) => /^洗錢防制法/.test(x)) || '';
    const newML = /113年版/.test(mlLaw);
    const hasML = (gang && st.role !== 'bookcourier') || k === 'computer' || (k === 'help' && !ER().phone);
    o.ml = k === 'acct22' ? '洗錢防制法第22條：' + (p === 'P0' ? '行為時為第15條之2（112年6月16日施行），113年8月2日只改條次，不用比較罪名；自白減刑要件有變，見「？」。' : '行為時就是現行第22條，不用比較新舊法。')
      : !hasML ? '' : '洗錢防制法：' + (newML ? '行為在113年8月2日以後，直接適用現行第19條，不必比較新舊法。' : (['S1', 'S2', 'S3'].includes(seg().id) ? '行為後洗錢防制法於112年6月14日、113年7月31日修正' : '行為後洗錢防制法於113年7月31日修正') + '，例稿已寫新舊法整體比較段，比較結果依個案（自白、繳回所得）選擇。');
    o.mlMore = k === 'acct22' || !newML ? oldNew().ml : '洗錢防制法113年7月31日修正公布、同年8月2日施行；行為在施行後，依刑法第2條第1項本文適用行為時法即現行法，無新舊法比較問題。現行第19條第1項後段：洗錢之財物或財產上利益未達1億元者，處6月以上5年以下有期徒刑；第23條第3項：偵查及歷次審判中均自白，如有所得並自動繳交全部所得財物者，減輕其刑。';
    o.sent = gang
      ? '具體求刑：上面的金額有填，刑度就自動填入；沒填金額時留「有期徒刑【　】年【　】月」空格。被害人2人以上時，依被害人分別論罪，分別求刑或寫「各量處」。'
      : '幫助犯不具體求刑。';
    return o;
  }
  const POLICE = {
    基隆: ['基隆市警察局第一分局', '基隆市警察局第四分局', '基隆市警察局第二分局', '基隆市警察局第三分局', '基隆市警察局'],
    新竹: ['新竹市警察局第三分局', '新竹市警察局第二分局', '新竹縣政府警察局竹東分局', '新竹市警察局第一分局', '新竹縣政府警察局竹北分局', '新竹縣政府警察局新湖分局', '新竹縣政府警察局橫山分局', '新竹縣政府警察局新埔分局', '新竹市警察局', '新竹縣政府警察局'],
  };
  const polList = () => POLICE[st.unit] || [];
  function polName() { st.polBy = st.polBy || {}; const v = st.polBy[st.unit]; return v === undefined ? polList()[0] || '' : v; }
  function drawPol() {
    const L = polList(), cur = polName(), top = L.slice(0, 4), rest = L.slice(4);
    const verb = (x) => (/警察局$/.test(x) ? '移送' : '報告');
    $('pol').innerHTML = '<div class="row">' + top.map((x) => chip(x === cur, `data-pol="${esc(x)}"`, x.replace(/^.*?警察局(?=.)/, '') + (x === top[0] ? '' : ''))).join('')
      + (rest.length ? `<select class="more${rest.includes(cur) ? ' on' : ''}" data-polsel="1"><option value="">其他…</option>${rest.map((x) => `<option${x === cur ? ' selected' : ''}>${esc(x)}</option>`).join('')}</select>` : '')
      + `<input type="text" id="polTxt" placeholder="其他：打全名，例如○○市政府警察局○○分局" size="18" value="${L.includes(cur) ? '' : esc(cur)}"></div>`
      + `<div class="hint">${cur ? '→「' + esc(cur) + verb(cur) + '偵辦」（分局寫報告偵辦，警察局本身寫移送偵辦）' : '沒選＝「○報告偵辦」'}</div>`;
  }
  function drawTable() {
    const P = people();
    const ln = layName();
    const pay = ER().kind === 'computer' ? '筆數' : ['face', 'coin'].includes(ER().cols) ? '交付筆數' : ER().cols === 'book' ? '寄出筆數' : '匯款筆數';
    const stp = (k, i, n, lab) => `<div class="cntbox">${lab}<span class="stepper"><button type="button" class="chip step minus" data-cnt="${k}" data-i="${i}" data-d="-1"${n <= 1 ? ' disabled' : ''} aria-label="${lab}少一筆">－</button><b class="cnt">${n}筆</b><button type="button" class="chip step plus" data-cnt="${k}" data-i="${i}" data-d="1"${n >= 20 ? ' disabled' : ''} aria-label="${lab}多一筆">＋</button></span></div>`;
    const layRow = ER().cols === 'multi' ? `<div class="row"><b>轉匯層數</b> ${pick3(st.layers || 2, 5, (v) => `data-layers="${v}"`, (d) => `data-layerstep="${d}"`, '層').replace('data-layers="1"', 'data-layers="1" disabled')}<span class="hint">第一層＝被害人匯入的帳戶；每多一層，附表多一欄</span></div>` : '';
    $('tbl').innerHTML = layRow + '<div class="hint">每列預設一筆；同一被害人交付兩次以上按＋（①②③…）。' + (ln ? `「${ln}」筆數另外加減。` : '') + '</div>'
      + '<div class="g3">' + PPL.vics.map((v, i) => `<div class="pc tc"><div class="nm"><span class="no">${i + 1}.</span><span class="vn">${esc(P.vics[i].name.replace(/○+$/, ""))}</span></div>${stp('cnt', i, COND.cnt[i] || 1, pay.replace('筆數', ''))}${ln ? stp('cnt2', i, COND.cnt2[i] || 1, ln) : ''}</div>`).join('') + '</div>'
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
        h.push('<div class="row"><b>不起訴理由</b><span class="hint">勾選的各寫一段，依常見程度排列</span>' + qa('理由依角色列出、依常見程度排序；預設都不勾，用到的再勾；較少用的在「其他」下拉加入。每個理由各寫一段，順序照勾選順序；用不到的取消勾選即可。') + '</div><div class="row">' + npTop5().map((x) => `<label><input type="checkbox" data-npc="${x}"${st.npOn[x] ? ' checked' : ''}> ${esc(npName(x))}</label>`).join('') + '</div>');
        if (r.length) h.push('<div class="row">其他 ' + [0, 1, 2].slice(0, Math.min(3, r.length)).map((i) => `<select data-npx="${i}"><option value="">（不加）</option>${r.map((x) => `<option value="${x}"${st.npSel[i] === x ? ' selected' : ''}>${esc(npName(x))}</option>`).join('')}</select>`).join('') + '</div>');
      }
      h.push(`<div class="row"><label><input type="checkbox" data-nosummon="1"${st.nosummon ? ' checked' : ''}> 未傳喚被告，逕為不起訴（在「二、」最後加一句「末按…」）</label>${qa('卷證已足認被告罪嫌不足、沒有傳喚被告就為不起訴處分時勾選，理由最後會加一句說明不經訊問逕為處分的理由。')}</div>`);
    } else {
      {
        h.push('<div class="row"><b>各被害人遭詐金額</b><span class="hint">（判斷條例第43條門檻用）</span>' + qa(lawWhy().amt) + '<span class="hint">同一人多次交付填合計（只算被告有參與的）；整數萬填前格，零頭填「元」格。</span></div>');
        h.push('<div class="g2">' + PPL.vics.map((v, i) => `<div class="pc"><span class="no">${i + 1}</span><span class="vn">${esc(P.vics[i].name.replace(/○+$/, ""))}</span>${wy('amw', 'amy', i, COND.amw[i], COND.amy[i])}${amtEcho(i)}</div>`).join('') + '</div>');
        h.push(`<div class="row"><b>被告實際取得之犯罪所得（報酬、分潤）</b>${wy('gw', 'gy', -1, COND.gw, COND.gy)}<span class="hint">沒有就空白</span>${qa('被告自己實際取得的報酬、分潤，用於沒收（刑法第38條之1）及自白減刑須繳交犯罪所得之提醒；與上面「遭詐金額」（判斷條例第43條用）不同。')}</div>`);
      }
      if (condGang()) h.push(`<div class="row"><label><input type="checkbox" data-opt="求刑"${isOn('求刑') ? ' checked' : ''}> <b>具體求刑</b></label>${qa(lawWhy().sent)}</div>`);
      h.push(`<div class="why">${esc(lawWhy().cond)}${qa(lawWhy().condMore)}</div>`);
      if (lawWhy().ml) h.push(`<div class="why">${esc(lawWhy().ml)}${qa(lawWhy().mlMore)}</div>`);
      const qAtt = '未遂只用在：提供帳戶（款項匯入後帳戶即遭警示、來不及提領）、面交與假幣商（被害人察覺有異，配合警方誘捕）。未遂時：依刑法第25條第2項減輕；' + (condGang() ? '詐欺、洗錢都論未遂；' : '提供帳戶的情形詐欺已既遂，只有幫助洗錢論未遂；') + '' + (condGang() ? '不論詐欺犯罪危害防制條例第43條（以交付財物達一定數額為要件），第44條第1項僅適用於既遂，未遂不適用（最高法院115年度台上字第425號、第408號判決）；未遂依刑法第25條第2項、第66條得減輕其刑（得減至二分之一）。' : '幫助犯不具體求刑。');
      if (canAttempt()) h.push(`<div class="row"><b>既遂／未遂</b>${qa(qAtt)}<label><input type="radio" name="c_att" data-att="0"${COND.attempt ? '' : ' checked'}> 既遂</label><label><input type="radio" name="c_att" data-att="1"${COND.attempt ? ' checked' : ''}> 未遂${ER().kind === 'help' ? '（警示帳戶未及提領）' : '（配合警方誘捕；金額填預定收取的）'}</label></div>`);
      if (condGang()) h.push('<div class="row"><b>加重情狀（被告須知悉）</b>' + qa('勾的情狀須有證據證明被告知悉（例如知道集團冒用公務員名義）。冒用政府機關或公務員名義、網路散布、電腦合成影音是刑法第339條之4第1項各款，寫進罪名；行為在113年8月2日以後，三人以上共同並有這些情狀或境外設備、利用未滿18歲等情形者，依詐欺犯罪危害防制條例第44條第1項寫成罪名（不另寫加重其刑二分之一）。\n依時期自動隱藏不能用的：電腦合成影音（第339條之4第1項第4款）112年6月2日才施行；境外設備（條例第44條第1項第2款）113年8月2日才施行；利用未滿18歲、滿80歲或外籍人士（同項第3款）115年1月23日才施行。') + '</div><div class="row">' + AGGR_UI.filter(([k]) => aggrOk(k)).map(([k, n]) => `<label><input type="checkbox" data-aggr="${k}"${COND.aggr[k] ? ' checked' : ''}> ${esc(n)}</label>`).join('') + '</div>');
    }
    $('cond').innerHTML = h.join('');
    drawTable();
    drawJudge();
  }
  function drawJudge() {
    if (!condActive()) { $('judge').textContent = st.doc === 'indict' && condGang() ? '（沒填金額時，論罪依勾選的加重情狀，求刑刑度留空格）' : ''; return; }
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
  const ROC_SKIP = /^(表頭|附表|附錄法條|所犯法條|致送|結尾教示|日期、署名|正本、書記官|再議)/;
  function rocFix(o) {
    const body = o.filter((x) => !ROC_SKIP.test(x.title) && !x.hk && !x.rk);
    const foreign = /人民幣|美元|美金|港幣|日圓|日幣|歐元|泰達幣|USDT/.test(body.map((x) => x.text).join('\n'));
    let roc = false, ntd = false;
    body.forEach((x) => {
      x.text = x.text.split('\n').map((l) => {
        if (/^[┌│├└]/.test(l)) return l;
        l = l.replace(/(中華)?民國(?=[\d○【])/g, (m, zh) => { if (zh) return m; if (!roc) { roc = true; return m; } return ''; });
        if (!foreign) l = l.replace(/(未達|併科|罰金)?新臺幣(（下同）)?/g, (m, pre, ds, off, str) => {
          if (pre || /^[\d一二三四五六七八九十百千萬億,]*元以下/.test(str.slice(off + m.length))) return m;
          if (!ntd) { ntd = true; return '新臺幣（下同）'; }
          return '';
        });
        return l;
      }).join('\n');
    });
    return o;
  }
  function finish(secs) {
    const o = rocFix(secs.map((x, i) => Object.assign({}, x, proc(x, i))));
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
    const heavy = /組織犯罪防制條例第3條第1項前段|詐欺犯罪危害防制條例第43條|詐欺犯罪危害防制條例第44條第3項/.test(all);
    let auto, why;
    if (st.doc === 'defer') {
      auto = '依職權送請再議';
      why = gs && personal ? '有告訴人：緩起訴多半經告訴人同意，不得聲請再議，改依職權送再議；告訴人沒有同意的，請切成「得再議」。' : '沒有得聲請再議的人：緩起訴依職權送再議（§256 III）。';
    } else if (gs && personal) { auto = '得再議'; why = '表頭有告訴人欄，且涉詐欺（個人法益）：告訴人得聲請再議（§256 I）。'; }
    else if (heavy) { auto = '依職權送請再議'; why = '沒有得聲請再議的人，且罪名最輕本刑 3 年以上（指揮主持犯罪組織等）：因犯罪嫌疑不足不起訴時依職權送再議（§256 III）；以其他理由不起訴的不用。'; }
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
    const pn = polName(), polFix = (x) => (pn ? x.replace(/【　】報告偵辦/g, pn + (/警察局$/.test(pn) ? '移送偵辦' : '報告偵辦')) : x);
    const gainFix = (x) => (gainAmt ? x.replace('被告之犯罪所得【　】元', '被告之犯罪所得' + gainAmt.toLocaleString('en-US') + '元') : x);
    cur = cur.map((x) => { const notes = x.notes.slice(); return Object.assign({}, x, { text: prep(courtFix(no4(polFix(gainFix(x.text)))), notes), notes }); });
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
    try { localStorage.setItem('fraudDrafts.sel', JSON.stringify({ doc: st.doc, role: st.role, seg: st.seg, unit: st.unit, myUnit: st.myUnit, zoom: st.zoom, tpl: st.tpl, layers: st.layers, polBy: st.polBy })); } catch (e) {}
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
    if (opts.length) h.push('<h4>依案情才放的段落' + qa('這些段落依案情才需要（累犯、自白減刑、加重手法、多筆分論併罰…），預設多半不放；勾了才出現在右邊預覽與複製內容。右邊預覽裡也可直接勾選。') + '</h4>' +opts.map((c) => `<label><input type="checkbox" data-opt="${esc(c.tag)}"${isOn(c.tag) ? ' checked' : ''}> ${esc(c.tag === '依案情' ? '其他依案情段落' : c.tag)}</label>`).join(''));
    const radios = {};
    (dCache.d && dCache.d.allTags || []).filter((x) => RADIO[x]).forEach((x) => (radios[RADIO[x]] = radios[RADIO[x]] || []).includes(x) || radios[RADIO[x]].push(x));
    CTL.filter((c) => c.k === 'radio').forEach((c) => { (radios[c.r] = radios[c.r] || []).includes(c.tag) || radios[c.r].push(c.tag); });
    Object.entries(radios).forEach(([g, tags]) => {
      const v = st.opt['radio:' + g] || RADIO_DEF[g] || '';
      h.push(`<h4>${g === 'gain' ? '沒收（擇一）' + qa('被告有實際取得報酬、分潤時選「犯罪所得沒收」（刑法第38條之1第1項前段、第3項追徵）；沒有取得時選「未獲報酬不聲請沒收」。在「進階」填被告犯罪所得會自動選沒收。洗錢之財物不沒收的理由（已轉交上手、過苛）另寫在論罪段。') : '擇一'}</h4><label><input type="radio" name="r_${g}" data-radio="${g}" value=""${v ? '' : ' checked'}> 都不放</label>` + tags.map((t) => `<label><input type="radio" name="r_${g}" data-radio="${g}" value="${esc(t)}"${v === t ? ' checked' : ''}> ${esc(t)}</label>`).join(''));
    });
    const chs = CTL.filter((c) => c.k === 'ch');
    if (chs.length) h.push('<h4>擇一用語' + qa('例稿裡｛甲／乙｝的地方，在這裡選要用哪一個（預設第一個）。新舊法比較的結論（修正前／修正後）也在這裡改：比較段、論罪段的法條、自白減刑條號要選成一致。理由見第3項下方「新舊法比較」的「？」。') + '</h4>' +chs.map((c) => `<label>${esc(c.ctx ? '…' + c.ctx : '')}<select data-ch="${esc(c.key)}">${c.opts.map((o, i) => `<option value="${i}"${i == c.v ? ' selected' : ''}>${esc(o)}</option>`).join('')}</select></label>`).join(''));
    const rk = out.find((x) => x.rk);
    $('opts').innerHTML = h.join('');
    $('page').innerHTML = bodyHtml(ready());
    docQA();
    whyQA();
    drawFaq();
    $('page').style.zoom = st.zoom;
    $('zoomTxt').textContent = Math.round(st.zoom * 100) + '%';
    $('page').querySelectorAll('table, td').forEach((e) => { const w = e.getAttribute('width'); if (w && w.endsWith('%')) e.style.width = (parseFloat(w) * LINEW) / 100 + 'em'; });
    const alts = out.filter((x) => ALT.test(x.title) && x.text.trim()).map((x) => `【${x.title}：取代原段落用，不會複製】\n${one(blankOut(x.text, false))}`);
    const notes = alts.concat(out.flatMap((x) => x.notes));
    $('notes').hidden = !notes.length;
    $('noteList').innerHTML = notes.map((y) => `<div style="white-space:pre-wrap;margin:4px 0">${esc(y)}</div>`).join('');
  }
  function whyQA() {
    const S = seg(), p = S.p, k = ER().kind, gang = ['gang', 'leader'].includes(k), np = st.doc === 'nonpros';
    const on = oldNew();
    const doc = (out || []).filter((x) => !ALT.test(x.title)).map((x) => x.text).join('\n');
    const arts = [...new Set([...doc.matchAll(/詐欺犯罪危害防制條例第(\d+)條/g)].map((m) => +m[1]))].sort((a, b) => a - b);
    const a = [];
    const th = p === 'P2' ? 1000000 : 5000000, maxAmt = Math.max(0, ...amtList()), reach = !np && maxAmt >= th;
    const reachTxt = reach ? '你填的金額（' + (R ? R.money(maxAmt) : maxAmt + '元') + '）已達' + (p === 'P2' ? '' : p === 'P1' ? '行為時' : '113年8月2日施行時') + '門檻' + (R ? R.money(th) : '') + '，但' : '';
    if (np) a.push('不起訴處分書不論罪科刑，所以不引用條例。');
    if (!gang) {
      if (!np) a.push('【第43條：要件①不符，不論】第43條要兩個要件都具備：\n①犯刑法第339條之4之罪 ✗：本角色論' + (k === 'help' ? (ER().phone ? '刑法第30條第1項前段、第339條第1項（幫助普通詐欺取財）' : '刑法第30條第1項前段、第339條第1項（幫助普通詐欺取財）及幫助洗錢') : k === 'acct22' ? '洗錢防制法第22條第3項（無正當理由交付帳戶）' : '刑法第339條之3（電腦詐欺，不屬第339條之4所稱的詐欺罪）') + '。\n②單一被害人' + (p === 'P2' ? '被詐交付' : '被詐得') + '的財物達門檻 ' + (reach ? '✓（' + (R ? R.money(maxAmt) : maxAmt + '元') + '）' : '（①已不符，不用判斷）') + '。\n①不符，所以金額多少都不論第43條；第44條以犯第339條之4第1項第2款為前提，同樣不論。');
      a.push('本角色' + (k === 'help' ? (ER().phone ? '是提供門號的幫助犯，論幫助詐欺取財（刑法第30條、第339條）' : '是提供帳戶的幫助犯，論幫助詐欺取財、幫助洗錢（刑法第30條、第339條，洗錢防制法）') : k === 'acct22' ? '論洗錢防制法第22條（無正當理由交付帳戶）' : '論刑法第339條之3電腦詐欺') + '，不是刑法第339條之4（三人以上共同等加重詐欺）的正犯。條例第43條、第44條都以「犯刑法第339條之4之罪」為前提，所以不適用；也不依條例具體求刑。');
    } else if (p === 'P0') {
      if (reach) a.push('【第43條：不溯及】' + reachTxt + '行為在113年8月1日以前，條例第43條、第44條是113年8月2日才施行的新增加重罪名，不溯及既往（刑法第1條），所以只論刑法第339條之4。');
      a.push(on.cond);
      if (on.c47) a.push(on.c47 + '（只有被告自白、勾「自白減刑」段時才會寫進書類。）');
    } else {
      const T = p === 'P2' ? '單一被害人達100萬元前段、達1千萬元中段、達1億元後段' : '單一被害人達500萬元前段、達1億元後段';
      const att = attemptOn();
      a.push('【第43條要兩個條件都有】①犯刑法第339條之4之罪（三人以上共同等加重詐欺的正犯）；②單一被害人被詐得的財物達門檻。兩個都符合才論第43條（第43條取代刑法第339條之4，不是兩條併列）；少一個就只論刑法第339條之4。\n'
        + '【不必有其他加重款】第43條只要兩個條件：①犯刑法第339條之4之罪，任何一款都可以，單純三人以上共同（第1項第2款）就夠，不必再有冒用公務員、網路散布等其他加重款；②單一被害人被詐的財物達門檻。「三人以上共同再加第1款、第3款或第4款之一」「在境外以設備對境內之人犯之」「利用未滿18歲、滿80歲或非本國籍人士」是第44條第1項（加重其刑二分之一）的要件，不是第43條的要件。這個分工從113年7月31日制定時就是如此；115年1月21日修正把第43條門檻由500萬元降為100萬元、增設1千萬元中段、1億元後段改為7年以上（併科罰金上限由3億元提高為5億元）、「詐欺獲取」改為「使人交付」，並在第44條第1項增訂第3款（最高法院113年度台上字第4184號、114年度台上字第20號、第835號判決說明兩條的要件，4184號並認三人以上共同冒用公務員名義符合第44條第1項第1款；只有三人以上共同而論第43條的例子：最高法院115年度台上字第2787號、114年度台上字第6424號判決）。\n'
        + '門檻看行為時（犯罪時間）的版本：' + (p === 'P2' ? '本段（115年1月23日以後）是修正後第43條：' : '本段（113年8月2日～115年1月22日）是修正前第43條：') + T + '。' + (p === 'P2' ? '' : '修正後門檻雖降為100萬元，但對被告不利，依刑法第2條第1項前段適用行為時的500萬元。') + '\n'
        + '金額要填在左邊「進階」的「各被害人遭詐金額」（萬、元兩格，填數字）；右邊附表直接改的金額不會拿來判斷。');
      if (st.role === 'bookcourier') a.push('【第43條：要件②不符】取簿手例稿的被害人是被騙寄出金融卡的人，被詐交付的財物是金融卡（包裹），價值不會達到門檻：\n①犯刑法第339條之4之罪 ✓\n②單一被害人被詐得的財物達門檻 ✗（財物是金融卡，不是之後別人匯進該帳戶的錢）\n之後利用該帳戶詐騙他人匯款，是對另一被害人的另一個犯罪。要有證據證明被告對那些匯款也有犯意聯絡、行為分擔，才能把匯款被害人列入附表；這時請改用車手類角色，並依被告參與的金額判斷第43條。');
      else if (att) a.push((reach ? reachTxt + '本案是未遂。\n' : '') + '【第43條、第44條】未遂：財物沒有交付，不符第43條「使人交付（詐欺獲取）之財物達門檻」的要件，不論第43條（最高法院113年度台上字第4989號判決）；第44條第1項僅適用於既遂（最高法院115年度台上字第425號、第408號判決）。所以論刑法第339條之4第2項。');
      else if (!condActive()) a.push('【第43條】本案' + (np ? '不起訴，不判斷。' : '左邊「進階」的各被害人金額都空白，所以書類先論刑法第339條之4；填了金額，達門檻的會自動改論第43條。') + '每一被害人分別計算、不合計；同一人多次交付合計。');
      else {
        const J = condJudge();
        a.push('【第43條】' + (J.nos43.length ? '附表編號' + J.nos43.join('、') + '達門檻，論第43條' + (J.nos43.length < J.victims.length ? '；其餘未達，論刑法第339條之4（分組寫）' : '') + '。' : '填的金額都未達' + (p === 'P2' ? '100萬元' : '行為時門檻500萬元') + '，所以不論第43條，只論刑法第339條之4。'));
      }
      if (!att) {
        const ag = condAggr(), names = AGGR_UI.filter(([x]) => ag[x] && aggrOk(x)).map(([, n]) => n);
        a.push('【第44條】' + (names.length ? '有勾加重情狀（' + names.join('、') + '），三人以上共同並有第44條第1項各款情形' + (k === 'leader' ? '（指揮者為第44條第3項）' : '') + '；第44條是刑法第339條之4的特別規定，依特別關係論第44條；同一被害人又達第43條門檻時，第43條與第44條依刑法第35條擇重。' + (condActive() ? '本案結果：' + condJudge().victims.map((v) => (condJudge().victims.length > 1 ? '編號' + v.no + '論' : '論') + v.lawName).join('；') + '。' : '沒填金額時論第44條。') : '沒勾加重情狀（左邊「進階」）：三人以上共同並有冒用公務員、網路散布、電腦合成影音、境外設備' + (p === 'P2' ? '、利用未滿18歲、滿80歲或外籍人士' : '') + '等情形之一，才論第44條。'));
      }
      a.push('【第47條】自白減刑：' + (/未遂不在該條適用範圍/.test(doc) ? '本案為未遂，現行第47條第1項不適用於未遂（修正理由：未遂已得依刑法第25條第2項減輕），書類寫明自白於量刑時依刑法第57條審酌。' : (/詐欺犯罪危害防制條例第47條(第1項|前段)/.test(doc) ? '書類有自白減刑段。' : '書類沒有自白減刑段（被告自白時在「依案情才放的段落」勾「自白減刑」）。') + (on.c47 ? '\n' + on.c47 : '')));
      if (p === 'P1') a.push(arts.length ? '【寫「修正前」的理由】' + on.cond : '【如果論第43條、第44條或寫第47條】法條要寫「修正前詐欺犯罪危害防制條例」，理由：' + on.cond.replace(/^【[^】]*】/, ''));
      if (p === 'P1' && condActive() && !att && amtList().some((x) => x >= 1000000 && x < 5000000)) a.push('【100萬元以上、未達500萬元】依修正後門檻（100萬元）已達第43條前段，但修正後整體不利，依刑法第2條第1項前段適用行為時法，不論第43條。');
      if (k === 'leader') a.push('【指揮者】\n・沒有第44條情狀：指揮犯罪組織罪（組織犯罪防制條例第3條第1項前段）只跟附表編號1（最先一筆）的加重詐欺想像競合（刑法第55條），從一重處斷；編號1達第43條前段時，兩罪最重主刑相同，依刑法第35條第3項比較得併科罰金上限，指揮犯罪組織罪較重；達第43條中段、後段時，第43條較重。其餘被害人各論刑法第339條之4或第43條，分論併罰。\n・有第44條情狀：第44條第3項已包含指揮犯罪組織的行為，兩者是法條競合，只論第44條第3項，不另論指揮犯罪組織罪；跟第43條中段或修正前後段法定刑相同時，也論第44條第3項。' + (p === 'P2' ? '但115年1月23日以後達第43條後段（1億元）時，第43條後段較重，擇第43條後段，指揮犯罪組織罪再跟附表編號1想像競合。' : ''));
    }
    if (gang && !np) a.push('【沒收：第48條第1項】' + (arts.includes(48) ? '書類的沒收段引用第48條第1項。' : '勾「扣案物沒收」段時，扣案手機等工具依第48條第1項沒收。') + '論罪沒有寫條例（沒論第43條、第44條）時，沒收仍寫第48條第1項，理由：\n'
      + '① 第48條第1項的要件是「犯詐欺犯罪」，不是「論第43條、第44條」。依條例第2條第1款，詐欺犯罪包括：(一)犯刑法第339條之4之罪；(二)犯第43條或第44條之罪；(三)犯與前二目有裁判上一罪關係之其他犯罪（例如想像競合的洗錢、行使偽造文書）。只論刑法第339條之4，也是詐欺犯罪。\n'
      + '② 第48條第1項是刑法第38條第2項的特別規定（刑法第11條）：刑法第38條第2項是「屬於犯罪行為人者，得沒收之」；第48條第1項是「不問屬於犯罪行為人與否，均沒收之」，屬於他人的手機等工具也要沒收。\n'
      + '③ 沒收適用裁判時之法律（刑法第2條第2項），沒有新舊法比較問題。行為在113年8月1日以前時，論罪不能論第43條、第44條（不溯及），扣案工具仍依第48條第1項沒收。\n'
      + '④ 第48條第1項只管供犯罪所用之物（對犯罪的實行有直接關聯性之物）；被告自己的犯罪所得仍依刑法第38條之1，洗錢之財物依洗錢防制法第25條第1項。\n'
      + '判決例：最高法院114年度台上字第6195號判決（加重詐欺取財未遂，扣案手機依第48條第1項沒收）、115年度台上字第350號判決（車手未遂，扣案汽車依第48條第1項、現金依同條第2項沒收）。');
    else if (!np) a.push('【沒收】本角色論' + (k === 'help' ? '幫助詐欺取財（刑法第30條、第339條第1項）' : k === 'acct22' ? '洗錢防制法第22條' : '刑法第339條之3') + '，不是刑法第339條之4，不屬條例所稱的詐欺犯罪，扣案物不能依條例第48條第1項沒收，回到刑法第38條第2項（屬於被告者，得沒收之）。');
    const JV = condActive() ? condJudge().victims : [];
    const lawArts = JV.length ? [43, 44].filter((n) => JV.some((v) => v.lawName.indexOf('第' + n + '條') >= 0)) : arts.filter((x) => x === 44), side = [];
    if (arts.includes(47)) side.push('自白減刑依第47條');
    if (arts.includes(48)) side.push('沒收依第48條第1項');
    const why43 = (() => {
      if (np) return '不起訴不論罪';
      const pre = reach ? '金額達門檻，但' : '';
      if (!gang) return pre + (k === 'help' ? '論幫助普通詐欺（第30、339條）' : k === 'acct22' ? '論洗錢防制法第22條' : '論第339條之3電腦詐欺') + '，非第339條之4';
      if (p === 'P0') return pre + '行為在113.8.1以前，第43條不溯及';
      if (st.role === 'bookcourier') return '取簿手詐得的是金融卡，不是匯款金額';
      if (attemptOn()) return pre + '未遂，財物未交付（要件②不符）';
      if (!condActive()) return COND.amts.some((x) => String(x || '').trim()) ? '被害人金額看不懂（請只填數字）' : '左邊「進階」沒填被害人金額';
      return p === 'P2' ? '各被害人金額都未達100萬元（要件②）' : '各被害人金額都未達行為時門檻500萬元（要件②）';
    })();
    const aHead0 = lawArts.length ? '本案論條例第' + lawArts.join('、') + '條：' + [lawArts.includes(43) ? '單一被害人達門檻' : '', lawArts.includes(44) ? '有第44條情狀' : ''].filter(Boolean).join('、') + (lawArts.length > 1 ? '（依被害人擇重）' : '') + (!lawArts.includes(43) && condActive() && condJudge().nos43.length ? '（第43條較輕，擇第44條）' : '') : side.length ? '本案未論第43、44條（' + side.join('、') + '）' : '本案未適用詐欺犯罪危害防制條例';
    const aFaq = '\n\n常見問題\n'
      + '・多名被害人只有部分達第43條門檻？每一被害人分別計算、不合計；達門檻的論第43條，未達的論刑法第339條之4，依段次分組寫（附表編號○部分）。\n'
      + '・金額剛好等於門檻？條文寫「達」，等於門檻就適用。同一被害人多次交付要合計，但只算被告參與的部分。\n'
      + '・只有兩人共同？不是刑法第339條之4第1項第2款「三人以上共同」；沒有同項其他款時論刑法第339條普通詐欺，不適用條例第43條、第44條。\n'
      + '・幫助犯為什麼不用條例？條例第43條、第44條以犯刑法第339條之4之罪為前提；提供帳戶、門號的幫助犯論幫助普通詐欺取財，所以不適用，也不依條例求刑。但事證足以認定是幫助三人以上共同詐欺時，仍屬條例第2條第1款的詐欺犯罪，有第47條的適用。\n'
      + '・113年8月1日以前的行為？條例113年8月2日施行，第43條、第44條是新增的加重罪名，不溯及既往（刑法第1條；最高法院113年度台上字第3358號判決意旨），只論刑法第339條之4；第47條自白減刑是新增的有利規定，依刑法第2條第1項但書可以適用。\n'
      + '・論罪沒寫條例，沒收為什麼寫第48條第1項？第48條第1項的要件是「犯詐欺犯罪」，依第2條第1款包括刑法第339條之4之罪及與之有裁判上一罪關係的犯罪，不以論第43條、第44條為限；它是刑法第38條第2項的特別規定，不問屬於犯罪行為人與否均沒收；沒收又適用裁判時之法律（刑法第2條第2項），所以113年8月1日以前的行為也適用。幫助犯不是詐欺犯罪，回到刑法第38條第2項。\n'
      + '・有第43條會影響什麼？第43條前段最輕本刑3年以上，不得緩起訴（刑事訴訟法第253條之1），原則上也不聲請簡易判決處刑。指揮犯罪組織（組織犯罪防制條例第3條第1項前段，最輕本刑3年）、條例第44條第3項（最輕本刑5年）也不得緩起訴；第44條第1項最輕本刑1年6月，不受此限。';
    const aHead = lawArts.length ? aHead0 : (np ? '本案不適用第43條：' : '本案未論第43條：') + why43;
    $('t_cond').textContent = aHead;
    setQ('q_cond', a.join('\n') + aFaq);
    const need = [];
    if (/要比較/.test(on.ml || '') && /洗錢防制法/.test(doc)) need.push('洗錢防制法');
    if (arts.length && /要比較/.test(on.cond || '')) need.push('詐欺犯罪危害防制條例');
    else if (p === 'P0' && gang && arts.includes(47)) need.push('詐欺犯罪危害防制條例第47條（行為後新增的減刑規定）');
    if (/組織犯罪防制條例第8條/.test(on.ex || '')) need.push('組織犯罪防制條例第8條（被告自白時）');
    const bHead = np ? '新舊法比較：不起訴不論罪，原則上不用比較' : need.length ? '新舊法比較：本段要比較' + need.join('、') : p === 'P2' ? '新舊法比較：本段是現行法，不用比較' : '新舊法比較：本段不用比較（理由見「？」）';
    const bPre = (np ? '不起訴處分書不論罪科刑，原則上不寫新舊法比較；告訴（移送）意旨所引法條照原意旨寫。下面是起訴時的比較，供參考。\n\n' : '')
      + (!np && gang && p === 'P1' && !arts.length ? '本件書類沒有引用詐欺犯罪危害防制條例（理由見上方「詐欺犯罪危害防制條例」的「？」），所以不寫條例的新舊法比較；填了金額達第43條門檻、勾了第44條情狀或自白減刑段時，才依下面說明比較。\n\n' : '')
      + (!np && gang && p === 'P0' && !arts.length ? '本件行為在113年8月1日以前，條例第43條、第44條不溯及既往，填金額或勾情狀都不會論；只有被告自白、勾「自白減刑」段時，才依刑法第2條第1項但書寫修正前條例第47條前段。\n\n' : '');
    const bFaq = '\n\n常見問題\n'
      + '・什麼時候要比較？行為後法律有變更時（刑法第2條第1項）：原則適用行為時法，行為後的法律較有利時適用最有利的法律。比較時把法定刑、科刑上限、加重減輕要件一併納入，整體適用，不得割裂（最高法院113年度台上字第2303號判決意旨）。\n'
      + '・115年1月23日以後的行為為什麼不用比較？行為時法就是現行法，行為後沒有再修正，直接適用。\n'
      + '・行為時沒有的罪名（條例第43條、第44條）為什麼不比較？不溯及既往（刑法第1條），沒有比較問題，只論行為時的罪名。\n'
      + '・只改條次（例如洗錢防制法第15條之2改為第22條）？僅條次變更及文字修正，不是法律變更，直接寫現行條次。\n'
      + '・沒收為什麼不比較？沒收適用裁判時之法律（刑法第2條第2項）。\n'
      + '・不起訴、緩起訴也要看新舊法嗎？以罪嫌不足不起訴（刑事訴訟法第252條第10款）時不論罪，原則上不用比較；但以行為不罰（同條第8款）不起訴，或依第253條、第253條之1處分時，仍要先確定應適用的法律（例如是否為最輕本刑3年以上之罪）。\n'
      + '・個案結論和預設不同（例如被告有自白、有繳回所得）？在「進階」的「擇一用語」改；論罪段的法條、自白減刑條號要選成一致。';
    $('t_cmp').textContent = bHead;
    setQ('q_cmp', bPre + on.all + bFaq);
    confQA(doc, k, gang, np);
  }
  const faqOpen = new Set();
  let FAQ = [];
  function faqItems() {
    const S = seg(), p = S.p, r = ER(), k = r.kind, role = st.role, gang = ['gang', 'leader'].includes(k), np = st.doc === 'nonpros';
    const doc = (out || []).filter((x) => !ALT.test(x.title)).map((x) => x.text).join('\n');
    const lun = (doc.match(/核被告[^\n]*/) || [''])[0];
    const M = (n) => (R ? R.money(n) : n + '元');
    const att = attemptOn(), amts = amtList(), J = condActive() ? condJudge() : null;
    const items = [];
    const ok = (b) => (b ? '✓' : '✗');
    {
      const a = [], c = {};
      if (np) {
        a.push('不起訴處分書不論罪科刑，所以不引用詐欺犯罪危害防制條例。');
      } else {
        const why1 = k === 'help' ? (r.phone ? '提供門號是幫助犯，論幫助普通詐欺取財（刑法第30條、第339條）' : '提供帳戶是幫助犯，論幫助普通詐欺取財、幫助洗錢（刑法第30條、第339條，洗錢防制法）')
          : k === 'acct22' ? '論洗錢防制法第22條（無正當理由交付帳戶），不是詐欺罪' : k === 'computer' ? '論刑法第339條之3（電腦詐欺），不是刑法第339條，也就不是第339條之4' : '三人以上共同詐欺取財的正犯';
        a.push('要件逐項看：');
        a.push(`① 犯刑法第339條之4之罪 ${ok(gang)}：${why1}。`);
        if (gang) {
          a.push(p === 'P0' ? '② 行為時間 ✗：行為在113年8月1日以前。條例113年8月2日才施行，第43條、第44條是新增的加重罪名，不溯及既往（刑法第1條；最高法院113年度台上字第3358號判決）。'
            : p === 'P1' ? '② 行為時間 ✓：113年8月2日～115年1月22日，用修正前條例（修正後整體不利，刑法第2條第1項前段；最高法院114年度台上字第6848號判決）。第43條用語「詐欺獲取」，門檻：單一被害人達500萬元（前段）、達1億元（後段）。'
              : '② 行為時間 ✓：115年1月23日以後，用現行條例。第43條用語「使人交付」，門檻：單一被害人達100萬元（前段）、達1千萬元（中段）、達1億元（後段）。');
          if (p !== 'P0') {
            if (role === 'bookcourier') a.push('③ 單一被害人金額達門檻 ✗：取簿手的被害人是被騙寄出金融卡的人，被詐交付的是金融卡，不是之後別人匯進帳戶的錢。');
            else if (!amts.some((x) => x > 0)) a.push('③ 單一被害人金額達門檻：左邊「進階」的各被害人金額沒填，先論刑法第339條之4；填了金額，達門檻的會自動改論第43條。');
            else {
              const th = p === 'P2' ? 1000000 : 5000000;
              a.push('③ 單一被害人金額達門檻（每一被害人分別計算、不合計；同一人多次交付合計）：');
              amts.forEach((x, i) => a.push(`　編號${i + 1}：${x > 0 ? M(x) + ' ' + (x >= th ? '✓ 達門檻' : '✗ 未達' + M(th)) : '沒填'}`));
            }
            a.push(att ? '④ 既遂 ✗：本案是未遂，財物沒有交付，不論第43條（最高法院113年度台上字第4989號判決）；第44條第1項只適用於既遂（最高法院115年度台上字第425號、第408號判決）。' : '④ 既遂 ✓');
            const names = AGGR_UI.filter(([x]) => COND.aggr[x] && aggrOk(x)).map(([, n]) => n);
            a.push(`⑤ 第44條加重情狀：${att ? '未遂，不適用。' : names.length ? '有勾（' + names.join('、') + '），被告須知悉。' + (k === 'leader' ? '指揮者論第44條第3項。' : '論第44條第1項。') : '沒勾，不論第44條。只有三人以上共同、沒有其他款時，仍適用第43條（金額達門檻就論），只是不符第44條第1項。'}`);
            a.push('※第43條只要兩個條件：①犯刑法第339條之4之罪，任何一款都可以，單純三人以上共同（第1項第2款）就夠，不必再有冒用公務員、網路散布等其他加重款；②單一被害人被詐的財物達門檻。「三人以上共同再加第1款、第3款或第4款之一」「在境外以設備對境內之人犯之」「利用未滿18歲、滿80歲或非本國籍人士」是第44條第1項（加重其刑二分之一）的要件，不是第43條的要件。這個分工從113年7月31日制定時就是如此；115年1月21日修正把第43條門檻由500萬元降為100萬元、增設1千萬元中段、1億元後段改為7年以上（併科罰金上限由3億元提高為5億元）、「詐欺獲取」改為「使人交付」，並在第44條第1項增訂第3款（最高法院113年度台上字第4184號、114年度台上字第20號、第835號判決說明兩條的要件，4184號並認三人以上共同冒用公務員名義符合第44條第1項第1款；只有三人以上共同而論第43條的例子：最高法院115年度台上字第2787號、114年度台上字第6424號判決）。');
            if (!att && role !== 'bookcourier' && amts.some((x) => x > 0) && ['runner', 'runner_multi', 'collector', 'face', 'coin', 'account_withdraw'].includes(role)) a.push('※車手只經手一部分時，第43條的金額只算被告意思聯絡、參與或可預見的範圍；其他共犯超出這個範圍收取的部分，是共同正犯的逾越，被告不負責（共同正犯以意思聯絡範圍為責任界限，多數判決採此作法）。「進階」請填被告參與或可預見的金額；事實欄寫清楚被告參與的每一筆，要算到其他車手收取的部分，須有被告認識或預見全部計畫的證據。');
          }
        } else {
          a.push('①不符，金額多少、有沒有加重情狀，都不論第43條、第44條（兩條都以犯刑法第339條之4之罪為前提）。');
          if (k === 'help') a.push('※提供帳戶的幫助犯不論第43條：幫助者必須對三人以上、交付規模有認識或預見，一般提供帳戶者沒有這種證據，判決也都只論幫助詐欺（最高法院113年度台上字第4578號、114年度台上字第211號判決是先檢驗所幫助的金額是否達門檻）。本程式論幫助普通詐欺，不論第43條、第44條。');
        }
        const use43 = /詐欺犯罪危害防制條例第43條/.test(lun), use44 = /詐欺犯罪危害防制條例第44條/.test(lun);
        c.use43 = use43; c.use44 = use44;
        let fin;
        if (J && J.victims.length && (use43 || use44)) fin = '結論：' + J.victims.map((v) => (J.victims.length > 1 ? '編號' + v.no : '') + (v.law === 'org3front' ? '論' + (v.tier ? (p === 'P1' ? '修正前' : '') + '條例第43條' + { front: '前段', mid: '中段', back: '後段' }[v.tier] : '刑法第339條之4') + '（再與指揮犯罪組織罪想像競合，從一重論指揮犯罪組織罪）' : '論' + v.lawName)).join('；') + '。條例第43條、第44條是刑法第339條之4的特別規定（特別關係），符合時優先論條例，不另論刑法第339條之4。同一被害人同時符合第43條和第44條時，依刑法第35條擇重論一條。';
        else if (use44) fin = '結論：論條例第44條' + (k === 'leader' ? '第3項' : '第1項') + '（第44條寫成罪名，加重已含在罪名裡，不另寫加重句）。';
        else fin = '結論：不論條例第43條、第44條，' + (gang ? '論刑法第339條之4。' : '論' + (k === 'help' ? '幫助犯' : k === 'acct22' ? '洗錢防制法第22條' : '刑法第339條之3') + '。');
        if (k === 'leader' && !use44) fin += '指揮犯罪組織罪只跟附表編號1（最先一筆）的加重詐欺想像競合，從一重處斷（刑法第55條；最高法院109年度台上字第3945號判決）。';
        a.push(fin);
        if (/詐欺犯罪危害防制條例第48條|詐欺犯罪危害防制條例第47條(第1項|前段)/.test(doc) && !use43 && !use44) a.push('論罪沒寫第43、44條，但書類仍引用條例第47條（自白減刑）或第48條（沒收），因為這兩條以「犯詐欺犯罪」為要件，依條例第2條第1款包括刑法第339條之4之罪。');
      }
      const uses = !np && (c.use43 || c.use44);
      items.push({ id: 'cond', q: np ? '本案為什麼沒有引用詐欺犯罪危害防制條例？' : uses ? '本案為什麼適用詐欺犯罪危害防制條例？' : '本案為什麼不適用詐欺犯罪危害防制條例（第43條、第44條）？', a, c });
    }
    {
      const a = [], c = {};
      const money = ['account_withdraw', 'runner', 'runner_multi', 'face', 'collector', 'coin'].includes(role);
      const hasML = (gang && role !== 'bookcourier') || k === 'computer' || (k === 'help' && !r.phone);
      if (np) {
        a.push('以犯罪嫌疑不足（刑事訴訟法第252條第10款）不起訴，沒有認定被告有違法行為，原則上不聲請沒收被告的犯罪所得或工具；扣押物依刑事訴訟法第259條處理。');
        a.push('刑事訴訟法第259條之1的單獨聲請宣告沒收，只限依第253條（職權不起訴）、第253條之1（緩起訴）處分的案件。');
        a.push('擴大沒收規定不能當單獨宣告沒收的依據（最高法院114年度台抗字第1371號裁定）。');
      } else {
        if (money) a.push('・被害款項（車手提領、收水轉交、面交收取）：是洗錢之財物，依洗錢防制法第25條第1項沒收。它是刑法沒收規定的特別規定（刑法第11條）；想像競合從一重論加重詐欺，被告仍犯洗錢罪，洗錢罪的沒收規定照樣適用（最高法院114年度台上字第5067號、第2702號判決）。已轉交上手、非被告實際支配時，依刑法第38條之2第2項過苛條款請求不予宣告（最高法院114年度台上字第6200號判決）；款項扣案或仍在被告支配時，改寫聲請沒收。');
        else if (k === 'help' && hasML) a.push('・帳戶內仍圈存的被害款項：是洗錢之財物，依洗錢防制法第25條第1項聲請沒收（最高法院114年度台上字第5151號判決）；已被提領一空的，被告未實際管領，多依刑法第38條之2第2項過苛條款不予宣告。');
        else if (k === 'computer') a.push('・洗錢之財物：依洗錢防制法第25條第1項。');
        a.push('・報酬、分潤：是犯罪所得，依刑法第38條之1第1項前段沒收、第3項追徵；已實際賠償被害人的部分依同條第5項不沒收；和解未履行的部分仍聲請。被告2人以上依各人實際分得數額分別寫。');
        if (gang) { a.push('・手機等工具：依詐欺犯罪危害防制條例第48條第1項（不問屬於犯罪行為人與否，均沒收）。不論有沒有論第43條、第44條都用這條，因為第48條第1項的要件是「犯詐欺犯罪」，依條例第2條第1款包括刑法第339條之4之罪；它是刑法第38條第2項的特別規定（刑法第11條）。判決例：最高法院114年度台上字第6195號、115年度台上字第350號判決。'); c.tool = 48; }
        else { a.push('・手機等工具：本角色不是刑法第339條之4，不屬條例所稱的詐欺犯罪，不能用條例第48條第1項，回到刑法第38條第2項（屬於被告者，得沒收之）。'); c.tool = 38; }
        a.push('・沒收適用裁判時之法律（刑法第2條第2項），不做新舊法比較；113年8月1日以前的行為也用現行規定。');
      }
      items.push({ id: 'conf', q: np ? '不起訴為什麼原則上不聲請沒收？' : '本案沒收為什麼用這些條文？', a, c });
    }
    {
      const on = oldNew();
      const head = ($('t_cmp') && $('t_cmp').textContent || '').replace(/^新舊法比較：/, '').replace(/（理由見「？」）$/, '');
      const a = ['結論：' + head];
      if (np) a.push('以犯罪嫌疑不足（刑事訴訟法第252條第10款）不起訴時不論罪，原則上不寫新舊法比較。', '但以行為不罰（同條第8款）不起訴，或依第253條、第253條之1處分時，仍要先確定應適用的法律（例如是否為最輕本刑3年以上之罪）。');
      else a.push(...[on.ml, on.cond, on.c47, on.ex, on.forf].filter(Boolean).map((x) => '・' + x.replace(/；未經檢察官偵訊即起訴者，以起訴日視為首次自白之日/, '')));
      items.push({ id: 'cmp', q: '本案為什麼' + (/要比較/.test(head) ? '要' : '不用') + '做新舊法比較？', a, c: {} });
    }
    if (!np) {
      const ones = [...new Set([...doc.matchAll(/從一重(?:之|論以?)?([^，。；、]*?)罪(?:處斷|論處)/g)].map((m) => m[1]))];
      if (ones.length) {
        const ex = [];
        const T43R = { '100萬元': '前段，3年以上10年以下', '500萬元': '前段，3年以上10年以下', '1千萬元': '中段，5年以上12年以下', '1億元': '後段，' + (p === 'P2' ? '7年以上' : '5年以上12年以下') };
        ones.forEach((x) => { const m = x.match(/之財物達(.+)$/); if (m && T43R[m[1]]) ex.push(`第43條（${T43R[m[1]]}）重於刑法第339條之4（1年以上7年以下）及洗錢罪。`); });
        if (ones.some((x) => /三人以上共同犯詐欺取財$|三人以上共同詐欺取財$/.test(x))) ex.push(st.role === 'bookcourier' && p !== 'P0' ? '刑法第339條之4（1年以上7年以下）重於洗錢防制法第21條第1項（5年以下，得科或併科3千萬元以下罰金）。' : '刑法第339條之4（1年以上7年以下）重於洗錢防制法第19條第1項後段（6月以上5年以下）。');
        if (ones.some((x) => /^指揮犯罪組織而犯/.test(x))) ex.push('條例第44條第3項已包含指揮犯罪組織的行為，兩者是法條競合（特別關係），只論第44條第3項，不另論指揮犯罪組織罪（最高法院115年度台上字第770號判決）；第44條第3項再與洗錢罪想像競合，從一重。');
        if (ones.some((x) => /^指揮犯罪組織$/.test(x))) ex.push('指揮犯罪組織罪（組織犯罪防制條例第3條第1項前段，3年以上10年以下，得併科1億元以下罰金）重於刑法第339條之4；與第43條前段最重主刑相同時，依刑法第35條第3項比較併科罰金上限（1億元＞3千萬元）。指揮犯罪組織罪只跟附表編號1的加重詐欺想像競合（最高法院109年度台上字第3945號判決）。');
        if (k === 'computer') ex.push('刑法第339條之3（7年以下）重於洗錢防制法第19條第1項後段（5年以下）。');
        items.push({ id: 'heavy', q: ones.length === 1 ? `本案為什麼從一重論「${ones[0]}罪」？` : '本案各部分為什麼從一重論這些罪？', c: { ones },
          a: ['一行為同時觸犯數罪名是想像競合，從一重處斷（刑法第55條）。', '比輕重依刑法第35條：先比最重主刑，最高度較長的較重；最高度相同，比最低度；再相同，比有無選科、併科及併科罰金的上限。']
            .concat(ex.map((x) => '例：' + x)).concat(['本案結果：從一重論' + ones.map((x) => '「' + x + '罪」').join('、') + '。']) });
      }
      if (PPL.vics.length > 1) {
        const sep = /分論併罰/.test(doc);
        items.push({ id: 'cnt', q: `被害人${PPL.vics.length}人，本案為什麼${sep ? '分論併罰' : k === 'acct22' ? '只論一罪' : '不分論併罰'}？`, c: { sep },
          a: gang || k === 'computer' ? ['正犯對每一被害人各犯一罪，罪數＝被害人數，分論併罰（刑法第50條）。', '同一被害人多次交付是接續犯，論一罪；在附表用①②③分列。', !gang ? '' : k === 'leader' ? (/危害防制條例第44條/.test(lun) ? '有第44條第3項時，已包含指揮犯罪組織的行為，不另論指揮犯罪組織罪。' : '指揮犯罪組織罪只跟附表編號1（首次）加重詐欺想像競合，其餘各次單獨論罪（最高法院109年度台上字第3945號判決）。') : '參與犯罪組織罪只跟首次加重詐欺想像競合，其餘各次單獨論罪（最高法院109年度台上字第3945號判決）。']
            : k === 'acct22' ? ['無正當理由交付帳戶只論一罪，被害人數不影響罪數（洗錢防制法第22條）。']
              : ['幫助犯以一個提供行為幫助詐騙多人，是一行為觸犯數罪名，想像競合，從一重處斷（刑法第55條），不分論併罰。'] });
      }
        if (st.doc === 'indict') items.push({ id: 'sent', q: gang ? '本案為什麼具體求刑？' : k === 'computer' ? '本案為什麼沒有具體求刑？' : '本案為什麼不具體求刑？', c: { ask: gang },
        a: gang ? ['三人以上共同詐欺的正犯、指揮者，起訴書具體求刑，依刑法第57條審酌。', '在「進階」填每位被害人的金額，求刑句的刑度會自動填入；沒填時留空格，自行填寫。', PPL.vics.length > 1 ? '被害人2人以上時，依被害人分別論罪，分別求刑或寫「各量處」。' : '', att ? '未遂依刑法第25條第2項減輕。' : ''].filter(Boolean)
          : k === 'help' ? ['提供帳戶、門號的幫助犯不具體求刑，由法院審酌：幫助犯得按正犯之刑減輕（刑法第30條第2項），個案差異大。正犯才具體求刑。']
            : k === 'acct22' ? ['無正當理由交付帳戶（洗錢防制法第22條），不具體求刑，由法院審酌。']
              : ['本程式的電腦詐欺例稿沒有放具體求刑句；需要時請依刑法第57條審酌後自行加寫。'] });
      if (att) items.push({ id: 'att', q: '本案為什麼論未遂？未遂怎麼減？', c: {},
        a: [gang ? '面交、假幣商遇被害人察覺有異、配合警方誘捕，財物沒有交付，加重詐欺論未遂（刑法第339條之4第2項）。' : '款項匯入後帳戶即遭警示、來不及提領：詐欺已既遂，只有幫助洗錢論未遂。',
          '得依刑法第25條第2項減輕其刑；依刑法第66條，得減至二分之一。',
          gang ? '未遂不論第43條、第44條（最高法院113年度台上字第4989號、115年度台上字第425號、第408號判決）。' : '',
          gang && /洗錢防制法第19條第2項/.test(doc) ? '洗錢部分：被害人配合警方交付假鈔時，車手依指示與被害人交涉、到場準備收款，已著手洗錢，另論一般洗錢未遂，與加重詐欺未遂想像競合（最高法院114年度台上字第2652號判決）。' : ''].filter(Boolean) });
      if (/詐欺犯罪危害防制條例第44條/.test(lun)) items.push({ id: 'a44', q: '第44條為什麼寫成罪名，不另寫「加重其刑二分之一」？', c: {},
        a: ['條例第44條第1項「依該條項規定加重其刑二分之一」是法定效果，已含在罪名裡，所以寫成罪名，不另寫加重句。', '若量刑意見提到第44條，要寫「加重其刑二分之一」，不要寫「加重其刑至二分之一」（後者只有最高度加重）。', '同一被害人同時符合第43條和第44條時，依刑法第35條擇重論一條。'] });
    }
    const rkLine = (doc.match(/依職權送請再議|不得再議|得再議/) || [])[0];
    if (np && rkLine) {
      const rk = (out || []).find((x) => x.rk);
      items.push({ id: 'rk', q: `本案為什麼寫「${rkLine}」？`, c: { rkLine },
        a: (rk ? rk.notes.map((x) => x.replace(/^※/, '').replace(/§256 III/g, '刑事訴訟法第256條第3項').replace(/§256 I\b/g, '刑事訴訟法第256條第1項').replace(/§(\d+)/g, '第$1條')).filter((x) => !/書記官/.test(x)) : []).concat(['依據：刑事訴訟法第256條。告訴人得聲請再議（第1項）；沒有得聲請再議之人、所犯最輕本刑3年以上之罪（例如條例第43條、指揮犯罪組織、第44條第3項），因犯罪嫌疑不足不起訴時，依職權送請再議（第3項）。']) });
    }
    return items.map((x) => ({ ...x, a: x.a.filter(Boolean) })).filter((x) => x.a.length);
  }
  function drawFaq() {
    const el = $('faq');
    if (!el) return;
    FAQ = faqItems();
    el.innerHTML = FAQ.map((x) => `<details class="fq" data-fq="${x.id}"${faqOpen.has(x.id) ? ' open' : ''}><summary>${esc(x.q)}</summary><div>${x.a.map((l) => `<p${/^結論/.test(l) ? ' class="fin"' : ''}>${esc(l)}</p>`).join('')}</div></details>`).join('');
  }
  $('faq') && $('faq').addEventListener('toggle', (e) => { const d = e.target; if (d.dataset && d.dataset.fq) (d.open ? faqOpen.add(d.dataset.fq) : faqOpen.delete(d.dataset.fq)); }, true);
  function confQA(doc, k, gang, np) {
    const r = st.role, money = ['account_withdraw', 'runner', 'runner_multi', 'face', 'collector', 'coin'].includes(r);
    const hasML = (gang && r !== 'bookcourier') || k === 'computer' || (k === 'help' && !ER().phone);
    const tool = gang ? '條例第48條第1項' : '刑法第38條第2項';
    const parts = ['報酬→刑法第38條之1'];
    if (money) parts.unshift('被害款項→洗錢防制法第25條第1項');
    else if (k === 'help' && hasML) parts.push('帳戶內圈存款項→洗錢防制法第25條第1項');
    else if (k === 'computer') parts.push('洗錢之財物→洗錢防制法第25條第1項');
    parts.push('手機等工具→' + tool);
    $('t_conf').textContent = np ? '沒收：罪嫌不足不起訴，原則上不聲請沒收（見？）' : '沒收用哪條：' + parts.join('；');
    const q = [];
    if (np) q.push('刑事訴訟法第259條之1只適用於依第253條（職權不起訴）、第253條之1（緩起訴）處分的案件，可以單獨聲請宣告沒收刑法第38條第2項、第3項之物及第38條之1第1項、第2項之犯罪所得。本例稿的不起訴是第252條第10款（犯罪嫌疑不足），沒有認定被告有違法行為，原則上不能對被告聲請沒收犯罪所得或工具；扣押物依刑事訴訟法第259條處理。違禁物（刑法第40條第2項），或他人犯罪的犯罪所得、工具（刑法第40條第3項）是否另外聲請單獨宣告沒收，依個案判斷。擴大沒收規定（條例第48條第2項、洗錢防制法第25條第2項）不能當單獨宣告沒收的依據（最高法院114年度台抗字第1371號裁定）。下面是起訴時的寫法，供參考。');
    q.push('先分清楚要沒收的是哪一種：\n'
      + '・被害款項（車手提領、收水轉交、面交收取）＝洗錢之財物，是洗錢罪的犯罪客體→洗錢防制法第25條第1項（不問屬於犯罪行為人與否，沒收之）。\n'
      + '・報酬、分潤＝犯罪所得→刑法第38條之1第1項前段沒收、第3項追徵；已實際賠償被害人的部分依同條第5項不沒收，和解未履行的部分仍沒收；被告2人以上依各人實際分得數額分別寫。\n'
      + '・手機等工具＝供犯罪所用之物→' + (gang ? '詐欺犯罪危害防制條例第48條第1項（不問屬於犯罪行為人與否）；未扣案者加「於全部或一部不能沒收或不宜執行沒收時，追徵其價額」（刑法第38條第4項）。' : '本角色不是刑法第339條之4，不屬條例所稱的詐欺犯罪，回到刑法第38條第2項（屬於被告者，得沒收之）；提款卡、存摺可掛失補辦，多以欠缺刑法上之重要性不聲請（刑法第38條之2第2項）。') + '\n'
      + '・偽造收據上的偽造印文、署押→刑法第219條沒收；收據本身已交付被害人，依刑法第38條之2第2項（欠缺刑法上之重要性）不予聲請沒收（多數高等法院判決採此作法）。');
    if (money) q.push('【為什麼論加重詐欺，沒收卻寫洗錢防制法】\n'
      + '① 被害款項是洗錢之財物，不是被告的犯罪所得；洗錢防制法第25條第1項是刑法沒收規定的特別規定（刑法第11條）。\n'
      + '② 想像競合從一重論三人以上共同詐欺取財，被告仍犯洗錢罪，輕罪的沒收規定照樣適用（最高法院114年度台上字第5067號、第2702號判決）。\n'
      + '③ 第25條第1項是義務沒收，不以扣案或「經查獲」為限；以「非屬經查獲之洗錢財物」為由不沒收，最高法院認為「固非正確」（114年度台上字第6200號判決）。\n'
      + '④ 但仍有刑法第38條之2第2項過苛條款的適用：已轉交上手、非被告實際支配、非獨得全部時，全額沒收有過苛之虞，可不予宣告或酌減（114年度台上字第6200號、第4406號判決），所以例稿寫「原應依…宣告沒收，惟已轉交上手…請依刑法第38條之2第2項規定不予宣告沒收」。\n'
      + '⑤ 款項扣案或仍在被告支配、被告分文未賠償時，不要用不予宣告的句子，改寫：「扣案之現金新臺幣○元，為洗錢之財物，請依洗錢防制法第25條第1項規定，不問屬於犯罪行為人與否，宣告沒收。」（114年度台上字第5067號判決）\n'
      + '⑥ 沒收適用裁判時之法律（刑法第2條第2項），113年8月1日以前的行為也依修正後第25條第1項，不做新舊法比較（114年度台上字第2702號判決）。');
    else if (k === 'help' && hasML) q.push('【提供帳戶：帳戶內款項】帳戶內仍留存、圈存的被害款項，屬已查獲的洗錢之財物，可寫：「被告○○銀行帳戶內圈存之新臺幣○元，為洗錢之財物，請依洗錢防制法第25條第1項規定宣告沒收。」已被提領一空的款項，被告未實際取得管領，多依刑法第38條之2第2項過苛條款不宣告或酌減（最高法院114年度台上字第5151號、第251號判決）。');
    q.push('常見錯誤：把被害款項寫成「犯罪所得」引刑法第38條之1；以「未扣案」為由認為洗錢防制法第25條第1項不適用；正犯的手機只引刑法第38條第2項（應依條例第48條第1項）；幫助犯的工具引條例第48條第1項；報酬和洗錢之財物互相抵銷。');
    setQ('q_conf', q.join('\n\n'));
  }
  function docQA() {
    const rk = out && out.find((x) => x.rk);
    setQ('q_doc', '畫面提供起訴書、不起訴處分書。換書類時，角色清單、段落與附表跟著換；左邊填的姓名、金額會保留，右邊預覽空格裡直接打的字，換書類、角色或時期後會清空。'
      + (rk ? '\n\n【再議】' + rk.notes.map((x) => x.replace(/^※/, '')).join('\n') + '\n依據：刑事訴訟法第256條。第1項：告訴人接受不起訴或緩起訴處分書後得聲請再議（緩起訴曾經告訴人同意者不得聲請）。第3項：死刑、無期徒刑或最輕本刑3年以上有期徒刑之案件，因犯罪嫌疑不足而不起訴，或為緩起訴，且無得聲請再議之人時，依職權逕送再議。' : ''));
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
    t = t.replace(/([甲乙丙丁戊己庚辛壬癸子丑寅卯辰巳午未申酉戌亥]|(?<![A-Za-z])[A-Z])○+/g, (m, a) => (keepWidth ? a + '　'.repeat(m.length - 1) : a));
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
          const m = u.match(/^([　 ]*)(\u0002?)(被[　 ]*告|告[　 ]*訴[　 ]*人|被[　 ]*害[　 ]*人|告[　 ]*發[　 ]*人|選任辯護人)[　 ]+(\S+)(?:[　 ]+(.*))?$/);
          if (m) {
            m.splice(2, 2, m[2] ? spc(wid(m[3])) : m[3]);
            let h = m[1] + m[2] + '　' + m[3] + '　'.repeat(Math.max(0, 3 - wid(m[3])));
            if (m[4]) h += spc(Math.max(1, PCOL - wid(h))) + m[4];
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
        const ds = ps.flatMap((x) => x.match(/^[①-⑳⑴-⒇]?(?:\d{2,3}|○)年(?:\d{1,2}|○)月(?:\d{1,2}|○)日/g) || []);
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
      + `<select class="more${UNITS[st.unit] ? '' : ' on'}" id="unitSel"><option value="">其他地檢署…</option>${OFFICES.map((u) => `<option value="${u}"${!UNITS[st.unit] && u === st.unit ? ' selected' : ''}>${esc(unitDef(u).office)}</option>`).join('')}</select>`
      + `<div class="hint" style="margin-top:4px">表頭：${esc(unitDef(st.unit).office)}；法院：${esc(unitDef(st.unit).court)}</div>`;
    $('unitSel').onchange = (e) => { const n = e.target.value; if (!n) return; st.unit = n; st.myUnit = UNITS[n] ? '' : n; loadHF(); drawHF(); drawUnit(); render(); };
    $('hf_reset').textContent = '還原預設（' + st.unit + '）'; }
  $('unit').addEventListener('click', (e) => { const b = e.target.closest('button[data-unit]'); if (!b) return; st.unit = b.dataset.unit; loadHF(); drawHF(); drawUnit(); render(); });
  drawUnit();
  drawHF();
  const setDefs = (n) => {
    PPL.nd = Math.max(1, Math.min(PRL.MAX_DEF, n | 0 || 1));
    while (PPL.defs.length < PPL.nd) PPL.defs.push('');
    while (PPL.dfz.length < PPL.nd) PPL.dfz.push(false);
  };
  const setVics = (n) => {
    n = Math.max(1, Math.min(PRL.MAX_VIC, n | 0 || 1));
    while (PPL.vics.length < n) PPL.vics.push({ name: '', sue: true });
    PPL.vics.length = n;
    ['amts', 'amw', 'amy'].forEach((k) => { while (COND[k].length < n) COND[k].push(''); COND[k].length = n; });
    ['cnt', 'cnt2'].forEach((k) => { while (COND[k].length < n) COND[k].push(1); COND[k].length = n; });
  };
  $('inp').addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    const ds = b.dataset;
    if (ds.doc) st.doc = ds.doc;
    else if (ds.role) { sw22 = false; st.role = ds.role; st.table = null; st.npOn = {}; st.npSel = ['', '', '']; }
    else if (ds.seg) { st.seg = ds.seg; PPL.date = ''; $('date').value = ''; $('dateMsg').textContent = ''; }
    else if (ds.nd) setDefs(+ds.nd);
    else if (ds.ndstep) setDefs(PPL.nd + +ds.ndstep);
    else if (ds.cnt) { const i = +ds.i; COND[ds.cnt][i] = Math.max(1, Math.min(20, (COND[ds.cnt][i] || 1) + +ds.d)); }
    else if (ds.cntset) COND[ds.cntset][+ds.i] = +ds.v;
    else if (ds.layers) st.layers = Math.max(2, +ds.layers);
    else if (ds.layerstep) st.layers = Math.max(2, Math.min(5, (st.layers || 2) + +ds.layerstep));
    else if (ds.nv) setVics(+ds.nv);
    else if (ds.nvstep) { if (stepHeld) { stepHeld = false; return; } setVics(PPL.vics.length + +ds.nvstep); }
    else if (ds.plea) st.opt['被告否認'] = ds.plea === 'deny';
    else if (ds.pol) { st.polBy = st.polBy || {}; st.polBy[st.unit] = ds.pol; $('polTxt') && ($('polTxt').value = ''); }
    else if (ds.method) st.method = ds.method;
    else return;
    update();
  });
  $('inp').addEventListener('change', (e) => {
    const x = e.target, ds = x.dataset;
    if (ds.rolesel) { if (!x.value) return; sw22 = false; st.role = x.value; st.table = null; st.npOn = {}; st.npSel = ['', '', '']; }
    else if (ds.methodsel) { if (!x.value) return; st.method = x.value; }
    else if (ds.npc) st.npOn[ds.npc] = x.checked;
    else if (ds.npx !== undefined) st.npSel[+ds.npx] = x.value;
    else if (ds.vsue !== undefined) PPL.vics[+ds.vsue].sue = x.checked;
    else if (ds.dfz !== undefined) PPL.dfz[+ds.dfz] = x.checked;
    else if (ds.polsel !== undefined) { if (!x.value) return; st.polBy[st.unit] = x.value; }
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
    else if (x.id === 'polTxt') { st.polBy = st.polBy || {}; st.polBy[st.unit] = x.value.trim().replace(/(報告|移送)?偵辦$/, ''); }
    else if (ds.wy) { const [kw, ky] = ds.wy.split(','), i = +ds.i; if (i < 0) COND[ds.k] = x.value; else COND[ds.k][i] = x.value;
      const wv = i < 0 ? COND[kw] : COND[kw][i], yv = i < 0 ? COND[ky] : COND[ky][i];
      const s = (String(wv || '').trim() ? String(wv).trim() + '萬' : '') + String(yv || '').trim();
      if (i < 0) COND.gain = s; else { COND.amts[i] = s; const pc = x.closest('.pc'), old = pc && pc.querySelector('[data-echo]'); if (old) old.remove(); if (pc) pc.insertAdjacentHTML('beforeend', amtEcho(i)); } }
    else if (x.id === 'date') {
      const d = parseDate(x.value);
      PPL.date = d ? d.text : '';
      if (d) { const s0 = st.seg; st.seg = segOf(d.n); if (st.seg !== s0 && (early22() || sw22)) { drawInputs(); } else $('tl').querySelectorAll('button').forEach((b) => b.classList.toggle('on', b.dataset.seg === st.seg)); }
      $('dateMsg').textContent = x.value.trim() && !d ? '格式：民國年/月/日' : d ? '→ ' + seg().label : '';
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
    Object.assign(PPL, { nd: 1, defs: [''], dfz: [false], vics: [{ name: '', sue: true }], date: '' });
    Object.assign(COND, { amts: [''], amw: [''], amy: [''], cnt: [1], cnt2: [1], gain: '', gw: '', gy: '', attempt: false, aggr: {} });
    Object.assign(st, { opt: {}, ch: {}, method: '', npOn: {}, npSel: ['', '', ''], nosummon: false, rk: '' });
    $('date').value = ''; $('dateMsg').textContent = '';
    update();
  };
  $('zoomIn').onclick = () => { st.zoom = Math.min(1.4, +(st.zoom + 0.1).toFixed(2)); drawResult(); };
  $('zoomOut').onclick = () => { st.zoom = Math.max(0.5, +(st.zoom - 0.1).toFixed(2)); drawResult(); };
  $('setBtn').onclick = () => $('set').showModal();
  $('setClose').onclick = () => $('set').close();
  $('ver').textContent = $('ver2').textContent = VERSION + '　版本日：' + VERSION_DATE;
  update();
})();
