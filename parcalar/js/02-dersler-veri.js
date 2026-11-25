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
},
{
 day:6,
 t:"-i hâli: kávu, vodu · dám si, chci · nebo",
 lines:[
  ["Číšník: Dobrý den! Co si dáte?","Garson: İyi günler! Ne alırsınız?"],
  ["{A}: Dobrý den. Dám si kávu, prosím.","{A}: İyi günler. Kahve alacağım, lütfen."],
  ["Číšník: S mlékem, nebo bez mléka?","Garson: Sütlü mü, sütsüz mü?"],
  ["{A}: Dám si kávu s mlékem, ale bez cukru.","{A}: Sütlü kahve alacağım ama şekersiz."],
  ["Číšník: Chcete taky vodu, nebo čaj?","Garson: Su ya da çay da ister misiniz?"],
  ["{A}: Dám si vodu, čaj nechci.","{A}: Su alacağım, çay istemiyorum."],
  ["Číšník: Dáte si ještě něco?","Garson: Başka bir şey alır mısınız?"],
  ["{A}: Ano, dám si kousek dortu.","{A}: Evet, bir dilim pasta alacağım."],
  ["Číšník: Máme jenom jeden dort, ale je dobrý.","Garson: Sadece bir çeşit pastamız var ama lezzetli."],
  ["{A}: Káva je dobrá a dort je taky dobrý. Platit, prosím!","{A}: Kahve güzel, pasta da güzel. Hesap, lütfen!"],
  ["Číšník: Tady je účet. Platíte kartou, nebo hotově?","Garson: Buyurun hesap. Kartla mı, nakit mi ödüyorsunuz?"],
  ["{A}: Platím kartou, prosím.","{A}: Kartla ödüyorum, lütfen."],
  ["Číšník: Děkuji. Na shledanou!","Garson: Teşekkürler. Hoşça kalın!"],
  ["{A}: Na shledanou!","{A}: Hoşça kalın!"]
 ],
 cq:[
  ["Co si dá {A}?","{A} ne alıyor?",["{A} si dá kávu s mlékem.","Dá si kávu s mlékem.","Kávu s mlékem."]],
  ["Chce {A} čaj?","{A} çay istiyor mu?",["Ne, {A} nechce čaj.","Ne, nechce čaj.","Ne, nechce."]],
  ["Jak platí {A}?","{A} nasıl ödüyor?",["{A} platí kartou.","Platí kartou.","Kartou."]]
 ],
 tf:[
  ["{A} si dá kávu bez mléka.",false,"{A} sütsüz kahve alıyor."],
  ["{A} chce vodu.",true,"{A} su istiyor."],
  ["V kavárně mají jenom jeden dort.",true,"Kafede sadece bir çeşit pasta var."],
  ["{A} platí hotově.",false,"{A} nakit ödüyor."]
 ],
 w:[
  ["Kahve alacağım, lütfen.",["Dám si kávu, prosím."]],
  ["Sütlü mü, sütsüz mü?",["S mlékem, nebo bez mléka?"]],
  ["Su istiyorum.",["Chci vodu."]],
  ["Bir dilim pasta alacağım.",["Dám si kousek dortu."]],
  ["Başka bir şey alır mısınız?",["Dáte si ještě něco?","Ještě něco?"]],
  ["Kartla mı, nakit mi ödüyorsunuz?",["Platíte kartou, nebo hotově?"]],
  ["Kartla ödüyorum.",["Platím kartou."]]
 ]
},
{
 day:7,
 t:"Sayılar 11–30 · jet: jedu, jedeš",
 lines:[
  ["Jakub: Ahoj! Kam jedeš, {A5}?","Jakub: Merhaba! Nereye gidiyorsun, {A}?"],
  ["{A}: Jedu do práce. A ty?","{A}: İşe gidiyorum. Ya sen?"],
  ["Jakub: Já jedu taky do práce.","Jakub: Ben de işe gidiyorum."],
  ["{A}: Kolik minut jedeš do práce?","{A}: İşe kaç dakikada gidiyorsun?"],
  ["Jakub: Jedu dvacet pět minut. A ty?","Jakub: Yirmi beş dakika gidiyorum. Ya sen?"],
  [
   "{A}: Já jedu jenom patnáct minut. Kolik stojí jízdenka?",
   "{A}: Ben sadece on beş dakika gidiyorum. Bilet ne kadar?"
  ],
  ["Jakub: Jízdenka stojí třicet korun.","Jakub: Bilet otuz kron."],
  ["{A}: Ale já mám jenom dvacet korun.","{A}: Ama bende sadece yirmi kron var."],
  ["Jakub: Jízdenku platíš kartou, ne hotově.","Jakub: Bileti kartla ödüyorsun, nakit değil."],
  ["{A}: Děkuji. A kde je přestup?","{A}: Teşekkürler. Peki aktarma nerede?"],
  ["Jakub: Přestup je na Můstku. To jsou jenom dvě stanice.","Jakub: Aktarma Můstek'te. Sadece iki durak."],
  ["{A}: A kolik stanic má linka A?","{A}: Peki A hattında kaç durak var?"],
  [
   "Jakub: Linka A má sedmnáct stanic. Tady je metro, jedeme!",
   "Jakub: A hattında on yedi durak var. İşte metro, gidelim!"
  ]
 ],
 cq:[
  ["Kam jede {A}?","{A} nereye gidiyor?",["{A} jede do práce.","Jede do práce.","Do práce."]],
  ["Kolik stojí jízdenka?","Bilet ne kadar?",["Jízdenka stojí třicet korun.","Stojí třicet korun.","Třicet korun."]],
  ["Kde je přestup?","Aktarma nerede?",["Přestup je na Můstku.","Je na Můstku.","Na Můstku."]]
 ],
 tf:[
  ["Jakub jede do práce dvacet pět minut.",true,"Jakub işe yirmi beş dakikada gidiyor."],
  ["{A} jede do práce třicet minut.",false,"{A} işe otuz dakikada gidiyor."],
  ["Jízdenka stojí dvacet korun.",false,"Bilet yirmi kron."],
  ["Přestup je na Můstku.",true,"Aktarma Můstek'te."]
 ],
 w:[
  ["Nereye gidiyorsun?",["Kam jedeš?"]],
  ["İşe gidiyorum.",["Jedu do práce."]],
  ["Bilet ne kadar?",["Kolik stojí jízdenka?"]],
  ["Bilet otuz kron.",["Jízdenka stojí třicet korun."]],
  ["Aktarma nerede?",["Kde je přestup?"]],
  ["Yirmi beş dakika gidiyorum.",["Jedu dvacet pět minut."]],
  ["Sadece on beş kronum var.",["Mám jenom patnáct korun."]]
 ]
},
{
 day:8,
 t:"ty ve vy: jsi, jste · Kolik je ti let?",
 lines:[
  ["Klára: Ahoj! Ty jsi {A}?","Klára: Merhaba! Sen {A} misin?"],
  ["{A}: Ano, já jsem {A}. A ty jsi Klára?","{A}: Evet, ben {A}. Sen de Klára mısın?"],
  [
   "Klára: Ano, já jsem Klára, Jakubova sestra. Vlak z Brna má zpoždění.",
   "Klára: Evet, ben Klára, Jakub'un kız kardeşi. Brno treni rötarlı."
  ],
  ["{A}: Jak se máš, Kláro?","{A}: Nasılsın, Klára?"],
  ["Klára: Mám se dobře, jenom jsem trochu unavená. A ty?","Klára: İyiyim, sadece biraz yorgunum. Ya sen?"],
  ["{A}: Já se mám taky dobře.","{A}: Ben de iyiyim."],
  ["Klára: A kde je můj bratr?","Klára: Peki ağabeyim nerede?"],
  ["{A}: Jakub je doma a pracuje.","{A}: Jakub evde, çalışıyor."],
  ["Klára: Odkud jsi, {A5}?","Klára: Nerelisin, {A}?"],
  ["{A}: Jsem z Kanady. A ty?","{A}: Kanadalıyım. Ya sen?"],
  ["Klára: Já jsem z Brna.","Klára: Ben Brnoluyum."],
  ["{A}: Kolik je ti let, Kláro?","{A}: Kaç yaşındasın, Klára?"],
  ["Klára: Je mi dvacet sedm let. A tobě?","Klára: Yirmi yedi yaşındayım. Ya sen?"],
  ["{A}: Je mi třicet jedna let. A co děláš?","{A}: Otuz bir yaşındayım. Peki ne iş yapıyorsun?"],
  ["Klára: Já jsem grafička v Brně. A ty?","Klára: Brno'da grafik tasarımcıyım. Ya sen?"],
  ["{A}: Já jsem {g:architektka|architekt} v Praze.","{A}: Ben Prag'da mimarım."],
  ["Klára: To je hezké! Tady je můj kufr, jedeme!","Klára: Ne güzel! İşte bavulum, gidelim!"]
 ],
 cq:[
  ["Odkud je Klára?","Klára nereli?",["Klára je z Brna.","Je z Brna.","Z Brna."]],
  ["Kolik let je Kláře?","Klára kaç yaşında?",["Kláře je dvacet sedm let.","Dvacet sedm let.","Dvacet sedm."]],
  ["Co dělá Klára?","Klára ne iş yapıyor?",["Klára je grafička.","Je grafička.","Je grafička v Brně."]],
  ["Kde je Jakub?","Jakub nerede?",["Jakub je doma.","Je doma.","Doma."]]
 ],
 tf:[
  ["Vlak z Brna má zpoždění.",true,"Brno treni rötarlı."],
  ["Klára se má špatně.",false,"Klára kötü."],
  ["Kláře je třicet jedna let.",false,"Klára otuz bir yaşında."],
  ["Klára je Jakubova sestra.",true,"Klára Jakub'un kız kardeşi."]
 ],
 w:[
  ["Nasılsın?",["Jak se máš?"]],
  ["İyiyim. Ya sen?",["Mám se dobře. A ty?","Mám se dobře, a ty?"]],
  ["Kaç yaşındasın?",["Kolik je ti let?"]],
  ["Otuz bir yaşındayım.",["Je mi třicet jedna let.","Je mi třicet jedna."]],
  ["Ne iş yapıyorsun?",["Co děláš?"]],
  ["Nerelisin?",["Odkud jsi?"]],
  ["Tren rötarlı.",["Vlak má zpoždění."]]
 ]
},
{
 day:9,
 t:"Kde je…? · v, na · pod, vedle, u",
 lines:[
  ["{A}: Jakube, kde je moje lampa?","{A}: Jakub, lambam nerede?"],
  ["Jakub: Tvoje lampa je tady, v krabici.","Jakub: Lamban burada, kutunun içinde."],
  ["{A}: A kde je můj hrnek?","{A}: Peki kupam nerede?"],
  ["Jakub: Hrnek je v kuchyni, vedle lednice.","Jakub: Kupa mutfakta, buzdolabının yanında."],
  ["{A}: Děkuji! A co je tohle?","{A}: Teşekkürler! Peki bu ne?"],
  ["Jakub: To je obraz. Je to pro tebe!","Jakub: Bu bir tablo. Senin için!"],
  ["{A}: Ten obraz je pro mě? Děkuji!","{A}: Bu tablo benim için mi? Teşekkürler!"],
  ["Jakub: Moment, kde je můj telefon?","Jakub: Dur bir dakika, telefonum nerede?"],
  ["{A}: Tvůj telefon je na gauči, pod knihou.","{A}: Telefonun kanepede, kitabın altında."],
  ["Jakub: Děkuji. A kde jsou moje klíče?","Jakub: Teşekkürler. Peki anahtarlarım nerede?"],
  ["{A}: Klíče jsou u dveří, vedle zrcadla.","{A}: Anahtarlar kapının yanında, aynanın yanında."],
  ["Jakub: U dveří klíče nejsou.","Jakub: Kapının yanında anahtar yok."],
  ["{A}: Moment… Tady jsou, v krabici!","{A}: Dur bir dakika… İşte burada, kutunun içinde!"]
 ],
 cq:[
  ["Kde je lampa?","Lamba nerede?",["Lampa je v krabici.","Je v krabici.","V krabici."]],
  ["Kde je hrnek?","Kupa nerede?",["Hrnek je v kuchyni, vedle lednice.","Hrnek je v kuchyni.","V kuchyni."]],
  [
   "Kde je Jakubův telefon?",
   "Jakub'un telefonu nerede?",
   ["Telefon je na gauči, pod knihou.","Telefon je na gauči.","Na gauči."]
  ],
  ["Kde jsou klíče?","Anahtarlar nerede?",["Klíče jsou v krabici.","Jsou v krabici.","V krabici."]]
 ],
 tf:[
  ["Ten obraz je pro Jakuba.",false,"Tablo Jakub için."],
  ["Hrnek je v kuchyni.",true,"Kupa mutfakta."],
  ["Telefon je pod stolem.",false,"Telefon masanın altında."],
  ["Klíče jsou v krabici.",true,"Anahtarlar kutunun içinde."]
 ],
 w:[
  ["Lambam nerede?",["Kde je moje lampa?"]],
  ["Lamba kutuda.",["Lampa je v krabici."]],
  ["Anahtarlar masada.",["Klíče jsou na stole."]],
  ["Telefon kanepede.",["Telefon je na gauči."]],
  ["Kupa buzdolabının yanında.",["Hrnek je vedle lednice."]],
  ["Bu ne?",["Co je tohle?","Co je to?"]],
  ["Bu senin için.",["To je pro tebe.","Je to pro tebe."]]
 ]
},
{
 day:10,
 t:"často, každé ráno, v sedm · vücut",
 lines:[
  ["Tomáš: Dobré ráno! Vy cvičíte tady v posilovně?","Tomáš: Günaydın! Siz burada, bu salonda mı spor yapıyorsunuz?"],
  ["{A}: Dobré ráno, Tomáši! Ano, mám měsíční permanentku.","{A}: Günaydın Tomáš! Evet, aylık üyeliğim var."],
  ["Tomáš: A cvičíte často?","Tomáš: Peki sık spor yapıyor musunuz?"],
  ["{A}: Ano, cvičím často. A vy?","{A}: Evet, sık yapıyorum. Ya siz?"],
  ["Tomáš: Já cvičím jógu každé ráno v sedm.","Tomáš: Ben her sabah yedide yoga yapıyorum."],
  ["{A}: Opravdu? A je to těžké?","{A}: Gerçekten mi? Peki zor mu?"],
  ["Tomáš: Ne, je to lehké. Je to relax.","Tomáš: Hayır, kolay. Rahatlatıcı."],
  ["{A}: Je jóga dobrá pro záda?","{A}: Yoga sırt için iyi mi?"],
  ["Tomáš: Ano, je dobrá pro záda a břicho.","Tomáš: Evet, sırt ve karın için iyi."],
  ["{A}: A je dobrá taky pro hlavu?","{A}: Peki kafa için de iyi mi?"],
  ["Tomáš: Ano, pro hlavu je to relax.","Tomáš: Evet, kafayı rahatlatıyor."],
  ["{A}: A co děláte večer?","{A}: Peki akşam ne yapıyorsunuz?"],
  ["Tomáš: Večer mám trénink s činkami. A vy?","Tomáš: Akşam dambıllarla antrenmanım var. Ya siz?"],
  ["{A}: Já ráno běhám a večer cvičím doma.","{A}: Ben sabah koşuyorum, akşam evde spor yapıyorum."],
  ["Tomáš: Jóga je v sedm. Vstup je tady!","Tomáš: Yoga saat yedide. Giriş burada!"],
  ["{A}: Děkuji! Cvičím jógu taky.","{A}: Teşekkürler! Ben de yoga yapıyorum."]
 ],
 cq:[
  [
   "V kolik cvičí Tomáš jógu?",
   "Tomáš saat kaçta yoga yapıyor?",
   ["Tomáš cvičí jógu v sedm.","Cvičí jógu v sedm.","V sedm."]
  ],
  ["Je jóga těžká?","Yoga zor mu?",["Ne, jóga je lehká.","Ne, je to lehké.","Ne."]],
  [
   "Pro co je jóga dobrá?",
   "Yoga ne için iyi?",
   ["Jóga je dobrá pro záda a břicho.","Je dobrá pro záda a břicho.","Pro záda a břicho."]
  ],
  [
   "Co dělá Tomáš večer?",
   "Tomáš akşam ne yapıyor?",
   ["Tomáš má večer trénink s činkami.","Má trénink s činkami.","Má trénink."]
  ]
 ],
 tf:[
  ["Tomáš cvičí jógu každé ráno.",true,"Tomáš her sabah yoga yapıyor."],
  ["Jóga je těžká.",false,"Yoga zor."],
  ["{A} má měsíční permanentku.",true,"{A} aylık üyelik kartına sahip."],
  ["Tomáš večer běhá v parku.",false,"Tomáš akşam parkta koşuyor."]
 ],
 w:[
  ["Sık spor yapıyor musunuz?",["Cvičíte často?"]],
  ["Her sabah yoga yapıyorum.",["Cvičím jógu každé ráno.","Každé ráno cvičím jógu."]],
  ["Zor mu?",["Je to těžké?"]],
  ["Hayır, kolay.",["Ne, je to lehké."]],
  ["Yoga sırt için iyi.",["Jóga je dobrá pro záda."]],
  ["Yoga saat yedide.",["Jóga je v sedm."]],
  ["Aylık üyeliğim var.",["Mám měsíční permanentku."]]
 ]
},
{
 day:11,
 t:"Olumsuzluk: nejím, není · mám rád, mám ráda",
 lines:[
  ["{A}: Ahoj, Jakube! Co to vaříš?","{A}: Selam Jakub! Ne pişiriyorsun?"],
  ["Jakub: Vařím svíčkovou s knedlíkem. Máš hlad, {A5}?","Jakub: Knedlikli svíčková pişiriyorum. Aç mısın, {A}?"],
  ["{A}: Ano, mám hlad. Co je svíčková?","{A}: Evet, açım. Svíčková ne?"],
  ["Jakub: Je to maso se smetanou, mrkví a cibulí.","Jakub: Kremalı, havuçlu ve soğanlı et."],
  ["{A}: Kláro, ty jíš maso?","{A}: Klára, sen et yer misin?"],
  ["Klára: Ne, já nejím maso, jsem vegetariánka. A ty?","Klára: Hayır, et yemem, vejetaryenim. Ya sen?"],
  ["{A}: Já jím maso. Mám {g:ráda|rád} klobásy.","{A}: Ben et yerim. Sucuk severim."],
  ["Klára: Já mám ráda knedlíky. Knedlík není maso!","Klára: Ben knedlik severim. Knedlik et değil!"],
  ["Jakub: Tady je knedlík se smetanou, Kláro.","Jakub: İşte kremalı knedlik, Klára."],
  ["Klára: Děkuji! Jakub vaří hodně a dobře.","Klára: Teşekkürler! Jakub çok yemek yapar, hem de iyi yapar."],
  ["Jakub: To není pravda! Vařím jenom svíčkovou.","Jakub: Bu doğru değil! Ben sadece svíčková pişiririm."],
  ["{A}: A co piješ, Jakube?","{A}: Peki ne içiyorsun, Jakub?"],
  ["Jakub: Já piji vodu. A ty?","Jakub: Ben su içiyorum. Ya sen?"],
  ["{A}: Já piji čaj s mlékem.","{A}: Ben sütlü çay içiyorum."],
  ["Klára: Micka má taky hlad!","Klára: Micka da aç!"],
  ["Jakub: Micka je kočka, nejí knedlíky.","Jakub: Micka bir kedi, knedlik yemez."],
  ["{A}: Svíčková je dobrá. Děkuji a dobrou noc!","{A}: Svíčková güzel. Teşekkürler, iyi geceler!"]
 ],
 cq:[
  [
   "Co vaří Jakub?",
   "Jakub ne pişiriyor?",
   ["Jakub vaří svíčkovou s knedlíkem.","Vaří svíčkovou s knedlíkem.","Vaří svíčkovou."]
  ],
  ["Jí Klára maso?","Klára et yer mi?",["Ne, Klára nejí maso.","Ne, nejí maso.","Klára nejí maso."]],
  ["Co má Klára ráda?","Klára neyi sever?",["Klára má ráda knedlíky.","Má ráda knedlíky.","Knedlíky."]],
  ["Co pije Jakub?","Jakub ne içiyor?",["Jakub pije vodu.","Pije vodu.","Vodu."]]
 ],
 tf:[
  ["Svíčková je maso se smetanou.",true,"Svíčková kremalı et."],
  ["Klára je vegetariánka.",true,"Klára vejetaryen."],
  ["Jakub pije čaj s mlékem.",false,"Jakub sütlü çay içiyor."],
  ["Micka jí knedlíky.",false,"Micka knedlik yiyor."]
 ],
 w:[
  ["Açım.",["Mám hlad."]],
  ["Et yemem.",["Nejím maso.","Já nejím maso."]],
  ["Ne pişiriyorsun?",["Co vaříš?","Co to vaříš?"]],
  ["Su içiyorum.",["Piji vodu.","Já piji vodu.","Piju vodu."]],
  ["Knedlik severim.",["Mám {g:ráda|rád} knedlíky."]],
  ["Bu doğru değil!",["To není pravda!"]],
  ["İyi geceler!",["Dobrou noc!"]]
 ]
},
{
 day:12,
 t:"v pondělí, ve středu, o víkendu · dnes, zítra, včera",
 lines:[
  ["Paní Nováková: Dobrý den! Je dnes pátek?","Nováková Hanım: Günaydın! Bugün cuma mı?"],
  ["{A}: Dobrý den, paní Nováková! Ne, pátek byl včera.","{A}: Günaydın Nováková Hanım! Hayır, cuma dündü."],
  ["Paní Nováková: Dnes je sobota? A zítra je neděle!","Nováková Hanım: Bugün cumartesi mi? Yarın da pazar!"],
  ["{A}: Ano, dnes je sobota.","{A}: Evet, bugün cumartesi."],
  ["Paní Nováková: Kdy jste obvykle doma?","Nováková Hanım: Genelde ne zaman evdesiniz?"],
  ["{A}: Obvykle jsem doma o víkendu. A vy?","{A}: Genelde hafta sonu evdeyim. Ya siz?"],
  [
   "Paní Nováková: Já jsem obvykle doma. A kdy pracujete?",
   "Nováková Hanım: Ben genelde evdeyim. Peki siz ne zaman çalışıyorsunuz?"
  ],
  ["{A}: Pracuji v pondělí, v úterý a ve středu.","{A}: Pazartesi, salı ve çarşamba çalışıyorum."],
  ["Paní Nováková: A ve čtvrtek a v pátek nepracujete?","Nováková Hanım: Peki perşembe ve cuma çalışmıyor musunuz?"],
  [
   "{A}: Ve čtvrtek a v pátek pracuji doma. Někdy pracuji taky v sobotu.",
   "{A}: Perşembe ve cuma evden çalışıyorum. Bazen cumartesi de çalışıyorum."
  ],
  ["Paní Nováková: A v neděli taky pracujete?","Nováková Hanım: Peki pazar günü de çalışıyor musunuz?"],
  [
   "{A}: Ne, v neděli nikdy nepracuji. A co děláte vy?",
   "{A}: Hayır, pazar günü asla çalışmam. Peki siz ne yapıyorsunuz?"
  ],
  ["Paní Nováková: V pondělí a ve středu vždycky kreslím.","Nováková Hanım: Pazartesi ve çarşamba hep resim yaparım."],
  ["{A}: Opravdu? Vy kreslíte obrazy?","{A}: Gerçekten mi? Resim mi yapıyorsunuz?"],
  ["Paní Nováková: Ano. Příští týden kreslím Bobíka!","Nováková Hanım: Evet. Önümüzdeki hafta Bobík'i çiziyorum!"],
  ["{A}: To je hezké! Na shledanou, paní Nováková!","{A}: Ne güzel! Hoşça kalın, Nováková Hanım!"]
 ],
 cq:[
  ["Je dnes pátek?","Bugün cuma mı?",["Ne, dnes je sobota.","Dnes je sobota.","Ne, pátek byl včera."]],
  [
   "Kdy je {A} obvykle doma?",
   "{A} genelde ne zaman evde?",
   ["{A} je obvykle doma o víkendu.","Obvykle je doma o víkendu.","O víkendu."]
  ],
  [
   "Kdy pracuje {A} doma?",
   "{A} ne zaman evden çalışıyor?",
   ["{A} pracuje doma ve čtvrtek a v pátek.","Pracuje doma ve čtvrtek a v pátek.","Ve čtvrtek a v pátek."]
  ],
  [
   "Co dělá paní Nováková v pondělí a ve středu?",
   "Nováková Hanım pazartesi ve çarşamba ne yapıyor?",
   ["Paní Nováková v pondělí a ve středu kreslí.","V pondělí a ve středu kreslí.","Kreslí."]
  ]
 ],
 tf:[
  ["Dnes je pátek.",false,"Bugün cuma."],
  ["{A} v neděli nikdy nepracuje.",true,"{A} pazar günü asla çalışmaz."],
  ["Paní Nováková kreslí v pondělí a ve středu.",true,"Nováková Hanım pazartesi ve çarşamba resim yapıyor."],
  ["Příští týden kreslí paní Nováková kočku.",false,"Nováková Hanım önümüzdeki hafta bir kedi çiziyor."]
 ],
 w:[
  ["Bugün cumartesi.",["Dnes je sobota."]],
  ["Yarın pazar.",["Zítra je neděle."]],
  ["Pazartesi çalışıyorum.",["V pondělí pracuji.","Pracuji v pondělí."]],
  ["Ne zaman evdesiniz?",["Kdy jste doma?"]],
  ["Hafta sonu genelde evdeyim.",["O víkendu jsem obvykle doma.","Obvykle jsem doma o víkendu."]],
  ["Pazar günü asla çalışmam.",["V neděli nikdy nepracuji."]],
  ["Bazen cumartesi de çalışıyorum.",["Někdy pracuji taky v sobotu.","Někdy pracuji v sobotu."]]
 ]
},
{
 day:13,
 t:"Hava: prší, je zima, je teplo · proč? protože",
 lines:[
  ["{A}: Dobré ráno, Jakube! Jaké je počasí?","{A}: Günaydın Jakub! Hava nasıl?"],
  ["Jakub: Dobré ráno! Je mlha a prší.","Jakub: Günaydın! Sis var ve yağmur yağıyor."],
  ["{A}: To zase prší? A je zima?","{A}: Yine mi yağmur yağıyor? Soğuk mu?"],
  [
   "Jakub: Ano, je zima, jenom pět stupňů. Dnes taky běháš?",
   "Jakub: Evet, soğuk, sadece beş derece. Bugün de koşuyor musun?"
  ],
  ["{A}: Ne, dnes neběhám.","{A}: Hayır, bugün koşmuyorum."],
  ["Jakub: A proč neběháš? Déšť je jenom voda!","Jakub: Peki neden koşmuyorsun? Yağmur sadece su!"],
  ["{A}: Protože je zima a fouká vítr.","{A}: Çünkü hava soğuk ve rüzgâr esiyor."],
  ["Jakub: Jaké je počasí v Torontu?","Jakub: Toronto'da hava nasıl?"],
  ["{A}: V Torontu sněží. Je minus deset stupňů.","{A}: Toronto'da kar yağıyor. Eksi on derece."],
  ["Jakub: Minus deset stupňů? Tady je teplo!","Jakub: Eksi on derece mi? Burası sıcak!"],
  ["{A}: Ano, ale svítí slunce. Sníh je krásný!","{A}: Evet ama güneş parlıyor. Kar çok güzel!"],
  ["Jakub: Dáš si horký čaj?","Jakub: Sıcak çay ister misin?"],
  ["{A}: Děkuji, dám si! A kde je můj deštník?","{A}: Teşekkürler, isterim! Peki şemsiyem nerede?"],
  ["Jakub: Nevím, kde je tvůj deštník.","Jakub: Şemsiyen nerede, bilmiyorum."],
  ["{A}: Moment… Tady je, vedle bundy!","{A}: Dur bir dakika… İşte burada, montun yanında!"]
 ],
 cq:[
  ["Jaké je počasí v Praze?","Prag'da hava nasıl?",["V Praze je mlha a prší.","Je mlha a prší.","Prší."]],
  ["Kolik je stupňů v Praze?","Prag'da kaç derece?",["V Praze je pět stupňů.","Je pět stupňů.","Pět stupňů."]],
  [
   "Proč {A} dnes neběhá?",
   "{A} bugün neden koşmuyor?",
   ["{A} neběhá, protože je zima a fouká vítr.","Protože je zima a fouká vítr.","Protože je zima."]
  ],
  [
   "Jaké je počasí v Torontu?",
   "Toronto'da hava nasıl?",
   ["V Torontu sněží.","Sněží a je minus deset stupňů.","Sněží."]
  ]
 ],
 tf:[
  ["V Praze svítí slunce.",false,"Prag'da güneş parlıyor."],
  ["V Torontu je minus deset stupňů.",true,"Toronto'da eksi on derece."],
  ["Jakub neví, kde je deštník.",true,"Jakub şemsiyenin nerede olduğunu bilmiyor."],
  ["Deštník je u dveří.",false,"Şemsiye kapının yanında."]
 ],
 w:[
  ["Hava nasıl?",["Jaké je počasí?"]],
  ["Yağmur yağıyor ve hava soğuk.",["Prší a je zima.","Je zima a prší."]],
  ["Toronto'da kar yağıyor.",["V Torontu sněží."]],
  ["Neden koşmuyorsun?",["Proč neběháš?","Proč dnes neběháš?","A proč neběháš?"]],
  ["Çünkü rüzgâr esiyor.",["Protože fouká vítr."]],
  ["Eksi on derece.",["Je minus deset stupňů.","Minus deset stupňů."]],
  ["Bilmiyorum.",["Nevím."]]
 ]
},
{
 day:14,
 t:"v březnu, v zimě, na jaře · Kdy máte narozeniny?",
 lines:[
  ["Petr: Rok má dvanáct měsíců. Kdy máte narozeniny?","Petr: Bir yıl on iki ay. Doğum gününüz ne zaman?"],
  ["{A}: Narozeniny mám v březnu. A vy?","{A}: Doğum günüm martta. Ya sizinki?"],
  ["Petr: Já mám narozeniny v listopadu.","Petr: Benim doğum günüm kasımda."],
  ["{A}: Listopad je podzim, nebo zima?","{A}: Kasım sonbahar mı, kış mı?"],
  ["Petr: Listopad je ještě podzim.","Petr: Kasım hâlâ sonbahar."],
  ["{A}: V Kanadě v listopadu často sněží.","{A}: Kanada'da kasımda sık sık kar yağar."],
  ["Petr: Jaká je zima v Kanadě?","Petr: Kanada'da kış nasıl?"],
  ["{A}: V zimě je v Kanadě minus dvacet stupňů.","{A}: Kışın Kanada'da eksi yirmi derece olur."],
  ["Petr: Minus dvacet stupňů? To je hodně!","Petr: Eksi yirmi derece mi? Bu çok!"],
  ["{A}: Sněží v prosinci, v lednu a v únoru.","{A}: Aralıkta, ocakta ve şubatta kar yağar."],
  ["Petr: V Praze v zimě sněží jenom někdy.","Petr: Prag'da kışın sadece bazen kar yağar."],
  ["{A}: A kdy je v Praze krásně?","{A}: Peki Prag'da hava ne zaman güzel?"],
  ["Petr: Na jaře a na podzim je krásně.","Petr: İlkbaharda ve sonbaharda hava çok güzel."],
  ["{A}: A jaké je v Praze léto?","{A}: Peki Prag'da yaz nasıl?"],
  [
   "Petr: Léto je červen, červenec a srpen. Máte {g:ráda|rád} léto?",
   "Petr: Yaz haziran, temmuz ve ağustos. Yazı sever misiniz?"
  ],
  ["{A}: Ne, mám {g:ráda|rád} podzim, září a říjen. A vy?","{A}: Hayır, sonbaharı severim: eylül ve ekim. Ya siz?"],
  ["Petr: Já mám rád jaro, duben a květen.","Petr: Ben ilkbaharı severim: nisan ve mayıs."]
 ],
 cq:[
  [
   "Kdy má {A} narozeniny?",
   "{A}'in doğum günü ne zaman?",
   ["{A} má narozeniny v březnu.","Má narozeniny v březnu.","V březnu."]
  ],
  [
   "Kdy má Petr narozeniny?",
   "Petr'in doğum günü ne zaman?",
   ["Petr má narozeniny v listopadu.","Má narozeniny v listopadu.","V listopadu."]
  ],
  [
   "Jaká je zima v Kanadě?",
   "Kanada'da kış nasıl?",
   ["V zimě je v Kanadě minus dvacet stupňů.","Je minus dvacet stupňů.","Minus dvacet stupňů."]
  ],
  ["Co má Petr rád?","Petr neyi sever?",["Petr má rád jaro.","Má rád jaro.","Jaro."]]
 ],
 tf:[
  ["Rok má dvanáct měsíců.",true,"Bir yıl on iki ay."],
  ["Listopad je léto.",false,"Kasım yaz."],
  ["V Praze v zimě často sněží.",false,"Prag'da kışın sık sık kar yağar."],
  ["Léto je červen, červenec a srpen.",true,"Yaz haziran, temmuz ve ağustos."]
 ],
 w:[
  ["Doğum gününüz ne zaman?",["Kdy máte narozeniny?"]],
  ["Doğum günüm martta.",["Narozeniny mám v březnu.","Mám narozeniny v březnu."]],
  ["Bir yıl on iki ay.",["Rok má dvanáct měsíců."]],
  ["Kışın kar yağar.",["V zimě sněží."]],
  ["İlkbaharda hava çok güzel.",["Na jaře je krásně."]],
  ["Yazın hava sıcak.",["V létě je teplo."]],
  ["Sonbaharı severim.",["Mám {g:ráda|rád} podzim."]]
 ]
},
{
 day:15,
 t:"Sayılar 40–100 · to je drahé, to je levné",
 lines:[
  ["Klára: Ahoj, {A5}! Tady je trh na Náplavce.","Klára: Selam {A}! İşte Náplavka pazarı."],
  ["{A}: Ahoj, Kláro! To je hezký trh u řeky.","{A}: Selam Klára! Nehrin kenarında ne güzel bir pazar."],
  ["Klára: Ano, a v sobotu je tady vždycky trh.","Klára: Evet, cumartesileri burada hep pazar var."],
  ["{A}: Pozor, Kláro, kolo!","{A}: Dikkat Klára, bisiklet!"],
  ["Klára: Děkuji! Na Náplavce je hodně kol.","Klára: Teşekkürler! Náplavka'da çok bisiklet var."],
  ["{A}: Kolik stojí kilo jablek?","{A}: Bir kilo elma kaç para?"],
  ["Klára: Kilo jablek stojí padesát korun.","Klára: Bir kilo elma elli kron."],
  ["{A}: To je drahé, ne?","{A}: Pahalı, değil mi?"],
  [
   "Klára: To není drahé, je to levné. V Brně stojí kilo šedesát.",
   "Klára: Pahalı değil, ucuz. Brno'da kilosu altmış."
  ],
  ["{A}: A kolik stojí ten sýr?","{A}: Peki o peynir kaç para?"],
  ["Klára: Kousek stojí čtyřicet korun a celý sýr sto.","Klára: Bir parçası kırk kron, bütün peynir yüz."],
  ["{A}: Ten sýr je dobrý?","{A}: O peynir güzel mi?"],
  ["Klára: Ten sýr je perfektní! To je moje kamarádka.","Klára: O peynir mükemmel! Satıcı benim arkadaşım."],
  ["{A}: Opravdu? Dám si celý sýr!","{A}: Gerçekten mi? Bütün peyniri alıyorum!"],
  ["Klára: To je hodně sýra! Mám dobrý nápad.","Klára: Bu çok peynir! Aklıma iyi bir fikir geldi."],
  ["{A}: Jaký máš nápad?","{A}: Ne fikrin var?"],
  ["Klára: Dáme si sýr a chleba u řeky!","Klára: Nehrin kenarında peynir ekmek yiyelim!"]
 ],
 cq:[
  [
   "Kdy je na Náplavce trh?",
   "Náplavka'da pazar ne zaman?",
   ["Na Náplavce je trh v sobotu.","Trh je v sobotu.","V sobotu."]
  ],
  [
   "Kolik stojí kilo jablek?",
   "Bir kilo elma kaç para?",
   ["Kilo jablek stojí padesát korun.","Stojí padesát korun.","Padesát korun."]
  ],
  ["Kolik stojí celý sýr?","Bütün peynir kaç para?",["Celý sýr stojí sto korun.","Stojí sto korun.","Sto korun."]],
  ["Jaký je ten sýr?","O peynir nasıl?",["Ten sýr je perfektní.","Je perfektní.","Perfektní."]]
 ],
 tf:[
  ["Na Náplavce je trh vždycky v neděli.",false,"Náplavka'da pazar hep pazar günü."],
  ["V Brně stojí kilo jablek šedesát korun.",true,"Brno'da bir kilo elma altmış kron."],
  ["{A} si dá celý sýr.",true,"{A} bütün peyniri alıyor."],
  ["Kilo jablek stojí sto korun.",false,"Bir kilo elma yüz kron."]
 ],
 w:[
  ["Bir kilo kaç para?",["Kolik stojí kilo?"]],
  ["Bir kilo elli kron.",["Kilo stojí padesát korun."]],
  ["Bu pahalı!",["To je drahé!"]],
  ["Bu ucuz.",["To je levné."]],
  ["Bütün peyniri alıyorum.",["Dám si celý sýr."]],
  ["Dikkat, bisiklet!",["Pozor, kolo!"]],
  ["İyi bir fikrim var.",["Mám dobrý nápad."]]
 ]
},
{
 day:16,
 t:"Saat: Kolik je hodin? V kolik? · dopoledne, odpoledne",
 lines:[
  ["Pan Dvořák: Dobré ráno! Víte, kolik je hodin?","Bay Dvořák: Günaydın! Saatin kaç olduğunu biliyor musunuz?"],
  ["{A}: Dobré ráno, pane Dvořáku! Je devět hodin.","{A}: Günaydın Dvořák Bey! Saat dokuz."],
  ["Pan Dvořák: Já jsem tady vždycky přesně v osm.","Bay Dvořák: Ben burada her zaman tam sekizde olurum."],
  ["{A}: Promiňte, metro má dnes zpoždění.","{A}: Özür dilerim, metro bugün rötarlı."],
  ["Pan Dvořák: Dobře, teď máme důležitý projekt.","Bay Dvořák: Peki, şimdi önemli bir projemiz var."],
  ["{A}: V kolik je schůzka?","{A}: Toplantı saat kaçta?"],
  ["Pan Dvořák: Schůzka je v deset, v zasedačce.","Bay Dvořák: Toplantı onda, toplantı odasında."],
  ["{A}: Je na schůzce taky klient?","{A}: Toplantıda müşteri de var mı?"],
  ["Pan Dvořák: Ano, klientka je tady přesně v deset.","Bay Dvořák: Evet, müşteri hanım tam onda burada."],
  ["{A}: A kdy je moje prezentace?","{A}: Peki benim sunumum ne zaman?"],
  ["Pan Dvořák: Prezentace je odpoledne, ve dvě.","Bay Dvořák: Sunum öğleden sonra, saat ikide."],
  ["{A}: To je dobře. Dopoledne mám hodně práce.","{A}: İyi. Öğleden önce çok işim var."],
  ["Pan Dvořák: Máte čas taky ve čtyři?","Bay Dvořák: Saat dörtte de vaktiniz var mı?"],
  ["{A}: Ano, ve čtyři mám čas.","{A}: Evet, dörtte vaktim var."],
  ["Pan Dvořák: Ve čtyři děláme rozpočet. Je to důležité.","Bay Dvořák: Dörtte bütçeyi yapıyoruz. Bu önemli."],
  ["{A}: Dobře, pane Dvořáku. Kolik je teď hodin?","{A}: Tamam, Dvořák Bey. Şimdi saat kaç?"],
  ["Pan Dvořák: Teď je devět hodin a deset minut.","Bay Dvořák: Şimdi saat dokuzu on geçiyor."]
 ],
 cq:[
  ["V kolik je schůzka?","Toplantı saat kaçta?",["Schůzka je v deset.","Je v deset.","V deset."]],
  ["Kde je schůzka?","Toplantı nerede?",["Schůzka je v zasedačce.","Je v zasedačce.","V zasedačce."]],
  ["Kdy je prezentace?","Sunum ne zaman?",["Prezentace je odpoledne ve dvě.","Prezentace je ve dvě.","Ve dvě."]],
  [
   "V kolik je pan Dvořák v práci?",
   "Dvořák Bey saat kaçta işte?",
   ["Pan Dvořák je v práci přesně v osm.","Je v práci v osm.","V osm."]
  ]
 ],
 tf:[
  ["Pan Dvořák je v práci vždycky v osm.",true,"Dvořák Bey her zaman sekizde işte."],
  ["Schůzka je odpoledne.",false,"Toplantı öğleden sonra."],
  ["Prezentace je ve dvě.",true,"Sunum ikide."],
  ["Ve čtyři {A} nemá čas.",false,"{A} dörtte boş değil."]
 ],
 w:[
  ["Saat kaç?",["Kolik je hodin?","Kolik je teď hodin?"]],
  ["Saat dokuz.",["Je devět hodin."]],
  ["Toplantı saat kaçta?",["V kolik je schůzka?"]],
  ["Toplantı onda.",["Schůzka je v deset."]],
  ["Sunum öğleden sonra ikide.",["Prezentace je odpoledne ve dvě.","Prezentace je ve dvě odpoledne."]],
  ["Öğleden sonra vaktiniz var mı?",["Máte čas odpoledne?","Máte odpoledne čas?"]],
  ["Bu proje önemli.",["Ten projekt je důležitý.","Projekt je důležitý."]]
 ]
},
{
 day:17,
 t:"Renkler ve sıfat uyumu: modrý, modrá, modré · Jaký? Jaká?",
 lines:[
  ["Věra: Dobrý den! Vítejte v dílně.","Věra: İyi günler! Atölyeye hoş geldiniz."],
  ["{A}: Dobrý den! Vy tady děláte keramiku?","{A}: İyi günler! Burada seramik mi yapıyorsunuz?"],
  ["Věra: Ano, dělám keramiku každou sobotu.","Věra: Evet, her cumartesi seramik yapıyorum."],
  ["{A}: A co děláme dnes?","{A}: Peki bugün ne yapıyoruz?"],
  ["Věra: Dnes děláme misku nebo vázu.","Věra: Bugün bir kase ya da vazo yapıyoruz."],
  ["{A}: Děláme nejdřív misku, potom vázu?","{A}: Önce kase, sonra vazo mu yapıyoruz?"],
  [
   "Věra: Ano, nejdřív děláme misku z hlíny. Potom je miska v peci.",
   "Věra: Evet, önce kilden bir kase yapıyoruz. Sonra kase fırında."
  ],
  ["{A}: A kdy mám misku doma?","{A}: Peki kase ne zaman evimde olur?"],
  [
   "Věra: Misku máte doma za dva týdny. Jakou barvu chcete?",
   "Věra: Kase iki hafta sonra evinizde. Hangi rengi istersiniz?"
  ],
  ["{A}: Já chci modrou barvu. A vy?","{A}: Ben mavi istiyorum. Ya siz?"],
  ["Věra: Já mám ráda zelenou a žlutou.","Věra: Ben yeşil ve sarıyı severim."],
  ["{A}: Jaká je ta váza?","{A}: O vazo nasıl?"],
  ["Věra: Ta váza je bílá a červená.","Věra: O vazo beyaz ve kırmızı."],
  ["{A}: A jaký je ten hrnek?","{A}: Peki o kupa nasıl?"],
  ["Věra: Ten hrnek je černý. Je pro vás!","Věra: O kupa siyah. Sizin için!"],
  ["{A}: Ten hrnek je pro mě? Děkuji!","{A}: O kupa benim için mi? Teşekkürler!"]
 ],
 cq:[
  [
   "Kdy dělá Věra keramiku?",
   "Věra ne zaman seramik yapıyor?",
   ["Věra dělá keramiku každou sobotu.","Dělá keramiku každou sobotu.","Každou sobotu."]
  ],
  ["Kdy má {A} misku doma?","{A} kaseyi ne zaman evinde olacak?",["{A} má misku doma za dva týdny.","Za dva týdny."]],
  ["Jakou barvu chce {A}?","{A} hangi rengi istiyor?",["{A} chce modrou barvu.","Chce modrou barvu.","Modrou."]],
  ["Jaká je ta váza?","O vazo nasıl?",["Ta váza je bílá a červená.","Je bílá a červená.","Bílá a červená."]]
 ],
 tf:[
  ["Věra dělá keramiku každou neděli.",false,"Věra her pazar seramik yapıyor."],
  ["Miska je potom v peci.",true,"Kase sonra fırında."],
  ["Věra má ráda modrou barvu.",false,"Věra mavi rengi seviyor."],
  ["Ten hrnek je černý.",true,"O kupa siyah."]
 ],
 w:[
  ["Hangi rengi istersiniz?",["Jakou barvu chcete?"]],
  ["Mavi istiyorum.",["Chci modrou barvu.","Chci modrou.","Já chci modrou barvu."]],
  ["O kase yeşil.",["Ta miska je zelená."]],
  ["O vazo beyaz.",["Ta váza je bílá."]],
  ["O kupa siyah.",["Ten hrnek je černý."]],
  ["Önce kase yapıyoruz.",["Nejdřív děláme misku."]],
  ["Her cumartesi seramik yapıyorum.",["Každou sobotu dělám keramiku.","Dělám keramiku každou sobotu."]]
 ]
},
{
 day:18,
 t:"líbí se mi, nelíbí se mi · starý, moderní, zajímavý",
 lines:[
  ["Klára: Ahoj, {A5}! Tohle je Národní galerie.","Klára: Selam {A}! Burası Ulusal Galeri."],
  ["{A}: Ahoj, Kláro! To je velká budova.","{A}: Selam Klára! Ne büyük bir bina."],
  ["Klára: Ano, budova je stará, ale umění je moderní.","Klára: Evet, bina eski ama sanat modern."],
  ["{A}: Kolik stojí vstupenka?","{A}: Giriş bileti kaç para?"],
  ["Klára: Vstupenka stojí sto padesát korun.","Klára: Bilet yüz elli kron."],
  ["{A}: To je drahé! Ale vstupenka je dárek pro tebe.","{A}: Pahalı! Ama bilet sana hediye."],
  ["Klára: Děkuji! Tady je výstava.","Klára: Teşekkürler! İşte sergi burada."],
  ["{A}: Ten obraz je abstraktní a zajímavý.","{A}: Bu resim soyut ve ilginç."],
  ["Klára: Líbí se ti ten obraz?","Klára: Bu resim hoşuna gidiyor mu?"],
  ["{A}: Ano, ten obraz se mi líbí. A tobě?","{A}: Evet, bu resim hoşuma gidiyor. Ya senin?"],
  ["Klára: Ano, líbí se mi. Je to můj oblíbený malíř.","Klára: Evet, hoşuma gidiyor. En sevdiğim ressam."],
  ["{A}: A líbí se ti ta socha?","{A}: Peki o heykel hoşuna gidiyor mu?"],
  ["Klára: Ano, ta socha je moderní a krásná. A tobě?","Klára: Evet, o heykel modern ve güzel. Ya senin?"],
  [
   "{A}: Ne, ta socha se mi nelíbí. Mám {g:ráda|rád} staré obrazy.",
   "{A}: Hayır, o heykel hoşuma gitmiyor. Eski resimleri severim."
  ],
  ["Klára: Dobře, staré umění je příště.","Klára: Tamam, eski sanat gelecek sefere."],
  ["{A}: Děkuji, Kláro! Ta galerie je zajímavá.","{A}: Teşekkürler Klára! Bu galeri çok ilginç."]
 ],
 cq:[
  [
   "Jaká je budova galerie?",
   "Galerinin binası nasıl?",
   ["Budova galerie je velká a stará.","Je velká a stará.","Velká a stará."]
  ],
  [
   "Kolik stojí vstupenka?",
   "Giriş bileti kaç para?",
   ["Vstupenka stojí sto padesát korun.","Stojí sto padesát korun.","Sto padesát korun."]
  ],
  ["Líbí se Kláře ta socha?","Heykel Klára'nın hoşuna gidiyor mu?",["Ano, Kláře se ta socha líbí.","Ano, líbí."]],
  ["Co má {A} {g:ráda|rád}?","{A} neyi seviyor?",["{A} má {g:ráda|rád} staré obrazy.","Staré obrazy."]]
 ],
 tf:[
  ["Budova galerie je moderní.",false,"Galerinin binası modern."],
  ["Vstupenka je dárek pro Kláru.",true,"Bilet Klára için hediye."],
  ["Ta socha se líbí Kláře.",true,"O heykel Klára'nın hoşuna gidiyor."],
  ["Klára má ráda staré obrazy.",false,"Klára eski resimleri seviyor."]
 ],
 w:[
  ["Bu resim hoşuna gidiyor mu?",["Líbí se ti ten obraz?"]],
  ["Evet, hoşuma gidiyor.",["Ano, líbí se mi.","Ano, ten obraz se mi líbí."]],
  ["O heykel hoşuma gitmiyor.",["Ta socha se mi nelíbí."]],
  ["Bina eski.",["Ta budova je stará.","Budova je stará."]],
  ["Bu resim ilginç.",["Ten obraz je zajímavý."]],
  ["Bilet bir hediye.",["Vstupenka je dárek."]],
  ["O benim en sevdiğim ressam.",["Je to můj oblíbený malíř.","To je můj oblíbený malíř."]]
 ]
},
{
 day:19,
 t:"İyelik: váš, jeho, její, náš · Máte sourozence?",
 lines:[
  ["{A}: Tomáši, kdo je to na fotce?","{A}: Tomáš, fotoğraftaki kim?"],
  ["Tomáš: To je moje rodina v Ostravě.","Tomáš: Bu benim ailem, Ostrava'da."],
  ["{A}: A kdo je tohle?","{A}: Peki bu kim?"],
  ["Tomáš: To je moje máma, můj táta a děda.","Tomáš: Bu annem, babam ve dedem."],
  ["{A}: Jak se jmenují váš táta a vaše máma?","{A}: Babanızın ve annenizin adı ne?"],
  ["Tomáš: Jeho jméno je Karel. Její jméno je Jana.","Tomáš: Onun adı Karel. Annemin adı da Jana."],
  ["{A}: A máte sourozence, Tomáši?","{A}: Peki kardeşiniz var mı, Tomáš?"],
  ["Tomáš: Ano, mám starší sestru. A vy?","Tomáš: Evet, bir ablam var. Ya siz?"],
  [
   "{A}: Já mám bratra. Je mladší a bydlí v Torontu.",
   "{A}: Benim bir erkek kardeşim var. Benden küçük ve Toronto'da oturuyor."
  ],
  ["Tomáš: Máte fotku vašeho bratra?","Tomáš: Kardeşinizin fotoğrafı var mı?"],
  ["{A}: Ano, tady je. To je můj bratr a naše babička.","{A}: Evet, işte burada. Bu kardeşim ve büyükannemiz."],
  ["Tomáš: Odkud je vaše babička?","Tomáš: Büyükanneniz nereli?"],
  ["{A}: Babička je z Prahy. V roce šedesát osm jela do Kanady.","{A}: Büyükannem Praglı. 1968'de Kanada'ya gitti."],
  ["Tomáš: Moje sestra má dvě děti, kluka a holku.","Tomáš: Ablamın iki çocuğu var, bir oğlan ve bir kız."],
  ["{A}: To je hezké! Jak se jmenují?","{A}: Ne güzel! Adları ne?"],
  ["Tomáš: Kluk je Adam a holka je Ema.","Tomáš: Oğlan Adam, kız Ema."],
  ["{A}: Vaše rodina je krásná, Tomáši!","{A}: Aileniz çok güzel, Tomáš!"]
 ],
 cq:[
  ["Kde je Tomášova rodina?","Tomáš'ın ailesi nerede?",["Tomášova rodina je v Ostravě.","Je v Ostravě.","V Ostravě."]],
  [
   "Jak se jmenuje Tomášův táta?",
   "Tomáš'ın babasının adı ne?",
   ["Tomášův táta se jmenuje Karel.","Jmenuje se Karel.","Karel."]
  ],
  [
   "Má {A} sourozence?",
   "{A}'in kardeşi var mı?",
   ["Ano, {A} má mladšího bratra.","Ano, má mladšího bratra.","Ano, má bratra."]
  ],
  [
   "Kdy jela babička do Kanady?",
   "Büyükanne Kanada'ya ne zaman gitti?",
   ["Babička jela do Kanady v roce šedesát osm.","V roce šedesát osm."]
  ]
 ],
 tf:[
  ["Tomáš má mladší sestru.",false,"Tomáš'ın küçük bir kız kardeşi var."],
  ["{A} má bratra v Torontu.",true,"{A}'in Toronto'da bir erkek kardeşi var."],
  ["Tomášova sestra má dvě děti.",true,"Tomáš'ın ablasının iki çocuğu var."],
  ["Babička je z Ostravy.",false,"Büyükanne Ostravalı."]
 ],
 w:[
  ["Kardeşiniz var mı?",["Máte sourozence?"]],
  ["Bir erkek kardeşim var.",["Mám bratra.","Já mám bratra."]],
  ["Babanızın adı ne?",["Jak se jmenuje váš táta?"]],
  ["Bu benim annem.",["To je moje máma."]],
  ["Bu bizim büyükannemiz.",["To je naše babička."]],
  ["Ablam benden büyük.",["Moje sestra je starší."]],
  ["Onun adı Karel.",["Jeho jméno je Karel.","Jmenuje se Karel."]]
 ]
},
{
 day:20,
 t:"Kam? jít, jet + do, na · jít ve chodit",
 lines:[
  ["Petr: Dobrý večer! Kam jdete v sobotu?","Petr: İyi akşamlar! Cumartesi nereye gidiyorsunuz?"],
  ["{A}: V sobotu jdu do divadla. A vy?","{A}: Cumartesi tiyatroya gidiyorum. Ya siz?"],
  ["Petr: Já jedu na výlet na chatu.","Petr: Ben kulübeye geziye gidiyorum."],
  ["{A}: Jedete na chatu na kole?","{A}: Kulübeye bisikletle mi gidiyorsunuz?"],
  ["Petr: Ano, jedu na kole. Nejdřív jedu do obchodu.","Petr: Evet, bisikletle gidiyorum. Önce dükkâna gidiyorum."],
  ["{A}: S kým jedete na výlet?","{A}: Geziye kiminle gidiyorsunuz?"],
  [
   "Petr: Jedu na výlet sám. A s kým jdete do divadla?",
   "Petr: Geziye yalnız gidiyorum. Peki siz tiyatroya kiminle gidiyorsunuz?"
  ],
  ["{A}: Jdu do divadla s Jakubem. Jdeme tam spolu.","{A}: Tiyatroya Jakub'la gidiyorum. Oraya birlikte gidiyoruz."],
  ["Petr: Chodíte často do divadla nebo do kina?","Petr: Sık sık tiyatroya ya da sinemaya gider misiniz?"],
  ["{A}: Do kina chodím často, do divadla někdy.","{A}: Sinemaya sık giderim, tiyatroya bazen."],
  ["Petr: A chodíte taky na koncert?","Petr: Peki konsere de gider misiniz?"],
  ["{A}: Ano, chodím na koncert. V Praze je hodně kultury.","{A}: Evet, konsere giderim. Prag'da çok kültür var."],
  ["Petr: A co děláte v neděli?","Petr: Peki pazar günü ne yapıyorsunuz?"],
  ["{A}: V neděli obvykle chodím do knihovny.","{A}: Pazar günü genelde kütüphaneye giderim."],
  ["Petr: Vy chodíte do knihovny? To je zajímavé!","Petr: Kütüphaneye mi gidiyorsunuz? Ne ilginç!"],
  ["{A}: Ano, a potom jdu na procházku a domů.","{A}: Evet, sonra da yürüyüşe ve eve gidiyorum."],
  ["Petr: To je perfektní! Hezký víkend!","Petr: Mükemmel! İyi hafta sonları!"]
 ],
 cq:[
  [
   "Kam jde {A} v sobotu?",
   "{A} cumartesi nereye gidiyor?",
   ["{A} jde v sobotu do divadla.","Jde do divadla.","Do divadla."]
  ],
  ["Kam jede Petr?","Petr nereye gidiyor?",["Petr jede na výlet na chatu.","Jede na chatu.","Na chatu."]],
  ["S kým jde {A} do divadla?","{A} tiyatroya kiminle gidiyor?",["{A} jde do divadla s Jakubem.","S Jakubem."]],
  [
   "Kam chodí {A} v neděli?",
   "{A} pazar günü nereye gidiyor?",
   ["{A} chodí v neděli do knihovny.","Chodí do knihovny.","Do knihovny."]
  ]
 ],
 tf:[
  ["Petr jede na chatu na kole.",true,"Petr kulübeye bisikletle gidiyor."],
  ["Petr jede na výlet s Jakubem.",false,"Petr geziye Jakub'la gidiyor."],
  ["{A} chodí do kina často.",true,"{A} sinemaya sık gidiyor."],
  ["{A} chodí v neděli do posilovny.",false,"{A} pazar günü spor salonuna gidiyor."]
 ],
 w:[
  ["Cumartesi nereye gidiyorsunuz?",["Kam jdete v sobotu?"]],
  ["Tiyatroya gidiyorum.",["Jdu do divadla."]],
  ["Kiminle gidiyorsunuz?",["S kým jdete?"]],
  ["Birlikte gidiyoruz.",["Jdeme spolu."]],
  ["Sinemaya sık giderim.",["Do kina chodím často.","Chodím často do kina.","Často chodím do kina."]],
  ["Geziye yalnız gidiyorum.",["Jedu na výlet {g:sama|sám}."]],
  ["İyi akşamlar!",["Dobrý večer!"]]
 ]
},
{
 day:21,
 t:"Saat: v půl osmé · čtvrt na deset · za pět minut sedm",
 lines:[
  ["{A}: Ahoj, Jakube! Tramvaj má dnes zpoždění.","{A}: Selam Jakub! Tramvay bugün rötarlı."],
  ["Jakub: Ahoj, {A5}! Je za pět minut sedm.","Jakub: Selam {A}! Yediye beş var."],
  ["{A}: To je pozdě! Balet je v sedm, ne?","{A}: Bu geç! Bale yedide, değil mi?"],
  ["Jakub: Ne, balet je v půl osmé. Máme ještě čas.","Jakub: Hayır, bale yedi buçukta. Daha vaktimiz var."],
  ["{A}: To je dobře! Kde je tady šatna?","{A}: İyi! Vestiyer nerede?"],
  ["Jakub: Šatna je tady dole. Já mám kabát taky.","Jakub: Vestiyer aşağıda. Benim de paltom var."],
  ["{A}: Kde je naše místo?","{A}: Yerimiz nerede?"],
  ["Jakub: Naše místo je na balkoně. Je to vysoko.","Jakub: Yerimiz balkonda. Yüksekte."],
  ["{A}: Jaká je naše řada?","{A}: Sıramız hangisi?"],
  ["Jakub: Je to řada pět, místa deset a jedenáct.","Jakub: Beşinci sıra, on ve on bir numaralı koltuklar."],
  ["{A}: V kolik jedeme domů?","{A}: Eve saat kaçta gidiyoruz?"],
  ["Jakub: Tramvaj domů jede ve čtvrt na deset.","Jakub: Eve giden tramvay dokuzu çeyrek geçe."],
  ["{A}: To je dobře. Chodíš často na balet?","{A}: İyi. Baleye sık gider misin?"],
  ["Jakub: Ne, na balet chodím někdy. A ty?","Jakub: Hayır, baleye bazen giderim. Ya sen?"],
  [
   "{A}: Já chodím často do divadla. Ale balet je pro mě nový.",
   "{A}: Ben tiyatroya sık giderim. Ama bale benim için yeni."
  ],
  ["Jakub: Pšt! Je půl osmé a labuť tančí.","Jakub: Şşt! Saat yedi buçuk, kuğu dans ediyor."],
  ["{A}: To je krásné představení!","{A}: Ne güzel bir gösteri!"]
 ],
 cq:[
  ["V kolik je balet?","Bale saat kaçta?",["Balet je v půl osmé.","Je v půl osmé.","V půl osmé."]],
  ["Kde je šatna?","Vestiyer nerede?",["Šatna je dole.","Šatna je tady dole.","Je dole.","Dole."]],
  [
   "Kde je Jakubovo místo?",
   "Jakub'un yeri nerede?",
   ["Jakubovo místo je na balkoně.","Místo je na balkoně.","Je na balkoně.","Na balkoně."]
  ],
  [
   "V kolik jede tramvaj domů?",
   "Eve giden tramvay saat kaçta?",
   ["Tramvaj jede ve čtvrt na deset.","Jede ve čtvrt na deset.","Ve čtvrt na deset."]
  ]
 ],
 tf:[
  ["Tramvaj má zpoždění.",true,"Tramvay rötarlı."],
  ["Balet je v sedm.",false,"Bale yedide."],
  ["Jakubovo místo je dole.",false,"Jakub'un yeri aşağıda."],
  ["Jakub chodí na balet někdy.",true,"Jakub baleye bazen gider."]
 ],
 w:[
  ["Bale yedi buçukta.",["Balet je v půl osmé."]],
  ["Yediye beş var.",["Je za pět minut sedm."]],
  ["Vestiyer nerede?",["Kde je šatna?","Kde je tady šatna?"]],
  ["Yerimiz balkonda.",["Naše místo je na balkoně."]],
  ["Tramvay rötarlı.",["Tramvaj má zpoždění."]],
  ["Geç oldu.",["Je pozdě."]],
  ["Tramvay dokuzu çeyrek geçe kalkıyor.",["Tramvaj jede ve čtvrt na deset."]]
 ]
},
{
 day:22,
 t:"Çoğul: rohlíky, jablka, rajčata · potřebovat",
 lines:[
  ["Věra: Dobrý den! Co dnes potřebujete?","Věra: İyi günler! Bugün neye ihtiyacınız var?"],
  ["{A}: Dobrý den! Potřebuji dva rohlíky a tři rajčata.","{A}: İyi günler! İki simit ve üç domatese ihtiyacım var."],
  [
   "Věra: Rajčata jsou dnes v akci. Chcete taky okurku?",
   "Věra: Domatesler bugün indirimde. Salatalık da ister misiniz?"
  ],
  ["{A}: Ano, jednu okurku, prosím. Máte taky brambory?","{A}: Evet, bir salatalık lütfen. Patates de var mı?"],
  ["Věra: Ano, brambory máme. Chcete jedno kilo?","Věra: Evet, patates var. Bir kilo ister misiniz?"],
  [
   "{A}: Ano, jedno kilo, prosím. Potřebuji ještě rýži a mouku.",
   "{A}: Evet, bir kilo lütfen. Bir de pirinç ve una ihtiyacım var."
  ],
  ["Věra: To je velký seznam! Vaříte pro hodně lidí?","Věra: Büyük bir liste! Çok kişiye mi yemek yapıyorsunuz?"],
  ["{A}: Ano, v sobotu vařím pro šest lidí.","{A}: Evet, cumartesi altı kişiye yemek yapıyorum."],
  ["Věra: Potřebujete taky máslo a šunku?","Věra: Tereyağı ve jambona da ihtiyacınız var mı?"],
  ["{A}: Máslo potřebuji, šunku ne. Kolik stojí pomeranč?","{A}: Tereyağı lazım, jambon değil. Portakal ne kadar?"],
  [
   "Věra: Pomeranč stojí deset korun za kus. Banány jsou v akci.",
   "Věra: Portakalın tanesi on kron. Muzlar indirimde."
  ],
  ["{A}: Dobře, chci dva pomeranče a tři banány.","{A}: Tamam, iki portakal ve üç muz istiyorum."],
  ["Věra: Potřebujete ještě něco?","Věra: Başka bir şeye ihtiyacınız var mı?"],
  ["{A}: Kolik to dělá dohromady?","{A}: Hepsi ne kadar tutuyor?"],
  [
   "Věra: Dohromady to dělá devadesát osm korun. Máte taky tašku?",
   "Věra: Hepsi doksan sekiz kron. Çantanız da var mı?"
  ],
  ["{A}: Ne, tašku nemám. Platím kartou, prosím.","{A}: Hayır, çantam yok. Kartla ödüyorum, lütfen."],
  ["Věra: Děkuji! Hezký víkend!","Věra: Teşekkürler! İyi hafta sonları!"]
 ],
 cq:[
  [
   "Kolik rohlíků potřebuje {A}?",
   "{A} kaç simide ihtiyaç duyuyor?",
   ["{A} potřebuje dva rohlíky.","Potřebuje dva rohlíky.","Dva rohlíky.","Dva."]
  ],
  [
   "Pro kolik lidí vaří {A}?",
   "{A} kaç kişiye yemek yapıyor?",
   ["{A} vaří pro šest lidí.","Vaří pro šest lidí.","Pro šest lidí."]
  ],
  ["Kolik stojí pomeranč?","Portakal ne kadar?",["Pomeranč stojí deset korun.","Stojí deset korun.","Deset korun."]],
  [
   "Kolik to dělá dohromady?",
   "Hepsi ne kadar tutuyor?",
   ["Dohromady to dělá devadesát osm korun.","Devadesát osm korun."]
  ]
 ],
 tf:[
  ["Rajčata jsou dnes v akci.",true,"Domatesler bugün indirimde."],
  ["{A} potřebuje šunku.",false,"{A}'ın jambona ihtiyacı var."],
  ["Pomeranč stojí deset korun za kus.",true,"Portakalın tanesi on kron."],
  ["{A} má tašku.",false,"{A}'ın çantası var."]
 ],
 w:[
  ["Neye ihtiyacınız var?",["Co potřebujete?"]],
  ["İki simide ihtiyacım var.",["Potřebuji dva rohlíky."]],
  ["Domatesler indirimde.",["Rajčata jsou v akci."]],
  ["Hepsi ne kadar tutuyor?",["Kolik to dělá dohromady?","Kolik to dělá?","Dohromady kolik to dělá?"]],
  ["Çantanız var mı?",["Máte tašku?"]],
  ["Hayır, çantam yok.",["Ne, nemám tašku.","Ne, tašku nemám.","Nemám tašku."]],
  ["İyi hafta sonları!",["Hezký víkend!"]]
 ]
},
{
 day:23,
 t:"moct + mastar: můžu, můžete, můžeme",
 lines:[
  [
   "Tomáš: Dobrý večer, {A5}! Tady jsou lístky na filharmonii.",
   "Tomáš: İyi akşamlar {A}! Filarmoni biletleri burada."
  ],
  ["{A}: Dobrý večer, Tomáši! Máte elegantní sako.","{A}: İyi akşamlar Tomáš! Ceketiniz çok şık."],
  [
   "Tomáš: Děkuji! A vy máte {g:krásné šaty|hezké sako}.",
   "Tomáš: Teşekkürler! Sizin de {g:elbiseniz çok güzel|ceketiniz çok güzel}."
  ],
  ["{A}: V kolik je začátek?","{A}: Başlangıç saat kaçta?"],
  ["Tomáš: Začátek je v půl osmé. Máme ještě čas.","Tomáš: Başlangıç yedi buçukta. Daha vaktimiz var."],
  ["{A}: Kdo je dnes skladatel?","{A}: Bugün besteci kim?"],
  [
   "Tomáš: Skladatel je Antonín Dvořák. Dnes je Novosvětská symfonie.",
   "Tomáš: Besteci Antonín Dvořák. Bugün Yeni Dünya Senfonisi var."
  ],
  ["{A}: Líbí se vám klasika?","{A}: Klasik müziği sever misiniz?"],
  ["Tomáš: Ano, klasika se mi líbí. A vám?","Tomáš: Evet, klasik müziği severim. Ya siz?"],
  ["{A}: Klasika se mi taky líbí. Mám {g:ráda|rád} housle.","{A}: Ben de klasik müziği severim. Kemanı severim."],
  ["{A}: To je fantastické! Můžeme teď tleskat?","{A}: Harika! Şimdi alkışlayabilir miyiz?"],
  ["Tomáš: Ne, teď ještě ne. Můžeme tleskat potom.","Tomáš: Hayır, şimdi daha değil. Sonra alkışlayabiliriz."],
  ["{A}: Kdy je přestávka? A kdy je konec?","{A}: Ara ne zaman? Peki bitiş ne zaman?"],
  ["Tomáš: Přestávka je za deset minut. Konec je v deset.","Tomáš: Ara on dakika sonra. Bitiş onda."],
  ["{A}: Můžeme o přestávce jíst chlebíčky?","{A}: Arada sandviç yiyebilir miyiz?"],
  [
   "Tomáš: Ano, chlebíčky jsou mezi oknem a dveřmi. Ale tam čeká hodně lidí.",
   "Tomáš: Evet, sandviçler pencereyle kapının arasında. Ama orada çok insan bekliyor."
  ],
  ["{A}: Dobře, můžeme čekat spolu.","{A}: Tamam, birlikte bekleyebiliriz."]
 ],
 cq:[
  ["V kolik je začátek?","Başlangıç saat kaçta?",["Začátek je v půl osmé.","Je v půl osmé.","V půl osmé."]],
  [
   "Kdo je skladatel?",
   "Besteci kim?",
   ["Skladatel je Antonín Dvořák.","Je to Antonín Dvořák.","Antonín Dvořák.","Dvořák."]
  ],
  ["Kdy je konec?","Bitiş ne zaman?",["Konec je v deset.","Je v deset.","V deset."]],
  [
   "Kde jsou chlebíčky?",
   "Sandviçler nerede?",
   ["Chlebíčky jsou mezi oknem a dveřmi.","Jsou mezi oknem a dveřmi.","Mezi oknem a dveřmi."]
  ]
 ],
 tf:[
  ["Tomáš má elegantní sako.",true,"Tomáš'ın şık bir ceketi var."],
  ["Přestávka je za deset minut.",true,"Ara on dakika sonra."],
  ["Tomáš nemá rád klasiku.",false,"Tomáš klasik müziği sevmiyor."],
  ["Konec je v devět.",false,"Bitiş dokuzda."]
 ],
 w:[
  ["Bilet burada.",["Tady je lístek.","Lístek je tady."]],
  ["Şimdi alkışlayabilir miyiz?",["Můžeme teď tleskat?","Můžeme tleskat teď?"]],
  ["Hayır, şimdi daha değil.",["Ne, teď ještě ne."]],
  ["Senfoniyi beğeniyor musunuz?",["Líbí se vám symfonie?","Líbí se vám ta symfonie?"]],
  ["Evet, harika.",["Ano, je fantastická.","Ano, symfonie je fantastická.","Ano, je to fantastické."]],
  ["Ara on dakika sonra.",["Přestávka je za deset minut."]],
  ["Bekleyebilirim.",["Můžu čekat.","Já můžu čekat."]]
 ]
},
{
 day:24,
 t:"Dönüşlü fiiller: dívat se, těšit se, bát se",
 lines:[
  ["Klára: Ahoj, {A5}! Tady je pasáž Lucerna.","Klára: Selam {A}! Lucerna pasajı burası."],
  ["{A}: Ahoj, Kláro! Co je to nahoře?","{A}: Selam Klára! Yukarıdaki ne?"],
  ["Klára: To je kůň vzhůru nohama, je to socha.","Klára: Baş aşağı bir at, bir heykel."],
  ["{A}: To je bláznivý kůň! Bojíš se koně?","{A}: Ne çılgın bir at! Attan korkuyor musun?"],
  ["Klára: Ne, nebojím se koně. A ty?","Klára: Hayır, attan korkmuyorum. Ya sen?"],
  ["{A}: Já se trochu bojím. Je vzhůru nohama!","{A}: Ben biraz korkuyorum. Baş aşağı!"],
  ["Klára: Pojď, kino je tady a pokladna je vedle.","Klára: Gel, sinema burada, gişe de yanında."],
  ["{A}: Jaký je ten film? Je to český film?","{A}: Film nasıl? Çek filmi mi?"],
  ["Klára: Ano, je to český film s anglickými titulky.","Klára: Evet, İngilizce altyazılı bir Çek filmi."],
  ["{A}: To je dobře. Těšíš se na film?","{A}: İyi. Filmi dört gözle bekliyor musun?"],
  ["Klára: Ano, těším se na film. A ty?","Klára: Evet, filmi dört gözle bekliyorum. Ya sen?"],
  ["{A}: Já se taky těším. Kde je náš sál?","{A}: Ben de dört gözle bekliyorum. Salonumuz nerede?"],
  ["Klára: Sál je nahoře, teď je tam reklama.","Klára: Salon yukarıda, şimdi reklam var."],
  ["{A}: Dáš si popcorn?","{A}: Patlamış mısır ister misin?"],
  ["Klára: Ano, dám si popcorn. Dnes celý den odpočívám!","Klára: Evet, mısır alırım. Bugün bütün gün dinleniyorum!"],
  [
   "{A}: Já dnes taky odpočívám. Dívat se na film je relax.",
   "{A}: Ben de bugün dinleniyorum. Film izlemek rahatlatıcı."
  ],
  ["Klára: Pšt! Teď se díváme.","Klára: Şşt! Şimdi izliyoruz."]
 ],
 cq:[
  [
   "Kde je kůň vzhůru nohama?",
   "Baş aşağı at nerede?",
   ["Kůň je nahoře.","Je nahoře.","Nahoře.","Kůň je v pasáži.","V pasáži."]
  ],
  ["Jaký je ten film?","Film nasıl?",["Je to český film s anglickými titulky.","Je to český film.","Český film."]],
  ["Kde je sál?","Salon nerede?",["Sál je nahoře.","Je nahoře.","Nahoře."]],
  ["Co si dá Klára?","Klára ne alıyor?",["Klára si dá popcorn.","Dá si popcorn.","Popcorn."]]
 ],
 tf:[
  ["Klára se bojí koně.",false,"Klára attan korkuyor."],
  ["Film má anglické titulky.",true,"Filmin İngilizce altyazısı var."],
  ["Pokladna je vedle kina.",true,"Gişe sinemanın yanında."],
  ["Klára dnes celý den pracuje.",false,"Klára bugün bütün gün çalışıyor."]
 ],
 w:[
  ["Filmi dört gözle bekliyor musun?",["Těšíš se na film?"]],
  ["Evet, bekliyorum. Ya sen?",["Ano, těším se. A ty?","Ano, těším se na film. A ty?"]],
  ["Korkuyor musun?",["Bojíš se?"]],
  ["Hayır, korkmuyorum.",["Ne, nebojím se.","Nebojím se."]],
  ["Film izliyoruz.",["Díváme se na film."]],
  ["Bugün bütün gün dinleniyorum.",["Dnes celý den odpočívám.","Dnes odpočívám celý den.","Celý den dnes odpočívám."]],
  ["Gişe nerede?",["Kde je pokladna?"]]
 ]
},
{
 day:25,
 t:"muset: musím, musíš · vstávat, uklízet",
 lines:[
  ["Jakub: Dobré ráno! Je devět hodin, ty ještě spíš?","Jakub: Günaydın! Saat dokuz, hâlâ uyuyor musun?"],
  ["{A}: Ach jo! Ještě deset minut, prosím.","{A}: Off! On dakika daha, lütfen."],
  ["Jakub: Dnes je sobota, je hodně práce!","Jakub: Bugün cumartesi, çok iş var!"],
  ["{A}: Dobře, dobře, vstávám. Co máme na snídani?","{A}: Tamam, tamam, kalkıyorum. Kahvaltıda ne var?"],
  [
   "Jakub: Máme rohlíky, máslo a marmeládu. Dáš si pomerančový džus?",
   "Jakub: Simit, tereyağı ve reçel var. Portakal suyu ister misin?"
  ],
  [
   "{A}: Ano, dám si džus, děkuji. V kolik vstáváš ty?",
   "{A}: Evet, meyve suyu alayım, teşekkürler. Sen kaçta kalkıyorsun?"
  ],
  ["Jakub: V sobotu vstávám v sedm. A ty?","Jakub: Cumartesi yedide kalkarım. Ya sen?"],
  ["{A}: Já vstávám v sobotu v deset!","{A}: Ben cumartesi onda kalkarım!"],
  ["Jakub: Co musíš dnes dělat?","Jakub: Bugün ne yapman lazım?"],
  ["{A}: Musím uklízet a vysávat. A ty?","{A}: Toplamam ve süpürmem lazım. Ya sen?"],
  [
   "Jakub: Já musím nakoupit a umýt nádobí. Prádlo je v pračce.",
   "Jakub: Benim alışveriş yapmam ve bulaşıkları yıkamam lazım. Çamaşır makinede."
  ],
  ["{A}: Dobře, já vysávám i kuchyni.","{A}: Tamam, ben mutfağı da süpürürüm."],
  ["Jakub: A co děláš odpoledne?","Jakub: Peki öğleden sonra ne yapıyorsun?"],
  ["{A}: Odpoledne se musím učit česky.","{A}: Öğleden sonra Çekçe çalışmam lazım."],
  ["Jakub: Ty uklízíš a já vařím. Je to dohoda?","Jakub: Sen topluyorsun, ben yemek yapıyorum. Anlaştık mı?"],
  ["{A}: Ano, je to dohoda!","{A}: Evet, anlaştık!"]
 ],
 cq:[
  [
   "V kolik vstává Jakub v sobotu?",
   "Jakub cumartesi kaçta kalkıyor?",
   ["Jakub vstává v sedm.","Vstává v sedm.","V sedm."]
  ],
  [
   "Co musí dělat Jakub?",
   "Jakub ne yapmalı?",
   ["Jakub musí nakoupit a umýt nádobí.","Musí nakoupit a umýt nádobí.","Nakoupit a umýt nádobí."]
  ],
  ["Kde je prádlo?","Çamaşır nerede?",["Prádlo je v pračce.","Je v pračce.","V pračce."]],
  [
   "Co je na snídani?",
   "Kahvaltıda ne var?",
   ["Na snídani jsou rohlíky, máslo a marmeláda.","Rohlíky, máslo a marmeláda."]
  ]
 ],
 tf:[
  ["{A} vstává v sobotu v deset.",true,"{A} cumartesi onda kalkıyor."],
  ["Jakub dnes vysává.",false,"Jakub bugün süpürüyor."],
  ["Na snídani je marmeláda.",true,"Kahvaltıda reçel var."],
  ["Odpoledne {A} odpočívá.",false,"{A} öğleden sonra dinleniyor."]
 ],
 w:[
  ["Cumartesi kaçta kalkıyorsun?",["V kolik vstáváš v sobotu?","V sobotu v kolik vstáváš?"]],
  ["Toplamam lazım.",["Musím uklízet.","Já musím uklízet."]],
  ["Alışveriş yapmam lazım.",["Musím nakoupit.","Já musím nakoupit."]],
  ["Bugün ne yapman lazım?",["Co musíš dnes dělat?","Co musíš dělat dnes?","Co dnes musíš dělat?"]],
  ["On dakika daha!",["Ještě deset minut!"]],
  ["Bulaşıkları yıkamam lazım.",["Musím umýt nádobí."]],
  ["Anlaştık mı?",["Je to dohoda?"]]
 ]
},
{
 day:26,
 t:"mi, mě: je mi teplo · bolí mě nohy · mám žízeň",
 lines:[
  ["Paní Nováková: Dobrý den, {A5}! Tady je Národní muzeum.","Nováková Hanım: İyi günler {A}! Ulusal Müze burası."],
  ["{A}: Dobrý den, paní Nováková! Je to krásná budova.","{A}: İyi günler Nováková Hanım! Çok güzel bir bina."],
  ["Paní Nováková: Vstupenky jsou tady, já zvu!","Nováková Hanım: Biletler burada, benden!"],
  ["{A}: Děkuji, to je hezké! Máte taky slevu?","{A}: Teşekkürler, çok naziksiniz! İndiriminiz de var mı?"],
  [
   "Paní Nováková: Ano, mám slevu pro seniory. Nahoře je velká kostra.",
   "Nováková Hanım: Evet, yaşlılara indirimim var. Yukarıda büyük bir iskelet var."
  ],
  ["{A}: Opravdu? Jak velká je ta kostra?","{A}: Gerçekten mi? İskelet ne kadar büyük?"],
  ["Paní Nováková: Je to velryba, má dvacet metrů.","Nováková Hanım: Bir balina, yirmi metre."],
  ["{A}: To je velká velryba! Kde je kopule?","{A}: Ne büyük bir balina! Kubbe nerede?"],
  [
   "Paní Nováková: Kopule je nahoře. Jdeme pěšky, nebo výtahem?",
   "Nováková Hanım: Kubbe yukarıda. Yürüyerek mi gidiyoruz, asansörle mi?"
  ],
  ["{A}: Jdeme pěšky, schody jsou hezké.","{A}: Yürüyelim, merdivenler güzel."],
  ["{A}: Je vám teplo, paní Nováková?","{A}: Sıcakladınız mı, Nováková Hanım?"],
  ["Paní Nováková: Ano, je mi teplo. A vám?","Nováková Hanım: Evet, sıcakladım. Ya siz?"],
  ["{A}: Je mi taky teplo. Bolí vás nohy?","{A}: Ben de sıcakladım. Ayaklarınız ağrıyor mu?"],
  [
   "Paní Nováková: Ano, bolí mě nohy. Schody jsou pro mě těžké.",
   "Nováková Hanım: Evet, ayaklarım ağrıyor. Merdivenler bana zor geliyor."
  ],
  ["{A}: Máte taky žízeň? Mám tady vodu.","{A}: Susadınız mı? Bende su var."],
  [
   "Paní Nováková: Ano, mám žízeň, děkuji. Kopule je krásná, že?",
   "Nováková Hanım: Evet, susadım, teşekkürler. Kubbe çok güzel, değil mi?"
  ],
  ["{A}: Ano, je krásná! Domů jdeme výtahem.","{A}: Evet, çok güzel! Eve asansörle iniyoruz."]
 ],
 cq:[
  [
   "Kdo má slevu?",
   "Kimin indirimi var?",
   ["Paní Nováková má slevu.","Paní Nováková má slevu pro seniory.","Paní Nováková."]
  ],
  ["Jak velká je velryba?","Balina ne kadar büyük?",["Velryba má dvacet metrů.","Má dvacet metrů.","Dvacet metrů."]],
  ["Kde je kopule?","Kubbe nerede?",["Kopule je nahoře.","Je nahoře.","Nahoře."]],
  ["Co bolí paní Novákovou?","Nováková Hanım'ın neresi ağrıyor?",["Paní Novákovou bolí nohy.","Nohy."]]
 ],
 tf:[
  ["Paní Nováková má slevu pro seniory.",true,"Nováková Hanım'ın yaşlı indirimi var."],
  ["Velryba má deset metrů.",false,"Balina on metre."],
  ["Do kopule jdou výtahem.",false,"Kubbeye asansörle çıkıyorlar."],
  ["Paní Nováková má žízeň.",true,"Nováková Hanım susamış."]
 ],
 w:[
  ["Sıcakladınız mı?",["Je vám teplo?"]],
  ["Evet, sıcakladım.",["Ano, je mi teplo."]],
  ["Ayaklarım ağrıyor.",["Bolí mě nohy."]],
  ["Susadınız mı?",["Máte žízeň?"]],
  ["Benden!",["Já zvu!"]],
  ["Yürüyerek gidiyoruz.",["Jdeme pěšky."]],
  ["Asansör nerede?",["Kde je výtah?"]]
 ]
},
{
 day:27,
 t:"Yön: rovně, doleva, doprava · přes, podél",
 lines:[
  ["Petr: Dobrý den! Tady je půjčovna kol.","Petr: İyi günler! Bisiklet kiralama yeri burası."],
  ["{A}: Dobrý den! Potřebuji kolo a helmu.","{A}: İyi günler! Bir bisiklete ve kaska ihtiyacım var."],
  ["Petr: Helma je tady. Dnes jedeme na kole do Troji.","Petr: Kask burada. Bugün bisikletle Troja'ya gidiyoruz."],
  ["{A}: Kam jedeme teď?","{A}: Şimdi nereye gidiyoruz?"],
  ["Petr: Jedeme rovně podél řeky a potom doleva.","Petr: Nehir boyunca düz gidip sonra sola dönüyoruz."],
  ["{A}: Je to daleko?","{A}: Uzak mı?"],
  ["Petr: Ne, je to blízko, jenom třicet minut.","Petr: Hayır, yakın, sadece otuz dakika."],
  ["{A}: Jedeme přes most?","{A}: Köprüden geçiyor muyuz?"],
  ["Petr: Ano, jedeme přes most a potom doprava.","Petr: Evet, köprüden geçip sonra sağa dönüyoruz."],
  ["{A}: Co je v Troji?","{A}: Troja'da ne var?"],
  ["Petr: V Troji je zámek a zoo.","Petr: Troja'da bir şato ve hayvanat bahçesi var."],
  ["{A}: Jdeme do zoo, nebo na zámek?","{A}: Hayvanat bahçesine mi gidiyoruz, şatoya mı?"],
  [
   "Petr: Nejdřív jdeme na zámek, potom do zoo. Ale cesta je do kopce.",
   "Petr: Önce şatoya, sonra hayvanat bahçesine. Ama yol yokuş yukarı."
  ],
  ["{A}: Kopec je pro mě těžký.","{A}: Yokuş bana zor geliyor."],
  ["Petr: Nahoře je park. Dáte si tam limonádu?","Petr: Yukarıda bir park var. Orada limonata içer misiniz?"],
  ["{A}: Ano, dám si limonádu. A vy?","{A}: Evet, limonata içerim. Ya siz?"],
  ["Petr: Já si taky dám limonádu. To je perfektní!","Petr: Ben de limonata içerim. Mükemmel!"]
 ],
 cq:[
  ["Kam jedou?","Nereye gidiyorlar?",["Jedou do Troji.","Jedou na kole do Troji.","Do Troji."]],
  ["Je to daleko?","Uzak mı?",["Ne, je to blízko.","Je to blízko.","Ne."]],
  ["Co je v Troji?","Troja'da ne var?",["V Troji je zámek a zoo.","Zámek a zoo."]],
  ["Co si dá Petr?","Petr ne içiyor?",["Petr si dá limonádu.","Dá si limonádu.","Limonádu."]]
 ],
 tf:[
  ["Jedou přes most.",true,"Köprüden geçiyorlar."],
  ["Do Troji je to daleko.",false,"Troja'ya uzak."],
  ["Nejdřív jdou do zoo.",false,"Önce hayvanat bahçesine gidiyorlar."],
  ["Nahoře je park.",true,"Yukarıda bir park var."]
 ],
 w:[
  ["Şimdi nereye gidiyoruz?",["Kam jedeme teď?","Kam teď jedeme?"]],
  ["Düz gidip sonra sola.",["Jedeme rovně a potom doleva.","Rovně a potom doleva."]],
  ["Uzak mı?",["Je to daleko?"]],
  ["Hayır, yakın.",["Ne, je to blízko."]],
  ["Köprüden geçiyoruz.",["Jedeme přes most."]],
  ["Kask burada.",["Helma je tady.","Tady je helma."]],
  ["Bisikletle gidiyoruz.",["Jedeme na kole."]]
 ]
},
{
 day:28,
 t:"hrát: hraju fotbal · hraju na kytaru · rád / ráda + fiil",
 lines:[
  ["Jakub: {A5}, co děláš ve volném čase?","Jakub: {A}, boş zamanında ne yaparsın?"],
  ["{A}: Ve volném čase hraju na klavír. A ty?","{A}: Boş zamanımda piyano çalarım. Ya sen?"],
  ["Jakub: Já rád hraju hokej, ale jenom v zimě.","Jakub: Ben hokey oynamayı severim, ama sadece kışın."],
  ["{A}: Ty hraješ hokej? To je zajímavé!","{A}: Hokey mi oynuyorsun? İlginç!"],
  ["Jakub: Ano, hraju v týmu každý čtvrtek.","Jakub: Evet, her perşembe bir takımda oynuyorum."],
  ["{A}: Díváš se taky na hokej v televizi?","{A}: Televizyonda hokey de izler misin?"],
  ["Jakub: Ano, dnes večer je zápas. Já fandím Spartě!","Jakub: Evet, bu akşam maç var. Ben Sparta'yı tutuyorum!"],
  ["{A}: V kolik je zápas? Můžu se taky dívat?","{A}: Maç saat kaçta? Ben de izleyebilir miyim?"],
  ["Jakub: Zápas je v sedm. Pojď, díváme se spolu!","Jakub: Maç yedide. Gel, birlikte izleyelim!"],
  ["{A}: Já sport moc nemám {g:ráda|rád}. Ale hokej je zajímavý.","{A}: Ben sporu pek sevmem. Ama hokey ilginç."],
  ["Jakub: Zpíváš, když hraješ na klavír?","Jakub: Piyano çalarken şarkı söyler misin?"],
  ["{A}: Ano, když hraju na klavír, {g:ráda|rád} zpívám.","{A}: Evet, piyano çalarken şarkı söylemeyi severim."],
  ["Jakub: To chci někdy vidět!","Jakub: Bunu bir gün görmek istiyorum!"],
  ["{A}: Kdo dnes hraje?","{A}: Bugün kim oynuyor?"],
  ["Jakub: Hraje Sparta a Slavia. Sparta musí vyhrát!","Jakub: Sparta ile Slavia oynuyor. Sparta kazanmalı!"],
  ["{A}: Dobře, dnes taky fandím Spartě!","{A}: Tamam, bugün ben de Sparta'yı tutuyorum!"],
  ["Jakub: To je perfektní! Ty jsi náš člověk.","Jakub: Mükemmel! Sen bizdensin."]
 ],
 cq:[
  ["Co hraje Jakub?","Jakub ne oynuyor?",["Jakub hraje hokej.","Hraje hokej.","Hokej."]],
  [
   "Kdy hraje Jakub hokej?",
   "Jakub ne zaman hokey oynuyor?",
   ["Jakub hraje hokej každý čtvrtek.","Každý čtvrtek.","Ve čtvrtek."]
  ],
  ["V kolik je zápas?","Maç saat kaçta?",["Zápas je v sedm.","Je v sedm.","V sedm."]],
  ["Kdo musí vyhrát?","Kim kazanmalı?",["Sparta musí vyhrát.","Sparta."]]
 ],
 tf:[
  ["Jakub hraje hokej jenom v zimě.",true,"Jakub sadece kışın hokey oynuyor."],
  ["Zápas je v osm.",false,"Maç sekizde."],
  ["{A} hraje na kytaru.",false,"{A} gitar çalıyor."],
  ["{A} zpívá, když hraje na klavír.",true,"{A} piyano çalarken şarkı söylüyor."]
 ],
 w:[
  ["Boş zamanında ne yaparsın?",["Co děláš ve volném čase?"]],
  ["Gitar çalarım.",["Hraju na kytaru.","Já hraju na kytaru."]],
  ["Hokey oynamayı severim.",["{g:Ráda|Rád} hraju hokej.","Hraju {g:ráda|rád} hokej.","Já {g:ráda|rád} hraju hokej."]],
  ["Maçı izliyor musun?",["Díváš se na zápas?"]],
  ["Sparta kazanmalı.",["Sparta musí vyhrát."]],
  ["Şarkı söylemeyi severim.",["{g:Ráda|Rád} zpívám.","Já {g:ráda|rád} zpívám."]],
  ["Bunu görmek istiyorum!",["To chci vidět!"]]
 ]
},
{
 day:29,
 t:"Co vás trápí? · bolí mě… · emir kipi: posaďte se, pijte",
 lines:[
  ["Doktorka: Dobrý den! Posaďte se, prosím.","Doktor: İyi günler! Oturun lütfen."],
  ["{A}: Dobrý den, paní doktorko!","{A}: İyi günler doktor hanım!"],
  ["Doktorka: Co vás trápí?","Doktor: Şikâyetiniz ne?"],
  ["{A}: Je mi špatně a bolí mě v krku.","{A}: Kendimi kötü hissediyorum ve boğazım ağrıyor."],
  ["Doktorka: Od kdy vás bolí v krku?","Doktor: Boğazınız ne zamandan beri ağrıyor?"],
  ["{A}: Bolí mě v krku od neděle. Mám taky kašel.","{A}: Pazardan beri boğazım ağrıyor. Öksürüğüm de var."],
  ["Doktorka: Máte taky horečku?","Doktor: Ateşiniz de var mı?"],
  ["{A}: Ano, mám horečku. Bolí mě taky hlava.","{A}: Evet, ateşim var. Başım da ağrıyor."],
  ["Doktorka: Kolik máte stupňů?","Doktor: Ateşiniz kaç derece?"],
  ["{A}: Mám třicet osm stupňů.","{A}: Otuz sekiz derece."],
  ["Doktorka: Jste {g:nemocná|nemocný}, musíte být tři dny doma.","Doktor: Hastasınız, üç gün evde kalmanız lazım."],
  ["{A}: Tři dny doma? Ale mám hodně práce.","{A}: Üç gün evde mi? Ama çok işim var."],
  ["Doktorka: Teď je důležité být doma. Tady je recept.","Doktor: Şimdi evde olmak önemli. Reçete burada."],
  ["{A}: Děkuji. Je to lék na krk?","{A}: Teşekkürler. Boğaz için ilaç mı?"],
  ["Doktorka: Ano, jedna tableta ráno a jedna večer.","Doktor: Evet, sabah bir tablet, akşam bir tablet."],
  ["{A}: Musím taky hodně pít?","{A}: Çok sıvı içmem de lazım mı?"],
  ["Doktorka: Ano, pijte hodně čaje a vody. Uzdravte se!","Doktor: Evet, bol çay ve su için. Geçmiş olsun!"]
 ],
 cq:[
  [
   "Od kdy je {A} {g:nemocná|nemocný}?",
   "{A} ne zamandan beri hasta?",
   ["{A} je {g:nemocná|nemocný} od neděle.","Od neděle."]
  ],
  [
   "Kolik stupňů má {A}?",
   "{A}'ın ateşi kaç derece?",
   ["{A} má třicet osm stupňů.","Má třicet osm stupňů.","Třicet osm stupňů.","Třicet osm."]
  ],
  [
   "Kolik dní musí být {A} doma?",
   "{A} kaç gün evde kalmalı?",
   ["{A} musí být doma tři dny.","Musí být doma tři dny.","Tři dny."]
  ],
  ["Kdy je tableta?","Tablet ne zaman?",["Ráno a večer.","Jedna ráno a jedna večer.","Tableta je ráno a večer."]]
 ],
 tf:[
  ["{A} má horečku.",true,"{A}'ın ateşi var."],
  ["{A} nemá kašel.",false,"{A}'ın öksürüğü yok."],
  ["{A} musí být doma tři dny.",true,"{A} üç gün evde kalmalı."],
  ["{A} může jít do práce.",false,"{A} işe gidebilir."]
 ],
 w:[
  ["Şikâyetiniz ne?",["Co vás trápí?"]],
  ["Boğazım ağrıyor.",["Bolí mě v krku."]],
  ["Ne zamandan beri?",["Od kdy?"]],
  ["Ateşiniz var mı?",["Máte horečku?"]],
  ["Evet, ateşim var.",["Ano, mám horečku."]],
  ["Başım ağrıyor.",["Bolí mě hlava."]],
  ["Geçmiş olsun!",["Uzdravte se!"]]
 ]
},
{
 day:30,
 t:"Araçla: jedu tramvají, metrem, autobusem · jezdit · nastupovat, vystupovat",
 lines:[
  ["Tomáš: Dobré ráno, {A5}! Tramvaj je dnes plná.","Tomáš: Günaydın {A}! Tramvay bugün dolu."],
  ["{A}: Dobré ráno, Tomáši! Pojďme dozadu, tam je místo.","{A}: Günaydın Tomáš! Arkaya gidelim, orada yer var."],
  ["Tomáš: To je dobrý nápad. Jak jezdíte do práce?","Tomáš: İyi fikir. İşe nasıl gidiyorsunuz?"],
  ["{A}: Obvykle jezdím tramvají. A vy?","{A}: Genelde tramvayla. Ya siz?"],
  ["Tomáš: Já obvykle jezdím metrem. Já auto nemám.","Tomáš: Ben genelde metroyla giderim. Arabam yok."],
  ["{A}: Kde dnes vystupujete?","{A}: Bugün nerede iniyorsunuz?"],
  ["Tomáš: Vystupuji na příští zastávce. A vy?","Tomáš: Sonraki durakta iniyorum. Ya siz?"],
  ["{A}: Já vystupuji taky v Karlíně.","{A}: Ben de Karlín'de iniyorum."],
  ["Tomáš: Pozor, je tady kontrola! Máte tady jízdenku?","Tomáš: Dikkat, kontrol var! Biletiniz var mı?"],
  ["{A}: Ano, mám jízdenku v aplikaci. A vy?","{A}: Evet, biletim uygulamada. Ya siz?"],
  ["Tomáš: Já mám papírovou jízdenku. Ach ne!","Tomáš: Benim kâğıt biletim var. Eyvah!"],
  ["{A}: Co je, Tomáši?","{A}: Ne oldu, Tomáš?"],
  ["Tomáš: Moje jízdenka není označená!","Tomáš: Biletim damgalı değil!"],
  ["{A}: Můžete jízdenku označit teď?","{A}: Bileti şimdi damgalayabilir misiniz?"],
  ["Tomáš: Ne, revizor je tady. Teď mám pokutu.","Tomáš: Hayır, kontrolör burada. Şimdi ceza yedim."],
  ["{A}: Kolik stojí ta pokuta?","{A}: Ceza ne kadar?"],
  ["Tomáš: Nevím, ale je to drahé. Ach jo!","Tomáš: Bilmiyorum, ama pahalı. Off!"]
 ],
 cq:[
  ["Jak jezdí Tomáš do práce?","Tomáš işe nasıl gidiyor?",["Tomáš jezdí do práce metrem.","Jezdí metrem.","Metrem."]],
  [
   "Kde vystupuje Tomáš?",
   "Tomáš nerede iniyor?",
   ["Tomáš vystupuje na příští zastávce.","Na příští zastávce.","V Karlíně."]
  ],
  [
   "Kde má {A} jízdenku?",
   "{A}'ın bileti nerede?",
   ["{A} má jízdenku v aplikaci.","Má jízdenku v aplikaci.","V aplikaci."]
  ],
  [
   "Jakou jízdenku má Tomáš?",
   "Tomáš'ın bileti nasıl?",
   ["Tomáš má papírovou jízdenku.","Papírovou jízdenku.","Papírovou."]
  ]
 ],
 tf:[
  ["Tramvaj je dnes plná.",true,"Tramvay bugün dolu."],
  ["Tomáš má auto.",false,"Tomáš'ın arabası var."],
  ["{A} má jízdenku v aplikaci.",true,"{A}'ın bileti uygulamada."],
  ["Tomášova jízdenka je označená.",false,"Tomáš'ın bileti damgalı."]
 ],
 w:[
  ["İşe nasıl gidiyorsunuz?",["Jak jezdíte do práce?"]],
  ["Tramvayla giderim.",["Jezdím tramvají.","Já jezdím tramvají."]],
  ["Ben metroyla giderim.",["Já jezdím metrem.","Jezdím metrem."]],
  ["Sonraki durakta iniyorum.",["Vystupuji na příští zastávce."]],
  ["Biletiniz var mı?",["Máte jízdenku?"]],
  ["Tramvay dolu.",["Tramvaj je plná."]],
  ["Kontrol var!",["Je tady kontrola!","Kontrola!"]]
 ]
},
{
 day:31,
 t:"Kibar rica: Máte chvilku? Můžete mi pomoct? Chtěla bych…",
 lines:[
  ["{A}: Dobrý den, pane Dvořáku. Máte chvilku?","{A}: İyi günler Dvořák Bey. Bir dakikanız var mı?"],
  ["Pan Dvořák: Ano, mám chvilku. Jak vám můžu pomoct?","Bay Dvořák: Evet, var. Size nasıl yardım edebilirim?"],
  [
   "{A}: Mám formulář pro úřad. Můžete mi pomoct?",
   "{A}: Resmî daire için bir formum var. Bana yardım edebilir misiniz?"
  ],
  [
   "Pan Dvořák: Ano, můžu vám pomoct. Ukažte mi ten formulář.",
   "Bay Dvořák: Evet, yardım edebilirim. Formu bana gösterin."
  ],
  ["{A}: Tady je formulář. Co je zaměstnavatel?","{A}: Form burada. İşveren ne demek?"],
  ["Pan Dvořák: Zaměstnavatel je náš ateliér. To jsme my!","Bay Dvořák: İşveren bizim ofisimiz. O biziz!"],
  ["{A}: Jaká je adresa ateliéru?","{A}: Ofisin adresi ne?"],
  [
   "Pan Dvořák: Adresa je Plzeňská deset, Praha pět. A jaká je vaše adresa?",
   "Bay Dvořák: Adres Plzeňská on, Prag beş. Peki sizin adresiniz ne?"
  ],
  ["{A}: Moje adresa je Mánesova dvacet, Praha dva.","{A}: Adresim Mánesova yirmi, Prag iki."],
  ["Pan Dvořák: Dobře, a máte tady pas?","Bay Dvořák: Tamam, pasaportunuz yanınızda mı?"],
  ["{A}: Ano, tady je můj pas.","{A}: Evet, pasaportum burada."],
  ["Pan Dvořák: Tady musíte podepsat. A datum, prosím.","Bay Dvořák: Burayı imzalamanız lazım. Bir de tarih, lütfen."],
  ["{A}: Kdy je na úřadě otevřeno?","{A}: Daire ne zaman açık?"],
  ["Pan Dvořák: Na úřadě je otevřeno od osmi do pěti.","Bay Dvořák: Daire sekizden beşe kadar açık."],
  ["{A}: {g:Chtěla|Chtěl} bych jít zítra v osm.","{A}: Yarın saat sekizde gitmek isterdim."],
  [
   "Pan Dvořák: Dobře, přesnost je důležitá! Počkejte, prosím, tady je razítko.",
   "Bay Dvořák: Güzel, dakiklik önemli! Bekleyin lütfen, işte mühür."
  ],
  ["{A}: Děkuji moc, pane Dvořáku!","{A}: Çok teşekkürler Dvořák Bey!"]
 ],
 cq:[
  ["Kdo je zaměstnavatel?","İşveren kim?",["Zaměstnavatel je ateliér.","Zaměstnavatel je náš ateliér.","Ateliér."]],
  [
   "Jaká je adresa ateliéru?",
   "Ofisin adresi ne?",
   ["Adresa je Plzeňská deset, Praha pět.","Plzeňská deset, Praha pět.","Plzeňská deset."]
  ],
  [
   "Kdy je na úřadě otevřeno?",
   "Daire ne zaman açık?",
   ["Na úřadě je otevřeno od osmi do pěti.","Je otevřeno od osmi do pěti.","Od osmi do pěti."]
  ],
  ["Co má pan Dvořák?","Dvořák Bey'de ne var?",["Pan Dvořák má razítko.","Má razítko.","Razítko."]]
 ],
 tf:[
  ["Pan Dvořák nemá chvilku.",false,"Dvořák Bey'in vakti yok."],
  ["Zaměstnavatel je ateliér.",true,"İşveren ofis."],
  ["{A} nemá pas.",false,"{A}'ın pasaportu yok."],
  ["Na úřadě je otevřeno od osmi do pěti.",true,"Daire sekizden beşe açık."]
 ],
 w:[
  ["Bir dakikanız var mı?",["Máte chvilku?"]],
  ["Bana yardım edebilir misiniz?",["Můžete mi pomoct?"]],
  ["Adresiniz ne?",["Jaká je vaše adresa?"]],
  ["Pasaportunuz var mı?",["Máte pas?"]],
  ["Bekleyin lütfen.",["Počkejte, prosím."]],
  ["Yarın gitmek isterdim.",["{g:Chtěla|Chtěl} bych jít zítra.","Zítra bych {g:chtěla|chtěl} jít."]],
  ["Pazar günü kapalı.",["V neděli je zavřeno."]]
 ]
},
{
 day:32,
 t:"Geçmiş zaman: byl / byla jsem · dělal / dělala jste?",
 lines:[
  ["Petr: Dobré ráno! Co jste {g:dělala|dělal} o víkendu?","Petr: Günaydın! Hafta sonu ne yaptınız?"],
  ["{A}: O víkendu jsem {g:byla|byl} na vesnici. A vy?","{A}: Hafta sonu köydeydim. Ya siz?"],
  ["Petr: Já jsem byl doma. Hrál jsem na kytaru.","Petr: Ben evdeydim. Gitar çaldım."],
  ["{A}: To je hezké! Hrajete na kytaru často?","{A}: Ne güzel! Sık gitar çalar mısınız?"],
  ["Petr: Ano, hraju každý den. Kde je ta vesnice?","Petr: Evet, her gün çalarım. O köy nerede?"],
  ["{A}: Vesnice je blízko, jenom hodina vlakem.","{A}: Köy yakın, trenle sadece bir saat."],
  ["Petr: {g:Byla|Byl} jste tam {g:sama|sám}?","Petr: Orada yalnız mıydınız?"],
  [
   "{A}: Ne, {g:byla|byl} jsem tam s Jakubem. Byli jsme hosti u jeho babičky.",
   "{A}: Hayır, Jakub'la birlikteydim. Büyükannesinin misafiriydik."
  ],
  ["Petr: Co jste tam jedli?","Petr: Orada ne yediniz?"],
  [
   "{A}: Babička vařila řízek a bramborový salát. Řízek byl nádherný!",
   "{A}: Büyükanne şnitzel ve patates salatası yaptı. Şnitzel harikaydı!"
  ],
  ["Petr: Jak jste {g:jela|jel} domů?","Petr: Eve nasıl döndünüz?"],
  ["{A}: Jeli jsme vlakem. Jakub zapomněl telefon ve vlaku!","{A}: Trenle döndük. Jakub telefonunu trende unuttu!"],
  ["Petr: Ach ne! A co potom?","Petr: Eyvah! Peki sonra?"],
  ["{A}: Průvodčí našel ten telefon.","{A}: Kondüktör telefonu buldu."],
  ["Petr: A dostal Jakub telefon?","Petr: Peki Jakub telefonu geri aldı mı?"],
  ["{A}: Ano, dostal telefon v Praze. Všichni jsme se smáli!","{A}: Evet, telefonu Prag'da aldı. Hepimiz güldük!"],
  ["Petr: To je dobrý konec! Jakub byl velmi šťastný, že?","Petr: Güzel bir son! Jakub çok mutlu olmuştur, değil mi?"]
 ],
 cq:[
  [
   "Kde {g:byla|byl} {A} o víkendu?",
   "{A} hafta sonu neredeydi?",
   ["{A} {g:byla|byl} na vesnici.","{g:Byla|Byl} na vesnici.","Na vesnici."]
  ],
  [
   "Co dělal Petr o víkendu?",
   "Petr hafta sonu ne yaptı?",
   ["Petr byl doma a hrál na kytaru.","Byl doma a hrál na kytaru.","Hrál na kytaru.","Byl doma."]
  ],
  [
   "Co vařila babička?",
   "Büyükanne ne pişirdi?",
   ["Babička vařila řízek a bramborový salát.","Řízek a bramborový salát."]
  ],
  ["Kdo našel telefon?","Telefonu kim buldu?",["Průvodčí našel telefon.","Průvodčí."]]
 ],
 tf:[
  ["Petr byl o víkendu na vesnici.",false,"Petr hafta sonu köydeydi."],
  ["Jakub a {A} byli na vesnici.",true,"Jakub ve {A} köydeydi."],
  ["Jakub zapomněl telefon.",true,"Jakub telefonunu unuttu."],
  ["Jakub nedostal telefon.",false,"Jakub telefonu geri almadı."]
 ],
 w:[
  ["Hafta sonu ne yaptınız? (Petr'e)",["Co jste dělal o víkendu?","Co jste o víkendu dělal?"]],
  ["Köydeydim.",["{g:Byla|Byl} jsem na vesnici."]],
  ["Ben evdeydim.",["Já jsem {g:byla|byl} doma.","{g:Byla|Byl} jsem doma."]],
  ["Treni kaçırdım!",["Vlak mi ujel!"]],
  ["Telefonumu unuttum.",["{g:Zapomněla|Zapomněl} jsem telefon."]],
  ["Hepimiz güldük.",["Všichni jsme se smáli."]],
  ["Şnitzel harikaydı.",["Řízek byl nádherný."]]
 ]
},
{
 day:33,
 t:"Geçmiş zaman 2: běžel / běžela · šel / šla · jel / jela",
 lines:[
  ["Klára: Ahoj, {A5}! Jsi v cíli!","Klára: Selam {A}! Bitirdin!"],
  ["{A}: Ahoj, Kláro! Ano, a mám medaili!","{A}: Selam Klára! Evet, madalyam da var!"],
  ["Klára: Kolik kilometrů jsi {g:běžela|běžel}?","Klára: Kaç kilometre koştun?"],
  ["{A}: {g:Běžela|Běžel} jsem deset kilometrů. A ty?","{A}: On kilometre koştum. Ya sen?"],
  ["Klára: Já jsem běžela půlmaraton, poprvé!","Klára: Ben yarı maraton koştum, ilk kez!"],
  ["{A}: Ty jsi běžela půlmaraton? To je fantastické!","{A}: Yarı maraton mu koştun? Harika!"],
  ["Klára: Ano, dokázala jsem to! Mám velkou radost.","Klára: Evet, başardım! Çok seviniyorum."],
  ["{A}: Běžela jsi rychle, nebo pomalu?","{A}: Hızlı mı koştun, yavaş mı?"],
  ["Klára: Na startu jsem běžela rychle, potom pomalu.","Klára: Başlangıçta hızlı koştum, sonra yavaş."],
  ["{A}: Trénuješ každý den?","{A}: Her gün antrenman yapıyor musun?"],
  ["Klára: Ano, trénuju každé ráno v parku. A ty?","Klára: Evet, her sabah parkta antrenman yapıyorum. Ya sen?"],
  ["{A}: Já trénuju v sobotu a v neděli.","{A}: Ben cumartesi ve pazar antrenman yapıyorum."],
  ["Klára: Jak jsi {g:jela|jel} ráno na start?","Klára: Sabah başlangıca nasıl gittin?"],
  ["{A}: {g:Jela|Jel} jsem tramvají. A ty?","{A}: Tramvayla gittim. Ya sen?"],
  ["Klára: Já jsem šla pěšky, bydlím blízko.","Klára: Ben yürüyerek gittim, yakında oturuyorum."],
  ["{A}: Bolí mě nohy, ale jsem {g:hrdá|hrdý}!","{A}: Bacaklarım ağrıyor, ama gururluyum!"],
  ["Klára: Já jsem taky hrdá! Pojď, jdeme na čaj.","Klára: Ben de gururluyum! Gel, çay içmeye gidelim."]
 ],
 cq:[
  ["Co běžela Klára?","Klára ne koştu?",["Klára běžela půlmaraton.","Běžela půlmaraton.","Půlmaraton."]],
  [
   "Jak běžela Klára na startu?",
   "Klára başlangıçta nasıl koştu?",
   ["Na startu běžela rychle.","Běžela rychle.","Rychle."]
  ],
  [
   "Kdy trénuje Klára?",
   "Klára ne zaman antrenman yapıyor?",
   ["Klára trénuje každé ráno.","Každé ráno v parku.","Každé ráno."]
  ],
  ["Jak šla Klára na start?","Klára başlangıca nasıl gitti?",["Klára šla pěšky.","Šla pěšky.","Pěšky."]]
 ],
 tf:[
  ["{A} nemá medaili.",false,"{A}'ın madalyası yok."],
  ["Klára běžela půlmaraton poprvé.",true,"Klára ilk kez yarı maraton koştu."],
  ["Klára šla na start pěšky.",true,"Klára başlangıca yürüyerek gitti."],
  ["Klára bydlí daleko.",false,"Klára uzakta oturuyor."]
 ],
 w:[
  ["Kaç kilometre koştun? (Klára'ya)",["Kolik kilometrů jsi běžela?"]],
  ["On kilometre koştum.",["{g:Běžela|Běžel} jsem deset kilometrů."]],
  ["Eve nasıl gittin? (Klára'ya)",["Jak jsi jela domů?"]],
  ["Tramvayla gittim.",["{g:Jela|Jel} jsem tramvají."]],
  ["Yürüyerek gittim.",["{g:Šla|Šel} jsem pěšky."]],
  ["Çok seviniyorum.",["Mám velkou radost.","Mám radost."]],
  ["Gururluyum.",["Jsem {g:hrdá|hrdý}."]]
 ]
},
{
 day:34,
 t:"Sayı ve isim: koruna, koruny, korun · yüzler ve bin",
 lines:[
  ["Tomáš: Tady je naše hospoda. Dáte si točené pivo?","Tomáš: İşte bizim birahane. Fıçı bira içer misiniz?"],
  ["{A}: Ano, dám si pivo. A vy?","{A}: Evet, bira alayım. Ya siz?"],
  ["Tomáš: Já si taky dám pivo. Na zdraví!","Tomáš: Ben de bira alayım. Şerefe!"],
  ["{A}: Na zdraví! Co je to na tácku?","{A}: Şerefe! Altlıktaki ne?"],
  ["Tomáš: To jsou čárky. Jedna čárka je jedno pivo.","Tomáš: Bunlar çizgi. Bir çizgi bir bira."],
  ["{A}: To je chytré! Co tady jíte?","{A}: Ne akıllıca! Burada ne yersiniz?"],
  ["Tomáš: Já mám rád utopence a nakládaný hermelín.","Tomáš: Ben turşu sosisi ve marine peyniri severim."],
  ["{A}: Co je utopenec?","{A}: Utopenec ne?"],
  ["Tomáš: Utopenec je klobása s cibulí.","Tomáš: Utopenec soğanlı bir sosis."],
  ["{A}: A co je hermelín?","{A}: Peki hermelín ne?"],
  ["Tomáš: Hermelín je sýr. Podívejte, tady je!","Tomáš: Hermelín bir peynir. Bakın, işte!"],
  ["{A}: Dáte si ještě jedno pivo?","{A}: Bir bira daha içer misiniz?"],
  [
   "Tomáš: Ne, děkuji, mám dvě čárky. Můžeme zaplatit, prosím?",
   "Tomáš: Hayır, teşekkürler, iki çizgim var. Ödeyebilir miyiz lütfen?"
  ],
  ["Číšník: Platíte zvlášť, nebo dohromady?","Garson: Ayrı mı ödüyorsunuz, birlikte mi?"],
  ["{A}: Platíme zvlášť, prosím. Kolik to dělá?","{A}: Ayrı ödüyoruz, lütfen. Ne kadar tutuyor?"],
  [
   "Číšník: Vy máte dvě piva a hermelín. To dělá sto osmdesát korun.",
   "Garson: Sizde iki bira ve bir hermelín var. Yüz seksen kron tutuyor."
  ],
  ["{A}: Tady máte dvě stě korun. Spropitné je pro vás.","{A}: Buyurun iki yüz kron. Bahşiş sizin."]
 ],
 cq:[
  ["Co je jedna čárka?","Bir çizgi ne demek?",["Jedna čárka je jedno pivo.","Jedno pivo."]],
  ["Co je utopenec?","Utopenec ne?",["Utopenec je klobása s cibulí.","Klobása s cibulí.","Je to klobása s cibulí."]],
  ["Platí zvlášť, nebo dohromady?","Ayrı mı ödüyorlar, birlikte mi?",["Platí zvlášť.","Zvlášť."]],
  ["Kolik čárek má Tomáš?","Tomáš'ın kaç çizgisi var?",["Tomáš má dvě čárky.","Má dvě čárky.","Dvě čárky.","Dvě."]]
 ],
 tf:[
  ["Tomáš má rád utopence.",true,"Tomáš turşu sosisi seviyor."],
  ["Hermelín je klobása.",false,"Hermelín bir sosis."],
  ["Platí dohromady.",false,"Birlikte ödüyorlar."],
  ["Tomáš si dá ještě jedno pivo.",false,"Tomáš bir bira daha içiyor."]
 ],
 w:[
  ["Şerefe!",["Na zdraví!"]],
  ["Ayrı mı ödüyorsunuz, birlikte mi?",["Platíte zvlášť, nebo dohromady?"]],
  ["Ayrı ödüyoruz, lütfen.",["Platíme zvlášť, prosím.","Zvlášť, prosím."]],
  ["Ne kadar tutuyor?",["Kolik to dělá?"]],
  ["Üç yüz yirmi kron.",["Tři sta dvacet korun.","To dělá tři sta dvacet korun."]],
  ["Bir bira daha, lütfen.",["Ještě jedno pivo, prosím."]],
  ["Bakın!",["Podívejte!"]]
 ]
},
{
 day:35,
 t:"Gelecek zaman: bude, koupím, pojedeme, upeču",
 lines:[
  ["Klára: Ahoj, {A5}! Máš teď chvilku?","Klára: Selam {A}! Şimdi bir dakikan var mı?"],
  ["{A}: Ahoj, Kláro! Ano, mám chvilku.","{A}: Selam Klára! Evet, var."],
  [
   "Klára: V sobotu bude mámě šedesát. Bude velká oslava!",
   "Klára: Cumartesi annem altmış yaşına giriyor. Büyük bir parti olacak!"
  ],
  ["{A}: To je krásné! Kde bude oslava?","{A}: Ne güzel! Parti nerede olacak?"],
  ["Klára: U nás, na zahradě. Chci tě pozvat!","Klára: Bizde, bahçede. Seni davet etmek istiyorum!"],
  ["{A}: Děkuji, {g:ráda|rád} přijedu!","{A}: Teşekkürler, seve seve gelirim!"],
  ["Klára: Je to překvapení, máma nic neví.","Klára: Bu bir sürpriz, annemin hiçbir şeyden haberi yok."],
  ["{A}: Co jí koupíme?","{A}: Ona ne alacağız?"],
  ["Klára: Koupíme jí kytky. A já upeču dort.","Klára: Ona çiçek alacağız. Ben de pasta pişireceğim."],
  ["{A}: Jaký dort upečeš?","{A}: Nasıl bir pasta pişireceksin?"],
  [
   "Klára: Upeču čokoládový dort. Máma má ráda čokoládu.",
   "Klára: Çikolatalı pasta pişireceğim. Annem çikolatayı sever."
  ],
  ["{A}: Jak tam pojedeme?","{A}: Oraya nasıl gideceğiz?"],
  ["Klára: Pojedeme vlakem v sobotu. Jakub taky pojede.","Klára: Cumartesi trenle gideceğiz. Jakub da gelecek."],
  ["{A}: V kolik je vlak?","{A}: Tren saat kaçta?"],
  ["Klára: Vlak je v půl jedné. Pošlu ti zprávu.","Klára: Tren on iki buçukta. Sana mesaj atarım."],
  ["{A}: Můžu přijet v pátek a pomoct?","{A}: Cuma gelip yardım edebilir miyim?"],
  ["Klára: To nejde, v pátek jsem v práci.","Klára: Olmaz, cuma günü işteyim."]
 ],
 cq:[
  ["Kolik bude mámě?","Anne kaç yaşına girecek?",["Mámě bude šedesát.","Bude jí šedesát.","Šedesát."]],
  ["Kde bude oslava?","Parti nerede olacak?",["Oslava bude na zahradě.","Na zahradě.","U nás, na zahradě."]],
  [
   "Co upeče Klára?",
   "Klára ne pişirecek?",
   ["Klára upeče čokoládový dort.","Upeče čokoládový dort.","Čokoládový dort."]
  ],
  ["V kolik je vlak?","Tren saat kaçta?",["Vlak je v půl jedné.","V půl jedné."]]
 ],
 tf:[
  ["Máma nic neví.",true,"Annenin hiçbir şeyden haberi yok."],
  ["Koupí kytky.",true,"Çiçek alacaklar."],
  ["Pojedou autem.",false,"Arabayla gidecekler."],
  ["{A} může přijet v pátek.",false,"{A} cuma gelebilir."]
 ],
 w:[
  ["Bir dakikan var mı?",["Máš chvilku?"]],
  ["Ne alacağız?",["Co koupíme?"]],
  ["Çiçek alacağız.",["Koupíme kytky."]],
  ["Oraya nasıl gideceğiz?",["Jak tam pojedeme?"]],
  ["Trenle gideceğiz.",["Pojedeme vlakem."]],
  ["Olmaz.",["To nejde."]],
  ["Sana mesaj atarım.",["Pošlu ti zprávu."]]
 ]
},
{
 day:36,
 t:"Gelecek zaman 2: budu + mastar · stavíme, budeme stavět, začali jsme",
 lines:[
  [
   "Tomáš: Zítra budeme prezentovat nový projekt. Máte už obrázky?",
   "Tomáš: Yarın yeni projeyi sunacağız. Resimler hazır mı?"
  ],
  ["{A}: Ano, obrázky mám v počítači.","{A}: Evet, resimler bilgisayarımda."],
  ["Tomáš: To je dobře. Co budeme stavět?","Tomáš: Güzel. Ne inşa edeceğiz?"],
  ["{A}: Budeme stavět bytový dům na Smíchově.","{A}: Smíchov'da bir apartman binası inşa edeceğiz."],
  ["Tomáš: Kolik pater bude mít ten dům?","Tomáš: Binanın kaç katı olacak?"],
  ["{A}: Dům bude mít šest pater.","{A}: Binanın altı katı olacak."],
  ["Tomáš: A jaké byty tam budou?","Tomáš: Peki orada nasıl daireler olacak?"],
  [
   "{A}: Budou tam byty pro rodiny. A taky byty pro jednoho.",
   "{A}: Aileler için daireler olacak. Bir de tek kişilik daireler."
  ],
  ["Tomáš: Co bude na střeše?","Tomáš: Çatıda ne olacak?"],
  ["{A}: Na střeše bude zahrada. Bude tam hodně zeleně.","{A}: Çatıda bir bahçe olacak. Bol yeşillik olacak."],
  ["Tomáš: To je dobrý nápad. Bude tam hodně světla?","Tomáš: İyi fikir. Bol ışık olacak mı?"],
  ["{A}: Ano, všechny byty mají velká okna.","{A}: Evet, bütün dairelerin büyük pencereleri var."],
  ["Tomáš: Kdy začneme stavět?","Tomáš: İnşaata ne zaman başlayacağız?"],
  [
   "{A}: Začneme na jaře. Za dva roky tam budou bydlet lidé.",
   "{A}: İlkbaharda başlayacağız. İki yıl sonra orada insanlar oturacak."
  ],
  [
   "Tomáš: Projekt jsme začali už v zimě. Jste teď {g:spokojená|spokojený}?",
   "Tomáš: Projeye kışın başladık. Şimdi memnun musunuz?"
  ],
  ["{A}: Ano, jsem moc {g:spokojená|spokojený}. A vy?","{A}: Evet, çok memnunum. Ya siz?"],
  ["Tomáš: Já jsem taky spokojený. Usmějte se, bude to dobré!","Tomáš: Ben de memnunum. Gülümseyin, iyi geçecek!"]
 ],
 cq:[
  [
   "Co budou stavět?",
   "Ne inşa edecekler?",
   ["Budou stavět bytový dům.","Bytový dům.","Budou stavět bytový dům na Smíchově."]
  ],
  [
   "Kolik pater bude mít dům?",
   "Binanın kaç katı olacak?",
   ["Dům bude mít šest pater.","Bude mít šest pater.","Šest pater."]
  ],
  ["Co bude na střeše?","Çatıda ne olacak?",["Na střeše bude zahrada.","Bude tam zahrada.","Zahrada."]],
  ["Kdy začnou stavět?","İnşaata ne zaman başlayacaklar?",["Začnou stavět na jaře.","Začnou na jaře.","Na jaře."]]
 ],
 tf:[
  ["Dům bude mít šest pater.",true,"Binanın altı katı olacak."],
  ["Na střeše bude kavárna.",false,"Çatıda bir kafe olacak."],
  ["Byty mají malá okna.",false,"Dairelerin pencereleri küçük."],
  ["Tomáš je spokojený.",true,"Tomáš memnun."]
 ],
 w:[
  ["Ne inşa edeceğiz?",["Co budeme stavět?"]],
  ["Bir apartman binası inşa edeceğiz.",["Budeme stavět bytový dům."]],
  ["Ne zaman başlayacağız?",["Kdy začneme?"]],
  ["İlkbaharda başlayacağız.",["Začneme na jaře."]],
  ["Binanın altı katı olacak.",["Dům bude mít šest pater."]],
  ["Yarın projeyi sunacağım.",["Zítra budu prezentovat projekt.","Budu zítra prezentovat projekt."]],
  ["Memnun musunuz? (Tomáš'a)",["Jste spokojený?"]]
 ]
},
{
 day:37,
 t:"Üç zaman bir arada: byla jsem tu · bydlím · budu bydlet",
 lines:[
  ["Klára: Ahoj, {A5}! Tady je ten byt.","Klára: Selam {A}! İşte o daire."],
  ["{A}: Ahoj, Kláro! To je stará továrna?","{A}: Selam Klára! Bu eski bir fabrika mı?"],
  ["Klára: Ano, je to historická cihlová továrna.","Klára: Evet, tarihî bir tuğla fabrikası."],
  ["{A}: Ty se chceš stěhovat?","{A}: Taşınmak mı istiyorsun?"],
  ["Klára: Ano, budu bydlet blízko centra.","Klára: Evet, merkeze yakın oturacağım."],
  ["{A}: Kolik stojí nájem?","{A}: Kira ne kadar?"],
  ["Klára: Nájem stojí dvacet tisíc měsíčně.","Klára: Kira aylık yirmi bin."],
  ["{A}: To je drahé! Líbí se ti výhled?","{A}: Pahalıymış! Manzarayı beğendin mi?"],
  ["Klára: Ano, moc se mi líbí. Z okna vidím řeku.","Klára: Evet, çok beğendim. Pencereden nehri görüyorum."],
  ["{A}: Je to tady tiché, nebo hlučné?","{A}: Burası sessiz mi, gürültülü mü?"],
  ["Klára: Byt je tichý, ale tramvaj je hlučná.","Klára: Daire sessiz, ama tramvay gürültülü."],
  ["{A}: Je tady garáž, nebo parkování?","{A}: Burada garaj ya da park yeri var mı?"],
  ["Klára: Garáž tu není, ale je tu sklep.","Klára: Garaj yok, ama bodrum var."],
  ["{A}: Už jsi tu byla?","{A}: Daha önce burada bulundun mu?"],
  ["Klára: Ano, byla jsem tu minulý měsíc s majitelem.","Klára: Evet, geçen ay ev sahibiyle buradaydım."],
  ["{A}: Podepíšeš tu smlouvu?","{A}: Sözleşmeyi imzalayacak mısın?"],
  [
   "Klára: Zítra podepíšu smlouvu. Tady chci zůstat!",
   "Klára: Yarın sözleşmeyi imzalayacağım. Burada kalmak istiyorum!"
  ]
 ],
 cq:[
  [
   "Kolik stojí nájem?",
   "Kira ne kadar?",
   ["Nájem stojí dvacet tisíc měsíčně.","Stojí dvacet tisíc měsíčně.","Dvacet tisíc měsíčně."]
  ],
  ["Co vidí Klára z okna?","Klára pencereden ne görüyor?",["Klára vidí z okna řeku.","Vidí řeku.","Řeku."]],
  ["Je byt tichý, nebo hlučný?","Daire sessiz mi, gürültülü mü?",["Byt je tichý.","Je tichý.","Tichý."]],
  [
   "Kdy tu byla Klára?",
   "Klára burada ne zaman bulundu?",
   ["Klára tu byla minulý měsíc.","Byla tu minulý měsíc.","Minulý měsíc."]
  ]
 ],
 tf:[
  ["Byt je ve staré cihlové továrně.",true,"Daire eski bir tuğla fabrikasında."],
  ["Tramvaj je tichá.",false,"Tramvay sessiz."],
  ["V domě je garáž.",false,"Binada garaj var."],
  ["Klára podepíše smlouvu zítra.",true,"Klára sözleşmeyi yarın imzalayacak."]
 ],
 w:[
  ["Kira ne kadar?",["Kolik stojí nájem?"]],
  ["Kira aylık yirmi bin.",["Nájem stojí dvacet tisíc měsíčně."]],
  ["Manzarayı beğendin mi? (Klára'ya)",["Líbí se ti výhled?"]],
  ["Evet, çok beğendim.",["Ano, moc se mi líbí."]],
  [
   "Geçen ay buradaydım.",
   [
    "{g:Byla|Byl} jsem tu minulý měsíc.",
    "{g:Byla|Byl} jsem tady minulý měsíc.",
    "Minulý měsíc jsem tu {g:byla|byl}.",
    "Minulý měsíc jsem tady {g:byla|byl}."
   ]
  ],
  ["Burada oturacağım.",["Budu tady bydlet.","Budu tu bydlet."]],
  ["Daire sessiz, ama tramvay gürültülü.",["Byt je tichý, ale tramvaj je hlučná."]]
 ]
},
{
 day:38,
 t:"Co se vám líbí? · tekrar",
 lines:[
  [
   "Petr: Dobrý večer! Dnes mluví každý pět minut česky.",
   "Petr: İyi akşamlar! Bugün herkes beş dakika Çekçe konuşuyor."
  ],
  ["{A}: Já jsem trochu nervózní. Mám velkou trému.","{A}: Biraz heyecanlıyım. Çok sahne heyecanım var."],
  [
   "Petr: To nic, trému má každý. Teď začněte, prosím.",
   "Petr: Önemli değil, herkesin heyecanı olur. Başlayın lütfen."
  ],
  ["{A}: Jsem z Toronta. Moje babička byla z Prahy.","{A}: Torontoluyum. Büyükannem Praglıydı."],
  ["Petr: To je opravdu hezké.","Petr: Bu gerçekten çok güzel."],
  ["{A}: Doma jsme měli vždycky svíčkovou a bábovku.","{A}: Evde hep svíčková ve bábovka olurdu."],
  ["Petr: Já mám bábovku taky moc rád!","Petr: Ben de bábovkayı çok severim!"],
  ["{A}: Teď bydlím v Praze. Praha je můj domov.","{A}: Şimdi Prag'da oturuyorum. Prag benim yuvam."],
  ["Petr: Co se vám v Praze líbí nejvíc?","Petr: Prag'da en çok neyi beğeniyorsunuz?"],
  ["{A}: Nejvíc se mi líbí Vltava. A vám?","{A}: En çok Vltava'yı beğeniyorum. Ya siz?"],
  [
   "Petr: Mně se nejvíc líbí Petřín. Jezdím tam na kole.",
   "Petr: Ben en çok Petřín'i beğeniyorum. Oraya bisikletle giderim."
  ],
  [
   "{A}: Před měsícem jsem tam {g:byla|byl} poprvé. Je tam krásný výhled!",
   "{A}: Bir ay önce oraya ilk kez gittim. Manzarası çok güzel!"
  ],
  ["Petr: To bylo perfektní! Gratuluji, je to úspěch.","Petr: Mükemmeldi! Tebrikler, bu bir başarı."],
  ["{A}: Děkuji! {g:Měla|Měl} jsem nějaké chyby?","{A}: Teşekkürler! Hiç hatam var mıydı?"],
  ["Petr: Jenom jednu chybu. Ale to nic!","Petr: Sadece bir tane. Ama önemli değil!"],
  ["{A}: Budu se učit dál. Slovník mám vždycky v tašce.","{A}: Öğrenmeye devam edeceğim. Sözlüğüm hep çantamda."],
  ["Petr: Přesně tak! A tady je váš diplom.","Petr: Aynen öyle! İşte diplomanız."]
 ],
 cq:[
  ["Odkud je {A}?","{A} nereli?",["{A} je z Toronta.","Je z Toronta.","Z Toronta."]],
  ["Co se líbí Petrovi nejvíc?","Petr en çok neyi beğeniyor?",["Petrovi se nejvíc líbí Petřín.","Petřín."]],
  [
   "Jak jezdí Petr na Petřín?",
   "Petr Petřín'e nasıl gidiyor?",
   ["Petr jezdí na Petřín na kole.","Jezdí na kole.","Na kole."]
  ],
  ["Co dostane {A}?","{A} ne alıyor?",["{A} dostane diplom.","Dostane diplom.","Diplom."]]
 ],
 tf:[
  ["{A} je trochu nervózní.",true,"{A} biraz heyecanlı."],
  ["Petr nemá rád bábovku.",false,"Petr bábovkayı sevmiyor."],
  ["Petr jezdí na Petřín autem.",false,"Petr Petřín'e arabayla gidiyor."],
  ["Slovník má {A} vždycky v tašce.",true,"{A} sözlüğü hep çantasında taşıyor."]
 ],
 w:[
  ["Prag'da en çok neyi beğeniyorsunuz?",["Co se vám v Praze líbí nejvíc?","Co se vám nejvíc líbí v Praze?"]],
  ["En çok Vltava'yı beğeniyorum.",["Nejvíc se mi líbí Vltava.","Vltava se mi líbí nejvíc."]],
  ["Biraz heyecanlıyım.",["Jsem trochu nervózní."]],
  ["Önemli değil!",["To nic!"]],
  ["Hatalarımı düzeltebilir misiniz?",["Můžete mi opravit chyby?"]],
  ["Öğrenmeye devam edeceğim.",["Budu se učit dál."]],
  ["Aynen öyle!",["Přesně tak!"]]
 ]
}
];
/* ders adları (17-akis.js: KURS.dersAd); İngilizceleri 05-en-dersler.js'de UI_DIL.en'e eklenir */
const DERS_AD={
1:"Yeni komşu",
2:"Ofiste ilk gün",
3:"Yeni ev",
4:"Çekçe kursu",
5:"Bakkalda: 1–10",
6:"Kafede",
7:"Metroda",
8:"Garda: Klára",
9:"Kutular",
10:"Spor salonunda: yoga",
11:"Akşam yemeği",
12:"Haftanın günleri",
13:"Hava ve koşu",
14:"Aylar ve mevsimler",
15:"Náplavka pazarı",
16:"Saat onda toplantı",
17:"Seramik atölyesi",
18:"Galeride",
19:"Aile fotoğrafları",
20:"Hafta sonu planı",
21:"Ulusal Tiyatro'da",
22:"Alışveriş listesi",
23:"Rudolfinum'da konser",
24:"Sinemada",
25:"Cumartesi sabahı",
26:"Müzede",
27:"Bisikletle Troja'ya",
28:"Boş zaman",
29:"Doktorda",
30:"Tramvayla Karlín'e",
31:"Form",
32:"Hafta sonu ne yaptınız?",
33:"Koşu yarışı",
34:"Birahanede",
35:"Doğum günü planı",
36:"Sunuma hazırlık",
37:"Klára'ya ev",
38:"Benim Prag'ım"
};
