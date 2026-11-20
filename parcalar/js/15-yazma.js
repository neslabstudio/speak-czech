function renderWriting(){
/* Yaz (3 Kasım 2026, prototiple proje sahibi seçti): soru, (açıksa) tek ipucu, yazı kutusu, altında "ˇ Çekçe harfler" ve
   İpucu yan yana, sonra Önceki · kırmızı Kontrol et · Sonraki (Söyle ile aynı boy; düğmeler karttan karta taşınır, deckShow).
   Doğruysa kutu yeşil ve ✓, yanlışsa kırmızı alt çizgi ve ✗ (okMark). Sonuçta harf düzeyinde renkli işaret.
   Yanlıştan sonra kırmızı düğme "Tekrar dene" olur; o ya da ✗ yanlış yazıyı siler.
   "Claude'a sor" düğmesi yok: cevap yanlış görünürse Claude kendiliğinden bakar (örneklerden farklı ama doğru olabilir). */
  /* düğme satırı açık kartın içinde durur: kartlar silinmeden önce kenara alınır */
  $('panelWrite').appendChild(WCTL);
  const l=BY_KEY[state.key],p=cur(state.key);
  const host=$('witems');host.textContent='';const cards=[];const pw=(P[state.key]&&P[state.key].w)||{};
  l.w.forEach(([tr,answers],wi)=>{
    const item=el('div','fcard witem');cards.push(item);if(pw[wi]&&pw[wi].b>=80)item.dataset.ok='1';
    const top=el('div','wtop');const q=el('p','wtr');const n=el('b',null,(wi+1)+'.');q.append(n,document.createTextNode(tr));
    const badge=el('span','badge');top.append(el('p','lbl',T('Çekçesini yaz')),badge);
    const input=el('input','winput');input.type='text';input.id='w-'+state.key+'-'+wi;input.lang='cs';input.autocomplete='off';input.spellcheck=false;input.setAttribute('autocapitalize','off');input.placeholder=T('Çekçesini yaz');input.setAttribute('aria-label',tr+' ('+T('Çekçe yaz')+')');
    const saved=p.w[wi];if(saved&&saved.a)input.value=saved.a;
    input.addEventListener('focus',()=>{lastInput=input});
    /* gizli kontrol düğmesi: kırmızı Kontrol et (deckMainClick) buna basar */
    const check=el('button','chk',T('Kontrol et'));check.type='button';check.hidden=true;
    /* ipucu: her dokunuşta bir sonraki (ilk harfler → karışık kelimeler → cevap → kapalı); kutu sorunun altında, yalnızca o anki */
    const tools=el('div','wtools');
    const hint=el('button','hbtn whint');hint.type='button';hint.setAttribute('aria-pressed','false');
    tools.appendChild(hint);
    const hintBox=el('div','hintbox');hintBox.hidden=true;
    const target=answers[0];
    const tWords=String(target).match(/\p{L}+/gu)||[];
    let level=0;
    function renderHints(){
      hintBox.textContent='';hintBox.hidden=!level;hint.setAttribute('aria-pressed',String(level>0));
      hint.innerHTML='<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 18h5M10.5 21h3"/><path d="M12 3.5a5.5 5.5 0 0 0-3.2 10c.7.5 1.2 1.3 1.2 2.2v.3h4v-.3c0-.9.5-1.7 1.2-2.2A5.5 5.5 0 0 0 12 3.5z"/></svg>';hint.append(document.createTextNode(level===0?T('İpucu'):level<3?T('Sonraki ipucu'):T('İpucunu gizle')));
      if(level===1){
        hintBox.appendChild(el('span','hl',T('Her kelimenin ilk harfi ve uzunluğu:')));
        hintBox.appendChild(el('div','letters',String(target).replace(/\p{L}+/gu,w=>w[0]+'_'.repeat(w.length-1))));
      }
      if(level===2){
        hintBox.appendChild(el('span','hl',T('Kelimeler karışık sırada. Dokunduğun kelime kutuya eklenir:')));
        const bank=el('div','bank');
        order(tWords.length,state.key+'-w'+wi).forEach(ix=>{
          const w=tWords[ix];const b=el('button',null,w);b.type='button';
          b.addEventListener('pointerdown',e=>e.preventDefault());
          b.addEventListener('click',()=>{const cur=input.value;input.value=(cur&&!/\s$/.test(cur)?cur+' ':cur)+w;b.classList.add('used');input.focus();speakWord(w,null)});
          bank.appendChild(b);
        });
        hintBox.appendChild(bank);
      }
      if(level===3){
        hintBox.appendChild(el('span','hl',T('Cevap (kelimeye dokununca okunur):')));
        const mb=el('div','model');const bb=el('b');const inf=el('span','winfo');inf.hidden=true;fillWords(bb,target,inf);mb.appendChild(bb);
        hintBox.append(mb,el('div','okn',okunus(target)),inf);
        if(answers.length>1)hintBox.appendChild(el('span','hl',T('Bu da doğru: ')+answers.slice(1).join(' / ')));
      }
    }
    hint.addEventListener('pointerdown',e=>{if(document.activeElement===input)e.preventDefault()});
    hint.addEventListener('click',()=>{level=(level+1)%4;renderHints()});
    renderHints();
    const res=el('div','wres');res.hidden=true;
    const ai=el('div','ai');ai.hidden=true;
    function setBadge(){const s=p.w[wi];if(!s||s.b==null){badge.textContent=T('Yeni');badge.className='badge'}else{badge.textContent=T('En iyi %{0}',s.b);badge.className='badge '+(s.b>=80?'ok':'part')}}
    setBadge();
    /* yanlış görünen cevaba Claude kendiliğinden bakar: örneklerden farklı ama doğru bir cevap olabilir */
    let ctl=null;
    async function judge(v){
      if(!sampleFn)return;
      if(ctl)ctl.abort();const my=ctl=new AbortController();
      ai.hidden=false;ai.textContent=T('Claude cevabına bakıyor…');
      const prompt=T('Bir Türk öğrenciye Çekçe öğretiyorsun. Öğrenci şu Türkçe cümleyi Çekçeye çevirdi.')+'\n'+
        T('Türkçe:')+' '+tr+'\n'+T('Örnek doğru cevap(lar):')+' '+answers.join(' / ')+'\n'+T('Öğrencinin cevabı:')+' '+v+'\n\n'+
        T('Görev: Öğrencinin cevabını değerlendir. Türkçe ve en fazla 3 kısa cümle yaz. Doğruysa (örnekten farklı ama doğru bir varyant da olabilir) bunu söyle. Yanlışsa önce doğru Çekçe hâlini yaz, sonra hatayı bir cümleyle açıkla; aksan işaretlerine de dikkat et. Başka bir şey ekleme.');
      try{
        await sampleFn(prompt,{modelTier:'quick',signal:my.signal,onText:({text})=>{if(my===ctl)ai.textContent=text}});
      }catch(e){
        const c=e&&e.code;
        if(c==='cancelled')return;
        if(c==='not_granted'||c==='sampling_disabled'||c==='not_declared'||c==='capability_disabled'||c==='capability_removed'){sampleFn=null;ai.hidden=true}
        else if(c==='rate_limited')ai.textContent=T('Şu an çok fazla istek var. Biraz sonra tekrar dene.');
        else ai.textContent=(e&&e.text)?e.text:T('Cevap alınamadı. Birazdan tekrar dene.');
      }
    }
    function doCheck(){
      const v=input.value.trim();if(!v)return;
      const r=bestCompare(answers,v);res.textContent='';ai.hidden=true;if(ctl){ctl.abort();ctl=null}
      const good=r.score>=90;if(good)item.dataset.ok='1';okMark(item,input,good?'good':'bad');
      const mk=markAgainst(r.answer,v),accOnly=good&&r.score<100;
      const head=el('div','v');head.append(el('span',null,good?(accOnly?T('Doğru, ama aksanlara dikkat'):T('Doğru!')):r.score>=70?T('Çok yakın'):T('Bir daha dene')),el('span','pct','%'+r.score));
      res.appendChild(head);
      /* senin yazdığın: kelime ve harf düzeyinde renkli (yeşil doğru; eksik aksan ve eksik harf kırmızı altı çizili; yanlış/fazla kırmızı üstü çizili) */
      const chips=el('div','chips');chips.lang='cs';mk.forEach(([w,c,t])=>chips.appendChild(markChip(w,c,t)));
      res.append(el('span','mine-note',T('Senin yazdığın:')),chips);
      const parts=[];const nt=markNote(mk,true);if(nt)parts.push(nt);
      if(good){
        const model=el('div','model');const mb=el('b');const inf=el('span','winfo');inf.hidden=true;fillWords(mb,r.answer,inf);model.append(document.createTextNode(T('Cevap: ')),mb);
        if(parts.length)res.appendChild(el('span','mine-note',parts.join(' ')));
        res.append(model,el('div','okn',okunus(r.answer)),inf);
      }else{
        const missing=r.per.filter(x=>x===0).length;
        if(missing)parts.unshift(T('Cevapta {0} kelime daha var.',missing));
        if(level<3)parts.push(T('Takıldıysan İpucu düğmesine dokun.'));
        res.appendChild(el('span','mine-note',parts.join(' ')));
      }
      res.hidden=false;try{input.blur()}catch(e){}
      const prev=p.w[wi]||{};p.w[wi]={b:Math.max(prev.b||0,r.score),a:v};persist();setBadge();renderScores();refreshDot();deckMain('yaz');
      if(!good)judge(v);
    }
    check.addEventListener('click',doCheck);
    input.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();doCheck()}});
    input.addEventListener('change',()=>{const v=input.value.trim();if(v&&(!p.w[wi]||p.w[wi].a!==v)){p.w[wi]=Object.assign({},p.w[wi],{a:v});persist()}});
    item.append(top,q,hintBox,input,tools,check,res,ai);host.appendChild(item);
    /* daha önce cevaplandıysa rengi kalır */
    okMark(item,input,saved&&saved.a&&saved.b!=null?(saved.b>=90?'good':'bad'):null,{clear:()=>{if(p.w[wi])p.w[wi].a=''},mode:()=>deckMain('yaz')});
  });
  makeDeck('yaz',host,cards,{segs:$('wSegs'),pos:$('wPos'),main:$('wMain'),next:$('wNext'),prev:$('wPrev'),ctl:WCTL});
}
/* Yaz düğme satırı (önceki · kontrol et · sonraki); deckShow açık kartın içine taşır */
const WCTL=$('wCtl');
/* bir cevap kaydedilince: ana ekran açıksa ilerlemeyi yenile (bölüm ekranındayken ana ekran gizli) */
function refreshDot(){renderStrip();if(VIEW==='vHome')renderHome()}
