const SVG_INACTIF = 'svg_inactif';
const HASHSEP = '_';
const DIT_SYMBOL = '<svg viewBox="0 0 150 100" height="22px" xmlns="http://www.w3.org/2000/svg"><circle cx="75" cy="50" r="50" /></svg>';
const DAH_SYMBOL = '<svg viewBox="0 0 260 100" height="22px" xmlns="http://www.w3.org/2000/svg"><rect x="25" width="210" height="100" rx="15" /></svg>';
const FREETEXT_URL = 'https://raw.githubusercontent.com/spasutto/cw-trainer/main/freetext/CharlesDickens-OliverTwist.txt';
const MINIFIER_URLS = ['https://cdn.jsdelivr.net/npm/source-map@0.7.3/dist/source-map.js', 'https://cdn.jsdelivr.net/npm/terser/dist/bundle.min.js'];
const COMPRESS_URL = 'https://unpkg.com/fflate@0.8.2';
const BASE64_URL = 'https://cdn.jsdelivr.net/npm/js-base64@3.7.7/base64.min.js';
const synth = window.speechSynthesis;
const KOCHCARS = ['K', 'M', 'U', 'R', 'E', 'S', 'N', 'A', 'P', 'T', 'L', 'W', 'I', '.', 'J', 'Z', '=', 'F', 'O', 'Y', ',', 'V', 'G', '5', '/', 'Q', '9', '2', 'H', '3', '8', 'B', '?', '4', '7', 'C', '1', 'D', '6', '0', 'X'];
const ALPHA = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const NUMBERS = "0123456789";
const SYMBOLS = "/+=.,\"$'()[]-:;@_!?¶&";
//https://www.qsl.net/ae0q/prosign.htm  https://m0juw.co.uk/prosigns-in-morse-code/  https://www.radioqth.net/morsecode https://www.kent-engineers.com/prosigns.htm
// https://www.kb6nu.com/cw-geeks-no-nonsense-guide-to-having-fun-with-morse-code-prosigns/
const PROSIGNS = ['{AR}', '{AS}', '{BK}', '{BT}', '{CL}', '{CT}', '{KN}', '{SK}', '{SN}', '{VA}', '{VE}', '{EEEEEEEE}'];
const QSOs = [
  //http://lidscw.org/resources/cq-qso-template
  'CQ CQ %TYPQSO% DE %IND1% %IND1% %IND1% PSE K',
  '%IND1% DE %IND2% %IND2% %IND2% {KN}',
  '%IND2% DE %IND1% = %GREET% ES TNX FER CALL = UR RST %RST1% %RST1% = NAME IS %NAME1% %NAME1% QTH %QTH1% %QTH1% = HW? {AR} %IND2% DE %IND1% {KN}',
  '%IND1% DE %IND2% = %GREET% %NAME1% TNX FB RPT UR RST %RST2% %RST2% = OP %NAME2% %NAME2% ES QTH %QTH2% %QTH2% = HW? {AR} %IND1% DE %IND2% {KN}',
  '%IND2% DE %IND1% = R TNX RPT ES INFO %NAME2% = RIG IS FTDX1200 PWR 100W ANT IS YAGI = WX IS SUNNY ES WARM 100F = HW? {AR} %IND2% DE %IND1% {KN}',
  '%IND1% DE %IND2% = RIG IS FT817 5W ES ANT IS DIPOLE = WX IS WET AND COLD {AR} %IND1% DE %IND2% {KN}',
  '%IND2% DE %IND1% = MNI TNX INFO ES FB QSO = PSE QSL VIA BURO = 73 ES CUAGN {AR} %IND2% DE %IND1% {SK}',
  '%IND1% DE %IND2% = FB %NAME1% TNX FER NICE QSO 73 ES BCNU {AR} %IND1% DE %IND2% {SK}',
  //https://morsecode.ninja/files/Sample-Rag-Chew-QSO-v10.pdf
  'CQ %TYPQSO% de %IND1% %IND1% K',
  '%IND1% de %IND2% %IND2% K',
  '%IND2% DE %IND1% = %GREET% ES TNX FER THE CALL = UR RST IS %RST1% %RST1% = NAME HR %NAME1% %NAME1% MY QTH IS %QTH1% %QTH1% = HW CPY? %IND2% DE %IND1% {KN}',
  '%IND1% DE %IND2% R %GREET% %NAME1% TNX FB RPT = RST %RST2% %RST2% = OP HR %NAME2% %NAME2% ES QTH %QTH2% %QTH2% = HW? %IND1% DE %IND2% K',
  '{BK} NAME? NAME? {BK}',
  '{BK} %NAME2% %NAME2% HW? {BK}',
  '%IND2% DE %IND1% = R R R TNX FER THE RPT ES INFO %NAME2% = MY RIG HR IS KX3 RUNS 100W WID AMP ES ANT IS A 4 ELE YAGI UP 76 FT = WX IS WET AND CO0L 45F = HW NW? %IND2% DE %IND1% K',
  '%IND1% DE %IND2% SOLID COPY %NAME1% = RIG ELECRAFT K3S RUNS KW ANT IS LOOP AT 65 FT = WX SUNNY ES WARM 88F = AGE 70 HAM FOR 40 YEARS = SO HW? %IND1% DE %IND2% {KN}',
  '%IND2% DE %IND1% = FB COPY %NAME2% WID QSB = AGE HR IS 50 ES BN A HAM FER 6 YRS = RECENTLY RETIRED BUT NW BACK TO WORK AS CERTIFIED TOWER MONKEY = %IND2% DE %IND1% K',
  '%IND1% DE %IND2% FB %NAME1% = RECENTLY RETIRED NURSE ANESTHETIST = LIVING THE DREAM = HW? %IND1% DE %IND2% K',
  '%IND2% DE %IND1% FB %NAME2% = GUD CPY WID MORE QSB HR = TNX FER THE INFO ES QSO = PSE QSL VIA LOTW = 73 ES HPE 2 CU AGN {SK} %IND2% DE %IND1% K',
  '%IND1% DE %IND2% = FB %NAME1% WL QSL LOTW ES TNX QSO GD 73 {AR} {SK} %IND1% DE %IND2% E E',
  //http://naqcc.info/cw_qsos.html
  '%IND1% DE %IND2% %GREET% TNX CALL UR %RST1% %RST1% IN %QTH1% %QTH1% NAME IS %NAME1% %NAME1% HW? {AR} %IND1% DE %IND2% K',
  '%IND2% DE %IND1% %GREET% %NAME1% UR %RST2% %RST2% IN %QTH2% %QTH2% NAME IS %NAME2% %NAME2% HW? {AR} %IND2% DE %IND1% {KN}',
  '%IND1% DE %IND2% R FB %NAME2% NICE TO MEET YOU {BT} THE RIG HR IS A KNWD TS-570D AT QRP 5W TO AN ATTIC RANDOM WIRE {BT} THE WX LITE SNOW ES 33 DEGREES HW? {AR} %IND1% DE %IND2% {KN}',
  '%IND2% DE %IND1% R FB ON ALL %NAME1% {BT} THE XYL SAYS SUPPER IS READY SO I MUST GO {BT} TNX QSO HPE CUL 73 %GREET% {SK} %IND2% DE %IND1% K',
  '%IND1% DE %IND2% OK %NAME2% WONT HOLD YOU TNX QSO HPE CUAGN VY 73 %GREET% {SK} %IND1% DE %IND2% E E',
  //http://www.iv3ynb.altervista.org/samplecode.htm
  '%IND2% DE %IND1% %GREET% DR %GENRE2% ES TNX FER CALL UR RST RST RST IS %RST1% %RST1% FB MY QTH QTH IS %QTH1% %QTH1% MY NAME NAME IS %NAME1% %NAME1% HW ? %IND2% DE %IND1% {KN}',
  '%IND1% DE %IND2% R R %GREET% DR %NAME1% ES TNX FER RST UR RST RST RST IS 599 599 5NN FB MY QTH QTH QTH IS %QTH2% %QTH2% %QTH2% MY NAME IS %NAME2% %NAME2% %NAME2% HW ? %IND1% DE %IND2% {KN}',
  '%IND2% DE %IND1% FB DR %NAME2% IN %QTH2% HR RTX IS TS50 TS50 PWR IS %PWR1%W %PWR1%W ANT IS VERT VERT WX WX IS CLOUDY CLOUDY TEMP 15C = NW QRU QRU TNX FER NICE QSO = PSE QSL MY QSL SURE VIA BURO 73 73 ES CUAGN CIAO %IND2% DE %IND1% {SK} {SK}  I',
  '%IND1% DE %IND2% R R OK DR %NAME1% FB HR RTX IS YAESU FT920 FT920 ANT IS DIPOLE DIPOLE WX WX FINE TEMP 30C TNX FER FB QSO QSL OK OK 73 73 GL GB %IND1% DE %IND2% {SK} {SK} I',
  //https://qrp-labs.com/qcx/cwqso.html
  '%IND1% DE %IND2% %IND2% KN',
  '%IND2% DE %IND1% / %GREET% TNX FER CALL / UR RST %RST1% %RST1% / OP %NAME1% %NAME1% ES QTH %QTH1% %QTH1% / HW? %IND2% DE %IND1% {KN}',
  '%IND1% DE %IND2% / %GREET% DR %GENRE1% %NAME1% TNX FER FB RPRT / UR RST IS %RST2% %RST2% ALSO / NAME IS %NAME2% %NAME2% QTH %QTH2% %QTH2% / OK? %IND1% DE %IND2% {KN}',
  '%IND2% DE %IND1% / TNX DR %GENRE2% %NAME2% FER RPRT ES FB QSO / QSL SURE VIA BURO / NW 73 ES GL GB 73 TU / %IND2% DE %IND1% {KN}',
  '%IND1% DE %IND2% / OK DR %NAME1% TNX FOR NICE QSO / MY QSL OK VIA BURO / 73 ES BEST DX TU / %IND1% DE %IND2% {VA} E E',
  '73 TU {VA} E E',
  // divers
  'EN EN TU UR %RST1% %RST1% OR BK', // OR == Oregon
  ];
const SIMPLEPHRASES = [
    ['MY', 'THE', 'THIS', 'UR', 'A', 'SOME', 'HIS', 'HER', 'ITS', 'OUR', 'THEIR'],
    ['OLD', 'RED', 'NEW', 'BLUE', 'YELLOW', 'USED', 'BIG', 'BROKEN', 'NOISY', 'BROWN', 'SMALL', 'WIDE'],
    ['CAR', 'TREE', 'BOOK', 'TRX', 'BICYCLE', 'ANTENNA', 'CABLE', 'AMP', 'DESK', 'BOX', 'HEADPHONE', 'KEYER', 'MICROPHONE']
  ];
const LSN_LETTERS = 41;
const LSN_NUMBERS = 42;
const LSN_SYMBOLS = 43;
const LSN_CUSTOM = 44;
const LSN_PROSIGNS = 45;
const LSN_CALLSIGNS = 46;
const LSN_SIMPLE_PHRASES = 47;
const LSN_QSO = 48;
const LSN_FREE_TEXT = 49;
const MAX_GROUP_LEN = 11;
const prosignsmap = new Map();
const prosignsmaprev = new Map();
var cwchecking = false;
var maxlessons = -1;
var cw_options = {
  lesson : 1,
  grouplen : 5,
  groupsnb : 10,
  simple_mode : false,
  learn_mode : false,
  freelisten: false,
  weighlastletters: false,
  wrand: true,
  wpm : 25,
  eff : 17,
  ews : 0,
  tone : 800,
  volume : 1,
  keyqual: 1,
  qrn: 0,
  qsb: 0,
  qrm: 0,
  customset: KOCHCARS.join(''),
  displaystatistics: false,
  headphone_fix: false
};
var keystates = {
  'playpause': {'pressed': false},
  'backtostart': {'pressed': false},
  'fwdtoend': {'pressed': false},
  'indexdec': {'pressed': false},
  'indexinc': {'pressed': false}
};
var els = [];
var pmf = [];
var cdf = [];
var simplemode_starttime = 0;
var lastkey = null;
var sessions = {};
var lastplaystart = 0;
var getElements = (e) => [...document.querySelectorAll(e)];
var current_customset = '';
Array.prototype.distinct = function(key) {
  if (typeof key !== 'function') {
    key = (k) => k;
  }
  const seen = new Set();
  return this.filter(item => {
    const k = key(item);
    return seen.has(k) ? false : seen.add(k);
  });
};
var getOrAddProsign = (p) => {
  let mr = CWPlayer.translate(p);
  let enc = prosignsmap.get(mr);
  if (!enc) {
    let i = PROSIGNS.indexOf(p);
    if (i<0) i = prosignsmap.size;
    enc = String.fromCharCode(183+i);
    prosignsmap.set(mr, enc);
    prosignsmaprev.set(enc, p);
  }
  return enc;
};
PROSIGNS.forEach(getOrAddProsign);
function encodeProsigns(s) {
  let pros = [...s.match(/({[A-Za-z]+})/g) ?? ''];
  return pros.reduce((acc,p,i) => acc.replaceAll(p, getOrAddProsign(p)), s);
}
function decodeProsigns(s) {
  return s.split('').map(c => prosignsmaprev.get(c) ?? c).join('');
}
function updateCDF() {
  let lpmf = pmf;
  let t = pmf.reduce((a,c) => a+c, 0);
  if (t<=0) return;
  else if (t != 1) {
    lpmf = pmf.map(v => v / t);
  }
  cdf = lpmf.map((sum => value => sum += value)(0)); // cumulative distribution function
}
function reinitPMF() {
  window.wrandstat = els.reduce((acc, cur) => {acc[cur]=0;return acc;}, {});
  window.wrandtimes = [];
  pmf = Array(els.length).fill(1);
  if (cw_options.weighlastletters && cw_options.lesson < LSN_LETTERS) {
    for (let i=pmf.length-1; i>=0&&i>=pmf.length-3; i--) {
      pmf[i]=Math.max(3, els.length/5);
    }
  }
  updateCDF();
}
function round(n, nbd=-1) {
  nbd=Math.pow(10, Math.max(0, nbd));
  return Math.round(n*nbd)/nbd;
}
var round2 = (val) => round(val, 2);
var round3 = (val) => round(val, 3);
function irand(start, end) {
  if (arguments.length < 2) {
    end = start;
    start = 0;
  }
  return Math.floor(Math.random()*(++end-start))+start;
}
function generateQTH(excepted=null) {
  const cities = ['NEW YORK', 'GRENOBLE', 'LAX', 'HAMBURG', 'BANGOR', 'ALGER', 'AMSTERDAM', 'BINGHAMTON',
  'BOTKYRKA', 'BUCHAREST', 'PALERMO', 'DRUMMONDVILLE', 'KRAKOW', 'LIMERICK', 'MANCHESTER', 'VILA VERDE', 'MELTON',
  'BARAKALDO', 'CARTAGENA', 'DRAMMEN', 'PARIS', 'BOMOMANI', 'MANIPAL', 'ALBANY', 'KITTANNING', 'DALYAN', 'THESSALONIKI'];
  let qth = null;
  do {
    qth = cities[irand(cities.length-1)];
  }
  while (qth == excepted);
  return qth;
}
function generateRandomFirstname(excepted=null) {
  const fnames = ['M:STEVE', 'F:JANE', 'M:JOHN', 'M:ROY', 'M:MARTIN', 'M:SYLVAIN', 'M:PABLO', 'M:HENRY', 'M:FELIPE', 'F:LUCILLE', 'F:MARIA', 'M:JUAN', 'M:ROBERT', 'M:WILLIAM', 'F:CHARLEEN', 'M:PETE', 'M:HANS', 'M:GEORGE'];
  let fname = null;
  do {
    fname = fnames[irand(fnames.length-1)];
  }
  while (fname.endsWith(excepted));
  return {'name':fname.substring(2), 'genre':fname[0]};
}
function generateRandomCallsign(excepted=null) {
  let rndchar = () => ALPHA.charAt(irand(ALPHA.length-1));
  let cs = null;
  do {
    cs = rndchar()+(Math.random()>0.98 ?rndchar():'')+irand(1, 9)+rndchar()+rndchar()+(Math.random()>0.1?rndchar():'')+(Math.random()>0.95 ?'/'+(Math.random()>=0.5?'P':'M'):'');
  }
  while (cs.split('/')[0] == (excepted??'').split('/')[0]);
  return cs;
}
function generateRandomRST() {
  let r = irand(4, 5);
  let s = irand(6, 9);
  let t = 9;
  if (s == 9 && Math.random()>0.6) s = t = 'N';
  else t = Math.random()>0.8 ? 8 : 9;
  if (s < 8) r = 4;
  if (r == 5 && s == 'N' && Math.random()>0.8) r = 'E';
  return ''+r+s+t;
}
function generateWRandomChar() {
  let rand = Math.random();
  return els[cdf.findIndex(el => rand <= el)];
}
function generateRandomString(chars, len) {
  return Array.apply(null, Array(len)).map(() => {
    return chars[irand(chars.length-1)];
  }).join('');
}
function generateRandomText(chars, grouplen, groupsnb) {
  if (grouplen != -1) grouplen = Math.max(1, Math.min(MAX_GROUP_LEN, grouplen));
  return Array.apply(null, Array(groupsnb)).map(() => generateRandomString(chars, grouplen<0?irand(1, MAX_GROUP_LEN):grouplen)).join(' ');
}
async function getUrl(url, bypass_cache=false, binary=false) {
  let rep = null;
  try {
    rep = await fetch(url, {'cache': window.navigator.onLine&&bypass_cache?'reload':'force-cache'});
    if (rep.status < 200 || rep.status >= 300) throw new Error();
    if (!binary) {
      rep = await rep.text();
    } else {
      rep = await rep.arrayBuffer();
    }
  } catch(e) {
    console.error(e);
    rep=null;
  }
  return rep;
}
function generateSimplePhrase() {
  let phrase = '';
  let rsp = (idx) => SIMPLEPHRASES[idx][irand(SIMPLEPHRASES[idx].length-1)];
  for (let i=0; i<cw_options.groupsnb; i++) {
    if (i>0) phrase += '  ';
    let art = rsp(0);
    let adj = rsp(1);
    if (art == 'A' && ['A','E','I','O','U'/*,'Y'*/].indexOf(adj[0])>-1)
      art = 'AN';
    phrase += art + ' ' + adj + ' ' + rsp(2);
  }
  return phrase;
}
function generateQSO() {
  let tmprnd = Math.random();
  let typqso = tmprnd>0.6?tmprnd>0.8?'SOTA':'POTA':'CQ';
  let callsign1 = generateRandomCallsign();
  let callsign2 = generateRandomCallsign(callsign1);
  let name1 = generateRandomFirstname();
  let name2 = generateRandomFirstname(name1.name);
  let genre1 = name1.genre;
  let genre2 = name2.genre;
  name1 = name1.name;
  name2 = name2.name;
  let qth1 = generateQTH();
  let qth2 = generateQTH(qth1);
  tmprnd = Math.random();
  let greet = tmprnd < 0.66 ? tmprnd < 0.33 ? 'GE' : 'GA' : 'GM';
  return QSOs[irand(QSOs.length-1)]
      .replaceAll('%TYPQSO%', typqso)
      .replaceAll('%IND1%', callsign1)
      .replaceAll('%IND2%', callsign2)
      .replaceAll('%NAME1%', name1)
      .replaceAll('%NAME2%', name2)
      .replaceAll('%GENRE1%', genre1=='M'?'OM':'YL')
      .replaceAll('%GENRE2%', genre2=='M'?'OM':'YL')
      .replaceAll('%RST1%', generateRandomRST())
      .replaceAll('%RST2%', generateRandomRST())
      .replaceAll('%PWR1%', ''+irand(1, 10)*10)
      .replaceAll('%PWR2%', ''+irand(1, 10)*10)
      .replaceAll('%QTH1%', qth1)
      .replaceAll('%QTH2%', qth2)
      .replaceAll('%GREET%', greet);
}
async function generateFreeText(minlength = 60, maxlength = 150) {
  // on peut appeler plusieurs fois les URL, normalement elles sont cachées
  loading();
  if (!window.freephrases) {
    let text = window.freetext ?? (await getUrl(FREETEXT_URL));
    let startoftext = 'CHAPTER I';
    let endoftext = '*** END OF THE '
    let idx = text?.indexOf(startoftext);
    if (idx>=0) {
      idx += startoftext.length;
      text = text.substring(idx).trim();
    }
    idx = text?.lastIndexOf(endoftext);
    if (idx>=0) {
      text = text.substring(0, idx).trim();
    }
    if (typeof text !== 'string' || text.length <= minlength) {
      alert('Unable to load free text (no internet connection ?)');
      window.freetext = null;
      return null;
    }
    window.freephrases = CWPlayer.cleanText(text.replaceAll(/Mr(s)?\./g, 'Mr$1'))
        .replaceAll(/\s+/g, ' ')
        .replaceAll(/\."/g, '".')
        .replaceAll(/^["']+\s*(["'])*/g, '$1')
        .split('.').map(t => t.trim())
        .filter(t => t.length >= minlength && t.length <= maxlength)
        .map(t => {
          const regclean = /^\s*'\s*[^\w]/g;
          while (regclean.test(t)) {
            t = t.replaceAll(regclean, '\'');
          }
          if (t.split('"').length%2 == 0) t += '"';
          return t.replaceAll(/"\s*"/g, '')
            .replaceAll(/([?!.])([^\s"])/g, '$1 $2')
            .replaceAll(/("[^"]*),"/g, '$1",');
        });
  }
  loading(false);
  return freephrases[irand(freephrases.length-1)];
}
async function generateText() {
  if (!cwplayer || cw_options.learn_mode) return;
  let cwgentext = '';
  if (!cw_options.freelisten) {
    cwplayer.Text = '';
    if (cw_options.simple_mode) {
      let oels = Array.isArray(els) ? els : [];
      if (cw_options.lesson == LSN_LETTERS) {
        els = ALPHA.split('');
      } else if (cw_options.lesson == LSN_NUMBERS) {
        els = NUMBERS.split('');
      } else if (cw_options.lesson == LSN_SYMBOLS) {
        els = SYMBOLS.split('');
      } else if (cw_options.lesson == LSN_CUSTOM) {
        els = cw_options.customset.split('').map(decodeProsigns).filter(v => v.length==1); // on ne veut pas des prosigns en mode simple
      } else {
        let maxlesson = Math.min(KOCHCARS.length-1, cw_options.lesson);
        els = KOCHCARS.slice(0, maxlesson+1);
        if (!cw_options.wrand && cw_options.weighlastletters) {
          // lettres "nouvelles"
          let newletters = KOCHCARS.slice(Math.max(0, maxlesson-2), maxlesson+1);
          // plus de poids pour les lettres nouvelles :
          // 1/4 des lettres doivent être les 'récentes'
          let nbtl = Math.floor(els.length+els.length/3);
          while (els.length < nbtl) els.push(...newletters);
        }
      }
      if (cw_options.wrand) {
        if (oels.length != els.length || els.length != pmf.length || els.some(e => !oels.includes(e))) {
          reinitPMF();
        }
      }
      cwgentext = cw_options.wrand ? generateWRandomChar() : generateRandomString(els, 1);
      if (cw_options.wrand) {
        wrandstat[cwgentext]++;
        let tmps = els.reduce((acc, cur) => acc += wrandstat[cur], 0);
        console.log(`distribution (${tmps} tirages) :`, els.reduce((acc, cur) => {acc[cur]=round(100*wrandstat[cur]/tmps, 1);if(acc[cur] == 0) delete acc[cur];return acc;}, {}));
        let penal = els.filter((e,i) => pmf[i]>1).sort((a,b) => pmf[els.indexOf(b)]-pmf[els.indexOf(a)]).map((e, i) => `\n${e} (${round2(pmf[els.indexOf(e)])})`);
        if (penal.length) console.log('penalites : '+penal.join(''));
      }
    } else if (cw_options.lesson==LSN_PROSIGNS) {
      cwgentext = generateRandomText(PROSIGNS, 1, cw_options.groupsnb);
    } else if (cw_options.lesson==LSN_CALLSIGNS) {
      cwgentext = Array.apply(null, Array(cw_options.groupsnb)).map(generateRandomCallsign).join(' ');
    } else if (cw_options.lesson==LSN_SIMPLE_PHRASES) {
      cwgentext = generateSimplePhrase();
    } else if (cw_options.lesson==LSN_QSO) {
      cwgentext = generateQSO();
    } else if (cw_options.lesson==LSN_FREE_TEXT) {
      cwgentext = await generateFreeText();
    } else {
      let letters = null;
      if (cw_options.lesson == LSN_LETTERS) {
        letters = ALPHA.split('');
      } else if (cw_options.lesson == LSN_NUMBERS) {
        letters = NUMBERS.split('');
      } else if (cw_options.lesson == LSN_SYMBOLS) {
        letters = SYMBOLS.split('');
      } else if (cw_options.lesson == LSN_CUSTOM) {
        letters = cw_options.customset.split('').map(decodeProsigns);
      }  else {
        let maxlesson = Math.min(KOCHCARS.length-1, cw_options.lesson);
        letters = KOCHCARS.slice(0, maxlesson+1);
        if (cw_options.weighlastletters) {
          // lettres "nouvelles"
          let newletters = KOCHCARS.slice(Math.max(0, maxlesson-2), maxlesson+1);
          // plus de poids pour les lettres nouvelles :
          // 1/4 des lettres doivent être les 'récentes'
          let nbtl = Math.floor(letters.length+letters.length/3);
          while (letters.length < nbtl) letters.push(...newletters);
        }
      }
      cwgentext = generateRandomText(letters, cw_options.grouplen, cw_options.groupsnb);
    }
    cwplayer.Text = cwgentext;
    cwplayer.Index=-1;
    return cwgentext;
  } else {
    cwplayer.Text = cw_options.simple_mode ? iptfree.value : cw_options.learn_mode ? iptlearn.Value : cwtext.value;
  }
}
function compareStrings(str1, str2, ignorecase = false) {
  str1 = str1.replaceAll(/\s+/g, ' ');
  str2 = str2.replaceAll(/\s+/g, ' ');
  if (ignorecase) {
    str1 = str1.toUpperCase();
    str2 = str2.toUpperCase();
  }

  function longestCommon(a1, b1, a2, b2) {
    const w = b2 - a2;
    let prevLen = new Int32Array(w + 1), curLen = new Int32Array(w + 1);
    let prevScore = new Int32Array(w + 1), curScore = new Int32Array(w + 1);
    let best = { score: 0, len: 0, i: 0, j: 0 };
    for (let i = a1; i < b1; i++) {
      const c = str1[i];
      const gain = c === ' ' ? 0 : 1;
      for (let j = a2; j < b2; j++) {
        const k = j - a2 + 1;
        if (c !== str2[j]) { curLen[k] = 0; curScore[k] = 0; continue; }
        curLen[k] = prevLen[k - 1] + 1;
        curScore[k] = prevScore[k - 1] + gain;
        if (curScore[k] > best.score || (curScore[k] === best.score && best.score > 0 && curLen[k] > best.len)) {
          best = { score: curScore[k], len: curLen[k], i: i - curLen[k] + 1, j: j - curLen[k] + 1 };
        }
      }
      [prevLen, curLen] = [curLen, prevLen];
      [prevScore, curScore] = [curScore, prevScore];
    }
    return best;
  }

  // Découpage récursif : on prend la plus longue sous-chaîne commune,
  // puis on cherche à gauche et à droite de celle-ci (dans les deux chaînes).
  // Les séquences sont donc toujours dans le même ordre et sans chevauchement.
  const sequences = [];
  (function split(a1, b1, a2, b2) {
    if (a1 >= b1 || a2 >= b2) return;
    const b = longestCommon(a1, b1, a2, b2);
    if (b.score === 0) return;
    split(a1, b.i, a2, b.j);
    sequences.push({ isrc: b.i, idst: b.j, text: str1.slice(b.i, b.i + b.len) });
    split(b.i + b.len, b1, b.j + b.len, b2);
  })(0, str1.length, 0, str2.length);

  const strip = s => s.replaceAll(' ', '');
  return {
    str1, str2,
    errors: strip(str1).length - sequences.reduce((acc, cur) => acc + strip(cur.text).length, 0),
    sequences
  };
}
const emptyChar = '&nbsp;';//'_';
function formatTestString({ str1, str2, sequences }) {
  const emptyCharTmp = '¤3MPTY¤';
  let escapeHtml = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const span = (cls, text) =>
    text ? `<span class="${cls}">${escapeHtml(text).replaceAll(emptyCharTmp, emptyChar)}</span>` : "";

  // Lettres manquantes : leur valeur attendue (str1), un caractère de remplacement, ou un span vide
  const missing = (srcPart) => {
    if (!srcPart) return "";
    return span("empty", emptyCharTmp.repeat(srcPart.length));                 // ex. "_"
  };

  function gap(srcGap, dstGap) {
    const n = Math.min(srcGap.length, dstGap.length);
    return (
      span("wrong", dstGap.slice(0, n)) +
      missing(srcGap.slice(n)) +
      span("invented", dstGap.slice(n))
    );
  }

  let html = "", i = 0, j = 0;
  for (const seq of sequences) {
    html += gap(str1.slice(i, seq.isrc), str2.slice(j, seq.idst));
    html += span("right", seq.text);
    i = seq.isrc + seq.text.length;
    j = seq.idst + seq.text.length;
  }
  html += gap(str1.slice(i), str2.slice(j));
  return html;
}
function key(value) {
  if (overlayloading.style.display==='flex') return;
  if (cw_options.simple_mode) {
    iptfree.value=value;
    iptfree.focus();
    verifyCW();
  } else if (cw_options.learn_mode) {
    iptlearn.value=value;
    lastkey = value;
    iptlearn.focus();
    verifyCW();
  } else {
    let sels = cwtext.selectionStart+1;
    cwtext.value = cwtext.value.substring(0, cwtext.selectionStart) + value + cwtext.value.substring(cwtext.selectionEnd);
    cwtext.focus();
    cwtext.selectionEnd = cwtext.selectionStart = sels;
  }
}
var fact = [];
function factorial(n) {
  if (n == 0 || n == 1)
    return 1;
  if (fact[n] > 0)
    return fact[n];
  return fact[n] = factorial(n-1) * n;
}
function combinaisons(array, length, action) {
  return array.flatMap((v, i) => {
    if (new Date().getTime() > window.intperm) return [];
    let ret = length > 1
    ? combinaisons(array.slice(i + 1), length - 1, action).map(w => [v, ...w])
    : [[v]];
    action(ret);
    return ret;
  });
}
function tryPopulateVoices() {
  if (window.anyvoice) return;
  window.voices = [];
  try {
    window.voices = synth?.getVoices().sort(function (a, b) {
      const aname = a.name.toUpperCase();
      const bname = b.name.toUpperCase();
  
      if (aname < bname) {
        return -1;
      } else if (aname == bname) {
        return 0;
      } else {
        return +1;
      }
    });
    window.anyvoice = Array.isArray(window.voices) && window.voices.length > 0;
    if (!anyvoice) {
      return;
    }
    window.voices.unshift({'name':' - none - ', 'lang':'deactivated'});
    voices.forEach(v => {
      let option = document.createElement("option");
      option.textContent = `${v.name} (${v.lang})`;
      selvoices.appendChild(option);
    });
    let onchangelang = (e) => {
      if (selvoices?.selectedIndex > -1 && Array.isArray(window.voices) && voices.length > selvoices.selectedIndex) {
        window.speechvoice = voices[selvoices.selectedIndex];
        if (window.localStorage) localStorage.setItem("speechlang", window.speechvoice?.lang);
      }
    };
    selvoices.addEventListener('change', onchangelang);
    let getLangStrict = (l) => l.trim().toLowerCase().replaceAll(/[^a-z]*/g, '');
    let getLang = (l) => l.trim().toLowerCase().match(/^[a-z]*/g)[0];
    let lang = navigator.language;
    if (window.localStorage) lang = localStorage.getItem("speechlang") ?? navigator.language;
    let navlang = getLangStrict(lang);
    let voiceindex = window.voices.findIndex(v => navlang == getLangStrict(v.lang));
    if (voiceindex < 0) {
      navlang = getLang(lang);
      voiceindex = window.voices.findIndex(v => navlang == getLang(v.lang));
    }
    if (voiceindex > -1) {
      selvoices.selectedIndex = voiceindex;
      onchangelang();
    }
    speechvoices.style.display = cw_options.learn_mode?'block':'none';
  } catch(e) {console.error(e);}
}
async function trySpeak(letter) {
  return new Promise(res => {
    try {
      if (typeof synth?.speaking !== 'boolean' || window.speechvoice?.lang == 'deactivated') {
        res();
        return;
      }
      if (synth.speaking) {
        synth.cancel();
      }
      window.synthutter = new SpeechSynthesisUtterance(letter);
      synthutter.onend = () => { window.synthutter = null; res(); };
      synthutter.onerror = () => { window.synthutter = null; res(); };
      if (window.speechvoice) {
        synthutter.voice = window.speechvoice;
        synthutter.lang = window.speechvoice.lang
      }
      synth.speak(synthutter);
    } catch(e) {
      console.error(e);
      res();
    }
  });
}
function percColor_og(perc) {
  let op = Math.trunc(50+perc/2);
  perc/=100;
  let r = Math.trunc(255-perc*255);
  let g = Math.trunc(127+perc*128);
  return `rgb(${r} ${g} 0 / ${op}%)`;
}
function coefColor_rg(coef, opacity) {
  let r = Math.trunc(Math.min(255, 510-coef*510));
  let g = Math.trunc(coef*200);
  return `rgb(${r} ${g} 0 / ${opacity})`;
}
function updateStatus() {
  let session = getSession();
  let perc = session.time/9; // 15'=900s
  let time = Math.round(session.time/60);
  if (time) time += ` minute${time>1?'s':''}`;
  else {
    time = Math.round(session.time);
    time += ` second${time>1?'s':''}`;
  }
  let statushtml = ` | <span id="sessionelm" title="Session time : ${time} (${Math.trunc(perc)}% of a 15 minutes/day goal)">&#x231A;`;
  perc = Math.min(100, perc);
  let color = percColor_og(perc);
  statushtml += `<span style="border:solid 1px black;padding:0px;display: inline-block;width: 20px;">
    <span style="background-color: ${color};height: 8px;width:${Math.round(perc*10)/10}%;display: inline-block;float: left;"></span></span>
  </span>`;
  sessionstatus.innerHTML = statushtml;
  getElements('#sessionelm')[0].addEventListener("click", getSessionsStats);
}
function getSessionsStats() {
  if (window.mobile) {
    alert(getElements('#sessionelm')[0].title);
  } else {
    console.log('sessions', sessions);
  }
}
function getSession() {
  if (typeof sessions !== 'object') {
    sessions = {};
  }
  let session = sessions[new Date().toISOString().substring(0, 10)];
  if (typeof session !== 'object' || typeof session.time !== 'number') {
    session = {'time' : 0};
    sessions[new Date().toISOString().substring(0, 10)] = session;
    saveSession();
  }
  return session;
}
function saveSession() {
  try {
    if (window.localStorage) localStorage.setItem('sessions', JSON.stringify(sessions));
  } catch(err){}
}
async function verifyCW(e) {
  if (!cwplayer || cwchecking) return;
  cwchecking = true;
  if (cw_options.learn_mode) {
    await verifyLearn(e);
  } else if (cw_options.simple_mode) {
    await verifySimple(e);
  } else {
    await verifyKoch(e);
  }
}
async function verifyLearn(e) {
  if (e?.keyCode == 16 || (e?.key.length>1 && e?.key != 'Unidentified')) { // shift et autres touches non imprimables
    cwchecking = false;
    return;
  }
  if (iptlearn.value == ' ') {
    if (CWPlayer.cleanText(lastkey ?? '').length) {
      // espace : on rejoue
      iptlearn.value = lastkey;
    } else {
      cwchecking = false;
      iptlearn.value = '';
      return;
    }
  }
  let cwcar = CWPlayer.cleanText(iptlearn.value);
  if (!cwcar.length) {
    cwchecking = false;
    return;
  }
  iptlearn.classList.add('blue', 'nocarret');
  iptlearnmorse.innerHTML = '';
  await cwplayer.stop();
  await cwplayer.play(cwcar);
  await Promise.race([trySpeak(cwcar), CWPlayer.delay(2)]);
  cwchecking = false;
  let tr = CWPlayer.translate(cwcar).split('').filter(s => ['.','-'].includes(s)).map(s => s == '.' ? DIT_SYMBOL : DAH_SYMBOL).join('');;
  iptlearnmorse.innerHTML = `<a href="#" onclick="verifyCW();return false;" title="replay">${tr}</a>`;
  await CWPlayer.delay(1);
  iptlearn.classList.remove('blue', 'nocarret');
}
async function verifySimple(e) {
  if (e?.keyCode == 16 || (e?.key.length>1 && e?.key != 'Unidentified') || !iptfree.value.length) { // shift et autres touches non imprimables
    cwchecking = false;
    return;
  }
  let updateStats = () => zoneresultfree.innerHTML = `Success rate : ${round(100*(freetotal-freeerr)/freetotal, 1)}% (${window.freetotal} symbols)`;
  let cwcar = iptfree.value;
  iptfree.value = '';
  zoneresultfree.classList.remove('blinking');
  if (zoneresultfree.innerHTML.startsWith('Press')) zoneresultfree.innerHTML = '';
  iptfree.classList.add('nocarret');
  if (cw_options.freelisten || cwcar==' ') {
    cwplayer.stop();
    iptfree.classList.add('blue');
    iptfree.value = '\u266A';
    cwplayer.play(cw_options.freelisten?cwcar:null).then(() => {
      iptfree.classList.remove('blue');
      iptfree.classList.remove('nocarret');
      iptfree.value = '';
      iptfree.focus();
      cwchecking = false;
    });
    return;
  }
  if (cwcar.toUpperCase() != cwplayer.Text[0]) {
    iptfree.classList.add('error');
    iptfree.value = '\u274C';//'ERROR';
    CWPlayer.delay(0.35).then(() => {
      iptfree.classList.remove('error');
      iptfree.classList.remove('nocarret');
      cwchecking = false;
    });
    cwplayer.stop();
    await cwplayer.playBoop();
    if (window.freefirsttry) {
      window.freefirsttry = false;
      window.freeerr++;
      if (cw_options.wrand) {
        // si on s'est trompé on incrémente la probabilité de tomber sur les deux lettres (seulement à la première erreur)
        [cwplayer.Text[0], cwcar.toUpperCase()].forEach(l => {
          let is = els.indexOf(l);
          if (is > -1) {
            pmf[is]+=2;
          }
        });
        updateCDF();
      }
    }
    iptfree.value = '';
    updateStats();
  } else {
    if (window.freefirsttry) {
      if (cw_options.wrand) {
        const maxtime = 4;
        let ttime = 0;
        if (simplemode_starttime>0) {
          ttime = (new Date() - simplemode_starttime)/1000;
          // on ne tient pas compte des temps de réponses trop long pour le calcul de la moyenne
          if (ttime < maxtime) {
            window.wrandtimes.push(ttime);
          }
        }
        // on attend 5 tirages significatifs avant de calculer les probabilités basées sur les temps de réponse
        if (ttime > 0 && window.wrandtimes.length > 5) {
          let is = els.indexOf(cwplayer.Text[0]);
          if (is > -1) {
            let mtime = window.wrandtimes.reduce((a,c) => a+c)/window.wrandtimes.length;
            let diff = ttime - mtime;
            if (diff < 0) {
              // si on répond plus vite que d'habitude on baisse d'1/4 la probabilité de tomber sur cette lettre (sans descendre sous 1)
              pmf[is] -= round3(pmf[is]*0.25);
              pmf[is] = Math.max(1, pmf[is]);
            } else {
              // sinon on l'augmente d'autant qu'on est lent (mais on plafonne pour ne pas trop augmenter drastiquement d'un coup)
              pmf[is] += Math.min(2, diff);
            }
            updateCDF();
          }
        }
      }
    }
    iptfree.classList.add('ok');
    iptfree.value = '\u2714';//'GOOD !';
    if (cwplayer.Playing) {
      cwplayer.stop();
      await CWPlayer.delay(0.25);
    }
    await generateText();
    simplemode_starttime = new Date(); // au cas où on répond avant la fin du prochain play()
    let p = [CWPlayer.delay(0.35), cwplayer.play().then(() => simplemode_starttime = new Date())];
    Promise.race(p).then(() => {
      iptfree.classList.remove('ok');
      iptfree.classList.remove('nocarret');
      iptfree.value = '';
      cwchecking = false;
    });
    updateStats();
    window.freetotal++;
    window.freefirsttry = true;
  }

  if (cw_options.wrand && cw_options.displaystatistics) {
    let lpmf = pmf.map((v,i) => ({'l':els[i], 'p':v})).filter(v => v.p>1).sort((a,b) => b.p-a.p);
    const maxitems = 140;
    if (lpmf.length > maxitems) {
      //zoneresultfree.title += ` (${lpmf.length-maxitems} not shown)`;
    }
    lpmf = lpmf.slice(0, maxitems);
    let color = (q) => `rgb(${round(255*q)},${round(255*(0.75-q/2))},0)`;
    let h = lpmf.map((l,i) => {
      let p = Math.min(6, l.p);
      return `<span class="histocdf" style="height: ${3*p}px; background:${color(p/6)}" title="${Math.round(l.p*10)/10} times more likely to occur">&nbsp;</span>${l.l} `;
    }).join('');
    zoneresultfree.innerHTML += `<div>${h}</div>`;
  }

  iptfree.focus();
}
async function verifyKoch(e) { // KOCH MODE
  if (cw_options.freelisten) {
    cwchecking = false;
    return;
  }
  if (cwplayer.Playing) cwplayer.stop();
  cwsbm.disabled = true;
  let prosign = cw_options.lesson == LSN_PROSIGNS;
  let cleanText = (t) => encodeProsigns(CWPlayer.cleanText(t.trim()).replaceAll('\t', ' '));//.replaceAll(/[{}]/g, '');
  let extractfn = (t) => [cleanText(t)];
  // hormis pour les QSOs, le texte libre et les phrases simples on travaille par mot => on recompare mot par mot
  if (cw_options.lesson <= LSN_CALLSIGNS) {
    extractfn = (t) => cleanText(t).split(' ').filter(e => e.length > 0);
  }
  if (prosign && cwtext.value.trim().length) cwtext.value = cwtext.value.replaceAll(/\s+/g, ' ').replaceAll(/[{}]/g, '').split(' ').map(v=>`{${v}}`).join(' ');
  else if (cw_options.lesson == LSN_QSO) PROSIGNS.map(p => p.replaceAll(/{|}/g, '')).forEach(p => cwtext.value = cwtext.value.replaceAll(new RegExp(`(?<!\{)\\b${p}\\b(?!\})`, 'g'), `{${p}}`));
  let inpt = extractfn(cwtext.value).map(e => e.replaceAll(/\s+/g, ' '));
  let verif = extractfn(cwplayer.Text).map(e => e.replaceAll(/\s+/g, ' '));
  let results = verif.map((a, i) => compareStrings(a, inpt[i] ?? ''));
  let nbchars = prosign ? verif.length : verif.reduce((acc, cur) => acc+cur.length, 0);
  let nberr = results.reduce((acc, cur) => acc+cur.errors, 0);
  let maxerrs = nberr;
  if (inpt.length < verif.length) {
    // on cherche si par hasard il n'y aurait pas eu un oubli d'espace
    let toobigwords = cw_options.grouplen < 0 ? [] : inpt.filter(ipt => ipt.length > cw_options.grouplen && ipt.length%cw_options.grouplen == 0);
    if (cw_options.grouplen > 0 && toobigwords.length > 0) {
      let newinpts = [];
      for (let i=0; i<inpt.length; i++) {
        if (inpt[i].length>cw_options.grouplen && inpt[i].length%cw_options.grouplen==0) {
          newinpts.push(...inpt[i].match(new RegExp(`.{1,${cw_options.grouplen}}`, 'g')));
        } else {
          newinpts.push(inpt[i]);
        }
      }
      inpt = newinpts;
      results = verif.map((a, i) => compareStrings(a, inpt[i] ?? ''));
      nberr = results.reduce((acc, cur) => acc+cur.errors, 0);
    }
  }
  if (inpt.length < verif.length) {
    if (confirm('Warning : it seems that you have not entered enough groups, are you sure to proceed to verification?')) {
      let nbtofill = verif.length-inpt.length;
      // on tente de trouver l'emplacement du/des mot(s) qui manque(nt)
      inpt.push(...Array(nbtofill).fill('')); // on insère pour permettre aux insertions de combinaisons de fonctionner sans soucis
      // on va faire toutes les combinaisons possible pour insérer les 'nbtofill' mots manquants
      // pour chaque combinaison on va calculer le nombre d'erreur et on prendra la combinaison avec le plus faible taux d'erreur
      if (inpt.reduce((a,c)=>a+=c.length,0)>0 && factorial(verif.length)<Number.MAX_VALUE) {
        let temperr = Number.MAX_VALUE;
        let minerrindice = null;//Array(nbtofill).fill(0).map((_,i) => inpt.length-(nbtofill-i)); // valeur par défaut au cas où le traitement est interrompu
        let inpttmp = null;
        loading();
        await CWPlayer.delay(0.05);//sinon l'overlay de chargement ne s'affiche pas
        window.intperm = new Date().getTime() + 5000; // 5s max de traitement
        combinaisons(Array(verif.length).fill(0).map((_,i) => i), nbtofill, perms => perms.forEach(perm => {
          if (perm.length != nbtofill || new Date().getTime() > window.intperm) return;
          inpttmp = inpt.slice();
          for (let y=0; y<nbtofill; y++) {
            inpttmp.splice(perm[y], 0, '');
          }
          results = verif.map((a, i) => compareStrings(a, inpttmp[i] ?? ''));
          nberr = results.reduce((acc, cur) => acc+cur.errors, 0);
          if (nberr < temperr) {
            temperr = nberr;
            minerrindice = perm.slice();
          }
          //inpttmp.splice(-1*nbtofill);
        }));
        loading(false);
        if (minerrindice == null || new Date().getTime() > window.intperm) {
          // emplacements d'origine (en fin de chaîne)
          minerrindice = Array(nbtofill).fill(0).map((_,i) => inpt.length-(nbtofill-i));
        }
        // on a trouvé l'emplacement, on insère et on compare définitivement
        for (let y=0; y<nbtofill; y++) {
          inpt.splice(minerrindice[y], 0, '');
        }
        results = verif.map((a, i) => compareStrings(a, inpt[i] ?? ''));
        nberr = results.reduce((acc, cur) => acc+cur.errors, 0);
      }
    } else {
      cwsbm.disabled = false;
      cwchecking = false;
      return;
    }
  }
  results.forEach(r => {
    r.kqual = 1;
    if (r.errors) {
      r.kqual = (!r.errors || !r.str1.length) ? 1 : (1 - r.errors / Math.max(r.str1.length, 1));
      /* la fonction de comparaison fonctionne mal pour les chaines encodées
      // on compte l'éloignement des symboles : C n'est pas très loin de Y
      let rsymb = compareStrings(CWPlayer.translate(r.str1), CWPlayer.translate(r.str2));
      rsymb.errors = Math.min(rsymb.errors, rsymb.str1.length);
      r.kqual = (!rsymb.errors || !rsymb.str1.length) ? 1 : (1 - rsymb.errors / Math.max(rsymb.str1.length, 1));
      */
    }
    // hormis pour les QSOs on travaille par mot
    if (cw_options.lesson <= LSN_CUSTOM) {
      r.str1 = r.str1.replaceAll(/\s/g, '\n');
      r.str2 = r.str2.replaceAll(/\s/g, '\n');
      r.str2html = formatTestString(r).replaceAll(/\s/g, '<BR>').replaceAll('<span<BR>class="', '<span class="');
    } else {
      r.str2html = formatTestString(r);
    }
    r.str1 = decodeProsigns(r.str1);
    r.str2 = decodeProsigns(r.str2);
    r.str2html = decodeProsigns(r.str2html);
  });
  // bug : cwplayer.Text='T5TWR DE N8LRT R FB ROBERT NICE TO MEET YOU BT THE RIG HR IS A KNWD TS-570D AT QRP 5W TO AN ATTIC RANDOM WIRE BT THE WX LITE SNOW ES 33 DEGREES HW? AR T5TWR DE N8LRT KN', cwtext.value='T5TWR DE N8LRT R FB ROBERT NICE TO MEET YOU BT THE RIG HR IS A KNWD TS-570D AT QRP 5W TO AN ATTIC RANDOM WIRE BT THE WX LITE SNOW ES 33 DEGREES HW? AR T5TWR N8LRT KN'
  let perc = (nbchars-nberr)*100/nbchars;
  perc = round(perc, 1);
  let stats = [`${nbchars-nberr}/${nbchars} characters sent`];
  let missing = results.reduce((a,c) => a+=(c.str2html.match(new RegExp(emptyChar, 'g')) || []).length, 0);
  if (missing > 0) stats.push(`${missing} missing${missing>1?'s':''}`);
  if (nberr > missing) stats.push(`${nberr-missing} error${nberr-missing>1?'s':''}`);
  zonerestext.innerHTML = `<h5><span id="scoreperc">${perc}%</span> success rate</h5><small>(${stats.join(', ')})</small><BR>`;
  getElements('#scoreperc')[0].classList.add(perc<80?'error-text':perc<90?'warning-text':'ok-text');
  let restable = '<table><th>original</th><th>input</th><th>copy</th>';
  let barcol = (per, col) => `<div style="width: ${per}%;background-color: ${col};">&nbsp;</div>`;
  results.forEach(r => {
    restable += `<tr><td><span><a href="#" title="listen" name="listen" onclick="listen('${r.str1.replaceAll('<BR>', ' ').replaceAll('\'', '\\\'').replaceAll('"', '&quot;')}', this);">${r.str1}</a></span></td>`;
    restable += `<td><a href="#" title="listen" name="listen" onclick="listen('${r.str2.replaceAll('\'', '\\\'').replaceAll('"', '&quot;')}', this);">${r.str2html}</a></td>`;
    let color = coefColor_rg(r.kqual, 0.3);
    let kqual = Math.round(r.kqual*100);
    restable += `<td title="${kqual}% copy">${barcol(100, coefColor_rg(r.kqual, 0.1))}${barcol(kqual, color)}${r.sequences.reduce((a,c) => a+=c.text.replaceAll(' ','').length, 0)}</td></tr>`;
  });
  restable += '</table>';
  zonerestext.innerHTML += restable;

  retrynxt.style.display = cw_options.lesson <= KOCHCARS.length-1 && perc>=90?'inline-block':'none';
  zoneresult.style.display = 'inline-block';
  keyboard.style.display = 'none';
  cwsbm.disabled = false;
  cwchecking = false;
}
async function listen(text, elem) {
  if (cwplayer.Playing) {
    cwplayer.stop();
  }
  getElements('a[name="listen"]').forEach(e => e.classList.remove('active'));
  if (elem) elem.classList.add('active');
  cwsbm.disabled = true;
  cwplayer.PreDelay=0.05;
  // Prosigns
  if (cw_options.lesson == LSN_PROSIGNS) text = `{${text}}`;
  cwplayer.Index=-1;
  cwplayer.play(text);
}
async function tryMinify(js) {
  return new Promise(async res => {
    try {
      let minifierjs = await Promise.all(MINIFIER_URLS.map(url => getUrl(url, true)));
      minifierjs.forEach(eval);
      if (typeof window.Terser?.minify !== 'function') {
        res(js);
        return;
      }
      let minjs = (await Terser.minify(js))?.code ?? js;
      res(minjs);
    } catch (e) {
      console.error(e);
      res(js);
    }
  });
}
async function tryLoadFFlate() {
  return new Promise(async res => {
    try {
      let compressjs = await getUrl(COMPRESS_URL, true);
      eval(compressjs);
      let base64js = await getUrl(BASE64_URL, true);
      eval(base64js);
      res([compressjs, base64js]);
    } catch (e) {
      console.error(e);
      res(['','']);
    }
  });
}
function download(data, filename="cw_trainer.html") {
  let url = window.URL.createObjectURL(new Blob([data], {type: 'text/plain'}));
  let a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();    
  a.remove();
}
async function selfDownload() {
  loading();
  let dlpromises = [getUrl(window.location.href, true)];
  if ((!window.cwt_packed || !window.freetext) && confirm('Include Oliver Twist (required for offline free text mode)?\nThis will add ~1MB to the final page.')) {
    dlpromises.push(getUrl(FREETEXT_URL, true));
  }
  let [page, ot] = await Promise.all(dlpromises).catch(console.error);
  if (!page) {
    loading(false);
    if (!window.cwt_packed) {
      message('no connection !', 'error');
    } else {
      page = document.querySelectorAll( '*' )[0].outerHTML;
      download(page);
      alert('you seem to be offline ; a copy of the current page has been used');
    }
    return;
  }
  if (!ot && window.cwt_packed && window.freetext) {
    ot = window.freetext;
  }
  if (!window.cwt_packed) {
    const regstyle = /<link\s+[^>]*href\s*=\s*"([^"]+)"[^>]*>\s*\r?\n?/gi;
    let css = '';
    let occ = [...page.matchAll(regstyle)];
    for (let i=0; i<occ.length; i++) {
      let isicon = occ[i][0].indexOf('icon') > -1;
      let data = await getUrl(occ[i][1], true, isicon) ?? '';
      if (isicon) {
        let bdata = '';
        let bytes = new Uint8Array(data);
        let len = bytes.byteLength;
        for (let i = 0; i < len; i++) {
          bdata += String.fromCharCode( bytes[ i ] );
        }
        data = `\u003clink rel="icon" type="image/x-icon" href="data:image/x-icon;base64, ${window.btoa(bdata)}">`;
        page = page.replace(occ[i][0], data);
      } else if (data.trim().length > 0) {
        css += data+'\n';
        page = page.replace(occ[i][0], '');
      }
    }
    const regscript = /<script\s+src\s*=\s*"([^"]+)"\s*>\s*<\/script>\s*\r?\n?/gi;
    occ = [...page.matchAll(regscript)];
    let script = '';
    for (let i=0; i<occ.length; i++) {
      let s = await getUrl(occ[i][1], true);
      if (!s) continue;
      script += s + '\n';
      if (i>0) {
        page = page.replace(occ[i][0], '');
      }
    }
    let compress = false, compressjs = '', base64js = '';
    if (ot) {
      [compressjs, base64js] = await tryLoadFFlate();
      compress = typeof window.fflate?.compressSync === 'function' && typeof window.Base64?.fromUint8Array === 'function';
      script += 'var cwt_freetextpacked=true;var freetext = `'+ot.replaceAll('`', '\\`')+'`;\n';
    }
    if (!compress && css.length) {
      page = page.replace('\u003c/body\u003e', '\u003cstyle\u003e\n'+css.replaceAll('$', '$$$$')+'\u003c/style\u003e\n\u003c/body\u003e\n');
    }
    if (script) {
      script = await tryMinify(script);
      if (compress) {
        let compressfn = (str) => Base64.fromUint8Array(fflate.compressSync(fflate.strToU8(str)));
        script = `var cwt_packed=true;
  try {
    ${compressjs}
    ${base64js}
    let js='${compressfn(script)}';
    let css='${compressfn(css)}';
    let decompfn = (str) => fflate.strFromU8(fflate.decompressSync(Base64.toUint8Array(str)));
    eval(decompfn(js));
    if (css.length) {
      let style = document.createElement('style');
      document.head.appendChild(style);
      style.type = 'text/css';
      style.appendChild(document.createTextNode(decompfn(css)));
    }
  } catch (e) {
    console.error(e);
    alert('Error during initialization. Either the download was corrupted or your browser is too old!!!');
  }
  `;
      } else {
        script = 'var cwt_packed=true;\n'+script;
      }
      page = page.replace(occ[0][0], '\u003cscript\u003e\n'+script.replaceAll('$', '$$$$')+'\u003c/script\u003e');
    }
  } else if (ot && !window.cwt_freetextpacked) {
    page = page.replace('\u003c/script\u003e', 'var freetext = `'+ot.replaceAll('`', '\\`')+'`;\n\u003c/script\u003e');
  }
  download(page);
  loading(false);
}
function generateKeyboard() {
  keyboard.innerHTML = '';
  let keybhtml = '';
  Object.keys(CWPlayer.morse).forEach(c => {
    if ((c>='A'&&c<='Z') || c==' ' || c=='\u00b6') return;
    else if (c == '"') c = '&quot;';
    keybhtml += `<input type="button" value="${c}">`;
    if (c == '9') keybhtml += '<BR>';
  });
  keyboard.innerHTML = keybhtml;
  getElements('#keyboard input').forEach(i => i.onclick=key.bind(i, i.value));
}
function setMinMax() {
  selwpm.min = CWPlayer.MIN_WPM;
  selwpm.max = CWPlayer.MAX_WPM;
  seleffwpm.min = CWPlayer.MIN_WPM;
  seleffwpm.max = CWPlayer.MAX_WPM;
  selews.min = CWPlayer.MIN_EWS;
  selews.max = CWPlayer.MAX_EWS;
}
function decodeParam(val, i) {
  // hormis le cumstomset tout est en numerique
  if (i != 14) {
    val = parseFloat(val);
    if (isNaN(val)) return;
  }
  switch (i) {
    case 0:
      cw_options.lesson = Math.max(1, Math.min(maxlessons, Math.trunc(val)));
      break;
    case 1:
      cw_options.wpm = Math.max(CWPlayer.MIN_WPM, Math.min(CWPlayer.MAX_WPM, Math.trunc(val)));
      break;
    case 2:
      cw_options.eff = Math.max(CWPlayer.MIN_WPM, Math.min(CWPlayer.MAX_WPM, Math.trunc(val)));
      break;
    case 3:
      cw_options.grouplen = Math.max(-1, Math.min(MAX_GROUP_LEN, Math.trunc(val)));
      if (cw_options.grouplen == 0) cw_options.grouplen = 1;
      break;
    case 4:
      cw_options.groupsnb = Math.max(1, Math.min(250, Math.trunc(val)));
      break;
    case 5:
      cw_options.tone = Math.max(CWPlayer.MIN_TONE, Math.min(CWPlayer.MAX_TONE, Math.trunc(val)));
      break;
    case 6:
      cw_options.ews = Math.max(CWPlayer.MIN_EWS, Math.min(CWPlayer.MAX_EWS, val));
      break;
    case 7:
      cw_options.simple_mode = val === 1;
      break;
    case 8:
      cw_options.freelisten = val === 1;
      break;
    case 9:
      cw_options.weighlastletters = val === 1;
      break;
    case 10:
      cw_options.keyqual = Math.max(CWPlayer.MIN_KEYQUAL, Math.min(CWPlayer.MAX_KEYQUAL, val));
      break;
    case 11:
      cw_options.volume = Math.max(0, Math.min(1, val));
      break;
    case 12:
      cw_options.learn_mode = val === 1;
      break;
    case 13:
      cw_options.wrand = val === 1;
      break;
    case 14:
      try {
        val = atob(val);
      } catch(e) {
        val = null;
      }
      cw_options.customset = cleanCustomset(val);
      break;
    case 15:
      cw_options.qrn = Math.max(CWPlayer.MIN_QRN, Math.min(CWPlayer.MAX_QRN, val));
      break;
    case 16:
      cw_options.qrm = Math.max(MorsePlayer.MIN_QRM, Math.min(MorsePlayer.MAX_QRM, val));
      break;
    case 17:
      cw_options.headphone_fix = val === 1;
      break;
    case 18:
      cw_options.qsb = Math.max(CWPlayer.MIN_QSB, Math.min(CWPlayer.MAX_QSB, val));
      break;
  }
}
function deferredSaveParam() {
  // permet d'éviter de freezer quand on bouge le curseur de volume. https://issues.chromium.org/issues/40113103
  window.clearTimeout(window.timeoutSaveParams);
  window.timeoutSaveParams = window.setTimeout(saveParams, 250);
}
function saveParams() {
  let params = [sellesson.value,
  	selwpm.value,
  	seleffwpm.value,
  	grplen.value,
  	groupsnb.value,
  	cw_options.tone,
  	round2(selews.value),
  	(cw_options.simple_mode?1:0),
  	(cw_options.freelisten?1:0),
  	(cw_options.weighlastletters?1:0),
  	round2(cw_options.keyqual),
  	round2(cw_options.volume),
  	(cw_options.learn_mode?1:0),
  	(cw_options.wrand?1:0),
  	btoa(cw_options.customset),
  	round3(cw_options.qrn),
  	round3(cw_options.qrm),
  	(cw_options.headphone_fix?1:0),
  	round3(cw_options.qsb)];
  params = encodeURIComponent(params.join(HASHSEP));
  try {
    window.name = params;
    localStorage.setItem("params", params);
  } catch(e) {}
  window.location.hash = params;
}
function loadParams() {
  let fromhash = false;
  let extractParams = (p) => p.split(HASHSEP);
  let params = decodeURIComponent(window.location.hash.substring(1));
  if (typeof params === 'string' && params?.trim().length > 0) {
    fromhash = true;
    extractParams(params).forEach(decodeParam);
  }
  try {
    if (typeof window.localStorage === 'object' && typeof localStorage.getItem === 'function') {
      params = localStorage.getItem("params");
    }
  } catch(e) {}
  params = decodeURIComponent(params ?? window.name);
  if (typeof params === 'string' && params?.trim().length > 0) {
    // les parametres du hash sont prioritaires sur ceux du localstorage (excepté le volume)
    if (!fromhash) {
      extractParams(params).forEach(decodeParam);
    } else {
      // si dispo en localStorage, le volume est prioritaire sur sa valeur trouvée dans l'URL
      let volume = extractParams(params)[11];
      if (volume) {
        decodeParam(volume, 11);
      }
    }
  }
}
function isTouchDevice() {
  return (('ontouchstart' in window) ||
     (navigator.maxTouchPoints > 0) ||
     (navigator.msMaxTouchPoints > 0));
}
function showKeyboard(evt) {
  if (disablekb.checked || zoneresult.style.display=='block') return;
  keyboard.style.display = 'block';
}
function hideKeyboard(evt) {
  // on ne ferme pas le clavier dans ce cas
  if (evt && (keyboard.contains(evt.relatedTarget) || evt.relatedTarget?.type=='button')) return;
  keyboard.style.display = 'none';
}
function loading(load=true) {
  window.isLoading = !!load;
  if (typeof load === 'string') loadingzone.innerHTML= load;
  overlayloading.style.display = load?'flex':'none';
  loadingzone.style.display = load?'block':'none';
}
function message(msg='', style=null) {
  msg = typeof msg !== 'string' ? '' : msg;
  if (msg.trim().length <= 0) return;
  toaster.style.visibility = 'visible';
  toaster.removeAttribute('class');
  // https://stackoverflow.com/a/16619298/1346098
  window.setTimeout(() => {
    toaster.innerHTML = msg;
    toaster.classList.add('slidein');
    if (style) {
      toaster.classList.add(style);
    }
  }, 1);
}
function cleanCustomset(cs) {
  cs = [...new Set(encodeProsigns(CWPlayer.cleanText(typeof cs === 'string'?decodeProsigns(cs):'')).replaceAll(/\s/g, '').split(''))];
  if (!cs.length) {
    cs = Array.from(KOCHCARS);
  }
  return cs.sort().join('');
}
function displayCustomSet(e) {
  let display = cscustom.style.display != 'flex';
  if (typeof e == 'boolean') display = e;
  let closing = cscustom.style.display == 'flex' && !display;
  cscustom.style.display = display?'flex':'none';
  overlayloading.style.display = display?'flex':'none';
  if (!display) {
    if (closing && current_customset.length && current_customset != cw_options.customset) {
      cw_options.customset = current_customset;
      updateValues();
    }
    return;
  }
  let cats = [
    [ALPHA.split(''),'Alpha'],
    [NUMBERS.split(''),'Numbers'],
    [SYMBOLS.split(''),'Symbols'],
    // Certains prosigns sont en double, ils sont donc triés par représentation en morse
    [PROSIGNS.sort((a, b) => CWPlayer.translate(a).localeCompare(CWPlayer.translate(b))).map(p => p.replaceAll(/[{}]/g, '')), 'Prosigns']
  ];
  if (customsetcnt.innerText.trim().length <= 0) {
    let updateCustomSetFromCb = () => {
      let customsetvals = [];
      cats.forEach(([cscl,csclass], ikcl) => {
        let gclassname = `cb-customset-${csclass.toUpperCase()}`;
        if (document.getElementById(gclassname).checked) {
          if (ikcl == 3) cscl = cscl.map(s => encodeProsigns(`{${s}}`));
          customsetvals.push(...cscl);
        } else {
          cscl.forEach((s, i) => {
            if (document.getElementById(`${gclassname}-${i}`).checked) {
              if (ikcl == 3) s = encodeProsigns(`{${s}}`);
              customsetvals.push(s);
            }
          });
        }
      });
      current_customset=cleanCustomset(customsetvals.join(''));
      customsettext.value=decodeProsigns(current_customset);
    };
    let cs = '';
    cats.forEach(([cscl,csclass], ikcl) => {
      let gclassname = `cb-customset-${csclass.toUpperCase()}`;
      cs += `<fieldset id="fs-customset-${csclass.toUpperCase()}"><legend><label><input type="checkbox" id="${gclassname}"/>${csclass}</label></legend>`;
      cscl.forEach((s, i) => {
        let sm = s;
        if (s.length > 1) sm = `{${s}}`;
        cs += `<label title="${CWPlayer.translate(sm).split('').join(' ')}"><input type="checkbox" name="${gclassname}" id="${gclassname}-${i}"/>${s}</label>`;
      });
      cs += '</fieldset>';
    });
    customsetcnt.innerHTML = cs;
    cats.forEach(([cscl,csclass], ikcl) => {
      let gclassname = `cb-customset-${csclass.toUpperCase()}`;
      let cbg=document.getElementById(gclassname);
      cbg.addEventListener('click', (e) => {
        cscl.forEach((v,i) => {
          document.getElementById(`${gclassname}-${i}`).checked = cbg.checked;
        });
        updateCustomSetFromCb();
      });
      cscl.forEach((v,i) => {
        let cb=document.getElementById(`${gclassname}-${i}`);
        cb.addEventListener('click', e => {
          cbg.checked = ![...document.getElementsByName(gclassname)].some(cbt => !cbt.checked);
          updateCustomSetFromCb();
        });
      });
    });
    /*let customsettextchange = (e) => {
      console.log('change', customsettext.value);
    };
    customsettext.addEventListener('change', customsettextchange);
    customsettext.addEventListener('keyup', customsettextchange);*/
  }
  let csvalues = cleanCustomset(cw_options.customset).split('');
  cats.forEach(([cscl,csclass], ikcl) => {
    let allchecked = true;
    cscl.forEach((v,i) => {
      if (ikcl == 3) v = encodeProsigns(`{${v}}`);
      let checked = csvalues.includes(v);
      document.getElementById(`cb-customset-${csclass.toUpperCase()}-${i}`).checked = checked;
      if (!checked) {
        allchecked = false;
        return;
      }
    });
    document.getElementById('cb-customset-'+csclass.toUpperCase()).checked = allchecked;
  });
  customsettext.value=decodeProsigns(cw_options.customset);
}
function lessonchanged() {
  if (sellesson.value == LSN_CUSTOM) {
    displayCustomSet();
  }
  updateValues();
}
window.addEventListener("load", async () => {
  // https://stackoverflow.com/a/25325330
  getElements('*[id]').forEach(e => {
    window[e.id] = e;
  });
  window.modelinks = getElements("a[name='modes']");
  setMinMax();
  let grplen_options = '';
  for (let i=1; i<=MAX_GROUP_LEN; i++) {
    grplen_options += `<option value="${i}">${i}</option>`;
  }
  grplen.innerHTML += grplen_options;
  window.maxlessons = Math.max.apply(null, getElements('#sellesson>option').map(o => parseInt(o.value, 10)));
  loadParams();
  sellesson.value = cw_options.lesson;
  selwpm.value = cw_options.wpm;
  seleffwpm.value = cw_options.eff;
  grplen.value = cw_options.grouplen;
  groupsnb.value = cw_options.groupsnb;
  selews.value = cw_options.ews;
  cwplayer.addEventListener('play', () => {
    // on ne focus le texte que si on vient de démarrer la lecture, qu'on est en mode normal et qu'on est pas en train d'écouter un résultat
    if (!cw_options.simple_mode && !cw_options.learn_mode && !cw_options.freelisten && !getElements('a[name="listen"].active').length && cwplayer.CurrentTime < 0.5) {
      cwtext.focus();
    }
    lastplaystart = new Date().getTime()/1000 + (cwplayer.CurrentTime<cwplayer.PreDelay ? cwplayer.PreDelay-cwplayer.CurrentTime : 0);
  });
  let stopsessiontime = () => {
    let timeplayed = new Date().getTime()/1000 - lastplaystart;
    if (timeplayed<0 || lastplaystart<=0) return;
    lastplaystart = 0;
    getSession().time += timeplayed;
    updateStatus();
    saveSession();
  };
  cwplayer.addEventListener('pause', stopsessiontime);
  cwplayer.addEventListener('stop', stopsessiontime);
  cwplayer.addEventListener('record', () => {
    cwplayer.on('stop', _ => loading(false));
    loading();
  });
  cwplayer.addEventListener('parameterchanged', (arg) => {
    if (arg == 'AutoPlay') {
      message(`Autoplay ${cwplayer.AutoPlay?'':'de'}activated!`);
    } else if (arg == 'Tone') {
      cw_options.tone = cwplayer.Tone;
      saveParams();
    } else if (arg == 'Volume') {
      cw_options.volume = cwplayer.Volume;
      deferredSaveParam();
    } else if (arg == 'KeyingQuality') {
      cw_options.keyqual = cwplayer.KeyingQuality;
      saveParams();
    } else if (arg == 'QRN') {
      cw_options.qrn = cwplayer.QRN;
      deferredSaveParam();
    } else if (arg == 'QSB') {
      cw_options.qsb = cwplayer.QSB;
      deferredSaveParam();
    } else if (arg == 'QRM') {
      cw_options.qrm = cwplayer.QRM;
      deferredSaveParam();
    } else if (arg == 'WPM') {
      selwpm.value = cw_options.wpm = cwplayer.WPM;
      saveParams();
    } else if (arg == 'EffWPM') {
      seleffwpm.value = cw_options.eff = cwplayer.EffWPM;
      saveParams();
    } else if (arg == 'EWS') {
      selews.value = cw_options.ews = cwplayer.EWS;
      saveParams();
    } else if (arg == 'HPFix') {
      cw_options.headphone_fix = cwplayer.HPFix;
      saveParams();
    } else if (arg == 'Text') {
      newexercice = true;
    }
  });
  // sur les périphériques à clavier virtuel on rajoute un autre clavier pour les touches spéciales
  // difficilement accessibles sur les claviers virtuels (soft keyboards)
  if (window.mobile = isTouchDevice()) {
    generateKeyboard();
    zonedkb.style.display = 'initial';
    if (document.activeElement === cwtext || document.activeElement === iptfree || document.activeElement === iptlearn) {
      showKeyboard();
    }
    cwtext.addEventListener("focus", showKeyboard);
    iptfree.addEventListener("focus", showKeyboard);
    iptlearn.addEventListener("focus", showKeyboard);
    cwtext.addEventListener("focusout", hideKeyboard);
    iptfree.addEventListener("focusout", hideKeyboard);
    iptlearn.addEventListener("focusout", hideKeyboard);
  }
  cwtext.addEventListener("focusout", () => {cwtext.value=CWPlayer.cleanText(cwtext.value);});
  modelinks.forEach(a => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      let mode = e?.srcElement?.dataset.mode;
      if ((mode == 'simple' && cw_options.simple_mode) || (mode == 'learn' && cw_options.learn_mode) || (mode == 'koch' && !cw_options.simple_mode && !cw_options.learn_mode)) return false;
      cw_options.simple_mode = mode == 'simple';
      cw_options.learn_mode = mode == 'learn';
      // sinon provoque des incompréhensions en changeant d'onglet
      cw_options.freelisten = chkfreelisten.checked = false;
      updateValues();
      return false;
    })
  });
  updateValues();
  cheatsheet.addEventListener("click", displayMorseCode);
  morseclosebtn.addEventListener("click", displayMorseCode);
  morsehidesmbcb.addEventListener("click", (e => {
    morsehidesmbcb.checked ? csmorse.classList.add('hidesmb') : csmorse.classList.remove('hidesmb');
    if (window.localStorage) localStorage.setItem("hidesmbcb", morsehidesmbcb.checked ? 1 : 0);
  }));
  customsetclosebtn.addEventListener("click", displayCustomSet);
  selfdl.addEventListener("click", selfDownload);
  selfdl.style.visibility = window.location.href.toLowerCase().startsWith('http') ? 'visible' : 'hidden';
  document.addEventListener("mouseup",  onmouseup);
  document.body.addEventListener("keydown",  onkeydown);
  document.body.addEventListener("keyup", onkeyup);
  sellesson.addEventListener("change", lessonchanged);
  grplen.addEventListener("change", updateValues);
  groupsnb.addEventListener("change", updateValues);
  selwpm.addEventListener("change", () => {
    if (!cwplayer) return;
    cwplayer.WPM = selwpm.value;
    selwpm.value = cwplayer.WPM;
    seleffwpm.value = cwplayer.EffWPM;
  });
  seleffwpm.addEventListener("change", () => {
    if (!cwplayer) return;
    cwplayer.EffWPM = seleffwpm.value;
    seleffwpm.value = cwplayer.EffWPM;
    selwpm.value = cwplayer.WPM;
  });
  selews.addEventListener("change",  () => {
    if (!cwplayer) return;
    cwplayer.EWS = selews.value;
    selews.value = cwplayer.EWS;
  });
  cwsbm.addEventListener("click", verifyCW);
  retrybtn.addEventListener("click", updateValues);
  prevlesson.addEventListener("click", () => {
    sellesson.value = Math.min(maxlessons, Math.max(1, parseInt(sellesson.value, 10)-1));
    lessonchanged();
  });
  nxtlesson.addEventListener("click", () => {
    sellesson.value = Math.min(maxlessons, Math.max(1, parseInt(sellesson.value, 10)+1));
    lessonchanged();
  });
  retrynxt.addEventListener("click", nxtlesson.click);
  cfgcustom.addEventListener("click", displayCustomSet);
  chkfreelisten.addEventListener("change", (e) => {
    cw_options.freelisten = chkfreelisten.checked;
    if (cw_options.freelisten) {
      cw_options.wrand = chkwrand.checked = false;
    }
    updateValues();
  });
  chkwrand.addEventListener("change", (e) => {
    cw_options.wrand = chkwrand.checked;
    if (cw_options.wrand) {
      cw_options.freelisten = chkfreelisten.checked = false;
    }
    updateValues();
  });
  cwtext.addEventListener("keyup", () => {
    if (!cw_options.freelisten) return;
    cwplayer.Text = cwtext.value;
  });
  iptfree.addEventListener("keyup", verifyCW);
  if (window.mobile) {
    // pas de key ou keyCode sur Android dans keydown...
    iptlearn.addEventListener("input", _ => {
      if (cwchecking) return false;
      let key = _.data == null ? '' : _.data
      if (key.length == 1 && key != ' ')
        lastkey = key;
    });
    iptlearn.addEventListener("beforeinput", _ => {
      if (cwchecking) return false;
      iptlearn.value='';
    });
  } else {
    iptlearn.addEventListener("keydown", _ => {
      if (cwchecking) return false;
      iptlearn.value='';
      if (_.key.length == 1 && _.key != ' ')
        lastkey = _.key;
    });
  }
  iptlearn.addEventListener("keyup", verifyCW);
  cwtitle.addEventListener("dblclick", () => {
    cwplayer.ClearZone = !cwplayer.ClearZone;
    if (cwplayer.ClearZone) {
      message(`Cheating mode activated!`);
    }
  });
  disablekb.addEventListener("change", () => {
    if (disablekb.checked) {
      hideKeyboard();
    }
  });
  chkweightlastletters.addEventListener("change", (e) => {
    cw_options.weighlastletters = chkweightlastletters.checked;
    updateValues();
  });
  if (typeof synth?.onvoiceschanged === 'object') {
    synth.onvoiceschanged = tryPopulateVoices;
  }
  tryPopulateVoices();
  zoneresultfree.addEventListener('dblclick', (e) => {
    cw_options.displaystatistics=!cw_options.displaystatistics;
    zoneresultfree.title = 'Statistics';
    if (cw_options.displaystatistics) {
      zoneresultfree.title += ' & recents/mistaken symbols probability to occur';
    }
    if (zoneresultfree.firstElementChild) {
      zoneresultfree.firstElementChild.style.display = cw_options.displaystatistics?'block':'none';
    }
  });
  if (window.localStorage) {
    try {
      let tmpsessions = JSON.parse(localStorage.getItem("sessions"));
      if (tmpsessions && typeof tmpsessions === 'object') {
        sessions = tmpsessions;
      }
    } catch(err){}
  }
  getSession(); // force l'éventuelle création de la session du jour
  updateStatus();
});
window.addEventListener("error", (e) => {
  let err = e;
  let msg = 'unknow error';
  if (e instanceof ErrorEvent) {
    err = `${e.message}`;
    msg = err;
    err += `\n - source: ${e.filename}`;
    err += `\n - lineno: ${e.lineno}`;
    err += `\n - colno: ${e.lineno}`;
    err += `\n - error: ${e.error}`;
  }
  message(msg, 'error');
  console.error(err)
  return false;
});
async function playLetter(letter) {
  if (!window.player2) {
    window.player2 = new CWPlayer(cwplayer.Player.Options);
  } else {
    player2.init(cwplayer.Player.Options);
  }
  player2.PreDelay = 0;
  cwplayer.pause();
  await player2.play(letter);
}
function displayMorseCode(e) {
  let display = csmorse.style.display != 'flex';
  if (typeof e == 'boolean') display = e;
  csmorse.style.display = display?'flex':'none';
  overlayloading.style.display = display?'flex':'none';
  if (!display) return;
  if (morsecscnt.innerText.trim().length <= 0) {
    //ALPHA NUMBERS SYMBOLS
    let cs = '';
    [
      [ALPHA.split(''),6, 'alpha'],
      [NUMBERS.split(''),5, 'numbers'],
      [SYMBOLS.split(''),6, 'symbols'],
      // Certains prosigns sont en double, ils sont donc triés par représentation en morse
      [PROSIGNS.sort((a, b) => CWPlayer.translate(a).localeCompare(CWPlayer.translate(b))), 3, 'prosigns']
    ].forEach(([cscl,nbrows, sclass], ikcl) => {
      cs += `<table id="csmorse-${sclass}"><tbody><tr>`;
      cscl.forEach((s, i) => {
        if (i && i%nbrows == 0) cs += '</tr><tr>';
        let symbol = s;
        if (ikcl==3) symbol = symbol.replaceAll(/[{}]/g, '');
        cs += `<td>${symbol}</td><td class="mletter">${CWPlayer.translate(s)}</td>`;
      });
      cs += '</tr></tbody></table>';
    });
    morsecscnt.innerHTML = cs;
    [...morsecscnt.querySelectorAll('td:not(.mletter)')].forEach(td => {
      let elms = [td, td.nextElementSibling];
      let plcl = async e => {
        if (window.player2?.Playing === true) return;//await player2.stop();
        elms.forEach(td => td.classList.add('listening'));
        let symbol = td.innerText;
        if (td.closest('table').id == 'csmorse-prosigns') {
          symbol = `{${symbol}}`;
        }
        await playLetter(symbol);
        elms.forEach(td => td.classList.remove('listening'));
      };
      elms.forEach(td => td.addEventListener('click', plcl));
    });
    if (!window.mletters) {
      window.mletters = getElements('td.mletter');
    }
    if (window.mobile) {
      morsefilt.addEventListener('input', e => {
        morsefilt.value = morsefilt.value.replaceAll(/[^.\-]/g, '');
      });
    } else {
      morsefilt.addEventListener('focus', _ => morsefilt.select());
      morsefilt.addEventListener('keydown', event => {
        let e = event || window.event;
        let key = e.keyCode || e.which;
        let valid = (key > 47 && key < 58)   || // number keys
          key == 32 || key == 13   || // spacebar & return key(s) (if you want to allow carriage returns)
          (key > 64 && key < 91)   || // letter keys
          (key > 95 && key < 112)  || // numpad keys
          (key > 185 && key < 193) || // ;=,-./` (in order)
          (key > 218 && key < 223);   // [\]' (in order)
        let dotdash = [54, 109, 110, 190];
        if (valid && dotdash.indexOf(key) < 0) {
          if (e.preventDefault) e.preventDefault(); //normal browsers
          e.returnValue = false; //IE
        }
      });
    }
    morsefilt.addEventListener('keyup', event => {
      let symbol = morsefilt.value.trim();
      let method = '', match = false;
      mletters.forEach(mletter => {
        mletter.previousElementSibling.classList.remove('blinking');
        mletter.classList.remove('blinking');
        match = symbol.length && mletter.innerText.indexOf(symbol) > -1;
        method = match ? 'add' : 'remove';
        mletter.previousElementSibling.classList[method]('filtered');
        mletter.classList[method]('filtered');
        if (match && mletter.innerText == symbol) {
          mletter.previousElementSibling.classList.add('blinking');
          mletter.classList.add('blinking');
        }
      });
    });
    if (window.localStorage) {
      try {
        morsehidesmbcb.checked = localStorage.getItem("hidesmbcb") == '1';
        const event = new Event("click");
        morsehidesmbcb.dispatchEvent(event);
      } catch(e) {console.error(e);}
    }
  }
  let lessonletters = [];
  let isActive = (l) => {
    let idx = lessonletters.map(CWPlayer.translate).indexOf(CWPlayer.translate(l));
    return idx>-1 && l.length == lessonletters[idx].length;
  }
  if (cw_options.learn_mode || cw_options.lesson > LSN_CUSTOM) {
    isActive = (l) => false;
  } else if (cw_options.lesson < LSN_LETTERS) {
    lessonletters = KOCHCARS.slice(0, cw_options.lesson+1);
  } else if (cw_options.lesson == LSN_LETTERS) {
    lessonletters = ALPHA;
  } else if (cw_options.lesson == LSN_NUMBERS) {
    lessonletters = NUMBERS;
  } else if (cw_options.lesson == LSN_SYMBOLS) {
    lessonletters = SYMBOLS;
  } else if (cw_options.lesson == LSN_CUSTOM) {
    lessonletters = cw_options.customset.split('').map(decodeProsigns);//.map(v => v.replaceAll(/[{}]/g,''));
  }
  [...morsecscnt.querySelectorAll('td:not(.mletter)')].forEach(td => {
    let elms = [td, td.nextElementSibling];
    let active = isActive(td.innerText.length>1?`{${td.innerText}}`:td.innerText);
    let classSelector = (cell) => {
      if (active) {
        cell.classList.add('active');
        cell.title = 'symbol included in current lesson';
      } else {
        cell.classList.remove('active');
        if (cw_options.lesson > LSN_CUSTOM) {
          cell.removeAttribute('title');
        } else {
          cell.title = 'symbol not included in current lesson';
        }
      }
    };
    elms.forEach(classSelector);
  });
  if (mobile) {
    morsecscnt.classList.add('mobile');
  }
  return false;
}
function onmouseup(e) {
  if (csmorse.style.display == 'flex' && !cheatsheet.contains(e.target) && !csmorse.contains(e.target)) displayMorseCode(false);
  if (cscustom.style.display == 'flex' && !cscustom.contains(e.target) && !sellesson.contains(e.target)) displayCustomSet(false);
}
function onkeydown(e) {
  if (!cwplayer) return;
  e = e || window.event;
  let keyCode = e.charCode || e.keyCode || e.which,
      keycodes = {control: 17, escape: 27, enter: 13, space: 32, scrollend: 35, scrolltop: 36, left: 37, up: 38, right: 39, down: 40, f1: 112, f5: 116 },
      keynames = {'ControlLeft': keycodes.control, 'ControlRight': keycodes.control,
      'Escape': keycodes.escape, 'Enter': keycodes.enter, 'Esc': keycodes.escape, 'Space' : keycodes.space,
      'End' : keycodes.scrollend, 'Home' : keycodes.scrolltop,
      'ArrowLeft' : keycodes.left, 'ArrowUp' : keycodes.up, 'ArrowRight' : keycodes.right, 'ArrowDown' : keycodes.down, 'F1' : keycodes.f1 };
  // on pause via ctrl-space si on est en train de saisir sinon directement space
  let isPlayKeybCtrlOk = e.ctrlKey || !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName);
  keyCode = keyCode || keynames[e.code];
  if (keyCode == keycodes.escape) {
    displayMorseCode(false);
    displayCustomSet(false);
    e.preventDefault();
  } else if (keyCode == keycodes.f1) {
    if (cscustom.style.display !== 'flex') {
      displayMorseCode(true);
      e.preventDefault();
    }
  } else if (e.ctrlKey && keyCode === 82) { // 82 == R
    e.preventDefault();
    updateValues();
  } else if (e.ctrlKey && keyCode === keycodes.enter) {
    e.preventDefault();
    verifyCW();
  } else if (keyCode !== keycodes.control && !cw_options.simple_mode && !cw_options.learn_mode && isPlayKeybCtrlOk) {
    let playControls = {
      [keycodes.space] : 'playpause', 
      [keycodes.scrolltop] : 'backtostart', 
      [keycodes.scrollend] : 'fwdtoend', 
      [keycodes.left] : 'indexdec', 
      [keycodes.right] : 'indexinc'
    };
    Object.keys(playControls).forEach(k => {
      if (keyCode == k) {
        /*if (keyCode == keycodes.space || cwplayer.Playing || document.activeElement !== cwtext)*/ keystates[playControls[k]].pressed = true;
        if (/*cwplayer.Playing && */document.activeElement === cwtext) e.preventDefault();
      }
    });
  }
}
function onkeyup(e) {
  if (!cwplayer) return;
  if (cw_options.learn_mode || cw_options.simple_mode) {
    Object.keys(keystates).forEach(k => keystates[k].pressed = false);
    return;
  }
  Object.keys(keystates).forEach(k => {
    let key = keystates[k];
    if (!key.pressed) return;
    switch(k) {
      case 'playpause':
        if (cwplayer.Playing) cwplayer.pause();
        else cwplayer.play();
        break;
      case 'backtostart':
        cwplayer.Index = -1;
        break;
      case 'fwdtoend':
        cwplayer.Index = cwplayer.TextArray.length-1;
        break;
      case 'indexdec':
        let curidx = cwplayer.Index;
        let prevword = curidx;
        if (curidx == 0) {
          prevword = -1;
        } else {
          let mingap = 1;
          // permet d'éviter les problèmes de mots "infranchissables" (par ex 'E' à > 27WPM)
          if (new Date().getTime()-key.lastpress < 350) {
            mingap++;
          }
          while (prevword > 0) {
            prevword = cwplayer.TextArray.lastIndexOf(' ', prevword-1);
            if (curidx-prevword > mingap && cwplayer.TextArray[prevword] == ' ') {
              break;
            }
          }
          // à moins d'être revenus au début on est sur un espace, on le saute
          if (prevword) prevword++;
        }
        cwplayer.Index = prevword;
        cwplayer.CurrentTime = Math.max(-1, cwplayer.CurrentTime-0.2);
        break;
      case 'indexinc':
        let nextword = cwplayer.Index;
        if (nextword == -1) {
          nextword = 0;
        } else {
          while (nextword < cwplayer.TextArray.length) {
            nextword++;
            if (cwplayer.TextArray[nextword] == ' ') {
              break;
            }
          }
          nextword = Math.min(++nextword, cwplayer.TextArray.length-1);
        }
        cwplayer.Index = nextword;
        cwplayer.CurrentTime = Math.max(-1, cwplayer.CurrentTime-0.2);
        break;
    }
    key.pressed = false;
    key.lastpress = new Date().getTime();
  });
}
async function updateValues() {
  if (!cwplayer) return;
  if (cwplayer.Playing) cwplayer.stop();
  getElements('#sellesson>option').forEach(o => {
    if (o.value < LSN_PROSIGNS) return;
    o.disabled = cw_options.simple_mode;
    o.title=cw_options.simple_mode?'disabled in simple mode':'';
  });
  if (cw_options.simple_mode && sellesson.value > LSN_CUSTOM) {
    sellesson.value = LSN_CUSTOM;
  }
  cwplayer.PreDelay = cw_options.learn_mode || cw_options.simple_mode || cw_options.freelisten ? 0.05 : 2;
  iptfree.value = cwtext.value = '';
  zoneresultfree.classList.add('blinking');
  getElements("label[for='seleffwpm'], #seleffwpm").forEach(e => {
    e.disabled = cw_options.simple_mode || cw_options.learn_mode;
    let title = e.title;
    let dtext = ' - ineffective in simple/learning mode';
    if (e.title.endsWith(dtext)) {
      e.title = e.title.substring(0, e.title.indexOf(dtext));
    }
    if (cw_options.simple_mode || cw_options.learn_mode) {
      e.title = e.title + dtext;
    }
  });
  cw_options.lesson = Math.min(maxlessons, Math.max(1, parseInt(sellesson.value, 10)));
  if (isNaN(cw_options.lesson)) cw_options.lesson = 1;
  cwplayer.WPM = cw_options.wpm = parseInt(selwpm.value, 10);
  cwplayer.EffWPM = cw_options.eff = parseInt(seleffwpm.value, 10);
  cw_options.grouplen = parseInt(grplen.value, 10);
  cw_options.groupsnb = parseInt(groupsnb.value, 10);
  cwplayer.EWS = cw_options.ews = parseFloat(selews.value);
  cwplayer.Tone = cw_options.tone;
  cwplayer.Volume = cw_options.volume;
  cwplayer.KeyingQuality = cw_options.keyqual;
  cwplayer.QRN = cw_options.qrn;
  cwplayer.QSB = cw_options.qsb;
  cwplayer.QRM = cw_options.qrm;
  cwplayer.HPFix = cw_options.headphone_fix;
  // on remet à jour les contrôles si'il y'a eu des bornages
  sellesson.value = cw_options.lesson;
  selwpm.value = cw_options.wpm = cwplayer.WPM;
  seleffwpm.value = cw_options.eff = cwplayer.EffWPM;
  selews.value = cw_options.ews = cwplayer.EWS;
  cw_options.tone = cwplayer.Tone;
  cw_options.volume = cwplayer.Volume;
  cw_options.keyqual = cwplayer.KeyingQuality;
  cw_options.qrn = cwplayer.QRN;
  cw_options.qsb = cwplayer.QSB;
  cw_options.qrm = cwplayer.QRM;
  chkwrand.checked = cw_options.wrand;
  if (cw_options.wrand && cw_options.simple_mode) reinitPMF();
  chkfreelisten.checked = !cw_options.wrand && cw_options.freelisten;
  chkweightlastletters.checked = cw_options.weighlastletters;
  cfgcustom.disabled = sellesson.disabled = cw_options.freelisten || cw_options.learn_mode;
  nxtlesson.disabled = cw_options.lesson >= maxlessons || sellesson.disabled;
  prevlesson.disabled = cw_options.lesson <= 1 || sellesson.disabled;
  zoneresult.style.display = 'none';
  zonerestext.innerHTML = '';
  zonefree.style.display = cw_options.simple_mode?'block':'none';
  zonekoch.style.display = !cw_options.simple_mode&&!cw_options.learn_mode?'block':'none';
  zonelearn.style.display = cw_options.learn_mode?'block':'none';
  zonewords.style.display = sellesson.value < LSN_QSO?'block':'none';
  zonetrainer.classList[sellesson.value == LSN_CUSTOM ? 'add':'remove']('lessoncustom');
  grplen.disabled = sellesson.value >= LSN_PROSIGNS;
  grplen.title = grplen.disabled ? 'disabled in this mode' : '';
  grplen.previousElementSibling.title = grplen.title;
  chkweightlastletterswrapper.style.display = !cw_options.learn_mode && !cw_options.freelisten && sellesson.value < LSN_LETTERS?'block':'none';
  chkfreelistenwrapper.style.visibility = !cw_options.learn_mode && !cw_options.simple_mode?'visible':'hidden';
  chkfreelistenwrapper.style.display = cw_options.simple_mode ? 'none':'block';
  chkwrandwrapper.style.display = cw_options.simple_mode ? 'block':'none';
  speechvoices.style.display = window.anyvoice && cw_options.learn_mode?'block':'none';
  cwsbm.disabled = cw_options.freelisten;
  simplemode_starttime = 0;
  modelinks.forEach(a => {
    if ((a.dataset.mode == 'simple' && cw_options.simple_mode)
    || (a.dataset.mode == 'koch' && !cw_options.simple_mode && !cw_options.learn_mode)
    || (a.dataset.mode == 'learn' && cw_options.learn_mode)) a.classList.add('active');
    else a.classList.remove('active');
  });
  if (cw_options.simple_mode) {
    iptfree.focus();
  } else if (cw_options.learn_mode) {
    iptlearn.focus();
  } else {
    cwtext.focus();
  }
  saveParams();

  await generateText();
  if (cw_options.freelisten) {
    zoneresultfree.innerHTML = '';
    return;
  }
  zoneresultfree.innerHTML = 'Press space to hear first character';
  window.freeerr = 0;
  window.freetotal = 1;
  window.freefirsttry = true;
}
