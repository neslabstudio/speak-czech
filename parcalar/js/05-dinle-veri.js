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
 sec:35,
 title:"Moje nová sousedka",
 ttr:"Yeni komşum",
 scene:"Paní Nováková akşam Bobík'le yürürken kendini ve yeni komşusunu anlatıyor.",
 lines:[
  ["novakova","Dobrý den. Jmenuji se Nováková.","İyi günler. Benim adım Nováková."],
  [
   "novakova",
   "Bydlím v Praze, na Vinohradech. Bydlím dole.",
   "Prag'da, Vinohrady'de oturuyorum. Alt katta oturuyorum."
  ],
  ["novakova","Jsem učitelka.","Öğretmenim."],
  [
   "novakova",
   "To je můj pes, Bobík. Bobík je hodný pes… ale má rád rohlíky!",
   "Bu köpeğim Bobík. Bobík uslu bir köpek… ama rohlíkleri sever!"
  ],
  [
   "novakova",
   "Dnes ráno mám {g:novou sousedku|nového souseda}. Bydlí nahoře.",
   "Bu sabah yeni bir komşum oldu. Üst katta oturuyor."
  ],
  [
   "novakova",
   "Je {g:architektka|architekt} a mluví česky trochu. Mluví dobře!",
   "Mimar ve biraz Çekçe konuşuyor. İyi konuşuyor!"
  ]
 ],
 words:[
  ["dobrý den","iyi günler, merhaba"],
  ["jmenuji se","benim adım …"],
  ["soused","komşu"],
  ["nový","yeni"],
  ["bydlím","oturuyorum, yaşıyorum"],
  ["architekt","mimar"]
 ],
 q:[
  ["Bobík neyi sever?",["rohlíky","mléko","kávu"]],
  ["Yeni komşu ne iş yapıyor?",["Je {g:architektka|architekt}.","Je učitelka.","Je v důchodu."]],
  ["Yeni komşu Çekçeyi nasıl konuşuyor?",["trochu","vůbec ne","rychle"]]
 ]
},
{
 id:"g2",
 day:2,
 sec:40,
 title:"Moje kavárna",
 ttr:"Benim kafem",
 scene:"Garson kafesini ve bu sabahki ilginç müşterisini anlatıyor.",
 lines:[
  [
   "cisnik",
   "Dobrý den. Jsem číšník. Pracuji v kavárně na Vinohradech.",
   "İyi günler. Ben garsonum. Vinohrady'de bir kafede çalışıyorum."
  ],
  ["cisnik","Dnes ráno je tady {g:paní|pán} z Kanady.","Bu sabah burada Kanadalı bir {g:hanım|bey} var."],
  [
   "cisnik",
   "Chce kávu s javorovým sirupem! Javorový sirup nemáme.",
   "Akçaağaç şuruplu kahve istiyor! Akçaağaç şurubumuz yok."
  ],
  ["cisnik","Dá si kávu s mlékem, bez cukru. A medovník.","Sütlü, şekersiz kahve alıyor. Bir de medovník."],
  [
   "cisnik",
   "Medovník je dort s medem. Je výborný – a {g:paní|pánovi} chutná!",
   "Medovník ballı bir pasta. Harika, {g:hanım da|bey de} çok beğeniyor!"
  ],
  ["cisnik","Zítra máme kávu s medem. Pro Kanadu!","Yarın ballı kahvemiz var. Kanada için!"]
 ],
 words:[["kavárna","kafe"],["káva","kahve"],["mléko","süt"],["cukr","şeker"],["bez","-sız"],["číšník","garson"]],
 q:[
  ["Garson nerede çalışıyor?",["v kavárně","v potravinách","v ateliéru"]],
  ["Kafede ne yok?",["javorový sirup","káva","voda"]],
  ["Yarın ne var?",["káva s medem","čaj zdarma","dort zdarma"]]
 ]
},
{
 id:"g3",
 day:3,
 sec:40,
 title:"Můj obchod",
 ttr:"Benim dükkânım",
 scene:"Kasiyer Věra cuma akşamını anlatıyor.",
 lines:[
  ["vera","Jmenuji se Věra. Jsem v potravinách každý den.","Benim adım Věra. Her gün bakkaldayım."],
  ["vera","Rohlík stojí čtyři koruny, chleba čtyřicet.","Rohlík dört kron, ekmek kırk."],
  ["vera","Dnes jsou jablka v akci. Kilo jenom třicet korun.","Bugün elmalar indirimde. Kilosu sadece otuz kron."],
  [
   "vera",
   "Večer je tady paní {A}. Má seznam od Jakuba.",
   "Akşam {A} {g:Hanım|Bey} geliyor. Elinde Jakub'un listesi var."
  ],
  [
   "vera",
   "Na seznamu: chleba, máslo, sýr… a pivo, pivo, pivo! Ha ha.",
   "Listede: ekmek, tereyağı, peynir… ve bira, bira, bira! Ha ha."
  ],
  [
   "vera",
   "Dohromady tři sta třicet korun. {g:Paní|Pan} {A} platí kartou.",
   "Toplam üç yüz otuz kron. {A} {g:Hanım|Bey} kartla ödüyor."
  ]
 ],
 words:[["tři","üç"],["čtyři","dört"],["třicet","otuz"],["čtyřicet","kırk"],["koruna","kron"],["seznam","liste"]],
 q:[
  ["Rohlík ne kadar?",["čtyři koruny","čtyřicet korun","deset korun"]],
  ["Elmanın kilosu ne kadar?",["třicet korun","šedesát korun","padesát korun"]],
  ["{A} nasıl ödüyor?",["kartou","hotově","neplatí"]]
 ]
},
{
 id:"g4",
 day:4,
 sec:35,
 title:"Můj nový byt",
 ttr:"Yeni evim",
 scene:"{A} yeni evini ve kutuların arasındaki ilk akşamını anlatıyor.",
 lines:[
  [0,"Jsem doma. To je můj nový byt na Vinohradech.","Evdeyim. Bu benim Vinohrady'deki yeni evim."],
  [0,"Tady je kuchyně. Je malá. Tam je ložnice a koupelna.","Burası mutfak. Küçük. Orada yatak odası ve banyo var."],
  [
   0,
   "A tady je moje pracovna! Mám tady stůl, židli, lampu a knihy.",
   "Burası da benim çalışma odam! Burada masam, sandalyem, lambam ve kitaplarım var."
  ],
  [0,"Tady je krabice, krabice, krabice…","Burada kutu, kutu, kutu…"],
  [
   0,
   "A klíče? Klíče jsou v lednici. A mléko je v krabici s knihami!",
   "Ya anahtarlar? Anahtarlar buzdolabında. Süt de kitap kutusunda!"
  ]
 ],
 words:[
  ["byt","daire, ev"],
  ["krabice","kutu"],
  ["lampa","lamba"],
  ["stůl","masa"],
  ["židle","sandalye"],
  ["lednice","buzdolabı"]
 ],
 q:[
  ["Mutfak nasıl?",["malá","velká","nová"]],
  ["Çalışma odasında neler var?",["stůl, židle, lampa a knihy","postel a skříň","gauč a zrcadlo"]],
  ["Her yerde ne var?",["krabice","postel","lednice"]]
 ]
},
{
 id:"g5",
 day:5,
 sec:35,
 title:"Já a kafe",
 ttr:"Ben ve kahve",
 scene:"Tomáš kendini ve ofisteki ilk sabahı anlatıyor.",
 lines:[
  ["tomas","Ahoj! Já jsem Tomáš. Jsem architekt a jsem z Ostravy.","Selam! Ben Tomáš. Mimarım ve Ostravalıyım."],
  ["tomas","Teď jsem v Praze, v ateliéru na Andělu.","Şimdi Prag'dayım, Anděl'deki bir mimarlık ofisinde."],
  [
   "tomas",
   "Kafe číslo jedna, kafe číslo dvě, kafe číslo tři…",
   "Bir numaralı kahve, iki numaralı kahve, üç numaralı kahve…"
  ],
  [
   "tomas",
   "Dnes je tady {g:nová kolegyně|nový kolega}. Je z Kanady a je {g:architektka|architekt}.",
   "Bugün yeni bir meslektaşımız var. Kanadalı ve mimar."
  ],
  [
   "tomas",
   "A pan Dvořák? Pan Dvořák říká: tři kafe – ano, čtyři – ne!",
   "Ya Bay Dvořák? Bay Dvořák diyor ki: üç kahve olur, dört olmaz!"
  ]
 ],
 words:[
  ["já","ben"],
  ["ty","sen"],
  ["vy","siz"],
  ["ateliér","mimarlık ofisi, stüdyo"],
  ["kolega","iş arkadaşı, meslektaş"],
  ["pan","bay, … Bey"]
 ],
 q:[
  ["Tomáš nerede çalışıyor?",["v ateliéru na Andělu","v kavárně","doma"]],
  ["Yeni meslektaş ne iş yapıyor?",["Je {g:architektka|architekt}.","Je číšník.","Je šéf."]],
  ["Şefe göre kaç kahve olur?",["tři – ano, čtyři – ne","pět","jedna"]]
 ]
},
{
 id:"g6",
 day:6,
 sec:35,
 title:"Já a jízdenka",
 ttr:"Ben ve bilet",
 scene:"Jakub, {A'i} metroya götürdüğü sabahı anlatıyor.",
 lines:[
  [
   "jakub",
   "Jsem Jakub. Pracuji doma, ale dnes jedu metrem.",
   "Ben Jakub. Evden çalışıyorum ama bugün metroya biniyorum."
  ],
  ["jakub","Třicet minut stojí třicet korun, devadesát minut čtyřicet.","Otuz dakika otuz kron, doksan dakika kırk."],
  [
   "jakub",
   "Linka A – dvě stanice – Můstek. Přestup. Linka B – tři stanice – Anděl.",
   "A hattı, iki durak, Můstek. Aktarma. B hattı, üç durak, Anděl."
  ],
  ["jakub","Čtrnáct, patnáct minut. {A} má jízdenku.","On dört, on beş dakika. {A'in} bileti var."],
  [
   "jakub",
   "A já? Já nemám jízdenku! Ještě jedna – čtyřicet korun.",
   "Ya ben? Benim biletim yok! Bir tane daha: kırk kron."
  ]
 ],
 words:[
  ["čtrnáct","on dört"],
  ["patnáct","on beş"],
  ["metro","metro"],
  ["stanice","istasyon, durak"],
  ["linka","hat"],
  ["jízdenka","bilet"]
 ],
 q:[
  ["Jakub bugün neyle gidiyor?",["metrem","na kole","pěšky"]],
  ["A hattında kaç durak?",["dvě stanice","tři stanice","deset stanic"]],
  ["Jakub'da ne yok?",["jízdenka","metro","karta"]]
 ]
},
{
 id:"g7",
 day:7,
 sec:35,
 title:"Jedu do Prahy",
 ttr:"Prag'a gidiyorum",
 scene:"Klára trende, Brno'dan Prag'a giderken hızlı hızlı anlatıyor.",
 lines:[
  [
   "klara",
   "Ahoj! Já jsem Klára. Bydlím v Brně a jsem grafička.",
   "Selam! Ben Klára. Brno'da oturuyorum, grafik tasarımcıyım."
  ],
  [
   "klara",
   "Dnes jedu vlakem do Prahy. Proč? Protože tam je můj bratr Jakub.",
   "Bugün trenle Prag'a gidiyorum. Neden? Çünkü orada kardeşim Jakub var."
  ],
  ["klara","Vlak má zpoždění. Dvacet minut!","Tren rötarlı. Yirmi dakika!"],
  ["klara","Micka nespí, nejí a nemá ráda vlak.","Micka uyumuyor, yemiyor ve treni sevmiyor."],
  ["klara","Já jsem vegetariánka. Nejím maso. A mám hlad!","Ben vejetaryenim. Et yemem. Ve açım!"]
 ],
 words:[
  ["jak?","nasıl?"],
  ["proč?","neden?"],
  ["protože","çünkü"],
  ["vlak","tren"],
  ["zpoždění","rötar, gecikme"],
  ["maso","et"]
 ],
 q:[
  ["Klára neyle geliyor?",["vlakem","metrem","na kole"]],
  ["Micka ne yapmıyor?",["nespí a nejí","nemluví","neběhá"]],
  ["Klára nasıl hissediyor?",["Mám hlad!","Je mi zima.","Jsem unavená."]]
 ]
},
{
 id:"g8",
 day:8,
 sec:35,
 title:"Já a kolo",
 ttr:"Ben ve bisiklet",
 scene:"Petr cumartesi sabahını ve Náplavka'daki \"kazayı\" anlatıyor.",
 lines:[
  ["petr","Dobrý den, já jsem Petr. Jsem učitel češtiny.","İyi günler, ben Petr. Çekçe öğretmeniyim."],
  [
   "petr",
   "Mám rád kolo. Jezdím na kole každý den – i v dešti.",
   "Bisikleti severim. Her gün bisiklete binerim, yağmurda bile."
  ],
  [
   "petr",
   "Dnes je sobota a jedu na Náplavku. Je tady trh.",
   "Bugün cumartesi ve Náplavka'ya gidiyorum. Burada pazar var."
  ],
  ["petr","Sýr, med, klobásy… Med je drahý, ale dobrý.","Peynir, bal, sucuk… Bal pahalı ama güzel."],
  [
   "petr",
   "Pozor! Tady je {g:žena|muž} a já jsem na kole! Promiňte!",
   "Dikkat! Burada bir kadın var ve ben bisikletteyim! Pardon!"
  ]
 ],
 words:[
  ["trh","pazar"],
  ["drahý","pahalı"],
  ["dobrý","iyi, güzel, lezzetli"],
  ["kolo","bisiklet"],
  ["pozor!","dikkat!"],
  ["každý den","her gün"]
 ],
 q:[
  ["Petr ne iş yapıyor?",["Je učitel češtiny.","Je architekt.","Je číšník."]],
  ["Petr ne zaman bisiklete biner?",["každý den – i v dešti","jenom v sobotu","v neděli"]],
  ["Pazarda neler var?",["sýr, med, klobásy","knihy","kola"]]
 ]
},
{
 id:"g9",
 day:9,
 sec:35,
 title:"Můj trénink",
 ttr:"Benim antrenmanım",
 scene:"Tomáš spor salonundaki gününü anlatıyor.",
 lines:[
  ["tomas","Já jsem Tomáš. Chodím do fitka každý den.","Ben Tomáš. Her gün spor salonuna giderim."],
  [
   "tomas",
   "Ráno posilovna: deset minut běžím, potom ruce, nohy a břicho.",
   "Sabah ağırlık salonu: on dakika koşarım, sonra kollar, bacaklar ve karın."
  ],
  ["tomas","Jóga? Jóga je pro mě těžká. Moje záda…","Yoga mı? Yoga benim için zor. Sırtım…"],
  [
   "tomas",
   "Ale dnes jsem na józe. V sedm. {g:Kolegyně|Kolega} {A} má {g:ráda|rád} jógu.",
   "Ama bugün yogadayım. Saat yedide. Meslektaşım {A} yogayı sever."
  ],
  ["tomas","A já? Já spím! Ha ha. Jóga je relax.","Ya ben? Uyuyorum! Ha ha. Yoga rahatlama."]
 ],
 words:[
  ["fitko","spor salonu"],
  ["posilovna","ağırlık salonu"],
  ["jóga","yoga"],
  ["chodit","gitmek"],
  ["každý den","her gün"],
  ["běžet","koşmak"]
 ],
 q:[
  ["Tomáš spor salonuna ne sıklıkla gider?",["každý den","v sobotu","jednou"]],
  ["Yoga Tomáš için nasıl?",["těžká","lehká","krásná"]],
  ["Yogada Tomáš ne yapıyor?",["spí","běží","pije kafe"]]
 ]
},
{
 id:"g10",
 day:10,
 sec:40,
 title:"Keramika v sobotu",
 ttr:"Cumartesi seramik",
 scene:"Věra her cumartesi gittiği seramik atölyesini anlatıyor.",
 lines:[
  [
   "vera",
   "Každou sobotu dělám keramiku. Obchod je práce, keramika je relax.",
   "Her cumartesi seramik yaparım. Dükkân iş, seramik rahatlama."
  ],
  ["vera","Dnes dělám hrnek pro vnučku. Je jí pět let.","Bugün torunum için kupa yapıyorum. Beş yaşında."],
  ["vera","Hrnek je modrý a žlutý. Moje vnučka má ráda žlutou barvu.","Kupa mavi ve sarı. Torunum sarı rengi sever."],
  [
   "vera",
   "{g:Paní|Pan} {A} je tady taky. Dělá misku – modrou, jako Vltava.",
   "{A} {g:Hanım da|Bey de} burada. Bir kâse yapıyor, mavi, Vltava gibi."
  ],
  [
   "vera",
   "Hotové je to za dva týdny. Keramika – to je trpělivost.",
   "İki hafta sonra hazır olur. Seramik sabır demek."
  ]
 ],
 words:[
  ["keramika","seramik"],
  ["každou sobotu","her cumartesi"],
  ["obchod","dükkân"],
  ["práce","iş"],
  ["relax","rahatlama"],
  ["vnučka","kız torun"]
 ],
 q:[
  ["Věra için seramik nedir?",["relax","práce","obchod"]],
  ["Kupa hangi renkler?",["modrý a žlutý","červený","bílý"]],
  ["Věra'ya göre seramik ne demek?",["trpělivost","rychle","zábava"]]
 ]
},
{
 id:"g11",
 day:11,
 sec:40,
 title:"Zima v Kanadě, podzim v Praze",
 ttr:"Kanada'da kış, Prag'da sonbahar",
 scene:"{A} Toronto'daki kışı ve Prag'daki sonbaharı karşılaştırıyor.",
 lines:[
  [0,"Jsem z Kanady, z Toronta. V Kanadě je zima dlouhá.","Kanadalıyım, Toronto'dan. Kanada'da kış uzun."],
  [0,"V listopadu je v Torontu minus deset a hodně sněží.","Kasımda Toronto'da eksi on ve çok kar yağar."],
  [
   0,
   "Tady v Praze je teď podzim. Prší, fouká vítr a ráno je mlha.",
   "Burada Prag'da şimdi sonbahar. Yağmur yağıyor, rüzgâr esiyor, sabahları sis var."
  ],
  [0,"Já běhám každé ráno – i v dešti, i v mlze.","Ben her sabah koşarım, yağmurda da, siste de."],
  [0,"Mám {g:ráda|rád} podzim v Praze. Barvy jsou krásné.","Prag'da sonbaharı seviyorum. Renkler çok güzel."]
 ],
 words:[
  ["fouká vítr","rüzgâr esiyor"],
  ["mlha","sis"],
  ["minus","eksi"],
  ["podzim","sonbahar"],
  ["zima","kış; soğuk"],
  ["listopad","kasım"]
 ],
 q:[
  ["Toronto'da kasımda hava nasıl?",["minus deset a sněží","třicet stupňů","svítí slunce"]],
  ["Prag'da şimdi hangi mevsim?",["podzim","zima","léto"]],
  ["{A} ne zaman koşar?",["každé ráno","v sobotu","večer"]]
 ]
},
{
 id:"g12",
 day:12,
 sec:35,
 title:"Můj první kurz",
 ttr:"İlk kursum",
 scene:"{A} pazartesi akşamki ilk Çekçe dersini anlatıyor.",
 lines:[
  [0,"Je pondělí a večer mám kurz češtiny.","Pazartesi ve akşam Çekçe kursum var."],
  [
   0,
   "Učitel je Petr. Je zase mokrý – jezdí na kole i v dešti.",
   "Öğretmen Petr. Yine ıslak; yağmurda bile bisiklete biniyor."
  ],
  [
   0,
   "Ve volném čase čtu, poslouchám hudbu a chodím do galerie.",
   "Boş zamanımda okurum, müzik dinlerim ve galeriye giderim."
  ],
  [
   0,
   "Petr hraje na kytaru, ale nezpívá. Když zpívá, jeho pes pláče!",
   "Petr gitar çalıyor ama şarkı söylemiyor. Söylediğinde köpeği ağlıyor!"
  ],
  [
   0,
   "Úkol: tento týden je kultura. Galerie, koncert, divadlo, kino.",
   "Ödev: bu hafta kültür haftası. Galeri, konser, tiyatro, sinema."
  ]
 ],
 words:[
  ["dělat","yapmak"],
  ["chodit","gitmek"],
  ["jezdit","gitmek, binmek"],
  ["poslouchat","dinlemek"],
  ["zpívat","şarkı söylemek"],
  ["kytara","gitar"]
 ],
 q:[
  ["Kurs ne zaman?",["v pondělí večer","v sobotu ráno","ve čtvrtek"]],
  ["Petr neden ıslak?",["Jezdí na kole i v dešti.","Je v řece.","Pije vodu."]],
  ["Ödev listesinde neler var?",["galerie, koncert, divadlo, kino","posilovna a jóga","keramika"]]
 ]
},
{
 id:"g13",
 day:13,
 sec:40,
 title:"V galerii",
 ttr:"Galeride",
 scene:"Klára salı günü {A'le} gittiği galeriyi anlatıyor.",
 lines:[
  ["klara","Jsem grafička a mám ráda moderní umění.","Grafik tasarımcıyım ve modern sanatı severim."],
  ["klara","Dnes je úterý a mám volno. Jsem ve Veletržním paláci.","Bugün salı ve iznim var. Veletržní palác'tayım."],
  [
   "klara",
   "Ten velký obraz je modrý, červený a žlutý. To je Kupka.",
   "Şu büyük resim mavi, kırmızı ve sarı. Bu Kupka."
  ],
  [
   "klara",
   "Ta malá socha je kočka. Tlustá kočka… jako moje Micka!",
   "Şu küçük heykel bir kedi. Şişman bir kedi… benim Micka gibi!"
  ],
  [
   "klara",
   "Moderní umění je zajímavé. A {A} je teď {g:moje kamarádka|můj kamarád} – tykáme si!",
   "Modern sanat ilginç. {A} da artık arkadaşım; senli benli konuşuyoruz!"
  ]
 ],
 words:[
  ["umění","sanat"],
  ["moderní","modern"],
  ["jaký","nasıl? ne tür?"],
  ["velký","büyük"],
  ["malý","küçük"],
  ["obraz","resim, tablo"]
 ],
 q:[
  ["Klára bugün neden boş?",["Je úterý a má volno.","Je nemocná.","Je sobota."]],
  ["Klára neyi sever?",["moderní umění","staré obrazy","balet"]],
  ["Klára ve {A} artık nasıl konuşuyor?",["tykají si","vykají si","mluví anglicky"]]
 ]
},
{
 id:"g14",
 day:14,
 sec:40,
 title:"Moje rodina",
 ttr:"Ailem",
 scene:"{A} masasındaki fotoğraflara bakarak ailesini anlatıyor.",
 lines:[
  [0,"To je moje rodina. Moje máma a můj táta bydlí v Torontu.","Bu benim ailem. Annem ve babam Toronto'da oturuyor."],
  [
   0,
   "Moje babička je z Prahy. Od roku šedesát osm bydlí v Kanadě.",
   "Büyükannem Praglı. 1968'den beri Kanada'da oturuyor."
  ],
  [0,"Doma mluví vždycky česky. A moje jméno je od babičky.","Evde hep Çekçe konuşur. Benim adım da büyükannemden."],
  [0,"Náš pes Max je u táty, v Kanadě.","Köpeğimiz Max babamın yanında, Kanada'da."],
  [
   0,
   "Tomáš má rodinu v Ostravě. Jeho babička peče nejlepší koláče.",
   "Tomáš'ın ailesi Ostrava'da. Onun büyükannesi en güzel kekleri yapar."
  ]
 ],
 words:[["rodina","aile"],["jméno","isim"],["jeho","onun"],["nejlepší","en iyi"]],
 q:[
  ["Büyükanne evde nasıl konuşur?",["vždycky česky","anglicky","málo"]],
  ["Köpeklerinin adı ne?",["Max","Bobík","Micka"]],
  ["Tomáš'ın büyükannesi ne yapar?",["peče nejlepší koláče","hraje hokej","běhá"]]
 ]
},
{
 id:"g15",
 day:15,
 sec:35,
 title:"V Rudolfinu",
 ttr:"Rudolfinum'da",
 scene:"Tomáš konser akşamını anlatıyor.",
 lines:[
  [
   "tomas",
   "Dnes jsem v Rudolfinu. Česká filharmonie hraje Dvořáka.",
   "Bugün Rudolfinum'dayım. Çek Filarmoni Dvořák çalıyor."
  ],
  ["tomas","Mám sako. Moje jediné sako!","Ceketim var. Tek ceketim!"],
  ["tomas","Je přestávka. Dáme si dvě vody a čtyři chlebíčky.","Ara. İki su ve dört chlebíček alıyoruz."],
  ["tomas","Chlebíčky jsou výborné: šunka, vajíčka, okurky.","Chlebíčekler harika: jambon, yumurta, turşu."],
  [
   "tomas",
   "Ale pozor: symfonie má čtyři věty. Já tleskám mezi větami…",
   "Ama dikkat: senfoninin dört bölümü var. Ben bölümler arasında alkışlıyorum…"
  ],
  [
   "tomas",
   "A paní vedle je přísná. Teď už netleskám. Slibuju!",
   "Yanımdaki hanım da sert bakıyor. Artık alkışlamıyorum. Söz!"
  ]
 ],
 words:[
  ["přestávka","ara, teneffüs"],
  ["tleskat","alkışlamak"],
  ["mezi","arasında"],
  ["věta","bölüm; cümle"],
  ["vedle","yanında"],
  ["dáme si","alalım"]
 ],
 q:[
  ["Çek Filarmoni ne çalıyor?",["Dvořáka","Mozarta","pop"]],
  ["Tomáš'ın kaç ceketi var?",["jediné sako","dvě saka","žádné sako"]],
  ["Chlebíčekte neler var?",["šunka, vajíčka, okurky","med","sýr a pivo"]]
 ]
},
{
 id:"g16",
 day:16,
 sec:35,
 title:"Můj den",
 ttr:"Benim günüm",
 scene:"Şef pan Dvořák kendi iş gününü anlatıyor.",
 lines:[
  [
   "dvorak",
   "Jsem Dvořák, šéf ateliéru. Každý den jsem tady v osm.",
   "Ben Dvořák, ofisin şefi. Her gün saat sekizde buradayım."
  ],
  ["dvorak","Práce je práce. V devět piju čaj – ne kafe.","İş iştir. Dokuzda çay içerim, kahve değil."],
  [
   "dvorak",
   "Dnes v deset máme schůzku s klientem. Je to půl hodiny.",
   "Bugün saat onda müşteriyle toplantımız var. Yarım saat sürecek."
  ],
  [
   "dvorak",
   "{g:Paní|Pan} {A} je tady vždycky přesně. Ráno běhá – v šest!",
   "{A} {g:Hanım|Bey} hep tam zamanında burada. Sabahları koşuyor, altıda!"
  ],
  ["dvorak","Tomáš? Tomáš je tady ve čtvrt na deset.","Tomáš mı? Tomáš dokuzu çeyrek geçe geliyor."]
 ],
 words:[
  ["v deset","saat onda"],
  ["čtvrt na deset","dokuzu çeyrek geçe"],
  ["půl hodiny","yarım saat"],
  ["schůzka","toplantı"],
  ["klient","müşteri"],
  ["přesně","tam, tam zamanında"]
 ],
 q:[
  ["Şef ofise kaçta gelir?",["v osm","v devět","v deset"]],
  ["Şef dokuzda ne içer?",["čaj","kafe","vodu"]],
  ["Toplantı ne kadar sürüyor?",["půl hodiny","hodinu","deset minut"]]
 ]
},
{
 id:"g17",
 day:17,
 sec:40,
 title:"Balet",
 ttr:"Bale",
 scene:"Jakub perşembe akşamı Ulusal Tiyatro'daki baleyi anlatıyor.",
 lines:[
  [
   "jakub",
   "Je čtvrtek, za pět minut sedm. Jsem v Národním divadle.",
   "Perşembe, yediye beş var. Ulusal Tiyatro'dayım."
  ],
  ["jakub","Tramvaj dvacet dva je zase pozdě!","Yirmi iki numaralı tramvay yine geç kaldı!"],
  [
   "jakub",
   "Balet je Labutí jezero. Začátek v sedm, přestávka v osm, konec v půl desáté.",
   "Bale Kuğu Gölü. Başlangıç yedide, ara sekizde, bitiş dokuz buçukta."
  ],
  ["jakub","Dvě a půl hodiny! A já mám hlad.","İki buçuk saat! Ben de açım."],
  ["jakub","O přestávce jsou chlebíčky. Uf.","Arada chlebíček var. Oh."],
  ["jakub","Labutě tancují… a já spím. Pšt!","Kuğular dans ediyor… ben de uyuyorum. Şşşt!"]
 ],
 words:[
  ["za pět minut sedm","yediye beş var"],
  ["v osm","sekizde"],
  ["půl","buçuk"],
  ["čtvrt","çeyrek"],
  ["hodina","saat"],
  ["začátek","başlangıç"]
 ],
 q:[
  ["Ara saat kaçta?",["v osm","v sedm","v půl desáté"]],
  ["Arada ne var?",["chlebíčky","pivo","popcorn"]],
  ["Jakub balede ne yapıyor?",["spí","tancuje","zpívá"]]
 ]
},
{
 id:"g18",
 day:18,
 sec:35,
 title:"Kultura každý den",
 ttr:"Her gün kültür",
 scene:"{A} cuma akşamı sinemada haftasını anlatıyor.",
 lines:[
  [0,"Je pátek. Jsem v kině Lucerna s Jakubem.","Cuma. Jakub'la Lucerna sinemasındayım."],
  [0,"V pasáži je kůň – vzhůru nohama! Praha je trochu bláznivá.","Pasajda bir at var, baş aşağı! Prag biraz çılgın."],
  [0,"Díváme se na český film s anglickými titulky.","İngilizce altyazılı bir Çek filmi izliyoruz."],
  [0,"Jakub si dá pivo, já si dám popcorn.","Jakub bira alıyor, ben patlamış mısır."],
  [0,"A zítra, v sobotu, muzeum. Těším se!","Yarın da, cumartesi, müze. Sabırsızlanıyorum!"]
 ],
 words:[
  ["kino","sinema"],
  ["film","film"],
  ["titulky","altyazı"],
  ["anglický","İngiliz, İngilizce"],
  ["kůň","at"],
  ["vzhůru nohama","baş aşağı"]
 ],
 q:[
  ["Bugün hangi gün?",["pátek","sobota","čtvrtek"]],
  ["Jakub ne alıyor?",["pivo","popcorn","čaj"]],
  ["Yarın ne var?",["muzeum","koncert","kurz"]]
 ]
},
{
 id:"g19",
 day:19,
 sec:35,
 title:"Moje sobota",
 ttr:"Benim cumartesim",
 scene:"Jakub cumartesi gününü anlatıyor.",
 lines:[
  ["jakub","Je sobota. Vstávám v sedm, jako každý den.","Cumartesi. Her günkü gibi yedide kalkıyorum."],
  [
   "jakub",
   "Dělám snídani: chleba, máslo, marmeláda. {A} ještě spí.",
   "Kahvaltı hazırlıyorum: ekmek, tereyağı, reçel. {A} hâlâ uyuyor."
  ],
  ["jakub","Dopoledne jde {A} do muzea. Já uklízím.","Öğleden önce {A} müzeye gidiyor. Ben temizlik yapıyorum."],
  ["jakub","Byt je hrozný. A prádlo je ještě v pračce!","Ev berbat. Çamaşırlar da hâlâ makinede!"],
  [
   "jakub",
   "Večer vařím já. Dnes svíčkovou, jako moje máma.",
   "Akşam yemeği ben yapıyorum. Bugün svíčková, annem gibi."
  ],
  ["jakub","A nádobí? Nádobí myje {A}. Dohoda!","Ya bulaşık? Bulaşığı {A} yıkıyor. Anlaştık!"]
 ],
 words:[
  ["vstávat","kalkmak"],
  ["snídaně","kahvaltı"],
  ["chleba","ekmek"],
  ["marmeláda","reçel"],
  ["uklízet","temizlik yapmak, toplamak"],
  ["nádobí","bulaşık"]
 ],
 q:[
  ["Jakub kahvaltıda ne hazırlıyor?",["chleba, máslo, marmeláda","kávu a dort","svíčkovou"]],
  ["{A} müzedeyken Jakub ne yapıyor?",["Uklízí.","Spí.","Běhá."]],
  ["Çamaşırlar nerede?",["v pračce","v kuchyni","v obchodě"]]
 ]
},
{
 id:"g20",
 day:20,
 sec:35,
 title:"Já a schody",
 ttr:"Ben ve merdivenler",
 scene:"Paní Nováková müze gününü anlatıyor.",
 lines:[
  ["novakova","Je mi sedmdesát dva let. Ale nohy mě nebolí!","Yetmiş iki yaşındayım. Ama ayaklarım ağrımıyor!"],
  [
   "novakova",
   "Dnes jsem v Národním muzeu. {g:Paní|Pan} {A} je tady se mnou.",
   "Bugün Ulusal Müze'deyim. {A} {g:Hanım da|Bey de} benimle."
  ],
  ["novakova","Tady je velryba – dlouhá dvacet dva metry!","İşte balina: yirmi iki metre uzunluğunda!"],
  ["novakova","Nahoře je kopule. Výtah? Ne. Jdu pěšky!","Yukarıda kubbe var. Asansör mü? Hayır. Yürüyerek çıkıyorum!"],
  [
   "novakova",
   "Dole je kavárna. Dám si čaj a kousek dortu. Je mi teplo.",
   "Aşağıda kafe var. Çay ve bir dilim pasta alıyorum. Sıcakladım."
  ]
 ],
 words:[
  ["muzeum","müze"],
  ["bolet","ağrımak"],
  ["noha","ayak, bacak"],
  ["velryba","balina"],
  ["dlouhý","uzun"],
  ["metr","metre"]
 ],
 q:[
  ["Nováková Hanım kaç yaşında?",["sedmdesát dva","šedesát","osmdesát"]],
  ["Kubbeye nasıl çıkıyor?",["pěšky","výtahem","na kole"]],
  ["Kafede ne alıyor?",["čaj a kousek dortu","pivo","kávu s mlékem"]]
 ]
},
{
 id:"g21",
 day:21,
 sec:35,
 title:"Kolo a déšť",
 ttr:"Bisiklet ve yağmur",
 scene:"Petr cumartesi Troja turunu anlatıyor.",
 lines:[
  [
   "petr",
   "Jezdím na kole každý den. Dnes je sobota a jedu do Troji.",
   "Her gün bisiklete binerim. Bugün cumartesi ve Troja'ya gidiyorum."
  ],
  [
   "petr",
   "Nejdřív rovně, u řeky. Potom doleva, přes most, a doprava do parku.",
   "Önce dümdüz, nehrin yanından. Sonra sola, köprünün üstünden, sonra sağa, parka."
  ],
  ["petr","V Troji je zámek a zoo.","Troja'da şato ve hayvanat bahçesi var."],
  ["petr","Dnes je slunce. To je zázrak!","Bugün güneş var. Bu bir mucize!"],
  [
   "petr",
   "Ale… moment. A teď? Prší. Jako vždycky! To nic. Perfektní!",
   "Ama… bir dakika. Ya şimdi? Yağmur yağıyor. Her zamanki gibi! Önemli değil. Mükemmel!"
  ]
 ],
 words:[
  ["jezdit","binmek, gitmek"],
  ["na kole","bisikletle"],
  ["do","-e, -a"],
  ["přes","üstünden, karşıya"],
  ["rovně","dümdüz"],
  ["most","köprü"]
 ],
 q:[
  ["Önce nasıl gidiyorlar?",["rovně, u řeky","doleva","přes most"]],
  ["Troja'da neler var?",["zámek a zoo","kino","muzeum"]],
  ["Sonunda hava nasıl?",["Prší.","Sněží.","Je krásně."]]
 ]
},
{
 id:"g22",
 day:22,
 sec:35,
 title:"Jsem {g:nemocná|nemocný}",
 ttr:"Hastayım",
 scene:"{A} pazartesi sabahı doktordan dönünce anlatıyor.",
 lines:[
  [0,"Je pondělí a je mi špatně.","Pazartesi ve kendimi kötü hissediyorum."],
  [0,"Bolí mě hlava, bolí mě břicho a bolí mě v krku.","Başım ağrıyor, karnım ağrıyor, boğazım ağrıyor."],
  [0,"V noci mám horečku – třicet osm a půl. A kašlu.","Geceleri ateşim var, otuz sekiz buçuk. Öksürüyorum da."],
  [0,"Tři dny doma, čaj s medem a hodně spát.","Üç gün evde, ballı çay ve bol uyku."],
  [
   0,
   "A běhání? Tento týden žádné běhání. Ani ráno! To je pro mě těžké.",
   "Ya koşu? Bu hafta koşu yok. Sabah da yok! Bu benim için zor."
  ]
 ],
 words:[
  ["je mi špatně","kendimi kötü hissediyorum"],
  ["bolí mě v krku","boğazım ağrıyor"],
  ["krk","boğaz, boyun"],
  ["horečka","ateş"],
  ["v noci","geceleri"],
  ["kašlat","öksürmek"]
 ],
 q:[
  ["Ateş ne zaman?",["v noci","ráno","celý den"]],
  ["Doktora göre ne yapmalı?",["tři dny doma, čaj s medem a spát","běhat každé ráno","pracovat"]],
  ["{A} için ne zor?",["žádné běhání","žádný čaj","žádná práce"]]
 ]
},
{
 id:"g23",
 day:23,
 sec:35,
 title:"Formulář a balík",
 ttr:"Form ve paket",
 scene:"{A} resmi işlerle geçen gününü anlatıyor.",
 lines:[
  [0,"Dnes mám formulář z úřadu pro cizince. Je to těžké.","Bugün yabancılar dairesinden bir formum var. Zor."],
  [0,"Potřebuji adresu, číslo pasu a razítko.","Adres, pasaport numarası ve mühür lazım."],
  [
   0,
   "Zítra jdu na úřad. Je otevřeno od osmi do pěti. V pátek je zavřeno.",
   "Yarın daireye gidiyorum. Sekizden beşe açık. Cuma kapalı."
  ],
  [0,"A potom pošta: mám balík z Kanady!","Sonra da postane: Kanada'dan paketim var!"],
  [0,"Javorový sirup od mámy. A zítra palačinky!","Annemden akçaağaç şurubu. Yarın da krep!"]
 ],
 words:[
  ["formulář","form"],
  ["úřad","resmi daire"],
  ["adresa","adres"],
  ["pas","pasaport"],
  ["razítko","mühür, kaşe"],
  ["od osmi do pěti","sekizden beşe"]
 ],
 q:[
  ["Daire hangi saatler arasında açık?",["od osmi do pěti","od deseti do dvou","celý den"]],
  ["Paketin içinde ne var?",["javorový sirup","knihy","kafe"]],
  ["Paket kimden?",["od mámy","od Kláry","od pana Dvořáka"]]
 ]
},
{
 id:"g24",
 day:24,
 sec:40,
 title:"Oslava pro mámu",
 ttr:"Annem için parti",
 scene:"Klára annesinin sürpriz doğum günü planını anlatıyor.",
 lines:[
  [
   "klara",
   "Ahoj, já jsem Klára. Moje máma má příští sobotu narozeniny.",
   "Selam, ben Klára. Annemin gelecek cumartesi doğum günü."
  ],
  [
   "klara",
   "Bude jí šedesát! Uděláme oslavu – překvapení. Máma nic neví.",
   "Altmış yaşında olacak! Sürpriz parti yapacağız. Annemin hiçbir şeyden haberi yok."
  ],
  ["klara","Oslava bude u nás v Brně, na zahradě, ve tři.","Parti bizde, Brno'da, bahçede, saat üçte olacak."],
  ["klara","Jakub a {A} přijedou vlakem z Prahy.","Jakub ve {A} Prag'dan trenle gelecek."],
  ["klara","{A} koupí kytky. Já upeču čokoládový dort.","{A} çiçek alacak. Ben çikolatalı pasta yapacağım."],
  ["klara","A Jakub? Jakub zapomene! Pošlu mu tři zprávy.","Ya Jakub? Jakub unutacak! Ona üç mesaj göndereceğim."]
 ],
 words:[
  ["narozeniny","doğum günü"],
  ["bude jí šedesát","altmış yaşında olacak"],
  ["bude","olacak"],
  ["oslava","kutlama, parti"],
  ["překvapení","sürpriz"],
  ["nic neví","hiçbir şey bilmiyor"]
 ],
 q:[
  ["Anne ne biliyor?",["nic","všechno","trochu"]],
  ["Jakub ve {A} neyle gelecek?",["vlakem","autem","na kole"]],
  ["Klára Jakub'a kaç mesaj atacak?",["tři zprávy","jednu zprávu","deset zpráv"]]
 ]
},
{
 id:"g25",
 day:25,
 sec:35,
 title:"Revizor",
 ttr:"Kontrolör",
 scene:"Tomáš tramvayda başına geleni anlatıyor.",
 lines:[
  [
   "tomas",
   "Dnes jedeme tramvají na stavbu do Karlína. Tramvaj je plná.",
   "Bugün tramvayla Karlín'deki şantiyeye gidiyoruz. Tramvay dolu."
  ],
  ["tomas","Mám papírovou jízdenku. Ale není označená!","Kâğıt biletim var. Ama damgalanmamış!"],
  ["tomas","A potom – revizor. Kontrola jízdenek.","Sonra da kontrolör. Bilet kontrolü."],
  [
   "tomas",
   "Pokuta je tisíc pět set korun. Když platím hned, osm set.",
   "Cezası bin beş yüz kron. Hemen ödersem sekiz yüz."
  ],
  [
   "tomas",
   "Osm set korun! Příští týden chodím pěšky. A kafe? Žádné kafe!",
   "Sekiz yüz kron! Gelecek hafta yürüyorum. Ya kahve? Kahve yok!"
  ]
 ],
 words:[
  ["plný","dolu, kalabalık"],
  ["revizor","bilet kontrolörü"],
  ["kontrola","kontrol"],
  ["papírový","kâğıt"],
  ["označit","damgalamak"],
  ["pokuta","ceza"]
 ],
 q:[
  ["Tomáš'ın nasıl bir bileti var?",["papírovou jízdenku","jízdenku v aplikaci","žádnou"]],
  ["Hemen öderse ceza ne kadar?",["osm set korun","tisíc pět set korun","sto korun"]],
  ["Tomáš gelecek hafta ne yapacak?",["Chodí pěšky.","Jezdí autem.","Spí."]]
 ]
},
{
 id:"g26",
 day:26,
 sec:30,
 title:"Oslava pro mámu",
 ttr:"Annem için parti",
 scene:"Klára annesinin doğum günü partisini anlatıyor.",
 lines:[
  ["klara","V sobotu jsme měli oslavu. Mámě bylo šedesát.","Cumartesi parti verdik. Annem altmış yaşına girdi."],
  [
   "klara",
   "Máma nic nevěděla! Upekla jsem čokoládový dort.",
   "Annemin hiçbir şeyden haberi yoktu! Çikolatalı pasta yaptım."
  ],
  ["klara","Bylo tam třicet hostů a všichni zpívali.","Otuz misafir vardı ve herkes şarkı söyledi."],
  ["klara","Jakub zapomněl dárek ve vlaku… Typický Jakub!","Jakub hediyeyi trende unuttu… Tam Jakub!"],
  ["klara","Ale máma byla šťastná. Tančili jsme do noci.","Ama annem çok mutluydu. Geceye kadar dans ettik."]
 ],
 words:[["host","misafir"],["všichni","herkes"],["typický","tipik"],["šťastný","mutlu"]],
 q:[
  ["Klára ne pişirdi?",["čokoládový dort","řízky","chleba"]],
  ["Kaç misafir vardı?",["třicet hostů","deset hostů","sto hostů"]],
  ["Jakub neyi unuttu?",["dárek ve vlaku","klíče","jízdenku"]]
 ]
},
{
 id:"g27",
 day:27,
 sec:35,
 title:"Moje hospoda",
 ttr:"Benim birahanem",
 scene:"Tomáš cuma akşamını anlatıyor.",
 lines:[
  [
   "tomas",
   "Každý pátek jsem v hospodě. Velké pivo stojí padesát devět korun.",
   "Her cuma birahanedeyim. Büyük bira elli dokuz kron."
  ],
  ["tomas","Číšník dělá na tácek čárky. Jedna čárka – jedno pivo.","Garson altlığa çizgi çizer. Bir çizgi, bir bira."],
  ["tomas","Dnes je na tácku pět čárek. Tři jsou moje!","Bugün altlıkta beş çizgi var. Üçü benim!"],
  [
   "tomas",
   "{A} dnes platí za všechno. A dává spropitné deset procent.",
   "{A} bugün hepsini ödüyor. Bir de yüzde on bahşiş veriyor."
  ],
  ["tomas","Ale pivo z Ostravy je lepší. Na zdraví!","Ama Ostrava birası daha iyi. Şerefe!"]
 ],
 words:[
  ["hospoda","birahane"],
  ["čárka","çizgi"],
  ["tácek","bira altlığı"],
  ["dávat","vermek"],
  ["na zdraví!","şerefe!"],
  ["ocet","sirke"]
 ],
 q:[
  ["Tomáš ne zaman birahanede?",["každý pátek","každé ráno","v neděli"]],
  ["Bir çizgi ne demek?",["jedno pivo","jedna koruna","jeden hermelín"]],
  ["Bahşiş ne kadar?",["deset procent","pět korun","nic"]]
 ]
},
{
 id:"g28",
 day:28,
 sec:30,
 title:"Úsměv",
 ttr:"Gülümseme",
 scene:"Pan Dvořák müşteri toplantısını anlatıyor.",
 lines:[
  ["dvorak","Dnes v deset jsme měli schůzku s klientkou.","Bugün saat onda bir müşteriyle toplantımız vardı."],
  ["dvorak","Prezentaci {g:měla paní|měl pan} {A}. Česky!","Sunumu {A} yaptı. Çekçe!"],
  [
   "dvorak",
   "Zahrada na střeše, stará továrna, nové byty… Klientka byla spokojená.",
   "Çatıda bahçe, eski fabrika, yeni daireler… Müşteri memnundu."
  ],
  ["dvorak","A já? Já jsem se usmál. Ano, já!","Ya ben? Gülümsedim. Evet, ben!"],
  ["dvorak","Tomáš to viděl… a vypil kafe číslo pět.","Tomáš bunu gördü… ve beşinci kahvesini içti."]
 ],
 words:[["továrna","fabrika"],["spokojený","memnun"]],
 q:[
  ["Toplantı saat kaçtaydı?",["v deset","v osm","ve dvě"]],
  ["Müşteri nasıldı?",["spokojená","nervózní","unavená"]],
  ["Tomáš ne yaptı?",["Vypil kafe číslo pět.","Usmál se.","Spal."]]
 ]
},
{
 id:"g29",
 day:29,
 sec:40,
 title:"Moje Praha",
 ttr:"Benim Prag'ım",
 scene:"{A'in} \"Moje Praha\" sunumundan bir bölüm.",
 lines:[
  [
   0,
   "Jmenuji se {A}. Jsem {g:architektka|architekt} a v Praze bydlím měsíc.",
   "Benim adım {A}. Mimarım ve bir aydır Prag'da yaşıyorum."
  ],
  [
   0,
   "Každé ráno běhám v Riegrových sadech. Odtamtud je vidět celá Praha.",
   "Her sabah Riegrovy sady'de koşuyorum. Oradan bütün Prag görünüyor."
  ],
  [
   0,
   "Líbí se mi Vltava, tramvaje a staré domy v Karlíně.",
   "Vltava'yı, tramvayları ve Karlín'deki eski evleri seviyorum."
  ],
  [
   0,
   "Moje babička je z Prahy. Teď vím, proč ji má tak ráda.",
   "Büyükannem Praglı. Onu neden bu kadar sevdiğini şimdi anlıyorum."
  ],
  [0,"Praha je trochu bláznivá… ale je to můj nový domov.","Prag biraz çılgın… ama burası benim yeni yuvam."]
 ],
 words:[["domov","yuva, ev"]],
 q:[
  ["{A} her sabah nerede koşuyor?",["v Riegrových sadech","u Vltavy","v posilovně"]],
  ["{A} neleri seviyor?",["Vltavu, tramvaje a staré domy","déšť","hospodu"]],
  ["{A'e} göre Prag ne?",["nový domov","velké město","práce"]]
 ]
}
];
