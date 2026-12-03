(function (root) {
  'use strict';
  const NP_MAX = 10;
  const ADD_OPTS = ['deny', 'recid', 'confess', 'gain', 'seized', 'sentence', 'priceAcct', 'org', 'forgery', 'pubdoc', 'nogain', 'contin'];
  const OPTNAME = { deny: '被告否認', recid: '累犯', confess: '自白減刑', gain: '犯罪所得沒收', seized: '扣案物沒收', sentence: '求刑', priceAcct: '期約對價', org: '參與犯罪組織', forgery: '偽造工作證、收據', pubdoc: '偽造公文書', nogain: '未獲報酬不聲請沒收', contin: '同一被害人多次交付（接續犯）' };
  const all = (arr, f) => Object.fromEntries(arr.filter(f || (() => true)).map((x) => [x.id || x, true]));
  function stateOf(E, doc, role, period, full, extra) {
    const r = E.ROLES.find((x) => x.id === role);
    const s = { doc, role, period, opts: { multi: true }, aggr: {}, art43: '', accounts: 1, rebut: {}, np: {}, lineW: 40, vertical: 'h' };
    if (full) {
      if (doc !== 'nonpros') Object.assign(s.opts, all(ADD_OPTS));
      if (doc !== 'nonpros') s.aggr = all(E.AGGR);
      s.rebut = all(E.REBUT, (x) => (x.id !== 'phone' || !!r.phone) && !(x.id === 'empty' && r.phone));
      s.np = all(E.NONPROS.filter((x) => x.kinds.includes(r.kind)).slice(0, NP_MAX));
    }
    if (extra) extra(s);
    return s;
  }
  const isBox = (l) => /^[┌│├└]/.test(l);
  const norm = (t) => t.replace(/«|»/g, '').trim().replace(/^(惟查：)?([一二三四五六七八九十]+、)?[㈠㈡㈢㈣㈤㈥㈦㈧㈨㈩]?/, '').replace(/[㈠㈡㈢㈣㈤㈥㈦㈧㈨㈩]/g, '㈠');
  const sentences = (line) => line.match(/[^。]*。|[^。]+$/g) || [];
  const splitReasons = (t) => t.split('\n').map((l) => (/^三、訊據/.test(l) ? l.replace(/(?<=。)(?=[㈡㈢㈣㈤㈥㈦㈧㈨㈩])/g, '\n') : l)).join('\n');
  const bigrams = (t) => { const a = Array.from(t.replace(/^[一二三四五六七八九十㈠]、?/, '')); const s = new Set(); for (let i = 0; i < a.length - 1; i++) s.add(a[i] + a[i + 1]); return s; };
  const sim = (a, b) => { let n = 0; a.forEach((x) => { if (b.has(x)) n++; }); return n / Math.max(1, Math.min(a.size, b.size)); };
  function markSection(fullText, baseText, tags) {
    const bset = new Set(), bgs = [];
    baseText.split('\n').filter((l) => !isBox(l)).forEach((l) => sentences(l).forEach((x) => { bset.add(norm(x)); bgs.push(bigrams(norm(x))); }));
    return fullText.split('\n').map((l) => {
      if (isBox(l)) return l;
      let out = '', run = null;
      const close = () => { if (run !== null) { out += '【←】'; run = null; } };
      for (const x of sentences(l)) {
        const n = norm(x);
        if (!n || bset.has(n)) { close(); out += x; continue; }
        const tag = tags.get(n);
        const g = bigrams(n);
        const altered = bgs.some((b) => sim(g, b) >= 0.6);
        if (tag && !altered) { if (run !== tag) { close(); out += `【${tag}：不適用請刪→】`; run = tag; } out += x; continue; }
        close();
        if (altered) out += `【依案情刪改${tag ? '：' + tag : ''}】` + x;
        else out += '【不適用請刪→】' + x + '【←】';
      }
      close();
      return out;
    }).join('\n');
  }
  function tableRows(t) {
    const rows = []; let cur = null;
    for (const l of t.split('\n')) {
      if (/^[┌├└]/.test(l)) { if (cur) rows.push(cur); cur = /^└/.test(l) ? null : []; continue; }
      if (/^│/.test(l) && cur) cur.push(l);
    }
    return rows.map((r) => {
      const cells = r[0].split('│').length - 2;
      const col = Array.from({ length: cells }, (_, j) => r.map((l) => (l.split('│')[j + 1] || '').replace(/　+$/, '')).join(''));
      return col;
    });
  }
  function markTables(fullText, baseText) {
    const bRows = new Set(tableRows(baseText).map((c) => c.slice(1).join('|')));
    const extra = tableRows(fullText).filter((c, i) => i > 0 && !bRows.has(c.slice(1).join('|'))).map((c) => c[0].replace(/[０-９]/g, (d) => String.fromCharCode(d.charCodeAt(0) - 0xfee0)));
    if (!extra.length) return fullText;
    const lines = fullText.split('\n');
    const last = lines.map(isBox).lastIndexOf(true);
    lines.splice(last + 1, 0, `【不適用請刪→】證據清單編號${extra.join('、')}依案情保留或刪除。【←】`);
    return lines.join('\n');
  }
  function diffSentences(a, b) {
    const aset = new Set(); a.split('\n').filter((l) => !isBox(l)).forEach((l) => sentences(l).forEach((x) => aset.add(norm(x))));
    const out = [];
    b.split('\n').filter((l) => !isBox(l)).forEach((l) => sentences(l).forEach((x) => { if (norm(x) && !aset.has(norm(x))) out.push(x); }));
    return out.join('');
  }
  function build(E, doc, role, period, ext) {
    ext = ext || {};
    const fix = (f) => (s) => { if (ext.fixed) ext.fixed(s); if (f) f(s); };
    const r = E.ROLES.find((x) => x.id === role);
    const base = E.assemble(stateOf(E, doc, role, period, false, fix()));
    const full = E.assemble(stateOf(E, doc, role, period, true, fix()));
    const bmap = Object.fromEntries(base.sections.map((x) => [x.title, x]));
    const baseSet = new Set();
    base.sections.forEach((x) => x.text.split('\n').filter((l) => !isBox(l)).forEach((l) => sentences(splitReasons(l)).forEach((y) => baseSet.add(norm(y)))));
    const tags = new Map();
    const evName = (c) => (c[1] || '').replace(/[　 ]/g, '');
    const baseEv = new Set();
    base.sections.forEach((x) => { if (x.title !== '附表') tableRows(x.text).slice(1).forEach((c) => baseEv.add(evName(c))); });
    const rowTag = new Map();
    const probe = (label, f) => {
      const a = E.assemble(stateOf(E, doc, role, period, false, fix(f)));
      a.sections.forEach((x) => { if (x.title !== '附表') tableRows(x.text).slice(1).forEach((c) => { const k = evName(c); if (!baseEv.has(k) && !rowTag.has(k)) rowTag.set(k, label); }); });
      a.sections.forEach((x) => splitReasons(x.text).split('\n').filter((l) => !isBox(l)).forEach((l) => sentences(l).forEach((y) => { const n = norm(y); if (n && !baseSet.has(n) && !tags.has(n)) tags.set(n, label); })));
    };
    ADD_OPTS.forEach((k) => probe(OPTNAME[k], (s) => { s.opts[k] = true; }));
    E.REBUT.forEach((x) => probe('反駁：' + x.name, (s) => { s.opts.deny = true; s.rebut = { [x.id]: true }; }));
    E.NONPROS.forEach((x) => probe('理由：' + x.name, (s) => { s.np = { [x.id]: true }; }));
    if (!ext.fixed) E.AGGR.forEach((x) => probe('加重：' + x.name, (s) => { s.aggr = { [x.id]: true }; }));
    const allTags = [...new Set([...tags.values(), ...rowTag.values()])];
    let actual = full;
    if (ext.on) {
      const on = ext.on(allTags);
      actual = E.assemble(stateOf(E, doc, role, period, false, fix((s) => {
        ADD_OPTS.forEach((k) => { if (on.has(OPTNAME[k])) s.opts[k] = true; });
        const rb = E.REBUT.filter((x) => on.has('反駁：' + x.name));
        if (s.opts.deny && rb.length) s.rebut = Object.fromEntries(rb.map((x) => [x.id, true]));
      })));
    }
    const sections = actual.sections.map((x) => {
      const b = bmap[x.title];
      let text = doc === 'nonpros' && x.title === '處分理由' ? splitReasons(x.text) : x.text;
      if (b && x.title !== '附表') {
        const bt = doc === 'nonpros' && x.title === '處分理由' ? splitReasons(b.text) : b.text;
        text = markSection(text, bt, tags);
        if (x.title === '證據並所犯法條') text = markTables(text, bt);
      }
      const o = { title: x.title, text, notes: x.notes.slice() };
      if (x.title !== '附表') {
        const rows = tableRows(x.text).slice(1);
        if (rows.length) o.rowTags = rows.map((c) => (baseEv.has(evName(c)) ? null : rowTag.get(evName(c)) || '依案情'));
      }
      return o;
    });
    const canAttempt = (r.kind === 'help' && !r.phone) || ['face', 'coin'].includes(r.id);
    if (canAttempt && doc !== 'nonpros' && !ext.fixed) {
      const att = E.assemble(stateOf(E, doc, role, period, true, (s) => { s.opts.attempt = true; }));
      const fx = (t) => (full.sections.find((y) => y.title === t) || {}).text || '';
      const ax = (t) => (att.sections.find((y) => y.title === t) || {}).text || '';
      const body = ['犯罪事實', '證據並所犯法條', '緩起訴理由'].map((t) => diffSentences(fx(t), ax(t))).filter(Boolean).join('\n');
      if (body) sections.push({ title: '未遂時替換', text: body.split('\n').map((l) => '【未遂時才用：不適用請刪→】' + l + '【←】').join('\n'), notes: ['※未遂時用這段換掉上面對應的犯罪事實、論罪句子。'] });
    }
    if (['gang', 'leader'].includes(r.kind) && r.id !== 'bookcourier' && period !== 'P0' && doc !== 'nonpros' && !ext.fixed) {
      const a43 = E.assemble(stateOf(E, doc, role, period, true, (s) => { s.art43 = 'front'; }));
      const fx = full.sections.find((y) => y.title === '證據並所犯法條' || y.title === '緩起訴理由');
      const ax = a43.sections.find((y) => y.title === (fx && fx.title));
      const body = fx && ax ? diffSentences(fx.text, ax.text) : '';
      if (body) sections.push({ title: '第43條（金額達門檻時加入）', text: body.split('\n').map((l) => '【第43條金額達門檻才用：不適用請刪→】' + l + '【←】').join('\n'), notes: ['※門檻以每一被害人計；中段1千萬元、後段1億元時，把「前段」「' + (period === 'P1' ? '500萬元' : '100萬元') + '」改掉。'] });
    }
    return { sections, allTags };
  }
  const API = { build, stateOf, tableRows, ADD_OPTS, OPTNAME };
  if (typeof module !== 'undefined') module.exports = API; else root.FraudMarkup = API;
})(this);
