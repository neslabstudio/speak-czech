/* ---------------- dinleme ---------------- */
/* her günün kendi dinlemesi var; seçili gün (şeritteki gün) hangi dinlemenin açılacağını belirler */
function dCur(){return DBY[state.key]||DINLE[0]}
function dTarget(d){return Math.min(65,(d||dCur()).sec||60)} /* hedef süre (sn): dinlemenin kendi süresi */
let DPROF=null; /* profil kartında gösterilen konuşan */
const dl={pos:0,el:0,start:0,timer:null,playing:false,showTx:false,rowEls:[]};
function czMale(){return czVoices().find(isMaleV)||null}
function spkName(w){return w?KADRO[w].name:HERO.name}
function dinleDone(id){const p=P['d'+id];return !!(p&&p.q&&DBY[id].q.every((_,i)=>p.q[i]&&p.q[i].ok))}
function fmtT(s){s=Math.max(0,Math.round(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')}
function dElapsed(){return dl.el+(dl.playing?(Date.now()-dl.start)/1000:0)}
function dTick(){
  const tm=$('dTime');if(!tm)return;
  const d=dCur(),t=dElapsed(),T=dTarget(d);
  /* diyalog bittiyse süre gerçek dinleme süresi */
  if(!dl.playing&&dl.pos>=d.lines.length&&t>0){tm.textContent=fmtT(t)+' / '+fmtT(t);return}
  tm.textContent=fmtT(Math.min(t,T))+' / '+fmtT(T);
}
function updDinle(){
  const b=$('dPlay');if(!b)return;const n=dCur().lines.length;
  const lbl=dl.playing?T('Durdur'):(dl.pos>0&&dl.pos<n?T('Devam et'):T('Dinle'));
  $('dPlayLbl').textContent=lbl;b.setAttribute('aria-label',lbl);$('dIcon').innerHTML=dl.playing?ICON.pause:ICON.play;
  dMarks();
  if(!dl.playing){clearInterval(dl.timer);dl.timer=null;$('dNow').textContent=dl.pos>=n?T('Diyalog bitti. Şimdi soruları cevapla.'):''}
  dTick();
}
/* háček işaretleri: her diyalog satırı bir işaret; okunmuş satırlar mürekkep, okunan kırmızı */
function dMarks(){const n=dCur().lines.length;drawMarks($('dMarks'),Array.from({length:n},(_,j)=>j<dl.pos?'done':j===dl.pos&&dl.playing?'now':''))}
function dStop(){
  if(!dl.playing)return;
  dl.el+=(Date.now()-dl.start)/1000;dl.playing=false;
  dl.rowEls.forEach(r=>r.classList.remove('playing'));
  updDinle();
}
function dPlayFrom(i){
  if(!synth)return;
  if(noCz()){flashVoiceNote();return}
  const d=dCur(),TT=dTarget(d);
  stopPlayback();
  if(i>=d.lines.length)i=0;
  if(i===0){dl.el=0}
  dl.pos=i;dl.playing=true;dl.start=Date.now();
  const tok=playTok;
  /* süre ayarı: konuşma hızını ölçüp satır aralarını dinlemenin kendi süresine (sec) yayar */
  let spoken=0,spokenT=0;
  clearInterval(dl.timer);dl.timer=setInterval(dTick,250);updDinle();
  const next=()=>{
    if(tok!==playTok)return;
    dl.rowEls.forEach(r=>r.classList.remove('playing'));
    if(dl.pos>=d.lines.length){dStop();return}
    const [who,cz]=d.lines[dl.pos];const row=dl.rowEls[dl.pos];if(row){row.classList.add('playing');if(dl.showTx)try{row.scrollIntoView({block:'nearest',behavior:'smooth'})}catch(e){}}
    $('dNow').textContent=T('Konuşuyor: {0}',spkName(who));dMarks();
    const u=new SpeechSynthesisUtterance(sayCz(cz.replace(/[„“…]/g,'')));u.lang='cs-CZ';
    setVoice(u,who?KADRO[who].v:HERO_V);
    const t0=Date.now();let done=false;
    const fin=()=>{
      if(done)return;done=true;if(tok!==playTok)return;
      spokenT+=(Date.now()-t0)/1000;spoken+=cz.length;dl.pos++;
      const left=d.lines.slice(dl.pos).reduce((a,l)=>a+l[1].length,0),gaps=d.lines.length-dl.pos;
      const est=spokenT>0?left/(spoken/spokenT):left/10;
      const gap=gaps?Math.min(2.5,Math.max(.6,(TT-dElapsed()-est)/gaps)):0;
      setTimeout(next,gap*1000);
    };
    u.onend=fin;u.onerror=fin;
    try{synth.speak(u)}catch(e){fin()}
  };
  next();
}
function renderDinleScore(){refreshDot()}
/* karakter kartı Çekçe açılır; karta dokununca seçili dile (TR/EN) döner, yeniden dokununca Çekçeye */
let DPROF_TR=false;
function renderProf(w){
  const pr=$('dProf');pr.textContent='';const c=KADRO[w];
  if(!c||c.fig){pr.hidden=true;return}
  pr.hidden=false;
  const cz=c.cz&&!DPROF_TR;
  const top=el('div','dptop');const nm=el('div','dpname');
  nm.append(el('b',null,c.name),el('span',null,cz?c.czr+' · '+c.age+' let':c.role+' · '+c.czr+' · '+T('{0} yaş',c.age)));
  top.append(el('span','dav big',(c.short||c.name)[0].toUpperCase()),nm);
  const t=cz?c.cz:c,facts=el('dl','dfacts');
  (cz?[['Práce',t.job],[c.v&&c.v.m?'Má rád':'Má ráda',t.likes],['Jak mluví',t.style]]:[[T('Ne iş yapar'),t.job],[T('Sever'),t.likes],[T('Konuşma tarzı'),t.style]])
    .forEach(([k,v])=>facts.append(el('dt',null,k),el('dd',null,v)));
  pr.append(top,el('p','dabout',t.about),facts);
  if(c.cz){pr.lang=cz?'cs':'';pr.append(el('p','dptr',cz?T('Dokun: Türkçesi'):T('Dokun: Çekçesi')))}
}
function renderDinle(){
  stopPlayback();
  const d=dCur();dl.pos=0;dl.el=0;
  /* konuşanlar: KADRO'dan, dokununca profil kartı */
  const spk=[...new Set(d.lines.map(l=>l[0]).filter(w=>w&&KADRO[w]))];
  /* profil kartı yalnızca konuşana dokununca açılır; aynı konuşana yeniden dokununca kapanır */
  if(!spk.includes(DPROF))DPROF=null;
  const ch=$('dChars');ch.textContent='';
  spk.forEach(w=>{
    const c=KADRO[w];const b=el('button','dchar');b.type='button';b.setAttribute('aria-pressed',String(w===DPROF));
    const tx=el('span');tx.append(el('span','dn',c.short||c.name),el('span','dr',c.role));
    b.append(el('span','dav',(c.short||c.name)[0].toUpperCase()),tx);
    if(c.fig)b.disabled=true;
    else b.addEventListener('click',()=>{DPROF=DPROF===w?null:w;ch.querySelectorAll('.dchar').forEach(x=>x.setAttribute('aria-pressed',String(x===b&&!!DPROF)));renderProf(DPROF)});
    ch.appendChild(b);
  });
  renderProf(DPROF);
  /* sahne */
  $('dDay').textContent=d.ttr;
  const tt=$('dTitle');tt.textContent='';fillWords(tt,d.title,null);
  $('dScene').textContent=d.scene;
  /* metin */
  const ol=$('dLines');ol.textContent='';dl.rowEls=[];
  const info=$('dInfo');hideInfo(info);
  d.lines.forEach(([who,cz,tr],i)=>{
    const li=el('li','lrow drow'+(who?'':' me'));
    const main=el('div','lmain');
    main.appendChild(el('span','dspk',spkName(who)));
    const p=el('p','cz');fillWords(p,cz,info);
    main.append(p,el('span','trt',tr));
    const pb=el('button','lplay');pb.type='button';pb.innerHTML=PLAY_SVG;pb.setAttribute('aria-label',T('{0}. satırdan dinle',i+1));
    pb.addEventListener('click',()=>dPlayFrom(i));
    const bx=el('div','lbtns');bx.appendChild(pb);
    li.append(main,bx);ol.appendChild(li);dl.rowEls.push(li);
  });
  $('dTx').hidden=!dl.showTx;
  $('dTxBtn').lastChild.textContent=dl.showTx?T('Metni gizle'):T('Metni göster');$('dTxBtn').setAttribute('aria-pressed',String(dl.showTx));
  /* kelimeler */
  const dw=$('dWords');dw.textContent='';
  d.words.forEach(([w,tr])=>{const dt=el('dt');const b=el('button','wd',w);b.type='button';b.addEventListener('click',()=>speakWord(w,b));dt.append(b,el('small',null,okunus(w)));dw.append(dt,el('dd',null,tr))});
  /* sorular */
  const qh=$('dQs');qh.textContent='';
  const kp=cur('d'+d.id);
  mcQuiz(qh,d.q,kp,'d'+d.id,()=>{dScore();renderDinleScore()},(P['d'+d.id]||{}).q);
  dScore();renderDinleScore();updDinle();
}
function dScore(){const d=dCur(),p=S['d'+d.id]||{q:{}},pp=(P['d'+d.id]||{}).q||{};$('dinleScore').textContent=d.q.filter((_,i)=>{const r=p.q[i]||pp[i];return r&&r.ok}).length+'/'+d.q.length}
