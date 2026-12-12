(function () {
  'use strict';
  const B = '【　】';
  const NUM = '一二三四五六七八九十';
  const SUB = '㈠㈡㈢㈣㈤㈥㈦㈧㈨㈩';
  const SEGS = [
    { id: 'A3', label: '111.1.30～112.12.28', to: 1121228,
      laws: ['酒駕：刑法第185條之3第1項第1款、第2款（111年1月28日修正後至今文字、刑度未變，逕引現行條文）', '毒駕：當時還沒有濃度值款，只能論112年12月27日修正前第1項第3款（服用毒品致不能安全駕駛）；後來兩次修正都沒有比較有利，適用行為時法', '致死、致重傷（起訴）：酒駕引現行第3項（再犯第5項，條次變更）；毒駕引112年12月27日修正前第2項（再犯第3項）'] },
    { id: 'A4a', label: '112.12.29～113.3.28', to: 1130328,
      laws: ['酒駕：刑法第185條之3第1項第1款、第2款（逕引現行條文）', '毒駕：行政院濃度值公告113年3月29日才生效，只能論115年11月20日修正前第1項第4款（其他情事足認不能安全駕駛）；新法第2項較重，適用修正前規定', '致死、致重傷（起訴）：酒駕引現行第3項（再犯第5項，條次變更）；毒駕引修正前第2項（再犯第3項），新法第4項、第6項較重'] },
    { id: 'A4', label: '113.3.29～115.11.21', to: 1151121,
      laws: ['酒駕：刑法第185條之3第1項第1款、第2款（逕引現行條文）', '毒駕：115年11月20日修正前第1項第3款（濃度值）、第4款（其他情事）；新法第2項較重（6月以上5年以下），依刑法第2條第1項前段適用修正前規定', '致死、致重傷（起訴）：酒駕引現行第3項（再犯第5項，條次變更）；毒駕引修正前第2項（再犯第3項），新法第4項、第6項較重'] },
    { id: 'A5', label: '115.11.22～', to: 99999999,
      laws: ['酒駕：刑法第185條之3第1項第1款、第2款', '毒駕：刑法第185條之3第2項第1款（濃度值）、第2款（其他情事），6月以上5年以下有期徒刑，得併科50萬元以下罰金', '致死、致重傷（起訴）：酒駕第3項、毒駕第4項；10年內再犯：酒駕第5項、毒駕第6項'] },
  ];
  const segOf = (n) => (n < 1110130 ? null : SEGS.find((x) => n <= x.to).id);
  const RES = (s) => ['death', 'heavy'].includes(s.event);
  const AG = (s) => !!s.again && RES(s);
  function avail(s) {
    if (RES(s) && s.doc !== 'indict') return '致死、致重傷的例稿只有起訴書（最輕本刑1年以上，通常不能聲請簡易判決處刑；致死最輕本刑3年以上，不得緩起訴）；要用其他書類請人工撰寫。';
    if (['hurt', 'death', 'heavy'].includes(s.event) && s.lic && s.seg === 'A3' && !(s.dateN >= 1120630)) return '行為在112年6月30日施行前（或還沒輸入行為日）又無照、駕照受處分期間駕車致人' + (s.event === 'hurt' ? '受傷' : '死傷') + '：道路交通管理處罰條例第86條112年5月3日修正前後要件、效果不同，要比較新舊法，例稿不提供；請在第3項輸入行為日（112年6月30日以後可以），或人工撰寫。';
    if (!s.seg) return '111年1月29日以前的行為：法定刑不同（2年以下），要依刑法第2條第1項前段適用修正前規定，例稿不提供，請人工撰寫。';
    return '';
  }
  const drugSub = (s) => (s.kind === 'drug' && ['A3', 'A4a'].includes(s.seg) ? '2' : s.sub);
  const OLD = '115年11月20日修正前';
  const OLD112 = '112年12月27日修正前';
  function crime(s) {
    const sub = drugSub(s);
    if (s.kind === 'alc') {
      if (sub === '1') return { cite: '刑法第185條之3第1項第1款', name: s.test === 'blood' ? '駕駛動力交通工具而有血液中酒精濃度達百分之0.05以上情形' : '駕駛動力交通工具而有吐氣所含酒精濃度達每公升0.25毫克以上情形' };
      return { cite: '刑法第185條之3第1項第2款', name: '駕駛動力交通工具而有其他情事足認服用酒類，致不能安全駕駛' };
    }
    if (s.seg === 'A3') return { cite: OLD112 + '刑法第185條之3第1項第3款', name: '服用毒品致不能安全駕駛動力交通工具', old: true, pre: OLD112 };
    const old = s.seg !== 'A5';
    if (sub === '1') return { cite: old ? OLD + '刑法第185條之3第1項第3款' : '刑法第185條之3第2項第1款', name: '駕駛動力交通工具而有尿液所含毒品達行政院公告之品項及濃度值以上情形', old, oldK: '第1項第3款', newK: '第2項第1款' };
    return { cite: old ? OLD + '刑法第185條之3第1項第4款' : '刑法第185條之3第2項第2款', name: '駕駛動力交通工具而有其他情事足認施用毒品，致不能安全駕駛', old, oldK: '第1項第4款', newK: '第2項第2款' };
  }
  const PEN = {
    o2d: '3年以上10年以下有期徒刑，得併科200萬元以下罰金', o2h: '1年以上7年以下有期徒刑，得併科100萬元以下罰金',
    o3d: '無期徒刑或5年以上有期徒刑，得併科300萬元以下罰金', o3h: '3年以上10年以下有期徒刑，得併科200萬元以下罰金',
    n4d: '7年以上有期徒刑，得併科700萬元以下罰金', n4h: '5年以上12年以下有期徒刑，得併科500萬元以下罰金',
    n6d: '死刑、無期徒刑或10年以上有期徒刑，得併科1000萬元以下罰金', n6h: '7年以上有期徒刑，得併科700萬元以下罰金',
  };
  const agBy = (s) => (s.agBy === 'defer' ? '緩起訴處分' : '有罪判決');
  function crimeR(s) {
    const c = crime(s);
    if (!RES(s)) return c;
    const dead = s.event === 'death', half = dead ? '前段' : '後段', ag = AG(s);
    const k = c.cite.slice(-3);
    let p, base, pre = '';
    if (s.kind === 'alc') { p = ag ? 5 : 3; base = '第1項' + k; }
    else if (s.seg === 'A5') { p = ag ? 6 : 4; base = '第2項' + k; }
    else { p = ag ? 3 : 2; base = '第1項' + k; pre = c.pre || OLD; }
    const para = `${pre}刑法第185條之3第${p}項${half}`;
    const tail = dead ? '，因而致人於死' : '，因而致人重傷';
    const name = (ag ? `曾犯刑法第185條之3之罪經${agBy(s)}確定，於10年內再犯` : '') + c.name + tail;
    return Object.assign({}, c, { cite: `${para}、${base}`, para, name, p, half, dead, ag });
  }
  function compare(s) {
    if (RES(s)) return compareR(s);
    const c = crime(s);
    if (!c.old) return '';
    if (s.seg === 'A3') return '被告行為後，刑法第185條之3先後於112年12月27日、115年11月20日修正公布。112年12月27日修正前第1項第3款規定「服用毒品、麻醉藥品或其他相類之物，致不能安全駕駛」，法定刑為3年以下有期徒刑，得併科30萬元以下罰金；112年12月27日修正後移列為第1項第4款，文字修正為「有前款以外之其他情事足認施用毒品、麻醉藥品或其他相類之物，致不能安全駕駛」，法定刑未變；115年11月20日修正後再移列為第2項第2款，法定刑提高為6月以上5年以下有期徒刑，得併科50萬元以下罰金。經綜合比較新舊法，修正後規定均未較有利於被告，依刑法第2條第1項前段規定，應適用行為時即112年12月27日修正前之規定。';
    return `被告行為後，刑法第185條之3於115年11月20日修正公布，同年月22日生效施行。修正前${c.oldK}規定之法定刑為3年以下有期徒刑，得併科30萬元以下罰金；修正後移列為${c.newK}，法定刑提高為6月以上5年以下有期徒刑，得併科50萬元以下罰金。經比較新舊法，修正後規定並未較有利於被告，依刑法第2條第1項前段規定，應適用行為時即修正前之規定。`;
  }
  function compareR(s) {
    const c = crimeR(s), dz = c.dead ? '致人於死' : '致重傷', h = c.half, ag = c.ag;
    if (s.seg === 'A5') return '';
    if (s.kind === 'alc') {
      const op = ag ? 3 : 2, np = ag ? 5 : 3;
      const pre = s.seg === 'A3' ? '被告行為後，刑法第185條之3先於112年12月27日修正公布，修正內容為施用毒品駕駛部分，與本件無關；又於115年11月20日修正公布，同年月22日生效施行，' : '被告行為後，刑法第185條之3於115年11月20日修正公布，同年月22日生效施行，';
      return `${pre}修正前第${op}項${h}規定移列為第${np}項${h}，構成要件及法定刑均未修正，僅條次變更，非屬法律變更，不生新舊法比較問題，應依一般法律適用原則，適用裁判時法即現行規定。`;
    }
    const op = ag ? 3 : 2, np = ag ? 6 : 4, d = c.dead ? 'd' : 'h';
    const oldPen = PEN['o' + op + d], newPen = PEN['n' + np + d];
    const oldRule = `${ag ? '曾犯本條之罪經有罪判決確定或經緩起訴處分確定，於10年內再犯第1項之罪' : '犯第1項之罪'}因而${dz}者，處${oldPen}`;
    if (s.seg === 'A3') return `被告行為後，刑法第185條之3先後於112年12月27日、115年11月20日修正公布。112年12月27日修正，將第1項第3款「服用毒品、麻醉藥品或其他相類之物，致不能安全駕駛」移列為第4款並修正文字，第${op}項未修正（${oldRule}）；115年11月20日修正後，基本犯罪移列第2項第2款，法定刑提高為6月以上5年以下有期徒刑，得併科50萬元以下罰金，施用毒品駕駛動力交通工具因而${dz}者，移列第${np}項${h}，法定刑提高為${newPen}。經綜合比較新舊法，修正後規定均未較有利於被告，依刑法第2條第1項前段規定，應適用行為時即112年12月27日修正前之規定。`;
    return `被告行為後，刑法第185條之3於115年11月20日修正公布，同年月22日生效施行。修正前第${op}項${h}規定，${oldRule}；修正後基本犯罪即修正前第1項${c.cite.slice(-3)}移列第2項${c.cite.slice(-3) === '第3款' ? '第1款' : '第2款'}，法定刑提高為6月以上5年以下有期徒刑，得併科50萬元以下罰金，施用毒品駕駛動力交通工具因而${dz}者，移列第${np}項${h}，法定刑提高為${newPen}。經比較新舊法，修正後規定並未較有利於被告，依刑法第2條第1項前段規定，應適用行為時即修正前之規定。`;
  }
  const v = (x) => (String(x || '').trim() ? String(x).trim() : B);
  const nm = (s) => (String(s.name || '').trim() || '甲○○');
  const vic = (s) => (String(s.vic || '').trim() || '乙○○');
  const dt = (s) => (s.date ? s.date : `${B}年${B}月${B}日`);
  const isBike = (s) => /機車|自行車/.test(s.veh || '');
  const veh = (s) => `${isBike(s) ? '騎乘' : '駕駛'}車牌號碼${B}號${v(s.veh)}`;
  const drugName = (s) => ({ meth: '第二級毒品甲基安非他命', ket: '第三級毒品愷他命' })[s.drug] || B;
  const DRUG_ITEMS = { meth: ['安非他命', '甲基安非他命'], ket: ['愷他命', '去甲基愷他命'] };
  function drugItems(s, withValue) {
    const it = DRUG_ITEMS[s.drug] || [B];
    const val = s.conc || [];
    return it.map((x, i) => (withValue ? `${x}（濃度值${v(val[i])}ng/mL）` : x)).join('、');
  }
  const useNote = (s) => (s.useNote ? (s.drug === 'meth' ? '（所涉施用第二級毒品部分，另案偵辦）' : '（所涉施用毒品部分，另案偵辦）') : '');
  const LIC = { none: '在未領有駕駛執照之情形下，', revoked: '在駕駛執照經吊銷期間，', cancelled: '在駕駛執照經註銷期間，', suspended: '在駕駛執照經吊扣期間，' };
  const LICABLE = ['hurt', 'death', 'heavy'];
  const lic = (s) => (LICABLE.includes(s.event) ? LIC[s.lic] || '' : '');
  const agPrior = (s) => (s.agBy === 'defer'
    ? `${nm(s)}前因公共危險案件，經臺灣${B}地方檢察署檢察官以${B}年度${B}字第${B}號為緩起訴處分，於民國${B}年${B}月${B}日確定。詎仍不知悔改，`
    : `${nm(s)}前因公共危險案件，經${B}法院以${B}年度${B}字第${B}號判決${s.event === 'death' ? '有罪' : `判處${B}`}，於民國${B}年${B}月${B}日確定。詎仍不知悔改，`);
  const prior = (s) => (AG(s) ? agPrior(s) : s.recid && ['summary', 'indict'].includes(s.doc) ? `${nm(s)}前因公共危險案件，經臺灣${B}地方法院以${B}年度${B}字第${B}號判決判處有期徒刑${B}月確定，於民國${B}年${B}月${B}日${s.recidExec === 'prison' ? '' : '易科罰金'}執行完畢。詎猶不知悔改，` : '');
  function measure(s) {
    if (s.kind === 'drug') return `${s.event === 'stop' ? '復經警' : '復'}徵得其同意，於同日${B}時${B}分許採集其尿液送驗，結果呈${drugItems(s, drugSub(s) === '1')}陽性反應`;
    if (s.test === 'blood') return `並於同日${B}時${B}分許抽血檢驗，測得其血液中酒精濃度達百分之${v(s.bac)}`;
    return `並於同日${B}時${B}分許測得其吐氣所含酒精濃度達每公升${v(s.bac)}毫克`;
  }
  function event(s) {
    const sub = drugSub(s);
    const poor = sub === '2' ? (s.kind === 'alc' ? '因酒後操控能力欠佳，' : '因施用毒品後操控能力欠佳，') : '不慎';
    const at = `嗣於同日${B}時${B}分許，行經${B}時，`;
    let e;
    if (s.event === 'crash') e = `${at}${poor}與${B}發生碰撞（無人受傷），經警到場處理，`;
    else if (s.event === 'hurt_ns') e = `${at}${poor}與${B}騎乘之車牌號碼${B}號${B}發生碰撞，致${B}受有${B}等傷害（過失傷害部分，未據告訴），經警到場處理，`;
    else if (s.event === 'hurt') e = `${at}本應注意車前狀況，並隨時採取必要之安全措施，而依當時情形，並無不能注意之情事，竟疏未注意及此，${sub === '2' ? (s.kind === 'alc' ? '因酒後操控能力欠佳，' : '因施用毒品後操控能力欠佳，') : ''}與${vic(s)}騎乘之車牌號碼${B}號${B}發生碰撞，致${vic(s)}受有${B}等傷害，經警到場處理，`;
    else if (RES(s)) {
      const imp = s.kind === 'alc' ? '因酒後注意能力降低、操控能力欠佳，' : '因施用毒品後注意能力降低、操控能力欠佳，';
      e = `${at}本應注意車前狀況，並隨時採取必要之安全措施，而依當時情形，並無不能注意之情事，竟${imp}疏未注意及此，與${vic(s)}騎乘之車牌號碼${B}號${B}發生碰撞，致${vic(s)}受有${B}等傷害${s.event === 'heavy' ? `，並造成${B}之重傷害` : ''}，經警到場處理，`;
    }
    else e = `${at}因${B}為警攔查，`;
    const m = measure(s);
    const die = s.event === 'death' ? `${vic(s)}經送醫救治，仍於${B}年${B}月${B}日${B}時${B}分許，因${B}不治死亡。` : '';
    if (sub === '2') return e + m + `，且其有${B}等情形，足認已不能安全駕駛，始查悉上情。` + die;
    if (s.kind === 'drug') return e + m + '，已達行政院公告之品項及濃度值以上，始查悉上情。' + die;
    return e + m + '而查獲。' + die;
  }
  function level(s) {
    if (s.test === 'blood') return String(s.bac || '').trim() === '0.05' ? '血液中酒精濃度已達百分之0.05以上' : '血液中酒精濃度已逾百分之0.05';
    return String(s.bac || '').trim() === '0.25' ? '吐氣所含酒精濃度已達每公升0.25毫克以上' : '吐氣所含酒精濃度已逾每公升0.25毫克';
  }
  function factBody(s) {
    const sub = drugSub(s);
    const D = prior(s) ? '' : nm(s);
    const ag = AG(s) ? `於前開${agBy(s)}確定後10年內之` : '';
    const fore = RES(s) ? `其主觀上雖無致人${s.event === 'death' ? '於死' : '重傷'}之故意，然客觀上能預見${s.kind === 'alc' ? '飲酒' : '施用毒品'}後駕駛動力交通工具，將因注意能力、反應能力及操控能力降低而易生交通事故，致人${s.event === 'death' ? '於死' : '重傷'}，` : '';
    if (s.kind === 'alc') {
      const st = sub === '1' ? level(s) : '已不能安全駕駛動力交通工具';
      return `${prior(s)}${D}${ag ? ag : '自'}民國${dt(s)}${B}時許起至同日${B}時許止，在${B}飲用${B}後，${st}，${fore}仍基於酒後駕駛動力交通工具之犯意，於同日${B}時${B}分許，${lic(s)}${veh(s)}上路。${event(s)}`;
    }
    const st = sub === '2' ? '已不能安全駕駛動力交通工具，' : '';
    return `${prior(s)}${D}${ag || '於'}民國${dt(s)}${B}時許，在${B}，以${B}之方式，施用${drugName(s)}1次${useNote(s)}後，${st}${fore}仍基於施用毒品後駕駛動力交通工具之犯意，於同日${B}時${B}分許，${lic(s)}${veh(s)}上路。${event(s)}`;
  }
  function caseBy(s) {
    const pol = String(s.pol || '').trim();
    const by = pol ? pol + (/警察局$/.test(pol) ? '移送偵辦' : '報告偵辦') : B + '報告偵辦';
    if (s.event === 'death') return `案經${vic(s)}之${B}${B}訴由${pol ? pol + (/警察局$/.test(pol) ? '移送' : '報告') : B + '報告'}及本署檢察官相驗後簽分偵辦。`;
    return ['hurt', 'heavy'].includes(s.event) ? `案經${vic(s)}訴由${by}。` : `案經${by}。`;
  }
  const crashLike = (s) => ['crash', 'hurt_ns', 'hurt', 'death', 'heavy'].includes(s.event);
  function evDocs(s) {
    const sub = drugSub(s);
    const a = [];
    if (s.kind === 'alc') a.push(...(s.test === 'blood' ? ['血液酒精濃度檢驗報告'] : ['酒精測定紀錄表', '呼氣酒精測試器檢定合格證書']));
    else a.push('濫用藥物尿液檢驗報告', '濫用藥物尿液檢驗檢體真實姓名對照表', '自願受採尿同意書');
    if (sub === '2') a.push('刑法第185條之3案件測試觀察紀錄表');
    if (crashLike(s)) a.push('道路交通事故現場圖', '道路交通事故調查報告表㈠㈡');
    if (['hurt_ns', 'hurt', 'heavy'].includes(s.event)) a.push('診斷證明書');
    if (s.event === 'death') a.push('相驗筆錄', '相驗屍體證明書', '檢驗報告書');
    a.push('舉發違反道路交通管理事件通知單', '車輛詳細資料報表', '駕籍詳細資料報表');
    if (s.recid && ['summary', 'indict'].includes(s.doc)) a.push('刑案資料查註紀錄表');
    return a;
  }
  const witness = (s) => (s.event === 'hurt' ? `核與告訴人${vic(s)}於警詢之指訴相符，` : s.event === 'hurt_ns' ? `核與被害人${B}於警詢之陳述相符，` : s.event === 'crash' ? `核與證人${B}於警詢之證述相符，` : '');
  function evProse(s) {
    return `上揭犯罪事實，業據被告${nm(s)}於警詢及偵查中坦承不諱，${witness(s)}並有${evDocs(s).join('、')}各1份${crashLike(s) ? `及現場照片${B}張` : ''}在卷可稽，足認被告自白與事實相符，其犯嫌堪以認定。`;
  }
  function evRows(s) {
    const D = nm(s), sub = drugSub(s);
    const r = [];
    if (s.plea === 'deny') r.push([`被告${D}於警詢及偵查中之供述`, `被告坦承於上開時、地${s.kind === 'alc' ? '飲酒' : '施用毒品'}後駕駛車輛之事實，惟否認有何公共危險${s.event === 'hurt' ? '、過失傷害' : ''}${RES(s) ? (s.event === 'death' ? '致人於死' : '致人重傷') : ''}犯行，辯稱：${B}等語。`]);
    else r.push([`被告${D}於警詢及偵查中之自白`, '全部犯罪事實。']);
    if (s.event === 'hurt') r.push([`告訴人${vic(s)}於警詢及偵查中之指訴`, '被告駕車與告訴人發生碰撞，致告訴人受傷之事實。']);
    else if (s.event === 'heavy') r.push([`告訴人${vic(s)}於警詢及偵查中之指訴`, '被告駕車與告訴人發生碰撞，致告訴人受有重傷害之事實。']);
    else if (s.event === 'death') r.push([`告訴人${B}於警詢及偵查中之指訴`, `被害人${vic(s)}因本件交通事故死亡之事實。`]);
    else if (s.event === 'hurt_ns') r.push([`被害人${B}於警詢之陳述`, '被告駕車與被害人發生碰撞，致被害人受傷之事實。']);
    else if (s.event === 'crash') r.push([`證人${B}於警詢之證述`, '被告駕車與證人發生碰撞之事實。']);
    if (s.kind === 'alc') {
      if (s.test === 'blood') r.push(['血液酒精濃度檢驗報告', `被告經抽血檢驗，血液中酒精濃度達百分之${v(s.bac)}之事實。`]);
      else r.push(['酒精測定紀錄表、呼氣酒精測試器檢定合格證書', `被告經測得吐氣所含酒精濃度達每公升${v(s.bac)}毫克之事實。`]);
    } else r.push(['濫用藥物尿液檢驗報告、濫用藥物尿液檢驗檢體真實姓名對照表、自願受採尿同意書', `被告尿液呈${drugItems(s, sub === '1')}陽性反應${sub === '1' ? '，已達行政院公告之品項及濃度值以上' : ''}之事實。`]);
    if (sub === '2') r.push(['刑法第185條之3案件測試觀察紀錄表', `被告有${B}等情形，足認不能安全駕駛之事實。`]);
    if (crashLike(s)) r.push(['道路交通事故現場圖、道路交通事故調查報告表㈠㈡、現場照片', RES(s) ? '被告駕車發生交通事故之經過，及被告有過失之事實。' : '被告駕車發生交通事故之經過。']);
    if (['hurt_ns', 'hurt'].includes(s.event)) r.push(['診斷證明書', `${s.event === 'hurt' ? '告訴人' : '被害人'}受有上開傷害之事實。`]);
    if (s.event === 'heavy') r.push(['診斷證明書', '告訴人受有上開傷害，已達重傷程度之事實。']);
    if (s.event === 'death') r.push(['本署相驗筆錄、相驗屍體證明書、檢驗報告書', `被害人${vic(s)}因本件交通事故受傷，因而死亡之事實。`]);
    r.push(['舉發違反道路交通管理事件通知單、車輛詳細資料報表、駕籍詳細資料報表', `被告${lic(s) ? (s.lic === 'none' ? '未領有駕駛執照而' : '於駕駛執照經' + { revoked: '吊銷', cancelled: '註銷', suspended: '吊扣' }[s.lic] + '期間') : ''}駕駛上開車輛為警查獲之事實。`]);
    if (AG(s)) r.push([`刑案資料查註紀錄表、${B}${s.agBy === 'defer' ? '緩起訴處分書' : '判決'}`, `被告曾犯刑法第185條之3之罪，經${agBy(s)}確定，於10年內再犯本案之事實。`]);
    else if (s.recid) r.push([`刑案資料查註紀錄表、${B}判決`, '被告構成累犯並應加重其刑之事實。']);
    return r;
  }
  const RECID = (s) => `又被告有如犯罪事實欄所載之論罪科刑及執行情形，有刑案資料查註紀錄表在卷可參，其於有期徒刑執行完畢後5年內，故意再犯本件有期徒刑以上之${s.event === 'hurt' ? '公共危險罪' : '罪'}，為累犯，且前案與本案罪質相同，足見其刑罰反應力薄弱，請${s.event === 'hurt' ? '就該罪' : ''}依刑法第47條第1項及司法院釋字第775號解釋意旨，加重其刑。`;
  function resWhy(s) {
    const d = s.event === 'death', V = vic(s);
    return `按加重結果犯，以行為人能預見其結果之發生為要件，所謂能預見乃指客觀情形而言，與主觀上有無預見之情形不同（最高法院91年度台上字第50號判決意旨參照）。被告${s.kind === 'alc' ? '飲酒' : '施用毒品'}後駕駛動力交通工具，客觀上應能預見其注意能力、反應能力及操控能力均將降低，極易肇事致他人${d ? '死亡' : '重傷'}，竟仍駕車上路，因而肇事致${V}${d ? '死亡' : '受有重傷害'}，其${s.kind === 'alc' ? '酒後' : '施用毒品後'}駕車之行為與${V}${d ? '死亡' : '重傷'}之結果間，具有相當因果關係，被告自應就加重結果負責。${d ? '' : `又${V}所受上開傷害，已達刑法第10條第4項第${B}款所定之重傷程度。`}`;
  }
  function lawText(s, end) {
    if (RES(s)) {
      const c = crimeR(s);
      let t = `核被告所為，係犯${c.cite}之${c.name}罪${end}。被告上開行為雖同時構成刑法${c.dead ? '第276條之過失致人於死罪' : '第284條後段之過失致重傷罪'}，但應依法條競合原則，優先適用${c.para}之規定處罰，不另論罪。`;
      if (LIC[s.lic]) {
        const why = s.lic === 'none' ? '未領有駕駛執照駕車' : `於駕駛執照經${{ revoked: '吊銷', cancelled: '註銷', suspended: '吊扣' }[s.lic]}期間駕車`;
        t += `另被告${why}，雖合於道路交通管理處罰條例第86條第1項所定之加重事由，惟${c.para}已就駕駛動力交通工具因而${c.dead ? '致人於死' : '致人重傷'}之犯行為較重刑罰之規定，為免重複評價，毋庸再依上開規定加重其刑（最高法院103年度台上字第3473號判決意旨參照）。`;
      }
      return t;
    }
    const c = crime(s);
    let t = `核被告所為，係犯${c.cite}之${c.name}`;
    if (s.event === 'hurt') {
      t += `罪${end}、刑法第284條前段之過失傷害罪${end}。被告所犯上開2罪，犯意各別，行為互殊，請予分論併罰。`;
      if (LIC[s.lic]) {
        const k = s.lic === 'none' ? 1 : 2;
        const why = s.lic === 'none' ? '未領有駕駛執照駕車' : `於駕駛執照經${{ revoked: '吊銷', cancelled: '註銷', suspended: '吊扣' }[s.lic]}期間駕車`;
        t += `另被告${why}，因而致人受傷，就過失傷害部分，請依道路交通管理處罰條例第86條第1項第${k}款規定加重其刑。`;
      }
    } else t += `罪${end}。`;
    return t;
  }
  function lawNames(s) {
    const c = crime(s);
    const l = [(c.old ? c.pre || OLD : '') + '中華民國刑法第185條之3'];
    if (s.event === 'hurt') l.push('中華民國刑法第284條');
    if (s.event === 'hurt' && LIC[s.lic]) l.push('道路交通管理處罰條例第86條');
    return l;
  }
  function fw(str) { let o = ''; for (const ch of str) { const c = ch.codePointAt(0); if (ch === ' ') o += '　'; else if (c >= 0x21 && c <= 0x7e) o += String.fromCodePoint(c + 0xfee0); else o += ch; } return o; }
  const NOSTART = '，。、；：」）』！？》〉…％';
  const glen = (x) => Array.from(x).length;
  function wrap(str, w) {
    w = Math.max(1, w | 0);
    const chars = Array.from(fw(str)), lines = [];
    let i = 0;
    while (i < chars.length) {
      let take = Math.min(w, chars.length - i);
      if (i + take < chars.length) for (let k = i + take - 1; k > i && k >= i + take - 6; k--) { if ('】）'.includes(chars[k])) break; if ('【（'.includes(chars[k])) { take = k - i; break; } }
      if (i + take < chars.length && NOSTART.includes(chars[i + take]) && take > 2) take -= 1;
      lines.push(chars.slice(i, i + take).join('')); i += take;
    }
    return lines.length ? lines : [''];
  }
  function allocWidths(cols, rows, inner) {
    const n = cols.length;
    const minW = cols.map((c) => Math.max(2, Math.min(4, glen(fw(c)))));
    const need = cols.map((c, j) => Math.max(glen(fw(c)), ...rows.map((r) => glen(fw(r[j] || '')))));
    let w = minW.slice();
    let left = inner - w.reduce((a, b) => a + b, 0);
    for (let j = 0; j < n && left > 0; j++) { const add = Math.min(need[j] - w[j], left); if (need[j] <= 6 && add > 0) { w[j] += add; left -= add; } }
    if (left <= 0) return w;
    const weight = need.map((x, j) => Math.max(0, x - w[j]));
    const tot = weight.reduce((a, b) => a + b, 0) || 1;
    const add = weight.map((x) => Math.floor((x / tot) * left));
    w = w.map((x, j) => x + add[j]);
    left -= add.reduce((a, b) => a + b, 0);
    for (let j = 0; left > 0; j = (j + 1) % n) { if (weight[j] > 0 || weight.every((x) => !x)) { w[j]++; left--; } }
    return w;
  }
  function boxTable(cols, rows, lineW) {
    const inner = Math.max(cols.length * 2, lineW - (cols.length + 1));
    const w = allocWidths(cols, rows, inner);
    const border = (l, m, r) => l + w.map((x) => '─'.repeat(x)).join(m) + r;
    const line = (cells) => { const wl = cells.map((c, j) => wrap(c || '', w[j])); const h = Math.max(...wl.map((x) => x.length)); const out = []; for (let i = 0; i < h; i++) out.push('│' + wl.map((x, j) => (x[i] || '').padEnd(w[j], '　')).join('│') + '│'); return out; };
    let o = [border('┌', '┬', '┐')].concat(line(cols));
    rows.forEach((r) => { o.push(border('├', '┼', '┤')); o = o.concat(line(r)); });
    o.push(border('└', '┴', '┘'));
    return o.join('\n');
  }
  const P154 = '按犯罪事實應依證據認定之，無證據不得認定犯罪事實，刑事訴訟法第154條第2項定有明文。又認定不利於被告之事實，須依積極證據，苟積極證據不足為不利於被告事實之認定時，即應為有利於被告之認定，最高法院30年度上字第816號判決意旨可資參照。';
  function nonpros(s) {
    const D = nm(s), pol = String(s.pol || '').trim() || B;
    const p = ['上列被告因公共危險案件，業經偵查終結，認應為不起訴處分，茲敘述理由如下：'];
    const crashTxt = s.event === 'crash' ? `與${B}駕駛之車牌號碼${B}號${B}發生碰撞，經警到場處理，` : `為警攔查，`;
    if (s.kind === 'alc') {
      const c2 = crime(Object.assign({}, s, { sub: '2' }));
      p.push(`一、${pol}報告意旨略以：被告${D}自民國${dt(s)}${B}時許起至同日${B}時許止，在${B}飲用酒類後，已達不能安全駕駛動力交通工具之程度，仍${veh(s)}上路。嗣於同日${B}時${B}分許，行經${B}時，${crashTxt}並測得被告吐氣所含酒精濃度為每公升${v(s.bac)}毫克而查獲。因認被告涉犯${c2.cite}之公共危險罪嫌。`);
      p.push('二、' + P154);
      p.push(`三、訊據被告${D}固坦承於上開時、地飲酒後駕車之事實，惟否認有何公共危險犯行，辯稱：${B}等語。經查，被告${s.event === 'crash' ? '於事故發生後' : '為警攔查後'}經測得之吐氣所含酒精濃度為每公升${v(s.bac)}毫克，有酒精測定紀錄表附卷可參，未達刑法第185條之3第1項第1款所定每公升0.25毫克之標準。又被告經警實施直線測試及平衡動作後，測試結果並無足以影響其安全駕駛之情形，有刑法第185條之3案件測試觀察紀錄表在卷可憑；`
        + (s.event === 'crash' ? `再依道路交通事故現場圖、現場照片，本件事故係因${B}所致，尚難認係被告飲酒致操控能力欠佳所致，而交通事故之發生與是否酒後駕車並無必然之因果關係，在欠缺其他客觀事證佐證下，無從僅以被告發生交通事故即推認其駕車時已達於不能安全駕駛之程度。` : `且被告為警攔查前，並無蛇行、逆向等異常駕駛行為，尚難認其駕車時已達於不能安全駕駛之程度。`)
        + '此外，復查無其他積極證據足認被告有何公共危險犯行，揆諸首揭法條規定及判決意旨，應認其犯罪嫌疑不足。');
    } else {
      const c2 = crime(Object.assign({}, s, { sub: '2' })), c1 = crime(Object.assign({}, s, { sub: '1' }));
      p.push(`一、${pol}報告意旨略以：被告${D}於民國${dt(s)}${B}時許，在${B}施用${drugName(s)}後，已達不能安全駕駛動力交通工具之程度，仍${veh(s)}上路。嗣於同日${B}時${B}分許，行經${B}時，${crashTxt}並得其同意後採尿送驗，結果呈${drugItems(s, false)}陽性反應而查獲。因認被告涉犯${c2.cite}之公共危險罪嫌。`);
      p.push('二、' + P154);
      const conc = ['A3', 'A4a'].includes(s.seg) ? '' : `惟其濃度未達行政院公告之濃度值，有濫用藥物尿液檢驗報告附卷可稽，尚不該當${c1.cite}之構成要件。`;
      p.push(`三、經查，被告經警採尿送驗後，結果雖呈${drugItems(s, false)}陽性反應，${conc || '有濫用藥物尿液檢驗報告附卷可稽，'}${conc ? '又' : '惟'}被告經警實施直線測試及平衡動作後，測試結果並無足以影響其安全駕駛之情形，有刑法第185條之3案件測試觀察紀錄表在卷可憑，${s.event === 'crash' ? `再依道路交通事故現場圖、現場照片，本件事故係因${B}所致，尚難認係被告施用毒品致操控能力欠佳所致，` : '且查無被告有何異常駕駛行為，'}是本件並無其他證據足以佐證被告確有不能安全駕駛之情事，自難僅因被告尿液呈毒品陽性反應，即遽以${c2.cite}之罪嫌相繩。此外，復查無其他積極證據足認被告有何公共危險犯行，揆諸首揭法條規定及判決意旨，應認其犯罪嫌疑不足。`);
    }
    p.push('四、依刑事訴訟法第252條第10款為不起訴處分。');
    const notes = ['※不起訴理由要綜合駕駛行為、事故經過、觀察紀錄表判斷，不能只以通過平衡測試、沒有醉態就認定罪嫌不足；有蛇行、逆向、自撞等情事時，應依其他情事款（酒駕第1項第2款；毒駕第2項第2款或修正前第1項第4款）審認。'];
    return [{ title: '處分理由', text: p.join('\n'), notes }];
  }
  function build(s0) {
    const s = Object.assign({ doc: 'summary', kind: 'alc', sub: '1', seg: 'A5', test: 'breath', event: 'stop', lic: '', drug: 'meth', conc: [], useNote: true, plea: 'admit', deferTerm: '1年', deferPay: '6個月', lineW: 28 }, s0);
    if (s.kind === 'alc') s.test = s.test === 'blood' ? 'blood' : 'breath';
    if (s.doc === 'nonpros' && !['stop', 'crash'].includes(s.event)) s.event = 'crash';
    if (s.doc === 'defer' && s.event === 'hurt') s.event = 'hurt_ns';
    if (RES(s) && s.doc !== 'indict') return { sections: [], blocked: avail(s), laws: [], s };
    if (!LICABLE.includes(s.event)) s.lic = '';
    if (!RES(s)) s.again = false;
    if (AG(s)) s.recid = false;
    const CJ = s.event === 'death' && s.doc === 'indict';
    if (CJ) s.recid = false;
    if (['defer', 'nonpros'].includes(s.doc)) s.recid = false;
    if (s.doc !== 'indict') s.plea = 'admit';
    const blocked = avail(s);
    if (blocked) return { sections: [], blocked, laws: [], s };
    if (s.doc === 'nonpros') return { sections: nonpros(s), laws: [], s, rk: '不得再議' };
    const notes = [];
    const sec = [];
    const cmp = compare(s);
    if (s.doc === 'defer') {
      const p = ['上列被告因公共危險案件，業經偵查終結，認以緩起訴處分為適當，茲敘述理由如下：'];
      p.push('一、' + factBody(s) + caseBy(s));
      p.push(`二、上揭犯罪事實，業據被告${nm(s)}於警詢及偵訊中坦承不諱，${witness(s)}復有${evDocs(s).filter((x) => !/^(舉發|車輛詳細|駕籍)/.test(x)).join('、')}${crashLike(s) ? '及現場照片' : ''}附卷可稽，其犯行應堪認定。`);
      p.push(`三、${cmp}${lawText(s, '').replace(/請予/g, '應予').replace(/請依/g, '應依')}查該罪係法定本刑為死刑、無期徒刑或最輕本刑3年以上有期徒刑以外之罪，且被告事後坦承犯行，犯後態度良好，堪信其歷此偵查程序已深得教訓而無再犯之虞，爰參酌刑法第57條所列事項及公共利益之維護，認以緩起訴為適當。`);
      const pay = `應於緩起訴處分確定之日起${s.deferPay}內，向公庫支付新臺幣${v(s.deferAmt)}元`;
      p.push(s.deferEdu
        ? `四、本件緩起訴期間${s.deferTerm}，期間自緩起訴處分確定之日起算，被告應於緩起訴期間內履行下列事項：㈠${pay}。㈡應於緩起訴期間內，至本署參加法治教育課程${B}小時。`
        : `四、本件緩起訴期間${s.deferTerm}，期間自緩起訴處分確定之日起算，被告${pay}。`);
      p.push(`五、依刑事訴訟法第253條之1第1項、第253條之2第1項第4款${s.deferEdu ? '、第8款' : ''}為緩起訴處分。`);
      notes.push('※緩起訴期間1年以上3年以下（刑事訴訟法第253條之1第1項）；支付公庫（第253條之2第1項第4款）須得被告同意，並得為民事強制執行名義（同條第2項）；法治教育依同項第8款。');
      notes.push('※緩起訴處分確定也算第185條之3再犯加重的前案（10年內再犯致人於死、致重傷），可在告知被告時提醒。');
      sec.push({ title: '緩起訴理由', text: p.join('\n'), notes });
      sec.push({ title: '附錄法條', text: lawNames(s).join('\n'), notes: [] });
      sec.push({ title: '附註', text: '撤銷緩起訴處分之事由：刑事訴訟法第253條之3：被告於緩起訴期間內，有左列情形之一者，檢察官得依職權或依告訴人之聲請撤銷原處分，繼續偵查或起訴：一、於期間內故意更犯有期徒刑以上刑之罪，經檢察官提起公訴者。二、緩起訴前，因故意犯他罪，而在緩起訴期間內受有期徒刑以上刑之宣告者。三、違背第253條之2第1項各款之應遵守或履行事項者。檢察官撤銷緩起訴之處分時，被告已履行之部分，不得請求返還或賠償。', notes: [] });
      return { sections: sec, laws: lawNames(s), s, rk: '依職權送請再議' };
    }
    const intro = CJ ? '上列被告因公共危險案件，業經偵查終結，認應提起公訴，茲將犯罪事實及所犯法條分敘如下：' : s.doc === 'summary'
      ? '上列被告因公共危險案件，業經偵查終結，認為宜聲請以簡易判決處刑，茲將犯罪事實及證據並所犯法條分敘如下：'
      : '上列被告因公共危險案件，業經偵查終結，認應提起公訴，茲將犯罪事實及證據並所犯法條分敘如下：';
    sec.push({ title: '前言', text: intro, notes: [] });
    const fn = [];
    if (RES(s)) fn.push('※致死、致重傷是加重結果犯：事實要寫注意義務與違反、客觀上能預見、肇事經過與' + (s.event === 'death' ? '死亡時間、死因（依相驗屍體證明書）' : '重傷害的內容') + '；注意義務依個案改寫（例：道路交通安全規則第94條第3項車前狀況）。');
    if (RES(s)) fn.push('※被害人是行人時，改寫「撞擊行人' + vic(s) + '」；' + (s.event === 'heavy' ? '重傷被害人不能提告時，改寫法定代理人提告或「本署檢察官簽分偵辦」。' : '告訴人寫被害人家屬（配偶、子女等）。'));
    if (AG(s)) fn.push('※10年內再犯：自前案' + agBy(s) + '「確定日」起算10年，本案行為日要在10年內；前案可以是第185條之3任何一款（酒駕、毒駕）或陸海空軍刑法第54條。');
    if (s.event === 'hurt') fn.push('※注意義務依個案改寫（例：道路交通安全規則第94條第3項車前狀況、第102條轉彎車讓直行車），並寫明天候、路況等「無不能注意之情事」的依據。');
    if (s.kind === 'drug' && drugSub(s) === '1') fn.push('※驗出的品項要逐項寫出濃度值（數值對應品項）；達公告值時不寫「已達不能安全駕駛之程度」。');
    if (s.event === 'crash') fn.push('※只有車損、沒有人受傷時，不註記「未據告訴」。');
    sec.push({ title: '犯罪事實', text: '　　　　犯罪事實\n一、' + factBody(s) + '\n二、' + caseBy(s), notes: fn });
    const parts = [];
    let k = 0;
    if (s.doc === 'summary') parts.push(NUM[k++] + '、' + evProse(s));
    else if (CJ) {}
    else parts.push(NUM[k++] + '、證據清單及待證事實：\n' + boxTable(['編號', '證據名稱', '待證事實'], evRows(s).map((r, i) => [String(i + 1)].concat(r)), s.lineW));
    if (cmp) parts.push(NUM[k++] + '、' + cmp);
    if (RES(s)) parts.push(NUM[k++] + '、' + resWhy(s));
    parts.push(NUM[k++] + '、' + lawText(s, '嫌') + (s.recid ? RECID(s) : ''));
    parts.push(NUM[k++] + '、' + (s.doc === 'summary' ? '依刑事訴訟法第451條第1項聲請逕以簡易判決處刑。' : '依刑事訴訟法第251條第1項提起公訴。'));
    const ln = [];
    if (s.recid) ln.push('※累犯：先以刑案資料查註紀錄表、執行案件資料核對前案「執行完畢日」（易服社會勞動改易科、假釋撤銷、緩刑期滿、數罪定應執行刑都要查），本案行為必須在執行完畢之後、5年以內；過失犯不論累犯。');
    if (RES(s)) ln.push('※過失致死、過失致重傷為加重結果犯所包含（法條競合），不另論罪，也不分論併罰。');
    if (RES(s) && LIC[s.lic]) ln.push('※無照、駕照受處分期間駕車致人死傷：不再依道路交通管理處罰條例第86條加重（最高法院103年度台上字第3473號判決），起訴書寫「毋庸再依上開規定加重其刑」。');
    if (AG(s)) ln.push('※10年內再犯已是構成要件，同一前案不再依累犯加重（避免重複評價）；另有其他前案構成累犯的，依刑法第47條第1項另行主張' + (s.event === 'death' ? '（致死案件於準備程序以書狀主張，不寫入起訴書）' : '') + '。');
    if (s.event === 'heavy') ln.push('※重傷要寫明屬刑法第10條第4項哪一款（例如第6款：其他於身體或健康，有重大不治或難治之傷害），並以診斷證明書、病歷佐證。');
    if (s.event === 'hurt') ln.push('※過失傷害不再以「' + (s.kind === 'alc' ? '酒醉駕車」（第3款）' : '吸食毒品駕車」（第4款）') + '依道路交通管理處罰條例第86條加重（避免重複評價）；無照、駕照吊銷、註銷、吊扣期間駕車才依該條第1項第1款、第2款加重，事實欄要寫明。');
    if (CJ) ln.unshift('※致死是國民參與審判案件（國民法官法第5條第1項第2款「故意犯罪因而發生死亡結果」）：起訴書只記載被告、犯罪事實、所犯法條，不得將卷宗及證物一併送交法院（第43條第1項、第2項），也不得記載使法院產生預斷之虞的內容（第43條第4項；施行細則第85條第2項：證據內容、前科等），所以不列證據清單、不寫累犯；證據於準備程序以書狀、證據清冊提出（第52條、施行細則第133條）。');
    sec.push({ title: '證據並所犯法條', text: (CJ ? '　　　　所犯法條\n' : '　　　　證據並所犯法條\n') + parts.join('\n'), notes: ln });
    sec.push({ title: '致送', text: '　　此　致\n臺灣基隆地方法院', notes: [] });
    sec.push({ title: '附錄法條', text: lawNames(s).join('\n'), notes: [] });
    if (s.doc === 'summary') sec.push({ title: '附註', text: '附註：本件係依刑事訴訟法簡易程序辦理，法院簡易庭得不傳喚被告、輔佐人、告訴人、告發人等出庭即以簡易判決處刑；被告、被害人、告訴人等對告訴乃論案件如已達成民事和解而要撤回告訴或對非告訴乃論案件認有受傳喚到庭陳述意見之必要時，請即另以書狀向簡易法庭陳述或請求傳訊。', notes: [] });
    return { sections: sec, laws: lawNames(s), s };
  }
  window.PD = { VERSION: 'v3_2026-12-12', SEGS, segOf, build, crime: (s) => crimeR(Object.assign({ test: 'breath' }, s)), avail, drugSub, DRUG_ITEMS, RES };
})();
