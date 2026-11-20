/* ---------------- ses ---------------- */
const synth=('speechSynthesis' in window)?window.speechSynthesis:null;
/* Çekçe ses seçimi: önce Edge'in doğal sesleri, sonra Google, sonra herhangi bir Çekçe ses */
/* asıl uygulamanın claude.ai bağlantısı (artifact.json: uygulama.url); Windows ses uyarısındaki "Edge'de aç" düğmesi */
const ART_URL='https://claude.ai/artifact/6yxM79ud3WUvu5NCpDCQqr';
function allVoices(){try{return synth?synth.getVoices()||[]:[]}catch(e){return []}}
/* iPhone/Mac: aynı ses (Zuzana) basit, Gelişmiş (enhanced) ve Premium sürümlerle gelebilir; en kalitelisini seç */
function vQual(v){const s=(v.voiceURI||'')+' '+(v.name||'');if(/premium/i.test(s))return 3;if(/enhanced|geli[şs]mi[şs]|vylep[šs]en|siri/i.test(s))return 2;return 0}
function vBase(v){return (v.name||'').replace(/\s*\(.*?\)\s*/g,'').trim().toLowerCase()}
function czVoices(){
  const cs=allVoices().filter(v=>/^cs([-_]|$)/i.test(v.lang)||/czech|čeština|cestina/i.test(v.name));
  const sc=v=>vQual(v)*10+(/natural/i.test(v.name)?4:0)+(/online/i.test(v.name)?2:0)+(/google/i.test(v.name)?1:0);
  cs.sort((a,b)=>sc(b)-sc(a));
  /* aynı sesin daha düşük kaliteli kopyalarını at → karakterler de hep iyi sesi kullanır */
  const seen=new Set();return cs.filter(v=>{const k=vBase(v);if(seen.has(k))return false;seen.add(k);return true});
}
function isApple(){const ua=navigator.userAgent||'';return /iPhone|iPad|iPod|Macintosh/i.test(ua)}
/* Edge'de erkek (Antonín) ve kadın (Vlasta) ses var: varsayılan ses kadın olsun, erkek ses sadece erkek karakterlere */
function isMaleV(v){return /anton[ií]n|jakub|ond[řr]ej|\bmale\b|muž/i.test(v.name)&&!/female/i.test(v.name)}
function czFemales(){return czVoices().filter(v=>!isMaleV(v))}
function czVoice(){const cs=czVoices();return cs.find(v=>!isMaleV(v))||cs[0]||null}
/* ses listesi yüklendi ama içinde Çekçe yok → Türkçe sesle yanlış okumasın */
function noCz(){const vs=allVoices();return vs.length>0&&!czVoice()}
function platformSteps(){
  const ua=navigator.userAgent||'';
  if(/Windows/i.test(ua))return {win:true,t:T('En kolay çözüm: bu sayfayı Microsoft Edge\'de aç. Edge\'de Çekçe ses hazır gelir, bir şey yüklemen gerekmez.')};
  if(/iPhone|iPad|iPod/i.test(ua))return {t:T('Ayarlar › Erişilebilirlik › Seslendirilen İçerik › Sesler › Çekçe › Zuzana › Zuzana (Gelişmiş)\'i indir, sonra sayfayı kapatıp yeniden aç.')};
  if(/Android/i.test(ua))return {t:T('Ayarlar › Metin okuma çıkışı › Google › Ses verilerini yükle › Čeština\'yı indir, sonra sayfayı yenile.')};
  if(/Mac/i.test(ua))return {t:T('Sistem Ayarları › Erişilebilirlik › Seslendirilen İçerik › Sistem sesi › Sesleri yönet › Çekçe › Zuzana › Zuzana (Gelişmiş)\'i indir, sonra sayfayı kapatıp yeniden aç.')};
  return {t:T('Çekçe sesi olan bir tarayıcıda aç (Windows\'ta Microsoft Edge).')};
}
function renderVoiceNote(){
  const n=document.getElementById('voiceNote');if(!n)return;
  const box=document.getElementById('speed');
  let vn=box&&box.querySelector('.vname');
  if(!synth){n.hidden=true;return}
  const v=czVoice();
  const q=v?vQual(v):0;
  if(box){if(!vn){vn=document.createElement('span');vn.className='vname'}box.appendChild(vn);vn.textContent=v?(T('Ses: ')+v.name.replace(/^Microsoft\s+|\s*-\s*Czech.*$|\s*\(Czech.*\)$|\s*\(.*?\)\s*$/gi,'')+(q===3?' · Premium':q===2?' · '+T('Gelişmiş'):'')):''}
  if(!noCz()){
    /* Çekçe ses var ama basit sürüm: Apple cihazda daha doğal sürümü öner (dinleme açık kalır) */
    let up=false;try{up=isApple()&&v&&q<2&&localStorage.getItem('cz-voice-tip-off')!=='1'}catch(e){up=isApple()&&v&&q<2}
    if(!up){n.hidden=true;return}
    n.textContent='';
    n.appendChild(el('b',null,T('Daha doğal Çekçe ses: ')));
    n.appendChild(document.createTextNode(/iPhone|iPad|iPod/i.test(navigator.userAgent)
      ?T('Ayarlar › Erişilebilirlik › Seslendirilen İçerik › Sesler › Çekçe › Zuzana › Zuzana (Gelişmiş) — varsa Premium. İndirince bu sayfayı kapatıp yeniden aç; sayfa en iyi sesi kendisi seçer.')
      :T('Sistem Ayarları › Erişilebilirlik › Seslendirilen İçerik › Sistem sesi › Sesleri yönet › Çekçe › Zuzana (Gelişmiş). İndirince sayfayı yenile.')));
    const r=el('div','vrow');const x=el('button','btn ghost',T('Tamam, gizle'));x.type='button';
    x.onclick=()=>{try{localStorage.setItem('cz-voice-tip-off','1')}catch(e){}n.hidden=true};r.appendChild(x);n.appendChild(r);
    n.hidden=false;return}
  const st=platformSteps();n.textContent='';
  n.appendChild(el('b',null,T('Bu cihazda Çekçe ses yok.')));
  n.appendChild(document.createTextNode(' '+T('Tarayıcı Çekçeyi Türkçe sesle yanlış okuyacağı için dinlemeyi kapattım; okunuş ve Türkçe yine görünür.')+' '+st.t));
  if(st.win){const r=el('div','vrow');const a=el('a','btn primary',T('Edge\'de aç'));a.href='microsoft-edge:'+ART_URL;a.target='_blank';a.rel='noopener';
    r.append(a,el('span','vlink',T('Açılmazsa bu bağlantıyı Edge\'e yapıştır: ')+ART_URL));n.appendChild(r)}
  n.hidden=false;
}
function flashVoiceNote(){renderVoiceNote();const n=document.getElementById('voiceNote');if(n&&!n.hidden){n.classList.remove('flash');void n.offsetWidth;n.classList.add('flash');try{n.scrollIntoView({block:'nearest',behavior:'smooth'})}catch(e){}}}
if(synth){try{synth.addEventListener('voiceschanged',renderVoiceNote)}catch(e){try{synth.onvoiceschanged=renderVoiceNote}catch(_){}}}
const RKEY='cz-okuma-yazma-rate';
const SPEEDS=[[0.5,T('Çok yavaş')],[0.65,T('Yavaş')],[0.8,T('Orta')],[0.95,T('Normal')]];
let RATE=0.65;try{const r=parseFloat(localStorage.getItem(RKEY));if(r>=0.4&&r<=1.1)RATE=r}catch(e){}
let playTok=0,playing=false,lineEls=[];
const PLAY_SVG='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z"/></svg>';
/* okuma metnindeki konuşan etiketi ("Paní Nováková: …") → kadrodaki ses ayarı */
const SPK_V=Object.fromEntries(Object.values(KADRO).map(k=>[k.label||k.name,k.v]));
if(HERO.g==='m')SPK_V[HERO.name]=HERO_V;
const SPEAKERS=new Set([HERO.name,...Object.keys(SPK_V)]);
/* sesi kadrodaki karaktere göre ayarla: erkekler erkek sesiyle (yoksa kadın sesinin perdesi düşer), kadınlar farklı kadın sesi ve perdeyle */
function setVoice(u,vp){
  vp=vp||HERO_V;
  if(vp.m){const mv=czMale();if(mv){u.voice=mv;u.pitch=vp.mp||1}else{const f=czVoice();if(f)u.voice=f;u.pitch=vp.p}}
  else{const fem=czFemales(),f=fem.length?fem[(vp.vi||0)%fem.length]:czVoice();if(f)u.voice=f;u.pitch=vp.p}
  u.rate=Math.min(1.3,RATE*(vp.r||1));
}
function sayCz(t){t=String(t);return HERO.say===HERO.name?t:t.replace(new RegExp('(^|[^\\p{L}])'+HERO.name+'(?![\\p{L}])','gu'),'$1'+HERO.say)}
function ttsText(cz){const m=cz.match(/^([^:„]{2,20}):\s*/);if(m&&SPEAKERS.has(m[1]))cz=cz.slice(m[0].length);return cz.replace(/[„“…]/g,'').trim()}
function updListen(){const b=document.getElementById('listen');if(b&&b.lastChild)b.lastChild.textContent=playing?T('Durdur'):T('Dinle')}
function stopPlayback(){playTok++;playing=false;dStop();try{if(synth)synth.cancel()}catch(e){};lineEls.forEach(li=>li.classList.remove('playing'));updListen()}
function playLines(idx){
  if(!synth)return;
  if(noCz()){flashVoiceNote();return}
  stopPlayback();
  const tok=playTok;playing=true;updListen();
  const l=BY_KEY[state.key];const v=czVoice();let k=0;
  const next=()=>{
    if(tok!==playTok)return;
    lineEls.forEach(li=>li.classList.remove('playing'));
    if(k>=idx.length){playing=false;updListen();return}
    const i=idx[k++];const li=lineEls[i];if(li)li.classList.add('playing');
    const u=new SpeechSynthesisUtterance(sayCz(ttsText(l.lines[i][0])));u.lang='cs-CZ';if(v)u.voice=v;u.rate=RATE;
    const sm=l.lines[i][0].match(/^([^:„]{2,20}):/);if(sm&&SPK_V[sm[1]])setVoice(u,SPK_V[sm[1]]);
    let done=false;const fin=()=>{if(done)return;done=true;if(tok===playTok)setTimeout(next,1400)};
    u.onend=fin;u.onerror=fin;
    try{synth.speak(u)}catch(e){fin()}
  };
  next();
}
function speakAll(){if(playing){stopPlayback();return}playLines(BY_KEY[state.key].lines.map((_,i)=>i))}
function speakWord(w,btn){
  if(!synth)return;
  if(noCz()){flashVoiceNote();return}
  stopPlayback();
  const tok=playTok;
  document.querySelectorAll('.wd.on').forEach(x=>x.classList.remove('on'));
  if(btn)btn.classList.add('on');
  const u=new SpeechSynthesisUtterance(sayCz(w));u.lang='cs-CZ';const v=czVoice();if(v)u.voice=v;u.rate=RATE;
  const fin=()=>{if(tok===playTok&&btn)btn.classList.remove('on')};
  u.onend=fin;u.onerror=fin;
  try{synth.speak(u)}catch(e){fin()}
}

/* Çekçe → Türkçe harflerle okunuş */
function okunus(src){
  const VD={b:'p',d:'t','ď':'ť',g:'k',v:'f',z:'s','ž':'š',h:'X'};
  const VL={p:'b',t:'d','ť':'ď',k:'g',s:'z','š':'ž','č':'ž',X:'h'};
  const TRIG=new Set(['b','d','ď','g','z','ž']);
  const VOICELESS=new Set(['p','t','ť','k','f','s','š','X','c','č']);
  const LET=/[a-záčďéěíňóřšťúůýžX]/;
  let s=String(src).toLowerCase().replace(/[„“"…]/g,'');
  const hl=HERO.name.toLocaleLowerCase('tr');s=s.replace(new RegExp('(^|[^\\p{L}])'+hl+'(?![\\p{L}])','gu'),'$1\u0001');
  s=s.replace(/sedm/g,'sedum').replace(/osm/g,'osum').replace(/ch/g,'X');
  const toks=s.split(/(\s+)/);
  const first=t=>{for(const ch of (t||''))if(LET.test(ch))return ch;return ''};
  for(let k=0;k<toks.length;k+=2){
    const a=[...toks[k]];
    const letters=a.filter(ch=>LET.test(ch)).join('');
    const nf=first(toks[k+2]);
    if(['v','z','s','k'].includes(letters)){
      const i=a.indexOf(letters);
      if(VOICELESS.has(nf)&&VD[letters])a[i]=VD[letters];
      else if(TRIG.has(nf)&&VL[letters])a[i]=VL[letters];
      toks[k]=a.join('');continue;
    }
    let L=-1;for(let i=a.length-1;i>=0;i--){if(LET.test(a[i])){L=i;break}}
    if(L>=0&&VD[a[L]])a[L]=VD[a[L]];
    for(let i=a.length-2;i>=0;i--){const c=a[i],nx=a[i+1];if(VOICELESS.has(nx)&&VD[c])a[i]=VD[c];else if(TRIG.has(nx)&&VL[c])a[i]=VL[c]}
    toks[k]=a.join('');
  }
  s=toks.join('');
  s=(OKUNUS[DIL]||OKUNUS.en)(s);
  return s.replace(/\u0001/g,hl).trim();
}
/* okunuşun son adımı: ses uyumu yapılmış Çekçe (X = ch sesi) → kullanıcının dilinin harfleri.
   Yeni dil eklenince buraya o dilin satırı yazılır; yoksa İngilizce kullanılır. */
const OKUNUS={
 tr:s=>{
  s=s.replace(/ý/g,'ii').replace(/y/g,'i').replace(/j/g,'y');
  s=s.replace(/mě/g,'mnye').replace(/dě/g,'dye').replace(/tě/g,'tye').replace(/ně/g,'nye').replace(/ě/g,'ye');
  s=s.replace(/ď(?=[aeiouáéíóúů])/g,'dy').replace(/ť(?=[aeiouáéíóúů])/g,'ty').replace(/ď/g,"d'").replace(/ť/g,"t'").replace(/ň/g,"n'");
  s=s.replace(/c/g,'ts').replace(/dž/g,'c');
  s=s.replace(/č/g,'ç').replace(/š/g,'ş').replace(/ž/g,'j').replace(/ř/g,'rj');
  s=s.replace(/á/g,'aa').replace(/é/g,'ee').replace(/í/g,'ii').replace(/ó/g,'oo').replace(/[úů]/g,'uu');
  s=s.replace(/x/g,'ks').replace(/w/g,'v').replace(/q/g,'kv');
  s=s.replace(/sX/g,'s-X').replace(/sh/g,'s-h').replace(/X/g,'h');
  return s;
 },
 /* İngilizce: í/ý = ee, á = aa, é = eh, ú/ů = oo, ou = oh; č = ch, š = sh, ž = zh, ř = rzh, ch = kh, j = y, c = ts */
 en:s=>{
  s=s.replace(/[ýí]/g,'ee').replace(/y/g,'i').replace(/j/g,'y');
  s=s.replace(/mě/g,'mnye').replace(/dě/g,'dye').replace(/tě/g,'tye').replace(/ně/g,'nye').replace(/ě/g,'ye');
  s=s.replace(/ď(?=[aeiouáéíóúů])/g,'dy').replace(/ť(?=[aeiouáéíóúů])/g,'ty').replace(/ň(?=[aeiouáéíóúů])/g,'ny').replace(/ď/g,"d'").replace(/ť/g,"t'").replace(/ň/g,"n'");
  /* Çekçedeki s+h, z+h, k+h ayrı okunur: İngilizcedeki sh, zh, kh ile karışmasın */
  s=s.replace(/sX/g,'s-X').replace(/([szk])h/g,'$1-h');
  s=s.replace(/c/g,'ts').replace(/dž/g,'j');
  s=s.replace(/č/g,'ch').replace(/š/g,'sh').replace(/ž/g,'zh').replace(/ř/g,'rzh');
  s=s.replace(/ou/g,'oh').replace(/á/g,'aa').replace(/é/g,'eh').replace(/ó/g,'oh').replace(/[úů]/g,'oo');
  s=s.replace(/x/g,'ks').replace(/w/g,'v').replace(/q/g,'kv');
  s=s.replace(/X/g,'kh');
  return s;
 }
};
