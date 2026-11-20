function renderAll(fromSync){
  /* senkron: ekrandaki cevaplar bu oturuma ait, yeniden çizmeye gerek yok; sadece ilerleme işaretleri */
  if(fromSync){renderSpeakScore();renderScores();renderStrip();if(VIEW==='vHome')renderHome();if(!$('shDers').hidden)renderDers();return}
  renderScores();renderSpeak();renderReading();renderWriting();renderKonu();renderDinle();renderHome();
}

/* ---------------- harf tuşları ---------------- */
KURS.harfler.forEach(c=>{
  const b=el('button','ch',c);b.type='button';b.setAttribute('aria-label',T('{0} harfini ekle',c));
  b.addEventListener('pointerdown',e=>e.preventDefault());
  b.addEventListener('click',()=>{
    const inp=(document.activeElement&&document.activeElement.classList.contains('winput'))?document.activeElement:lastInput;
    if(!inp)return;
    const s=inp.selectionStart??inp.value.length,e2=inp.selectionEnd??inp.value.length;
    inp.value=inp.value.slice(0,s)+c+inp.value.slice(e2);inp.focus();try{inp.setSelectionRange(s+1,s+1)}catch(err){}
  });
  CHARBAR.appendChild(b);
});

/* ---------------- olaylar ---------------- */
/* ekranlardaki Çekçe bölüm adları (mluvení, čtení …): dokununca okunur ve kelime kartı açılır */
document.querySelectorAll('[data-cz]').forEach(b=>b.addEventListener('click',()=>{if(openCard(b.dataset.cz,b))speakWord(b.dataset.cz,b)}));
$('cardListen').addEventListener('click',()=>{if(CARDW)speakWord(CARDW,null)});
$('cardLemma').addEventListener('click',()=>{const w=$('cardLemma').textContent;if(w)speakWord(w,null)});
$('toggleTr').addEventListener('click',()=>{
  state.showTr=!state.showTr;
  document.querySelectorAll('#lines .tr').forEach(t=>{t.hidden=!state.showTr});
  document.querySelectorAll('#lines .ltr').forEach(b=>b.setAttribute('aria-pressed',String(state.showTr)));
  setToggleLabel();
});
$('listen').addEventListener('click',speakAll);
if(!synth){$('listen').hidden=true;$('spPlay').hidden=true}
renderSpeed();renderTema();
/* söyleme kartları: hoparlör · Önceki · Söyle/Tekrar · Sonraki; sonuncudan sonra sıradaki bölüm (karışık destede yeni deste) */
$('spPlay').addEventListener('click',()=>{const c=sp.deck[sp.pos];if(c)speakParts([c.cz.replace(/…/g,'')],0)});
/* dikte: söylerken kelimeler anında renklenir; söyleme 2 sn durunca sonuç; Enter hemen sonuç */
$('heard').addEventListener('input',()=>{clearTimeout(spTimer);if(!$('heard').value.trim())return;spPaint(false);spTimer=setTimeout(spCheck,2000)});
$('heard').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();spCheck()}});
function spGo(dir){
  stopPlayback();
  if(dir<0){if(sp.pos>0){sp.pos--;sp.dir=-1;renderSpeak()}return}
  if(sp.pos<sp.deck.length-1){sp.pos++;sp.dir=1;renderSpeak();return}
  if(sp.mix){buildDeck();sp.dir=1;renderSpeak();return}
  goNext('telaffuz');
}
/* kırmızı düğme: dikte kutusunu açar (klavyenin mikrofonu); sonuçtan sonra aynı cümleyi baştan söyletir */
$('spSaid').addEventListener('click',()=>{if(spDone||spShown)renderSpeak(true);$('heard').focus()});
$('spSkip').addEventListener('click',()=>{spSaid();spGo(1)});
$('spPrev').addEventListener('click',()=>spGo(-1));
/* klavye açıkken düğmeye basınca klavye kapanmasın */
['spPrev','spSaid','spSkip'].forEach(id=>$(id).addEventListener('pointerdown',e=>{if(document.activeElement===$('heard'))e.preventDefault()}));
onSwipe($('spCard'),spGo);
$('mixBtn').addEventListener('click',()=>{sp.mix=!sp.mix;buildDeck();stopPlayback();renderSpeak()});
document.querySelectorAll('[data-settings]').forEach(b=>b.addEventListener('click',()=>openSheet('shSet')));
$('hideOk').checked=HIDEOK;
$('hideOk').addEventListener('change',e=>setHideOk(e.target.checked));
/* klavye açılınca düzen değişmez: telefon sayfayı kaydırmak isterse en üste geri alınır */
const spHold=()=>{if(VIEW==='telaffuz')try{window.scrollTo(0,0)}catch(e){}};
$('heard').addEventListener('focus',()=>[0,100,300,600].forEach(t=>setTimeout(spHold,t)));
if(window.visualViewport)visualViewport.addEventListener('resize',()=>{if(document.activeElement===$('heard'))spHold()});
document.body.classList.toggle('hide-ok',HIDEOK);

$('resetRead').addEventListener('click',()=>{resetLesson(state.key);rdPane('q');try{window.scrollTo(0,0)}catch(e){}});
$('resetWrite').addEventListener('click',()=>{if(DECK.yaz)DECK.yaz.i=0;resetLesson(state.key);deckShow('yaz')});
$('rdSegT').addEventListener('click',()=>rdPane('text'));
$('rdSegQ').addEventListener('click',()=>rdPane('q'));
$('rdGoQ').addEventListener('click',()=>{rdPane('q');try{window.scrollTo(0,0)}catch(e){}});
$('rdBack').addEventListener('click',()=>{rdPane('text');try{window.scrollTo(0,0)}catch(e){}});
$('rdDone').addEventListener('click',()=>goNext('panelRead'));
document.querySelectorAll('[data-next]').forEach(b=>b.addEventListener('click',()=>goNext(VIEW)));
$('wMain').addEventListener('click',()=>deckMainClick('yaz'));
$('wNext').addEventListener('click',()=>deckGo('yaz',1));
/* yazma ipucu: her dokunuşta bir sonraki ipucu (ilk harfler → karışık kelimeler → cevap) */
$('wPrev').addEventListener('click',()=>deckGo('yaz',-1));
/* klavye açıkken düğmeye basınca klavye kapanmasın */
['wPrev','wMain','wNext'].forEach(id=>$(id).addEventListener('pointerdown',e=>{const a=document.activeElement;if(a&&a.classList.contains('winput'))e.preventDefault()}));
$('dPlay').addEventListener('click',()=>{if(dl.playing)stopPlayback();else dPlayFrom(dl.pos)});
$('dRestart').addEventListener('click',()=>{stopPlayback();dl.pos=0;dl.el=0;dPlayFrom(0)});
$('dTxBtn').addEventListener('click',()=>{dl.showTx=!dl.showTx;$('dTx').hidden=!dl.showTx;$('dTxBtn').lastChild.textContent=dl.showTx?T('Metni gizle'):T('Metni göster');$('dTxBtn').setAttribute('aria-pressed',String(dl.showTx))});
/* Dinle düğmeleri üst bölümün hemen altında yapışık kalsın: üst bölümün yüksekliği (--lbarh) */
const setLbarH=()=>{try{document.documentElement.style.setProperty('--lbarh',$('lbar').offsetHeight+'px')}catch(e){}};setLbarH();addEventListener('resize',setLbarH);
/* karakter kartı: dokununca Çekçe ↔ Türkçe (İngilizce arayüzde İngilizce) */
$('dProf').addEventListener('click',()=>{DPROF_TR=!DPROF_TR;renderProf(DPROF)});
if(!synth){$('dPlay').disabled=true;$('dRestart').disabled=true}

/* ana ekran, sayfalar, geri */
/* konu haritası ↔ ders ekranı ↔ bölümler */
$('prefBtn').addEventListener('click',()=>openSheet('shSet'));
/* Dersler: sol alttaki düğme ve üstteki sayaç; listenin başında karışık tekrar */
$('dersCtl').addEventListener('click',()=>openSheet('shDers'));
$('dayBtn').addEventListener('click',()=>openSheet('shDers'));
/* üstteki ders adı: ders ekranı (ders bittiyse sonuç) */
$('lbTitle').addEventListener('click',()=>{if(VIEW!=='vHome')openView('vHome')});
/* tekrar: başladığın derslerin en zayıf kartları (karışık deste) */
$('mixRow').addEventListener('click',()=>{closeSheet();sp.mix=true;buildDeck();renderSpeak();openView('telaffuz')});
$('prefRow').addEventListener('click',()=>{closeSheet();openPrefs(false)});
document.querySelectorAll('.sheet').forEach(s=>{
  s.addEventListener('click',e=>{if(e.target===s)closeSheet()});
  s.querySelectorAll('[data-close]').forEach(b=>b.addEventListener('click',closeSheet));
});
/* klavye: Esc önce kartı kapatır, sonra ana ekrana döner; ← → kartlar arasında (yazı kutusunda değilken) */
document.addEventListener('keydown',e=>{
  if(!$('onb').hidden)return;
  const open=document.querySelector('.sheet:not([hidden])');
  if(e.key==='Escape'){if(open)closeSheet();return}
  if(open||e.altKey||e.ctrlKey||e.metaKey)return;
  const t=e.target;if(t&&(/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)||t.isContentEditable))return;
  const dir=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(!dir)return;
  if(VIEW==='telaffuz')spGo(dir);else if(VIEW==='panelWrite')deckGo('yaz',dir);else return;
  e.preventDefault();
});
translatePage(document.body);document.title=T('Çekçe Pratik');
/* sayfa dili: büyük harfli başlıklarda Türkçe İ doğru çıksın (ÇEKÇESİNİ YAZ) */
document.documentElement.lang=DIL;
renderPrefBtn();
/* takvim yok: kaldığın dersten aç */
state.key=startKey();
renderAll();
renderVoiceNote();
initSync();
initSample();
/* açılış: kaldığın dersin sıradaki bölümü (hepsi bittiyse ders özeti) */
{const n=stepInfo(state.key).find(x=>x.st!=='done');openView(n?n.s.view:'vHome')}

/* ---------------- dil ve karakter seçimi ---------------- */
/* ilk açılışta (kayıtlı seçim yoksa) tam ekran sorulur; sonra Ayarlar'dan değiştirilebilir. İlerleme silinmez. */
function renderPrefBtn(){document.querySelectorAll('[data-init]').forEach(x=>{x.textContent=(HERO.name||'?')[0].toUpperCase()});$('prefBtn').setAttribute('aria-label',T('Ayarlar')+' · '+DIL.toUpperCase()+' · '+HERO.name)}
let prefsReturn=null;
function closePrefs(){const box=$('onb');if(box.hidden)return;box.hidden=true;document.body.style.overflow='';if(prefsReturn)try{prefsReturn.focus()}catch(e){}}
function openPrefs(first){
  const box=$('onb');let lang=DIL,g=PREFS?CINS:null;prefsReturn=first?null:$('prefBtn');
  /* seçim ekranı, seçilen dilde hemen yeniden yazılır (sayfanın dili kaydedince değişir) */
  const tl=(s,...a)=>{let r=(lang!=='tr'&&UI_DIL[lang]&&UI_DIL[lang][s])||s;return a.length?r.replace(/\{(\d)\}/g,(x,i)=>a[i]):r};
  /* seçenek: yuvarlak kenarlı düğme; seçili olanın önünde kırmızı háček */
  const opt=(label,sub,on,click,lg)=>{
    const b=el('button','opill');b.type='button';if(lg)b.lang=lg;b.setAttribute('aria-pressed',String(on));
    const tx=el('span');tx.appendChild(el('span','on',label));if(sub)tx.appendChild(el('span','os',sub));
    const m=el('span','om','ˇ');m.setAttribute('aria-hidden','true');b.append(m,tx);
    b.addEventListener('click',click);return b;
  };
  /* alttaki yuvarlak düğme (referanstaki gibi: daire + altında yazı) */
  const ctl=(label,icon,main,click)=>{
    const b=el('button','ctl'+(main?' main':''));b.type='button';const r=el('span','round');r.innerHTML=icon;b.append(r,el('span','cl',label));
    b.addEventListener('click',click);return b;
  };
  const draw=focusSel=>{
    box.textContent='';const w=el('div','onb-in');
    const ey=el('p','eyebrow');ey.append(document.createTextNode((first?tl('Hoş geldin!'):tl('Dil ve karakter')).replace(/!$/,'')+' · '));
    const cz=el('span',null,first?'vítejte':'jazyk');cz.lang='cs';ey.appendChild(cz);
    const h=el('h1','big',first?tl('Hoş geldin!'):tl('Dil ve karakter'));h.id='onbH';
    w.append(ey,h,el('p','lead',first?tl('Başlamadan önce iki şey seç. İkisini de sonra yukarıdaki düğmeden değiştirebilirsin.'):tl('İlerlemen silinmez; yalnızca dil ve ana karakter değişir.')));
    w.appendChild(el('p','eyebrow sub-t','Dil · Language'));
    const ls=el('div','ochoice');ls.setAttribute('role','group');ls.setAttribute('aria-label','Dil · Language');
    DILLER.forEach(([k,n])=>ls.appendChild(opt(n,null,k===lang,()=>{lang=k;draw('lang')},k)));
    w.appendChild(ls);
    w.appendChild(el('p','eyebrow sub-t',tl('Çekçeyi nasıl konuşacaksın?')));
    const H=HEROES[lang]||HEROES.tr;
    const gs=el('div','ochoice');gs.setAttribute('role','group');gs.setAttribute('aria-label',tl('Çekçeyi nasıl konuşacaksın?'));
    [['f',tl('Kadın olarak')],['m',tl('Erkek olarak')]].forEach(([k,n])=>gs.appendChild(opt(n,tl('Ana karakter: {0}',H[k].name),k===g,()=>{g=k;draw('g')})));
    w.appendChild(gs);
    w.appendChild(el('p','note',tl('Çekçede kadın ve erkek bazı kelimeleri farklı söyler: Jsem architektka / Jsem architekt. Alıştırmalar senin kullanacağın biçimle gelir; hikâyenin ana karakteri de buna göre değişir.')));
    const acts=el('div','acts');
    if(!first)acts.appendChild(ctl(tl('Vazgeç'),'<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',false,closePrefs));
    const ok=ctl(first?tl('Başla'):tl('Kaydet'),ICON.check,true,()=>{if(!g)return;ok.disabled=true;setPrefs(lang,g)});ok.disabled=!g;
    acts.appendChild(ok);w.appendChild(acts);
    const note=el('p','onb-note');note.hidden=true;w.appendChild(note);
    box.appendChild(w);
    const f=focusSel==='lang'?ls.querySelector('[aria-pressed="true"]'):focusSel==='g'?ok:ls.querySelector('button');
    if(f)try{f.focus({preventScroll:true})}catch(e){}
  };
  box.onkeydown=e=>{if(e.key==='Escape'&&!first)closePrefs()};
  draw();box.hidden=false;document.body.style.overflow='hidden';
}
if(!PREFS)openPrefs(true);
