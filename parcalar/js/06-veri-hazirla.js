[L,PSETS,KONU,DINLE].forEach(heroize);heroize(KADRO);
/* Türkçe dışındaki dillerde içerik çevirileri (CEVIRI[DIL], 05-en-*.js) Türkçe sütunların yerine geçer, sonra yer
   tutucular yeniden doldurulur. Türkçe içeriğe satır eklenip çeviri güncellenmediyse o kısım Türkçe kalır (konsolda uyarı). */
function applyCeviri(c){
  if(!c)return false;
  const put=(arr,tr,col,name)=>{if(!tr)return;if(tr.length!==arr.length){console.warn('Çeviri uyuşmuyor ('+DIL+'): '+name);return}arr.forEach((x,i)=>{if(tr[i]!=null)x[col]=tr[i]})};
  if(c.L)L.forEach(l=>{const e=c.L[l.day],g='L'+l.day;if(!e)return;if(e.t)l.t=e.t;put(l.lines,e.lines,1,g+'.lines');put(l.w,e.w,0,g+'.w');put(l.cq,e.cq,1,g+'.cq');put(l.tf,e.tf,2,g+'.tf')});
  if(c.P)PSETS.forEach(s=>{const e=c.P[s.day];if(!e)return;if(e.t)s.t=e.t;put(s.p,e.p,2,'P'+s.day)});
  if(c.D)DINLE.forEach(d=>{const e=c.D[d.id];if(!e)return;if(e.ttr)d.ttr=e.ttr;if(e.scene)d.scene=e.scene;put(d.lines,e.lines,2,d.id+'.lines');put(d.words,e.words,1,d.id+'.words');
    if(e.q){if(e.q.length===d.q.length)d.q=e.q;else console.warn('Çeviri uyuşmuyor ('+DIL+'): '+d.id+'.q')}});
  if(c.KADRO)Object.keys(c.KADRO).forEach(k=>{if(KADRO[k])Object.assign(KADRO[k],c.KADRO[k])});
  if(c.K)c.K.forEach(k=>{const i=KONU.findIndex(x=>x.d===k.d);if(i>=0)KONU[i]=k});
  return true;
}
if(applyCeviri(CEVIRI[DIL])){[L,PSETS,KONU,DINLE].forEach(heroize);heroize(KADRO)}
const DBY=Object.fromEntries(DINLE.map(d=>[d.id,d]));

