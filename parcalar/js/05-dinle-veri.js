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
 sec:25,
 title:"Paní Nováková",
 ttr:"Nováková Hanım",
 scene:"Nováková Hanım sabah Bobík'le dışarı çıkarken kendini anlatıyor.",
 lines:[
  ["novakova","Dobré ráno! Jmenuji se Nováková.","Günaydın! Benim adım Nováková."],
  ["novakova","To je Bobík. Bobík je pes.","Bu Bobík. Bobík bir köpek."],
  ["novakova","To je {A}.","Bu da {A}."],
  ["novakova","{A} mluví česky. Trochu.","{A} Çekçe konuşuyor. Biraz."],
  ["novakova","Těší mě, {g:paní|pane} {A5}!","Memnun oldum, {A} {g:Hanım|Bey}!"],
  ["novakova","Na shledanou!","Hoşça kalın!"]
 ],
 words:[
  ["dobré ráno","günaydın"],
  ["jmenuji se","benim adım …"],
  ["to je","bu …"],
  ["pes","köpek"],
  ["trochu","biraz"],
  ["na shledanou","hoşça kalın"]
 ],
 q:[
  ["Köpeğin adı ne?",["Bobík","Nováková","{A}"]],
  ["{A} Çekçeyi nasıl konuşuyor?",["Trochu.","Ne.","Prosím."]],
  ["Nováková Hanım sonunda ne diyor?",["Na shledanou!","Dobré ráno!","Děkuji."]]
 ]
},
{
 id:"g2",
 day:2,
 sec:30,
 title:"{g:Nová sousedka|Nový soused}",
 ttr:"Yeni komşu",
 scene:"Nováková Hanım akşam yeni komşusunu anlatıyor.",
 lines:[
  ["novakova","Jmenuji se Nováková. Jsem učitelka.","Benim adım Nováková. Öğretmenim."],
  ["novakova","Bydlím tady, dole.","Burada oturuyorum, aşağıda."],
  ["novakova","Nahoře bydlí {g:nová sousedka|nový soused}.","Yukarıda yeni bir komşu oturuyor."],
  ["novakova","Jmenuje se {A}. Je z Kanady.","Adı {A}. Kanadalı."],
  ["novakova","Je {g:architektka|architekt}.","Mimar."],
  ["novakova","Každé ráno běhá.","Her sabah koşuyor."]
 ],
 words:[
  ["bydlím","oturuyorum"],
  ["nahoře, dole","yukarıda, aşağıda"],
  ["soused / sousedka","komşu"],
  ["architekt / architektka","mimar"],
  ["učitel / učitelka","öğretmen"],
  ["každé ráno","her sabah"]
 ],
 q:[
  ["Nováková Hanım ne iş yapıyor?",["Je učitelka.","Je {g:architektka|architekt}.","Běhá."]],
  ["Yeni komşu nerede oturuyor?",["Nahoře.","Dole.","Z Kanady."]],
  ["Yeni komşu her sabah ne yapıyor?",["Běhá.","Bydlí.","Je učitelka."]]
 ]
},
{
 id:"g3",
 day:3,
 sec:30,
 title:"Jsem číšník",
 ttr:"Ben garsonum",
 scene:"Garson kafesini ve bugünkü müşteriyi anlatıyor.",
 lines:[
  ["cisnik","Dobrý den! Jsem číšník.","İyi günler! Ben garsonum."],
  ["cisnik","Kavárna je tady.","Kafe burada."],
  ["cisnik","Máme kávu, čaj a vodu.","Kahve, çay ve su var."],
  ["cisnik","{A} chce kávu a med.","{A} kahve ve bal istiyor."],
  ["cisnik","Javorový sirup? Nemáme.","Akçaağaç şurubu mu? Yok."],
  ["cisnik","Med a káva? Dobře!","Bal ve kahve mi? Tamam!"]
 ],
 words:[["kavárna","kafe"],["číšník","garson"],["káva","kahve"],["čaj","çay"],["voda","su"],["med","bal"]],
 q:[
  ["{A} ne istiyor?",["Kávu a med.","Čaj.","Vodu."]],
  ["Kafede ne yok?",["Javorový sirup.","Kávu.","Čaj."]],
  ["Kim konuşuyor?",["Číšník.","{A}.","Paní Nováková."]]
 ]
},
{
 id:"g4",
 day:4,
 sec:30,
 title:"Medovník",
 ttr:"Medovník",
 scene:"{A} kafeden çıkınca bugünkü kahveyi ve tatlıyı anlatıyor.",
 lines:[
  [0,"Káva s medem je dobrá.","Ballı kahve güzel."],
  [0,"Bez cukru.","Şekersiz."],
  [0,"Medovník je výborný.","Medovník harika."],
  [0,"Lepší s kávou!","Kahveyle daha güzel!"],
  [0,"Voda je zdarma. Platím hotově.","Su ücretsiz. Nakit ödüyorum."],
  [0,"Dnes medovník, zítra dort!","Bugün medovník, yarın pasta!"]
 ],
 words:[
  ["s medem","ballı"],
  ["bez cukru","şekersiz"],
  ["medovník","medovník"],
  ["výborný","harika"],
  ["zdarma","ücretsiz"],
  ["hotově","nakit"]
 ],
 q:[
  ["Kahve nasıl?",["S medem.","S cukrem.","S mlékem."]],
  ["{A} nasıl ödüyor?",["Hotově.","Kartou.","Zdarma."]],
  ["Yarın ne var?",["Dort.","Medovník.","Káva."]]
 ]
},
{
 id:"g5",
 day:5,
 sec:30,
 title:"Jmenuji se Věra",
 ttr:"Benim adım Věra",
 scene:"Kasiyer Věra akşam dükkânı ve bugünkü fiyatları anlatıyor.",
 lines:[
  ["vera","Dobrý den. Jmenuji se Věra.","İyi günler. Benim adım Věra."],
  ["vera","Rohlík stojí tři koruny.","Rohlík üç kron."],
  ["vera","Jablko stojí pět korun.","Elma beş kron."],
  ["vera","Vejce stojí šest korun.","Yumurta altı kron."],
  ["vera","{A} má chleba, máslo a sýr.","{A} ekmek, tereyağı ve peynir alıyor."],
  ["vera","A čtyři vejce.","Ve dört yumurta."]
 ],
 words:[["koruna","kron"],["chleba","ekmek"],["sýr","peynir"],["máslo","tereyağı"],["vejce","yumurta"],["jablko","elma"]],
 q:[
  ["Rohlík kaç kron?",["Tři koruny.","Pět korun.","Šest korun."]],
  ["Elma kaç kron?",["Pět korun.","Tři koruny.","Deset korun."]],
  ["{A} kaç yumurta alıyor?",["Čtyři.","Dvě.","Deset."]]
 ]
}
];
