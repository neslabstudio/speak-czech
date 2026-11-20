function renderKonu(){
  const host=$('konuList');if(!host)return;host.textContent='';
  const day=BY_KEY[state.key].day,k=KONU[day-1];if(!k)return;
  host.appendChild(el('p','konu-h',T('Ders {0}',k.d)+' · '+dersAd('g'+k.d)));
  host.appendChild(el('h3','ktitle',k.t));
  $('kPos').textContent='';
  fillKonu(host,k);
}
/* açılır bölüm: başlık, isteğe bağlı sağ yazı, içerik */
function kDet(title,right){
  const d=el('details','kdet');const s=el('summary');s.appendChild(el('span',null,title));
  if(right)s.appendChild(el('span','rs',right));
  /* açılır bölüm işareti de háček: kapalıyken ˇ, açıkken ters döner */
  const hm=el('span','hm','ˇ');hm.setAttribute('aria-hidden','true');if(!right)hm.style.marginLeft='auto';s.appendChild(hm);
  const inn=el('div','kin');d.append(s,inn);return [d,inn];
}
function fillKonu(body,k){
  body.appendChild(el('p','kwhat',k.what));
  const info=el('span','winfo');info.hidden=true;
  /* tablo: Çekçe · Not (müfredattaki not, ör. "mít + -i hâli"; boşsa okunuş) · çeviri */
  const tb=el('div','ktable');[T('Çekçe'),T('Not'),T('Türkçe')].forEach(h=>tb.appendChild(el('div','kh',h)));
  k.rows.forEach(([cz,ok,tr])=>{const c=el('div','kcz');fillWords(c,cz,info);tb.append(c,el('div','kok',ok||okunus(cz)),el('div',null,tr))});
  body.append(tb,info);
  const cmp=el('p','kcmp');cmp.append(el('b',null,T('Türkçeyle: ')),document.createTextNode(k.cmp));body.appendChild(cmp);
  /* ayrıntılar açılır bölümlerde: sayfa kısa ve sakin kalır */
  const dets=el('div','kdets');
  if(k.more&&k.more.length){
    const [d,inn]=kDet(T('Derinlemesine'),T('{0} bölüm',k.more.length));
    k.more.forEach(s=>{
      const box=el('div','kmore');box.append(el('p','kmh',s.h),el('p','kmp',s.p));
      const inf=el('span','winfo');inf.hidden=true;
      const ul=el('ul','kex');s.ex.forEach(([cz,tr])=>{const li=el('li');const c=el('span','cz');fillWords(c,cz,inf);li.append(c,el('span','tr',tr));ul.appendChild(li)});
      box.append(ul,inf);inn.appendChild(box);
    });
    dets.appendChild(d);
  }
  {const [d,inn]=kDet(T('Akılda tutmak için'));const ul=el('ul','ktips');k.tips.forEach(t=>ul.appendChild(el('li',null,t)));inn.appendChild(ul);dets.appendChild(d)}
  {const [d,inn]=kDet(T('Sık yapılan hata'));const er=el('p','kerr');er.append(el('b',null,T('Sık yapılan hata: ')),document.createTextNode(k.err));inn.appendChild(er);dets.appendChild(d)}
  {const [d,inn]=kDet(T('Örnekler'));const info2=el('span','winfo');info2.hidden=true;
    const ex=el('ul','kex');k.ex.forEach(([cz,tr])=>{const li=el('li');const c=el('span','cz');fillWords(c,cz,info2);li.append(c,el('span','tr',tr));ex.appendChild(li)});
    inn.append(ex,info2);dets.appendChild(d)}
  body.appendChild(dets);
  const kp=cur('k'+k.d);
  const qh=el('h3','ksec');qh.textContent=T('Kendini dene');const st=el('span','kstat');qh.append(' ',st);
  const pk=P['k'+k.d]||{};
  const setSt=()=>{const n=k.q.filter((_,i)=>(kp.q[i]&&kp.q[i].ok)||(pk.q&&pk.q[i]&&pk.q[i].ok)).length;st.textContent=n+'/'+k.q.length;st.className='kstat'+(n===k.q.length?' done':'')};
  body.appendChild(qh);
  const qbox=el('div','kq');body.appendChild(qbox);
  mcQuiz(qbox,k.q,kp,'k'+k.d,()=>{setSt();refreshDot()},pk.q);setSt();
}
