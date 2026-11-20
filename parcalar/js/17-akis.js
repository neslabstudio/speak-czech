/* ---------------- akış ---------------- */
/* Ana ekran (Bugün) ve bölüm ekranları. Görünüm proje sahibinin referansına göre (soyle-referans.html, soyle-tasarim.md):
   üst satır (bölüm · Çekçesi, sayaç), háček (ˇ) işaretleriyle ilerleme, ortada tek iş, altta üç yuvarlak düğme;
   kelimeye dokununca alttan kelime kartı. Ekranlar kursa bağlı değildir: kursa özel olan KURS'ta, bölümler STEPS'te. */
const KURS={
  mark:'č',
  harfler:'á č ď é ě í ň ó ř š ť ú ů ý ž'.split(' '),
  /* telaffuz ipucu: cümlede önce bulunan özel harf, altında kısa açıklama. Sıra önceliktir.
     Cümlenin içinde yalnızca işaretli harf (háček, čárka, kroužek) kırmızı olur; c, ch, j yalnızca ipucunda. */
  ipucu:[
    [/ř/i,'Çekçeye özgü ses: r ile j aynı anda, dil ucu titrer.'],
    [/ě/i,'Önündeki sesi yumuşatır: ye diye okunur (mě = mnye).'],
    [/ů/i,'Uzun u (uu). Üstündeki halkanın adı kroužek.'],
    [/č/i,'Türkçedeki ç gibi okunur. Háček yumuşatır.'],
    [/š/i,'Türkçedeki ş gibi okunur. Háček yumuşatır.'],
    [/ž/i,'Türkçedeki j gibi okunur (jilet). Háček yumuşatır.'],
    [/ň/i,'Yumuşak n: ny gibi okunur.'],
    [/ď/i,'Yumuşak d: dy gibi okunur.'],
    [/ť/i,'Yumuşak t: ty gibi okunur.'],
    [/ch/i,'Tek ses: boğazdan gelen h.'],
    [/[áéíóúý]/i,'Çizgi (čárka) ünlüyü uzatır: á = aa.'],
    [/c/i,'Her zaman ts diye okunur.'],
    [/j/i,'Türkçedeki y gibi okunur.']
  ],
  /* ders başlıkları: dersin geçtiği durum (L'deki t'nin dilbilgisi kısmı altında küçük yazılır). Anahtar = ders numarası (L'deki day);
     yeni ders eklenince buraya da başlık yazılır, İngilizcesi UI_DIL.en'de. Takvim ve konu grubu yok: sıra dersin numarası. */
  /* ders başlıkları: icerik/mufredat.json → lessons[].title.tr (İngilizcesi title.en). Dönüştürücü doldurur. */
  dersAd:{},
  /* ekranlardaki Çekçe adlar: sözlükte yoksa kelime kartı buradan okur [TR, EN] */
  sozluk:{dnes:['bugün','today'],lekce:['ders','lesson'],mluvení:['konuşma, söyleme','speaking'],čtení:['okuma','reading'],mluvnice:['dilbilgisi','grammar'],psaní:['yazma','writing'],poslech:['dinleme','listening'],dny:['günler','days'],nastavení:['ayarlar','settings']}
};
const ICON={
  check:'<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  next:'<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13"/><path d="M13 6.5l5.5 5.5-5.5 5.5"/></svg>',
  retry:'<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 5v5h5"/><path d="M5.2 15a7.5 7.5 0 1 0 1.6-7.6L4.5 10"/></svg>',
  play:'<svg class="f" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z"/></svg>',
  pause:'<svg class="f" viewBox="0 0 24 24" aria-hidden="true"><rect x="6.5" y="5" width="4" height="14" rx="1"/><rect x="13.5" y="5" width="4" height="14" rx="1"/></svg>'
};
const REDUCED=(()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}})();
/* görünüm: krem kâğıt (varsayılan; telefon karanlık modda olsa da), gece ya da telefona uy. Bu cihazda saklanır. */
const TEMALAR=[['kagit','Krem kâğıt'],['gece','Gece'],['sistem','Telefona uy']];
let TEMA='kagit';try{const t=localStorage.getItem('cz-tema');if(TEMALAR.some(x=>x[0]===t))TEMA=t}catch(e){}
function applyTema(){document.documentElement.dataset.tema=TEMA}
function renderTema(){
  const box=$('tema');if(!box)return;box.textContent='';
  TEMALAR.forEach(([k,n])=>{const b=el('button','sp',T(n));b.type='button';b.setAttribute('aria-pressed',String(k===TEMA));
    b.addEventListener('click',()=>{TEMA=k;try{localStorage.setItem('cz-tema',k)}catch(e){};applyTema();renderTema()});box.appendChild(b)});
}
applyTema();

/* háček işaretleri: her öğe için 'done' (mürekkep), 'now' (kırmızı) ya da '' (soluk) */
function drawMarks(host,states){
  if(!host)return;host.textContent='';
  states.forEach(s=>host.appendChild(el('span',s||null,'ˇ')));
}
/* cümlede ipucu verilecek ilk özel harfi kırmızı yap; ipucunu döndür: {ch, text} */
function hiLetter(host){
  const w=document.createTreeWalker(host,NodeFilter.SHOW_TEXT);const nodes=[];
  while(w.nextNode())nodes.push(w.currentNode);
  for(const [re,text] of KURS.ipucu){
    for(const n of nodes){
      const m=n.nodeValue.match(re);if(!m)continue;
      if(/[^\x00-\x7f]/.test(m[0])){const after=n.splitText(m.index);after.nodeValue=after.nodeValue.slice(m[0].length);after.parentNode.insertBefore(el('span','hi',m[0]),after)}
      return {ch:m[0].toLowerCase(),text:T(text)};
    }
  }
  return null;
}
/* Türkçe harflerle okunuşu hecelere ayır: mluviiş → mlu·viiş, potrjebuyi → po·trje·bu·yi (rj = ř, ts = c tek ses) */
function hece(s){
  if(DIL!=='tr')return String(s);
  const isV=x=>/^[aeıioöuü]$/.test(x);
  const one=w=>{
    const u=w.match(/rj|ts|[^aeıioöuü]'|./g)||[];
    const nuc=[];u.forEach((x,k)=>{if(isV(x)&&!(k&&isV(u[k-1])))nuc.push(k)});
    const cuts=new Set();
    for(let a=0;a<nuc.length-1;a++){
      let e=nuc[a];while(e+1<u.length&&isV(u[e+1]))e++;
      const s0=e+1,s1=nuc[a+1];
      if(s1-s0<=1){cuts.add(s0);continue}
      /* iki ünsüz arası: patlayıcı + r/l/v hece başında kalır (do·brje), yoksa ünsüzler ayrılır (yiiz·den·ku) */
      cuts.add(/^(r|l|v|rj)$/.test(u[s1-1])&&/^([bdgkpt]|ts)$/.test(u[s1-2])?s1-2:s1-1);
    }
    return u.map((x,k)=>(cuts.has(k)?'·':'')+x).join('');
  };
  return String(s).split(/(\s+)/).map(w=>/\S/.test(w)?w.split('-').map(one).join('-'):w).join('');
}

/* ---------------- günün bölümleri ---------------- */
/* sıra proje sahibinin tercihi; "Devam et" bu sıradaki ilk bitmemiş bölümü açar, ama her bölüm listeden serbestçe açılır */
const STEPS=[
  {id:'soyle',view:'telaffuz',ad:'Söyle',cz:'mluvení',count:k=>{const s=PBY[k];if(!s)return null;const t=(P[k]&&P[k].t)||{};
    return {ok:s.p.filter((_,i)=>(t[i]||0)>=70).length,total:s.p.length,any:Object.keys(t).length>0}}},
  {id:'oku',view:'panelRead',ad:'Oku',cz:'čtení',count:k=>{const l=BY_KEY[k];if(!l)return null;const p=P[k]||{};const rc=readCounts(l,p);
    return {ok:rc.ok,total:rc.total,any:['cq','cl','tf'].some(f=>p[f]&&Object.keys(p[f]).length)}}},
  {id:'konu',view:'panelKonu',ad:'Konu',cz:'mluvnice',count:k=>{const d=+k.slice(1),K=KONU[d-1];if(!K)return null;const q=(P['k'+d]&&P['k'+d].q)||{};
    return {ok:K.q.filter((_,i)=>q[i]&&q[i].ok).length,total:K.q.length,any:Object.keys(q).length>0}}},
  {id:'yaz',view:'panelWrite',ad:'Yaz',cz:'psaní',count:k=>{const l=BY_KEY[k];if(!l)return null;const w=(P[k]&&P[k].w)||{};
    return {ok:l.w.filter((_,i)=>w[i]&&w[i].b>=80).length,total:l.w.length,any:Object.keys(w).length>0}}},
  {id:'dinle',view:'panelDinle',ad:'Dinle',cz:'poslech',count:k=>{const d=DBY[k];if(!d)return null;const q=(P['d'+d.id]&&P['d'+d.id].q)||{};
    return {ok:d.q.filter((_,i)=>q[i]&&q[i].ok).length,total:d.q.length,any:Object.keys(q).length>0}}}
];
function stepInfo(k){return STEPS.map(s=>{const c=s.count(k);if(!c)return null;c.s=s;c.st=c.total&&c.ok>=c.total?'done':(c.ok||c.any)?'some':'';return c}).filter(Boolean)}
function dayStatus(k){const a=stepInfo(k);if(a.length&&a.every(x=>x.st==='done'))return 'done';return a.some(x=>x.st)?'some':''}

/* ---------------- dersler ---------------- */
const dKeys=()=>L.map(l=>'g'+l.day);
/* dersin anlamlı başlığı ve altındaki küçük yazı (L'deki başlığın kalanı: dilbilgisi) */
function dersAd(k){const d=+String(k).slice(1),a=KURS.dersAd[d];return a?T(a):BY_KEY[k].t}
function dersAlt(k){
  const t=BY_KEY[k].t,a=dersAd(k);
  if(!t.toLocaleLowerCase(DIL).startsWith(a.toLocaleLowerCase(DIL)))return t;
  const r=t.slice(a.length).replace(/^[\s:?–-]+/,'');
  return !r||/^(ve|and)\s/i.test(r)?t:r;
}
/* açılışta: en son açılan ders (bu cihazda), yoksa ilk bitmemiş ders */
function startKey(){
  let k=null;try{k=localStorage.getItem('cz-ders')}catch(e){}
  if(k&&BY_KEY[k])return k;
  return dKeys().find(x=>dayStatus(x)!=='done')||'g1';
}
/* sıradaki ders: açık ders bitmediyse o; yoksa ondan sonraki ilk bitmemiş ders (sona gelince baştan) */
function nextLesson(){
  if(dayStatus(state.key)!=='done')return state.key;
  const ks=dKeys(),i=ks.indexOf(state.key);
  return [...ks.slice(i+1),...ks.slice(0,i)].find(k=>dayStatus(k)!=='done')||null;
}
/* Dersler sayfası: 21 ders alt alta; açık ders kırmızı işaretli */
function renderDers(){
  const ul=$('dersList');ul.textContent='';
  dKeys().forEach(k=>{
    const st=dayStatus(k),cur=k===state.key,inf=stepInfo(k),li=el('li'),b=el('button','drow2'+(cur?' cur':''));b.type='button';
    const tx=el('span','dt');tx.append(el('span','dn2',dersAd(k)),el('span','ds2',dersAlt(k)));
    b.append(el('span','fm '+(cur?'now':st==='done'?'done':''),'ˇ'),el('span','dd',String(+k.slice(1))),tx,el('span','tag',inf.filter(x=>x.st==='done').length+' / '+inf.length));
    b.setAttribute('aria-label',T('Ders {0}',+k.slice(1))+': '+dersAd(k));
    b.addEventListener('click',()=>{closeSheet();openLesson(k)});
    li.appendChild(b);ul.appendChild(li);
    if(cur)setTimeout(()=>{try{b.scrollIntoView({block:'center'})}catch(e){}},0);
  });
}

/* ---------------- ders ekranı ---------------- */
function renderHome(){
  const k=state.key,l=BY_KEY[k];if(!l)return;const d=DBY[k];
  /* sayaç: kaçıncı ders (dokununca Dersler) */
  $('dayTxt').textContent=(dKeys().indexOf(k)+1)+' / '+L.length;
  /* günün Çekçe cümlesi (dinlemenin adı), háček'li harfi kırmızı */
  const h=$('homeH');h.textContent='';fillWords(h,d?d.title:l.t,null);hiLetter(h);
  /* altında dersin anlamlı başlığı ve dilbilgisi kısmı */
  $('sub').textContent=dersAd(k)+' · '+dersAlt(k);
  const info=stepInfo(k),next=info.find(x=>x.st!=='done');
  if(next){$('goLbl').textContent=T('Devam et');$('goBtn').setAttribute('aria-label',T('Devam et')+': '+T(next.s.ad));$('goBtn').onclick=()=>openView(next.s.view)}
  else{
    /* ders bitti: sıradaki derse geç (konu bittiyse sıradaki konu); hepsi bittiyse karışık tekrar */
    const nk=nextLesson();
    if(nk){$('goLbl').textContent=T('Sıradaki ders');$('goBtn').setAttribute('aria-label',T('Sıradaki ders')+': '+BY_KEY[nk].t);$('goBtn').onclick=()=>openLesson(nk)}
    else{$('goLbl').textContent=T('Karışık tekrar');$('goBtn').setAttribute('aria-label',T('Karışık tekrar'));$('goBtn').onclick=()=>{sp.mix=true;buildDeck();renderSpeak();openView('telaffuz')}}
  }
  const an=next?null:lessonScores(k);$('homeAn').hidden=!an;if(an)renderAnalysis(k,an);
  const ul=$('flow');ul.textContent='';
  info.forEach(x=>{
    const li=el('li'),b=el('button','frow'+(x===next||x.st==='done'?'':' off'));b.type='button';
    b.append(el('span','fm '+(x===next?'now':x.st==='done'?'done':''),'ˇ'),el('span','fn',T(x.s.ad)));
    const cz=el('span','fcz',x.s.cz);cz.lang='cs';b.append(cz,el('span','fc',x.ok+' / '+x.total));
    b.setAttribute('aria-label',T(x.s.ad)+', '+x.ok+' / '+x.total);
    b.addEventListener('click',()=>openView(x.s.view));
    /* ders bittiyse her bölümün puanı çubukla (en iyi yeşil, en zayıf kırmızı) */
    if(an){const v=an.sc[x.s.id];if(v!=null){b.querySelector('.fc').textContent=pctTxt(v);const bar=el('span','fbar'+(x.s.id===an.best.id?' best':x.s.id===an.worst.id?' worst':''));const i=el('i');i.style.width=v+'%';bar.appendChild(i);b.appendChild(bar)}}
    li.appendChild(b);ul.appendChild(li);
  });
}
/* yüzde yazımı: Türkçede %96, İngilizcede 96% */
const pctTxt=v=>DIL==='tr'?'%'+v:v+'%';
/* ders puanları (0–100): Söyle her cümlenin en iyi sonucu, Oku soruların sonucu, Yaz cevapların puanı, Konu ve Dinle doğru oranı */
function lessonScores(k){
  const p=P[k]||{},avg=a=>a.length?Math.round(a.reduce((x,y)=>x+y,0)/a.length):null,sc={};
  const s=PBY[k];if(s)sc.soyle=avg(s.p.map((_,i)=>(p.t&&p.t[i])||0));
  const l=BY_KEY[k];if(l){
    sc.oku=avg([...(l.cq||[]).map((_,i)=>(p.cq&&p.cq[i]&&p.cq[i].b)||0),...clozeItems(l).map((_,i)=>p.cl&&p.cl[i]&&p.cl[i].ok?100:0),...(l.tf||[]).map((_,i)=>p.tf&&p.tf[i]&&p.tf[i].ok?100:0)]);
    sc.yaz=avg(l.w.map((_,i)=>(p.w&&p.w[i]&&p.w[i].b)||0))}
  stepInfo(k).forEach(x=>{if(sc[x.s.id]==null&&x.total)sc[x.s.id]=Math.round(x.ok/x.total*100)});
  const list=STEPS.filter(x=>sc[x.id]!=null).map(x=>({id:x.id,ad:x.ad,v:sc[x.id]}));if(!list.length)return null;
  const best=list.reduce((a,x)=>x.v>a.v?x:a),worst=list.reduce((a,x)=>x.v<a.v?x:a);
  return {sc,list,best,worst,total:avg(list.map(x=>x.v)),miss:Object.entries(p.sm||{}).sort((a,b)=>b[1]-a[1]).slice(0,6)};
}
/* değerlendirme: toplam puan ve yorum, en iyi ve zorlanılan bölüm, Söyle'de kaçırılan kelimeler; sıradaki derse "Sıradaki ders" düğmesiyle geçilir */
function renderAnalysis(k,an){
  $('anP').textContent=pctTxt(an.total);
  $('anM').textContent=an.total>=90?T('Çok iyi! Bu dersi sağlam bitirdin.'):an.total>=70?T('İyi gidiyor. Birkaç yeri tekrar etmek iyi olur.'):T('Bu dersi bir kez daha tekrar etmek iyi olur.');
  const same=an.best.v===an.worst.v;
  $('anBest').textContent=T(an.best.ad)+' '+pctTxt(an.best.v);$('anWorst').textContent=same?'—':T(an.worst.ad)+' '+pctTxt(an.worst.v);
  const ws=$('anWords');ws.textContent='';$('anWordsBox').hidden=!an.miss.length;
  an.miss.forEach(([w,c])=>{const b=el('button','anw',w);b.type='button';b.lang='cs';b.appendChild(el('small',null,'×'+c));
    b.addEventListener('click',()=>{if(openCard(w,b))speakWord(w,b)});ws.appendChild(b)});
  const st=STEPS.find(x=>x.id===an.worst.id);
  $('anRetry').hidden=same;$('anRetry').textContent=T('{0} bölümünü tekrar et',T(an.worst.ad));$('anRetry').onclick=()=>openView(st.view);
}
function selectDay(k){
  if(!BY_KEY[k])return;
  if(S[k]&&Date.now()-S[k]._t>3600e3)delete S[k];
  state.key=k;state.showTr=false;sp.mix=false;RDP='text';
  try{localStorage.setItem('cz-ders',k)}catch(e){}
  renderAll();
}

/* ---------------- tek akış: üst şerit ve bölümden bölüme geçiş ---------------- */
/* her ekranın üstünde: ders adı, sayaç (Dersler), ayarlar ve beş bölüm; dokununca o bölüm açılır */
function renderStrip(){
  const k=state.key;if(!BY_KEY[k])return;
  $('lbTitle').textContent=(+k.slice(1))+' · '+dersAd(k);
  $('dayTxt').textContent=(dKeys().indexOf(k)+1)+' / '+L.length;
  const nav=$('strip');nav.textContent='';
  stepInfo(k).forEach(x=>{
    const cur=x.s.view===VIEW,b=el('button','sx'+(x.st==='done'?' done':''));b.type='button';
    if(cur)b.setAttribute('aria-current','page');
    b.append(el('span','hk','ˇ'),el('span','sl',T(x.s.ad)));
    b.setAttribute('aria-label',T(x.s.ad)+', '+x.ok+' / '+x.total);
    b.addEventListener('click',()=>{if(!cur)openView(x.s.view)});
    nav.appendChild(b);
  });
  /* ders bitince şeridin sonunda "Sonuç": ders değerlendirmesine her bölümden tek dokunuşla dönülür */
  if(dayStatus(k)==='done'){
    const cur=VIEW==='vHome',b=el('button','sx sres done');b.type='button';if(cur)b.setAttribute('aria-current','page');
    b.append(el('span','hk','ˇ'),el('span','sl',T('Sonuç')));b.setAttribute('aria-label',T('Ders sonucu'));
    b.addEventListener('click',()=>{if(!cur)openView('vHome')});nav.appendChild(b);
  }
  /* Konu ve Dinle sonundaki düğme: sıradaki bölüm ya da ders bittiyse ders sonucu (kendiliğinden geçilmez) */
  const n=nextSection(VIEW);
  document.querySelectorAll('[data-next]').forEach(b=>{b.textContent=n?T('Sıradaki bölüm: {0}',T(n.s.ad)):T('Ders sonucunu gör')});
}
/* sıradaki bölüm: bu bölümden sonra gelen ilk bitmemiş bölüm (sona gelince baştan); hepsi bittiyse yok */
function nextSection(fromView){
  const info=stepInfo(state.key),i=info.findIndex(x=>x.s.view===fromView);
  return [...info.slice(i+1),...info.slice(0,Math.max(i,0))].find(x=>x.st!=='done')||null;
}
function goNext(fromView){
  const n=nextSection(fromView);
  if(!n){openView('vHome');return}
  if(n.s.view==='panelRead')RDP='text'; /* okumaya metinle başlanır */
  openView(n.s.view);flowNote(T('Sıradaki bölüm: {0}',T(n.s.ad)));
}
let flowT=null;
function flowNote(t){const n=$('flowNote');n.textContent=t;n.hidden=false;clearTimeout(flowT);flowT=setTimeout(()=>{n.hidden=true},2600)}
/* ders aç: sıradaki bölümüyle (hepsi bittiyse ders özeti) */
function openLesson(k){
  selectDay(k);
  const n=stepInfo(k).find(x=>x.st!=='done');openView(n?n.s.view:'vHome');
}

/* ---------------- ekranlar ---------------- */
const VIEWS=['vHome','telaffuz','panelRead','panelKonu','panelWrite','panelDinle'];
let VIEW='vHome';
function openView(id){
  if(!VIEWS.includes(id))id='vHome';
  stopPlayback();closeSheet();
  VIEW=id;
  VIEWS.forEach(v=>{const e=$(v);if(e)e.hidden=v!==id});
  const view=$(id);document.body.dataset.view=id;renderStrip();
  if(id==='vHome')renderHome();
  if(id==='panelRead')rdPane(RDP);
  if(id==='panelWrite')deckShow('yaz');
  try{window.scrollTo(0,0)}catch(e){}
  if(id==='telaffuz')spPlace();
  const h=view.querySelector('h1,h2');if(h){h.tabIndex=-1;try{h.focus({preventScroll:true})}catch(e){}}
}

/* ---------------- okuma: metin / sorular ---------------- */
let RDP='text';
function rdPane(p){
  RDP=p;stopPlayback();
  $('rdText').hidden=p!=='text';$('rdBarT').hidden=p!=='text';
  $('rdQ').hidden=p!=='q';$('rdBarQ').hidden=p!=='q';
  $('rdSegT').setAttribute('aria-selected',String(p==='text'));$('rdSegQ').setAttribute('aria-selected',String(p==='q'));
  if(p==='q')rdMarks();else $('rdPos').textContent=T('{0} cümle',BY_KEY[state.key].lines.length);
}

/* ---------------- alıştırma destesi: ekranda tek kart ---------------- */
/* Konum gün değişmedikçe korunur. Kart doğru cevaplanınca data-ok="1" olur: işareti mürekkep rengine döner, ana düğme "Sonraki" olur. */
const DECK={};
/* harf tuşları karttan karta taşınır; deste yeniden çizilirken sayfadan düşebilir, bu yüzden sabit referans */
const CHARBAR=$('charbar');
/* harf tuşları gizli başlar; yazı kutusunun altındaki "Çekçe harfler" düğmesi açar/kapatır (seçim bu cihazda saklanır) */
let CHON=false;try{CHON=localStorage.getItem('cz-harfler')==='1'}catch(e){}
const CHTOG=el('button','chtog');CHTOG.type='button';CHTOG.hidden=true;
function chTogDraw(){CHTOG.setAttribute('aria-pressed',String(CHON));CHTOG.setAttribute('aria-expanded',String(CHON));CHTOG.textContent=CHON?T('Harfleri gizle'):T('Çekçe harfler');CHTOG.prepend(el('b',null,'ˇ'))}
CHTOG.addEventListener('pointerdown',e=>e.preventDefault());
CHTOG.addEventListener('click',()=>{CHON=!CHON;try{localStorage.setItem('cz-harfler',CHON?'1':'0')}catch(e){};chTogDraw();CHARBAR.hidden=!CHON});
/* Yaz'da düğme İpucu'nun yanına (.wtools), tuşlar o satırın altına; Oku'da kutunun altına */
function placeChars(inp){if(inp){const tl=inp.closest('.fcard')&&inp.closest('.fcard').querySelector('.wtools');if(tl){tl.prepend(CHTOG);tl.after(CHARBAR)}else{inp.after(CHTOG);CHTOG.after(CHARBAR)}CHTOG.hidden=false;CHARBAR.hidden=!CHON;chTogDraw();lastInput=inp}else{CHTOG.hidden=true;CHARBAR.hidden=true}}
function makeDeck(name,host,items,ui){
  const d=DECK[name]||(DECK[name]={i:0,key:null});
  if(d.key!==state.key){d.i=0;d.key=state.key}
  Object.assign(d,{host,items,ui});
  if(d.i>=items.length)d.i=0;
  if(!host._swipe){host._swipe=1;onSwipe(host,dir=>deckGo(name,dir))}
  deckShow(name);
}
function deckShow(name,i,dir){
  const d=DECK[name];if(!d||!d.items)return;
  const n=d.items.length;if(!n)return;
  if(i==null)i=d.i;i=Math.max(0,Math.min(n-1,i));d.i=i;
  d.items.forEach((x,j)=>{x.hidden=j!==i});
  const cur=d.items[i];
  if(dir&&!REDUCED){cur.classList.remove('in-l','in-r');void cur.offsetWidth;cur.classList.add(dir>0?'in-r':'in-l')}
  d.ui.pos.textContent=(i+1)+' / '+n;
  if(d.ui.prev)d.ui.prev.disabled=i===0;
  deckMain(name);
  /* önceki · kontrol et · sonraki açık kartın içine, sonucun üstüne (klavye açıkken kutunun hemen altında görünür) */
  if(d.ui.ctl){const r=cur.querySelector('.wres');if(r)r.before(d.ui.ctl)}
  if(d.host.closest('.view')!==$(VIEW))return;
  /* Çekçe harf tuşları: kartta yazı kutusu varsa kutunun hemen altına (açık/kapalı kullanıcının seçimi) */
  placeChars(cur.querySelector('.winput'));
}
/* düğmeler: ortadaki kırmızı hep "Kontrol et"; Sonraki doğru cevaptan sonra öne çıkar, son kartta "Bitir" */
function deckMain(name){
  const d=DECK[name];if(!d||!d.items||!d.items.length)return;
  const cur=d.items[d.i],last=d.i===d.items.length-1,inp=cur.querySelector('.winput');
  /* yanlış kontrol edildiyse ve yazı değişmediyse "Tekrar dene": dokununca yanlış yazı silinir (✗ ile aynı, okClear) */
  const retry=!!inp&&okRetry(cur,inp),lb=retry?T('Tekrar dene'):T('Kontrol et');
  const b=d.ui.main;b.dataset.mode=retry?'retry':'check';b.firstChild.innerHTML=retry?ICON.retry:ICON.check;b.lastChild.textContent=lb;b.setAttribute('aria-label',lb);
  if(d.ui.next){d.ui.next.querySelector('.cl').textContent=last?T('Bitir'):T('Sonraki');d.ui.next.classList.toggle('hl',cur.dataset.ok==='1')}
  drawMarks(d.ui.segs,d.items.map((x,j)=>j===d.i?'now':x.dataset.ok==='1'?'done':''));
}
function deckMainClick(name){
  const d=DECK[name];if(!d||!d.items)return;
  const cur=d.items[d.i],inp=cur.querySelector('.winput');
  if(inp&&d.ui.main.dataset.mode==='retry'){okClear(cur,inp);deckMain(name);return}
  if(inp&&!inp.value.trim()){inp.focus();return}
  const c=cur.querySelector('.chk');if(c)c.click();deckMain(name);
}
function deckGo(name,dir){
  const d=DECK[name];if(!d||!d.items)return;
  if(dir>0&&d.i>=d.items.length-1){goNext(VIEW);return}
  if(dir<0&&d.i===0)return;
  stopPlayback();deckShow(name,d.i+dir,dir);
  try{if(window.scrollY>0)window.scrollTo({top:0,behavior:REDUCED?'auto':'smooth'})}catch(e){}
}
/* yatay kaydırma: sola → sonraki, sağa → önceki (yazı kutusunda değil) */
function onSwipe(node,fn){
  let x0=null,y0=0,t0=0;
  node.addEventListener('touchstart',e=>{const t=e.touches[0];if(e.touches.length!==1||/^(INPUT|TEXTAREA)$/.test(e.target.tagName)){x0=null;return}x0=t.clientX;y0=t.clientY;t0=Date.now()},{passive:true});
  node.addEventListener('touchend',e=>{if(x0==null)return;const t=e.changedTouches[0],dx=t.clientX-x0,dy=t.clientY-y0;x0=null;
    if(Math.abs(dx)>60&&Math.abs(dx)>1.6*Math.abs(dy)&&Date.now()-t0<800)fn(dx<0?1:-1)},{passive:true});
}

/* ---------------- alttan açılan sayfalar: kelime kartı, günler, ayarlar ---------------- */
let sheetReturn=null;
function openSheet(id,from){
  closeSheet();
  /* kapanınca odak dokunulan öğeye döner (iPhone Safari düğmeye dokununca odak vermez, bu yüzden açıkça verilir) */
  const s=$(id);sheetReturn=from||document.activeElement;
  if(id==='shDers')renderDers();
  if(id==='shSet')$('prefVal').textContent=(DILLER.find(x=>x[0]===DIL)||[,DIL])[1]+' · '+HERO.name;
  s.hidden=false;document.body.style.overflow='hidden';
  const f=s.querySelector('.listen')||s.querySelector('[data-close]');if(f)try{f.focus({preventScroll:true})}catch(e){}
}
function closeSheet(){
  const open=document.querySelector('.sheet:not([hidden])');if(!open)return;
  open.hidden=true;document.body.style.overflow='';
  if(sheetReturn)try{sheetReturn.focus({preventScroll:true})}catch(e){}
  sheetReturn=null;
}
/* kelime kartı: okunuş (hecelere ayrılmış), anlam, İngilizcesi, tür ve sözlük hali */
let CARDW=null;
function openCard(w,btn){
  const lw=w.toLowerCase(),x=KURS.sozluk[lw];CARDW=w;
  $('cardWord').textContent=w;
  $('cardSay').textContent=hece(okunus(w));
  const tr=x?x[0]:GLOSS[lw],en=x?x[1]:GLOSS_EN[lw],main=DIL==='tr'?tr:en;
  $('cardTr').textContent=main||T('Sözlükte bu biçim yok. Dinle ve okunuşuna bak.');
  $('cardEn').textContent=DIL==='tr'&&en?en:'';$('cardEn').hidden=!(DIL==='tr'&&en);
  const lm=LEMMA[lw],inf=INF.has(lw);
  $('cardFacts').hidden=$('cardNote').hidden=!(lm||inf);
  if(lm||inf){
    const v=lm?lm[1]==='v':true,lemma=lm?lm[0]:w;
    $('cardKind').textContent=v?T('Fiil'):T('İsim, sıfat ya da zamir');
    $('cardLemmaL').textContent=v?T('Mastar'):T('Sözlük hali');
    $('cardLemma').textContent=lemma;
    $('cardNote').textContent=lm?lemma+' = '+(DIL==='tr'?lm[2]:lm[3]):T('bu kelime zaten mastar (fiilin sözlük hali)');
  }
  try{localStorage.setItem('cz-kart','1')}catch(e){}
  openSheet('shWord',btn);
  return true;
}
/* okuma hızı seçicisi ayarlarda (renderSpeed); ekranlarda ayrıca düğme yok */
function renderSpd(){}
