(function (root) {
  'use strict';
  const M = (y, m) => y * 12 + (m || 0);
  const fmt = (mo) => { const y = Math.floor(mo / 12), m = mo % 12; return (y ? y + '年' : '') + (m ? m + '月' : '') || '0月'; };
  const money = (n) => (n >= 100000000 && n % 100000000 === 0 ? n / 100000000 + '億元' : n >= 10000 && n % 10000 === 0 ? n / 10000 + '萬元' : n.toLocaleString('en-US') + '元');
  const SETTINGS = {
    attemptFactor: 2 / 3,
    art44Factor: 1.5,
  };
  const TABLES = {
    old: { name: '114.9.11 求刑基準表', rows: [[0, M(2)], [500000, M(2, 3)], [1000000, M(2, 6)], [2000000, M(2, 9)], [3000000, M(3)], [4000000, M(3, 3)], [5000000, M(5)], [10000000, M(6)], [20000000, M(7)], [50000000, M(8)], [100000000, M(9)]] },
    new: { name: '115.03.16 求刑基準表', rows: [[0, M(2)], [500000, M(2, 6)], [1000000, M(3, 6)], [2500000, M(4)], [5000000, M(5)], [7500000, M(5, 6)], [10000000, M(6, 6)], [25000000, M(7, 6)], [50000000, M(8, 6)], [75000000, M(9)], [100000000, M(9, 6)]] },
  };
  const tableOf = (period) => (period === 'P2' ? TABLES.new : TABLES.old);
  const LAWS = {
    p339_4: { name: '刑法第339條之4', range: [M(1), M(7)] },
    p339_4att: { name: '刑法第339條之4第2項（未遂，依刑法第25條第2項減輕）', range: [6, M(7)] },
    a44_1: { name: '條例第44條第1項（加重二分之一）', range: [M(1, 6), M(10, 6)] },
    a44_3: { name: '條例第44條第3項', range: [M(5), M(12)] },
    a43front: { name: '條例第43條前段', range: [M(3), M(10)] },
    a43mid: { name: '條例第43條中段', range: [M(5), M(12)] },
    a43backP1: { name: '修正前條例第43條後段', range: [M(5), M(12)] },
    a43backP2: { name: '條例第43條後段', range: [M(7), M(15)] },
    org3front: { name: '組織犯罪防制條例第3條第1項前段', range: [M(3), M(10)] },
  };
  const TH43 = { P1: [['back', 100000000], ['front', 5000000]], P2: [['back', 100000000], ['mid', 10000000], ['front', 1000000]] };
  const tier43 = (period, amt) => { for (const [t, v] of TH43[period] || []) if (amt >= v) return t; return ''; };
  const law43 = (period, t) => (t === 'back' ? (period === 'P1' ? 'a43backP1' : 'a43backP2') : 'a43' + t);
  const TIER_NAME = { front: '前段', mid: '中段', back: '後段' };
  const heavier = (a, b) => { const x = LAWS[a].range, y = LAWS[b].range; return x[1] !== y[1] ? (x[1] > y[1] ? a : b) : x[0] >= y[0] ? a : b; };
  const tie = (a, b) => { const x = LAWS[a].range, y = LAWS[b].range; return x[0] === y[0] && x[1] === y[1]; };
  const AGGR44 = ['official', 'online', 'deepfake', 'overseas', 'minor'];
  function judge(input) {
    const { period, kind, roleId } = input;
    const amounts = (input.amounts || []).map((x) => Math.max(0, Math.round(+x || 0)));
    const gang = kind === 'gang' || kind === 'leader';
    const res = { gang, victims: [], notes: [], art43: '', nos43: [], amts43: [] };
    if (!gang) { res.summary = '幫助犯：不論詐欺犯罪危害防制條例，不具體求刑。'; return res; }
    const attempt = !!input.attempt;
    const aggr = input.aggr || {};
    const on = AGGR44.filter((k) => aggr[k] && !(k === 'minor' && period !== 'P2') && !(k === 'overseas' && period === 'P0'));
    const a44 = period !== 'P0' && !attempt && on.length > 0;
    const can43 = period !== 'P0' && !attempt && roleId !== 'bookcourier';
    const T = tableOf(period);
    const rank = { '': 0, front: 1, mid: 2, back: 3 };
    amounts.forEach((amt, i) => {
      const no = i + 1;
      const tier = can43 ? tier43(period, amt) : '';
      const cand = [attempt ? 'p339_4att' : 'p339_4'];
      if (a44) cand.push(kind === 'leader' ? 'a44_3' : 'a44_1');
      else if (kind === 'leader') cand.push('org3front');
      if (tier) cand.push(law43(period, tier));
      let law = cand[0];
      cand.slice(1).forEach((c) => { law = heavier(c, law); });
      const ties = cand.filter((c) => c !== law && tie(c, law));
      const steps = [];
      let base = 0;
      for (const [v, mo] of T.rows) if (amt >= v) base = mo;
      let term = base;
      steps.push(`${T.name}：${attempt ? '預定' : ''}${money(amt)} → ${fmt(base)}`);
      if (attempt) { term = Math.round(base * SETTINGS.attemptFactor); steps.push(`未遂減三分之一 → ${fmt(term)}`); }
      if (law === 'a44_1') { term = Math.round(term * SETTINGS.art44Factor); steps.push(`第44條第1項加二分之一 → ${fmt(term)}`); }
      const [lo, hi] = LAWS[law].range;
      if (term < lo) { term = lo; steps.push(`低於${LAWS[law].name}下限，改為 ${fmt(lo)}`); }
      if (term > hi) { term = hi; steps.push(`超過${LAWS[law].name}上限，改為 ${fmt(hi)}`); }
      if (tier) { res.nos43.push(no); res.amts43.push(amt); if (rank[tier] > rank[res.art43]) res.art43 = tier; }
      res.victims.push({ no, amt, tier, law, lawName: (period === 'P1' && /^a4/.test(law) ? '修正前' : '') + LAWS[law].name, ties: ties.map((x) => LAWS[x].name), base: fmt(base), term: fmt(term), months: term, steps });
    });
    const lawText = (v) => v.lawName + (v.tier && v.law !== law43(period, v.tier) ? `（與第43條${TIER_NAME[v.tier]}法條競合，擇重）` : '') + (v.tier && v.law === law43(period, v.tier) && a44 ? '（與第44條法條競合，擇重）' : '') + (v.ties.length ? `（與${v.ties.join('、')}輕重相同，請確認）` : '');
    res.summary = res.victims.map((v) => `${amounts.length > 1 ? '編號' + v.no + '：' : ''}${lawText(v)}；求刑 ${v.term}`).join('\n');
    if (attempt) res.notes.push('未遂不論第43條、第44條（最高法院115年度台上字第425號）；求刑以預定金額查表後減三分之一。');
    if (period === 'P0') res.notes.push('113年8月1日以前之行為不論第43條、第44條（不溯及）；求刑不超過刑法第339條之4最重本刑7年。');
    if (on.length && period !== 'P0' && !attempt) res.notes.push('事實欄要寫出被告知悉加重情狀（冒用公務員、網路散布、電腦合成、境外設備等）。');
    if (res.art43) res.notes.push('有第43條：不得緩起訴（刑事訴訟法第253條之1）；原則上不聲請簡易判決處刑。');
    return res;
  }
  const API = { SETTINGS, TABLES, LAWS, TH43, judge, fmt, money, tier43 };
  if (typeof module !== 'undefined') module.exports = API; else root.FraudRules = API;
})(this);
