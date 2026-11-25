/* Dinleme: konuşan kadro (KADRO), ana karakterin sesi (HERO_V) ve her dersin dinlemesi (DINLE: lines [konuşan, Çekçe,
   Türkçe], konuşan 0 = ana karakter; q: [soru, seçenekler], ilk seçenek doğru cevap).
   scripts/donustur.rb ile icerik/mufredat.json'dan üretildi; elle düzenleme. */
const KADRO={
jakub:{
 name:"Jakub",
 role:"Ev arkadaşı",
 czr:"spolubydlící",
 age:34,
 job:"Yazılımcı, çoğu gün evden çalışıyor",
 about:"Brnolu, Klára'nın abisi. Sakin ve şakacı. Yemek yapmayı çok sever, her cumartesi svíčková pişirir; ama anahtarlarını hep bir yerde unutur.",
 likes:"Yemek yapmak, bira, futbol",
 style:"Kısa ve rahat cümleler; \"ty\" ile konuşur.",
 cz:{
  job:"Programátor, většinou pracuje doma",
  about:"Je z Brna a je to bratr Kláry. Je klidný a vtipný. Moc rád vaří, každou sobotu dělá svíčkovou, ale pořád někde zapomíná klíče.",
  likes:"Vaření, pivo, fotbal",
  style:"Krátké a klidné věty; říká „ty“."
 },
 v:{m:true,p:0.5,r:0.92,mp:0.9}
},
klara:{
 name:"Klára",
 role:"Jakub'un kız kardeşi",
 czr:"Jakubova sestra",
 age:27,
 job:"Brno'da grafik tasarımcı",
 about:"Çok hızlı konuşur ve modern sanatı sever. Vejetaryen. Kedisi Micka şişman ve tembel, ama Klára onu çok sever.",
 likes:"Galeriler, kediler, sürprizler",
 style:"Hızlı ve neşeli; \"ty\" der.",
 cz:{
  job:"Grafička v Brně",
  about:"Mluví velmi rychle a má ráda moderní umění. Je vegetariánka. Její kočka Micka je tlustá a líná, ale Klára ji má moc ráda.",
  likes:"Galerie, kočky, překvapení",
  style:"Rychle a vesele; říká „ty“."
 },
 v:{p:1.35,r:1.12,vi:1}
},
novakova:{
 name:"Paní Nováková",
 label:"Paní Nováková",
 short:"Nováková",
 role:"Alt kat komşusu",
 czr:"sousedka zdola",
 age:72,
 job:"Emekli öğretmen",
 about:"Çekçe onun hayatı, bu yüzden her hatayı düzeltir. Yaşlı köpeği Bobík rohlík çalar. Merdivenleri herkesten hızlı çıkar.",
 likes:"Müzeler, bábovka, Bobík'le yürüyüş",
 style:"Hep kibar; \"vy\" ve \"paní / pane\" der.",
 cz:{
  job:"Učitelka v důchodu",
  about:"Čeština je její život, a proto opravuje každou chybu. Má starého psa Bobíka, který krade rohlíky. Do schodů chodí rychleji než všichni.",
  likes:"Muzea, bábovka, procházky s Bobíkem",
  style:"Vždycky zdvořile, říká „vy“ a „paní“ / „pane“."
 },
 v:{p:0.8,r:0.86,vi:0}
},
vera:{
 name:"Věra",
 role:"Bakkalın kasiyeri",
 czr:"pokladní v potravinách",
 age:56,
 job:"Köşedeki bakkalda çalışıyor",
 about:"Sokaktaki herkesi tanır, kimin ne aldığını bilir. Her cumartesi seramik yapar. Torunu küçük bir kasırga.",
 likes:"Seramik, torunu, güzel ekmek",
 style:"Samimi ama kibar; \"vy\" der.",
 cz:{
  job:"Prodává v potravinách na rohu",
  about:"Zná všechny v ulici a ví, co kdo kupuje. Každou sobotu dělá keramiku. Její vnučka je malý tajfun.",
  likes:"Keramika, vnučka, dobrý chleba",
  style:"Přátelsky a zdvořile, říká „vy“."
 },
 v:{p:0.95,r:0.98,vi:1}
},
tomas:{
 name:"Tomáš",
 role:"Ofisteki iş arkadaşı",
 czr:"kolega z ateliéru",
 age:29,
 job:"Mimar, maket yapar",
 about:"Ostravalı ve Ostrava birasının en iyisi olduğunu düşünür. Çok kahve içer, spor salonunda bile. Konser bileti bulur ama bölümler arasında alkışlar.",
 likes:"Kahve, maketler, cuma akşamı birahane",
 style:"Neşeli ve esprili; \"vy\" der.",
 cz:{
  job:"Architekt, dělá makety",
  about:"Je z Ostravy a myslí si, že ostravské pivo je nejlepší. Pije moc kafe, i ve fitku. Sežene lístky na koncert, ale tleská mezi větami.",
  likes:"Kafe, makety, hospoda v pátek",
  style:"Vesele a s vtipem; říká „vy“."
 },
 v:{m:true,p:0.64,r:1.08,mp:1.12}
},
petr:{
 name:"Petr",
 role:"Çekçe öğretmeni",
 czr:"učitel češtiny",
 age:40,
 job:"Karlovo náměstí'de yabancılara Çekçe kursu veriyor",
 about:"Her yere bisikletle gider, yağmurda bile; bu yüzden hep ıslaktır. Gitar çalar ama şarkı söylemez. Onun için her şey \"perfektní!\"",
 likes:"Bisiklet, gitar, yağmur",
 style:"Sabırlı ve açık; öğrencilerine hep \"vy\" der.",
 cz:{
  job:"Učí kurz češtiny pro cizince na Karlově náměstí",
  about:"Jezdí všude na kole, i v dešti, a proto je pořád mokrý. Hraje na kytaru, ale nezpívá. Všechno je pro něj „perfektní!“",
  likes:"Kolo, kytara, déšť",
  style:"Trpělivě a jasně; studentům vždycky říká „vy“."
 },
 v:{m:true,p:0.56,r:1,mp:1}
},
dvorak:{
 name:"Pan Dvořák",
 label:"Pan Dvořák",
 short:"Dvořák",
 role:"Ofisin şefi",
 czr:"šéf ateliéru",
 age:55,
 job:"Mimar ve ofisin sahibi",
 about:"Sert ama iyi biri. Her gün sekizde işte olur, geç kalanı sevmez. İnsanlar onu besteci Dvořák'la karıştırır.",
 likes:"Dakiklik, çay, iyi bir proje",
 style:"Kısa ve resmi; hep \"vy\".",
 cz:{
  job:"Architekt a majitel ateliéru",
  about:"Je přísný, ale hodný. Je v práci každý den v osm a nemá rád pozdní příchody. Lidé si ho pletou se skladatelem Dvořákem.",
  likes:"Přesnost, čaj, dobrý projekt",
  style:"Krátce a formálně, vždycky „vy“."
 },
 v:{m:true,p:0.44,r:0.88,mp:0.78}
},
cisnik:{
 name:"Číšník",
 role:"Kafede garson",
 czr:"číšník v kavárně",
 age:25,
 job:"Vinohrady'de küçük bir kafede çalışıyor",
 about:"Genç ve şakacı. Akçaağaç şurubu yok ama medovník önerir.",
 likes:"Kahve, medovník",
 style:"Kibar: \"Co si dáte?\"",
 cz:{
  job:"Pracuje v malé kavárně na Vinohradech",
  about:"Je mladý a rád žertuje. Javorový sirup nemá, ale doporučí medovník.",
  likes:"Káva, medovník",
  style:"Zdvořile: „Co si dáte?“"
 },
 v:{m:true,p:0.6,r:1.02,mp:0.95}
},
doktorka:{
 name:"Doktorka",
 role:"Pratisyen hekim",
 czr:"praktická lékařka",
 age:50,
 job:"Vinohrady'de muayenehanesi var",
 about:"Sakin ve pratik. Gerekmedikçe antibiyotik vermez. Ballı çay ve dinlenme önerir.",
 likes:"Net cevaplar, sağlıklı hastalar",
 style:"Resmi ve kısa: \"Posaďte se. Co vás trápí?\"",
 cz:{
  job:"Má ordinaci na Vinohradech",
  about:"Je klidná a praktická. Antibiotika nedává, když nejsou potřeba. Doporučí čaj s medem a odpočinek.",
  likes:"Jasné odpovědi, zdraví pacienti",
  style:"Formálně a krátce: „Posaďte se. Co vás trápí?“"
 },
 v:{p:1.0,r:0.95,vi:0}
},
klientka:{
 name:"Klientka",
 role:"Ofisin müşterisi",
 czr:"klientka ateliéru",
 age:45,
 job:"Yatırımcı, Karlín'de bir apartman yaptırıyor",
 about:"Ne istediğini çok iyi bilir: yeşillik, otopark ve makul bir fiyat. Kibar ama her şeyi sorar.",
 likes:"Tarihî binalar, çatı bahçeleri",
 style:"Resmi; hep \"vy\".",
 cz:{
  job:"Investorka, staví bytový dům v Karlíně",
  about:"Ví přesně, co chce: zeleň, parkování a rozumnou cenu. Je zdvořilá, ale ptá se na všechno.",
  likes:"Historické budovy, zahrady na střeše",
  style:"Formálně, vždycky „vy“."
 },
 v:{p:1.15,r:1,vi:1}
}
};
const HERO_V=HERO.g==='m'?{m:true,p:.6,r:1,mp:1.05}:{p:1.08,r:1,vi:0};
const DINLE=[
{
 id:"g1",
 day:1,
 sec:30,
 title:"Paní Nováková",
 ttr:"Nováková Hanım",
 scene:"Nováková Hanım kendini, köpeğini ve yeni komşusunu anlatıyor.",
 lines:[
  ["novakova","Dobrý den! Jmenuji se Nováková.","İyi günler! Benim adım Nováková."],
  ["novakova","Jsem z Prahy a bydlím dole.","Praglıyım ve aşağıda oturuyorum."],
  ["novakova","Můj pes se jmenuje Bobík.","Köpeğimin adı Bobík."],
  ["novakova","Nahoře bydlí {g:moje nová sousedka|můj nový soused}.","Yukarıda yeni komşum oturuyor."],
  ["novakova","Jmenuje se {A} a je z Kanady.","Adı {A}, Kanadalı."],
  ["novakova","{A} mluví trochu česky.","{A} biraz Çekçe konuşuyor."]
 ],
 words:[
  ["jmenuji se","benim adım …"],
  ["jsem z…","… -lıyım"],
  ["nahoře, dole","yukarıda, aşağıda"],
  ["soused / sousedka","komşu"],
  ["pes","köpek"],
  ["můj / moje","benim"]
 ],
 q:[
  ["Nováková Hanım nerede oturuyor?",["Dole.","Nahoře.","Z Kanady."]],
  ["Köpeğin adı ne?",["Bobík","Nováková","{A}"]],
  ["Yeni komşu nereli?",["Z Kanady.","Z Prahy.","Dole."]]
 ]
},
{
 id:"g2",
 day:2,
 sec:30,
 title:"Jmenuji se Tomáš",
 ttr:"Benim adım Tomáš",
 scene:"Tomáš kendini, işini ve yeni iş arkadaşını anlatıyor.",
 lines:[
  ["tomas","Jmenuji se Tomáš a jsem z Prahy.","Benim adım Tomáš, Praglıyım."],
  ["tomas","Jsem architekt, ale dělám makety.","Mimarım ama maket yapıyorum."],
  ["tomas","Pracuji v ateliéru. Pan Dvořák je můj šéf.","Ofiste çalışıyorum. Dvořák Bey benim şefim."],
  ["tomas","V ateliéru je {g:nová kolegyně|nový kolega}.","Ofiste yeni bir iş arkadaşı var."],
  ["tomas","Jmenuje se {A} a je z Kanady.","Adı {A}, Kanadalı."],
  ["tomas","{g:Ona|On} je taky {g:architektka|architekt}. My jsme kolegové.","O da mimar. Biz iş arkadaşıyız."]
 ],
 words:[
  ["architekt / architektka","mimar"],
  ["pracuji v…","… -de çalışıyorum"],
  ["maketa","maket"],
  ["šéf","şef"],
  ["kolega / kolegyně","iş arkadaşı"],
  ["taky","de, da"]
 ],
 q:[
  ["Tomáš ne yapıyor?",["Dělá makety.","Je šéf.","Bydlí nahoře."]],
  ["Şef kim?",["Pan Dvořák.","Tomáš.","{A}."]],
  ["Tomáš nereli?",["Z Prahy.","Z Kanady.","Z ateliéru."]]
 ]
},
{
 id:"g3",
 day:3,
 sec:30,
 title:"Jmenuji se Jakub",
 ttr:"Benim adım Jakub",
 scene:"Jakub evini ve yeni ev arkadaşını anlatıyor.",
 lines:[
  ["jakub","Ahoj! Jmenuji se Jakub a bydlím tady.","Merhaba! Benim adım Jakub, burada oturuyorum."],
  ["jakub","Můj byt je velký a hezký.","Dairem büyük ve güzel."],
  ["jakub","Kuchyně je malá, ale hezká.","Mutfak küçük ama güzel."],
  ["jakub","Můj pokoj je malý, ale okno je velké.","Odam küçük ama penceresi büyük."],
  ["jakub","Ložnice je velká a postel je nová.","Yatak odası büyük, yatak da yeni."],
  ["jakub","Tady bydlí taky {A}. {g:Ona|On} je z Kanady.","{A} da burada oturuyor. O Kanadalı."]
 ],
 words:[
  ["byt","daire"],
  ["kuchyně","mutfak"],
  ["pokoj","oda"],
  ["ložnice","yatak odası"],
  ["postel","yatak"],
  ["velký, malý","büyük, küçük"]
 ],
 q:[
  ["Mutfak nasıl?",["Malá, ale hezká.","Velká.","Nová."]],
  ["Jakub'un odası nasıl?",["Malý, ale okno je velké.","Velký a hezký.","Nový."]],
  ["Burada başka kim oturuyor?",["{A}.","Paní Nováková.","Tomáš."]]
 ]
},
{
 id:"g4",
 day:4,
 sec:35,
 title:"Jmenuji se Petr",
 ttr:"Benim adım Petr",
 scene:"Öğretmen Petr kendi gününü ve yeni öğrencisini anlatıyor.",
 lines:[
  ["petr","Dobré ráno! Jmenuji se Petr a jsem učitel.","Günaydın! Benim adım Petr, öğretmenim."],
  ["petr","Můj kurz je každý den ráno.","Kursum her gün sabah."],
  ["petr","Ráno čtu a večer poslouchám hudbu.","Sabah okuyorum, akşam müzik dinliyorum."],
  ["petr","{A} je {g:moje studentka|můj student}.","{A} benim öğrencim."],
  ["petr","{g:Ona|On} ráno běhá v parku. Večer cvičí doma.","Sabah parkta koşuyor. Akşam evde spor yapıyor."],
  ["petr","{A} mluví česky každý den. To je hezké!","{A} her gün Çekçe konuşuyor. Bu güzel!"]
 ],
 words:[
  ["učitel / učitelka","öğretmen"],
  ["kurz","kurs"],
  ["student / studentka","öğrenci"],
  ["v parku","parkta"],
  ["doma","evde"],
  ["hudba","müzik"]
 ],
 q:[
  ["{A} sabah ne yapıyor?",["Běhá v parku.","Čte.","Cvičí doma."]],
  ["Petr akşam ne yapıyor?",["Poslouchá hudbu.","Běhá.","Kreslí."]],
  ["Kurs ne zaman?",["Každý den ráno.","Večer.","Doma."]]
 ]
},
{
 id:"g5",
 day:5,
 sec:35,
 title:"Jmenuji se Věra",
 ttr:"Benim adım Věra",
 scene:"Kasiyer Věra dükkânını ve bir müşterisini anlatıyor.",
 lines:[
  ["vera","Dobrý den! Jmenuji se Věra.","İyi günler! Benim adım Věra."],
  ["vera","Máme chleba, rohlíky, vejce a jablka.","Ekmek, rohlík, yumurta ve elma var."],
  ["vera","Ale sýr nemáme. Promiňte!","Ama peynirimiz yok. Kusura bakmayın!"],
  ["vera","Rohlík stojí tři koruny a jablko pět korun.","Rohlík üç kron, elma beş kron."],
  ["vera","Jedno vejce stojí šest korun.","Bir yumurta altı kron."],
  [
   "vera",
   "Večer tady je {A}. Je z Kanady a mluví trochu česky.",
   "Akşam {A} geliyor. Kanadalı, biraz Çekçe konuşuyor."
  ]
 ],
 words:[["koruna","kron"],["chleba","ekmek"],["rohlík","rohlík"],["sýr","peynir"],["vejce","yumurta"],["jablko","elma"]],
 q:[
  ["Rohlík kaç kron?",["Tři koruny.","Pět korun.","Šest korun."]],
  ["Ne yok?",["Sýr.","Chleba.","Vejce."]],
  ["Bir yumurta kaç kron?",["Šest korun.","Tři koruny.","Deset korun."]]
 ]
},
{
 id:"g6",
 day:6,
 sec:30,
 title:"V kavárně",
 ttr:"Kafede",
 scene:"Garson kafeyi ve her gün gelen bir müşteriyi anlatıyor.",
 lines:[
  ["cisnik","Dobrý den! Pracuji tady v kavárně.","İyi günler! Burada, kafede çalışıyorum."],
  ["cisnik","Máme kávu, čaj, vodu a dort.","Kahve, çay, su ve pasta var."],
  ["cisnik","Dort máme jenom jeden, ale je dobrý.","Sadece bir çeşit pastamız var ama lezzetli."],
  ["cisnik","{A} je tady každý den.","{A} her gün burada."],
  ["cisnik","{g:Ona|On} si dá kávu s mlékem, ale bez cukru.","Sütlü ama şekersiz kahve alıyor."],
  ["cisnik","{A} platí kartou a mluví trochu česky.","{A} kartla ödüyor ve biraz Çekçe konuşuyor."]
 ],
 words:[
  ["kavárna","kafe"],
  ["káva","kahve"],
  ["čaj","çay"],
  ["dort","pasta"],
  ["s, bez","-li, -siz"],
  ["kartou, hotově","kartla, nakit"]
 ],
 q:[
  ["Kafede ne var?",["Kávu, čaj, vodu a dort.","Jenom kávu.","Sýr a chleba."]],
  ["{A} kahveyi nasıl içiyor?",["S mlékem.","Bez mléka.","Jenom čaj."]],
  ["Kafede kaç çeşit pasta var?",["Jenom jeden.","Dva.","Deset."]]
 ]
},
{
 id:"g7",
 day:7,
 sec:30,
 title:"Jedu do práce",
 ttr:"İşe gidiyorum",
 scene:"{A} her sabah işe nasıl gittiğini anlatıyor.",
 lines:[
  [0,"Bydlím na Vinohradech a pracuji na Andělu.","Vinohrady'de oturuyorum, Anděl'de çalışıyorum."],
  [0,"Každý den jedu do práce metrem.","Her gün işe metroyla gidiyorum."],
  [0,"Jízdenka stojí třicet korun.","Bilet otuz kron."],
  [0,"Na Můstku mám přestup, linka B.","Můstek'te aktarma yapıyorum, B hattına."],
  [0,"Jedu jenom patnáct minut.","Sadece on beş dakika gidiyorum."],
  [0,"V metru čtu nebo poslouchám hudbu.","Metroda kitap okuyorum ya da müzik dinliyorum."]
 ],
 words:[["metro","metro"],["jízdenka","bilet"],["přestup","aktarma"],["linka","hat"],["patnáct","on beş"],["třicet","otuz"]],
 q:[
  ["{A} kaç dakika gidiyor?",["Patnáct minut.","Dvacet pět minut.","Třicet minut."]],
  ["Aktarma nerede?",["Na Můstku.","Na Andělu.","Na Vinohradech."]],
  ["{A} metroda ne yapıyor?",["Čte nebo poslouchá hudbu.","Běhá.","Kreslí."]]
 ]
},
{
 id:"g8",
 day:8,
 sec:30,
 title:"Jmenuji se Klára",
 ttr:"Benim adım Klára",
 scene:"Klára kendini ve Prag'a yolculuğunu anlatıyor.",
 lines:[
  ["klara","Ahoj! Jsem Klára a je mi dvacet sedm let.","Merhaba! Ben Klára, yirmi yedi yaşındayım."],
  ["klara","Jsem z Brna a jsem grafička.","Brnoluyum ve grafik tasarımcıyım."],
  ["klara","Jakub je můj bratr. Bydlí v Praze.","Jakub ağabeyim. Prag'da oturuyor."],
  ["klara","Vlak z Brna má zpoždění.","Brno treni rötarlı."],
  ["klara","Na nádraží je {A}. Je z Kanady.","Garda {A} var. Kanadalı."],
  ["klara","Jsem trochu unavená, ale mám se dobře.","Biraz yorgunum ama iyiyim."]
 ],
 words:[
  ["sestra","kız kardeş"],
  ["bratr","erkek kardeş"],
  ["vlak","tren"],
  ["nádraží","gar"],
  ["zpoždění","rötar"],
  ["unavený / unavená","yorgun"]
 ],
 q:[
  ["Klára kaç yaşında?",["Dvacet sedm.","Třicet jedna.","Dvacet."]],
  ["Klára ne iş yapıyor?",["Je grafička.","Je architektka.","Je učitelka."]],
  ["Klára nasıl?",["Je trochu unavená.","Má se špatně.","Je doma."]]
 ]
},
{
 id:"g9",
 day:9,
 sec:30,
 title:"Můj pokoj",
 ttr:"Odam",
 scene:"Jakub odasını ve yine kaybolan anahtarlarını anlatıyor.",
 lines:[
  ["jakub","Ahoj! Jsem Jakub a tohle je můj pokoj.","Merhaba! Ben Jakub, burası da benim odam."],
  ["jakub","Můj stůl je u okna. Postel je vedle skříně.","Masam pencerenin yanında. Yatak dolabın yanında."],
  ["jakub","Na stole je můj telefon a lampa.","Masada telefonum ve bir lamba var."],
  ["jakub","Pod postelí je krabice. V krabici jsou knihy.","Yatağın altında bir kutu var. Kutuda kitaplar var."],
  ["jakub","Ale kde jsou moje klíče?","Ama anahtarlarım nerede?"],
  ["jakub","Moment… Jsou v kuchyni, v lednici!","Dur bir dakika… Mutfakta, buzdolabının içinde!"]
 ],
 words:[
  ["u","yanında"],
  ["vedle","yanında"],
  ["pod","altında"],
  ["krabice","kutu"],
  ["klíče","anahtarlar"],
  ["telefon","telefon"]
 ],
 q:[
  ["Jakub'un masası nerede?",["U okna.","Vedle skříně.","V kuchyni."]],
  ["Kitaplar nerede?",["V krabici pod postelí.","Na stole.","U okna."]],
  ["Anahtarlar nerede?",["V lednici.","Na stole.","Pod postelí."]]
 ]
},
{
 id:"g10",
 day:10,
 sec:30,
 title:"Můj trénink",
 ttr:"Antrenmanım",
 scene:"Tomáš her gün nasıl spor yaptığını anlatıyor.",
 lines:[
  ["tomas","Jmenuji se Tomáš a cvičím každý den.","Benim adım Tomáš, her gün spor yapıyorum."],
  ["tomas","Ráno v sedm cvičím jógu.","Sabah yedide yoga yapıyorum."],
  ["tomas","Jóga je lehká a je dobrá pro záda.","Yoga kolay ve sırt için iyi."],
  ["tomas","Večer mám trénink s činkami.","Akşam dambıllarla antrenmanım var."],
  ["tomas","Činky jsou dobré pro ruce.","Dambıllar kollar için iyi."],
  ["tomas","Běhám taky, to je dobré pro nohy.","Koşuyorum da, bu bacaklar için iyi."]
 ],
 words:[
  ["jóga","yoga"],
  ["trénink","antrenman"],
  ["činky","dambıl"],
  ["záda","sırt"],
  ["ruka","kol, el"],
  ["noha","bacak, ayak"]
 ],
 q:[
  ["Tomáš sabah yedide ne yapıyor?",["Cvičí jógu.","Běhá.","Má trénink s činkami."]],
  ["Dambıllar ne için iyi?",["Pro ruce.","Pro záda.","Pro hlavu."]],
  ["Tomáš akşam ne yapıyor?",["Má trénink s činkami.","Cvičí jógu.","Je doma."]]
 ]
},
{
 id:"g11",
 day:11,
 sec:30,
 title:"Rád vařím",
 ttr:"Yemek yapmayı severim",
 scene:"Jakub mutfağını, Klára'yı ve kedisi Micka'yı anlatıyor.",
 lines:[
  ["jakub","Večer často vařím. Mám rád svíčkovou.","Akşamları sık sık yemek yaparım. Svíčková severim."],
  ["jakub","Svíčková je maso se smetanou a knedlíkem.","Svíčková kremalı ve knedlikli et."],
  ["jakub","Moje sestra Klára nejí maso.","Kız kardeşim Klára et yemez."],
  ["jakub","Klára je vegetariánka, ale má ráda knedlíky.","Klára vejetaryen ama knedlik sever."],
  ["jakub","Klára má kočku, jmenuje se Micka. Jí jenom maso.","Klára'nın bir kedisi var, adı Micka. Sadece et yer."],
  ["jakub","Já piji vodu a Klára pije čaj.","Ben su içerim, Klára çay içer."]
 ],
 words:[
  ["vařit","yemek pişirmek"],
  ["svíčková","svíčková"],
  ["maso","et"],
  ["knedlík","knedlik"],
  ["vegetarián / vegetariánka","vejetaryen"],
  ["kočka","kedi"]
 ],
 q:[
  ["Jakub neyi sever?",["Svíčkovou.","Klobásy.","Mrkev."]],
  ["Micka ne yer?",["Jenom maso.","Knedlíky.","Sýr."]],
  ["Klára ne içer?",["Čaj.","Vodu.","Kávu."]]
 ]
},
{
 id:"g12",
 day:12,
 sec:30,
 title:"Můj týden",
 ttr:"Haftam",
 scene:"Nováková Hanım haftasını anlatıyor.",
 lines:[
  ["novakova","Jmenuji se Nováková a bydlím v Praze.","Benim adım Nováková, Prag'da oturuyorum."],
  ["novakova","V pondělí a ve středu kreslím.","Pazartesi ve çarşamba resim yaparım."],
  ["novakova","V úterý a ve čtvrtek jsem s Bobíkem v parku.","Salı ve perşembe Bobík'le parktayım."],
  ["novakova","V pátek obvykle čtu knihy.","Cuma günü genelde kitap okurum."],
  ["novakova","V sobotu a v neděli jsem vždycky doma.","Cumartesi ve pazar hep evdeyim."],
  ["novakova","Někdy piji kávu v kavárně.","Bazen kafede kahve içerim."]
 ],
 words:[
  ["pondělí","pazartesi"],
  ["středa","çarşamba"],
  ["pátek","cuma"],
  ["sobota","cumartesi"],
  ["neděle","pazar"],
  ["někdy","bazen"]
 ],
 q:[
  ["Nováková Hanım ne zaman resim yapıyor?",["V pondělí a ve středu.","V úterý a ve čtvrtek.","V sobotu a v neděli."]],
  ["Cuma günü ne yapıyor?",["Čte knihy.","Kreslí.","Je v parku."]],
  ["Hafta sonu nerede?",["Doma.","V parku.","V kavárně."]]
 ]
},
{
 id:"g13",
 day:13,
 sec:30,
 title:"Běhám v každém počasí",
 ttr:"Her havada koşarım",
 scene:"Tomáš her havada parkta koşmayı anlatıyor.",
 lines:[
  ["tomas","Jsem Tomáš a často běhám v parku.","Ben Tomáš, sık sık parkta koşarım."],
  ["tomas","Někdy je krásně a svítí slunce.","Bazen hava çok güzel ve güneş parlıyor."],
  ["tomas","Někdy prší a fouká vítr, ale běhám taky.","Bazen yağmur yağıyor ve rüzgâr esiyor ama yine koşarım."],
  ["tomas","Někdy sněží a je minus pět stupňů.","Bazen kar yağıyor ve eksi beş derece oluyor."],
  ["tomas","Mám rád déšť a nemám rád mlhu.","Yağmuru severim, sisi sevmem."],
  ["tomas","Doma mám vždycky horký čaj.","Evde hep sıcak çay içerim."]
 ],
 words:[
  ["prší","yağmur yağıyor"],
  ["sněží","kar yağıyor"],
  ["fouká vítr","rüzgâr esiyor"],
  ["svítí slunce","güneş parlıyor"],
  ["mlha","sis"],
  ["horký","sıcak"]
 ],
 q:[
  ["Tomáš nerede koşuyor?",["V parku.","V posilovně.","Doma."]],
  ["Tomáš neyi sevmiyor?",["Mlhu.","Déšť.","Sníh."]],
  ["Tomáš evde ne içiyor?",["Horký čaj.","Kávu.","Vodu."]]
 ]
},
{
 id:"g14",
 day:14,
 sec:30,
 title:"Můj rok",
 ttr:"Benim yılım",
 scene:"Petr doğum gününü ve mevsimleri anlatıyor.",
 lines:[
  ["petr","Jmenuji se Petr a jsem učitel češtiny.","Benim adım Petr, Çekçe öğretmeniyim."],
  ["petr","Narozeniny mám v listopadu.","Doğum günüm kasımda."],
  ["petr","V listopadu je v Praze často mlha.","Kasımda Prag'da sık sık sis olur."],
  ["petr","Mám rád jaro, protože je krásně.","İlkbaharı severim, çünkü hava çok güzel."],
  ["petr","V srpnu nepracuji a čtu knihy.","Ağustosta çalışmam, kitap okurum."],
  ["petr","V zimě piji horký čaj a čtu.","Kışın sıcak çay içer, kitap okurum."]
 ],
 words:[
  ["narozeniny","doğum günü"],
  ["listopad","kasım"],
  ["jaro","ilkbahar"],
  ["srpen","ağustos"],
  ["zima","kış"],
  ["měsíc","ay"]
 ],
 q:[
  ["Petr'in doğum günü ne zaman?",["V listopadu.","V březnu.","V srpnu."]],
  ["Petr hangi mevsimi seviyor?",["Jaro.","Zimu.","Léto."]],
  ["Petr ağustosta ne yapıyor?",["Čte knihy.","Pracuje.","Běhá v parku."]]
 ]
},
{
 id:"g15",
 day:15,
 sec:30,
 title:"Na trhu",
 ttr:"Pazarda",
 scene:"Věra cumartesi Náplavka pazarında yaptığı kupaları anlatıyor.",
 lines:[
  ["vera","Jmenuji se Věra a dělám hrnky.","Benim adım Věra, kupa yapıyorum."],
  ["vera","V sobotu jsem vždycky na trhu na Náplavce.","Cumartesileri hep Náplavka pazarındayım."],
  ["vera","Mám malé a velké hrnky.","Küçük ve büyük kupalarım var."],
  ["vera","Malý hrnek stojí sedmdesát korun, velký osmdesát.","Küçük kupa yetmiş kron, büyüğü seksen."],
  ["vera","Hrnek s kočkou stojí devadesát korun.","Kedili kupa doksan kron."],
  ["vera","Na trhu mám hodně kamarádů.","Pazarda çok arkadaşım var."]
 ],
 words:[
  ["trh","pazar"],
  ["sedmdesát","yetmiş"],
  ["osmdesát","seksen"],
  ["devadesát","doksan"],
  ["hrnek","kupa"],
  ["kamarád / kamarádka","arkadaş"]
 ],
 q:[
  ["Věra ne yapıyor?",["Dělá hrnky.","Dělá sýr.","Dělá dorty."]],
  ["Büyük kupa kaç kron?",["Osmdesát korun.","Sedmdesát korun.","Devadesát korun."]],
  ["Kedili kupa kaç kron?",["Devadesát korun.","Sto korun.","Padesát korun."]]
 ]
},
{
 id:"g16",
 day:16,
 sec:30,
 title:"Jsem tady v osm",
 ttr:"Sekizde buradayım",
 scene:"Dvořák Bey iş gününü anlatıyor.",
 lines:[
  ["dvorak","Jmenuji se Dvořák a jsem šéf v ateliéru.","Benim adım Dvořák, ofisin şefiyim."],
  ["dvorak","V práci jsem každý den přesně v osm.","Her gün tam sekizde işteyim."],
  ["dvorak","Dopoledne mám schůzky s klienty.","Öğleden önce müşterilerle toplantılarım var."],
  ["dvorak","Ve dvanáct piji kávu.","On ikide kahve içerim."],
  ["dvorak","Odpoledne dělám rozpočty a projekty.","Öğleden sonra bütçeler ve projeler yaparım."],
  ["dvorak","V šest hodin jsem doma.","Saat altıda evdeyim."]
 ],
 words:[
  ["přesně","tam"],
  ["dopoledne, odpoledne","öğleden önce, öğleden sonra"],
  ["schůzka","toplantı"],
  ["klient","müşteri"],
  ["rozpočet","bütçe"],
  ["projekt","proje"]
 ],
 q:[
  ["Dvořák Bey saat kaçta işte?",["V osm.","V devět.","V deset."]],
  ["Öğleden önce ne yapıyor?",["Má schůzky s klienty.","Dělá rozpočty.","Pije kávu."]],
  ["Saat altıda nerede?",["Doma.","V práci.","V zasedačce."]]
 ]
},
{
 id:"g17",
 day:17,
 sec:30,
 title:"Mám rád barvy",
 ttr:"Renkleri severim",
 scene:"Petr rengârenk eşyalarını anlatıyor.",
 lines:[
  ["petr","Jsem Petr a mám rád barvy.","Ben Petr, renkleri severim."],
  ["petr","Moje kolo je červené.","Bisikletim kırmızı."],
  ["petr","Moje bunda je žlutá, protože často prší.","Montum sarı, çünkü sık sık yağmur yağıyor."],
  ["petr","Můj deštník je modrý a zelený.","Şemsiyem mavi ve yeşil."],
  ["petr","Doma mám bílou kuchyni a černý stůl.","Evde beyaz bir mutfağım ve siyah bir masam var."],
  ["petr","Ale černou barvu nemám rád.","Ama siyah rengi sevmem."]
 ],
 words:[["barva","renk"],["červený","kırmızı"],["žlutý","sarı"],["modrý","mavi"],["bílý","beyaz"],["černý","siyah"]],
 q:[
  ["Petr'in bisikleti ne renk?",["Červené.","Modré.","Žluté."]],
  ["Montu ne renk?",["Žlutá.","Zelená.","Černá."]],
  ["Petr hangi rengi sevmiyor?",["Černou.","Bílou.","Červenou."]]
 ]
},
{
 id:"g18",
 day:18,
 sec:30,
 title:"Moje oblíbená galerie",
 ttr:"En sevdiğim galeri",
 scene:"Klára en sevdiği galeriyi anlatıyor.",
 lines:[
  ["klara","Ahoj, jsem Klára a mám ráda moderní umění.","Selam, ben Klára, modern sanatı severim."],
  ["klara","Moje oblíbená galerie je v Praze.","En sevdiğim galeri Prag'da."],
  ["klara","Ta budova je stará a velká.","Bina eski ve büyük."],
  ["klara","Líbí se mi abstraktní obrazy a moderní sochy.","Soyut resimler ve modern heykeller hoşuma gidiyor."],
  ["klara","Vstupenka stojí sto padesát korun.","Bilet yüz elli kron."],
  ["klara","Často tam jsem s Jakubem.","Oraya sık sık Jakub'la giderim."]
 ],
 words:[
  ["galerie","galeri"],
  ["umění","sanat"],
  ["moderní","modern"],
  ["abstraktní","soyut"],
  ["socha","heykel"],
  ["oblíbený","en sevilen"]
 ],
 q:[
  ["Klára neyi sever?",["Moderní umění.","Staré obrazy.","Keramiku."]],
  ["Klára'nın hoşuna ne gidiyor?",["Abstraktní obrazy a moderní sochy.","Staré obrazy.","Velké budovy."]],
  ["Klára galeriye kiminle gidiyor?",["S Jakubem.","S kamarádkou.","S kolegou."]]
 ]
},
{
 id:"g19",
 day:19,
 sec:30,
 title:"Moje babička",
 ttr:"Büyükannem",
 scene:"{A} büyükannesini ve ailesini anlatıyor.",
 lines:[
  [0,"Moje babička je z Prahy.","Büyükannem Praglı."],
  [0,"V roce šedesát osm jela do Kanady.","1968'de Kanada'ya gitti."],
  [0,"Babička je moje učitelka češtiny.","Büyükannem benim Çekçe öğretmenim."],
  [0,"Já mluvím česky trochu, ale babička dobře.","Ben biraz Çekçe konuşuyorum, büyükannem ise iyi konuşuyor."],
  [0,"Můj bratr je mladší a bydlí v Torontu.","Erkek kardeşim benden küçük ve Toronto'da oturuyor."],
  [0,"Máme hodně fotek z Prahy.","Prag'dan çok fotoğrafımız var."]
 ],
 words:[
  ["babička","büyükanne"],
  ["rodina","aile"],
  ["v roce šedesát osm","1968'de"],
  ["mladší","daha küçük"],
  ["fotka","fotoğraf"],
  ["jméno","ad"]
 ],
 q:[
  ["Büyükanne nereli?",["Z Prahy.","Z Kanady.","Z Ostravy."]],
  ["Büyükanne Kanada'ya ne zaman gitti?",["V roce šedesát osm.","V roce osmdesát.","V září."]],
  ["Kardeşi nerede oturuyor?",["V Torontu.","V Praze.","V Brně."]]
 ]
},
{
 id:"g20",
 day:20,
 sec:30,
 title:"Můj víkend",
 ttr:"Hafta sonum",
 scene:"Klára hafta sonlarını anlatıyor.",
 lines:[
  ["klara","V pátek večer chodím do kina.","Cuma akşamı sinemaya giderim."],
  ["klara","Obvykle chodím sama.","Genelde yalnız giderim."],
  ["klara","V sobotu jedu do Prahy. Jakub tam bydlí.","Cumartesi Prag'a gidiyorum. Jakub orada oturuyor."],
  ["klara","Někdy jdeme spolu na koncert.","Bazen birlikte konsere gidiyoruz."],
  ["klara","V neděli chodím na procházku do parku.","Pazar günü parka yürüyüşe giderim."],
  ["klara","Večer jdu domů a čtu.","Akşam eve gidip kitap okurum."]
 ],
 words:[
  ["kino","sinema"],
  ["chodit","gitmek (alışkanlık)"],
  ["sám / sama","yalnız"],
  ["spolu","birlikte"],
  ["koncert","konser"],
  ["procházka","yürüyüş"]
 ],
 q:[
  ["Klára cuma akşamı nereye gider?",["Do kina.","Do divadla.","Do knihovny."]],
  ["Cumartesi nereye gidiyor?",["Do Prahy.","Do Brna.","Na chatu."]],
  ["Pazar günü ne yapıyor?",["Chodí na procházku.","Jde do obchodu.","Jde na koncert."]]
 ]
},
{
 id:"g21",
 day:21,
 sec:30,
 title:"Můj kamarád herec",
 ttr:"Oyuncu arkadaşım",
 scene:"Jakub oyuncu arkadaşını anlatıyor.",
 lines:[
  ["jakub","Já mám rád divadlo a chodím tam často.","Tiyatroyu severim ve oraya sık giderim."],
  ["jakub","Můj kamarád Filip je herec v Národním divadle.","Arkadaşım Filip Ulusal Tiyatro'da oyuncu."],
  ["jakub","Dnes večer mám vstupenku na jeho představení.","Bu akşam onun oyununa biletim var."],
  ["jakub","Představení je v sedm, moje místo je dole.","Oyun yedide, benim yerim aşağıda."],
  ["jakub","Filip je dobrý herec a taky tančí.","Filip iyi bir oyuncu, dans da ediyor."],
  ["jakub","Potom jdeme spolu do kavárny.","Sonra birlikte kafeye gidiyoruz."]
 ],
 words:[
  ["herec / herečka","oyuncu"],
  ["představení","gösteri, oyun"],
  ["tančit","dans etmek"],
  ["místo","yer, koltuk"],
  ["vstupenka","bilet"],
  ["spolu","birlikte"]
 ],
 q:[
  ["Filip ne iş yapıyor?",["Je herec.","Je učitel.","Je architekt."]],
  ["Oyun saat kaçta?",["V sedm.","V půl osmé.","Ve čtvrt na deset."]],
  ["Sonra nereye gidiyorlar?",["Do kavárny.","Domů.","Do kina."]]
 ]
},
{
 id:"g22",
 day:22,
 sec:30,
 title:"Můj seznam",
 ttr:"Listem",
 scene:"Nováková Hanım cumartesi alışverişini anlatıyor.",
 lines:[
  ["novakova","V sobotu dopoledne chodím do obchodu.","Cumartesi öğleden önce dükkâna giderim."],
  ["novakova","Mám vždycky malý seznam.","Her zaman küçük bir listem olur."],
  ["novakova","Já potřebuji chleba, máslo a mléko.","Ekmeğe, tereyağına ve süte ihtiyacım var."],
  ["novakova","Můj pes Bobík má rád šunku.","Köpeğim Bobík jambonu sever."],
  ["novakova","Doma jsme jeden člověk a jeden pes.","Evde bir insan ve bir köpeğiz."],
  ["novakova","Potom jdu domů a vařím.","Sonra eve gidip yemek yaparım."]
 ],
 words:[
  ["seznam","liste"],
  ["potřebovat","ihtiyacı olmak"],
  ["máslo","tereyağı"],
  ["šunka","jambon"],
  ["člověk / lidé","insan, insanlar"],
  ["obchod","dükkân"]
 ],
 q:[
  ["Nováková Hanım ne zaman alışverişe gidiyor?",["V sobotu dopoledne.","V neděli odpoledne.","V pátek večer."]],
  ["Bobík neyi seviyor?",["Šunku.","Sýr.","Máslo."]],
  ["Evde kim var?",["Jeden člověk a jeden pes.","Dva lidé.","Jeden člověk a kočka."]]
 ]
},
{
 id:"g23",
 day:23,
 sec:30,
 title:"Můj oblíbený skladatel",
 ttr:"En sevdiğim besteci",
 scene:"Tomáš klasik müziği ve konserleri anlatıyor.",
 lines:[
  ["tomas","Mám rád klasiku a chodím často na koncert.","Klasik müziği severim, konsere sık giderim."],
  ["tomas","Můj oblíbený skladatel je Antonín Dvořák.","En sevdiğim besteci Antonín Dvořák."],
  ["tomas","Můj šéf se taky jmenuje Dvořák!","Şefimin adı da Dvořák!"],
  ["tomas","Na koncert chodím v elegantním saku.","Konsere şık bir ceketle giderim."],
  ["tomas","O přestávce si dám chlebíček a čaj.","Arada bir sandviç ve çay alırım."],
  ["tomas","Na konci vždycky tleskám.","Sonunda her zaman alkışlarım."]
 ],
 words:[
  ["klasika","klasik müzik"],
  ["skladatel","besteci"],
  ["elegantní","şık"],
  ["sako","ceket"],
  ["přestávka","ara"],
  ["tleskat","alkışlamak"]
 ],
 q:[
  ["Tomáš neyi seviyor?",["Klasiku.","Balet.","Kino."]],
  ["Arada ne yiyor?",["Chlebíček.","Dort.","Rohlík."]],
  ["Konsere ne giyiyor?",["Elegantní sako.","Bundu.","Kabát."]]
 ]
},
{
 id:"g24",
 day:24,
 sec:30,
 title:"Moje oblíbené kino",
 ttr:"En sevdiğim sinema",
 scene:"Klára hafta sonlarını ve sinemayı anlatıyor.",
 lines:[
  ["klara","V sobotu ráno běhám, ale odpoledne odpočívám.","Cumartesi sabahı koşarım, ama öğleden sonra dinlenirim."],
  ["klara","Mám ráda kino a dívám se na filmy často.","Sinemayı severim, sık film izlerim."],
  ["klara","Moje oblíbené kino je Lucerna.","En sevdiğim sinema Lucerna."],
  ["klara","Na film se těším celý týden.","Film için bütün hafta sabırsızlanırım."],
  ["klara","V kině mám vždycky popcorn.","Sinemada her zaman patlamış mısırım olur."],
  ["klara","Potom jdu s kamarádkou do kavárny.","Sonra bir arkadaşımla kafeye giderim."]
 ],
 words:[
  ["odpočívat","dinlenmek"],
  ["dívat se","izlemek"],
  ["těšit se","dört gözle beklemek"],
  ["film","film"],
  ["popcorn","patlamış mısır"],
  ["kino","sinema"]
 ],
 q:[
  ["Klára cumartesi sabahı ne yapıyor?",["Běhá.","Odpočívá.","Pracuje."]],
  ["Sinemada ne yiyor?",["Popcorn.","Chlebíček.","Dort."]],
  ["Sonra nereye gidiyor?",["Do kavárny.","Do kina.","Do práce."]]
 ]
},
{
 id:"g25",
 day:25,
 sec:30,
 title:"Moje sobota",
 ttr:"Cumartesim",
 scene:"Věra Hanım cumartesisini anlatıyor.",
 lines:[
  ["vera","V sobotu vstávám v šest.","Cumartesi altıda kalkarım."],
  ["vera","Nejdřív piju kávu a jím rohlík s marmeládou.","Önce kahve içer, reçelli simit yerim."],
  ["vera","Potom musím uklízet a vysávat.","Sonra toplamam ve süpürmem lazım."],
  ["vera","Dopoledne mám keramiku v dílně.","Öğleden önce atölyede seramik yaparım."],
  ["vera","Odpoledne se učím anglicky.","Öğleden sonra İngilizce çalışırım."],
  ["vera","Večer odpočívám a dívám se na film.","Akşam dinlenir, film izlerim."]
 ],
 words:[
  ["vstávat","kalkmak"],
  ["marmeláda","reçel"],
  ["muset","zorunda olmak"],
  ["uklízet","toplamak"],
  ["vysávat","süpürmek"],
  ["učit se","öğrenmek"]
 ],
 q:[
  ["Věra Hanım cumartesi kaçta kalkıyor?",["V šest.","V sedm.","V deset."]],
  ["Öğleden önce ne yapıyor?",["Má keramiku.","Spí.","Běhá."]],
  ["Öğleden sonra ne yapıyor?",["Učí se anglicky.","Uklízí.","Spí."]]
 ]
},
{
 id:"g26",
 day:26,
 sec:30,
 title:"Chodím pěšky",
 ttr:"Yürüyerek giderim",
 scene:"Nováková Hanım günlerini anlatıyor.",
 lines:[
  ["novakova","Bydlím v Praze a chodím hodně pěšky.","Prag'da oturuyorum ve çok yürürüm."],
  ["novakova","Bobík chodí každý den se mnou do parku.","Bobík her gün benimle parka gelir."],
  ["novakova","V úterý chodím do muzea nebo do galerie.","Salı günleri müzeye ya da galeriye giderim."],
  ["novakova","Mám slevu pro seniory, to je dobře.","Yaşlı indirimim var, bu iyi."],
  ["novakova","Výtah nemám ráda, jdu pěšky.","Asansörü sevmem, yürürüm."],
  ["novakova","Někdy mě potom bolí nohy.","Bazen sonra ayaklarım ağrır."]
 ],
 words:[
  ["pěšky","yürüyerek"],
  ["se mnou","benimle"],
  ["muzeum","müze"],
  ["sleva","indirim"],
  ["senior","yaşlı"],
  ["výtah","asansör"]
 ],
 q:[
  ["Nováková Hanım her gün Bobík ile nereye gidiyor?",["Do parku.","Do muzea.","Do obchodu."]],
  ["Salı günleri nereye gidiyor?",["Do muzea nebo do galerie.","Do kina.","Do divadla."]],
  ["Asansörle mi çıkıyor?",["Ne, jde pěšky.","Ano, výtah má ráda.","Ne, jede metrem."]]
 ]
},
{
 id:"g27",
 day:27,
 sec:30,
 title:"Na kole do kurzu",
 ttr:"Bisikletle kursa",
 scene:"Petr kursa bisikletle gidişini anlatıyor.",
 lines:[
  ["petr","Já jedu na kole každý den.","Her gün bisiklete binerim."],
  ["petr","Do kurzu jedu podél řeky.","Kursa nehir boyunca giderim."],
  ["petr","Já jedu nejdřív rovně a potom přes most.","Önce düz giderim, sonra köprüden geçerim."],
  ["petr","Mám helmu, protože je to důležité.","Kaskım var, çünkü bu önemli."],
  ["petr","V parku si dám limonádu.","Parkta bir limonata içerim."],
  ["petr","Kopec nemám rád, ale je to dobrý trénink.","Yokuşu sevmem, ama iyi bir antrenman."]
 ],
 words:[
  ["na kole","bisikletle"],
  ["podél","boyunca"],
  ["rovně","düz"],
  ["přes","…den geçerek"],
  ["helma","kask"],
  ["kopec","tepe"]
 ],
 q:[
  ["Petr nereye bisikletle gidiyor?",["Do kurzu.","Do zoo.","Na zámek."]],
  ["Neden kask takıyor?",["Protože je to důležité.","Protože je zima.","Protože prší."]],
  ["Neyi sevmiyor?",["Kopec.","Limonádu.","Řeku."]]
 ]
},
{
 id:"g28",
 day:28,
 sec:30,
 title:"Můj tým",
 ttr:"Takımım",
 scene:"Tomáš tuttuğu takımı anlatıyor.",
 lines:[
  ["tomas","Jsem z Ostravy a mám rád fotbal.","Ostravalıyım ve futbolu severim."],
  ["tomas","Můj tým je Baník Ostrava.","Takımım Baník Ostrava."],
  ["tomas","Když hraje Baník, dívám se v televizi.","Baník oynayınca televizyondan izlerim."],
  ["tomas","Někdy jedu vlakem na zápas.","Bazen maça trenle giderim."],
  ["tomas","Fandím, zpívám a tleskám.","Takımımı tutarım, şarkı söyler, alkışlarım."],
  ["tomas","Baník často nevyhrává, ale je to můj tým.","Baník sık kazanmaz, ama benim takımım."]
 ],
 words:[
  ["fandit","tutmak (takım)"],
  ["zápas","maç"],
  ["tým","takım"],
  ["televize","televizyon"],
  ["když","…dığında"],
  ["vyhrát","kazanmak"]
 ],
 q:[
  ["Tomáš nereli?",["Z Ostravy.","Z Prahy.","Z Kanady."]],
  ["Hangi sporu seviyor?",["Fotbal.","Hokej.","Balet."]],
  ["Maçta ne yapıyor?",["Fandí, zpívá a tleská.","Spí.","Jí popcorn."]]
 ]
},
{
 id:"g29",
 day:29,
 sec:30,
 title:"Moje ordinace",
 ttr:"Muayenehanem",
 scene:"Doktor hanım muayenehanesini anlatıyor.",
 lines:[
  ["doktorka","Jsem doktorka a mám ordinaci na Vinohradech.","Doktorum, Vinohrady'de muayenehanem var."],
  ["doktorka","V zimě je tady hodně lidí.","Kışın burada çok insan olur."],
  ["doktorka","Mají horečku a kašel.","Ateşleri ve öksürükleri olur."],
  ["doktorka","Ráno pracuji v ordinaci, odpoledne jsem doma.","Sabah muayenehanede çalışırım, öğleden sonra evdeyim."],
  ["doktorka","Když jsem nemocná, taky musím být doma.","Hasta olunca ben de evde kalmak zorundayım."],
  ["doktorka","Ale já jsem obvykle zdravá!","Ama ben genelde sağlıklıyım!"]
 ],
 words:[
  ["doktor, doktorka","doktor"],
  ["ordinace","muayenehane"],
  ["horečka","ateş"],
  ["kašel","öksürük"],
  ["nemocný, zdravý","hasta, sağlıklı"],
  ["když","…dığında"]
 ],
 q:[
  ["Doktorun muayenehanesi nerede?",["Na Vinohradech.","V Ostravě.","V Torontu."]],
  ["Kışın muayenehanede ne oluyor?",["Je tam hodně lidí.","Je tam jenom doktorka.","Je tam pes."]],
  ["Doktor genelde nasıl?",["Zdravá.","Nemocná.","Unavená."]]
 ]
},
{
 id:"g30",
 day:30,
 sec:30,
 title:"Noční tramvaj",
 ttr:"Gece tramvayı",
 scene:"Jakub cuma gecesi eve dönüşünü anlatıyor.",
 lines:[
  ["jakub","V pátek večer jsem s kamarády v kavárně.","Cuma akşamı arkadaşlarımla kafedeyim."],
  [
   "jakub",
   "Domů jezdím pozdě nočním autobusem nebo tramvají.",
   "Eve geç saatte gece otobüsüyle ya da tramvayla dönerim."
  ],
  ["jakub","V noční tramvaji nikdo nemluví.","Gece tramvayında kimse konuşmaz."],
  ["jakub","Nastupuji u divadla a vystupuji u parku.","Tiyatronun yanında binip parkın yanında inerim."],
  ["jakub","Někdy nemám klíče a {A} spí!","Bazen anahtarım yanımda olmaz ve {A} uyuyordur!"],
  ["jakub","Potom musím čekat.","O zaman beklemem lazım."]
 ],
 words:[
  ["noční","gece"],
  ["nikdo","hiç kimse"],
  ["nastupovat, vystupovat","binmek, inmek"],
  ["autobus","otobüs"],
  ["jezdit","gidip gelmek"],
  ["pozdě","geç"]
 ],
 q:[
  ["Jakub cuma akşamı nerede?",["V kavárně s kamarády.","Doma.","V práci."]],
  ["Eve neyle dönüyor?",["Nočním autobusem nebo tramvají.","Autem.","Na kole."]],
  ["Bazen neyi yanında olmuyor?",["Klíče.","Jízdenku.","Telefon."]]
 ]
},
{
 id:"g31",
 day:31,
 sec:30,
 title:"Přesnost je důležitá",
 ttr:"Dakiklik önemli",
 scene:"Dvořák Bey ofisteki düzeni anlatıyor.",
 lines:[
  ["dvorak","Jsem šéf a mám rád přesnost.","Şefim ve dakikliği severim."],
  ["dvorak","V ateliéru je otevřeno od osmi do pěti.","Ofis sekizden beşe açık."],
  ["dvorak","Já jsem tady vždycky v osm.","Ben burada her zaman sekizde olurum."],
  ["dvorak","Pozdě nemám rád.","Geç kalmayı sevmem."],
  ["dvorak","V sobotu a v neděli je zavřeno.","Cumartesi ve pazar kapalı."],
  ["dvorak","Ale já jsem tady někdy taky v sobotu!","Ama ben bazen cumartesi de buradayım!"]
 ],
 words:[
  ["přesnost","dakiklik"],
  ["otevřeno, zavřeno","açık, kapalı"],
  ["od osmi do pěti","sekizden beşe"],
  ["šéf","şef"],
  ["pozdě","geç"],
  ["vždycky","her zaman"]
 ],
 q:[
  ["Ofis kaçtan kaça açık?",["Od osmi do pěti.","Celý den.","Jenom ráno."]],
  ["Dvořák Bey her gün kaçta ofiste?",["V osm.","V devět.","V deset."]],
  ["Hafta sonu ofis nasıl?",["Je zavřeno.","Je otevřeno.","Je plný."]]
 ]
},
{
 id:"g32",
 day:32,
 sec:30,
 title:"Vlak mi ujel",
 ttr:"Treni kaçırdım",
 scene:"Věra Hanım hafta sonunu anlatıyor.",
 lines:[
  ["vera","V sobotu jsem byla na vesnici u sestry.","Cumartesi köyde kız kardeşimdeydim."],
  ["vera","Ráno mi ujel vlak!","Sabah treni kaçırdım!"],
  ["vera","Na nádraží jsem čekala hodinu.","İstasyonda bir saat bekledim."],
  ["vera","Sestra vařila řízek a bramborový salát.","Kız kardeşim şnitzel ve patates salatası yaptı."],
  ["vera","Byli jsme tam všichni a smáli jsme se.","Hepimiz oradaydık ve güldük."],
  ["vera","Byla jsem velmi šťastná.","Çok mutluydum."]
 ],
 words:[
  ["vlak mi ujel","treni kaçırdım"],
  ["vesnice","köy"],
  ["řízek","şnitzel"],
  ["bramborový salát","patates salatası"],
  ["smát se","gülmek"],
  ["šťastný","mutlu"]
 ],
 q:[
  ["Věra Hanım cumartesi neredeydi?",["Na vesnici.","V Praze.","Doma."]],
  ["Sabah ne oldu?",["Vlak jí ujel.","Zapomněla telefon.","Byla nemocná."]],
  ["Kız kardeşi ne pişirdi?",["Řízek a bramborový salát.","Svíčkovou.","Knedlíky."]]
 ]
},
{
 id:"g33",
 day:33,
 sec:30,
 title:"Půlmaraton poprvé",
 ttr:"İlk yarı maratonum",
 scene:"Klára ilk yarı maratonunu anlatıyor.",
 lines:[
  ["klara","Včera jsem běžela půlmaraton, poprvé.","Dün ilk kez yarı maraton koştum."],
  ["klara","Ráno jsem šla na start pěšky.","Sabah başlangıca yürüyerek gittim."],
  ["klara","Měla jsem nové boty.","Yeni ayakkabılarım vardı."],
  ["klara","Na startu jsem běžela rychle.","Başlangıçta hızlı koştum."],
  ["klara","Teď mě bolí nohy, ale dokázala jsem to.","Şimdi bacaklarım ağrıyor, ama başardım."],
  ["klara","Mám medaili a jsem hrdá!","Madalyam var ve gururluyum!"]
 ],
 words:[
  ["běžet","koşmak"],
  ["poprvé","ilk kez"],
  ["boty","ayakkabı"],
  ["start, cíl","başlangıç, bitiş"],
  ["dokázat","başarmak"],
  ["medaile","madalya"]
 ],
 q:[
  ["Klára ne zaman koştu?",["Včera.","Dnes.","V neděli."]],
  ["Başlangıca nasıl gitti?",["Pěšky.","Tramvají.","Na kole."]],
  ["Neyi yeniydi?",["Boty.","Medaile.","Bunda."]]
 ]
},
{
 id:"g34",
 day:34,
 sec:30,
 title:"Moje hospoda",
 ttr:"Birahanem",
 scene:"Petr sevdiği birahaneyi anlatıyor.",
 lines:[
  ["petr","V pátek chodím s kamarády do hospody.","Cuma günleri arkadaşlarımla birahaneye giderim."],
  ["petr","Točené pivo tam stojí padesát korun.","Orada fıçı bira elli kron."],
  ["petr","Já si dám vždycky dvě piva a utopence.","Ben her zaman iki bira ve turşu sosis alırım."],
  ["petr","Do hospody jezdím na kole.","Birahaneye bisikletle giderim."],
  ["petr","V kavárně je pivo dražší.","Kafede bira daha pahalı."],
  ["petr","V sobotu jsem tam zaplatil pět set korun!","Cumartesi orada beş yüz kron ödedim!"]
 ],
 words:[
  ["hospoda","birahane"],
  ["točené pivo","fıçı bira"],
  ["čárka","çizgi"],
  ["tácek","bardak altlığı"],
  ["dražší","daha pahalı"],
  ["zaplatit","ödemek"]
 ],
 q:[
  ["Petr cuma günleri nereye gidiyor?",["Do hospody.","Do kina.","Do posilovny."]],
  ["Bira kaç kron?",["Padesát korun.","Sto korun.","Dvacet korun."]],
  ["Cumartesi ne kadar ödedi?",["Pět set korun.","Dvě stě korun.","Tisíc korun."]]
 ]
},
{
 id:"g35",
 day:35,
 sec:30,
 title:"Oslava pro mámu",
 ttr:"Anneme parti",
 scene:"Klára annesinin partisini anlatıyor.",
 lines:[
  ["klara","Moje máma má v sobotu narozeniny.","Annemin cumartesi doğum günü."],
  ["klara","Bude jí šedesát a bude oslava.","Altmış yaşına girecek ve parti olacak."],
  ["klara","Já pozvu rodinu a kamarády.","Aileyi ve arkadaşları davet edeceğim."],
  ["klara","Já upeču čokoládový dort.","Ben çikolatalı pasta pişireceğim."],
  ["klara","Jakub koupí kytky.","Jakub çiçek alacak."],
  ["klara","Máma nic neví, je to překvapení!","Annemin hiçbir şeyden haberi yok, bu bir sürpriz!"]
 ],
 words:[
  ["oslava","parti"],
  ["pozvat","davet etmek"],
  ["upéct","pişirmek"],
  ["čokoládový","çikolatalı"],
  ["překvapení","sürpriz"],
  ["nic neví","hiçbir şey bilmiyor"]
 ],
 q:[
  ["Annesinin doğum günü ne zaman?",["V sobotu.","V neděli.","V pátek."]],
  ["Klára ne yapacak?",["Upeče dort.","Koupí kytky.","Pošle zprávu."]],
  ["Jakub ne alacak?",["Kytky.","Dort.","Čokoládu."]]
 ]
},
{
 id:"g36",
 day:36,
 sec:30,
 title:"Náš nový projekt",
 ttr:"Yeni projemiz",
 scene:"Dvořák Bey işini ve yeni projeyi anlatıyor.",
 lines:[
  ["dvorak","Já jsem architekt už třicet let.","Otuz yıldır mimarım."],
  ["dvorak","Stavěl jsem byty a kanceláře.","Daireler ve bürolar inşa ettim."],
  ["dvorak","Teď máme nový projekt na Smíchově.","Şimdi Smíchov'da yeni bir projemiz var."],
  ["dvorak","Na střeše bude zahrada a hodně zeleně.","Çatıda bir bahçe ve bol yeşillik olacak."],
  ["dvorak","Začneme stavět na jaře.","İlkbaharda inşaata başlayacağız."],
  ["dvorak","Jsem moc spokojený.","Çok memnunum."]
 ],
 words:[
  ["architekt","mimar"],
  ["stavět","inşa etmek"],
  ["kancelář","büro"],
  ["střecha","çatı"],
  ["zeleň","yeşillik"],
  ["spokojený","memnun"]
 ],
 q:[
  ["Dvořák Bey kaç yıldır mimar?",["Třicet let.","Deset let.","Dvacet let."]],
  ["Yeni proje nerede?",["Na Smíchově.","Na Andělu.","Na Vinohradech."]],
  ["Çatıda ne olacak?",["Zahrada.","Kavárna.","Kino."]]
 ]
},
{
 id:"g37",
 day:37,
 sec:30,
 title:"Tady zůstanu",
 ttr:"Burada kalacağım",
 scene:"Nováková Hanım dairesini anlatıyor.",
 lines:[
  ["novakova","Já bydlím na Vinohradech už padesát let.","Elli yıldır Vinohrady'de oturuyorum."],
  ["novakova","Můj byt je malý, ale tichý.","Dairem küçük, ama sessiz."],
  ["novakova","Mám krásný výhled na park.","Parka güzel bir manzaram var."],
  ["novakova","Nájem stojí osm tisíc měsíčně.","Kira aylık sekiz bin."],
  ["novakova","Nechci se stěhovat.","Taşınmak istemiyorum."],
  ["novakova","Tady jsem doma a tady zůstanu!","Burası benim evim, burada kalacağım!"]
 ],
 words:[
  ["výhled","manzara"],
  ["nájem","kira"],
  ["měsíčně","aylık"],
  ["tichý, hlučný","sessiz, gürültülü"],
  ["stěhovat se","taşınmak"],
  ["zůstat","kalmak"]
 ],
 q:[
  ["Nováková Hanım kaç yıldır Vinohrady'de oturuyor?",["Padesát let.","Dvacet let.","Deset let."]],
  ["Dairesi nasıl?",["Malý a tichý.","Velký a hlučný.","Malý a hlučný."]],
  ["Kira ne kadar?",["Osm tisíc měsíčně.","Dvacet tisíc měsíčně.","Pět tisíc měsíčně."]]
 ]
},
{
 id:"g38",
 day:38,
 sec:30,
 title:"Můj kurz",
 ttr:"Kursum",
 scene:"Petr öğrencilerini anlatıyor.",
 lines:[
  ["petr","Jsem učitel češtiny už deset let.","On yıldır Çekçe öğretmeniyim."],
  ["petr","Mám studenty z Kanady, z Turecka a z Anglie.","Kanada'dan, Türkiye'den ve İngiltere'den öğrencilerim var."],
  ["petr","Všichni studenti mají trochu trému.","Bütün öğrencilerin biraz heyecanı var."],
  ["petr","Dělají chyby, ale to nic.","Hata yapıyorlar, ama önemli değil."],
  [
   "petr",
   "Já chyby opravím a všichni se učíme dál.",
   "Ben hataları düzeltirim ve hep birlikte öğrenmeye devam ederiz."
  ],
  ["petr","Na konci kurzu mám velkou radost.","Kursun sonunda çok sevinirim."]
 ],
 words:[
  ["student","öğrenci"],
  ["kurz","kurs"],
  ["tréma","sahne heyecanı"],
  ["chyba","hata"],
  ["opravit","düzeltmek"],
  ["mít radost","sevinmek"]
 ],
 q:[
  ["Petr kaç yıldır öğretmen?",["Deset let.","Dvacet let.","Pět let."]],
  ["Öğrencilerinin hepsinde ne var?",["Trému.","Diplom.","Slovník."]],
  ["Kursun sonunda Petr nasıl?",["Má velkou radost.","Je nervózní.","Je nemocný."]]
 ]
}
];
