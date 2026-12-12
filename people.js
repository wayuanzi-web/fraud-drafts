(function (root) {
  'use strict';
  const CODES = '甲乙丙丁戊己庚辛壬癸子丑寅卯辰巳午未申酉戌亥';
  const code = (i) => (i < CODES.length ? CODES[i] : i < CODES.length + 26 ? String.fromCharCode(65 + i - CODES.length) : '【　】') + (i < CODES.length + 26 ? '○○' : '');
  const MAX_DEF = 20, MAX_VIC = 28;
  function people(s) {
    const nd = Math.max(1, Math.min(MAX_DEF, (s.defs || []).length || 1));
    const defs = Array.from({ length: nd }, (_, i) => String((s.defs || [])[i] || '').trim() || code(i));
    const raw = s.vics && s.vics.length ? s.vics.slice(0, MAX_VIC) : (s.opts && s.opts.multi ? [{ sue: true }, { sue: false }] : [{ sue: true }]);
    const vics = raw.map((v, i) => {
      const sue = v.sue !== false;
      return { no: i + 1, name: String(v.name || '').trim() || code(nd + i), sue, label: sue ? '告訴人' : '被害人' };
    });
    const sued = vics.filter((v) => v.sue);
    const labelAll = sued.length === vics.length ? '告訴人' : '被害人';
    return { nd, defs, D: defs.join('、'), vics, nv: vics.length, sued, labelAll, acc: code(nd + vics.length), given: !!(s.vics && s.vics.length) };
  }
  const gang = (c) => c.kind === 'gang' || c.kind === 'leader';
  const aid = (c) => c.kind === 'help' || c.kind === 'acct22';
  const RULES = [
    { id: 'R2', when: (c) => gang(c), then: 'co', text: '三人以上共同正犯：寫「被告與「暱稱」、「暱稱」及本案詐欺集團其他成員間，有犯意聯絡及行為分擔，請論以共同正犯」' },
    { id: 'R3', when: (c) => (gang(c) || c.kind === 'computer') && c.nd > 1, then: 'coJoint', text: '被告 2 人以上：共犯句合寫「被告甲○○、乙○○與…」，罪名句寫「均係犯」' },
    { id: 'R3b', when: (c) => c.kind === 'computer' && c.nd > 1, then: 'coComputer', text: '電腦詐欺被告 2 人以上：被告間的共同正犯句不再是可刪的預設句' },
    { id: 'R7', when: (c) => aid(c), then: 'noCo', text: '幫助犯（提供帳戶、門號）與無正當理由交付帳戶：不寫共同正犯、犯意聯絡句' },
    { id: 'R8', when: (c) => aid(c) && c.nd > 1, then: 'eachAid', text: '2 人以上各自或共同提供帳戶：各論幫助犯，不論共同正犯' },
    { id: 'R11', when: (c) => !aid(c) && c.nv > 1, then: 'perVictim', text: '正犯、被害人 2 人以上：每一被害人一罪，分論併罰；罪數＝被害人數' },
    { id: 'R15', when: (c) => aid(c) && c.nv > 1, then: 'oneAct', text: '幫助犯一次提供帳戶害到多名被害人：一行為觸犯數罪名，從一重，不分論併罰' },
    { id: 'R21a', when: () => true, then: 'label', text: '有提告稱告訴人、未提告稱被害人；附表只寫代號；證據欄「證人即告訴人」「被害人」' },
    { id: 'R21b', when: (c) => c.sued > 0, then: 'caseBySued', text: '案經只列提告的人：「案經乙○○、丙○○訴由【　】報告偵辦」（不寫未提告者，也不用「暨」）' },
    { id: 'R21c', when: (c) => c.sued === 0, then: 'caseByPolice', text: '沒有人提告：「案經【　】報告偵辦」' },
    { id: 'R22', when: (c) => c.sued > 0, then: 'reconsider', text: '有告訴人：不起訴附再議教示' },
    { id: 'U1', when: () => true, then: 'annex', text: '不論被害人幾人一律用附表，一人一列' },
  ];
  function decide(ctx) {
    const on = RULES.filter((r) => r.when(ctx));
    const f = Object.fromEntries(on.map((r) => [r.then, true]));
    f.fired = on.map((r) => r.id);
    return f;
  }
  const API = { CODES, code, MAX_DEF, MAX_VIC, people, RULES, decide };
  if (typeof module !== 'undefined') module.exports = API; else root.FraudPeople = API;
})(this);
