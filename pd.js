(function () {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const PD = window.PD;
  const VERSION = 'v1.11';
  const VERSION_DATE = '115年12月12日';
  const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const chip = (on, attr, label, dis) => `<button type="button" class="chip${on ? ' on' : ''}" ${attr}${dis ? ' disabled title="' + esc(dis) + '"' : ''}>${esc(label)}</button>`;
  const qa = (txt) => (txt ? `<details class="qa"><summary title="說明">？</summary><div>${esc(txt)}</div></details>` : '');
  function setQ(id, txt) { const el = $(id); if (!el || el.dataset.t === txt) return; el.dataset.t = txt; el.innerHTML = qa(txt); }
  const DOCS = [{ id: 'summary', name: '聲請簡易判決處刑書' }, { id: 'indict', name: '起訴書' }, { id: 'defer', name: '緩起訴處分書' }, { id: 'nonpros', name: '不起訴處分書' }];
  const SEGS = [{ id: 'A0', label: '～111.1.29' }].concat(PD.SEGS.map((x) => ({ id: x.id, label: x.label })));
  const VEHS = ['普通重型機車', '普通輕型機車', '自用小客車', '自用小貨車'];
  const EVENTS = [['stop', '為警攔查'], ['crash', '發生事故（只有車損）'], ['hurt_ns', '有人受傷（未提告）'], ['hurt', '有人受傷（提告）'], ['death', '因而致人於死'], ['heavy', '因而致人重傷']];
  const RESEV = ['death', 'heavy'];
  const LICS = [['', '有駕照'], ['none', '無照'], ['revoked', '吊銷'], ['cancelled', '註銷'], ['suspended', '吊扣期間']];
  const DEF = { doc: 'summary', kind: 'alc', sub: '1', test: 'breath', seg: 'A5', event: 'stop', lic: '', recid: false, recidExec: 'fine', drug: 'meth', useNote: true, plea: 'admit', deferTerm: '1年', deferPay: '6個月', deferEdu: false, again: false, agBy: 'judg', veh: '普通重型機車', zoom: 1 };
  const st = Object.assign({}, DEF);
  try { Object.assign(st, JSON.parse(localStorage.getItem('fraudDrafts.pd.sel') || '{}')); } catch (e) {}
  const CASE = { name: '', vic: '', date: '', bac: '', conc: ['', ''], vehTxt: '', deferAmt: '' };
  let shared = {};
  try { shared = JSON.parse(localStorage.getItem('fraudDrafts.sel') || '{}'); } catch (e) {}
  st.unit = shared.unit || '基隆';
  st.myUnit = shared.myUnit || '';
  st.polBy = st.polBy || {};
  if (!SEGS.find((x) => x.id === st.seg)) st.seg = 'A5';
  if (!DOCS.find((x) => x.id === st.doc)) st.doc = 'summary';
  const save = () => {
    try {
      const o = {}; Object.keys(DEF).forEach((k) => { o[k] = st[k]; }); o.polBy = st.polBy;
      localStorage.setItem('fraudDrafts.pd.sel', JSON.stringify(o));
      const s = JSON.parse(localStorage.getItem('fraudDrafts.sel') || '{}'); s.unit = st.unit; s.myUnit = st.myUnit; localStorage.setItem('fraudDrafts.sel', JSON.stringify(s));
    } catch (e) {}
  };
  const UNITS = {
    基隆: { office: '臺灣基隆地方檢察署', court: '臺灣基隆地方法院', courtSimple: '臺灣基隆地方法院基隆簡易庭' },
    新竹: { office: '臺灣新竹地方檢察署', court: '臺灣新竹地方法院', courtSimple: '臺灣新竹地方法院' },
  };
  function unitNorm(x) { return String(x || '').replace(/台/g, '臺').replace(/\s/g, '').replace(/^(臺灣|福建)/, '').replace(/(地方)?(檢察署|地檢署|法院|地院|地檢).*$/, '').replace(/[^一-鿿]/g, '').slice(0, 4); }
  const unitDef = (u) => {
    if (UNITS[u]) return UNITS[u];
    const n = unitNorm(u) || '基隆';
    if (UNITS[n]) return UNITS[n];
    const pre = /^(金門|連江)$/.test(n) ? '福建' : '臺灣';
    return { office: pre + n + '地方檢察署', court: pre + n + '地方法院', courtSimple: pre + n + '地方法院' };
  };
  if (!unitNorm(st.unit)) st.unit = '基隆';
  const OFFICES = ['臺北', '新北', '士林', '桃園', '新竹', '苗栗', '臺中', '彰化', '南投', '雲林', '嘉義', '臺南', '橋頭', '高雄', '屏東', '臺東', '花蓮', '宜蘭', '基隆', '澎湖', '金門', '連江'];
  const SRC_COURT = '臺灣基隆地方法院';
  const HF_KEY = 'fraudDrafts.hf:';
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
  const hfDef = () => { const u = unitDef(st.unit); return Object.assign({}, HF_BASE, { office: u.office, court: u.court, courtSimple: u.courtSimple }); };
  let hf;
  function loadHF() {
    hf = hfDef();
    try { Object.assign(hf, JSON.parse(localStorage.getItem(HF_KEY + st.unit) || '{}')); } catch (e) {}
    if (hf.blank === '○○') hf.blank = '○';
    hf.foot = hf.foot.replace(/(檢[　 ]*察[　 ]*官)[　 ]*○+$/, '$1');
    if (hf.second === '○○○') hf.second = '';
    if (!String(hf.office || '').trim()) hf.office = hfDef().office;
    if (!String(hf.court || '').trim()) hf.court = hfDef().court;
  }
  loadHF();
  const defName = () => String(CASE.name || '').trim() || '甲○○';
  function headText() {
    const d = DOCS.find((x) => x.id === st.doc);
    const lines = [], hk = [];
    const add = (t, k) => t.split('\n').forEach((l) => { lines.push(l); hk.push(k); });
    if (hf.cause.trim()) add(hf.cause, 'text');
    add(hf.office + '檢察官' + d.name, 'title');
    if (hf.caseNo.trim()) add(hf.caseNo, 'case');
    if (hf.party.trim()) add(hf.party.replace(/^([　 ]*)(被[　 ]*告[　 ]*)\S+/, (m0, a, lab) => a + lab + defName()), 'party');
    return { text: lines.join('\n'), title: hk.indexOf('title'), hk };
  }
  const courtFix = (t) => (hf.court && hf.court !== SRC_COURT ? t.split(SRC_COURT).join(hf.court) : t);
  const POLICE = {
    基隆: ['基隆市警察局第一分局', '基隆市警察局第四分局', '基隆市警察局第二分局', '基隆市警察局第三分局', '基隆市警察局'],
    新竹: ['新竹市警察局第三分局', '新竹市警察局第二分局', '新竹縣政府警察局竹東分局', '新竹市警察局第一分局', '新竹縣政府警察局竹北分局', '新竹縣政府警察局新湖分局', '新竹縣政府警察局橫山分局', '新竹縣政府警察局新埔分局', '新竹市警察局', '新竹縣政府警察局'],
  };
  const polList = () => POLICE[st.unit] || [];
  function polName() { const v = st.polBy[st.unit]; return v === undefined ? polList()[0] || '' : v; }
  function parseDate(x) {
    const t = String(x || '').trim().replace(/^民國/, '');
    const m = /^(\d{2,3})\D+(\d{1,2})\D+(\d{1,2})\D*$/.exec(t) || /^(\d{3})(\d{2})(\d{2})$/.exec(t);
    if (!m) return null;
    const y = +m[1], mo = +m[2], d = +m[3];
    if (mo < 1 || mo > 12 || d < 1 || d > 31 || y < 80 || y > 200) return null;
    return { y, mo, d, n: y * 10000 + mo * 100 + d, text: `${y}年${mo}月${d}日` };
  }
  let E = st;
  function fix() {
    E = Object.assign({}, st);
    if (RESEV.includes(E.event) && E.doc !== 'indict') E.event = E.doc === 'summary' ? 'hurt' : 'hurt_ns';
    if (E.doc === 'nonpros' && !['stop', 'crash'].includes(E.event)) E.event = 'crash';
    if (E.event === 'hurt' && !['summary', 'indict'].includes(E.doc)) E.event = 'hurt_ns';
    if (!['hurt'].concat(RESEV).includes(E.event)) E.lic = '';
    if (!RESEV.includes(E.event)) E.again = false;
    if (E.again) E.recid = false;
    if (E.event === 'death' && E.doc === 'indict') E.recid = false;
    if (E.kind === 'drug' && ['A3', 'A4a'].includes(E.seg)) E.sub = '2';
    if (!['summary', 'indict'].includes(E.doc)) E.recid = false;
    if (E.doc !== 'indict') E.plea = 'admit';
    if (E.doc === 'nonpros') E.test = 'breath';
  }
  const evDis = (id) => {
    if (E.doc === 'nonpros' && ['hurt_ns', 'hurt'].includes(id)) return '不起訴例稿只寫攔查、只有車損的情形';
    if (RESEV.includes(id) && E.doc !== 'indict') return '致死、致重傷只有起訴書';
    if (id === 'hurt' && !['summary', 'indict'].includes(E.doc)) return '受傷提告要併論過失傷害，只有聲請簡易、起訴';
    return '';
  };
  function input() {
    return {
      doc: E.doc, kind: E.kind, sub: E.sub, seg: E.seg === 'A0' ? null : E.seg, test: E.test, event: E.event, lic: E.lic,
      recid: E.recid, recidExec: E.recidExec, again: E.again, agBy: st.agBy, drug: st.drug, conc: CASE.conc.slice(), useNote: st.useNote, plea: E.plea,
      deferTerm: st.deferTerm, deferPay: st.deferPay, deferEdu: st.deferEdu, deferAmt: CASE.deferAmt,
      name: CASE.name.trim() || '甲○○', vic: CASE.vic.trim(), date: CASE.date, dateN: (parseDate(CASE.date) || {}).n || 0, bac: CASE.bac.trim(), veh: st.veh === '其他' ? CASE.vehTxt.trim() : st.veh, pol: polName(), lineW: LINEW,
    };
  }
  function drawInputs() {
    fix();
    $('doc').innerHTML = DOCS.map((d) => chip(d.id === E.doc, `data-doc="${d.id}"`, d.name)).join('');
    const np = E.doc === 'nonpros';
    let k = '<div class="chips">' + chip(E.kind === 'alc', 'data-kind="alc"', '酒駕') + chip(E.kind === 'drug', 'data-kind="drug"', '毒駕') + '</div>';
    if (E.kind === 'alc') {
      k += '<div class="row">' + (np ? '吐氣' : chip(E.test === 'breath', 'data-test="breath"', '吐氣') + chip(E.test === 'blood', 'data-test="blood"', '抽血'))
        + ` 測得 ${E.test === 'blood' ? '' : '每公升'}<input type="text" class="bac" data-case="bac" value="${esc(CASE.bac)}" placeholder="${np ? '0.2' : '0.45'}" inputmode="decimal">${E.test === 'blood' ? '%' : '毫克'}</div>`;
      if (!np) k += '<div class="row">' + chip(E.sub === '1', 'data-sub="1"', E.test === 'blood' ? '達0.05%（第1款）' : '達0.25毫克（第1款）') + chip(E.sub === '2', 'data-sub="2"', '未達，但有其他情事不能安全駕駛（第2款）') + '</div>';
      else k += '<div class="hint">不起訴：未達0.25毫克，且沒有其他情事足認不能安全駕駛</div>';
    } else {
      k += '<div class="row">' + chip(st.drug === 'meth', 'data-drug="meth"', '甲基安非他命') + chip(st.drug === 'ket', 'data-drug="ket"', '愷他命') + chip(st.drug === 'other', 'data-drug="other"', '其他（自己填）') + '</div>';
      if (!np) k += '<div class="row">' + chip(E.sub === '1', 'data-sub="1"', '達公告濃度值', E.seg === 'A4a' ? '濃度值公告113年3月29日才生效' : E.seg === 'A3' ? '當時還沒有濃度值款（112年12月29日才增訂）' : '') + chip(E.sub === '2', 'data-sub="2"', '其他情事不能安全駕駛') + '</div>';
      else k += '<div class="hint">不起訴：未達公告濃度值，且沒有其他情事足認不能安全駕駛</div>';
      k += '<div class="hint">同一次駕駛酒、毒都有：這版沒有例稿，請人工撰寫。</div>';
      const it = PD.DRUG_ITEMS[st.drug];
      if (!np && E.sub === '1' && it) k += '<div class="row">濃度值 ' + it.map((x, i) => `${esc(x)} <input type="text" class="conc" data-conc="${i}" value="${esc(CASE.conc[i] || '')}" inputmode="numeric">ng/mL`).join('　') + '</div>';
      if (st.drug !== 'ket' && !np) k += `<div class="row"><label><input type="checkbox" data-usenote="1"${st.useNote ? ' checked' : ''}> 寫「所涉施用毒品部分，另案偵辦」</label></div>`;
    }
    $('kind').innerHTML = k;
    $('tl').innerHTML = SEGS.map((s) => `<button type="button" class="${s.id === E.seg ? 'on' : ''}" data-seg="${s.id}" title="${s.label}">${s.label.replace('～', '～<br>')}</button>`).join('');
    const S = PD.SEGS.find((x) => x.id === E.seg);
    $('lawNow').innerHTML = S ? `<b>這段適用</b><ul style="margin:2px 0 0;padding-left:18px">${S.laws.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : '';
    let d = `<div class="row">姓名 <input type="text" class="nm" data-case="name" value="${esc(CASE.name)}" placeholder="甲"><span class="hint">空白＝用代號</span></div>`;
    if (E.again) d += '<div class="hint">已勾「10年內再犯」：再犯已是構成要件，不再依累犯加重。</div>';
    else if (E.event === 'death' && E.doc === 'indict') d += '<div class="hint">致死是國民參與審判案件：起訴書不寫前科（累犯），請於準備程序主張。</div>';
    else if (['summary', 'indict'].includes(E.doc)) d += `<div class="row"><label><input type="checkbox" data-recid="1"${E.recid ? ' checked' : ''}> 累犯（5年內執行完畢再犯）</label>`
      + (E.recid ? chip(E.recidExec === 'fine', 'data-rexec="fine"', '易科罰金執行完畢') + chip(E.recidExec === 'prison', 'data-rexec="prison"', '入監執行完畢') : '') + '</div>';
    $('def').innerHTML = d;
    let e = '<div class="chips">' + EVENTS.map(([id, nm]) => { const dis = evDis(id); return dis ? '' : chip(E.event === id, `data-event="${id}"`, nm); }).join('') + '</div>';
    if (E.event === 'hurt' || RESEV.includes(E.event)) {
      e += `<div class="row">${E.event === 'death' ? '被害人' : '告訴人'} <input type="text" class="nm" data-case="vic" value="${esc(CASE.vic)}" placeholder="乙"></div>`;
      e += '<div class="row">駕照 ' + LICS.map(([id, nm]) => chip(E.lic === id, `data-lic="${id}"`, nm)).join('') + '</div>';
    }
    if (RESEV.includes(E.event)) {
      e += `<div class="row"><label><input type="checkbox" data-again="1"${E.again ? ' checked' : ''}> 10年內再犯（前案判決或緩起訴處分確定後10年內）</label>`
        + (E.again ? chip(st.agBy === 'judg', 'data-agby="judg"', '前案有罪判決確定') + chip(st.agBy === 'defer', 'data-agby="defer"', '前案緩起訴處分確定') : '') + '</div>';
    } else if (E.doc === 'indict') e += '<div class="hint">致死、致重傷在這裡選（只有起訴書）。</div>';
    $('event').innerHTML = e;
    $('veh').innerHTML = '<div class="chips">' + VEHS.map((v) => chip(st.veh === v, `data-veh="${v}"`, v)).join('') + chip(st.veh === '其他', 'data-veh="其他"', '其他')
      + (st.veh === '其他' ? `<input type="text" data-case="vehTxt" value="${esc(CASE.vehTxt)}" placeholder="例如營業小客車" size="10">` : '') + '</div>';
    drawPol();
    let o = '';
    if (E.doc === 'indict' && E.event === 'death') { $('dHead').textContent = '8. 被告態度'; o = '<span class="hint">致死是國民參與審判案件，起訴書不列證據清單，被告坦承或否認都不寫在起訴書。</span>'; }
    else if (E.doc === 'indict') { $('dHead').textContent = '8. 被告態度'; o = '<div class="chips">' + chip(E.plea === 'admit', 'data-plea="admit"', '坦承') + chip(E.plea === 'deny', 'data-plea="deny"', '否認') + '</div>'; }
    else if (E.doc === 'defer') {
      $('dHead').textContent = '8. 緩起訴條件';
      o = '<div class="row">期間 ' + ['1年', '2年'].map((x) => chip(st.deferTerm === x, `data-term="${x}"`, x)).join('') + '</div>'
        + '<div class="row">支付公庫 ' + ['3個月', '6個月'].map((x) => chip(st.deferPay === x, `data-pay="${x}"`, x + '內')).join('') + ` 新臺幣 <input type="text" data-case="deferAmt" value="${esc(CASE.deferAmt)}" placeholder="例如6萬" size="7">元</div>`
        + `<div class="row"><label><input type="checkbox" data-edu="1"${st.deferEdu ? ' checked' : ''}> 加法治教育課程</label></div>`;
    } else { $('dHead').textContent = '8. 其他'; o = '<span class="hint">' + (E.doc === 'summary' ? '聲請簡易判決處刑：被告坦承。' : '不起訴：依刑事訴訟法第252條第10款（犯罪嫌疑不足）。') + '</span>'; }
    $('dopt').innerHTML = o;
    hdrQA();
  }
  function drawPol() {
    const L = polList(), cur = polName(), top = L.slice(0, 4), rest = L.slice(4);
    const verb = (x) => (/警察局$/.test(x) ? '移送' : '報告');
    $('pol').innerHTML = '<div class="row">' + top.map((x) => chip(x === cur, `data-pol="${esc(x)}"`, x.replace(/^.*?警察局(?=.)/, ''))).join('')
      + (rest.length ? `<select class="more${rest.includes(cur) ? ' on' : ''}" data-polsel="1"><option value="">其他…</option>${rest.map((x) => `<option${x === cur ? ' selected' : ''}>${esc(x)}</option>`).join('')}</select>` : '')
      + `<input type="text" id="polTxt" placeholder="其他：打全名，例如○○市政府警察局○○分局" size="18" value="${L.includes(cur) ? '' : esc(cur)}"></div>`
      + `<div class="hint">${cur ? '→「' + esc(cur) + verb(cur) + '偵辦」（分局寫報告偵辦，警察局本身寫移送偵辦）' : '沒選＝「○報告偵辦」'}</div>`;
  }
  function hdrQA() {
    setQ('q_copy', '右邊只放書類本身（就是貼上會得到的樣子）；說明一律在左邊。\n「複製全文」同時放格式版（給書類系統、Word）和純文字。沒填的【　】依「設定」換成○。\n姓名、日期、數值只在這次畫面，不會儲存。');
    setQ('q_doc', '聲請簡易：被告坦承、證據明確的一般案件。\n起訴：被告否認、有人受傷提告等要通常程序的案件；致死、致重傷、10年內再犯致死傷只有起訴書。\n緩起訴：初犯、情節輕微、坦承（第185條之3第1項法定刑3年以下，不是最輕本刑3年以上之罪，可以緩起訴）。\n不起訴：酒精濃度未達0.25毫克、毒品未達公告值，又沒有其他情事足認不能安全駕駛。\n再議：緩起訴依職權送請再議；不起訴沒有告訴人，不得再議。');
    setQ('q_kind', '酒駕第1款：吐氣所含酒精濃度達每公升0.25毫克（或血液中酒精濃度達0.05%）以上，達標準就成罪，不用再證明不能安全駕駛。\n酒駕第2款：未達標準或無法測試，但有蛇行、自撞、語無倫次、觀察紀錄表異常等情事足認不能安全駕駛。\n毒駕：115年11月22日起第2項第1款（尿液、血液所含毒品達行政院公告之品項及濃度值）、第2款（其他情事）；以前是修正前第1項第3款、第4款。\n毒駕寫明驗出的品項與各自的濃度值，達公告值時不寫「已達不能安全駕駛之程度」。');
    setQ('q_time', '依行為日選段。115年11月20日修正公布第185條之3、同年月22日生效：\n・酒駕第1項第1款、第2款文字、刑度都沒變，直接引現行條文。\n・毒駕改列第2項，法定刑提高為6月以上5年以下；115年11月21日以前的毒駕依刑法第2條第1項前段適用修正前第1項第3款、第4款（書類會加新舊法比較一段）。\n・112年12月29日至113年3月28日：毒品濃度值公告還沒生效，只能論修正前第1項第4款。\n・111年1月30日至112年12月28日的毒駕：當時沒有濃度值款，論「112年12月27日修正前第1項第3款」服用毒品致不能安全駕駛（法院判決寫法），書類比較兩次修正。\n・致死、致重傷：酒駕（舊第2項→新第3項、再犯舊第3項→新第5項）構成要件、刑度沒變，是條次變更，引現行條文；毒駕新第4項、第6項刑度提高，115年11月21日以前適用修正前第2項、第3項。\n・111年1月29日以前的行為：這版不提供例稿，請人工撰寫。');
    setQ('q_def', '姓名空白時用代號，複製時「甲○○」寫成「甲」。\n累犯：前案有期徒刑執行完畢（含易科罰金執行完畢）後5年內故意再犯。先用刑案資料查註紀錄表核對執行完畢日；過失犯不論累犯。勾了會在犯罪事實寫前案、論罪段加累犯加重（司法院釋字第775號）。\n10年內再犯致死傷（在「5. 查獲經過」選致死、致重傷後勾）：前案已是構成要件，不再勾累犯。');
    setQ('q_event', '為警攔查：事實寫攔查原因與測試時刻。\n只有車損：不寫「未據告訴」（沒有告訴乃論之罪）。\n有人受傷未提告：事實註記「（過失傷害部分，未據告訴）」。\n有人受傷提告（聲請簡易或起訴）：併論刑法第284條前段過失傷害，與酒駕、毒駕分論併罰；無照、吊銷、註銷、吊扣期間駕車才依道路交通管理處罰條例第86條第1項第1款、第2款加重過失傷害，不以「酒醉駕車」（第3款）、「吸食毒品駕車」（第4款）加重。\n因而致人於死、致人重傷（只有起訴書）：論第185條之3加重結果犯（酒駕第3項、毒駕第4項；10年內再犯第5項、第6項），過失致死、過失致重傷不另論罪；不再依第86條加重（最高法院103年度台上字第3473號判決）。');
    setQ('q_veh', '機車寫「騎乘」，汽車寫「駕駛」。車牌號碼在右邊書類裡填。');
    setQ('q_pol', '分局寫「報告偵辦」，警察局本身寫「移送偵辦」，自動接上。告訴人提告時寫「案經乙訴由…報告偵辦」。');
    setQ('q_dopt', E.doc === 'defer' ? '緩起訴期間1年以上3年以下（刑事訴訟法第253條之1第1項）。支付公庫依第253條之2第1項第4款，要得被告同意，並得為民事強制執行名義（同條第2項）；法治教育依同項第8款。金額空白就留【　】。' : E.doc === 'indict' ? '否認時，證據清單第1列寫被告的辯解，請在右邊補上辯解內容。' : '');
  }
  const ROC_SKIP = /^(表頭|所犯法條|致送|日期、署名|正本、書記官|再議|附註)/;
  function rocFix(o) {
    let roc = false, ntd = false;
    o.filter((x) => !ROC_SKIP.test(x.title) && !x.hk && !x.rk).forEach((x) => {
      x.text = x.text.split('\n').map((l) => {
        if (/^[┌│├└]/.test(l)) return l;
        l = l.replace(/(中華)?民國(?=[\d○【])/g, (m, zh) => { if (zh) return m; if (!roc) { roc = true; return m; } return ''; });
        l = l.replace(/(未達|併科|罰金)?新臺幣(（下同）)?/g, (m, pre, ds, off, str) => {
          if (pre || /^[\d一二三四五六七八九十百千萬億,]*元以下/.test(str.slice(off + m.length))) return m;
          if (!ntd) { ntd = true; return '新臺幣（下同）'; }
          return '';
        });
        return l;
      }).join('\n');
    });
    return o;
  }
  const FOOT_AFTER = ['致送', '處分理由', '緩起訴理由'];
  let out = [], R = null;
  function render() {
    fix();
    R = PD.build(input());
    if (R.blocked) { out = []; drawResult(); return; }
    let cur = R.sections.map((x) => Object.assign({}, x, { text: courtFix(x.text), notes: x.notes.slice() }));
    const hd = headText();
    cur.unshift({ title: '表頭', text: hd.text, head: hd.title, hk: hd.hk, notes: [] });
    if (st.doc === 'summary' && hf.courtSimple.trim()) cur = cur.map((x) => (x.title === '致送' ? Object.assign({}, x, { text: x.text.replace(/[^\n]*$/, hf.courtSimple) }) : x));
    const ins = [];
    if (hf.foot.trim()) ins.push({ title: '日期、署名', text: hf.foot + (st.doc === 'nonpros' && hf.second.trim() ? '\n' + hf.second : ''), notes: [] });
    if (R.rk) ins.push({ title: '再議', text: R.rk, notes: [], rk: true });
    if (hf.clerk.trim()) ins.push({ title: '正本、書記官', text: hf.clerk, notes: [] });
    const at = cur.findIndex((x) => FOOT_AFTER.includes(x.title));
    cur.splice(at < 0 ? cur.length : at + 1, 0, ...ins);
    cur = cur.map((x) => (x.title === '附錄法條' ? Object.assign({}, x, { title: '所犯法條', text: [hf.lawHead.trim() || '所犯法條'].concat(R.laws).join('\n') }) : x));
    cur = cur.map((x) => (x.hk ? x : Object.assign({}, x, { text: x.text.split('\n').map((l) => (/^[┌│├└]/.test(l) ? l : l.replace(/([：。】])(?=[㈠-㈩])/g, '$1\n'))).join('\n') })));
    out = rocFix(cur);
    drawResult();
    save();
  }
  let rt = null;
  const later = () => { clearTimeout(rt); rt = setTimeout(render, 120); };
  function update() { drawInputs(); render(); }
  function drawResult() {
    const d = DOCS.find((x) => x.id === st.doc), sg = SEGS.find((x) => x.id === st.seg);
    $('sum').textContent = `${d.name}／${st.kind === 'alc' ? '酒駕' : '毒駕'}／${CASE.date || sg.label}`;
    const bw = [];
    const bv = parseFloat(CASE.bac);
    if (E.kind === 'alc' && bv > 0) {
      const lim = E.test === 'blood' ? 0.05 : 0.25;
      if (E.doc !== 'nonpros' && E.sub === '1' && bv < lim) bw.push(`測得${bv}${E.test === 'blood' ? '%' : '毫克'}未達${lim}，不能論第1款；請改選第2款（要有其他情事）或不起訴。`);
      if (E.doc === 'nonpros' && bv >= lim) bw.push(`測得${bv}毫克已達0.25，屬第1款，不能用不起訴例稿。`);
    }
    if (RESEV.includes(st.event) && E.event !== st.event) bw.push('致死、致重傷只有起訴書；這份書類已改為「' + EVENTS.find((x) => x[0] === E.event)[1] + '」的寫法。');
    if (R && R.blocked) bw.push(R.blocked);
    $('warns').innerHTML = bw.map((x) => `<div class="warn">⚠ ${esc(x)}</div>`).join('');
    $('page').innerHTML = R && R.blocked ? `<div class="blk">${esc(R.blocked)}</div>` : bodyHtml(ready());
    $('page').style.zoom = st.zoom;
    $('zoomTxt').textContent = Math.round(st.zoom * 100) + '%';
    $('page').querySelectorAll('table, td').forEach((e) => { const w = e.getAttribute('width'); if (w && w.endsWith('%')) e.style.width = (parseFloat(w) * LINEW) / 100 + 'em'; });
    const notes = out.flatMap((x) => x.notes || []);
    $('notes').hidden = !notes.length;
    $('noteList').innerHTML = notes.map((y) => `<div style="white-space:pre-wrap;margin:4px 0">${esc(y)}</div>`).join('');
    $('copy').disabled = !!(R && R.blocked);
    drawFaq();
  }
  const faqOpen = new Set();
  let FAQ = [];
  function faqItems() {
    const F = [];
    if (!R) return F;
    if (R.blocked) { F.push({ id: 'scope', q: '為什麼這個情形沒有例稿？', a: [R.blocked, '這版例稿只做法律適用已確定的情形；沒有的請參考相近的例稿人工撰寫。'] }); return F; }
    const s = R.s, plain = out.map((x) => x.text).join('\n');
    const c = PD.crime(s), np = s.doc === 'nonpros';
    if (!np) {
      const a = [];
      if (s.kind === 'alc' && PD.drugSub(s) === '1') a.push(s.test === 'blood' ? '血液中酒精濃度達0.05%以上，屬第185條之3第1項第1款（立法明定標準，達標準即成罪），不必再證明不能安全駕駛。' : '吐氣所含酒精濃度達每公升0.25毫克以上，屬第185條之3第1項第1款（立法明定標準，達標準即成罪），不必再證明不能安全駕駛。');
      else if (s.kind === 'alc') a.push('未達第1款標準，但有其他情事足認服用酒類致不能安全駕駛，論第2款；事實要寫具體情事（蛇行、自撞、語無倫次、觀察紀錄表結果）。');
      else if (PD.drugSub(s) === '1') a.push('尿液所含毒品達行政院公告之品項及濃度值以上，屬濃度值款；事實逐項寫驗出的品項和濃度值，不寫「已達不能安全駕駛之程度」。');
      else a.push(s.seg === 'A3' ? '濃度值款112年12月29日才增訂，本段行為只能依「服用毒品致不能安全駕駛」論112年12月27日修正前第1項第3款（法院判決寫法）。' : s.seg === 'A4a' ? '行政院毒品品項及濃度值公告113年3月29日才生效，本段行為只能依其他情事認定不能安全駕駛（修正前第1項第4款）。' : '未驗出達公告值，但有其他情事足認施用毒品致不能安全駕駛，論其他情事款；事實要寫具體情事。');
      a.push('結論：論' + c.cite + '之' + c.name + '罪。');
      F.push({ id: 'law', q: '為什麼論這一款？', a });
    }
    const res = PD.RES(s);
    if (res && s.seg !== 'A5') F.push({ id: 'cmp', q: s.kind === 'alc' ? '為什麼引現行條文、只寫條次變更？' : '為什麼要寫新舊法比較？', a: s.kind === 'alc'
      ? ['115年11月20日修正把酒駕致死傷由第2項移到第3項、10年內再犯由第3項移到第5項，構成要件與法定刑（致死3年以上10年以下、致重傷1年以上7年以下；再犯致死無期徒刑或5年以上、致重傷3年以上10年以下，罰金上限也相同）都沒有改。', '只是條次變更，不是刑法第2條的法律變更，不必比較新舊法，依一般法律適用原則引裁判時的現行條文。', '結論：論' + c.cite + '，書類寫一段條次變更的說明。']
      : ['115年11月20日修正把施用毒品駕駛致死傷移到第4項（致死7年以上、致重傷5年以上12年以下），10年內再犯移到第6項（致死死刑、無期徒刑或10年以上，致重傷7年以上），都比修正前第2項、第3項重。', s.seg === 'A3' ? '本段行為還要考慮112年12月27日修正（服用毒品致不能安全駕駛由第1項第3款移列第4款，第2項、第3項沒改）；綜合比較都沒有比較有利，適用行為時即112年12月27日修正前規定（法院判決寫法）。' : '依刑法第2條第1項前段比較新舊法，修正後沒有比較有利，適用行為時即115年11月20日修正前規定。', '結論：論' + c.cite + '。'] });
    else if (s.kind === 'drug' && s.seg === 'A3') F.push({ id: 'cmp', q: '為什麼要寫新舊法比較？', a: ['第185條之3在被告行為後修正兩次：112年12月27日（服用毒品致不能安全駕駛由第1項第3款移列第4款、文字修正，刑度不變，另增訂濃度值款）、115年11月20日（毒駕移列第2項，法定刑提高為6月以上5年以下）。', '依刑法第2條第1項前段綜合比較，修正後規定都沒有比較有利，適用行為時法；法院判決寫「112年12月27日修正前刑法第185條之3第1項第3款之服用毒品致不能安全駕駛動力交通工具罪」。', '結論：' + (np ? '不起訴理由的罪名引112年12月27日修正前條文。' : '書類有新舊法比較一段，論罪引112年12月27日修正前第1項第3款。')] });
    else if (s.kind === 'drug' && s.seg !== 'A5') F.push({ id: 'cmp', q: '為什麼要寫新舊法比較？', a: ['刑法第185條之3於115年11月20日修正公布、同年月22日生效：毒駕由第1項第3款、第4款移列第2項第1款、第2款，法定刑由3年以下提高為6月以上5年以下有期徒刑（罰金上限30萬元提高為50萬元）。', '行為在修正前，依刑法第2條第1項前段比較新舊法，新法沒有比較有利，適用行為時法；所犯法條寫「115年11月20日修正前中華民國刑法第185條之3」。', '結論：' + (np ? '不起訴理由的罪名引修正前條文。' : '書類有新舊法比較一段，論罪引修正前' + c.cite.replace(/^.*?刑法第185條之3/, '第185條之3') + '。')] });
    else F.push({ id: 'cmp', q: '為什麼不用新舊法比較？', a: [res ? '行為在115年11月22日新法生效以後，直接適用現行條文（' + c.cite.replace(/、.*$/, '') + '）。' : s.kind === 'alc' ? '115年11月20日修正沒有改動酒駕第1項第1款、第2款的文字與法定刑（3年以下有期徒刑，得併科30萬元以下罰金），不生新舊法比較，直接引現行條文。' : '行為在115年11月22日新法生效以後，直接適用現行第2項。', '結論：不寫新舊法比較。'] });
    if (!np) F.push({ id: 'fact', q: '犯罪事實要寫哪些？', a: ['飲酒（施用毒品）的時間、地點→「仍基於…駕駛動力交通工具之犯意」→上路時間、車牌、車種→查獲經過→測試（採尿）時刻與數值。', '測試時刻要寫到時分（判斷有沒有在15分鐘後施測、時間是否合理）；酒精濃度寫測得的數值。', '證據要有車籍、駕籍資料（車輛詳細資料報表、駕籍詳細資料報表），確認車種與有無駕照。'] });
    if (s.kind === 'drug' && !np && PD.drugSub(s) === '1') F.push({ id: 'drug', q: '毒品要怎麼寫？', a: ['驗出的品項逐項寫濃度值，例如「安非他命（濃度值○ng/mL）、甲基安非他命（濃度值○ng/mL）」。', '113年3月29日行政院公告：安非他命、甲基安非他命500ng/mL（甲基安非他命並須其代謝物安非他命達100ng/mL）；愷他命、去甲基愷他命100ng/mL（個別未達、合計達100亦同）。', '施用第一、二級毒品本身是犯罪，事實註記「所涉施用毒品部分，另案偵辦」；施用第三級毒品（愷他命）不是犯罪，不用註記。'] });
    if (res) F.push({ id: 'res', q: s.event === 'death' ? '致人於死要怎麼論？' : '致人重傷要怎麼論？', a: [
      '第185條之3的致死、致重傷是加重結果犯：基本行為是酒駕（毒駕），對死亡、重傷結果只要客觀上能預見（最高法院91年度台上字第50號判決），並有相當因果關係。事實要寫注意義務與違反、客觀上能預見、肇事經過' + (s.event === 'death' ? '、死亡時間與死因。' : '、重傷害的內容；重傷依刑法第10條第4項，寫明是哪一款。'),
      '過失致死（刑法第276條）、過失致重傷（第284條後段）與加重結果犯法條競合，優先適用第185條之3，不另論罪，也不分論併罰（判決寫法）。',
      '無照、駕照受處分期間駕車：第185條之3已就致死傷為較重處罰，不再依道路交通管理處罰條例第86條加重（最高法院103年度台上字第3473號判決）；書類寫「毋庸再依上開規定加重其刑」。',
      '只有起訴書：致死最輕本刑3年以上，不得緩起訴；致重傷最輕本刑1年以上，通常不能聲請簡易判決處刑。',
      ...(s.event === 'death' ? ['致死是國民參與審判案件（國民法官法第5條第1項第2款）：起訴書只記載被告、犯罪事實、所犯法條，不得併送卷證，也不得記載使法院產生預斷之虞的內容（第43條；施行細則第85條第2項列證據內容、前科等），所以不列證據清單、不寫累犯。'] : []),
      '結論：論' + c.cite + '之' + c.name + '罪。'] });
    if (res && s.again) F.push({ id: 'again', q: '10年內再犯怎麼寫？', a: [
      '要件：曾犯第185條之3（任何一款，酒駕或毒駕）或陸海空軍刑法第54條之罪，經有罪判決確定或經緩起訴處分確定，於10年內再犯' + (s.kind === 'alc' ? '酒駕（第1項）' : s.seg === 'A5' ? '毒駕（第2項）' : '毒駕（修正前第1項第3款、第4款）') + '因而致人於死、致重傷（' + (s.kind === 'alc' ? '第5項' : s.seg === 'A5' ? '第6項' : '修正前第3項') + '）。',
      '10年從前案判決（或緩起訴處分）「確定日」起算，不是執行完畢日；事實寫「前因公共危險案件，經…' + (s.agBy === 'defer' ? '為緩起訴處分' : '判決…') + '，於民國○年○月○日確定。詎仍不知悔改，於前開' + (s.agBy === 'defer' ? '緩起訴處分' : '有罪判決') + '確定後10年內之…」。',
      '再犯已是構成要件，同一前案不再依累犯加重（避免重複評價），所以勾再犯時不能勾累犯。',
      '結論：罪名寫「曾犯刑法第185條之3之罪經' + (s.agBy === 'defer' ? '緩起訴處分' : '有罪判決') + '確定，於10年內再犯…因而致人' + (s.event === 'death' ? '於死' : '重傷') + '罪」。'] });
    if (['hurt', 'hurt_ns'].includes(s.event)) F.push({ id: 'hurt', q: s.event === 'hurt' ? '為什麼併論過失傷害、分論併罰？' : '為什麼寫「未據告訴」？', a: s.event === 'hurt'
      ? [(s.kind === 'alc' ? '酒駕' : '毒駕') + '（公共危險）與駕車過失傷害，保護法益不同、行為可分，犯意各別，分論併罰。', '過失傷害不以道路交通管理處罰條例第86條' + (s.kind === 'alc' ? '「酒醉駕車」（第3款）加重（酒駕已獨立處罰' : '「吸食毒品駕車」（第4款）加重（毒駕已獨立處罰') + '，避免重複評價）；無照、駕照吊銷、註銷、吊扣期間駕車才依同條第1項第1款、第2款加重。', /第86條/.test(plain) ? '結論：本件' + (s.lic === 'none' ? '無照' : '駕照受處分期間') + '駕車致人受傷，就過失傷害依第86條加重。' : '結論：本件有駕照，過失傷害不加重。']
      : ['過失傷害是告訴乃論之罪（刑法第287條），被害人沒有提告，在事實註記「（過失傷害部分，未據告訴）」。', '只有車損、沒有人受傷時，沒有告訴乃論的罪，不要寫未據告訴。'] });
    if (s.recid) F.push({ id: 'recid', q: '累犯怎麼寫？', a: ['前案有期徒刑執行完畢（易科罰金執行完畢也算）後5年內故意再犯（刑法第47條第1項）。依司法院釋字第775號解釋，個案審酌是否加重：前案與本案罪質相同、刑罰反應力薄弱，請求加重。', '執行完畢日要核對：易服社會勞動、假釋撤銷、數罪定應執行刑時容易算錯。', '10年內再犯致人於死、致重傷另有第185條之3第5項、第6項（115年11月21日以前的毒駕為修正前第3項）：在「查獲經過」選致死或致重傷後勾「10年內再犯」。'] });
    if (s.doc === 'defer') F.push({ id: 'defer', q: '為什麼可以緩起訴、條件怎麼定？', a: ['第185條之3第1項（酒駕）、修正前第1項（毒駕）法定刑3年以下，不是死刑、無期徒刑或最輕本刑3年以上之罪，可以緩起訴（刑事訴訟法第253條之1第1項）；115年11月22日以後的毒駕（第2項）最輕本刑6月，也可以。', '常見條件：支付公庫（第253條之2第1項第4款，須得被告同意，並得為民事強制執行名義，同條第2項）、法治教育課程（第8款）。', '緩起訴依職權送請再議（刑事訴訟法第256條第3項）。'] });
    if (np) F.push({ id: 'np', q: '不起訴理由要注意什麼？', a: ['不能只以通過平衡測試、沒有醉態，就認定罪嫌不足；要綜合駕駛行為、事故經過、觀察紀錄表判斷。有蛇行、逆向、自撞等情事時，應依其他情事款審認，不宜不起訴。', s.kind === 'drug' ? '毒駕：未達公告濃度值時，還要看有沒有其他情事足認不能安全駕駛；尿液陽性本身不足以認定。' : '酒駕：0.25毫克以下時，有肇事的要寫明事故原因（例如對方闖紅燈），說明不是飲酒致操控能力欠佳。', '沒有告訴人，不得再議。'] });
    F.push({ id: 'scope', q: '這版沒有做的', a: ['致死、致重傷的聲請簡易、緩起訴（只做起訴書）。', '同一次駕駛酒、毒都有（還沒查到判決怎麼論罪數）。', '肇事逃逸（第185條之4）等併犯其他罪。', '111年1月29日以前的行為。', '以上請人工撰寫。'] });
    return F;
  }
  function drawFaq() {
    FAQ = faqItems();
    $('faq').innerHTML = FAQ.map((x) => `<details class="fq" data-fq="${x.id}"${faqOpen.has(x.id) ? ' open' : ''}><summary>${esc(x.q)}</summary><div>${x.a.map((l) => `<p${/^結論/.test(l) ? ' class="fin"' : ''}>${esc(l)}</p>`).join('')}</div></details>`).join('');
  }
  $('faq').addEventListener('toggle', (e) => { const d = e.target; if (d.dataset && d.dataset.fq) (d.open ? faqOpen.add(d.dataset.fq) : faqOpen.delete(d.dataset.fq)); }, true);
  const hEsc = (t) => esc(t).replace(/ /g, ' ');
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
  const FOOTS = ['日期、署名', '正本、書記官'];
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
    const L = p.text.split('\n');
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
      if (n >= 2 && wid(t) <= 10 && !/[、。，：；]/.test(t)) { c1 = c2 = n1 = null; const h = '　'.repeat(4) + t; res.push({ t: h, raw: h }); continue; }
      if (/^上列/.test(t)) { c1 = c2 = n1 = null; res.push({ t: l, raw: l }); continue; }
      if ((m = t.match(/^[一二三四五六七八九十]+、/))) { c1 = n + wid(m[0]); c2 = null; n1 = n; res.push({ t: spc(n) + t, css: hang(c1), raw: l }); continue; }
      if (t.match(/^[㈠-㈩]/)) { const s0 = n1 != null ? n1 : n; const tt = paren(t[0]) + t.slice(1); c2 = s0 + wid(paren(t[0])); res.push({ t: spc(s0) + tt, css: hang(c2), raw: spc(s0) + tt }); continue; }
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
    rows.forEach((r) => r.forEach((c, i) => { r[i] = one(blankOut(half(c), false)); }));
    const numCol = /^編號/.test(rows[0][0]);
    const CELLPAD = 0.75;
    const body = rows.slice(1);
    const maxW = (arr) => arr.reduce((m, x) => Math.max(m, wid(x)), 0);
    const need = rows[0].map((h, i) => {
      const ps = body.map((r) => r[i]);
      if (i === 0 && numCol) return Math.max(2, maxW(ps));
      return Math.min(15, Math.max(8, Math.ceil(maxW(ps) / 3)));
    });
    const fin = need.map((w) => w + CELLPAD);
    const td = (t, w, i) => `<td width="${((w * 100) / LINEW).toFixed(1)}%"${i === 0 && numCol ? ' style="text-align:center"' : ''}>${hEsc(t)}</td>`;
    const sum = fin.reduce((a, b) => a + b, 0);
    return `<table width="${((sum * 100) / LINEW).toFixed(1)}%">${rows.map((r) => `<tr>${r.map((c, i) => td(c, fin[i], i)).join('')}</tr>`).join('')}</table>`;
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
  const ready = () => out.filter((x) => x.text.trim());
  $('copy').onclick = () => { if (!(R && R.blocked)) copy(ready()); };
  const HF_FIELDS = ['cause', 'office', 'caseNo', 'court', 'courtSimple', 'party', 'foot', 'second', 'clerk', 'lawHead', 'blank'];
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
    $('unitSel').onchange = (e) => { const n = e.target.value; if (!n) return; st.unit = n; st.myUnit = UNITS[n] ? '' : n; loadHF(); drawHF(); drawUnit(); update(); };
    $('hf_reset').textContent = '還原預設（' + st.unit + '）';
  }
  $('unit').addEventListener('click', (e) => { const b = e.target.closest('button[data-unit]'); if (!b) return; st.unit = b.dataset.unit; loadHF(); drawHF(); drawUnit(); update(); });
  setQ('q_unit', '單位決定表頭機關、「此致」法院與移送機關清單。表頭、結尾設定與詐欺分頁共用，各單位分開記在這台電腦。');
  drawUnit();
  drawHF();
  $('inp').addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b || b.disabled) return;
    const ds = b.dataset;
    if (ds.doc) st.doc = ds.doc;
    else if (ds.kind) { st.kind = ds.kind; st.sub = '1'; }
    else if (ds.test) st.test = ds.test;
    else if (ds.sub) st.sub = ds.sub;
    else if (ds.drug) { st.drug = ds.drug; CASE.conc = ['', '']; st.useNote = ds.drug !== 'ket'; }
    else if (ds.seg) { st.seg = ds.seg; CASE.date = ''; $('date').value = ''; $('dateMsg').textContent = ''; }
    else if (ds.rexec) st.recidExec = ds.rexec;
    else if (ds.agby) st.agBy = ds.agby;
    else if (ds.event) st.event = ds.event;
    else if (ds.lic !== undefined) st.lic = ds.lic;
    else if (ds.veh) st.veh = ds.veh;
    else if (ds.pol) { st.polBy[st.unit] = ds.pol; }
    else if (ds.plea) st.plea = ds.plea;
    else if (ds.term) st.deferTerm = ds.term;
    else if (ds.pay) st.deferPay = ds.pay;
    else return;
    update();
  });
  $('inp').addEventListener('change', (e) => {
    const x = e.target, ds = x.dataset;
    if (ds.recid) st.recid = x.checked;
    else if (ds.again) st.again = x.checked;
    else if (ds.usenote) st.useNote = x.checked;
    else if (ds.edu) st.deferEdu = x.checked;
    else if (ds.polsel !== undefined) { if (!x.value) return; st.polBy[st.unit] = x.value; }
    else return;
    update();
  });
  $('inp').addEventListener('input', (e) => {
    const x = e.target, ds = x.dataset;
    if (ds.case) CASE[ds.case] = x.value;
    else if (ds.conc !== undefined) CASE.conc[+ds.conc] = x.value.trim();
    else if (x.id === 'polTxt') { st.polBy[st.unit] = x.value.trim().replace(/(報告|移送)?偵辦$/, ''); }
    else if (x.id === 'date') {
      const d = parseDate(x.value);
      CASE.date = d ? d.text : '';
      if (d) { const s0 = st.seg; st.seg = PD.segOf(d.n) || 'A0'; if (st.seg !== s0) { $('dateMsg').textContent = '→ ' + SEGS.find((s) => s.id === st.seg).label; drawInputs(); } }
      $('dateMsg').textContent = x.value.trim() && !d ? '格式：民國年/月/日' : d ? '→ ' + SEGS.find((s) => s.id === st.seg).label : '';
    } else return;
    later();
  });
  $('newCase').onclick = () => {
    Object.assign(CASE, { name: '', vic: '', date: '', bac: '', conc: ['', ''], vehTxt: '', deferAmt: '' });
    $('date').value = ''; $('dateMsg').textContent = '';
    update();
  };
  $('zoomIn').onclick = () => { st.zoom = Math.min(1.4, +(st.zoom + 0.1).toFixed(2)); drawResult(); save(); };
  $('zoomOut').onclick = () => { st.zoom = Math.max(0.5, +(st.zoom - 0.1).toFixed(2)); drawResult(); save(); };
  $('setBtn').onclick = () => $('set').showModal();
  $('setClose').onclick = () => $('set').close();
  $('ver').textContent = $('ver2').textContent = VERSION + '　版本日：' + VERSION_DATE;
  update();
})();
