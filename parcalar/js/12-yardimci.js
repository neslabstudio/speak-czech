/* ---------------- yardımcılar ---------------- */
const $=id=>document.getElementById(id);
function el(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e}
function seeded(str){let h=2166136261;for(const c of str){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return()=>{h^=h<<13;h^=h>>>17;h^=h<<5;return((h>>>0)%10000)/10000}}
function order(n,seed){const r=seeded(seed);const a=[...Array(n).keys()];for(let i=n-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
/* çoktan seçmeli sorular (Konu, Dinle): seçim önce yalnızca işaretlenir; "Kontrol et" ile seçilenler kaydedilir ve
   doğru seçilen kutu yeşil, yanlış seçilen kırmızı olur. Doğru seçenek her sorunun 0. seçeneği; sonuç kp.q[qi]={c,ok}.
   pq: kayıtlı ilerleme (P): sayfa yeniden açılınca önceki sonuçlar da görünür.
   Yanlış varsa düğme "Tekrar dene" olur: yanlış soruların işareti silinir, yeniden seçilip kontrol edilir (kayıt kontrol edilene kadar kalır). */
function mcQuiz(host,qs,kp,seed,saved,pq){
  const sel={},clr={},paints=[],boxes=[];
  const chk=el('button','close qchk',T('Kontrol et'));chk.type='button';
  const res=qi=>clr[qi]?null:(kp.q[qi]||(pq&&pq[qi]));
  const wrong=()=>qs.map((_,qi)=>qi).filter(qi=>{const r=res(qi);return sel[qi]==null&&r&&!r.ok});
  const upd=()=>{const retry=!Object.keys(sel).length&&wrong().length>0;chk.dataset.mode=retry?'retry':'check';
    chk.textContent=retry?T('Tekrar dene'):T('Kontrol et');chk.disabled=!retry&&!Object.keys(sel).length};
  qs.forEach(([text,opts],qi)=>{
    const box=el('div','q');box.appendChild(el('p',null,(qi+1)+'. '+text));boxes.push(box);
    const wrap=el('div','opts');
    const btns=order(opts.length,seed+'-'+qi).map(oi=>{const b=el('button','opt',opts[oi]);b.type='button';b.dataset.oi=oi;wrap.appendChild(b);return b});
    /* seçili ama kontrol edilmemiş: koyu çerçeve; kontrol edilmiş: yeşil ya da kırmızı */
    const paint=()=>{const r=res(qi),s=sel[qi];btns.forEach(b=>{const oi=+b.dataset.oi,on=s!=null?oi===s:!!r&&oi===r.c,done=s==null&&on&&r;
      b.setAttribute('aria-pressed',String(on));b.classList.toggle('good',!!done&&r.ok);b.classList.toggle('bad',!!done&&!r.ok)})};
    paint();paints.push(paint);
    btns.forEach(b=>b.addEventListener('click',()=>{sel[qi]=+b.dataset.oi;paint();upd()}));
    box.appendChild(wrap);host.appendChild(box);
  });
  chk.addEventListener('click',()=>{
    if(chk.dataset.mode==='retry'){const w=wrong();w.forEach(qi=>{clr[qi]=1});paints.forEach(f=>f());upd();
      try{boxes[w[0]].scrollIntoView({block:'center',behavior:REDUCED?'auto':'smooth'})}catch(e){}return}
    for(const qi of Object.keys(sel)){kp.q[qi]={c:sel[qi],ok:sel[qi]===0};delete sel[qi];delete clr[qi]}
    paints.forEach(f=>f());upd();persist();saved();
  });
  upd();host.appendChild(chk);
}
