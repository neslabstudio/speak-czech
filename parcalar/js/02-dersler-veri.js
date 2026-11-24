const L = [
/* Oku ve Yaz: okuma metni (lines: ["Konuşan: Çekçe", "Konuşan: Türkçe"]), Çekçe sorular (cq: [soru, Türkçesi,
   kabul edilen cevaplar]), Pravda/Nepravda (tf: [cümle, doğru mu, Türkçesi]), Yaz (w: [Türkçe, kabul edilen cevaplar]).
   scripts/donustur.rb ile icerik/mufredat.json'dan üretildi; elle düzenleme. */
{
 day:1,
 t:"Çekçe sesler · jsem, jste · tanışma",
 lines:[
  [
   "Paní Nováková: Dobrý den, vy jste {g:nová sousedka|nový soused}?",
   "Nováková Hanım: İyi günler! Yeni komşu siz misiniz?"
  ],
  ["{A}: Dobrý den! Ano, jsem {g:nová sousedka|nový soused}.","{A}: İyi günler! Evet, yeni komşuyum."],
  ["Paní Nováková: A jak se jmenujete?","Nováková Hanım: Peki adınız ne?"],
  ["{A}: Jmenuji se {A}. A vy?","{A}: Benim adım {A}. Ya siz?"],
  [
   "Paní Nováková: Jmenuji se Nováková. A můj pes se jmenuje Bobík.",
   "Nováková Hanım: Benim adım Nováková. Köpeğimin adı da Bobík."
  ],
  ["{A}: Těší mě, paní Nováková. A kde bydlíte?","{A}: Memnun oldum, Nováková Hanım. Peki nerede oturuyorsunuz?"],
  ["Paní Nováková: Já bydlím dole. A vy?","Nováková Hanım: Aşağıda oturuyorum. Ya siz?"],
  ["{A}: Já bydlím nahoře.","{A}: Ben yukarıda oturuyorum."],
  ["Paní Nováková: Odkud jste, {A5}?","Nováková Hanım: Nerelisiniz, {A}?"],
  ["{A}: Jsem z Kanady. A vy?","{A}: Kanadalıyım. Ya siz?"],
  ["Paní Nováková: Já jsem z Prahy. Vy mluvíte česky!","Nováková Hanım: Ben Praglıyım. Siz Çekçe konuşuyorsunuz!"],
  ["{A}: Děkuji! Mluvím trochu česky.","{A}: Teşekkür ederim! Biraz Çekçe konuşuyorum."],
  ["Paní Nováková: Na shledanou, {A5}!","Nováková Hanım: Hoşça kalın, {A}!"],
  ["{A}: Na shledanou, paní Nováková!","{A}: Hoşça kalın, Nováková Hanım!"]
 ],
 cq:[
  ["Jak se jmenuje pes?","Köpeğin adı ne?",["Pes se jmenuje Bobík.","Jmenuje se Bobík.","Bobík"]],
  ["Kde bydlí paní Nováková?","Nováková Hanım nerede oturuyor?",["Paní Nováková bydlí dole.","Bydlí dole.","Dole."]],
  ["Odkud je {A}?","{A} nereli?",["{A} je z Kanady.","Je z Kanady.","Z Kanady."]],
  [
   "Mluví {A} česky?",
   "{A} Çekçe konuşuyor mu?",
   ["Ano, {A} mluví trochu česky.","Ano, mluví trochu česky.","Ano, trochu."]
  ]
 ],
 tf:[
  ["Paní Nováková bydlí nahoře.",false,"Nováková Hanım yukarıda oturuyor."],
  ["{A} je z Kanady.",true,"{A} Kanadalı."],
  ["Pes se jmenuje Bobík.",true,"Köpeğin adı Bobík."],
  ["Paní Nováková je z Kanady.",false,"Nováková Hanım Kanadalı."]
 ],
 w:[
  ["Adınız ne?",["Jak se jmenujete?"]],
  ["Benim adım {A}. Ya siz?",["Jmenuji se {A}. A vy?"]],
  ["Nerede oturuyorsunuz?",["Kde bydlíte?"]],
  ["Yukarıda oturuyorum.",["Bydlím nahoře.","Já bydlím nahoře."]],
  ["Kanadalıyım.",["Jsem z Kanady."]],
  ["Biraz Çekçe konuşuyorum.",["Mluvím trochu česky.","Trochu mluvím česky."]],
  ["Yeni komşuyum.",["Jsem {g:nová sousedka|nový soused}."]]
 ]
},
{
 day:2,
 t:"být: jsem, jsi, je… · Kdo je to?",
 lines:[
  ["Tomáš: Dobrý den! Vy jste {g:nová kolegyně|nový kolega}?","Tomáš: İyi günler! Yeni iş arkadaşımız siz misiniz?"],
  ["{A}: Dobrý den! Ano, jmenuji se {A}.","{A}: İyi günler! Evet, benim adım {A}."],
  ["Tomáš: Těší mě. Já jsem Tomáš.","Tomáš: Memnun oldum. Ben Tomáš."],
  ["{A}: Těší mě, Tomáši. Co děláte v ateliéru?","{A}: Memnun oldum, Tomáš. Ofiste ne iş yapıyorsunuz?"],
  ["Tomáš: Jsem architekt, ale dělám makety. A vy?","Tomáš: Mimarım ama maket yapıyorum. Ya siz?"],
  ["{A}: Já jsem taky {g:architektka|architekt}.","{A}: Ben de mimarım."],
  ["Tomáš: Vítejte v ateliéru!","Tomáš: Ofise hoş geldiniz!"],
  ["{A}: Děkuji. A kdo je to?","{A}: Teşekkürler. Peki bu kim?"],
  ["Tomáš: To je pan Dvořák. On je šéf.","Tomáš: Bu Dvořák Bey. O şef."],
  ["{A}: A kdo je ona?","{A}: Peki o kim?"],
  ["Tomáš: Ona je moje kolegyně. Je taky architektka.","Tomáš: O benim iş arkadaşım. O da mimar."],
  ["{A}: A kdo jsou oni?","{A}: Peki onlar kim?"],
  ["Tomáš: Oni jsou taky kolegové a dělají makety.","Tomáš: Onlar da iş arkadaşlarımız ve maket yapıyorlar."],
  ["Pan Dvořák: Dobrý den! My jsme ateliér Dvořák.","Bay Dvořák: İyi günler! Biz Dvořák ofisiyiz."],
  ["{A}: Dobrý den, pane Dvořáku. Těší mě.","{A}: İyi günler, Dvořák Bey. Memnun oldum."]
 ],
 cq:[
  ["Kdo je šéf?","Şef kim?",["Šéf je pan Dvořák.","Pan Dvořák je šéf.","Pan Dvořák."]],
  ["Co dělá Tomáš?","Tomáš ne yapıyor?",["Tomáš dělá makety.","Dělá makety.","Je architekt, ale dělá makety."]],
  [
   "Je {A} {g:architektka|architekt}?",
   "{A} mimar mı?",
   ["Ano, {A} je {g:architektka|architekt}.","Ano, je {g:architektka|architekt}.","Ano."]
  ]
 ],
 tf:[
  ["Tomáš je šéf.",false,"Tomáš şef."],
  ["Pan Dvořák je šéf.",true,"Dvořák Bey şef."],
  ["Tomáš dělá makety.",true,"Tomáš maket yapıyor."],
  ["Pan Dvořák dělá makety.",false,"Dvořák Bey maket yapıyor."]
 ],
 w:[
  ["Bu kim?",["Kdo je to?"]],
  ["Bu Dvořák Bey. O şef.",["To je pan Dvořák. On je šéf."]],
  ["Ne iş yapıyorsunuz?",["Co děláte?"]],
  ["Ben de mimarım.",["Já jsem taky {g:architektka|architekt}.","Jsem taky {g:architektka|architekt}."]],
  ["Mimarım ama maket yapıyorum.",["Jsem {g:architektka|architekt}, ale dělám makety."]],
  ["Ofise hoş geldiniz!",["Vítejte v ateliéru!"]],
  ["Biz iş arkadaşıyız.",["My jsme kolegové.","Jsme kolegové."]]
 ]
},
{
 day:3,
 t:"ten, ta, to · velký, velká, velké",
 lines:[
  ["Jakub: Ahoj! Já jsem Jakub, a ty?","Jakub: Merhaba! Ben Jakub, ya sen?"],
  ["{A}: Ahoj, Jakube! Já jsem {A}.","{A}: Merhaba Jakub! Ben {A}."],
  ["Jakub: Tady je kuchyně.","Jakub: Mutfak burada."],
  ["{A}: Ta kuchyně je malá, ale hezká.","{A}: Bu mutfak küçük ama güzel."],
  ["Jakub: Tady je lednice a tam je stůl.","Jakub: Buzdolabı burada, masa orada."],
  ["{A}: A co je to?","{A}: Peki bu ne?"],
  ["Jakub: To je gauč a tam jsou židle.","Jakub: Bu kanepe, sandalyeler de orada."],
  ["{A}: Kde je koupelna?","{A}: Banyo nerede?"],
  ["Jakub: Koupelna je tam. A tady je pokoj.","Jakub: Banyo orada. Oda da burada."],
  ["{A}: Ten pokoj je velký! Je to ložnice?","{A}: Bu oda büyük! Yatak odası mı?"],
  ["Jakub: Ano, to je ložnice. Postel je nová.","Jakub: Evet, yatak odası. Yatak yeni."],
  ["{A}: Je tady skříň?","{A}: Burada dolap var mı?"],
  ["Jakub: Ano, skříň je tam. A to okno je velké.","Jakub: Evet, dolap orada. Pencere de büyük."],
  ["{A}: Ten byt je hezký!","{A}: Bu daire güzel!"],
  ["Jakub: Ano, ten byt je velký a hezký.","Jakub: Evet, daire büyük ve güzel."]
 ],
 cq:[
  ["Je kuchyně velká?","Mutfak büyük mü?",["Ne, kuchyně je malá.","Ne, je malá.","Ne."]],
  ["Kde je koupelna?","Banyo nerede?",["Koupelna je tam.","Je tam.","Tam."]],
  ["Je ten pokoj velký?","Bu oda büyük mü?",["Ano, ten pokoj je velký.","Ano, je velký.","Ano."]]
 ],
 tf:[
  ["Kuchyně je velká.",false,"Mutfak büyük."],
  ["Postel je nová.",true,"Yatak yeni."],
  ["Okno je velké.",true,"Pencere büyük."],
  ["Ten pokoj je malý.",false,"Bu oda küçük."]
 ],
 w:[
  ["Bu ne?",["Co je to?"]],
  ["Mutfak küçük ama güzel.",["Kuchyně je malá, ale hezká.","Ta kuchyně je malá, ale hezká."]],
  ["Banyo nerede?",["Kde je koupelna?"]],
  ["Banyo orada.",["Koupelna je tam."]],
  ["Bu oda büyük.",["Ten pokoj je velký."]],
  ["Yatak yeni.",["Postel je nová."]],
  ["Pencere büyük.",["Okno je velké.","To okno je velké."]]
 ]
},
{
 day:4,
 t:"Şimdiki zaman: -ám, -ím (běhám, cvičím)",
 lines:[
  ["Petr: Dobré ráno! Jsem Petr, učitel.","Petr: Günaydın! Ben Petr, öğretmeninizim."],
  ["{A}: Dobré ráno, pane učiteli! Já jsem {A}.","{A}: Günaydın öğretmenim! Ben {A}."],
  ["Petr: Co děláte ráno, {A5}?","Petr: Sabah ne yapıyorsunuz, {A}?"],
  ["{A}: Ráno běhám v parku. A vy?","{A}: Sabah parkta koşuyorum. Ya siz?"],
  ["Petr: Já ráno čtu. A co děláte večer?","Petr: Ben sabah okuyorum. Peki akşam ne yapıyorsunuz?"],
  ["{A}: Promiňte, nerozumím.","{A}: Affedersiniz, anlamadım."],
  ["Petr: Co děláte večer?","Petr: Akşam ne yapıyorsunuz?"],
  ["{A}: Večer cvičím doma.","{A}: Akşam evde spor yapıyorum."],
  ["Petr: Cvičíte každý den?","Petr: Her gün spor yapıyor musunuz?"],
  ["{A}: Ano, cvičím každý den. A vy?","{A}: Evet, her gün spor yapıyorum. Ya siz?"],
  ["Petr: Já večer poslouchám hudbu.","Petr: Ben akşam müzik dinliyorum."],
  ["{A}: Já taky poslouchám hudbu a kreslím.","{A}: Ben de müzik dinliyorum ve resim çiziyorum."],
  ["Petr: Mluvíte česky každý den?","Petr: Her gün Çekçe konuşuyor musunuz?"],
  ["{A}: Ano, mluvím česky každý den. Čeština je hezká.","{A}: Evet, her gün Çekçe konuşuyorum. Çekçe güzel."],
  ["Petr: Kurz je každý den ráno.","Petr: Kurs her gün sabah."]
 ],
 cq:[
  ["Co dělá {A} ráno?","{A} sabah ne yapıyor?",["{A} ráno běhá v parku.","Ráno běhá v parku.","Běhá v parku."]],
  ["Co dělá {A} večer?","{A} akşam ne yapıyor?",["{A} večer cvičí doma.","Večer cvičí doma.","Cvičí doma."]],
  ["Co dělá Petr ráno?","Petr sabah ne yapıyor?",["Petr ráno čte.","Ráno čte.","Čte."]]
 ],
 tf:[
  ["Petr je učitel.",true,"Petr öğretmen."],
  ["{A} ráno čte.",false,"{A} sabah okuyor."],
  ["{A} cvičí každý den.",true,"{A} her gün spor yapıyor."],
  ["Petr večer běhá.",false,"Petr akşam koşuyor."]
 ],
 w:[
  ["Sabah ne yapıyorsunuz?",["Co děláte ráno?"]],
  ["Sabah parkta koşuyorum.",["Ráno běhám v parku.","Běhám ráno v parku.","V parku běhám ráno."]],
  ["Akşam evde spor yapıyorum.",["Večer cvičím doma.","Večer doma cvičím."]],
  ["Affedersiniz, anlamıyorum.",["Promiňte, nerozumím."]],
  ["Her gün okuyorum.",["Každý den čtu.","Čtu každý den."]],
  ["Müzik dinliyorum.",["Poslouchám hudbu."]],
  ["Ben öğrenciyim.",["Jsem {g:studentka|student}.","Já jsem {g:studentka|student}."]]
 ]
},
{
 day:5,
 t:"Sayılar 1–10 · Máte…? · Kolik stojí?",
 lines:[
  ["Věra: Dobrý den! Prosím?","Věra: İyi akşamlar! Buyurun?"],
  ["{A}: Dobrý den, máte chleba?","{A}: İyi akşamlar, ekmeğiniz var mı?"],
  ["Věra: Ano, chleba máme.","Věra: Evet, ekmek var."],
  ["{A}: Jeden chleba, prosím. Máte taky sýr?","{A}: Bir ekmek, lütfen. Peyniriniz de var mı?"],
  ["Věra: Ne, sýr nemáme. Ale máme vejce.","Věra: Hayır, peynir yok. Ama yumurta var."],
  ["{A}: Kolik stojí jedno vejce?","{A}: Bir yumurta ne kadar?"],
  ["Věra: Jedno vejce stojí šest korun.","Věra: Bir yumurta altı kron."],
  ["{A}: Dvě vejce, prosím. Kolik stojí rohlík?","{A}: İki yumurta, lütfen. Rohlík ne kadar?"],
  ["Věra: Jeden rohlík stojí tři koruny.","Věra: Bir rohlík üç kron."],
  ["{A}: Tři rohlíky, prosím.","{A}: Üç rohlík, lütfen."],
  ["Věra: Tři rohlíky stojí devět korun.","Věra: Üç rohlík dokuz kron."],
  ["{A}: A máte jablka?","{A}: Peki elmanız var mı?"],
  ["Věra: Ano, jablka máme. Jablko stojí pět korun.","Věra: Evet, elma var. Elma beş kron."],
  ["{A}: Dvě jablka, prosím. Děkuji!","{A}: İki elma, lütfen. Teşekkürler!"],
  ["Věra: Dvě jablka stojí deset korun. Na shledanou!","Věra: İki elma on kron. Hoşça kalın!"],
  ["{A}: Na shledanou!","{A}: Hoşça kalın!"]
 ],
 cq:[
  [
   "Kolik stojí rohlík?",
   "Rohlík ne kadar?",
   ["Rohlík stojí tři koruny.","Jeden rohlík stojí tři koruny.","Tři koruny."]
  ],
  ["Má Věra sýr?","Věra'nın peyniri var mı?",["Ne, Věra nemá sýr.","Ne, sýr nemá.","Ne, nemá."]],
  [
   "Kolik stojí jedno vejce?",
   "Bir yumurta ne kadar?",
   ["Jedno vejce stojí šest korun.","Vejce stojí šest korun.","Šest korun."]
  ]
 ],
 tf:[
  ["Rohlík stojí tři koruny.",true,"Rohlík üç kron."],
  ["Věra má sýr.",false,"Věra'nın peyniri var."],
  ["Jablko stojí pět korun.",true,"Elma beş kron."],
  ["Jedno vejce stojí deset korun.",false,"Bir yumurta on kron."]
 ],
 w:[
  ["Ekmeğiniz var mı?",["Máte chleba?"]],
  ["Rohlík ne kadar?",["Kolik stojí rohlík?"]],
  ["Bir rohlík üç kron.",["Jeden rohlík stojí tři koruny.","Rohlík stojí tři koruny."]],
  ["İki elma, lütfen.",["Dvě jablka, prosím."]],
  ["Peynirimiz yok.",["Sýr nemáme.","Nemáme sýr."]],
  ["Dört yumurta, lütfen.",["Čtyři vejce, prosím."]],
  ["Dokuz kron.",["Devět korun."]]
 ]
}
];
/* ders adları (17-akis.js: KURS.dersAd); İngilizceleri 05-en-dersler.js'de UI_DIL.en'e eklenir */
const DERS_AD={
1:"Yeni komşu",
2:"Ofiste ilk gün",
3:"Yeni ev",
4:"Çekçe kursu",
5:"Bakkalda: 1–10"
};
