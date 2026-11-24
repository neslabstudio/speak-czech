/* kurs uzunluğu konu listesinden gelir: yeni gün eklemek için KONU ve L'ye eklemek yeter */
const COURSE_DAYS=KONU.length;
/* kursun 1. günü: yeni müfredatın yayınlandığı gün (yıl, ay 0'dan, gün) */
const COURSE_START=[2026,9,18];
const BY_KEY=Object.fromEntries(L.map(l=>['g'+l.day,l]));

/* ---------------- tarih ---------------- */
function ymd(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
const NOW=new Date();
const DAY=Math.floor((Date.UTC(NOW.getFullYear(),NOW.getMonth(),NOW.getDate())-Date.UTC(...COURSE_START))/86400000)+1;
function defaultKey(){
  if(DAY<1)return 'g1';
  const past=L.filter(l=>l.day<=DAY);
  return 'g'+(past.length?past[past.length-1].day:1);
}

/* ---------------- karşılaştırma ---------------- */
const UNITS=['nula','jedna','dva','tři','čtyři','pět','šest','sedm','osm','devět','deset','jedenáct','dvanáct','třináct','čtrnáct','patnáct','šestnáct','sedmnáct','osmnáct','devatenáct'];
const TENS={2:'dvacet',3:'třicet',4:'čtyřicet',5:'padesát',6:'šedesát',7:'sedmdesát',8:'osmdesát',9:'devadesát'};
function numCz(n){if(n<20)return UNITS[n];if(n===100)return 'sto';if(n>100)return String(n);const t=TENS[Math.floor(n/10)],u=n%10;return u?t+' '+UNITS[u]:t}
function words(s){return s.toLowerCase().replace(/\d+/g,m=>numCz(+m)).replace(/[.,!?;:¿¡…"'“”„«»()\[\]\/\-–—]/g,' ').split(/\s+/).filter(Boolean)}
function strip(w){return w.normalize('NFD').replace(/[̀-ͯ]/g,'')}
function lev(a,b){const m=a.length,n=b.length;if(!m)return n;if(!n)return m;let prev=Array.from({length:n+1},(_,j)=>j);for(let i=1;i<=m;i++){const cur=[i];for(let j=1;j<=n;j++){cur[j]=Math.min(prev[j]+1,cur[j-1]+1,prev[j-1]+(a[i-1]===b[j-1]?0:1))}prev=cur}return prev[n]}
const EQUIV=[[HERO.name,HERO.say,...HERO_FORMS].map(x=>strip(x.toLocaleLowerCase('tr'))),['jeden','jedna','jedno'],['dva','dve'],['piju','piji'],['pracuji','pracuju'],['dekuji','dekuju'],['potrebuji','potrebuju'],['jmenuji','jmenuju'],['muzu','mohu'],['pomoct','pomoci']];
function wordScore(t,h){if(t===h)return 1;const a=strip(t),b=strip(h);if(a===b)return .85;if(EQUIV.some(g=>g.includes(a)&&g.includes(b)))return .95;const sim=1-lev(a,b)/Math.max(a.length,b.length);return sim>=.5?sim*.8:0}
function compare(target,heard){
  const T=words(target),H=words(heard),m=T.length,n=H.length;
  const dp=Array.from({length:m+1},()=>new Array(n+1).fill(0));
  for(let i=1;i<=m;i++)for(let j=1;j<=n;j++){dp[i][j]=Math.max(dp[i-1][j],dp[i][j-1],dp[i-1][j-1]+wordScore(T[i-1],H[j-1]))}
  const per=new Array(m).fill(0);let i=m,j=n,used=0;
  while(i>0&&j>0){const s=wordScore(T[i-1],H[j-1]);if(s>0&&Math.abs(dp[i][j]-(dp[i-1][j-1]+s))<1e-9){per[i-1]=s;used++;i--;j--}else if(dp[i-1][j]>=dp[i][j-1])i--;else j--}
  const extras=Math.max(0,n-used);let score=m?per.reduce((x,y)=>x+y,0)/m:0;score*=m/(m+0.5*extras);
  return {score:Math.round(score*100),per,T};
}
function bestCompare(answers,input){let best=null;for(const a of answers){const r=compare(a,input);if(!best||r.score>best.score)best=Object.assign(r,{answer:a})}return best}

/* ---------------- ilerleme: db (senkron) ya da bu cihaz ---------------- */
/* v3: yeni müfredatla (2026-11) ilerleme sıfırdan başlar. Eski kayıtlar (cz-okuma-yazma-v1, -v2, progress, progress-v2) silinmez, yalnızca okunmaz. */
const LKEY='cz-okuma-yazma-v3';
let P={};
try{const raw=localStorage.getItem(LKEY);if(raw)P=JSON.parse(raw)||{}}catch(e){}
let dbRef=null,dirty=false,writeTimer=null,writing=Promise.resolve();
function lesson(k){return P[k]||(P[k]={q:{},w:{}})}
/* oturum cevapları: sayfa her açıldığında boş başlar; kalıcı kayıt (P) sadece en iyi sonucu tutar */
let S={};
function cur(k){return S[k]||(S[k]={q:{},w:{},t:{},cq:{},cl:{},tf:{},_t:Date.now()})}
function resetLesson(k){delete S[k];renderScores();renderReading();renderWriting()}
function persist(){
  if(S[state.key])S[state.key]._t=Date.now();
  mergeLocal(P,JSON.parse(JSON.stringify(S)));
  try{localStorage.setItem(LKEY,JSON.stringify(P))}catch(e){}
  if(!dbRef)return;
  dirty=true;clearTimeout(writeTimer);
  writeTimer=setTimeout(()=>{
    const body=JSON.parse(JSON.stringify(P));
    writing=writing.then(()=>dbRef.set(progDoc(body))).then(()=>{dirty=false}).catch(e=>{dirty=false;if(e&&(e.code==='invalid_argument'||e.code==='revoked'))goLocal()});
  },700);
}
/* db belgesi: ilerleme ve dil/cinsiyet seçimi birlikte (set belgeyi bütünüyle yazar) */
function progDoc(body){const d={lessons:body,updated:Date.now()};if(PREFS)d.prefs=PREFS;return d}
/* dil ya da cinsiyet değişince: kaydet, senkrona yaz, sayfayı yeniden yükle (içerik açılışta bir kez seçilir) */
function setPrefs(lang,g){
  const same=lang===DIL&&g===CINS;
  PREFS=savePrefs(lang,g);
  const done=()=>{
    if(same){closePrefs();return}
    try{location.reload()}catch(e){}
    setTimeout(()=>{const n=document.querySelector('#onb .onb-note');if(n){n.textContent=T('Seçimin kaydedildi. Değişikliği görmek için sayfayı kapatıp yeniden aç.');n.hidden=false}},2500);
  };
  if(!dbRef){done();return}
  clearTimeout(writeTimer);
  const w=dbRef.set(progDoc(JSON.parse(JSON.stringify(P)))).catch(()=>{});
  Promise.race([w,new Promise(r=>setTimeout(r,2000))]).then(done);
}
function mergeLocal(remote,local){
  for(const k of Object.keys(local||{})){
    const r=remote[k]||(remote[k]={q:{},w:{}});const l=local[k]||{};r.q=r.q||{};r.w=r.w||{};
    for(const i of Object.keys(l.q||{}))if(!r.q[i]||(!r.q[i].ok&&l.q[i].ok))r.q[i]=l.q[i];
    for(const i of Object.keys(l.w||{})){const a=r.w[i],b=l.w[i];if(!a)r.w[i]=b;else if((b.b||0)>(a.b||0))r.w[i]=Object.assign({},a,{b:b.b})}
    if(l.t){r.t=r.t||{};for(const i of Object.keys(l.t))r.t[i]=Math.max(r.t[i]||0,l.t[i]||0)}
    if(l.sm){r.sm=r.sm||{};for(const w of Object.keys(l.sm))r.sm[w]=Math.max(r.sm[w]||0,l.sm[w]||0)}
    if(l.sv){r.sv=r.sv||{};for(const i of Object.keys(l.sv))r.sv[i]=1}
    if(l.cq){r.cq=r.cq||{};for(const i of Object.keys(l.cq)){const a=r.cq[i],b=l.cq[i];if(!a||(b.b||0)>(a.b||0))r.cq[i]=b}}
    ['cl','tf'].forEach(f=>{if(l[f]){r[f]=r[f]||{};for(const i of Object.keys(l[f])){if(!r[f][i]||(!r[f][i].ok&&l[f][i].ok))r[f][i]=l[f][i]}}});
  }
}
function goLocal(){dbRef=null;setSync(false)}
function setSync(on){$('sync').classList.toggle('on',on);$('syncText').textContent=on?T('Telefon ve bilgisayar senkron'):T('Bu cihazda saklanıyor')}
async function initSync(){
  try{
    if(!window.claude||!claude.use)return;
    const [user,db]=await Promise.all([claude.use('user'),claude.use('db')]);
    if(!user||!db)return;
    const uid=await user.id();if(!uid)return;
    const ref=db.doc('data/users/'+uid+'/progress-v3');
    let first=true;
    ref.onSnapshot(snap=>{
      const d=snap.exists?snap.data():null;
      if(first){
        first=false;dbRef=ref;setSync(true);
        /* başka cihazda yapılmış daha yeni dil/cinsiyet seçimi: bu cihaza da al */
        const rp=d&&d.prefs;
        if(rp&&DILLER.some(x=>x[0]===rp.lang)&&['f','m'].includes(rp.g)&&(!PREFS||(rp.t||0)>(PREFS.t||0))){
          PREFS=savePrefs(rp.lang,rp.g,rp.t);
          if(rp.lang!==DIL||rp.g!==CINS){location.reload();return}
          closePrefs();
        }
        const prefsNew=!!PREFS&&(!rp||(PREFS.t||0)>(rp.t||0));
        if(!d||!d.lessons){if(Object.keys(P).length||prefsNew)persist();return}
        const remote=JSON.parse(JSON.stringify(d.lessons));
        const before=JSON.stringify(remote);
        mergeLocal(remote,P);P=remote;
        try{localStorage.setItem(LKEY,JSON.stringify(P))}catch(e){}
        renderAll(true);
        if(JSON.stringify(P)!==before||prefsNew)persist();
        return;
      }
      if(dirty)return;
      if(d&&d.lessons){P=JSON.parse(JSON.stringify(d.lessons));try{localStorage.setItem(LKEY,JSON.stringify(P))}catch(e){};renderAll(true)}
    },()=>goLocal());
  }catch(e){}
}

/* ---------------- Claude'a sor ---------------- */
let sampleFn=null;
async function initSample(){
  try{if(!window.claude||!claude.use)return;sampleFn=await claude.use('sample');if(sampleFn)document.querySelectorAll('.ask').forEach(b=>b.hidden=false);else $('aiNote').hidden=true}catch(e){$('aiNote').hidden=true}
}

