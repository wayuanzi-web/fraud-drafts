(function (root) {
  'use strict';
  const B = '【　】';
  const d = (s) => '«' + s + '»';
  const PR = typeof module !== 'undefined' ? require('./人別規則.js') : root.FraudPeople;
  const DT = '〔被告〕';
  const DOCS = [
    { id: 'indict', name: '起訴書' },
    { id: 'summary', name: '聲請簡易判決處刑書' },
    { id: 'defer', name: '緩起訴處分書' },
    { id: 'nonpros', name: '不起訴處分書' },
  ];
  const PERIODS = [
    { id: 'P2', name: '115年1月23日以後', note: '現行詐欺犯罪危害防制條例' },
    { id: 'P1', name: '113年8月2日至115年1月22日', note: '修正前詐欺犯罪危害防制條例' },
    { id: 'P0', name: '113年8月1日以前', note: '條例第43、44條不溯及；洗錢法新舊法比較' },
  ];
  const ROLES = [
    { id: 'help_account', name: '提供帳戶（幫助詐欺、幫助洗錢）', kind: 'help', acct: true },
    { id: 'account22', name: '無正當理由交付帳戶（洗錢防制法第22條）', kind: 'acct22', acct: true },
    { id: 'help_phone', name: '提供行動電話門號（幫助詐欺）', kind: 'help', phone: true },
    { id: 'account_withdraw', name: '提供帳戶並自己提領', kind: 'gang', acct: true, cols: 'runner' },
    { id: 'runner', name: '提款車手（單層帳戶）', kind: 'gang', cols: 'runner', acctOther: true },
    { id: 'runner_multi', name: '提款車手（多層帳戶）', kind: 'gang', cols: 'multi', acctOther: true },
    { id: 'face', name: '面交車手', kind: 'gang', cols: 'face' },
    { id: 'collector', name: '收水', kind: 'gang', cols: 'collector', acctOther: true },
    { id: 'bookcourier', name: '取簿手（領取金融卡包裹）', kind: 'gang', cols: 'book' },
    { id: 'coin', name: '假幣商（虛擬貨幣面交）', kind: 'gang', cols: 'coin' },
    { id: 'caller', name: '話務（機房）', kind: 'gang', cols: 'base', acctOther: true },
    { id: 'recruiter', name: '招募者', kind: 'gang', cols: 'runner', acctOther: true },
    { id: 'leader', name: '指揮、主持犯罪組織', kind: 'leader', cols: 'runner', acctOther: true },
    { id: 'computer', name: '電腦詐欺（刑法第339條之3）', kind: 'computer', cols: 'computer' },
  ];
  const AGGR = [
    { id: 'official', name: '冒用政府機關或公務員名義', art: 1, gangOnly: true },
    { id: 'online', name: '網際網路等傳播工具對公眾散布', art: 3, gangOnly: true },
    { id: 'deepfake', name: '電腦合成不實影像、聲音', art: 4, gangOnly: true },
    { id: 'overseas', name: '境外設備對境內詐騙（條例第44條第1項第2款）', gangOnly: true, p12: true },
    { id: 'minor', name: '利用未滿18歲、滿80歲或外籍人士（條例第44條第1項第3款）', gangOnly: true, p2: true },
  ];
  const OPTS = [
    { id: 'deny', name: '被告否認（加辯解與反駁）' },
    { id: 'multi', name: '被害人2人以上（用附表）', def: true },
    { id: 'attempt', name: '未遂（警示未及提領、配合警方誘捕）' },
    { id: 'org', name: '參與犯罪組織（本案為最先繫屬）', gangOnly: true },
    { id: 'orgElse', name: '參與組織已另案起訴', gangOnly: true },
    { id: 'pubdoc', name: '交付偽造公文書（冒用公務員）', gangOnly: true },
    { id: 'forgery', name: '出示偽造工作證、收據', gangOnly: true },
    { id: 'priceAcct', name: '期約或收受對價（帳戶、門號）' },
    { id: 'recid', name: '累犯' },
    { id: 'confess', name: '偵查中自白（減刑提示）' },
    { id: 'gain', name: '有犯罪所得（沒收）' },
    { id: 'nogain', name: '未獲報酬（不聲請沒收）' },
    { id: 'seized', name: '扣案手機等犯罪工具（沒收）', gangOnly: true },
    { id: 'sentence', name: '具體求刑', gangOnly: true },
    { id: 'contin', name: '同一被害人多次交付（接續犯）', gangOnly: true },
  ];
  const ART43 = [
    { id: '', name: '未達或不適用' },
    { id: 'front', name: '前段' },
    { id: 'mid', name: '中段（僅115.1.23以後：1千萬元）' },
    { id: 'back', name: '後段（1億元）' },
  ];
  const REBUT = [
    { id: 'job', name: '應徵工作／對價', kinds: ['help'] },
    { id: 'loan', name: '辦理貸款', kinds: ['help', 'acct22'] },
    { id: 'lost', name: '遺失', kinds: ['help'] },
    { id: 'empty', name: '空帳戶（交付前餘額所剩無幾）', kinds: ['help'] },
    { id: 'phone', name: '行動電話門號', kinds: ['help'] },
    { id: 'trust', name: '車手、面交的信賴關係', kinds: ['gang', 'leader'] },
    { id: 'jobrunner', name: '辯稱應徵工作擔任外務、收款', kinds: ['gang'] },
  ];
  const NONPROS = [
    { id: 'lost', name: '遺失、遭盜用', kinds: ['help', 'acct22'] },
    { id: 'loan', name: '辦貸款受騙交付', kinds: ['help', 'acct22'] },
    { id: 'job', name: '求職受騙交付', kinds: ['help', 'acct22'] },
    { id: 'report', name: '察覺受騙即報案', kinds: ['help', 'acct22', 'gang', 'computer'] },
    { id: 'love', name: '交友、感情或投資受騙交付', kinds: ['help', 'acct22'] },
    { id: 'notempty', name: '未清空帳戶、自己也受損', kinds: ['help', 'acct22'], noPhone: true },
    { id: 'trade', name: '網拍、點數、虛擬貨幣交易被利用收款', kinds: ['help', 'acct22'], noPhone: true },
    { id: 'jobrunner', name: '應徵工作，依公司指示收款、提領', kinds: ['gang'] },
    { id: 'deceived', name: '投資、貸款、交友受騙而提領轉交', kinds: ['gang'] },
    { id: 'coin', name: '幣商正常交易', kinds: ['gang'], roles: ['coin'] },
    { id: 'weak', name: '高齡、身心障礙、涉世未深', kinds: ['help', 'acct22', 'gang', 'computer'] },
    { id: 'family', name: '親屬間信賴', kinds: ['help', 'acct22', 'gang'] },
    { id: 'nodraw', name: '款項未遭提領、密碼錯誤', kinds: ['help', 'acct22'], noPhone: true },
    { id: 'official', name: '遭假冒檢警詐騙而交付', kinds: ['help', 'acct22'] },
    { id: 'accomplice', name: '共犯供述無補強證據', kinds: ['gang'] },
    { id: 'ident', name: '指認有瑕疵、無法確認取款人（面交）', kinds: ['gang'], roles: ['face', 'coin'] },
    { id: 'ip', name: 'IP、網路遭盜用', kinds: ['computer', 'help'] },
    { id: 'sender', name: '寄簿人單純出租、出售帳戶（非因詐術交付）', kinds: ['gang'], roles: ['bookcourier'] },
    { id: 'flow', name: '提領紀錄、金流與被告連結不上', kinds: ['gang'], roles: ['account_withdraw', 'runner', 'runner_multi', 'collector'] },
    { id: 'cctv', name: '監視器無法辨識提領者', kinds: ['gang'], roles: ['account_withdraw', 'runner', 'runner_multi'] },
    { id: 'before', name: '加入前或非所屬機房之犯行', kinds: ['gang'], roles: ['caller', 'runner', 'runner_multi', 'collector'] },
    { id: 'nosummon', name: '未傳喚逕為不起訴', kinds: ['help', 'acct22', 'gang', 'leader', 'computer'] },
  ];
  const NP_RANK = {
    help: ['lost', 'loan', 'job', 'report', 'love', 'notempty', 'trade', 'weak', 'family', 'nodraw', 'official', 'ip'],
    acct22: ['lost', 'loan', 'job', 'report', 'love', 'notempty', 'trade', 'weak', 'family', 'nodraw', 'official'],
    gang: ['jobrunner', 'deceived', 'coin', 'report', 'weak', 'family', 'accomplice', 'ident', 'sender', 'flow', 'cctv', 'before'],
    computer: ['ip', 'weak', 'report'],
  };
  const METHODS = [
    { id: 'shop', name: '假網拍／解除分期', how: '詐欺集團成員假冒【網路賣家、銀行客服人員】撥打電話向被害人佯稱：【網購設定錯誤將重複扣款，須依指示操作解除】云云，致被害人陷於錯誤，依指示匯款。' },
    { id: 'invest', name: '假投資', how: '詐欺集團成員以LINE暱稱「【　】」向被害人佯稱：可下載「【　】」APP投資獲利云云，致被害人陷於錯誤，依指示匯款。' },
    { id: 'kin', name: '假親友借款', how: '詐欺集團成員假冒被害人之【親友】，以LINE暱稱「【　】」向被害人佯稱：【急需資金周轉】云云，致被害人陷於錯誤，依指示匯款。' },
    { id: 'job', name: '假求職', how: '詐欺集團成員以LINE暱稱「【　】」向被害人佯稱：【應徵工作須先繳納保證金】云云，致被害人陷於錯誤，依指示匯款。' },
    { id: 'police', name: '假冒檢警', how: '詐欺集團成員假冒【○○分局警員、○○地檢署檢察官】撥打電話向被害人佯稱：【涉嫌洗錢案件，須將款項交由專人監管】云云，致被害人陷於錯誤，依指示匯款。' },
    { id: 'game', name: '遊戲點數', how: '詐欺集團成員以LINE暱稱「【　】」向被害人佯稱：【　】云云，致被害人陷於錯誤，依指示購買遊戲點數並告知序號。' },
    { id: 'homework', name: '假家庭代工', how: '詐欺集團成員以LINE暱稱「【　】」向被害人佯稱：【應徵家庭代工須提供金融卡】云云，致被害人陷於錯誤，依指示匯款。' },
    { id: 'loan', name: '假貸款', how: '詐欺集團成員以LINE暱稱「【　】」向被害人佯稱：【可代辦貸款，須先繳納手續費】云云，致被害人陷於錯誤，依指示匯款。' },
    { id: 'love', name: '感情詐騙', how: '詐欺集團成員以交友軟體暱稱「【　】」與被害人交往，佯稱：【　】云云，致被害人陷於錯誤，依指示匯款。' },
    { id: 'coin', name: '假幣商（投資須以USDT儲值）', how: '詐欺集團成員以LINE暱稱「【　】」向被害人佯稱：【投資平台須以USDT儲值，可介紹幣商購買】云云，致被害人陷於錯誤，依指示以現金購買虛擬貨幣。' },
    { id: 'other', name: '其他（自行填寫）', how: '詐欺集團成員以LINE暱稱「【　】」向被害人佯稱：【　】云云，致被害人陷於錯誤，依指示匯款。' },
  ];
  const METHOD_BY_ROLE = {
    help_account: ['shop', 'invest', 'kin', 'loan', 'job', 'love', 'police', 'game', 'other'],
    account22: ['shop', 'invest', 'kin', 'loan', 'job', 'love', 'police', 'game', 'other'],
    help_phone: ['kin', 'game', 'shop', 'invest', 'police', 'love', 'other'],
    account_withdraw: ['shop', 'invest', 'kin', 'loan', 'job', 'love', 'police', 'other'],
    runner: ['invest', 'job', 'shop', 'kin', 'police', 'loan', 'love', 'other'],
    runner_multi: ['invest', 'job', 'shop', 'kin', 'police', 'loan', 'love', 'other'],
    face: ['invest', 'job', 'police', 'kin', 'love', 'other'],
    collector: ['invest', 'police', 'job', 'shop', 'kin', 'other'],
    bookcourier: ['homework', 'loan', 'job', 'other'],
    coin: ['coin', 'invest', 'other'],
    caller: ['police', 'shop', 'invest', 'kin', 'job', 'other'],
    recruiter: ['invest', 'job', 'shop', 'police', 'kin', 'other'],
    leader: ['police', 'shop', 'job', 'invest', 'kin', 'other'],
    computer: [],
  };
  const methodOf = (s) => { const l = METHOD_BY_ROLE[s.role] || []; return l.includes(s.method) ? s.method : l[0] || 'other'; };
  const has = (s, k) => !!(s.opts && s.opts[k]);
  const aggrOn = (s) => AGGR.filter((a) => s.aggr && s.aggr[a.id] && validAggr(s, a));
  function validAggr(s, a) {
    const r = role(s);
    if (a.gangOnly && !(r.kind === 'gang' || r.kind === 'leader')) return false;
    if (a.p2 && s.period !== 'P2') return false;
    if (a.p12 && s.period === 'P0') return false;
    return true;
  }
  const role = (s) => ROLES.find((r) => r.id === s.role) || ROLES[0];
  const isGang = (s) => ['gang', 'leader'].includes(role(s).kind);
  const pre = (s) => (s.period === 'P1' ? '修正前' : '');
  const useArt44 = (s) => isGang(s) && s.period !== 'P0' && !has(s, 'attempt') && aggrOn(s).length > 0;
  const useArt43 = (s) => isGang(s) && s.period !== 'P0' && !has(s, 'attempt') && !!s.art43;
  const P = (s) => s._P || (s._P = PR.people(s));
  const vic = (s) => '如附表所示被害人';
  const vicObj = (s) => '其';
  const vicFirst = (s) => '如附表所示被害人';
  const nvTxt = (s) => (P(s).given ? String(P(s).nv) : B);
  const amtOf = (s, i) => { const a = Math.round(+((s.amts || [])[i]) || 0); return a > 0 ? (a % 10000 ? a.toLocaleString('en-US') + '元' : a / 10000 + '萬元') : ''; };
  const rule = (s) => s._F || (s._F = PR.decide({ kind: role(s).kind, nd: P(s).nd, nv: P(s).nv, sued: P(s).sued.length }));
  const launder = (s) => role(s).id !== 'bookcourier' || has(s, 'bookMoney');
  const bk21 = (s) => role(s).id === 'bookcourier' && !launder(s) && s.period !== 'P0';
  const acctN = (s) => s.accounts || 1;
  function acctPhrase(s) {
    const n = acctN(s);
    if (n === 1) return `${B}銀行帳號${B}號帳戶（下稱本案帳戶）`;
    if (n === 2) return `${B}銀行帳號${B}號帳戶（下稱${B}帳戶）及${B}銀行帳號${B}號帳戶（下稱${B}帳戶）（下合稱本案帳戶）`;
    return `如附表一所示${d('3')}個帳戶（下合稱本案帳戶）`;
  }
  function aggrName(s) {
    const on = aggrOn(s).filter((a) => a.art);
    const parts = [];
    if (on.find((a) => a.id === 'official')) parts.push('冒用' + d('政府機關及公務員') + '名義');
    if (on.find((a) => a.id === 'online')) parts.push('以網際網路對公眾散布');
    if (on.find((a) => a.id === 'deepfake')) parts.push('以電腦合成不實影像、聲音');
    return parts.join('、');
  }
  function crimeName(s) {
    const n = aggrName(s);
    const att = has(s, 'attempt') ? '未遂' : '';
    if (!n) return '三人以上共同犯詐欺取財' + att;
    return '三人以上共同' + n + (/名義$/.test(n) ? '犯' : '而犯') + '詐欺取財' + att;
  }
  function art339_4(s) {
    const arts = [2].concat(aggrOn(s).filter((a) => a.art).map((a) => a.art)).sort((a, b) => a - b);
    const k = arts.map((a) => '第' + a + '款').join('、');
    return has(s, 'attempt') ? `刑法第339條之4第2項、第1項${k}` : `刑法第339條之4第1項${k}`;
  }
  function art44Items(s) {
    const items = [];
    if (aggrOn(s).some((a) => a.art)) items.push(1);
    if (aggrOn(s).some((a) => a.id === 'overseas')) items.push(2);
    if (aggrOn(s).some((a) => a.id === 'minor')) items.push(3);
    return items;
  }
  function launderLaw(s, help) {
    const h = help ? '刑法第30條第1項前段、' : '';
    const att = has(s, 'attempt');
    if (s.period === 'P0' && s.doc !== 'nonpros') {
      const o = att ? ['修正前洗錢防制法第14條第2項、第1項', '洗錢防制法第19條第2項、第1項後段'] : ['修正前洗錢防制法第14條第1項', '洗錢防制法第19條第1項後段'];
      if (!help) o.reverse();
      return `${h}｛${o.join('／')}｝之${help ? '幫助' : ''}洗錢${att ? '未遂' : ''}`;
    }
    return att
      ? `${h}洗錢防制法第19條第2項、第1項後段之${help ? '幫助' : ''}洗錢未遂`
      : `${h}洗錢防制法第19條第1項後段之${help ? '幫助' : ''}洗錢`;
  }
  function knowSentence(s) {
    const on = aggrOn(s);
    if (!on.length) return '';
    const bits = [];
    if (on.find((a) => a.id === 'official')) bits.push('假冒' + d('警察、檢察官') + '名義');
    if (on.find((a) => a.id === 'online')) bits.push('在' + d('臉書') + '刊登' + d('投資') + '廣告對公眾散布');
    if (on.find((a) => a.id === 'deepfake')) bits.push('以電腦合成之' + d('名人') + '影像、聲音');
    if (on.find((a) => a.id === 'overseas')) bits.push('在' + d('境外') + '設置機房');
    let t = bits.length ? `${DT}並知悉本案詐欺集團係以${bits.join('、')}之方式對外詐騙` : '';
    if (on.find((a) => a.id === 'minor')) t += (t ? '，並' : DT + '並') + `明知共同實施之${d(P(s).acc)}為${d('未滿18歲之人')}`;
    return t ? t + '。' : '';
  }
  function joinPara(s, job) {
    const org = has(s, 'org') ? '基於參與犯罪組織之犯意，' : '';
    const orgElse = has(s, 'orgElse') && !has(s, 'org') ? `（涉犯參與犯罪組織部分，業經${B}檢察官以${B}提起公訴，非本件起訴範圍）` : '';
    return `${DT}${org}於民國${B}起，加入真實姓名年籍不詳、${d('Telegram')}暱稱「${B}」、「${B}」等成年人所組成三人以上、以實施詐術為手段，具有持續性、牟利性之有結構性詐欺犯罪組織（下稱本案詐欺集團）${orgElse}，擔任${job}，約定可獲得${d(rewardOf(s))}之報酬。` + knowSentence(s);
  }
  function rewardOf(s) {
    const id = role(s).id;
    if (['face', 'coin', 'collector'].includes(id)) return '收取金額1%';
    if (id === 'bookcourier') return '每領取1件包裹【　】元';
    if (['caller', 'recruiter'].includes(id)) return '【　】';
    return '提領金額1%';
  }
  function priorPara(s) {
    return has(s, 'recid') ? `${DT}前因${B}案件，經${B}以${B}判處有期徒刑${B}確定，於民國${B}執行完畢。詎猶不知悔改，` : '';
  }
  function gangCommon(s, deliver, tail) {
    const n = crimeName(s).replace(/未遂$/, '');
    const L = launder(s) ? '及洗錢' : bk21(s) ? '及無正當理由以詐術收集他人金融帳戶' : '';
    const v = `${vic(s)}，致${vicObj(s)}陷於錯誤，於如附表所示之時間，`;
    const how = '於如附表所示之詐騙時間，以如附表所示之詐欺手法，詐騙';
    const end = launder(s) && !has(s, 'attempt') ? '，以此方式製造金流斷點，隱匿詐欺犯罪所得之去向及所在。' : '。';
    return `${DT}即與「${B}」、「${B}」及本案詐欺集團其他成年成員，共同意圖為自己不法之所有，基於${n}${L}之犯意聯絡，先由本案詐欺集團不詳成員${how}${v}${deliver}，${tail}${end}`;
  }
  function caught(s) {
    if (has(s, 'attempt')) return '';
    return `嗣${vic(s)}發覺受騙，報警處理，始循線查悉上情。`;
  }
  function attemptTail(s) {
    return `嗣${vicFirst(s)}察覺有異報警，配合警方假意交付，${DT}於民國${B}到場收款時，當場為警逮捕而未遂。`;
  }
  function facts(s) {
    const out0 = facts0(s);
    const prior = priorPara(s);
    if (prior) out0.paras = out0.paras.map((x) => (x.startsWith(prior + DT) ? prior + x.slice(prior.length + DT.length) : x));
    return out0;
  }
  function facts0(s) {
    const r = role(s);
    const out = [];
    const prior = priorPara(s);
    if (r.kind === 'help' && !r.phone) {
      const price = has(s, 'priceAcct') ? `以新臺幣（下同）${B}元之代價，` : '';
      out.push(prior + `${DT}可預見將金融帳戶資料交付他人使用，可能幫助他人從事詐欺取財犯罪，並作為收受、提領詐欺犯罪所得之工具，致使被害人及警方追查無門，竟仍不違背其本意，基於幫助詐欺取財及幫助洗錢之不確定故意，於民國${B}，在${B}，以${d('交貨便寄送')}之方式，${price}將其所申設之${acctPhrase(s)}之${d('提款卡及密碼')}，交付予真實姓名年籍不詳、${d('LINE')}暱稱「${B}」之人使用，而容任他人以之作為詐欺取財及洗錢之犯罪工具。嗣該人取得上開帳戶資料後，即與其所屬詐欺集團成員共同意圖為自己不法之所有，基於詐欺取財及洗錢之犯意聯絡，於如附表所示之詐騙時間，以如附表所示之詐欺手法，詐騙${vic(s)}，致${vicObj(s)}陷於錯誤，於如附表所示之時間，將如附表所示之金額匯入如附表所示之帳戶，` + (has(s, 'attempt') ? '因該帳戶旋經列為警示帳戶而未及提領，致未生隱匿詐欺犯罪所得去向之結果而未遂。' + `嗣${vic(s)}發覺受騙，報警處理，始循線查悉上情。` : '旋遭提領一空，以此方式製造金流斷點，隱匿詐欺犯罪所得之去向及所在。') + caught(s));
      out.push('※交付時間不明：改「於民國【　】（即如附表編號1所示被害人受騙匯款之最初時間）前之某日」。附表依詐騙時間排序，編號1就是最早的。');
      if (has(s, 'priceAcct') || acctN(s) >= 3) out.push('※期約對價、交付3個以上帳戶的事實照寫，論罪不另論洗錢防制法第22條，並寫「不另論」一句。');
    } else if (r.phone) {
      const price = has(s, 'priceAcct') ? `以新臺幣（下同）${B}元為對價，` : '';
      out.push(prior + `${DT}依其智識程度及生活經驗，可預見將自己申辦之行動電話門號提供他人使用，可能因此幫助他人從事詐欺行為，並致使被害人及警方難以追查，竟仍不違背其本意，基於幫助詐欺取財之不確定故意，於民國${B}，在${B}，${price}將其所申設之行動電話門號${B}號（下稱本案門號）SIM卡交付予真實姓名年籍不詳、自稱「${B}」之人使用。嗣該人取得本案門號後，即與其所屬詐欺集團成員共同意圖為自己不法之所有，基於詐欺取財之犯意聯絡，以本案門號${d('註冊通訊軟體LINE帳號')}，於如附表所示之詐騙時間，以如附表所示之詐欺手法，詐騙${vic(s)}，致${vicObj(s)}陷於錯誤，於如附表所示之時間，將如附表所示之金額匯入如附表所示之帳戶。` + caught(s));
    } else if (r.kind === 'acct22') {
      const t = has(s, 'priceAcct') ? '期約對價而交付' : '交付合計3個以上';
      const price = has(s, 'priceAcct') ? `以新臺幣（下同）${B}元之代價，` : '';
      out.push(prior + `${DT}明知無正當理由，不得${has(s, 'priceAcct') ? '期約或收受對價而交付' : '交付合計3個以上'}金融帳戶予他人使用，竟基於無正當理由${t}帳戶之犯意，於民國${B}，在${B}，${price}將其所申設之${acctPhrase(s)}之${d('提款卡及密碼')}，交付予真實姓名年籍不詳、${d('LINE')}暱稱「${B}」之人使用。嗣該人所屬詐欺集團成員取得上開帳戶後，於如附表所示之詐騙時間，以如附表所示之詐欺手法，詐騙${vic(s)}，致${vicObj(s)}陷於錯誤，將如附表所示之金額匯入上開帳戶。` + caught(s));
      out.push('※無證據證明被告有幫助詐欺、幫助洗錢之不確定故意時才用本類；第3項第1款＝期約或收受對價，第2款＝交付合計3個以上，第3款＝經裁處告誡後5年內再犯。');
    } else if (r.kind === 'computer') {
      out.push(prior + `${DT}${d('與「【　】」')}意圖為自己不法之所有，基於以不正方法將虛偽資料或不正指令輸入電腦或其相關設備，製作財產權得喪紀錄而取得他人財產之犯意，於民國${B}，在${B}，利用${B}之${d('系統漏洞')}，以如附表所示之行為手法，${B}，致${vic(s)}受有如附表所示之損害。` + caught(s));
      out.push('※罪名依實際態樣：取得財產＝刑法第339條之3第1項；取得財產上不法利益＝同條第2項。');
    } else if (r.kind === 'leader') {
      out.push(prior + `${DT}於民國${B}起，｛指揮／主持／操縱／發起｝由其與「${B}」等成年人所組成三人以上、以實施詐術為手段，具有持續性、牟利性之有結構性詐欺犯罪組織（下稱本案詐欺集團），負責${d('招募並指揮車手提領詐欺款項、分配報酬')}。` + knowSentence(s) + gangCommon(s, '將如附表所示之金額匯入如附表所示之帳戶', `再由${DT}指揮車手${d(P(s).acc)}於如附表所示之提領時間、地點，提領如附表所示之金額後，層轉予${B}`) + caught(s));
    } else {
      const map = {
        account_withdraw: [
          joinPara(s, '提供帳戶並提領款項之車手') + `${DT}並將其所申設之${acctPhrase(s)}提供予本案詐欺集團使用。`,
          '將如附表所示之金額匯入本案帳戶',
          `再由${DT}依「${B}」之指示，｛於如附表所示之提領時間、地點，以自動櫃員機提領／於如附表所示之提領時間，前往${B}銀行${B}分行臨櫃提領｝如附表所示之金額後，轉交予${d('真實姓名年籍不詳之收水成員')}`,
        ],
        runner: [
          joinPara(s, '提領詐欺款項之車手'),
          '將如附表所示之金額匯入如附表所示之帳戶',
          `再由${DT}依「${B}」之指示，｛持如附表所示帳戶之提款卡，於如附表所示之提領時間、地點，以自動櫃員機提領／於如附表所示之提領時間，前往${B}銀行${B}分行臨櫃提領｝如附表所示之金額後，轉交予${d('真實姓名年籍不詳之收水成員')}`,
        ],
        runner_multi: [
          joinPara(s, '提領詐欺款項之車手'),
          '將如附表所示之金額匯入如附表所示之第一層帳戶',
          `該款項經本案詐欺集團成員層轉至如附表所示之第二層以下帳戶後，再由${DT}依「${B}」之指示，持如附表所示帳戶之提款卡，於如附表所示之提領時間、地點，提領如附表所示之金額後，轉交予${d('真實姓名年籍不詳之收水成員')}`,
        ],
        face: [
          joinPara(s, '向被害人收取現金之面交車手'),
          '同意交付現金',
          `再由${DT}依「${B}」之指示，` + (has(s, 'forgery') ? `列印本案詐欺集團偽造之「${B}」工作證及蓋有偽造「${B}」印文之收據，於如附表所示之面交時間、地點，出示上開偽造工作證，並交付偽造之收據而行使之，足以生損害於${B}及被害人，` : '於如附表所示之面交時間、地點，') + `向被害人收取如附表所示之現金後，轉交予${d('真實姓名年籍不詳之收水成員')}`,
        ],
        collector: [
          joinPara(s, '向車手收取款項後層轉上手之收水'),
          '將如附表所示之金額匯入如附表所示之帳戶',
          `再由${d('車手' + P(s).acc)}提領如附表所示之款項後，${DT}依「${B}」之指示，於如附表所示之收水時間、地點，向${d(P(s).acc)}收取上開款項，再轉交予${B}`,
        ],
        bookcourier: [
          joinPara(s, '領取裝有被害人金融卡包裹之取簿手'),
          '將其所有如附表所示之金融卡寄至指定之超商門市',
          `再由${DT}依「${B}」之指示，於如附表所示之領取時間、地點領取上開包裹後，轉交予${B}，供本案詐欺集團作為人頭帳戶使用`,
        ],
        coin: [
          joinPara(s, '佯為虛擬貨幣幣商向被害人收取現金之車手'),
          '同意以現金購買虛擬貨幣',
          `再由${DT}依「${B}」之指示，佯為幣商，於如附表所示之面交時間、地點，以出售虛擬貨幣為名，向被害人收取如附表所示之現金，並由本案詐欺集團成員將虛擬貨幣轉入本案詐欺集團實際控制之錢包，使被害人誤信已購得虛擬貨幣，再將所收現金轉交予${B}`,
        ],
        caller: [
          joinPara(s, `在${d('境外')}機房撥打電話施用詐術之第${d('一')}線話務手`),
          '將如附表所示之金額匯入如附表所示之帳戶',
          `其中${DT}係${d('假冒客服人員')}撥打電話施用詐術之人，款項再由本案詐欺集團其他成員提領、層轉`,
        ],
        recruiter: [
          joinPara(s, '招募車手之招募者'),
          '將如附表所示之金額匯入如附表所示之帳戶',
          `${DT}並於民國${B}招募${d(P(s).acc)}加入本案詐欺集團擔任車手，由${d(P(s).acc)}於如附表所示之提領時間、地點，提領如附表所示之金額後，層轉予${B}`,
        ],
      };
      const m = map[r.id];
      let tail = m[2];
      if (has(s, 'attempt') && cashRole(s)) {
        const who = vicFirst(s);
        const who2 = '其';
        const coin = r.id === 'coin';
        const forg = r.id === 'face' && has(s, 'forgery') ? `列印本案詐欺集團偽造之「${B}」工作證及蓋有偽造「${B}」印文之收據，並` : '';
        out.push(prior + m[0] + `${DT}即與「${B}」、「${B}」及本案詐欺集團其他成年成員，共同意圖為自己不法之所有，基於${crimeName(s).replace(/未遂$/, '')}及洗錢之犯意聯絡，先由本案詐欺集團不詳成員於如附表所示之詐騙時間，以如附表所示之詐欺手法，詐騙${who}，${who2}察覺有異，報警處理而未陷於錯誤，並配合警方假意${coin ? '以現金購買虛擬貨幣' : '交付現金'}。嗣${DT}依「${B}」之指示，${forg}於民國${B}，前往${B}，${forg ? '出示上開偽造工作證、交付偽造收據而行使之，足以生損害於' + B + '，並' : ''}${coin ? '佯為幣商' : ''}欲向被害人收取${B}元現金時，當場為埋伏員警逮捕而未遂。`);
      } else {
        out.push(prior + m[0] + gangCommon(s, m[1], tail) + caught(s));
      }
      if (r.id === 'bookcourier') out.push(bk21(s) ? '※只取得金融卡、沒有金流時，不論一般洗錢（洗錢防制法第19條），改論同法第21條第1項第5款；被害人另遭詐騙匯款的，改用車手類。' : '※只取得金融卡、沒有金流時，不論一般洗錢（「及洗錢」與最後一句已拿掉）。被害人另遭詐騙匯款的，改用車手類。');
      if (aggrOn(s).length) out.push('※加重只有部分被害人有時，在「先由本案詐欺集團不詳成員」後加「就如附表編號【　】部分」，論罪也分編號寫。查不出被告知道加重情狀，就拿掉「被告並知悉…」並取消加重。');
      if (has(s, 'org')) out.push('※參與犯罪組織只在參與後最先繫屬的案件論，並只與附表編號1（本案最早一筆）想像競合；先查刑案資料查註紀錄表。');
    }
    const pp = P(s);
    let caseBy;
    if (!pp.sued.length) caseBy = `案經${B}報告偵辦。`;
    else if (pp.sued.length > 5) caseBy = `案經如附表${pp.sued.length === pp.nv ? '' : '編號' + pp.sued.map((v) => v.no).join('、')}所示之告訴人訴由${B}報告偵辦。`;
    else caseBy = `案經${pp.sued.map((v) => v.name).join('、')}訴由${B}報告偵辦。`;
    if (pp.nd > 1 && ['help', 'acct22'].includes(r.kind)) out.push('※被告2人以上各自提供帳戶：各論幫助犯，不論共同正犯；交付時間、地點、帳戶請分別敘述。');
    return { paras: out, caseBy, caseNote: '※告訴人分屬不同警察機關時逐一寫「訴由」；未提告的被害人不列在案經（另有移送、報告機關時寫「暨【　】報告偵辦」）。' };
  }
  function evidenceRows(s) {
    const r = role(s);
    const rows = [];
    const deny = has(s, 'deny');
    P(s).defs.forEach((nm) => rows.push(deny ? [`被告${nm}於警詢及偵查中之供述`, `坦承${B}部分，否認${B}部分。`] : [`被告${nm}於警詢及偵查中之自白`, '坦承全部犯罪事實。']));
    const vrow = (v) => { const name = v.name, who = v.label, no = String(v.no), lead = v.sue ? '證人即告訴人' : '被害人'; return [
      `${lead}${name}於警詢時之${v.sue ? '指訴' : '指述'}、${who}${name}提出之${d(cashRole(s) ? 'LINE對話紀錄截圖、收據翻拍照片' : r.id === 'bookcourier' ? 'LINE對話紀錄截圖、交貨便寄件資料' : 'LINE對話紀錄截圖、網路轉帳交易明細')}、${d(cashRole(s) || r.id === 'bookcourier' ? '內政部警政署反詐騙諮詢專線紀錄表、受理各類案件紀錄表' : '內政部警政署反詐騙諮詢專線紀錄表、受理詐騙帳戶通報警示簡便格式表')}`,
      has(s, 'attempt') && cashRole(s) ? `證明${who}${name}遭以如附表編號${no}所示方式詐騙後察覺有異，配合警方假意交付，被告到場收款時為警查獲之事實。` : `證明${who}${name}遭以如附表編號${no}所示方式詐騙，於如附表編號${no}所示時間，${cashRole(s) ? '交付' : r.id === 'bookcourier' ? '寄出' : '匯款'}如附表編號${no}所示${r.id === 'bookcourier' ? '物品' : '金額'}之事實。`,
    ]; };
    P(s).vics.forEach((v) => rows.push(vrow(v)));
    if (r.acct || r.acctOther) rows.push([`${r.acct ? '本案帳戶' : '如附表所示帳戶'}之開戶基本資料及交易明細`, `證明如附表所示款項匯入${r.acct ? '本案帳戶' : '如附表所示帳戶'}${has(s, 'attempt') ? '' : '，旋遭提領、轉匯'}之事實。`]);
    if (r.phone) rows.push(['本案門號之通聯調閱查詢結果、LINE帳號調閱資料', '證明本案門號遭用以註冊詐騙所用LINE帳號、撥打電話予被害人之事實。']);
    const roleEv = {
      account_withdraw: ['提款監視器畫面、自動櫃員機交易明細', '證明被告提領如附表所示款項之事實。'],
      runner: ['提款監視器畫面、自動櫃員機交易明細', '證明被告提領如附表所示款項之事實。'],
      runner_multi: ['各層帳戶交易明細、提款監視器畫面', '證明款項層轉至如附表所示帳戶後，由被告提領之事實。'],
      face: ['監視器畫面、扣押筆錄、扣押物品目錄表' + (has(s, 'forgery') ? '、偽造工作證及收據照片' : ''), '證明被告於如附表所示時間、地點向被害人收取款項' + (has(s, 'forgery') ? '並出示偽造工作證、交付偽造收據' : '') + '之事實。'],
      collector: [`監視器畫面、車手${P(s).acc}之供述`, '證明被告向車手收取款項後層轉上手之事實。'],
      bookcourier: ['超商貨態查詢資料、監視器畫面、包裹照片', '證明被告於如附表所示時間、地點領取被害人寄出之包裹之事實。'],
      coin: ['對話紀錄、虛擬錢包截圖、監視器畫面', '證明被告佯為幣商收取現金，虛擬貨幣轉入集團控制錢包之事實。'],
      caller: ['機房搜索扣押筆錄、扣案手機及話術本照片、入出境紀錄', '證明被告在機房擔任話務之事實。'],
      recruiter: ['被告與車手之對話紀錄、車手之供述', '證明被告招募車手加入本案詐欺集團之事實。'],
      leader: ['通訊監察譯文、扣案帳冊、車手之供述', '證明被告指揮車手提領、分配報酬之事實。'],
      computer: ['系統交易紀錄、IP位址調閱資料', '證明被告以不正方法輸入電腦取得財產之事實。'],
    }[r.id];
    if (roleEv) rows.push(roleEv);
    if (has(s, 'seized')) rows.push(['搜索扣押筆錄、扣押物品目錄表、扣案手機翻拍照片', '證明扣案手機為供本案犯罪所用之物之事實。']);
    if (has(s, 'org')) rows.push(['刑案資料查註紀錄表', '證明本案為被告參與本案詐欺集團後最先繫屬之案件之事實。']);
    if (has(s, 'recid')) rows.push([`刑案資料查註紀錄表、${B}判決`, '證明被告構成累犯並應加重其刑之事實。']);
    if (r.kind === 'help' && deny) rows.push([`前案${B}起訴書、判決`, '證明被告前因提供帳戶經起訴，交付本案帳戶時已可預見之事實。']);
    return rows.map((x, i) => [String(i + 1)].concat(x));
  }
  function cashRole(s) { return ['face', 'coin'].includes(role(s).id); }
  const REBUT_TEXT = {
    job: '苟見不詳人士向他人蒐集金融帳戶使用，甚至以他人單純提供金融帳戶，作為工作內容及給付薪資之條件，自屬可疑。正常求職僅需提供帳號供薪資轉入，無須交付提款卡及密碼；被告竟«以每個帳戶【　】元之代價，»將帳戶交付素未謀面之人，不用付出任何勞力即可取得報酬，其對於對方將以帳戶從事詐欺取財犯罪乙事，主觀上應有預見而不違背其本意，所辯求職云云，不足採信。',
    loan: '依一般人之日常生活經驗，無論自行或委請他人向金融機構申辦貸款，均須提出申請書及在職、財力證明，經金融機構徵信審核後始撥款；縱須提供撥款帳戶，亦僅須告知金融機構名稱、戶名、帳號即可，無須交付提款卡，更無須告知密碼。被告於貸款程序未完成前，即將本案帳戶之提款卡及密碼交付素不相識之人，與一般辦理貸款之流程顯然不符，所辯不足採信。',
    lost: '金融帳戶資料攸關個人財產及信用，一般人均不會將提款卡及密碼放置一處；且詐欺集團以他人帳戶供作款項出入之用，必先確保帳戶所有人不會掛失、凍結，衡情絕無甘冒使用拾得帳戶而無法順利提領之風險之理。被告於發現遺失後既未即時報警，亦未向銀行辦理掛失，所辯遺失云云，實屬卸責之詞。',
    empty: '本案帳戶於被告交付前，餘額僅剩【　】元，所剩無幾而屬「空帳戶」，與犯罪行為人於提供帳戶前，先將其內存款提領殆盡或提供餘額不多之帳戶之犯罪常情相符，顯見被告係確保自己並無損失之虞後，即枉顧他人遭詐騙失財之高度風險而交出帳戶。',
    phone: '我國行動電話門號之申辦並無特殊資格限制，凡有正當目的使用者均可自行申辦，無借用他人門號之必要；且門號為個人對外聯絡之重要工具，一旦有人向他人蒐集門號使用，依社會通常認知，極有可能係欲利用人頭門號掩飾不法犯行。被告與對方並無信賴關係，竟仍將本案門號交付他人使用，對於門號可能遭持以從事詐欺犯罪之結果，並不違背其本意。',
    trust: '詐欺集團必然係在確保車手能依指示收取款項、取得被害人信賴並將款項繳回之情形下，始會將詐得款項交由特定車手前往收取；如使用對騙術毫無所知之第三人，該人隨時可能報警或侵吞款項，顯著提高犯行失敗之風險。被告受不知真實姓名之「【　】」指示收取鉅款，僅需出面收款即能獲取高額報酬，自難諉為不知係詐欺犯罪所得。',
    jobrunner: '被告自稱應徵工作，然其對所謂公司之名稱、地址、負責人均一無所知，工作內容僅係依通訊軟體指示提領或收取現金後轉交他人，即可獲取顯不相當之報酬，與一般正常工作之常情顯然有違，被告對其所收取者係詐欺犯罪所得，主觀上自有預見。',
  };
  function lawPara(s) {
    const r = role(s);
    const out = [];
    const multi = has(s, 'multi');
    if (r.kind === 'help' && !r.phone) {
      const L = launderLaw(s, true);
      const att = has(s, 'attempt');
      out.push(`核被告所為，係犯刑法第30條第1項前段、第339條第1項之幫助詐欺取財，及${L}等罪嫌。` +
        (multi
          ? `被告以一提供帳戶之行為，幫助他人詐騙如附表所示被害人並${att ? '著手' : '遂行'}洗錢，係以一行為同時觸犯數幫助詐欺取財罪及數幫助洗錢${att ? '未遂' : ''}罪，為想像競合犯，請依刑法第55條規定，從一重之幫助洗錢${att ? '未遂' : ''}罪處斷。`
          : `被告以一行為同時觸犯上開2罪名，為想像競合犯，請依刑法第55條規定，從一重之幫助洗錢${att ? '未遂' : ''}罪處斷。`) +
        '被告係幫助犯，請審酌依刑法第30條第2項規定，按正犯之刑減輕之。' +
        (att ? '被告所犯幫助洗錢部分已著手而不遂，為未遂犯，請依刑法第25條第2項規定減輕其刑。' : '') +
        (has(s, 'priceAcct') || acctN(s) >= 3 ? `至被告${has(s, 'priceAcct') ? '期約對價' : '交付3個以上帳戶'}而無正當理由提供帳戶部分，因已論以幫助洗錢罪，不另論洗錢防制法第22條第3項之罪。` : ''));
    } else if (r.phone) {
      out.push('核被告所為，係犯刑法第30條第1項前段、第339條第1項之幫助詐欺取財罪嫌。' + (multi ? '被告以一提供門號之行為，幫助他人詐騙如附表所示被害人，係以一行為觸犯數幫助詐欺取財罪，為想像競合犯，請依刑法第55條規定，從一重處斷。' : '') + '被告係幫助犯，請審酌依刑法第30條第2項規定，按正犯之刑減輕之。');
    } else if (r.kind === 'acct22') {
      out.push(`核被告所為，係犯${`洗錢防制法第22條第3項第${has(s, 'priceAcct') ? '1' : '2'}款、第1項`}之無正當理由${has(s, 'priceAcct') ? '期約對價而交付帳戶' : '交付合計3個以上帳戶'}罪嫌。`);
      if (s.period === 'P0') out.push('※112年6月16日以後、113年8月1日以前之行為原適用修正前第15條之2；113年8月2日只是條次變更為第22條、內容相同，非法律變更，直接適用現行第22條。112年6月15日以前之行為不罰。');
    } else if (r.kind === 'computer') {
      out.push(`核被告所為，係犯刑法第339條之3第${d('1')}項之非法以電腦相關設備製作不實財產權得喪紀錄取得他人財產${d('、洗錢防制法第19條第1項後段之洗錢')}等罪嫌。${rule(s).coComputer ? `被告${DT}間${d('及與「【　】」間')}，有犯意聯絡及行為分擔，請論以共同正犯。` : d('被告與「【　】」間，有犯意聯絡及行為分擔，請論以共同正犯。')}` + (multi ? '被告就如附表所示各被害人，各係以一行為同時觸犯上開2罪名，為想像競合犯，請依刑法第55條規定，各從一重之非法以電腦相關設備製作不實財產權得喪紀錄取得他人財產罪處斷。被告所犯上開' + nvTxt(s) + '罪，犯意各別，行為互殊，請予分論併罰。' : '被告以一行為同時觸犯上開2罪名，為想像競合犯，請依刑法第55條規定，從一重之非法以電腦相關設備製作不實財產權得喪紀錄取得他人財產罪處斷。'));
    } else {
      const lead = r.kind === 'leader';
      const groups = gangGroups(s);
      const cgroups = groups.length > 1 && groups.every((g) => g.main.text === groups[0].main.text) ? [Object.assign({}, groups[0], { nos: null, label: '' })] : groups;
      const many = cgroups.length > 1;
      const lead44 = lead && useArt44(s) && !groups.some((g) => g.is43);
      const orgItem = lead && !lead44
        ? { text: `組織犯罪防制條例第3條第1項前段之${d('指揮')}犯罪組織`, name: `${d('指揮')}犯罪組織`, r: [36, 120, 10000] }
        : has(s, 'org') ? { text: '組織犯罪防制條例第3條第1項後段之參與犯罪組織', name: '參與犯罪組織', r: [6, 60] } : null;
      const first = orgItem ? [orgItem] : [];
      const shared = [];
      if (launder(s)) shared.push({ text: launderLaw(s, false), name: '洗錢' + (has(s, 'attempt') ? '未遂' : '') });
      if (bk21(s)) shared.push({ text: '洗錢防制法第21條第1項第5款之無正當理由以詐術收集他人金融帳戶', name: '無正當理由以詐術收集他人金融帳戶', r: [0, 60, 3000] });
      const docs = [];
      if (r.id === 'face' && has(s, 'forgery')) docs.push({ text: '刑法第216條、第212條之行使偽造特種文書', name: '行使偽造特種文書' }, { text: '同法第216條、第210條之行使偽造私文書', name: '行使偽造私文書' });
      if (has(s, 'pubdoc')) docs.push({ text: '刑法第216條、第211條之行使偽造公文書', name: '行使偽造公文書' });
      const crimes = cgroups.map((g) => g.main.text + (many ? `（${g.label}部分）` : ''))
        .concat(lead ? first : [], shared, lead ? [] : first, docs).map((x) => (typeof x === 'string' ? x : x.text));
      const per = shared.concat(docs);
      let t = `核被告所為，係犯${crimes.join('、')}${crimes.length > 1 ? '等' : ''}罪嫌。被告與「${B}」、「${B}」及本案詐欺集團其他成員間，有犯意聯絡及行為分擔，請論以共同正犯。`;
      if (lead44) t += `被告所為雖亦該當組織犯罪防制條例第3條第1項前段之${d('指揮')}犯罪組織罪，惟與${pre(s)}詐欺犯罪危害防制條例第44條第3項屬法條競合，應優先適用該條項，不另論以指揮犯罪組織罪。`;
      const g43 = groups.filter((g) => g.tier);
      g43.forEach((g) => { t += para43(s, g); });
      const sp = g43.filter((g) => g.main.special);
      if (sp.length) {
        const segs = [...new Set(sp.map((g) => SEG43[g.tier]))];
        t += `${pre(s)}詐欺犯罪危害防制條例第43條為刑法第339條之4之特別規定，依特別關係，` + (sp.length === 1 ? `${sp[0].label ? sp[0].label + '部分' : ''}應論以第43條${segs[0]}之罪。` : segs.length === 1 ? `上開部分均應論以第43條${segs[0]}之罪。` : sp.map((g) => `${g.label}部分應論以第43條${SEG43[g.tier]}之罪`).join('，') + '。');
      }
      const below = groups.filter((g) => !g.tier);
      if (multi && below.length && groups.some((g) => g.tier)) t += `${below.map((g) => g.label).join('、')}部分，被害人交付之財物未達同條例第43條所定數額，無該條之適用。`;
      let tie = groups.some((g) => g.main.tie);
      const heavy = (arr) => { const h = arr.reduce((a, b) => heavierOf(a, b)); if (h.tie) tie = true; return h; };
      if (!multi) {
        if (crimes.length > 1) t += `被告以一行為同時觸犯上開數罪名，為想像競合犯，請依刑法第55條規定，從一重之${heavy([cgroups[0].main].concat(first)).name}罪處斷。`;
      } else {
        const units = [];
        const restAll = P(s).given ? (P(s).nv === 2 ? '附表編號2' : '附表編號2至' + P(s).nv) : '附表編號2至' + B;
        cgroups.forEach((g, gi) => {
          const has1 = first.length && (g.nos ? g.nos.includes(1) : gi === cgroups.length - 1);
          if (has1) units.push({ label: '附表編號1', many: false, txt: many ? [g.main].concat(per, first).map((x) => x.name).join('、') + '罪' : '上開數罪名', n: 2 + per.length, H: heavy([g.main].concat(first)) });
          const rest = g.nos ? g.nos.filter((n) => !(has1 && n === 1)) : null;
          if (rest && !rest.length) return;
          const label = !has1 ? g.label : g.nos && many ? '附表編號' + noList(rest) : many ? g.label : restAll;
          units.push({ label, many: rest ? rest.length > 1 : many || !has1 || !(P(s).given && P(s).nv === 2), txt: [g.main].concat(per).map((x) => x.name).join('、') + '罪', n: 1 + per.length, H: g.main });
        });
        const U = units.filter((u) => u.n > 1);
        if (U.length) {
          const one = U.every((u) => u.H.name === U[0].H.name);
          const verdict = one ? `${U.some((u) => u.many) ? '各' : ''}從一重之${U[0].H.name}罪處斷` : U.map((u) => `就${u.label || '其餘被害人'}部分${u.many ? '各' : ''}從一重之${u.H.name}罪處斷`).join('，');
          t += `被告就${U.map((u) => (u.label ? u.label + '部分，' : '如附表所示各被害人，') + (u.many ? '各' : '') + '係以一行為同時觸犯' + u.txt).join('；就')}，${U.length > 1 ? '均' : ''}為想像競合犯，請依刑法第55條規定，${verdict}。`;
        }
        t += `被告所犯上開${nvTxt(s)}罪，犯意各別，行為互殊，請予分論併罰。`;
      }
      const dbl = r.id === 'bookcourier' ? ['寄出', '領取'] : cashRole(s) ? ['交付', '收款'] : ['匯款', '提領'];
      if (has(s, 'contin')) t += `被告就附表編號${multi ? B : '1'}所示被害人多次${dbl[0]}及多次${dbl[1]}部分，係於密切接近之時地侵害同一法益，各行為獨立性極為薄弱，屬接續犯，請論以一罪。`;
      if (r.id === 'face' && has(s, 'forgery')) t += '偽造印章、印文為偽造私文書之部分行為，偽造特種文書、私文書之低度行為，為行使之高度行為所吸收，均不另論罪。';
      if (has(s, 'attempt')) t += '被告已著手於犯罪之實行而不遂，為未遂犯，請依刑法第25條第2項規定，按既遂犯之刑減輕之。';
      out.push(t);
      if (role(s).id === 'bookcourier' && !launder(s) && s.period === 'P0') out.push('※112年6月16日以後之行為，另論洗錢防制法第21條第1項第5款之無正當理由以詐術收集他人金融帳戶罪，與三人以上共同詐欺取財罪想像競合（113年7月31日由第15條之1移列第21條，只是條次變更，適用裁判時法）；112年6月15日以前之行為不論；論第21條時，附錄法條加「洗錢防制法第21條」。');
      if (bk21(s) || (role(s).id === 'bookcourier' && !launder(s) && s.period === 'P0')) out.push('※金融卡已被用來收取被害款項時，改用車手類論洗錢，不另論第21條（第21條是尚無犯罪所得匯入時的截堵規定）。');
      if (s.period === 'P0' && aggrOn(s).length) out.push('※113年8月1日以前之行為：不寫詐欺犯罪危害防制條例第44條（不溯及，無須比較），只論刑法第339條之4第1項各款。');
      if (has(s, 'attempt') && aggrOn(s).length && s.period !== 'P0') out.push('※未遂不依條例第44條第1項論罪（最高法院115年度台上字第425號、第408號判決：第44條第1項僅適用於既遂）。');
      if (tie) out.push('※｛／｝內兩罪最重主刑、次重主刑（併科罰金）均相同（刑法第35條第3項），請擇一。');
      if (groups.some((g) => g.tier)) {
        if (lead) out.push('※指揮者：無第44條時，指揮犯罪組織罪（3年以上10年以下，得併科1億元）與第43條前段（3年以上10年以下，得併科3千萬元）最重主刑相同，依刑法第35條第3項比較併科罰金，指揮犯罪組織罪較重；有第44條時，第44條第3項與第43條、指揮犯罪組織罪均屬法條競合，法定刑相同時論第44條第3項。');
        out.push('※門檻以每一被害人計（同一人多筆合計，不同被害人不加總）；車手、收水只算有參與的金額。未遂不論第43條。');
        if (multi && !(s.cond && s.cond.victims)) out.push('※在「進階」逐一填入金額，會依每人金額自動分段（前段、中段、後段）寫論罪。');
      }
    }
    return out;
  }
  const SEG43 = { front: '前段', mid: '中段', back: '後段' };
  const amt43 = (s, t) => ({ front: s.period === 'P1' ? '500萬元' : '100萬元', mid: '1千萬元', back: '1億元' })[t];
  const name43 = (s, t) => crimeName(s).replace(/共同犯詐欺取財$/, '共同詐欺取財') + '且' + (s.period === 'P2' ? '使人交付之財物達' : '詐欺獲取之財物達') + amt43(s, t);
  const range43 = (s, t) => (t === 'back' ? (s.period === 'P1' ? [60, 144, 30000] : [84, 180, 30000]) : t === 'mid' ? [60, 144, 30000] : [36, 120, 3000]);
  function heavierOf(a, b) {
    if (a.r[1] !== b.r[1]) return a.r[1] > b.r[1] ? a : b;
    if (a.r[0] !== b.r[0]) return a.r[0] > b.r[0] ? a : b;
    if ((a.r[2] || 0) !== (b.r[2] || 0)) return (a.r[2] || 0) > (b.r[2] || 0) ? a : b;
    return { text: `｛${a.text}／${b.text}｝`, name: `｛${a.name}／${b.name}｝`, law: `｛${a.law}／${b.law}｝`, r: a.r, tie: true };
  }
  function gangMain(s, tier) {
    const lead = role(s).kind === 'leader';
    const a44 = useArt44(s);
    const items = art44Items(s).map((i) => '第' + i + '款').join('、');
    const cn = crimeName(s);
    const base = lead && a44
      ? { text: `${pre(s)}詐欺犯罪危害防制條例第44條第3項、第1項${items}之${d('指揮')}犯罪組織而犯${cn}`, name: `${d('指揮')}犯罪組織而犯${cn}`, r: [60, 144, 30000], law: '同條例第44條第3項' }
      : a44
        ? { text: `${pre(s)}詐欺犯罪危害防制條例第44條第1項${items}、${art339_4(s)}之${cn}`, name: cn, r: [18, 126], law: '同條例第44條第1項' }
        : { text: `${art339_4(s)}之${cn}`, name: cn, r: has(s, 'attempt') ? [6, 84] : [12, 84], law: art339_4(s) };
    if (!tier) return base;
    const seg = SEG43[tier];
    const x = { text: `${pre(s)}詐欺犯罪危害防制條例第43條${seg}之${name43(s, tier)}`, name: name43(s, tier), r: range43(s, tier), law: `第43條${seg}` };
    if (!a44) return Object.assign({ comp: base.law, is43: true, special: true }, x);
    const h = heavierOf(x, base);
    if (h.tie && lead && a44) return Object.assign({ comp: base.law, same: true }, base);
    return Object.assign({ comp: base.law, is43: h === x }, h);
  }
  const noList = (nos) => (nos.length > 2 && nos.every((n, i) => !i || n === nos[i - 1] + 1) ? `${nos[0]}至${nos[nos.length - 1]}` : nos.join('、'));
  function gangGroups(s) {
    const mk = (tier, label, nos, amts) => { const main = gangMain(s, tier); return { tier, label, nos, amts, main, is43: !!main.is43 }; };
    if (!useArt43(s)) return [mk('', '', null, null)];
    const V = s.cond && s.cond.victims;
    if (!has(s, 'multi')) return [mk(s.art43, '', null, V ? V.filter((v) => v.tier).map((v) => v.amt) : null)];
    if (!V) return [mk(s.art43, '附表編號' + B, null, null), mk('', '附表其餘編號', null, null)];
    const G = ['back', 'mid', 'front', ''].map((t) => V.filter((v) => (v.tier || '') === t)).filter((a) => a.length);
    if (G.length === 1) return [mk(G[0][0].tier || '', '', G[0].map((v) => v.no), G[0].map((v) => v.amt))];
    return G.map((a) => mk(a[0].tier || '', '附表編號' + noList(a.map((v) => v.no)), a.map((v) => v.no), a.map((v) => v.amt))).sort((x, y) => x.nos[0] - y.nos[0]);
  }
  function para43(s, g) {
    const seg = SEG43[g.tier];
    const amts = g.amts && g.amts.length && s.cond ? g.amts.map(s.cond.money) : null;
    const sum = has(s, 'contin') && !has(s, 'multi');
    const amtTxt = amts ? (amts.length > 1 ? '分別為' : sum ? '合計' : '為') + amts.join('、') : (sum ? '合計' : '為') + B + '萬元';
    const who = g.label ? `${g.label}部分，${g.nos && g.nos.length > 1 ? '各該' : '該'}被害人` : has(s, 'multi') ? '如附表所示各被害人' : '本件被害人';
    return `${who}受騙交付之財物${amtTxt}，已達${pre(s)}詐欺犯罪危害防制條例第43條${seg}所定${amt43(s, g.tier)}之數額，該當同條${seg}之罪${g.main.special ? '。' : `，與${g.main.comp}屬法條競合，${g.main.same ? '二者法定刑相同，同條例第44條第3項併予評價指揮犯罪組織之行為，應論以該條項之罪' : `依刑法第35條比較，以${g.main.law}較重，應論以該罪`}。`}`;
  }
  function periodParas(s) {
    const out = [];
    const r = role(s);
    if (s.period === 'P0' && (launder(s) && r.kind !== 'acct22' && !r.phone)) {
      out.push('被告行為後，洗錢防制法於113年7月31日修正公布，同年8月2日施行。修正前洗錢防制法第14條第1項規定：「有第2條各款所列洗錢行為者，處7年以下有期徒刑，併科新臺幣5百萬元以下罰金。」並受同條第3項不得科以超過其特定犯罪所定最重本刑之刑之限制；修正後洗錢防制法第19條第1項後段規定：「其洗錢之財物或財產上利益未達新臺幣1億元者，處6月以上5年以下有期徒刑，併科新臺幣5千萬元以下罰金。」經綜合比較結果，' + (r.kind === 'help' ? '以｛修正前／修正後｝之規定較有利於被告，依刑法第2條第1項｛前段／但書｝，應適用｛修正前洗錢防制法第14條第1項／修正後洗錢防制法第19條第1項後段｝之規定。' : '以｛修正後／修正前｝之規定較有利於被告，依刑法第2條第1項｛但書／前段｝，應適用｛修正後洗錢防制法第19條第1項後段／修正前洗錢防制法第14條第1項｝之規定。'));
      out.push('※比較結論沒有一定，預設依角色：幫助犯「修正前較有利」（舊法第14條第3項科刑上限5年、下限2月）；三人以上共同詐欺正犯「修正後較有利」（新法最重5年）。可在左邊擇一改；論罪的洗錢法條要跟結論一致。112年6月16日以前之行為另須納入自白減刑條文之修正。');
    }
    if (s.period === 'P1' && (useArt44(s) || useArt43(s) || (has(s, 'confess') && isGang(s)))) {
      out.push('被告行為後，詐欺犯罪危害防制條例部分條文於民國115年1月21日修正公布，同年月23日生效施行。修正後第43條將構成要件之金額自500萬元降為100萬元，第47條將「必減」改為「得減」，並增加須於偵查中首次自白之日起6個月內支付調解或和解全部金額之要件，比較新舊法結果，修正後之規定並未較有利於被告，依刑法第2條第1項前段，應整體適用修正前之規定。');
    }
    return out;
  }
  function extraParas(s) {
    const out = [];
    const r = role(s);
    if (has(s, 'confess') && isGang(s)) {
      if (s.period === 'P2' && has(s, 'attempt')) out.push('被告於偵查中自白，惟本案為未遂，依詐欺犯罪危害防制條例第47條修正理由，未遂不在該條適用範圍，請於量刑時依刑法第57條審酌被告犯後態度。');
      else if (s.period === 'P2') out.push(`被告於檢察官偵查中首次自白之日為${B}，如於歷次審判中均自白，並於該日起6個月內支付與被害人達成調解或和解之全部金額，請依詐欺犯罪危害防制條例第47條第1項減輕其刑。`, '※未經檢察官偵訊即起訴者，以起訴日視為首次自白之日。');
      else out.push(`被告於偵查中自白${has(s, 'gain') ? `，並自動繳交犯罪所得${B}元` : ''}，如於歷次審判中均自白，請依${s.period === 'P0' ? '刑法第2條第1項但書，適用' : ''}修正前詐欺犯罪危害防制條例第47條前段減輕其刑。`);
      if (launder(s)) out.push(`被告就洗錢部分雖符合${s.period === 'P0' ? '｛洗錢防制法第23條第3項／修正前洗錢防制法第16條第2項｝' : '洗錢防制法第23條第3項'}自白減刑規定，惟該罪屬想像競合之輕罪，請於量刑時併予審酌。`);
      if (launder(s) && s.period === 'P0') out.push(CONF16);
      if (bk21(s)) out.push('被告就無正當理由以詐術收集他人金融帳戶部分雖符合洗錢防制法第23條第3項自白減刑規定，惟該罪屬想像競合之輕罪，請於量刑時併予審酌。');
    } else if (has(s, 'confess')) {
      const p0 = s.period === 'P0' && r.kind === 'help' && !r.phone;
      const a22 = s.period === 'P0' && r.kind === 'acct22';
      out.push(`被告於偵查中自白，如於歷次審判中均自白${has(s, 'gain') ? '，並自動繳交全部所得財物' : ''}，請依${p0 || a22 ? '｛修正前洗錢防制法第16條第2項／洗錢防制法第23條第3項｝' : '洗錢防制法第23條第3項'}規定減輕其刑。`);
      if (p0) out.push(CONF16);
      if (a22) out.push(CONF22);
    }
    if (false) out.push('被告有如犯罪事實欄所載之論罪科刑及執行情形，有刑案資料查註紀錄表在卷可參，其於有期徒刑執行完畢後5年內，故意再犯本件有期徒刑以上之罪，為累犯，且前案與本案罪質相同，足見其刑罰反應力薄弱，請依刑法第47條第1項及司法院釋字第775號解釋意旨，加重其刑。');
    if (has(s, 'sentence') && isGang(s)) {
      const C = s.cond && s.cond.terms && s.cond.terms.length ? s.cond : null;
      const multi = has(s, 'multi');
      const same = C && C.terms.every((x) => x.term === C.terms[0].term);
      if (C && has(s, 'attempt')) out.push(`請審酌被告未與被害人和解或達成調解，且本件被告計畫取款之金額高達${C.terms.map((x) => C.money(x.amt)).join('、')}等犯罪情節重大，建請${same ? (multi ? '就被告各次犯行，各' : '就被告本次犯行，') + '量處有期徒刑' + C.terms[0].term + '以上之刑' : C.terms.map((x) => `就附表編號${x.no}所示犯行，量處有期徒刑${x.term}以上之刑`).join('，')}，以示警惕。`);
      else if (C) {
        const big = C.terms.some((x) => x.amt >= 5000000) ? '並考量詐欺之金額鉅大、' : '並考量';
        const ask = same ? `建請就被告${multi ? '各次犯行，各' : '本次犯行，'}量處有期徒刑${C.terms[0].term}以上之刑度並依本案情節併科罰金` : `建請${C.terms.map((x) => `就被告附表編號${x.no}所示犯行，量處有期徒刑${x.term}以上之刑度`).join('，')}，並均依本案情節併科罰金`;
        out.push(`請審酌被告詐騙被害人，致被害人受有財產損失及身心痛苦，${big}被告尚未與被害人達成和解及其犯後態度等情，${ask}。`);
      } else if (has(s, 'attempt')) out.push(`請審酌被告未與被害人和解或達成調解，且本件被告計畫取款之金額高達${B}元等犯罪情節重大，建請就被告${multi ? '各次犯行，各' : '本次犯行，'}量處有期徒刑${B}年${B}月以上之刑，以示警惕。`);
      else out.push(`請審酌被告詐騙被害人，致被害人受有財產損失及身心痛苦，並考量被告尚未與被害人達成和解及其犯後態度等情，建請就被告${multi ? '各次犯行，各' : '本次犯行，'}量處有期徒刑${B}年${B}月以上之刑度並依本案情節併科罰金。`);
      if (has(s, 'attempt')) out.push('※未遂依刑法第25條第2項、第66條得減輕其刑（得減至二分之一）。');
      if (!C) out.push('※法定刑下限：刑法第339條之4＝1年；條例第44條第1項＝1年6月；第43條前段＝3年、中段＝5年、後段＝7年（113年版條例後段為5年）；第44條第3項＝5年。在「進階」填金額，刑度會自動填入。');
    }
    if (has(s, 'gain')) out.push(`被告之犯罪所得${B}元，請依刑法第38條之1第1項前段宣告沒收，於全部或一部不能沒收或不宜執行沒收時，依同條第3項規定追徵其價額。`);
    if (has(s, 'nogain')) out.push('本案無積極具體證據足認被告有獲取任何對價（或因前揭犯行而有實際犯罪所得），爰不聲請宣告沒收，附此敘明。');
    if (has(s, 'seized') && isGang(s)) {
      out.push(`扣案之${d('手機1支')}，係供被告犯本案詐欺犯罪所用之物，請依詐欺犯罪危害防制條例第48條第1項規定，不問屬於犯罪行為人與否，宣告沒收。`);
      if (s.period === 'P0') out.push('※沒收適用裁判時之法律（刑法第2條第2項），113年8月1日以前之行為也依詐欺犯罪危害防制條例第48條第1項。');
    }
    if (r.id === 'face' && has(s, 'forgery')) out.push(`被告交付被害人之收據上偽造之「${B}」印文${B}枚，請依刑法第219條規定，不問屬於犯人與否，宣告沒收；至收據本身雖係供詐欺犯罪所用之物，惟已交付被害人收執，欠缺刑法上之重要性，依刑法第38條之2第2項規定，不予聲請沒收。`);
    if (['account_withdraw', 'runner', 'runner_multi', 'face', 'collector', 'coin'].includes(r.id) && !has(s, 'attempt')) out.push('被告提領、收取之款項為洗錢之財物，原應依洗錢防制法第25條第1項規定，不問屬於犯罪行為人與否，宣告沒收，惟已轉交上手，非屬被告實際支配，如宣告沒收有過苛之虞，請依刑法第38條之2第2項規定不予宣告沒收。');
    return out;
  }
  const CONF22 = '※112年6月16日至113年8月1日之行為：修正前洗錢防制法第16條第2項只要偵查及歷次審判中均自白即減輕，現行第23條第3項另要求有所得時自動繳交全部所得財物；被告有所得而未繳交時，修正前較有利，依刑法第2條第1項前段適用修正前規定；無所得或已繳交時結果相同，可擇現行規定。';
  const CONF16 = '※自白減刑條號要跟論罪段洗錢新舊法擇一一致：擇修正前 → 修正前洗錢防制法第16條第2項（無須繳交所得財物）；擇修正後 → 洗錢防制法第23條第3項（有所得須自動繳交全部所得財物）。修正前第16條第2項：112年6月15日以前之行為，偵查或審判中自白即減輕；112年6月16日以後之行為，須偵查及歷次審判中均自白。';
  const RECID = '又被告有如犯罪事實欄所載之論罪科刑及執行情形，有刑案資料查註紀錄表在卷可參，其於有期徒刑執行完畢後5年內，故意再犯本件有期徒刑以上之罪，為累犯，且前案與本案罪質相同，足見其刑罰反應力薄弱，請依刑法第47條第1項及司法院釋字第775號解釋意旨，加重其刑。';
  function tableSpec(s) {
    const r = role(s);
    const cash = cashRole(s);
    const on = aggrOn(s);
    const mid = methodOf(s);
    let how = (METHODS.find((m) => m.id === mid) || METHODS[METHODS.length - 1]).how;
    if (on.find((a) => a.id === 'online') && ['invest', 'other'].includes(mid)) how = '詐欺集團成員在臉書刊登「【　】」投資廣告，被害人瀏覽後加入LINE暱稱「【　】」，該成員佯稱：【　】云云，致被害人陷於錯誤，依指示匯款。';
    if (on.find((a) => a.id === 'official')) how = METHODS.find((m) => m.id === 'police').how;
    if (cash) how = how.replace(/依指示匯款。$/, '依指示交付款項。');
    if (r.id === 'bookcourier') how = how.replace(/依指示匯款。$/, '依指示寄出金融卡。');
    const vname = (v) => v.name + (v.sue ? '（提告）' : '');
    const dt = s.date || '○年○月○日';
    const T1 = s.date ? s.date + B + '許' : '○年○月○日○時○分許';
    const T2 = s.date ? s.date + B + '許' : '○年○月○日○時○分許';
    const two = (x, y) => '①' + x + '②' + y;
    const CIRC = '①②③④⑤⑥⑦⑧⑨⑩⑪⑫⑬⑭⑮⑯⑰⑱⑲⑳';
    const many = (n, xs) => (n <= 1 ? xs[0] : Array.from({ length: Math.min(n, 20) }, (_, k) => CIRC[k] + (xs[k] !== undefined ? xs[k] : xs.length ? xs[xs.length - 1] : B)).join(''));
    const cntOf = (i) => Math.max(1, (s.cnt && s.cnt[i]) || (s.two && s.two[i] ? 2 : 1));
    const cnt2Of = (i) => Math.max(1, (s.cnt2 && s.cnt2[i]) || 1);
    let cells = [];
    let cols = ['編號', '被害人', '詐騙時間', '詐欺手法'];
    let one = [], dbl = [];
    const kind = r.cols || 'base';
    if (r.kind === 'computer') {
      cols = ['編號', '被害人', '時間', '行為手法', '所受損害（新臺幣）', '金流'];
      one = [B, B, B, B]; dbl = [two(B, B), B, two(B, B), B];
      cells = [['pay', []], ['one', [B]], ['pay', []], ['one', [B]]];
    } else if (kind === 'face' || kind === 'coin') {
      cols = cols.concat(['面交時間', '面交地點', '金額（新臺幣）']);
      one = [T1, '○', '○元']; dbl = [two(T1, T2), two('○', '○'), two('○元', '○元')];
      cells = [['pay', [T1, T2]], ['pay', ['○', '○']], ['pay', ['○元', '○元']]];
      if (kind === 'face' && has(s, 'forgery')) { cols.push('出示、交付之偽造文書'); one.push('「【　】」工作證、收據'); dbl.push('「【　】」工作證、收據'); cells.push(['one', ['「【　】」工作證、收據']]); }
      if (kind === 'coin') { cols.push('虛擬貨幣轉入及去向'); one.push(B); dbl.push(B); cells.push(['pay', []]); }
    } else if (kind === 'book') {
      cols = cols.concat(['寄出時間', '寄出物品', '寄送地點', '領取時間', '領取地點']);
      const card = '【　】銀行帳號【　】號帳戶提款卡1張';
      const S1 = T1, S2 = T2;
      one = [S1, card, B, B, B]; dbl = [two(S1, S2), two(card, card), B, B, B];
      cells = [['pay', [S1, S2]], ['pay', [card, card]], ['one', [B]], ['lay', []], ['lay', []]];
    } else {
      cols = cols.concat(['匯款時間', '金額（新臺幣）', '匯入帳戶']);
      const acc = r.acct ? (acctN(s) === 2 ? '【　】帳戶' : '本案帳戶') : '【　】銀行帳號【　】號帳戶';
      one = [T1, '○元', acc]; dbl = [two(T1, T2), two('○元', '○元'), acc];
      cells = [['pay', [T1, T2]], ['pay', ['○元', '○元']], ['one', [acc]]];
      if (kind === 'multi') { cols.splice(6, 1, '第一層帳戶'); const LN = '二三四五'; const nL = Math.max(2, Math.min(5, s.layers || 2)); for (let k = 2; k <= nL; k++) { cols.push(`第${LN[k - 2]}層帳戶（時間、金額、帳戶）`); one.push(B); dbl.push(B); cells.push(['lay', []]); } }
      if (kind === 'runner' || kind === 'multi') { cols.push('提領時間', '提領地點', '提領金額（新臺幣）'); one.push(B, B, B); dbl.push(B, B, B); cells.push(['lay', []], ['lay', []], ['lay', []]); }
      if (kind === 'collector') { cols.push('提領時間', '提領金額（新臺幣）', '收水時間', '收水地點'); one.push(B, B, B, B); dbl.push(B, B, B, B); cells.push(['lay', []], ['lay', []], ['lay', []], ['lay', []]); }
    }
    const ai = cols.findIndex((c) => /^(金額|所受損害)/.test(c));
    const head = (no, name, when) => (r.kind === 'computer' ? [String(no), name] : [String(no), name, when, how]);
    const fill = (n, n2) => cells.map(([k, xs]) => (k === 'one' ? xs[0] : many(k === 'pay' ? n : n2, xs.length ? xs : [B])));
    const rows = P(s).vics.map((v, i) => {
      const n = cntOf(i);
      const row = head(v.no, vname(v), dt).concat(fill(n, cnt2Of(i)));
      const amt = amtOf(s, i);
      if (amt && ai >= 0) row[ai] = n > 1 ? many(n, ['○元']) : amt;
      return row;
    });
    if (s.tpl !== false) {
      const lastN = cntOf(P(s).nv - 1);
      rows.push(head(P(s).nv + 1, B, '○年○月○日').concat(fill(lastN > 1 ? 1 : 2, 1)));
    }
    const t = { cols, rows };
    const extra = [];
    if (r.acct && acctN(s) >= 3) extra.push({ title: '附表一', cols: ['編號', '金融機構', '帳號'], rows: [['1', B, B], ['2', B, B], ['3', B, B]] });
    t.pre = extra;
    return t;
  }
  function fw(str) {
    let o = '';
    for (const ch of str) {
      const c = ch.codePointAt(0);
      if (ch === ' ') o += '　';
      else if (c >= 0x21 && c <= 0x7e) o += String.fromCodePoint(c + 0xfee0);
      else o += ch;
    }
    return o;
  }
  const NOSTART = '，。、；：」）』！？》〉…％';
  function wrap(str, w) {
    w = Math.max(1, w | 0);
    const chars = Array.from(fw(str));
    const lines = [];
    let i = 0;
    while (i < chars.length) {
      let take = Math.min(w, chars.length - i);
      if (i + take < chars.length) {
        for (let k = i + take - 1; k > i && k >= i + take - 6; k--) {
          if ('】）'.includes(chars[k])) break;
          if ('【（'.includes(chars[k])) { take = k - i; break; }
        }
      }
      if (i + take < chars.length && NOSTART.includes(chars[i + take]) && take > 2) take -= 1;
      lines.push(chars.slice(i, i + take).join(''));
      i += take;
    }
    return lines.length ? lines : [''];
  }
  const glen = (x) => Array.from(x).length;
  function allocWidths(cols, rows, inner) {
    const n = cols.length;
    const minW = cols.map((c) => Math.max(2, Math.min(4, glen(fw(c)))));
    const need = cols.map((c, j) => Math.max(glen(fw(c)), ...rows.map((r) => glen(fw(stripD(r[j] || ''))))));
    let w = minW.slice();
    let left = inner - w.reduce((a, b) => a + b, 0);
    for (let j = 0; j < n && left > 0; j++) {
      const add = Math.min(need[j] - w[j], left);
      if (need[j] <= 6 && add > 0) { w[j] += add; left -= add; }
    }
    if (left <= 0) return w;
    const weight = need.map((x, j) => Math.max(0, x - w[j]));
    const tot = weight.reduce((a, b) => a + b, 0) || 1;
    const add = weight.map((x) => Math.floor((x / tot) * left));
    w = w.map((x, j) => x + add[j]);
    left -= add.reduce((a, b) => a + b, 0);
    for (let j = 0; left > 0; j = (j + 1) % n) { if (weight[j] > 0 || weight.every((x) => !x)) { w[j]++; left--; } }
    return w;
  }
  const stripD = (x) => x.replace(/«|»/g, '');
  function boxTable(cols, rows, lineW) {
    const n = cols.length;
    const inner = Math.max(n * 2, lineW - (n + 1));
    const w = allocWidths(cols, rows, inner);
    const border = (l, m, r) => l + w.map((x) => '─'.repeat(x)).join(m) + r;
    const line = (cells) => {
      const wl = cells.map((c, j) => wrap(stripD(c || ''), w[j]));
      const h = Math.max(...wl.map((x) => x.length));
      const out = [];
      for (let i = 0; i < h; i++) out.push('│' + wl.map((x, j) => (x[i] || '').padEnd(w[j], '　')).join('│') + '│');
      return out;
    };
    let o = [border('┌', '┬', '┐')].concat(line(cols));
    rows.forEach((r) => { o.push(border('├', '┼', '┤')); o = o.concat(line(r)); });
    o.push(border('└', '┴', '┘'));
    return o.join('\n');
  }
  function verticalTables(cols, rows, lineW) {
    return rows.map((r) => boxTable(['欄位', '編號' + r[0]], cols.slice(1).map((c, j) => [c, r[j + 1]]), lineW)).join('\n');
  }
  const NUM = ['一', '二', '三', '四', '五', '六', '七', '八', '九', '十'];
  function lawList(s) {
    const r = role(s);
    if (r.kind === 'help') return r.phone ? '刑法第30條、第339條' : '刑法第30條、第339條、洗錢防制法第19條';
    if (r.kind === 'acct22') return '洗錢防制法第22條';
    if (r.kind === 'computer') return '刑法第339條之3、洗錢防制法第19條';
    const l = ['刑法第339條之4'].concat(launder(s) ? ['洗錢防制法第19條'] : bk21(s) ? ['洗錢防制法第21條'] : []);
    if (useArt44(s) || useArt43(s)) l.unshift('詐欺犯罪危害防制條例第' + [useArt43(s) ? '43' : '', useArt44(s) ? '44' : ''].filter(Boolean).join('、') + '條');
    if (has(s, 'org') || r.kind === 'leader') l.push('組織犯罪防制條例第3條');
    if (r.id === 'face' && has(s, 'forgery')) l.push('刑法第210條、第212條、第216條');
    if (has(s, 'pubdoc')) l.push('刑法第211條、第216條');
    return l.join('、');
  }
  function crimeShort(s) {
    const r = role(s);
    if (r.kind === 'help') return r.phone ? '幫助詐欺取財' : '幫助詐欺取財、幫助洗錢';
    if (r.kind === 'acct22') return '洗錢防制法第22條第3項';
    if (r.kind === 'computer') return '刑法第339條之3';
    return '刑法第339條之4第1項第2款等';
  }
  function assemble(s0) {
    const s = Object.assign({ doc: 'indict', role: 'help_account', period: 'P2', opts: { multi: true }, aggr: {}, art43: '', accounts: 1, rebut: {}, np: {}, lineW: 40, vertical: 'auto' }, s0 || {});
    const r = role(s);
    const warn = [];
    const sec = [];
    s.opts = Object.assign({}, s.opts); s.aggr = Object.assign({}, s.aggr);
    delete s._P; delete s._F;
    if (s.vics && s.vics.length) s.opts.multi = s.vics.length >= 2;
    const drop = (k, why) => { if (s.opts[k]) { delete s.opts[k]; if (why) warn.push(why); } };
    if (!((r.kind === 'help' && !r.phone) || cashRole(s))) drop('attempt', '「未遂」只用於提供帳戶（警示帳戶未及提領）與面交、幣商（配合警方誘捕）；款項已匯入帳戶時詐欺已既遂，已略過未遂。');
    if (r.kind === 'leader') drop('org');
    if (s.doc === 'defer') drop('recid', '緩起訴不寫累犯，已略過。');
    if (s.doc !== 'indict') drop('deny');
    if (r.id !== 'face') drop('forgery');
    if (r.id !== 'face') drop('pubdoc');
    if (!(r.acct || r.phone)) drop('priceAcct');
    if (!isGang(s)) ['org', 'orgElse', 'seized', 'contin'].forEach((k) => drop(k));
    if (!isGang(s)) drop('sentence');
    if (s.art43 && (r.id === 'bookcourier' || (s.period === 'P1' && s.art43 === 'mid'))) { warn.push(r.id === 'bookcourier' ? '取簿手沒有金流，不論第43條，已略過。' : '修正前第43條沒有中段（只有500萬元前段、1億元後段），已略過。'); s.art43 = ''; }
    if (r.kind === 'acct22' && !has(s, 'priceAcct') && acctN(s) < 3) { s.accounts = 3; warn.push('第22條第3項須「期約對價」或「交付3個以上帳戶」：未勾對價，已自動改為3個以上帳戶。'); }
    const F = facts(s);
    const multi = has(s, 'multi');
    const T = tableSpec(s);
    const vertical = s.vertical === 'v' || (s.vertical === 'auto' && T && T.cols.length > 9);
    const tableText = () => {
      let t = '';
      (T.pre || []).forEach((p) => { t += p.title + '：\n' + boxTable(p.cols, p.rows, s.lineW) + '\n'; });
      t += (T.pre && T.pre.length ? '附表二：\n' : '附表：\n') + (vertical ? verticalTables(T.cols, T.rows, s.lineW) : boxTable(T.cols, T.rows, s.lineW));
      return t;
    };
    const splitNotes = (arr) => ({ text: arr.filter((x) => !x.startsWith('※')), notes: arr.filter((x) => x.startsWith('※')) });
    const factsN = splitNotes(F.paras);
    const lawN = splitNotes(lawPara(s));
    const perN = splitNotes(periodParas(s));
    const extN = splitNotes(extraParas(s));
    const deny = has(s, 'deny');
    const rebutTxt = REBUT.filter((x) => s.rebut[x.id] && x.kinds.includes(r.kind)).map((x) => REBUT_TEXT[x.id]);
    if (s.doc === 'defer' && useArt43(s)) warn.push('第43條（最輕本刑3年以上）不得緩起訴（刑事訴訟法第253條之1）。');
    if (s.doc === 'defer' && r.kind === 'leader' && useArt44(s)) warn.push('條例第44條第3項（最輕本刑5年）不得緩起訴。');
    if (s.doc === 'summary' && isGang(s) && !has(s, 'confess')) warn.push('加重詐欺最輕本刑1年、不得易科罰金；依刑事訴訟法第449條第3項，須擬請宣告緩刑或有減刑事由，否則不宜聲請簡易。');
    if (s.doc === 'summary' && (useArt43(s) || useArt44(s))) warn.push('第43、44條案件原則不聲請簡易判決處刑。');
    if (s.art43 && !useArt43(s)) warn.push(s.period === 'P0' ? '113年8月1日以前的行為不論第43條。' : has(s, 'attempt') ? '未遂不論第43條。' : '本角色不適用第43條。');
    AGGR.forEach((a) => { if (s.aggr[a.id] && !validAggr(s, a)) warn.push(`「${a.name}」不適用於目前的角色或時期，已略過。`); });
    const factBody = factsN.text.join('');
    if (s.doc === 'nonpros') {
      const intro = '上列被告因詐欺等案件，業經偵查終結，認應為不起訴之處分，茲敘述理由如下：';
      const lawShort = lawN.text[0] ? lawN.text[0].replace(/^核被告所為，係犯/, '').split('等罪嫌。')[0].split('罪嫌。')[0] : crimeShort(s);
      const lawP1 = r.kind === 'acct22' ? '刑法第30條第1項前段、第339條第1項之幫助詐欺取財及' + lawShort : lawShort;
      const yi = P(s).sued.length ? '告訴暨' + B + '報告意旨' : B + '報告意旨';
      const p1 = `一、${yi}略以：被告${factBody}因認被告涉犯${lawP1}等罪嫌。`;
      const helpK = ['help', 'acct22'].includes(r.kind);
      const p2 = '二、按犯罪事實應依證據認定之，無證據不得認定犯罪事實，刑事訴訟法第154條第2項定有明文。又認定不利於被告之事實，須依積極證據，苟積極證據不足為不利於被告事實之認定時，即應為有利於被告之認定，最高法院30年度上字第816號判決意旨可資參照。' + (helpK ? '又刑法上幫助犯之成立，須行為人基於幫助正犯犯罪之意思，予正犯以助力；若雖在外形上可認為幫助，但對正犯之犯罪無違法之認識，而欠缺幫助犯罪之故意，即難論以幫助犯。' : '再按共同正犯之成立，須有犯意聯絡及行為分擔；行為人如不知其所為係參與詐欺犯罪，縱有提領或轉交款項之客觀行為，亦難遽論以共同正犯。');
      const ph = !!r.phone;
      const obj = ph ? '門號SIM卡' : '帳戶資料';
      const sh = ph ? '門號' : '帳戶';
      const NP = {
        lost: `被告辯稱本案${ph ? '門號SIM卡' : '帳戶之提款卡'}係於${B}遺失（遭竊）${ph ? '' : '«，密碼係【　】»'}，並未交付他人，並於${B}${ph ? '向電信業者申請停話' : '向銀行辦理掛失'}«、報警處理»，有${B}在卷可稽，核與一般提供人頭${sh}者於交付後即不聞不問之情形不同。卷內復無證據證明被告曾自行將${obj}交付他人，自難僅因${ph ? '詐欺集團使用該門號' : '被害人匯款進入該帳戶'}，即推定被告有幫助詐欺之故意。`,
        loan: `被告辯稱因需款孔急，經由網路廣告聯繫自稱｛代辦貸款／【　】｝之人，對方以${ph ? '｛辦理貸款需驗證門號／【　】｝' : '｛美化帳戶金流／【　】｝'}為由，要求被告提供${obj}等語，有被告提出之對話紀錄在卷可參。觀諸該等對話，被告係為辦理貸款而依指示交付，況近來詐欺集團取得人頭${sh}之手法千變萬化，一般人因詐欺集團言詞相誘而交付${obj}，亦不足為奇，尚難認被告主觀上已預見${sh}將供詐欺集團使用，自難以${ph ? '幫助詐欺取財' : '幫助詐欺取財及幫助洗錢'}罪責相繩。`,
        job: `被告辯稱係應徵｛家庭代工／兼職／【　】｝工作，對方以｛申領材料／薪資入帳／【　】｝為由，要求被告寄交${obj}${ph ? '' : '«並告知密碼»'}等語，核與其提出之求職對話紀錄相符。被告係求職心切而遭人利用，尚難認其主觀上有容任他人以其${sh}詐取財物${ph ? '' : '、掩飾隱匿犯罪所得'}之不確定故意。`,
        report: r.kind === 'gang'
          ? '被告於｛第【　】次取款／收款／【　】｝時察覺有異，即主動向警方報案並配合查緝，有【　】在卷可稽，核與一般詐欺集團成員刻意規避查緝之行為模式不同，難認其主觀上有參與詐欺之犯意。'
          : r.kind === 'computer' ? '被告於察覺有異後，旋於【　】前往【　】報案，有受（處）理案件證明單、調查筆錄在卷可稽，核與一般行為人刻意規避查緝之行為模式不同，難認其主觀上有詐欺之犯意。'
          : `被告於察覺有異後，旋於【　】前往【　】報案«，並${ph ? '申請停話' : '辦理掛失止付'}»，有受（處）理案件證明單、調查筆錄在卷可稽，足見其無意使${sh}淪為犯罪工具，核與一般蓄意提供人頭${sh}者之行為模式不同。`,
        love: `被告與通訊軟體暱稱「【　】」之人｛交往／結識後經其介紹投資｝，因信任對方而依指示提供${obj}，有雙方對話紀錄在卷可參。觀諸該等對話，對方係以｛親暱話術／投資獲利｝取信於被告，上情確實易使一般思慮不周之人陷於錯誤，被告自身亦係受騙之人，難認其主觀上知悉或容任${sh}遭用以詐騙他人。`,
        notempty: '被告交付之帳戶平日供｛薪資轉帳／日常收付｝使用，交付時尚有存款【　】元，嗣亦遭提領一空，有交易明細在卷可稽，與一般提供人頭帳戶者多先將餘額提領殆盡或僅提供閒置帳戶之情形顯有不同，殊難想像被告一方面基於幫助詐欺之犯意提供帳戶，另一方面又容任自己之存款遭提領一空。',
        trade: '被告辯稱其以本案帳戶收受｛商品／遊戲點數／虛擬貨幣｝之交易價金，並已依約｛出貨／轉幣｝等語，有交易紀錄及對話紀錄在卷可佐。詐欺集團係利用被告之正常交易作為收款管道，被告亦係遭利用之人，難認其與詐欺集團成員間有犯意聯絡或幫助之故意。',
        jobrunner: '被告辯稱係應徵｛外務／收款專員／【　】｝工作，依公司指示收取、轉交款項等語，有其提出之應徵資料、對話紀錄在卷可參。觀諸該等對話，對方係以正常公司名義招募，並提供【　】等資料取信於被告，且被告實際所得報酬僅【　】元，與一般車手可獲取之高額報酬有別，卷內亦無證據證明被告知悉款項為詐欺所得，尚難排除被告亦係遭詐欺集團利用之可能。',
        deceived: '被告係因｛投資／貸款／交友｝受騙，誤信匯入之款項為｛投資款／貸款／【　】｝，始依對方指示提領後｛轉交／購買虛擬貨幣｝，有雙方對話紀錄在卷可參。被告自身亦遭利用，難認其明知或預見該等款項係詐欺犯罪所得，而與詐欺集團成員間有犯意聯絡。',
        coin: '被告係從事虛擬貨幣買賣之幣商，已依約將等值之【　】轉入買方指定之電子錢包，並保留｛實名認證資料／交易紀錄／【　】｝，有【　】在卷可稽。詐欺集團係利用被告之正常交易遂行洗錢，被告是否與詐欺集團成員間有犯意聯絡，尚有合理懷疑，自應為有利於被告之認定。',
        weak: '被告行為時｛年僅【　】歲／已屆【　】歲高齡｝«，並領有【　】身心障礙證明»，教育程度為【　】，前無相類前案紀錄，有刑案資料查註紀錄表在卷可參，其社會經驗及判斷能力可能較一般成年人更為弱勢，不能以一般人之警覺程度苛求被告，尚難排除一時失慮而誤信對方說詞之可能。',
        family: r.kind === 'gang'
          ? '證人即【同案被告】【　】於警詢及偵查中證稱：【　】等語，核與被告所述相符。衡諸夫妻、親屬間基於共同生活及相互信賴，依他方指示提領款項，尚非社會生活所罕見，與無相當信賴關係之人任意依他人指示提領款項之情形有別，難僅因被告有提領之客觀行為，即遽認其主觀上具有詐欺取財或洗錢之犯意。'
          : `被告係將${obj}交予其｛配偶／【　】｝使用，基於親屬間之信賴而未予深究，卷內查無證據證明被告知悉該人從事詐欺犯罪，自難以${ph ? '幫助詐欺取財' : '幫助詐欺取財及幫助洗錢'}罪責相繩。`,
        nodraw: '被告告知對方之密碼有誤«，匯入款項亦未遭提領而經圈存»，有交易明細在卷可稽，足見被告交付時仍有防範之心，難認其有容任帳戶供他人詐欺使用之不確定故意。',
        official: `被告係遭自稱｛檢察官／警官／【　】｝之人以｛資產監管／【　】｝為由騙取${obj}«，並已就此另案提出告訴»，有【　】在卷可稽，被告自身亦係詐欺犯罪之被害人，難認其有幫助詐欺之故意。`,
        accomplice: '本件除同案被告【　】之片面供述外，別無其他證據佐證被告曾參與｛介紹／取款／轉交｝«，且其供述前後不一»。按被告或共犯之自白，不得作為有罪判決之唯一證據，仍應調查其他必要之證據，以察其是否與事實相符，刑事訴訟法第156條第2項定有明文，是共犯之供述須有補強證據始得採為不利於被告之認定，尚難僅憑上開供述遽認被告涉有犯行。',
        ident: '告訴人於警詢時陳稱取款者之｛體型／特徵｝與被告不符，現場監視器畫面亦模糊而無從辨識，復查無通聯紀錄或其他事證足證被告於案發時在場，尚難認被告即為收取款項之人。',
        sender: '寄出本案包裹之【　】於警詢時自承係因見｛出租／收購｝帳戶之訊息，為獲取報酬而與對方約定以【　】之代價｛出租／出售｝其帳戶資料，雙方意思已然合致，並非因對方施用詐術陷於錯誤而交付«，其所涉幫助詐欺取財、幫助洗錢等罪嫌，另經【　】以【　】｛提起公訴／聲請簡易判決處刑／判決確定｝»，有其警詢筆錄及對話紀錄«、【　】»在卷可稽。是【　】交付帳戶資料既非陷於錯誤所致，自非詐欺取財之被害人，被告領取該包裹之行為，核與刑法詐欺取財罪以施用詐術使人陷於錯誤而交付財物之構成要件不符«；此部分如成立犯罪，與前揭起訴之【　】部分有想像競合犯之裁判上一罪關係，爰不另為不起訴處分»。',
        flow: '本案被害人遭詐騙匯入【　】帳戶之款項，係於【　】在【　】遭提領，有該帳戶交易明細«及提領監視器畫面»在卷可稽；而被告｛持用門號於同一時段之基地台位置均在【　】，距提領地點約【　】公里／當日於【　】有出勤紀錄／【　】｝，有｛通聯調閱查詢單／出勤紀錄／【　】｝附卷可參，客觀上難認被告於提領時在場«，上開款項實係由【　】提領，業據【　】供述在卷»。又詐欺集團分工細密，同一人頭帳戶內款項由不同車手提領、轉交之情形所在多有，尚難僅以被告曾擔任本案詐欺集團之｛車手／收水｝«或曾持有該帳戶提款卡»，即推認其亦參與此次提領、收取或轉交；卷內復查無其他證據足認被害人遭詐騙之款項係由被告提領、收取或轉交，或被告就此部分與其他成員間有犯意聯絡或行為分擔，尚難將本案金流與被告相連結。',
        cctv: '經調閱提領款項時之｛自動櫃員機／現場｝監視器畫面，提領者因｛配戴口罩、帽子／配戴全罩式安全帽／畫面模糊、解析度不足｝而無從辨識其面貌«，且其｛髮型／身形／衣著｝與被告｛同日／【　】｝經攝得之影像亦有明顯不同»，被告亦否認為畫面中之人，復查無提款卡扣案、通聯紀錄«、車行軌跡»或其他事證足證被告為提領之人«；至被告雖曾擔任本案詐欺集團之車手，然詐欺集團常同時使用多名車手提領款項，尚難僅憑此即認此次提領亦為被告所為»，尚難遽認被告即為本案提領款項之人。',
        before: '被告係於【　】始加入本案詐欺集團«，擔任【　】»«，所屬機房為【　】»，有【　】在卷可稽；而被害人遭詐騙、匯款«及款項遭提領、轉交»之時間均在被告加入之前，相關犯行於被告加入時已然完成«，或係由【　】機房成員所為，該機房之成員、設備及帳務與被告所屬機房各自獨立»，被告並無利用前開犯行之既成狀態而繼續參與實行之情形，卷內查無證據證明被告就此部分與其他成員間有犯意聯絡或行為分擔，自難令被告就此部分犯行負共同正犯之責。',
        ip: '衡以無線網路環境為現今社會大眾廣泛使用，縱有設定密碼，亦無法排除遭他人破解、盜用或使用IP跳板之可能，若無確實證據證明被告確有將本案IP位址提供予詐欺集團成員，自難僅憑該IP位址為被告申設使用，即遽為不利於被告之認定。',
        nosummon: '末按實施偵查非有必要，不得先行傳訊被告，刑事訴訟法第228條第3項定有明文。檢察官對於告訴或告發案件，依偵查結果已足認為所告事實為嫌疑不足者，得不經傳喚被告而逕為不起訴之處分，司法院院字第403號解釋可資參照，附此敘明。',
      };
      const okId = (id) => { const x = NONPROS.find((y) => y.id === id); return x && x.id !== 'nosummon' && x.kinds.includes(r.kind) && !(x.noPhone && ph) && !(x.roles && !x.roles.includes(r.id)); };
      const order = (Array.isArray(s.npOrder) ? s.npOrder : (NP_RANK[r.kind] || []).slice(0, 5)).filter(okId);
      const reasons = order.map((id) => (id === 'sender' && bk21(s) ? NP[id].replace('構成要件不符«；', '構成要件不符，被告亦未施用詐術收集上開帳戶資料，核與洗錢防制法第21條第1項第5款之構成要件有間«；') : NP[id]));
      const nosum = s.np && s.np.nosummon && NONPROS.find((y) => y.id === 'nosummon').kinds.includes(r.kind) ? '末按實施偵查非有必要，不得先行傳訊被告，刑事訴訟法第228條第3項定有明文。' : '';
      const CONN = ['', '又', '再者，', '況', '且', '另', '再查，', '復查，', '末查，'];
      const crimeTxt = r.kind === 'gang' ? '三人以上共同詐欺取財' + (launder(s) ? '及洗錢' : bk21(s) ? '及無正當理由以詐術收集他人金融帳戶' : '') : r.kind === 'computer' ? '電腦詐欺' : ph ? '幫助詐欺取財' : '幫助詐欺取財及幫助洗錢';
      const onlyBy = r.kind === 'gang' ? '被告有｛提領／收取／轉交｝款項之客觀行為' : r.kind === 'computer' ? '本案IP位址為被告申設使用' : ph ? '詐欺集團使用本案門號' : '被害人遭詐騙之款項匯入本案帳戶';
      const concl = `綜上，本件之證據資料在證據法則上既可對被告為有利之存疑，是依罪疑唯輕之刑事訴訟法原則，應為有利被告之認定，尚難僅因${onlyBy}，即遽認被告有${crimeTxt}之主觀犯意${r.kind === 'gang' ? '，或與詐欺集團成員間有犯意聯絡' : ''}，被告所為核與${crimeTxt}罪之構成要件有間，自不能以該等罪責相繩。`;
      const reasonParas = reasons.map((x, i) => (i ? CONN[i] || '另' : '') + x);
      const sec22 = r.acct && helpK ? '至被告既係受騙交付或未曾交付帳戶，尚難認其係「無正當理由」交付帳戶予他人使用，自亦不構成洗錢防制法第22條第3項之罪，併此敘明。' : '';
      const body3 = `三、訊據被告${DT}${P(s).nd > 1 ? '均' : ''}堅詞否認有何上開犯行，辯稱：${B}等語。經查：㈠${vic(s)}遭詐騙而${cashRole(s) ? '交付款項' : '匯款至' + (r.acct ? '本案帳戶' : '如附表所示帳戶')}等情，有${B}在卷可稽，此部分事實固堪認定，惟${helpK ? '至多僅能證明' + sh + '遭他人使用，尚不足證明被告有幫助詐欺之犯意' : (r.kind === 'computer' ? '尚不足證明被告有電腦詐欺之犯行' : '尚不足證明被告與詐欺集團成員間有犯意聯絡')}。` + reasonParas.map((x) => '\n' + x).join('') + (reasons.length ? '\n' + concl : '') + (sec22 ? '\n' + sec22 : '') + '\n㈡此外，復查無其他積極證據足認被告有何' + (P(s).sued.length ? '告訴暨' : '') + '報告意旨所指犯行，揆諸前揭法條及判決意旨，應認被告犯罪嫌疑不足。';
      const num3 = renumber(body3);
      const paras = [intro, p1, p2 + nosum, num3];
      paras.push('四、依刑事訴訟法第252條第10款為不起訴之處分。');
      sec.push({ title: '處分理由', text: paras.join('\n'), notes: factsN.notes.concat(order.includes('sender') ? ['※「寄簿人單純出租、出售帳戶」只用在雙方按價成交、集團沒有虛構事實的情形；寄簿人是被家庭代工、貸款等話術誘騙只是沒受騙的，不要用（論詐欺未遂）；按價出租、出售帳戶時，收集者另涉洗錢防制法第21條第1項第4款（以期約或交付對價使他人交付或提供而犯之），112年6月16日以後之行為，此部分改依該款起訴，不用本理由。'] : [], reasons.length > 1 ? ['※不起訴理由每段開頭有連接詞（又、再者、況…）；刪掉第一段時，把新的第一段開頭的連接詞一併刪掉，其餘照刪即可。'] : [], ['※同一帳戶又有新告訴人：前案已起訴未判決改用「移送併辦意旨書」；前案已判決確定依刑事訴訟法第252條第1款不起訴。']) });
      sec.push({ title: "附表", text: tableText(), notes: [] });
      sec.push({ title: '結尾教示', text: '告訴人接受本件不起訴處分書後得於十日內以書狀敘述不服之理由，經原檢察官向臺灣高等檢察署檢察長聲請再議。', notes: ['※無告訴人且涉最輕本刑3年以上之罪：依職權送請再議（刑事訴訟法第256條第3項）。'] });
      return finish(sec, warn, s, T);
    }
    const intro = {
      indict: '上列被告因詐欺等案件，業經偵查終結，認應提起公訴，茲將犯罪事實及證據並所犯法條分敘如下：',
      summary: '上列被告因詐欺等案件，業經偵查終結，認為宜聲請以簡易判決處刑，茲將犯罪事實及證據並所犯法條分敘如下：',
      defer: '上列被告因詐欺等案件，業經偵查終結，認以緩起訴為適當，茲敘述理由如下：',
    }[s.doc];
    if (s.doc === 'defer') {
      const paras = [intro, '一、' + factBody + F.caseBy];
      const evList = evidenceRows(s).map((x, i) => `㈠㈡㈢㈣㈤㈥㈦㈧㈨㈩`[i] + x[1] + '。').join('');
      paras.push('二、上揭犯罪事實，業據被告' + DT + '於偵查中坦承不諱，並有下列證據可佐：' + evList + '足認被告自白與事實相符，其犯嫌堪以認定。');
      const lawTxt = (perN.text.join('') + lawN.text.join('') + extN.text.filter((x) => !x.startsWith('請審酌') && !x.includes('宣告沒收') && !x.includes('歷次審判') && !x.includes('量刑時')).join(''))
        .replace(/被告係幫助犯，請審酌依刑法第30條第2項規定，按正犯之刑減輕之。/g, '')
        .replace(/請依/g, '應依').replace(/請論以/g, '應論以').replace(/請予分論併罰/g, '應予分論併罰').replace(/請審酌/g, '得審酌');
      paras.push('三、' + lawTxt + `茲審酌被告前未曾因故意犯罪受有期徒刑以上刑之宣告，犯後坦承犯行，｛並與告訴人達成和解／【　】｝，參酌刑法第57條所列事項及公共利益之維護，認以緩起訴處分為適當。`);
      paras.push(`四、緩起訴期間為${d('1年')}，被告應遵守及履行下列事項：㈠向告訴人${B}支付${B}元之損害賠償«，依和解筆錄所定方式分期給付»。㈡於緩起訴處分確定之日起${d('6個月')}內，向公庫支付${B}元。`);
      paras.push(`五、依刑事訴訟法第253條之1第1項、第253條之2第1項第${d('3款、第4款')}為緩起訴處分。`);
      sec.push({ title: '緩起訴理由', text: paras.join('\n'), notes: factsN.notes.concat(lawN.notes, perN.notes, extN.notes, ['※緩起訴期間1年以上3年以下；第3款至第6款須得被告同意（刑事訴訟法第253條之2第2項）。可另加第5款義務勞務、第8款法治教育。']) });
      sec.push({ title: "附表", text: tableText(), notes: [] });
      sec.push({ title: '附註', text: '撤銷緩起訴處分之事由：刑事訴訟法第253條之3：被告於緩起訴期間內，有左列情形之一者，檢察官得依職權或依告訴人之聲請撤銷原處分，繼續偵查或起訴：一、於期間內故意更犯有期徒刑以上刑之罪，經檢察官提起公訴者。二、緩起訴前，因故意犯他罪，而在緩起訴期間內受有期徒刑以上刑之宣告者。三、違背第253條之2第1項各款之應遵守或履行事項者。\n告訴人接受本件緩起訴處分書後，得於十日內以書狀敘述不服之理由，經原檢察官向臺灣高等檢察署檢察長聲請再議。', notes: [] });
      return finish(sec, warn, s, T);
    }
    sec.push({ title: '前言', text: intro, notes: [] });
    sec.push({ title: '犯罪事實', text: '　　　　犯罪事實\n一、' + factBody + '\n二、' + F.caseBy, notes: factsN.notes.concat([F.caseNote]) });
    const parts = [];
    let k = 0;
    const two0 = T.pre && T.pre.length;
    const ev = evidenceRows(s).map((row) => row.map((c) => fixRefs(s, c, two0, false)));
    if (s.doc === 'summary') {
      parts.push(NUM[k++] + '、證據：' + ev.map((x, i) => '㈠㈡㈢㈣㈤㈥㈦㈧㈨㈩'[i] + x[1] + '。').join(''));
    } else {
      parts.push(NUM[k++] + '、證據清單及待證事實：\n' + boxTable(['編號', '證據名稱', '待證事實'], ev, s.lineW));
    }
    if (false && deny && s.doc === 'indict') {
      parts.push(NUM[k++] + `、訊據被告${DT}固坦承${B}，惟矢口否認有何${B}犯行，辯稱：${B}等語。惟查：` + (rebutTxt.length ? rebutTxt.map((x, i) => '㈠㈡㈢㈣㈤㈥㈦'[i] + x).join('') : `㈠${B}`) + `${rebutTxt.length ? '㈠㈡㈢㈣㈤㈥㈦'[rebutTxt.length] : '㈡'}綜上，被告所辯係臨訟卸責之詞，不足採信，其犯嫌堪以認定。`);
    }
    if (perN.text.length) parts.push(NUM[k++] + '、' + perN.text.join(''));
    parts.push(NUM[k++] + '、' + lawN.text.join('') + (has(s, 'recid') ? RECID : ''));
    const ext = extN.text.filter((x) => s.doc === 'indict' || !x.startsWith('請審酌'));
    if (ext.length) parts.push(NUM[k++] + '、' + ext.join(''));
    parts.push(NUM[k++] + '、' + (s.doc === 'summary' ? '依刑事訴訟法第451條第1項聲請逕以簡易判決處刑。' : '依刑事訴訟法第251條第1項提起公訴。'));
    sec.push({ title: '證據並所犯法條', text: '　　　　證據並所犯法條\n' + parts.join('\n'), notes: lawN.notes.concat(perN.notes, extN.notes, []) });
    sec.push({ title: '致送', text: '　　此　致\n臺灣基隆地方法院', notes: ['※日期、檢察官署名、正本、書記官由書類系統帶出。'] });
    sec.push({ title: "附表", text: tableText(), notes: vertical ? ['※欄位多，已改直式：每位被害人一個小表。'] : [] });
    sec.push({ title: '附錄法條', text: '附錄本案所犯法條全文\n' + lawList(s), notes: ['※書類系統會帶出條文全文時，只留法條名稱。'] });
    if (s.doc === 'summary') sec.push({ title: '附註', text: '附註：本件係依刑事訴訟法簡易程序辦理，法院簡易庭得不傳喚被告、輔佐人、告訴人、告發人等出庭即以簡易判決處刑；被告、被害人、告訴人等對告訴乃論案件如已達成民事和解而要撤回告訴或對非告訴乃論案件認有受傳喚到庭陳述意見之必要時，請即另以書狀向簡易法庭陳述或請求傳訊。', notes: [] });
    return finish(sec, warn, s, T);
  }
  function renumber(t) {
    const seq = '㈠㈡㈢㈣㈤㈥㈦㈧㈨㈩';
    let i = 0;
    return t.replace(/[㈠㈡㈢㈣㈤㈥㈦㈧㈨㈩]/g, () => seq[i++] || '㈩');
  }
  function fixRefs(s, t, two) {
    if (two) t = t.replace(/附表(?=所示|編號)/g, '附表二');
    if (P(s).nv > 1) t = t.replace(/如附表(二?)所示之被害人/g, (m, k) => `如附表${k}所示之${P(s).labelAll}`);
    return peopleFix(s, t);
  }
  const NOTCODE = new RegExp('被告(?![\\u0001\\d人等' +'甲乙丙丁戊己庚辛壬癸子丑寅卯辰巳午未申酉戌亥' + '])', 'g');
  function peopleFix(s, t) {
    const p = P(s);
    const K = '\u0001';
    t = t.split(DT).join(K);
    const KP = '';
    t = t.split('不得先行傳訊被告').join('不得先行傳訊' + KP).split('同案被告').join('同案' + KP);
    if (p.nd > 1) {
      const N = '被告' + p.nd + '人';
      t = t.replace(/核被告所為，係犯/g, '核被告' + K + '所為，均係犯').replace(/被告與「/g, '被告' + K + '與「');
      t = t.replace(NOTCODE, (m, i) => (p.defs.some((x) => t.startsWith(x, i + 2)) ? m : N));
      t = t.split(N + '以一').join(N + '各以一').split(N + '係幫助犯').join(N + '均係幫助犯').split('上列' + N).join('上列被告等');
    }
    return t.split(K).join(p.nd > 1 ? '' : p.D).split(KP).join('被告');
  }
  function finish(sec, warn, s, T) {
    const two = T && T.pre && T.pre.length;
    sec.forEach((x) => {
      if (x.title === '附表') return;
      const fix = (t) => t.split('\n').map((l) => /^[┌│├└]/.test(l) ? l : fixRefs(s, l, two)).join('\n');
      x.text = fix(x.text);
      x.notes = x.notes.map(fix);
    });
    if (P(s).nd > 1) {
      const p = P(s), N = '被告' + p.nd + '人';
      let first = true;
      sec.forEach((x) => {
        x.text = x.text.replace(//g, () => { if (first) { first = false; return p.D + '（下稱' + N + '）'; } return N; }).split('被告' + N).join(N).split(N + N).join(N);
        x.notes = x.notes.map((y) => y.split('').join(p.D));
      });
    }
    if (P(s).nd > 1 && ['gang', 'leader'].includes(role(s).kind)) sec[sec.length - 1].notes.push('※被告2人以上：沒收依各被告實際分得數額分別寫，不連帶；各被告分工請在犯罪事實分別敘述。');
    const plain = sec.map((x) => x.text).join('\n').replace(/«|»/g, '');
    return { sections: sec, warnings: warn, plain, people: P(s), rules: rule(s).fired };
  }
  const API = { DOCS, PERIODS, ROLES, AGGR, OPTS, ART43, REBUT, NONPROS, NP_RANK, METHODS, METHOD_BY_ROLE, assemble, boxTable, periodOf, people: (s) => PR.people(s) };
  function periodOf(dateStr) {
    const t = String(dateStr || '').trim().replace(/^民國/, '');
    const m = /^(\d{2,4})\D+(\d{1,2})\D+(\d{1,2})/.exec(t) || /^(\d{3}|\d{4})(\d{2})(\d{2})$/.exec(t);
    if (!m) return null;
    let y = +m[1];
    if (y < 1911) y += 1911;
    if (+m[2] < 1 || +m[2] > 12 || +m[3] < 1 || +m[3] > 31) return null;
    const v = y * 10000 + +m[2] * 100 + +m[3];
    if (v >= 20260123) return 'P2';
    if (v >= 20240802) return 'P1';
    return 'P0';
  }
  if (typeof module !== 'undefined') module.exports = API; else root.Fraud = API;
})(this);
