/* ---------------- çizim ---------------- */
let state={key:defaultKey(),showTr:false,tab:'read'};
function konuDone(d){const k=P['k'+d];return !!(k&&k.q&&KONU[d-1].q.every((_,i)=>k.q[i]&&k.q[i].ok))}
function renderScores(){
  const l=BY_KEY[state.key],p=S[state.key]||{q:{},w:{}};
  const rc=readCounts(l,p),w=l.w.filter((_,i)=>p.w&&p.w[i]&&p.w[i].b>=80).length;
  $('readScore').textContent=rc.ok+'/'+rc.total;$('writeScore').textContent=w+'/'+l.w.length;
}
function renderReading(){
  const l=BY_KEY[state.key],p=cur(state.key);
  stopPlayback();
  const ol=$('lines');ol.textContent='';lineEls=[];
  l.lines.forEach(([cz,tr],i)=>{
    const li=el('li','lrow');
    const main=el('div','lmain');
    /* "Paní Nováková: …" → konuşan ayrı satırda, cümle büyük */
    const m=cz.match(/^([^:„]{2,20}):\s*/),who=m&&SPEAKERS.has(m[1])?m[1]:null;
    if(who)main.appendChild(el('span','spk'+(who===HERO.name?' me':''),who));
    const p=el('p','cz');const info=el('span','winfo');info.hidden=true;
    fillWords(p,who?cz.slice(m[0].length):cz,info);
    const t=el('div','tr');t.hidden=!state.showTr;
    t.append(el('span','okn',okunus(ttsText(cz))),el('span','trt',who?tr.replace(/^[^:]{2,24}:\s*/,''):tr));
    main.append(p,info,t);
    const btns=el('div','lbtns');
    if(synth){const pb=el('button','lplay');pb.type='button';pb.setAttribute('aria-label',T('Bu cümleyi dinle'));pb.innerHTML=PLAY_SVG;pb.addEventListener('click',()=>playLines([i]));btns.appendChild(pb)}
    const tb=el('button','lplay ltr',T('TR'));tb.type='button';tb.setAttribute('aria-label',T('Okunuşu ve Türkçesini göster'));tb.setAttribute('aria-pressed',String(state.showTr));
    tb.addEventListener('click',()=>{t.hidden=!t.hidden;tb.setAttribute('aria-pressed',String(!t.hidden))});
    btns.appendChild(tb);
    li.append(main,btns);ol.appendChild(li);lineEls.push(li);
  });
  setToggleLabel();
  renderReadEx(l,p);
}
/* boşluk doldurmada sorulmayan adlar: ana karakter, kadro (çekimli hâlleriyle), hayvanlar, metinlerdeki diğer kişiler */
const NONAME=new Set([...HERO_FORMS,'klára','kláro','kláry','kláře','kláru','klárou','jakub','jakube','jakuba','jakubovi','jakubem',
  'petr','petra','petrovi','petrem','petře','tomáš','tomáši','tomáše','tomášovi','tomášem','věra','věry','věře','věru','věro','věrou',
  'nováková','novákové','novákovou','novák','paní','pan','pane','pana','panu','panem','dvořák','dvořáku','dvořáka','dvořákovi','dvořákem',
  'číšník','číšníka','číšníkovi','číšníku','číšníkem','doktorka','doktorky','doktorce','doktorku','doktorko','doktorkou',
  'klientka','klientky','klientce','klientku','klientko','klientkou','micka','micky','micce','micku','micko','mickou',
  'bobík','bobíku','bobíka','bobíkovi','bobíkem','lukáš','david','kupka','kupky',
  'špilberku','istanbulu','londýna','londýně','anglie','anglii','ostravy','ostravě']);
function clozeItems(l){
  const c=[];
  l.lines.forEach(([cz],li)=>{const t=ttsText(cz);const ws=t.match(/\p{L}+/gu)||[];if(ws.length<3)return;
    let best=null;ws.forEach(w=>{const lw=w.toLowerCase();if(NONAME.has(lw)||lw.length<3)return;if(!best||w.length>best.length)best=w});
    if(best)c.push({li,text:t,word:best})});
  const n=Math.min(4,c.length),out=[];for(let i=0;i<n;i++)out.push(c[Math.floor(i*c.length/n)]);return out;
}
function readCounts(l,p){
  p=p||{};const cq=p.cq||{},cl=p.cl||{},tf=p.tf||{};
  const cz=clozeItems(l);
  const total=(l.cq||[]).length+cz.length+(l.tf||[]).length;
  const ok=(l.cq||[]).filter((_,i)=>cq[i]&&cq[i].b>=80).length+cz.filter((_,i)=>cl[i]&&cl[i].ok).length+(l.tf||[]).filter((_,i)=>tf[i]&&tf[i].ok).length;
  return {ok,total};
}
function firstLetters(t){return String(t).replace(/\p{L}+/gu,w=>w[0]+'_'.repeat(w.length-1))}
function markAgainst(target,heard){const T=words(target);return words(heard).map(h=>{let b=0,bt='';T.forEach(t=>{const sc=wordScore(t,h);if(sc>b){b=sc;bt=t}});return [h,b>=1?'ok':b>=.85?'near':b>0?'part':'miss',bt]})}
/* harf düzeyinde işaretleme: hangi harfte aksan eksik, hangi harf yanlış/fazla, nerede harf eksik */
function letterDiff(t,h){
  const A=Array.from(t.normalize('NFC')),B=Array.from(h.normalize('NFC'));
  const a=A.map(c=>strip(c)),b=B.map(c=>strip(c)),m=a.length,n=b.length;
  const d=Array.from({length:m+1},(_,i)=>{const r=new Array(n+1).fill(0);r[0]=i;return r});for(let j=0;j<=n;j++)d[0][j]=j;
  for(let i=1;i<=m;i++)for(let j=1;j<=n;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));
  const out=[];let i=m,j=n;
  while(i>0||j>0){
    if(i>0&&j>0&&a[i-1]===b[j-1]&&d[i][j]===d[i-1][j-1]){out.push([B[j-1],A[i-1]===B[j-1]?'':'acc',A[i-1]]);i--;j--}
    else if(i>0&&j>0&&d[i][j]===d[i-1][j-1]+1){out.push([B[j-1],'bad']);i--;j--}
    else if(j>0&&d[i][j]===d[i][j-1]+1){out.push([B[j-1],'bad']);j--}
    else{out.push(['','gap']);i--}
  }
  return out.reverse();
}
function markChip(w,c,t){
  const sp=el('span','w '+c);
  if((c==='near'||c==='part')&&t){
    let buf='';const flush=()=>{if(buf){sp.appendChild(document.createTextNode(buf));buf=''}};
    /* eksik aksan: öğretmen gibi doğru harfi kırmızıyla yazar (r → ř, i → í) */
    letterDiff(t,w).forEach(([ch,k,tc])=>{if(!k){buf+=ch;return}flush();
      if(k==='gap'){const g=el('span','lt gap');g.title=T('Burada bir harf eksik');sp.appendChild(g)}
      else{const x=el('span','lt '+k,k==='acc'?tc:ch);x.title=k==='acc'?T('Bu harfe aksan gerekiyor'):T('Bu harf yanlış ya da fazla');sp.appendChild(x)}});
    flush();
  }else sp.textContent=w;
  return sp;
}
/* renk: Yaz'daki renkli gösterim için (yeşil doğru, kırmızı yanlış/eksik) */
function markNote(marks,renk){
  const has=c=>marks.some(m=>m[1]===c);
  const diffs=marks.filter(([w,c,t])=>(c==='near'||c==='part')&&t).flatMap(([w,c,t])=>letterDiff(t,w)),hasL=k=>diffs.some(x=>x[1]===k);
  const p=[];
  if(has('ok'))p.push(renk?T('Yeşil kelimeler doğru.'):T('Altı düz çizgili kelimeler doğru.'));
  /* eklenen işaretin Çekçe adı: háček (ˇ), čárka (´), kroužek (˚) */
  const acc=[...new Set(diffs.filter(x=>x[1]==='acc').map(x=>{const ch=x[2].toLowerCase(),d=ch.normalize('NFD');return (d.includes('\u030C')?'háček':d.includes('\u030A')?'kroužek':'čárka')+' ('+ch+')'}))];
  if(acc.length)p.push(T('Eksik işaretler kırmızıyla eklendi: {0}.',acc.join(', ')));
  if(hasL('bad'))p.push(renk?T('Kırmızı, üstü çizili harfler yanlış ya da fazla.'):T('Gri zeminli harfler yanlış ya da fazla.'));
  if(hasL('gap'))p.push(renk?T('Kırmızı alt çizgi olan yerde bir harf eksik.'):T('Alt çizgi olan yerde bir harf eksik.'));
  if(has('miss'))p.push(T('Üstü çizili kelimeler cevapta yok.'));
  return p.join(' ');
}
/* okuma soruları: háček işaretleri doğru cevaplananları gösterir, sayaç doğru sayısını */
function rdMarks(){const cards=[...$('rdDeck').children];drawMarks($('rdSegs'),cards.map(x=>x.dataset.ok==='1'?'done':''));$('rdPos').textContent=cards.filter(x=>x.dataset.ok==='1').length+' / '+cards.length}
/* yazı kutusuna dokununca "Çekçe harfler" düğmesi (ve açıksa harf tuşları) o kutunun altına gelir */
function rdFocus(inp){lastInput=inp;if(VIEW==='panelRead')placeChars(inp)}
/* cevap rengi: doğruysa yazı kutusu yeşil zeminli ve ucunda yeşil ✓, yanlışsa alt çizgisi kırmızı ve ucunda kırmızı ✗.
   Yeniden kontrol edilene kadar kalır (yazarken de, sayfa yeniden açılınca da). Kırmızı ✗'e (ya da "Tekrar dene"ye) dokununca
   yanlış yazı silinir ve kutu yeniden yazmaya açılır (Oku ve Yaz'daki bütün yazı kutuları).
   o: {clear: kayıttaki yanlış cevabı da siler, mode: Kontrol et / Tekrar dene düğmesini yeniler} */
function okMark(it,inp,st,o){
  let m=it.querySelector('.okmark');
  if(!m){const w=el('div','okf');inp.before(w);w.appendChild(inp);m=el('button','okmark');m.type='button';w.appendChild(m);
    m.addEventListener('click',()=>{if(it.classList.contains('bad'))okClear(it,inp)});
    inp.addEventListener('input',()=>{if(m._o&&m._o.mode)m._o.mode()})}
  if(o)m._o=o;
  if(st)it.dataset.lastv=inp.value;
  it.classList.toggle('good',st==='good');it.classList.toggle('bad',st==='bad');
  m.innerHTML=st==='good'?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>':st==='bad'?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/></svg>':'';
  m.hidden=!st;m.tabIndex=st==='bad'?0:-1;
  if(st==='bad'){m.removeAttribute('aria-hidden');m.setAttribute('aria-label',T('Yanlış cevabı sil'))}else{m.setAttribute('aria-hidden','true');m.removeAttribute('aria-label')}
  if(m._o&&m._o.mode)m._o.mode();
}
/* yanlış cevap kontrol edildikten sonra yazı değişmediyse düğme "Tekrar dene" olur */
function okRetry(it,inp){return it.classList.contains('bad')&&inp.value===it.dataset.lastv}
function okClear(it,inp){
  const m=it.querySelector('.okmark');inp.value='';okMark(it,inp,null);
  if(m&&m._o&&m._o.clear)m._o.clear();
  try{inp.focus()}catch(e){}
}
/* Oku'daki Kontrol et düğmesi: yanlıştan sonra Tekrar dene (dokununca yanlış yazı silinir), yazınca yine Kontrol et */
function chkMode(chk,it,inp){const r=okRetry(it,inp);chk.dataset.mode=r?'retry':'check';chk.textContent=r?T('Tekrar dene'):T('Kontrol et')}
function chkClick(chk,it,inp,check){chk.addEventListener('click',()=>{if(chk.dataset.mode==='retry')okClear(it,inp);else check()})}
function renderReadEx(l,p){
  p.cq=p.cq||{};p.cl=p.cl||{};p.tf=p.tf||{};
  const after=()=>{persist();renderScores();refreshDot();rdMarks()};
  /* daha önce doğru cevaplanan kartlar işaretli başlar (ilerleme işaretleri ve ana düğme için) */
  const pp=P[state.key]||{},okd=(it,v)=>{if(v)it.dataset.ok='1'};
  /* sorular odak kartı olarak tek kapta: önce Çekçe sorular, sonra boşluk doldurma, sonra doğru mu */
  const qh=$('rdDeck');qh.textContent='';const cards=[];
  /* sorular alt alta: her türün ilk sorusunda başlık ve açıklama */
  const card=(kind,hint,i)=>{const it=el('div','fcard exi');if(i===0){it.appendChild(el('p','kind',kind));if(hint)it.appendChild(el('p','khint',hint))}cards.push(it);return it};
  /* 1) Çekçe sorular */
  (l.cq||[]).forEach(([q,qtr,ans],i)=>{
    const it=card(T('Otázky · Çekçe sorular'),T('Metne göre Çekçe cevap yaz; kısa cevap yeter. Sorunun Türkçesi için TR\'ye dokun.'),i);okd(it,pp.cq&&pp.cq[i]&&pp.cq[i].b>=80);
    const info=el('span','winfo');info.hidden=true;
    const qp=el('p','exq');qp.appendChild(el('b',null,(i+1)+'. '));const qs=el('span');fillWords(qs,q,info);qp.appendChild(qs);
    const trline=el('div','extr',T('TR')+': '+qtr);trline.hidden=true;
    const inp=el('input','winput');inp.type='text';inp.id='cq-'+state.key+'-'+i;inp.lang='cs';inp.autocomplete='off';inp.spellcheck=false;inp.setAttribute('autocapitalize','off');inp.placeholder=T('Çekçe cevap');inp.setAttribute('aria-label',q);
    if(p.cq[i]&&p.cq[i].a)inp.value=p.cq[i].a;
    inp.addEventListener('focus',()=>rdFocus(inp));
    const act=el('div','wact');const chk=el('button','btn primary chk',T('Kontrol et'));chk.type='button';act.appendChild(chk);
    const hints=el('div','hints');const tb=el('button','hbtn',T('TR'));tb.type='button';tb.setAttribute('aria-pressed','false');
    const hl=el('button','hbtn',T('İlk harfler'));hl.type='button';hl.setAttribute('aria-pressed','false');
    const hs=el('button','hbtn',T('Cevabı göster'));hs.type='button';hs.setAttribute('aria-pressed','false');
    hints.append(tb,hl,hs);
    const hb=el('div','hintbox');hb.hidden=true;
    const drawHints=()=>{hb.textContent='';const L1=hl.getAttribute('aria-pressed')==='true',S=hs.getAttribute('aria-pressed')==='true';
      if(L1){hb.appendChild(el('span','hl',T('İlk harfler:')));hb.appendChild(el('div','letters',firstLetters(ans[0])))}
      if(S){hb.appendChild(el('span','hl',T('Olası cevaplar:')));const m=el('div','model');const bb=el('b');fillWords(bb,ans.join(' / '),null);m.appendChild(bb);hb.appendChild(m)}
      hb.hidden=!(L1||S)};
    const tog=b=>{b.setAttribute('aria-pressed',String(b.getAttribute('aria-pressed')!=='true'))};
    tb.addEventListener('click',()=>{tog(tb);trline.hidden=tb.getAttribute('aria-pressed')!=='true'});
    hl.addEventListener('click',()=>{tog(hl);drawHints()});hs.addEventListener('click',()=>{tog(hs);drawHints()});
    const res=el('div','wres');res.hidden=true;
    /* farklı ama doğru olabilecek cevapları Claude değerlendirir */
    const ai=el('div','wres aiev');ai.hidden=true;let ctl=null;
    const judge=async v=>{
      if(!sampleFn)return;
      if(ctl)ctl.abort();const my=ctl=new AbortController();
      ai.textContent='';ai.appendChild(el('span','mine-note',T('Claude cevabını değerlendiriyor…')));ai.hidden=false;
      /* istem ve cevap anahtarları seçili dilde (T): Claude açıklamayı kullanıcının dilinde yazar */
      const prompt=T('Bir Türk öğrenciye Çekçe öğretiyorsun. Öğrenci aşağıdaki okuma metniyle ilgili Çekçe bir soruyu Çekçe cevapladı.')+'\n\n'+T('Metin:')+'\n'+l.lines.map(x=>x[0]).join('\n')+
        '\n\n'+T('Soru:')+' '+q+'\n'+T('Örnek doğru cevaplar:')+' '+ans.join(' / ')+'\n'+T('Öğrencinin cevabı:')+' '+v+'\n\n'+
        T('Cevabı değerlendir. Örneklerden farklı ama metne göre doğru her cevap kabul edilir; kısa cevap da olur. Yanıtını tam olarak şu üç satırla ver, başka bir şey yazma:')+'\n'+
        T('SONUÇ: DOĞRU ya da DÜZELT ya da YANLIŞ (DOĞRU = anlamı ve Çekçesi doğru; DÜZELT = anlamı doğru ama Çekçede dilbilgisi, kelime ya da aksan hatası var; YANLIŞ = metne göre yanlış ya da soruya cevap değil)')+'\n'+
        T('ÇEKÇE: DOĞRU ise öğrencinin cevabını aynen yaz; DÜZELT ise öğrencinin cevabının düzeltilmiş hâlini yaz; YANLIŞ ise metne göre doğru kısa bir cevap yaz')+'\n'+
        T('AÇIKLAMA: Türkçe, en fazla iki kısa cümle; DÜZELT ise neyin neden düzeltildiğini söyle');
      let out='';
      try{await sampleFn(prompt,{modelTier:'quick',signal:my.signal,onText:({text})=>{out=text}})}
      catch(e){const c=e&&e.code;if(c==='cancelled')return;ai.textContent='';
        if(c==='not_granted'||c==='sampling_disabled'||c==='not_declared'||c==='capability_disabled'||c==='capability_removed'){sampleFn=null;document.querySelectorAll('.ask').forEach(b=>b.hidden=true);ai.hidden=true}
        else ai.appendChild(el('span','mine-note',c==='rate_limited'?T('Claude şu an meşgul, cevabını değerlendiremedi. Biraz sonra tekrar kontrol et.'):T('Claude değerlendiremedi. Birazdan tekrar kontrol et.')));
        return}
      if(my!==ctl)return;
      const g=k=>{const m=out.match(new RegExp(k+'\\s*:\\s*(.+)','iu'));return m?m[1].trim():''};
      const vd=strip(g(T('SONUÇ')).toUpperCase()),cz=g(T('ÇEKÇE')),ex=g(T('AÇIKLAMA'));
      ai.textContent='';
      if(!vd){ai.appendChild(el('div',null,out));return}
      const kw=k=>strip(T(k)),fix=vd.includes(kw('DÜZELT')),ok=vd.includes(kw('DOĞRU'))&&!fix&&!vd.includes(kw('YANLIŞ'));
      const head=el('div','v');head.appendChild(el('span',null,ok?T('Doğru! Bu da geçerli bir cevap.'):fix?T('Anlamı doğru, küçük bir düzeltme var.'):T('Metne göre doğru değil.')));ai.appendChild(head);
      const show=(lbl)=>{if(!cz)return;const m=el('div','model');const bb=el('b');fillWords(bb,cz,info);m.append(document.createTextNode(lbl),bb);ai.append(m,el('div','okn',okunus(cz)))};
      if(ok||fix){show(ok?T('Cevabın: '):T('Doğrusu: '));if(ex)ai.appendChild(el('span','mine-note',ex));res.hidden=true;it.dataset.ok='1';okMark(it,inp,'good');
        const prev=p.cq[i]||{};p.cq[i]={b:Math.max(prev.b||0,ok?100:85),a:v};after()}
      else{if(ex)ai.appendChild(el('span','mine-note',ex));
        if(cz){const sb=el('button','hbtn',T('Doğru cevabı göster'));sb.type='button';sb.addEventListener('click',()=>{sb.remove();show(T('Doğru cevap: '))});ai.appendChild(sb)}}
      ai.className='wres aiev'+(ok?' good':fix?' fix':'');
    };
    const doCheck=()=>{const v=inp.value.trim();if(!v)return;const r=bestCompare(ans,v);res.textContent='';ai.hidden=true;if(ctl){ctl.abort();ctl=null}
      const good=r.score>=80;if(good)it.dataset.ok='1';okMark(it,inp,good?'good':'bad');const head=el('div','v');head.append(el('span',null,good?T('Doğru!'):r.score>=60?T('Çok yakın'):T('Bir daha dene')),el('span','pct','%'+r.score));res.appendChild(head);
      if(good){const m=el('div','model');const bb=el('b');fillWords(bb,r.answer,info);m.append(document.createTextNode(T('Cevap: ')),bb);
        /* doğru sayılsa da eksik aksan kırmızıyla eklenir */
        if(r.score<100){const mk=markAgainst(r.answer,v),chips=el('div','chips');mk.forEach(([w,c,t])=>chips.appendChild(markChip(w,c,t)));const nt=markNote(mk);res.append(chips);if(nt)res.appendChild(el('span','mine-note',nt))}
        res.append(m,el('div','okn',okunus(r.answer)))}
      else{const chips=el('div','chips');const mk=markAgainst(r.answer,v);mk.forEach(([w,c,t])=>chips.appendChild(markChip(w,c,t)));const nt=markNote(mk);res.append(el('span','mine-note',T('Senin yazdığın:')),chips,el('span','mine-note',(nt?nt+' ':'')+(sampleFn?T('Örnek cevaplardan farklı. Farklı ama doğru bir cevap olabilir, Claude aşağıda değerlendiriyor.'):T('Takıldıysan metne tekrar bak ya da ipuçlarını dene.'))))}
      res.hidden=false;const prev=p.cq[i]||{};p.cq[i]={b:Math.max(prev.b||0,r.score),a:v};after();
      if(!good&&sampleFn)judge(v)};
    chkClick(chk,it,inp,doCheck);inp.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();doCheck()}});
    it.append(qp,info,trline,inp,act,hints,hb,res,ai);qh.appendChild(it);
    okMark(it,inp,p.cq[i]&&p.cq[i].a?(p.cq[i].b>=80?'good':'bad'):null,{clear:()=>{if(p.cq[i])p.cq[i].a=''},mode:()=>chkMode(chk,it,inp)});
  });
  /* 2) Boşluk doldur */
  clozeItems(l).forEach((c,i)=>{
    const it=card(T('Doplňte · Boşluğu doldur'),T('Metindeki cümlelerden eksik kelimeyi yaz.'),i);okd(it,pp.cl&&pp.cl[i]&&pp.cl[i].ok);const ix=c.text.indexOf(c.word);
    /* cümledeki kelimeler de dokunulabilir: okunuş, TR, EN, mastar */
    const info=el('span','winfo');info.hidden=true;
    const sp=el('p','exq');sp.appendChild(el('b',null,(i+1)+'. '));
    const pre=el('span'),post=el('span');fillWords(pre,c.text.slice(0,ix),info);fillWords(post,c.text.slice(ix+c.word.length),info);
    const blank=el('span','blank','_'.repeat(Math.max(3,c.word.length)));
    sp.append(pre,blank,post);
    const ltr=(l.lines[c.li]&&l.lines[c.li][1]||'').replace(/^[^:]{2,16}:\s*/,'');
    const trline=el('div','extr',T('TR')+': '+ltr);trline.hidden=true;
    const inp=el('input','winput');inp.type='text';inp.id='cl-'+state.key+'-'+i;inp.lang='cs';inp.autocomplete='off';inp.spellcheck=false;inp.setAttribute('autocapitalize','off');inp.placeholder=T('Eksik kelime');inp.setAttribute('aria-label',T('Eksik kelime')+' '+(i+1));
    inp.addEventListener('focus',()=>rdFocus(inp));
    const saved=p.cl[i];if(saved&&saved.a)inp.value=saved.a;
    const act=el('div','wact');const chk=el('button','btn primary chk',T('Kontrol et'));chk.type='button';
    const h1=el('button','hbtn',T('İlk harf'));h1.type='button';const h2=el('button','hbtn',T('Göster'));h2.type='button';
    const htr=el('button','hbtn',T('TR'));htr.type='button';htr.setAttribute('aria-pressed','false');htr.addEventListener('click',()=>{const on=htr.getAttribute('aria-pressed')!=='true';htr.setAttribute('aria-pressed',String(on));trline.hidden=!on});
    act.append(chk,htr,h1,h2);
    const res=el('div','wres');res.hidden=true;
    const show=(msg,cls)=>{res.textContent='';res.appendChild(el('div','v',msg));res.className='wres';res.hidden=false};
    const fill=()=>{blank.textContent='';fillWords(blank,c.word,info);blank.classList.add('filled')};
    if(saved&&saved.ok)fill();
    const check=()=>{const v=inp.value.trim();if(!v)return;
      const a=v.toLowerCase(),b=c.word.toLowerCase();let ok=false;
      if(a===b){ok=true;show(T('Doğru!'))}else if(strip(a)===strip(b)){ok=true;show(T('Doğru, ama aksanlara dikkat: '));const ww=el('b');fillWords(ww,c.word,info);res.firstChild.appendChild(ww)}else show(T('Bir daha dene'));
      if(ok){fill();it.dataset.ok='1'}okMark(it,inp,ok?'good':'bad');p.cl[i]={ok:ok||!!(p.cl[i]&&p.cl[i].ok),a:v};after()};
    chkClick(chk,it,inp,check);
    inp.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();check()}});
    h1.addEventListener('click',()=>{blank.textContent=c.word[0]+'_'.repeat(Math.max(2,c.word.length-1))});
    h2.addEventListener('click',()=>{fill();speakWord(c.word,null)});
    it.append(sp,info,trline,inp,act,res);qh.appendChild(it);
    okMark(it,inp,saved&&saved.a?(saved.ok?'good':'bad'):null,{clear:()=>{if(p.cl[i])p.cl[i].a=''},mode:()=>chkMode(chk,it,inp)});
  });
  /* 3) Doğru mu yanlış mı */
  (l.tf||[]).forEach(([st,truth,tr],i)=>{
    const it=card(T('Pravda, nebo ne? · Doğru mu?'),T('Cümle metne göre doğru mu? Pravda = doğru, Nepravda = yanlış.'),i);okd(it,pp.tf&&pp.tf[i]&&pp.tf[i].ok);const info=el('span','winfo');info.hidden=true;
    const sp=el('p','exq');sp.appendChild(el('b',null,(i+1)+'. '));const ss=el('span');fillWords(ss,st,info);sp.appendChild(ss);
    const trline=el('div','extr',T('TR')+': '+tr);trline.hidden=true;
    const row=el('div','tfrow');const bt=el('button','opt','Pravda');bt.type='button';const bf=el('button','opt','Nepravda');bf.type='button';
    const tb=el('button','hbtn',T('TR'));tb.type='button';tb.addEventListener('click',()=>{trline.hidden=!trline.hidden});
    row.append(bt,bf);
    /* seçilen düğme Konu ve Dinle'deki gibi: doğruysa yeşil ✓, yanlışsa kırmızı ✗; öbürüne dokununca yeniden denenir */
    const paint=c=>{[[bt,true],[bf,false]].forEach(([b,v])=>{const on=c!=null&&v===c;b.setAttribute('aria-pressed',String(on));b.classList.toggle('good',on&&v===truth);b.classList.toggle('bad',on&&v!==truth)})};
    paint(p.tf[i]?p.tf[i].c:null);it.classList.toggle('good',!!(p.tf[i]&&p.tf[i].ok));
    [[bt,true],[bf,false]].forEach(([b,v])=>b.addEventListener('click',()=>{const ok=v===truth;p.tf[i]={c:v,ok};if(ok)it.dataset.ok='1';it.classList.toggle('good',ok);paint(v);after()}));
    const hint=el('div','hints');hint.appendChild(tb);
    it.append(sp,info,trline,row,hint);qh.appendChild(it);
  });
  if(RDP==='q')rdMarks();
}
let lastInput=null;
