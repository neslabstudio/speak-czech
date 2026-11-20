/* ---------------- telaffuz kartları ---------------- */
const PBY=Object.fromEntries(PSETS.map(s=>['g'+s.day,s]));
const sp={key:null,mix:false,deck:[],pos:0};
let HIDEOK=false;try{HIDEOK=localStorage.getItem('cz-hideOk')==='1'}catch(e){}
function speakParts(parts,gap){
  if(!synth||!parts.length)return;
  if(noCz()){flashVoiceNote();return}
  stopPlayback();const tok=playTok;const v=czVoice();let i=0;
  const next=()=>{
    if(tok!==playTok||i>=parts.length)return;
    const u=new SpeechSynthesisUtterance(sayCz(parts[i++]));u.lang='cs-CZ';if(v)u.voice=v;u.rate=RATE;
    let done=false;const fin=()=>{if(done)return;done=true;if(tok===playTok)setTimeout(next,gap)};
    u.onend=fin;u.onerror=fin;
    try{synth.speak(u)}catch(e){fin()}
  };
  next();
}
function tBest(k,i){return P[k]&&P[k].t&&P[k].t[i]!=null?P[k].t[i]:null}
function buildDeck(){
  if(sp.mix){
    /* havuz: başladığın dersler ve açık ders (takvim yok); hiçbiri yoksa açık derse kadar olanlar */
    let days=PSETS.map(s=>s.day).filter(d=>dayStatus('g'+d)||'g'+d===state.key);
    if(days.length<2){const cur=+state.key.slice(1);days=PSETS.map(s=>s.day).filter(d=>d<=Math.max(cur,2))}
    const pool=[];
    PSETS.forEach(s=>{if(days.includes(s.day))s.p.forEach((ph,i)=>pool.push({k:'g'+s.day,i,cz:ph[0],ok:ph[1],tr:ph[2]}))});
    const b=x=>{const v=tBest(x.k,x.i);return v==null?-1:v};
    pool.sort((a,c)=>b(a)-b(c)+(Math.random()-.5)*20);
    const pick=pool.slice(0,12);
    for(let k=pick.length-1;k>0;k--){const r=Math.floor(Math.random()*(k+1));[pick[k],pick[r]]=[pick[r],pick[k]]}
    sp.deck=pick;
  }else{
    const s=PBY[state.key];sp.deck=s?s.p.map((ph,i)=>({k:state.key,i,cz:ph[0],ok:ph[1],tr:ph[2]})):[];
  }
  sp.pos=0;sp.key=state.key;
}
function renderSpeakScore(){
  const s=PBY[state.key];
  const sc=s?(s.p.filter((_,i)=>(tBest(state.key,i)||0)>=70).length+'/'+s.p.length):'';
  $('speakScore').textContent=sc;
}
function renderSpeak(fresh){
  if(!sp.mix&&sp.key!==state.key)buildDeck();
  if(!sp.deck.length)buildDeck();
  if(sp.pos>=sp.deck.length)sp.pos=0;
  const c=sp.deck[sp.pos];if(!c)return;
  /* cümle: her kelime dokunulabilir (kelime kartı). Boyut en uzun kelimeye ve cümle uzunluğuna göre: düğmeler Yaz ile aynı hizada kalsın (cümle + Türkçesi şeridin 221 px altına sığsın) */
  const host=$('spPhrase');host.textContent='';
  const longest=Math.max(...(c.cz.match(/\p{L}+/gu)||['']).map(w=>w.length));
  const room=Math.min(window.innerWidth||375,460)-56,len=c.cz.length,max=len>28?28:len>16?34:40;
  host.style.setProperty('--fs',Math.max(26,Math.min(max,Math.floor(room/(longest*.62))))+'px');
  fillWords(host,c.cz,null);
  /* en altta: cümledeki her özel harf için bir telaffuz ipucu satırı (KURS.ipucu sırasıyla, en çok 4) */
  const tips=$('spTips');tips.textContent='';
  for(const [re,text] of KURS.ipucu){if(tips.children.length>=4)break;const m=c.cz.match(re);if(!m)continue;
    const t=el('p','tip');const b=el('b',null,m[0].toLowerCase());b.lang='cs';t.append(b,document.createTextNode(T(text)));tips.appendChild(t)}
  /* en altta, ipuçlarıyla aynı hizada: mikrofonun nasıl kullanılacağı */
  tips.appendChild(el('p','sphint',T('Kırmızı düğmeye bas, klavyedeki mikrofona dokun ve cümleyi Çekçe söyle. Söyledikçe kelimeler yeşil (doğru) ya da kırmızı (tekrar dene) olur.')));
  /* okunuş müfredatta yok (PSETS'te boş): her dilde okunus() kurallarıyla üretilir (09-ses.js) */
  $('spOk').textContent=hece(c.ok||okunus(c.cz)).replace(/ /g,'  ');
  $('spMeaning').textContent=c.tr;
  $('spPos').textContent=(sp.pos+1)+' / '+sp.deck.length;
  spMarks();
  clearTimeout(spTimer);spScore=null;spDone=false;$('heard').value='';
  $('spPrev').disabled=sp.pos===0;$('spSkip').classList.remove('hl');spLabel(T('Söyle'));
  /* daha önce doğru söylenen cümle (P[k].sv) kalıcı olarak yeşil ve ✓; kırmızı düğme Tekrar. Tekrar'a basınca boş başlar (fresh). */
  spShown=false;
  if(!fresh&&spSaved(c)){$('spPhrase').querySelectorAll('.wg').forEach(g=>g.classList.add('ok'));spOkMark();spLabel(T('Tekrar'));spShown=true}
  $('mixBtn').setAttribute('aria-pressed',String(sp.mix));
  if(sp.dir&&!REDUCED){const cd=$('spCard');cd.classList.remove('in-l','in-r');void cd.offsetWidth;cd.classList.add(sp.dir>0?'in-r':'in-l')}sp.dir=0;
  renderSpeakScore();spPlace();
}
/* önceki · söyle · sonraki: Yaz ile aynı hizada, bölüm şeridinin 221 px altında; yeri bir kez belirlenir (klavye açılınca
   değişmez). Cümle çok uzunsa Türkçesinin altına iner. */
const SP_GAP=221;let SPTOP=null;
function spPlace(){
  if(VIEW!=='telaffuz')return;
  if(SPTOP==null)SPTOP=Math.round($('strip').getBoundingClientRect().bottom+(window.scrollY||0)+SP_GAP);
  const m=$('spMeaning').getBoundingClientRect().bottom;
  $('spCtl').style.top=Math.max(SPTOP,Math.round(m+18))+'px';
  /* uzun cümlede ipuçları düğmelere değmesin: sığmayan son satırlar gizlenir */
  const tips=[...$('spTips').querySelectorAll('.tip')];tips.forEach(t=>t.hidden=false);
  const cb=$('spCtl').getBoundingClientRect().bottom+12;
  for(let i=tips.length-1;i>=0&&$('spTips').getBoundingClientRect().top<cb;i--)tips[i].hidden=true;
}
function spLabel(t){$('spGoL').textContent=t;$('spSaid').setAttribute('aria-label',t)}
/* okunuşu gizle (Ayarlar › "Okunuşu gizle", bu cihazda saklanır). Söyle'de okunuş gösterilmez; kelime kartında var. */
function setHideOk(v){HIDEOK=v;try{localStorage.setItem('cz-hideOk',v?'1':'0')}catch(e){};$('hideOk').checked=v;document.body.classList.toggle('hide-ok',v)}
/* háček işaretleri: söylenen (en iyi ≥70) kartlar mürekkep, şu anki kırmızı */
function spMarks(){
  const done=x=>(tBest(x.k,x.i)||0)>=70;
  drawMarks($('spSegs'),sp.deck.map((x,j)=>j===sp.pos?'now':done(x)?'done':''));
  $('spSegs').setAttribute('aria-label',T('{0} cümlenin {1} tanesi tamam, {2}. cümledesin',sp.deck.length,sp.deck.filter(done).length,sp.pos+1));
}
/* dikte: telefonun klavyesi söyleneni görünmez kutuya yazar (uygulama ses kaydetmez). Söylerken kelimeler anında renklenir:
   doğru yeşil, atlanan ya da yanlış kırmızı; yakın söylenen kelimede yalnızca yanlış harfler kırmızı. Noktalama kelimesinin rengini alır. */
let spTimer=null,spScore=null,spDone=false,spShown=false;
function spSaved(c){const p=P[c.k];return !!(p&&p.sv&&p.sv[c.i])}
const spBare=s=>strip(s.toLowerCase()).replace(/[.,!?;:„“"…–-]/g,'');
/* harf harf: ortak harfler (en uzun ortak dizi) doğru, kalanlar yanlış */
function lcsMarks(a,b){const n=a.length,m=b.length,d=Array.from({length:n+1},()=>new Array(m+1).fill(0));
  for(let i=n-1;i>=0;i--)for(let j=m-1;j>=0;j--)d[i][j]=a[i]===b[j]?d[i+1][j+1]+1:Math.max(d[i+1][j],d[i][j+1]);
  const ok=new Array(n).fill(false);let i=0,j=0;while(i<n&&j<m){if(a[i]===b[j]){ok[i]=true;i++;j++}else if(d[i+1][j]>=d[i][j+1])i++;else j++}
  return {ok,score:d[0][0]}}
function spPaint(final){
  const h=$('heard').value.trim().split(/\s+/).filter(Boolean).map(spBare),used=new Set();
  const ws=[...$('spPhrase').querySelectorAll('.wd')],st=ws.map(()=>null);
  ws.forEach((b,i)=>{const t=spBare(b.textContent),k=h.findIndex((x,j)=>!used.has(j)&&x===t);if(k>=0){used.add(k);st[i]={c:'ok'}}});
  ws.forEach((b,i)=>{if(st[i])return;const t=spBare(b.textContent);let best=-1,bs=0,bm=null;
    h.forEach((x,j)=>{if(used.has(j))return;const r=lcsMarks(t,x),s=r.score/Math.max(t.length,x.length);if(s>bs){bs=s;best=j;bm=r.ok}});
    if(best>=0&&bs>=.5&&t.length>2){used.add(best);st[i]={c:'part',m:bm}}});
  const last=st.reduce((a,s,i)=>s?i:a,-1);let good=0;
  ws.forEach((b,i)=>{const s=st[i]||(final||i<last?{c:'no'}:null),g=b.parentNode,txt=b.textContent;
    g.classList.remove('ok','no');if(s&&s.c==='ok')good++;
    if(s&&s.c==='part'){b.textContent='';[...txt].forEach((ch,k)=>b.appendChild(el('span','spch'+(s.m[k]?'':' x'),ch)));g.classList.add('ok')}
    else{b.textContent=txt;if(s)g.classList.add(s.c)}});
  return {good,total:ws.length};
}
/* sonuç (söyleme durunca): hepsi doğruysa kırmızı düğme Söyle kalır, Sonraki öne çıkar; bölümün son cümlesiyse bölüm biter.
   Eksik varsa kırmızı düğme Tekrar olur. Yanlış söylenen kelimeler ders değerlendirmesi için sayılır (P[k].sm). */
function spCheck(){
  clearTimeout(spTimer);
  const c=sp.deck[sp.pos];if(!c||!$('heard').value.trim())return;
  const r=spPaint(true);spScore=Math.round(r.good/r.total*100);spDone=true;
  try{$('heard').blur()}catch(e){}
  const p=lesson(c.k);p.t=p.t||{};p.t[c.i]=Math.max(p.t[c.i]||0,spScore);
  p.sm=p.sm||{};$('spPhrase').querySelectorAll('.wg').forEach(g=>{if(!g.classList.contains('ok')||g.querySelector('.spch.x')){const w=g.querySelector('.wd').textContent;p.sm[w]=(p.sm[w]||0)+1}});
  persist();renderSpeakScore();refreshDot();spMarks();
  /* hepsi doğruysa son kelimenin yanında yeşil yuvarlak ✓ (düzen kaymaz: kelimeye yapışık, mutlak konumlu) ve
     kalıcı olarak kaydedilir (sv). Kırmızı düğme Tekrar olur; sıradaki bölüme kendiliğinden geçilmez, kullanıcı Sonraki'ye basar. */
  if(spScore===100){p.sv=p.sv||{};p.sv[c.i]=1;persist();spLabel(T('Tekrar'));$('spSkip').classList.add('hl');spOkMark()}
  else spLabel(T('Tekrar'));
}
function spOkMark(){
  const gs=$('spPhrase').querySelectorAll('.wg'),g=gs[gs.length-1];if(!g)return;
  const m=el('span','okmark spokm');m.setAttribute('role','img');m.setAttribute('aria-label',T('Doğru'));
  m.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';g.appendChild(m);
  /* satırın sonuna sığmazsa kelimenin altına */
  if(m.getBoundingClientRect().right>(window.innerWidth||375)-4)m.classList.add('below');
}
/* "Sonraki": dikte kullanılmadıysa kart tamam sayılır (söyledim); dikteyle denendiyse o puan geçerli */
function spSaid(){
  const c=sp.deck[sp.pos];if(!c)return;
  if($('heard').value.trim()&&!spDone)spCheck();
  const p=lesson(c.k);p.t=p.t||{};p.t[c.i]=Math.max(p.t[c.i]||0,spScore==null?100:spScore);persist();
  renderSpeakScore();refreshDot();
}
