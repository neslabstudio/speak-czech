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
 style:"Hızlı ve neşeli; 13. dersten sonra \"ty\" der.",
 cz:{
  job:"Grafička v Brně",
  about:"Mluví velmi rychle a má ráda moderní umění. Je vegetariánka. Její kočka Micka je tlustá a líná, ale Klára ji má moc ráda.",
  likes:"Galerie, kočky, překvapení",
  style:"Rychle a vesele; od 13. lekce říká „ty“."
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
 style:"Neşeli ve esprili; 14. dersten sonra \"ty\" der.",
 cz:{
  job:"Architekt, dělá makety",
  about:"Je z Ostravy a myslí si, že ostravské pivo je nejlepší. Pije moc kafe, i ve fitku. Sežene lístky na koncert, ale tleská mezi větami.",
  likes:"Kafe, makety, hospoda v pátek",
  style:"Vesele a s vtipem; od 14. lekce říká „ty“."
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
}
];
