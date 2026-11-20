/* ---------------- içerik ---------------- */
/* Ana karakter: kullanıcının cinsiyetine (CINS, 00-dil.js) göre Tereza ya da Martin. Ad ve memleket her arayüz dilinde
   aynı (dil yalnızca arayüzü ve çevirileri değiştirir). Hikâye, iş ve kadro herkes için aynı.
   Adı değiştirmek için SADECE HEROES'u değiştir.
   name = görünen ad; say = Çekçe sesin doğru okuması için yazılışı;
   c = Çekçe hâlleri (2 kimin, 3 kime, 4 kimi, 5 seslenme, 6 kimde, 7 kiminle).
   ev = memleket: zeme2 (z …), zeme6 (v …), mesto2 (z …), mesto6 (v …), narod [kadın, erkek], jazyk (mluvím …).
   İçerikte ad yerine yer tutucu kullanılır:
   {A} ad, {a} küçük harfli ad (okunuş), {A2}…{A7} Çekçe hâli (Co se {A3} líbí? → Tereze / Martinovi),
   {A'in} {A'im} {A'i} {A'e} {A'le} {A'de} {A'den} {A'lerin} Türkçe ekli hali (ünlü uyumu kendiliğinden:
   Tereza'nın / Martin'in, Tereza'dan / Martin'den, Tereza'ların / Martin'lerin),
   {g:kadın|erkek} cinsiyete göre biçim ({g:architektka|architekt}, {g:ráda|rád}),
   {H:anahtar} memleket (z {H:zeme2} → z Kanady; {H:narod} → Kanaďanka / Kanaďan).
   Not: icerik/mufredat.json cinsiyet biçimini {kadın|erkek} diye yazar ("g:" yok); scripts/donustur.rb "g:" ekler. */
const HERO_EV={zeme2:'Kanady',zeme6:'Kanadě',mesto2:'Toronta',mesto6:'Torontu',narod:['Kanaďanka','Kanaďan'],jazyk:'anglicky'};
const HERO_KISI={
  f:{name:'Tereza',say:'Tereza',c:{2:'Terezy',3:'Tereze',4:'Terezu',5:'Terezo',6:'Tereze',7:'Terezou'}},
  m:{name:'Martin',say:'Martin',c:{2:'Martina',3:'Martinovi',4:'Martina',5:'Martine',6:'Martinovi',7:'Martinem'}}
};
const HEROES={
 tr:{f:HERO_KISI.f,m:HERO_KISI.m,ev:HERO_EV},
 en:{f:HERO_KISI.f,m:HERO_KISI.m,ev:HERO_EV}
};
const HERO=Object.assign({g:CINS},(HEROES[DIL]||HEROES.tr)[CINS],{ev:(HEROES[DIL]||HEROES.tr).ev});
function heroCase(n){return (HERO.c&&HERO.c[n])||HERO.name}
/* adın bütün biçimleri (küçük harf): sözlük, cevap karşılaştırma, boşluk doldurma için */
const HERO_FORMS=[...new Set([HERO.name,...Object.values(HERO.c||{})].map(x=>x.toLocaleLowerCase('tr')))];
function trEk(n,k){
  const low=n.toLocaleLowerCase('tr'),V='aeıioöuü',v=[...low].filter(c=>V.includes(c)).pop()||'e',endV=V.includes(low.slice(-1));
  const back='aıou'.includes(v),i4=back?('ou'.includes(v)?'u':'ı'):('öü'.includes(v)?'ü':'i'),e2=back?'a':'e',y=endV?'y':'';
  const d='çfhkpsşt'.includes(low.slice(-1))?'t':'d';
  return n+"'"+({in:(endV?'n':'')+i4+'n',im:y+i4+'m',i:y+i4,e:y+e2,le:y+'l'+e2,de:d+e2,den:d+e2+'n',lerin:'l'+e2+'r'+(back?'ı':'i')+'n'})[k];
}
function heroText(t){
  return t.replace(/\{A(?:'(in|im|i|e|lerin|le|den|de))?\}|\{A([2-7])\}|\{a\}|\{g:([^|{}]*)\|([^{}]*)\}|\{H:(\w+)\}/g,(m,k,n,gf,gm,h)=>{
    if(m==='{a}')return HERO.name.toLocaleLowerCase('tr');
    if(k)return trEk(HERO.name,k);
    if(n)return heroCase(n);
    if(gf!=null)return HERO.g==='m'?gm:gf;
    if(h){const v=HERO.ev[h];return Array.isArray(v)?v[HERO.g==='m'?1:0]:v!=null?v:m}
    return HERO.name;
  });
}
function heroize(x){if(typeof x==='string')return heroText(x);if(Array.isArray(x)){x.forEach((v,i)=>{x[i]=heroize(v)});return x}if(x&&typeof x==='object'){for(const k of Object.keys(x))x[k]=heroize(x[k]);return x}return x}
