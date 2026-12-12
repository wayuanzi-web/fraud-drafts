(function (root) {
  'use strict';
  const M = (y, m) => y * 12 + (m || 0);
  const fmt = (mo) => { const y = Math.floor(mo / 12), m = mo % 12; return (y ? y + '年' : '') + (m ? m + '月' : '') || '0月'; };
  const money = (n) => (n >= 100000000 && n % 100000000 === 0 ? n / 100000000 + '億元' : n >= 10000 && n % 10000 === 0 ? n / 10000 + '萬元' : n.toLocaleString('en-US') + '元');
  const ADJ = { att: 2 / 3, a44: 1.5 };
  const ROWS = {
    a: [[0, M(2)], [500000, M(2, 3)], [1000000, M(2, 6)], [2000000, M(2, 9)], [3000000, M(3)], [4000000, M(3, 3)], [5000000, M(5)], [10000000, M(6)], [20000000, M(7)], [50000000, M(8)], [100000000, M(9)]],
    b: [[0, M(2)], [500000, M(2, 6)], [1000000, M(3, 6)], [2500000, M(4)], [5000000, M(5)], [7500000, M(5, 6)], [10000000, M(6, 6)], [25000000, M(7, 6)], [50000000, M(8, 6)], [75000000, M(9)], [100000000, M(9, 6)]],
  };
  const rowsOf = (period) => (period === 'P2' ? ROWS.b : ROWS.a);
  const LAWS = {
    p339_4: { name: '刑法第339條之4', range: [M(1), M(7)] },
    p339_4att: { name: '刑法第339條之4第2項（未遂，依刑法第25條第2項減輕）', range: [6, M(7)] },
    a44_1: { name: '條例第44條第1項', range: [M(1, 6), M(10, 6)] },
    a44_3: { name: '條例第44條第3項', range: [M(5), M(12)], fine: 30000 },
    a43front: { name: '條例第43條前段', range: [M(3), M(10)], fine: 3000 },
    a43mid: { name: '條例第43條中段', range: [M(5), M(12)], fine: 30000 },
    a43backP1: { name: '修正前條例第43條後段', range: [M(5), M(12)], fine: 30000 },
    a43backP2: { name: '條例第43條後段', range: [M(7), M(15)], fine: 30000 },
    org3front: { name: '組織犯罪防制條例第3條第1項前段', range: [M(3), M(10)], fine: 10000 },
  };
  const TH43 = { P1: [['back', 100000000], ['front', 5000000]], P2: [['back', 100000000], ['mid', 10000000], ['front', 1000000]] };
  const tier43 = (period, amt) => { for (const [t, v] of TH43[period] || []) if (amt >= v) return t; return ''; };
  const law43 = (period, t) => (t === 'back' ? (period === 'P1' ? 'a43backP1' : 'a43backP2') : 'a43' + t);
  const TIER_NAME = { front: '前段', mid: '中段', back: '後段' };
  const fineOf = (k) => LAWS[k].fine || 0;
  const heavier = (a, b) => { const x = LAWS[a].range, y = LAWS[b].range; if (x[1] !== y[1]) return x[1] > y[1] ? a : b; if (x[0] !== y[0]) return x[0] > y[0] ? a : b; if (fineOf(a) !== fineOf(b)) return fineOf(a) > fineOf(b) ? a : b; return b === 'a44_3' ? b : a; };
  const tie = (a, b) => { const x = LAWS[a].range, y = LAWS[b].range; return x[0] === y[0] && x[1] === y[1] && fineOf(a) === fineOf(b) && a !== 'a44_3' && b !== 'a44_3'; };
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
    const rank = { '': 0, front: 1, mid: 2, back: 3 };
    const rows = rowsOf(period);
    amounts.forEach((amt, i) => {
      const no = i + 1;
      const tier = can43 ? tier43(period, amt) : '';
      const cand = [attempt ? 'p339_4att' : 'p339_4'];
      if (a44) cand.push(kind === 'leader' ? 'a44_3' : 'a44_1');
      else if (kind === 'leader' && i === 0) cand.push('org3front');
      if (tier) cand.push(law43(period, tier));
      let law = cand[0];
      cand.slice(1).forEach((c) => { law = heavier(c, law); });
      const ties = cand.filter((c) => c !== law && tie(c, law));
      let term = 0;
      for (const [v, mo] of rows) if (amt >= v) term = mo;
      if (attempt) term = Math.round(term * ADJ.att);
      if (law === 'a44_1') term = Math.round(term * ADJ.a44);
      const [lo, hi] = LAWS[law].range;
      term = Math.min(hi, Math.max(lo, term));
      if (tier) { res.nos43.push(no); res.amts43.push(amt); if (rank[tier] > rank[res.art43]) res.art43 = tier; }
      res.victims.push({ no, amt, tier, law, lawName: (period === 'P1' && /^a4/.test(law) ? '修正前' : '') + LAWS[law].name, ties: ties.map((x) => LAWS[x].name), term: fmt(term) });
    });
    const lawText = (v) => v.lawName + (v.law === 'org3front' ? `（與${v.tier ? '第43條' + TIER_NAME[v.tier] : '刑法第339條之4'}想像競合，從一重）` : v.tier && v.law !== law43(period, v.tier) ? `（與第43條${TIER_NAME[v.tier]}法條競合，擇重）` : '') + (v.tier && v.law === law43(period, v.tier) && a44 ? '（與第44條法條競合，擇重）' : '') + (v.ties.length ? `（與${v.ties.join('、')}輕重相同，請確認）` : '');
    res.summary = res.victims.map((v) => `${amounts.length > 1 ? '編號' + v.no + '：' : ''}${lawText(v)}`).join('\n');
    if (attempt) res.notes.push('依刑法第25條第2項、第66條，未遂得減輕其刑（得減至二分之一）。');
    if (attempt) res.notes.push('未遂不論第43條（最高法院113年度台上字第4989號判決）、第44條第1項（最高法院115年度台上字第425號、第408號判決）。');
    if (period === 'P0') res.notes.push('113年8月1日以前之行為不論第43條、第44條（不溯及），只論刑法第339條之4（最重本刑7年）。');
    if (on.length && period !== 'P0' && !attempt) res.notes.push('事實欄要寫出被告知悉加重情狀（冒用公務員、網路散布、電腦合成、境外設備等）。');
    if (res.art43) res.notes.push('有第43條：不得緩起訴（刑事訴訟法第253條之1）；原則上不聲請簡易判決處刑。');
    return res;
  }
  const API = { LAWS, TH43, judge, fmt, money, tier43 };
  if (typeof module !== 'undefined') module.exports = API; else root.FraudRules = API;
})(this);
