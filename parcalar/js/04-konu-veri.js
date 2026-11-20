const KONU=[
/* Konu: dilbilgisi anlatımı; q: [soru, seçenekler], ilk seçenek doğru cevap. scripts/donustur.rb ile icerik/mufredat.json'dan üretildi; elle düzenleme. */
{
 d:1,
 t:"Çekçe nasıl okunur? Tanışma kalıpları",
 what:"Çekçe yazıldığı gibi okunur: her harf hep aynı sesi verir. İlk derste en sık kullanılan selamlaşma ve tanışma kalıplarını hazır kalıp olarak öğreniyoruz; kurallarını sonraki derslerde göreceğiz.",
 rows:[
  ["c","ts","co (tso) = ne"],
  ["j","y","jmenuji (ymenuyi) = adım"],
  ["y, ý","i, ii","dobrý (dobrii) = iyi"],
  ["č, š, ž","ç, ş, j","každé (kajdee) = her"],
  ["ě","ye","děkuji (dyekuyi) = teşekkürler"],
  ["á, é, í, ú, ů","uzun ünlü","ráno (raano) = sabah"]
 ],
 cmp:"Türkçe gibi: okunmayan harf yok, her harf hep aynı sesi verir.",
 tips:[
  "Vurgu her zaman ilk hecede: DĚ-ku-ji, NA shle-da-nou.",
  "Çizgili ünlü iki kat uzun okunur: ráno = raano.",
  "Tanımadığın birine \"vy\" (siz) ile, \"Dobrý den\" diyerek başla."
 ],
 err:"c'yi Türkçedeki gibi \"c\" okumak. Çekçede c her zaman \"ts\" sesidir: co = \"tso\".",
 ex:[
  ["Jmenuji se {A}.","Benim adım {A}."],
  ["Odkud jste?","Nerelisiniz?"],
  ["Bydlím tady, nahoře.","Burada, yukarıda oturuyorum."]
 ],
 more:[
  {
   h:"Ne iş yapıyorsunuz?",
   p:"Co děláte? hem \"ne yapıyorsunuz?\" hem \"ne iş yapıyorsunuz?\" demek. Cevapta meslek adı doğrudan gelir: Jsem architektka (kadın), Jsem architekt (erkek). Türkçedeki gibi \"bir\" kelimesi yok.",
   ex:[
    ["Co děláte? – Jsem {g:architektka|architekt}.","Ne iş yapıyorsunuz? – Mimarım."],
    ["Já jsem učitelka.","Ben öğretmenim."]
   ]
  }
 ],
 q:[
  ["\"co\" nasıl okunur?",["tso","ko","ço"]],
  ["Nerelisiniz? sorusu hangisi?",["Odkud jste?","Co děláte?","Jak se máte?"]]
 ]
},
{
 d:2,
 t:"-i hali: kávu, vodu · dám si, chci",
 what:"Bir şey sipariş ederken ya da isterken isim -i hâline girer (Çekçede 4. hal, akuzatif). Kadın isimlerinde -a → -u olur: káva → kávu, voda → vodu. Erkek ve nötr cansız isimler değişmez: čaj, mléko.",
 rows:[
  ["káva → kávu","-a → -u","kahve → kahveyi"],
  ["voda → vodu","-a → -u","su → suyu"],
  ["čaj → čaj","değişmez","çay"],
  ["mléko → mléko","değişmez","süt"],
  ["dám si …","kalıp","… alayım"],
  ["chci …","kalıp","… istiyorum"]
 ],
 cmp:"Türkçede \"kahveyi istiyorum\" gibi; ama Çekçede yalnızca -a ile biten kadın isimleri değişir.",
 tips:[
  "Restoranda en doğal kalıp: Dám si … (… alayım).",
  "s = ile (s mlékem), bez = -sız (bez cukru); bunlar şimdilik kalıp.",
  "\"nebo\" = ya da: Kávu, nebo čaj?"
 ],
 err:"\"Dám si káva\" demek. Sipariş edilen kadın isim -u alır: Dám si kávu.",
 ex:[["Dám si kávu s mlékem.","Sütlü kahve alayım."],["Chci vodu.","Su istiyorum."],["Co si dáte?","Ne alırsınız?"]],
 more:[
  {
   h:"Var mı? Var. Yok.",
   p:"Máte …? = … var mı? (kelimesi kelimesine: sizde … var mı?). Cevap: máme (var), nemáme (yok).",
   ex:[["Máte med? – Máme.","Bal var mı? – Var."],["Javorový sirup nemáme.","Akçaağaç şurubumuz yok."]]
  }
 ],
 q:[
  ["\"Kahve alayım\" hangisi?",["Dám si kávu.","Dám si káva.","Dám si kávě."]],
  ["\"Şekersiz\" hangisi?",["bez cukru","s cukrem","nebo cukr"]]
 ]
},
{
 d:3,
 t:"Sayılar 1–10, onlar, yüzler · Kolik stojí?",
 what:"Fiyat sormak için Kolik stojí …? (… ne kadar?) dersin. Sayılar 1–10 ezberlenir; onlar 20, 30, 40'tan sonra düzenlidir (padesát, šedesát…). \"jeden, dva\" cinsiyete göre değişir: jeden rohlík, jedna koruna, dvě koruny.",
 rows:[
  ["jeden / jedna / jedno","eril / dişil / nötr","bir"],
  ["dva / dvě","eril / dişil-nötr","iki"],
  ["dvacet, třicet, čtyřicet","","20, 30, 40"],
  ["padesát … devadesát","sayı + desát","50 … 90"],
  ["sto, dvě stě, tři sta","","100, 200, 300"],
  ["koruna · koruny · korun","1 · 2–4 · 5+","kron"]
 ],
 cmp:"Türkçede sayıdan sonra isim tekil kalır (beş kron); Çekçede 5 ve üstünde isim çoğul ilgi hâline girer: pět korun.",
 tips:[
  "Fiyatlar: 1 koruna, 2–4 koruny, 5 ve üstü korun.",
  "Toplam: dohromady.",
  "Sayıyı bilmiyorsan \"Prosím, napište to.\" (Lütfen yazın.) diyebilirsin."
 ],
 err:"\"pět koruny\" demek. 5 ve üstünde: pět korun.",
 ex:[
  ["Kolik stojí sýr? – Padesát korun.","Peynir ne kadar? – Elli kron."],
  ["Tři piva, prosím.","Üç bira, lütfen."],
  ["Dohromady tři sta třicet korun.","Toplam üç yüz otuz kron."]
 ],
 more:[
  {
   h:"mít: sahip olmak",
   p:"mít = sahip olmak, \"(bende) var\". mám (bende var), máte (sizde var mı), máme (bizde var). Olumsuz: nemám.",
   ex:[["Mám tašku.","Çantam var."],["Máte jablka?","Elma var mı?"]]
  }
 ],
 q:[
  ["\"Beş kron\" hangisi?",["pět korun","pět koruny","pět koruna"]],
  ["\"İki kron\" hangisi?",["dvě koruny","dva korun","dvě korun"]],
  ["60 hangisi?",["šedesát","šestdesát","šestnáct"]]
 ]
},
{
 d:4,
 t:"Eşyalar: Co je to? Kde je…? · ten, ta, to",
 what:"Çekçede her ismin cinsiyeti var: eril (stůl), dişil (lampa) ve nötr (okno). Çoğunlukla sondan anlaşılır: ünsüzle biten genelde eril, -a ile biten dişil, -o ile biten nötr. Yeri sormak için Kde je …? (tekil), Kde jsou …? (çoğul).",
 rows:[
  ["stůl, gauč, hrnek","ünsüz → eril (ten)","masa, kanepe, kupa"],
  ["lampa, židle, krabice","-a / -e → dişil (ta)","lamba, sandalye, kutu"],
  ["okno, zrcadlo","-o → nötr (to)","pencere, ayna"],
  ["Co je to? – To je …","kalıp","Bu ne? – Bu …"],
  ["Kde je …? / Kde jsou …?","tekil / çoğul","… nerede?"],
  ["v / na / u","içinde / üstünde / yanında","v krabici, na stole, u okna"]
 ],
 cmp:"Türkçede ve İngilizcede eşyanın cinsiyeti yok; Çekçede sıfat ve \"bu\" kelimesi cinsiyete uyar.",
 tips:[
  "\"To je …\" her cinsiyette aynı: To je stůl. To je lampa. To je okno.",
  "Konumda isim değişir: stůl → na stole, krabice → v krabici. Şimdilik kalıp olarak öğren.",
  "dveře (kapı) ve klíče (anahtarlar) çoğuldur: Kde jsou klíče?"
 ],
 err:"\"Kde je klíče?\" demek. klíče çoğul: Kde jsou klíče?",
 ex:[
  ["Co je to? – To je zrcadlo.","Bu ne? – Bu bir ayna."],
  ["Stůl je tady, židle jsou tam.","Masa burada, sandalyeler orada."],
  ["Postel je v ložnici.","Yatak yatak odasında."]
 ],
 more:[
  {
   h:"Büyük, küçük: sıfat uyumu",
   p:"Sıfat ismin cinsiyetine uyar: velký stůl, velká lampa, velké okno. Bu konunun tamamı 13. derste.",
   ex:[["Gauč je velký.","Kanepe büyük."],["Dveře jsou malé.","Kapı küçük."]]
  }
 ],
 q:[
  ["\"lampa\" hangi cinsiyet?",["dişil","eril","nötr"]],
  ["\"Anahtarlar nerede?\" hangisi?",["Kde jsou klíče?","Kde je klíče?","Co je klíče?"]]
 ]
},
{
 d:5,
 t:"být (olmak) ve şahıs zamirleri · ty / vy",
 what:"být fiili Türkçedeki -im, -sin, -dir eklerinin işini görür. Zamir çoğu zaman düşer, çünkü fiil kimin konuştuğunu zaten söyler: Jsem z Kanady = Kanadalıyım.",
 rows:[
  ["já jsem","","ben … -im"],
  ["ty jsi","samimi","sen … -sin"],
  ["on / ona je","","o … -dir"],
  ["my jsme","","biz … -iz"],
  ["vy jste","resmi ya da çoğul","siz … -siniz"],
  ["oni jsou","","onlar … -dir"]
 ],
 cmp:"Türkçede olduğu gibi zamir söylemek zorunlu değil; vurgulamak istersen söylersin: Já jsem Tomáš.",
 tips:[
  "Tanımadığın biriyle ve şefle \"vy\" kullan: Vy jste z Prahy?",
  "Olumsuz: nejsem, nejsi, není…: Nejsem z Prahy.",
  "Soru için sıra değişmez, ses yükselir: Jste z Prahy?"
 ],
 err:"\"Ona jsem architektka\" demek. Fiil zamire uyar: ona je, já jsem.",
 ex:[["Já jsem {A}.","Ben {A}."],["On je šéf.","O, şef."],["Odkud jste?","Nerelisiniz?"]],
 more:[
  {
   h:"z ve v: -den ve -de",
   p:"z = -den (z Kanady, z Ostravy), v = -de (v Praze, v ateliéru). İsim sonu değişir; şimdilik şehir adlarını kalıp olarak öğren.",
   ex:[["Jsem z Ostravy.","Ostravalıyım."],["Jsem v Praze.","Prag'dayım."]]
  }
 ],
 q:[
  ["\"Biz\" ile hangisi?",["my jsme","my jste","my jsou"]],
  ["Resmi \"Nerelisiniz?\" hangisi?",["Odkud jste?","Odkud jsi?","Odkud je?"]]
 ]
},
{
 d:6,
 t:"11–19, bileşik sayılar, yüzler ve bin",
 what:"11–19 arası sayılar -náct ile kurulur: jedenáct, dvanáct… Bileşik sayılar Türkçedeki gibi sıralanır: dvacet čtyři (yirmi dört). Yüzlerde sto, dvě stě, tři sta, pět set; binlerde tisíc, dva tisíce, pět tisíc.",
 rows:[
  ["jedenáct, dvanáct, třináct","… + náct","11, 12, 13"],
  ["čtrnáct, patnáct","dikkat: kısalır","14, 15"],
  ["dvacet jedna, dvacet čtyři","onluk + birlik","21, 24"],
  ["sto, dvě stě, tři sta","","100, 200, 300"],
  ["pět set, šest set","5+ → set","500, 600"],
  ["tisíc, tři tisíce","","1000, 3000"]
 ],
 cmp:"Türkçedeki gibi büyükten küçüğe söylenir: tři tisíce šest set padesát = üç bin altı yüz elli.",
 tips:[
  "14 ve 15 düzensiz: čtrnáct (čtyři değil), patnáct (pět değil).",
  "Yüzler: 200 dvě stě, 300–400 sta, 500 ve üstü set.",
  "Süre: na dvacet čtyři hodin = yirmi dört saatlik."
 ],
 err:"\"pětnáct\" demek. 15 = patnáct.",
 ex:[
  ["Jízdenka stojí čtyřicet korun.","Bilet kırk kron."],
  ["Na rok tři tisíce šest set padesát.","Yıllık üç bin altı yüz elli."],
  ["Čtrnáct, patnáct minut.","On dört, on beş dakika."]
 ],
 more:[
  {
   h:"Metroda: stanice, přestup, výstup",
   p:"stanice = istasyon, přestup = aktarma, výstup = çıkış. \"Na Můstku\" ve \"Na Andělu\" gibi bazı duraklar \"na\" ile söylenir.",
   ex:[["Přestup je na Můstku.","Aktarma Můstek'te."],["Kde je výstup?","Çıkış nerede?"]]
  }
 ],
 q:[["15 hangisi?",["patnáct","pětnáct","padesát"]],["500 hangisi?",["pět set","pět sta","pět stě"]]]
},
{
 d:7,
 t:"Olumsuzluk: ne- · Jak se máš? · kdy, proč, protože",
 what:"Çekçede olumsuzluk fiilin başına bitişik ne- eklenerek yapılır: mám → nemám, jím → nejím, mluvím → nemluvím. Tek düzensiz: je → není. Soru kelimeleri: kdy (ne zaman), proč (neden); cevapta protože (çünkü).",
 rows:[
  ["mám → nemám","ne- + fiil","var → yok"],
  ["jím → nejím","","yiyorum → yemiyorum"],
  ["spí → nespí","","uyuyor → uyumuyor"],
  ["je → není","düzensiz","… -dir → … değil"],
  ["Jak se máš? / Jak se máte?","samimi / resmi","Nasılsın? / Nasılsınız?"],
  ["proč? – protože …","","neden? – çünkü …"]
 ],
 cmp:"Türkçedeki -me/-ma eki gibi, ama Çekçede başa gelir ve fiile bitişik yazılır.",
 tips:[
  "ne- hep bitişik: nevím, nemám, nemluvím.",
  "Cevap: Mám se dobře (iyiyim), Mám se super, Jde to (idare eder).",
  "Çekçede çift olumsuzluk normal: Nevidím nic (hiçbir şey görmüyorum)."
 ],
 err:"\"ne mám\" diye ayrı yazmak. Doğrusu bitişik: nemám.",
 ex:[
  ["Já nejím maso.","Ben et yemem."],
  ["Jakub není doma.","Jakub evde değil."],
  ["Proč? – Protože je to vlak!","Neden? – Çünkü o bir tren!"]
 ],
 more:[
  {
   h:"Mám hlad: aç olmak",
   p:"Bazı durumlar \"mít\" ile söylenir: mám hlad (açım), mám žízeň (susadım, 20. ders). Kelimesi kelimesine: açlığım var.",
   ex:[["Mám hlad!","Açım!"],["Ty máš vždycky hlad.","Sen hep açsın."]]
  }
 ],
 q:[
  ["\"Bilmiyorum\" hangisi?",["nevím","ne vím","nevim jsem"]],
  ["\"O evde değil\" hangisi?",["Není doma.","Nejé doma.","Ne je doma."]]
 ]
},
{
 d:8,
 t:"mít rád / ráda: sevmek · drahé, dobré",
 what:"\"Sevmek\" Çekçede mít rád demektir; sıfat konuşanın cinsiyetine uyar: erkek \"mám rád\", kadın \"mám ráda\". Olumsuz: nemám rád / ráda. Sevilen şey -i hâline girer: káva → mám rád kávu.",
 rows:[
  ["mám rád","erkek söyler","severim"],
  ["mám ráda","kadın söyler","severim"],
  ["nemám rád / ráda","","sevmem"],
  ["to je drahé / dobré","genel yargı","pahalı / güzel"],
  ["a · ale · nebo","","ve · ama · ya da"],
  ["mám rád kávu","-i hâli","kahveyi severim"]
 ],
 cmp:"Türkçede \"severim\" herkes için aynı; Çekçede konuşanın cinsiyeti duyulur.",
 tips:[
  "\"To je drahé!\" (Bu pahalı!) genel bir yorumdur; nötr -é ile söylenir.",
  "Bir şeyi ayrıca övmek için: drahé, ale dobré (pahalı ama güzel).",
  "Uygulamada cinsiyet seçimine göre doğru biçim gösterilir."
 ],
 err:"Kadın konuşurken \"mám rád\" demek. Kadın: mám ráda.",
 ex:[
  ["Mám {g:ráda|rád} sýr a med.","Peyniri ve balı severim."],
  ["Jakub má rád pivo.","Jakub birayı sever."],
  ["Je to drahé, ale dobré.","Pahalı ama güzel."]
 ],
 more:[
  {
   h:"Günler: v pondělí, ve středu",
   p:"\"…günü\" için v / ve kullanılır: v pondělí (pazartesi), ve středu (çarşamba). Bütün günler 11. derste.",
   ex:[["V pondělí a ve středu večer.","Pazartesi ve çarşamba akşamı."],["V pondělí jsem tam.","Pazartesi oradayım."]]
  }
 ],
 q:[["Bir kadın \"severim\" derken hangisi?",["mám ráda","mám rád","mám rádi"]],["\"ama\" hangisi?",["ale","a","nebo"]]]
},
{
 d:9,
 t:"Vücut ve düzenli eylemler: chodím, cvičím",
 what:"Vücut kelimeleri: hlava (baş), ruka – ruce (el, kol), noha – nohy (ayak, bacak), záda (sırt, hep çoğul), břicho (karın). \"Düzenli gitmek\" için chodit kullanılır: chodím do fitka (spor salonuna giderim). Sıklık: každý den, často (sık sık), ráno, večer.",
 rows:[
  ["hlava","dişil","baş"],
  ["ruka → ruce","düzensiz çoğul","el / eller"],
  ["noha → nohy","","ayak / ayaklar"],
  ["záda","hep çoğul","sırt"],
  ["chodím, chodíte","-ím fiili","giderim (düzenli)"],
  ["cvičím, cvičíte","-ím fiili","egzersiz yaparım"]
 ],
 cmp:"Türkçede \"giderim\" hem şimdi hem düzenli olabilir; Çekçede düzenli gidiş için ayrı fiil var: chodit.",
 tips:[
  "chodit = yürüyerek ya da düzenli gitmek: chodím do práce, chodím na jógu.",
  "\"záda\" çoğul olduğu için: Moje záda jsou… (sırtım …).",
  "Saat: v sedm (yedide), v šest (altıda)."
 ],
 err:"\"Chodím v fitko\" demek. Yöne gidiş \"do\" ile: chodím do fitka.",
 ex:[
  ["Chodím do fitka každý den.","Her gün spor salonuna giderim."],
  ["Deset minut běžím, potom ruce a nohy.","On dakika koşarım, sonra kollar ve bacaklar."],
  ["Jóga je pro záda dobrá.","Yoga sırt için iyidir."]
 ],
 more:[
  {
   h:"nemám rád: sevmem",
   p:"Olumsuz sevmek: nemám rád (erkek), nemám ráda (kadın).",
   ex:[
    ["Nemám {g:ráda|rád} posilovnu.","Ağırlık salonunu sevmem."],
    ["Večer mám {g:ráda|rád} jógu.","Akşamları yogayı severim."]
   ]
  }
 ],
 q:[
  ["\"Eller\" hangisi?",["ruce","ruky","rukové"]],
  ["\"Spor salonuna giderim\" hangisi?",["Chodím do fitka.","Chodím v fitku.","Chodím fitko."]]
 ]
},
{
 d:10,
 t:"Renkler ve sıfat uyumu · za dva týdny",
 what:"Renkler sıfattır ve ismin cinsiyetine uyar: modrý hrnek (eril), modrá miska (dişil), modré okno (nötr). Sor: Jaká barva? (Hangi renk?) Zaman sonra: za dva týdny (iki hafta sonra).",
 rows:[
  ["modrý / modrá / modré","eril / dişil / nötr","mavi"],
  ["zelený / zelená / zelené","","yeşil"],
  ["žlutý / žlutá / žluté","","sarı"],
  ["bílý / bílá / bílé","","beyaz"],
  ["Jaký? Jaká? Jaké?","","Hangi? Nasıl?"],
  ["za dva týdny","za + süre","iki hafta sonra"]
 ],
 cmp:"Türkçede renk değişmez (mavi kupa, mavi kâse); Çekçede sonu ismin cinsiyetine göre değişir.",
 tips:[
  "Eril -ý, dişil -á, nötr -é: aynı kural bütün sıfatlarda.",
  "barva (renk) dişil: Jaká barva?",
  "dělám = yapıyorum; Co děláte? = Ne yapıyorsunuz?"
 ],
 err:"\"modrý miska\" demek. miska dişil: modrá miska.",
 ex:[
  ["Miska je modrá. Jako Vltava.","Kâse mavi. Vltava gibi."],
  ["Hrnek je modrý a žlutý.","Kupa mavi ve sarı."],
  ["Hotové je to za dva týdny.","İki hafta sonra hazır."]
 ],
 more:[
  {
   h:"každou sobotu: her cumartesi",
   p:"každý (her) de cinsiyete ve hâle uyar: každý den, každé ráno, každou sobotu.",
   ex:[["Každou sobotu dělám keramiku.","Her cumartesi seramik yaparım."],["Každé ráno běhám.","Her sabah koşarım."]]
  }
 ],
 q:[
  ["\"Mavi kâse\" hangisi?",["modrá miska","modrý miska","modré miska"]],
  ["\"İki hafta sonra\" hangisi?",["za dva týdny","před dva týdny","v dva týdny"]]
 ]
},
{
 d:11,
 t:"Günler, hava, mevsimler",
 what:"\"…günü\" için v / ve + gün: v pondělí, v úterý, ve středu, ve čtvrtek, v pátek, v sobotu, v neděli. Hava kalıpları özne almaz: prší (yağmur yağıyor), sněží (kar yağıyor), je zima (soğuk), je teplo (sıcak), je krásně (hava güzel).",
 rows:[
  ["pondělí → v pondělí","","pazartesi günü"],
  ["středa → ve středu","-a → -u","çarşamba günü"],
  ["sobota → v sobotu","-a → -u","cumartesi günü"],
  ["prší / sněží","","yağmur / kar yağıyor"],
  ["je zima / je teplo","","hava soğuk / sıcak"],
  ["jaro, léto, podzim, zima","","ilkbahar, yaz, sonbahar, kış"]
 ],
 cmp:"Türkçedeki \"yağmur yağıyor\" gibi tek fiil: prší. \"Hava\" kelimesi gerekmez.",
 tips:[
  "\"ve\" st- ve čt- ile başlayan günlerde: ve středu, ve čtvrtek (söylemesi kolay olsun diye).",
  "zima iki anlamlı: kış ve soğuk (je zima).",
  "Sıcaklık: osm stupňů, minus deset."
 ],
 err:"\"v středu\" demek. Doğrusu: ve středu.",
 ex:[
  ["V pondělí prší.","Pazartesi yağmur yağıyor."],
  ["V sobotu je krásně.","Cumartesi hava çok güzel."],
  ["Jaké je počasí?","Hava nasıl?"]
 ],
 more:[
  {
   h:"Aylar: v březnu, v dubnu",
   p:"Ay adlarıyla da \"v\" kullanılır ve sonu değişir: březen → v březnu, duben → v dubnu, listopad → v listopadu.",
   ex:[["Jaro je v březnu a v dubnu.","İlkbahar mart ve nisanda."],["V listopadu je zima.","Kasımda hava soğuk."]]
  }
 ],
 q:[
  ["\"Çarşamba günü\" hangisi?",["ve středu","v středa","ve středa"]],
  ["\"Kar yağıyor\" hangisi?",["sněží","prší","fouká"]]
 ]
},
{
 d:12,
 t:"Şimdiki zaman: -ám, -ím, -u",
 what:"Çekçe fiiller ben hâlinde üç grupta biter: -ám (dělám, poslouchám), -ím (chodím, kreslím, vidím) ve -u (čtu, hraju, pracuju). Siz hâli: děláte, chodíte, čtete. Grubu ben hâlinden öğrenmek en kolayı.",
 rows:[
  ["dělat → dělám, děláte","-ám grubu","yapmak"],
  ["poslouchat → poslouchám","-ám","dinlemek"],
  ["chodit → chodím, chodíte","-ím grubu","gitmek"],
  ["kreslit → kreslím","-ím","çizmek"],
  ["číst → čtu, čtete","-u grubu","okumak"],
  ["hrát → hraju, hrajete","-u","çalmak, oynamak"]
 ],
 cmp:"Türkçedeki -(ı)yorum gibi kişiyi ek söyler; ama Çekçede fiilin grubuna göre ek değişir.",
 tips:[
  "Yeni fiili ben hâliyle ezberle: čtu, hraju, pracuju.",
  "Konuşmada pracuji yerine pracuju, jmenuji yerine jmenuju da duyulur; ikisi de doğru.",
  "hrát na + çalgı (na kytaru), hrát + oyun (hokej)."
 ],
 err:"\"čtím\" demek. číst düzensiz: čtu, čteš, čte.",
 ex:[
  ["Kreslím domy a dělám makety.","Evler çizerim ve maket yaparım."],
  ["Ve volném čase čtu knihy.","Boş zamanımda kitap okurum."],
  ["Hraju na kytaru.","Gitar çalarım."]
 ],
 more:[
  {
   h:"když: -dığında",
   p:"když iki cümleyi bağlar: Když zpívám, můj pes pláče (Şarkı söylediğimde köpeğim ağlar).",
   ex:[
    ["Když prší, jezdím na kole.","Yağmur yağınca da bisiklete binerim."],
    ["Když mám volno, čtu.","Boş olduğumda okurum."]
   ]
  }
 ],
 q:[["\"Okurum\" hangisi?",["čtu","čtím","čtám"]],["\"dělat\" ben hâli hangisi?",["dělám","dělím","dělu"]]]
},
{
 d:13,
 t:"ten, ta, to ve sıfat uyumu · tykání",
 what:"\"Bu, şu\" kelimesi ismin cinsiyetine uyar: ten (eril), ta (dişil), to (nötr). Sıfatlar da uyar: ten velký obraz, ta velká socha, to velké okno. Soru kelimesi jaký? (nasıl, ne tür) de aynı şekilde değişir: jaký, jaká, jaké.",
 rows:[
  ["ten obraz je velký","eril: -ý","bu resim büyük"],
  ["ta socha je velká","dişil: -á","bu heykel büyük"],
  ["to okno je velké","nötr: -é","bu pencere büyük"],
  ["jaký? jaká? jaké?","","nasıl? ne tür?"],
  ["starý / stará / staré","","eski, yaşlı"],
  ["Můžeme si tykat?","","Senli benli konuşalım mı?"]
 ],
 cmp:"Türkçede \"bu\" ve sıfatlar hiç değişmez; Çekçede üçü de ismin cinsiyetine uyar.",
 tips:[
  "Önce ismin cinsiyetini bul, sonra sonu seç: -ý / -á / -é.",
  "moderní, abstraktní gibi -í ile biten sıfatlar değişmez.",
  "Tykání'yi genelde yaşça büyük ya da kadın olan önerir: Můžeme si tykat?"
 ],
 err:"\"ta obraz\" demek. obraz eril: ten obraz.",
 ex:[
  ["Ten obraz je modrý a žlutý.","Bu resim mavi ve sarı."],
  ["Ta kočka je tlustá.","Bu kedi şişman."],
  ["To je krásné okno.","Bu güzel bir pencere."]
 ],
 more:[
  {
   h:"Tykání: \"ty\" ile konuşmak",
   p:"\"vy\" resmi, \"ty\" samimi. Tykání başlayınca fiil de değişir: jste → jsi, máte → máš, a ad seslenme hâline girer: Kláro!, Tomáši!",
   ex:[
    ["Můžeme si tykat? – {g:Ráda|Rád}!","Senli benli konuşalım mı? – Seve seve!"],
    ["Dárek pro tebe.","Senin için bir hediye."]
   ]
  }
 ],
 q:[
  ["\"Bu heykel\" hangisi?",["ta socha","ten socha","to socha"]],
  ["\"Pencere büyük\" hangisi?",["Okno je velké.","Okno je velký.","Okno je velká."]],
  ["Hangisi değişmez?",["moderní","velký","starý"]]
 ]
},
{
 d:14,
 t:"Aile ve iyelik: můj, tvůj, jeho, její, náš",
 what:"İyelik kelimeleri de ismin cinsiyetine uyar: můj bratr, moje sestra, moje jméno. jeho (onun, erkek) ve její (onun, kadın) değişmez; sahibin cinsiyetine bakar.",
 rows:[
  ["můj / moje","eril / dişil-nötr","benim"],
  ["tvůj / tvoje","","senin"],
  ["jeho","sahibi erkek","onun"],
  ["její","sahibi kadın","onun"],
  ["náš / naše","","bizim"],
  ["váš / vaše","","sizin"]
 ],
 cmp:"Türkçede \"onun\" herkes için aynı; Çekçede sahibin cinsiyeti duyulur: jeho rodina (onun – erkeğin), její koláče (onun – kadının).",
 tips:[
  "můj ve tvůj eril isimle, moje ve tvoje dişil ve nötr isimle.",
  "jeho / její ismin cinsiyetine göre değil, sahibe göre seçilir.",
  "Konuşmada moje, tvoje yerine má, tvá da duyulur."
 ],
 err:"\"můj sestra\" demek. sestra dişil: moje sestra.",
 ex:[
  ["To je moje máma a můj táta.","Bu annem ve babam."],
  ["To je tvůj bratr?","Bu senin kardeşin mi?"],
  ["Její koláče jsou nejlepší.","Onun kekleri en iyisi."]
 ],
 more:[
  {
   h:"Konser bileti: lístek na …",
   p:"\"… için bilet\" = lístek na + -i hâli: lístek na koncert, dva lístky na balet.",
   ex:[["Mám dva lístky na koncert.","Konsere iki biletim var."],["Jdeš? – Jdu!","Geliyor musun? – Geliyorum!"]]
  }
 ],
 q:[
  ["\"Benim kız kardeşim\" hangisi?",["moje sestra","můj sestra","moje sestry"]],
  ["Bir kadının kekleri: \"… koláče\"",["její","jeho","jejího"]]
 ]
},
{
 d:15,
 t:"Çoğul: obrazy, lístky, chlebíčky · lidé",
 what:"Çoğul çoğu zaman -y, -e ya da -a ile yapılır: obraz → obrazy, lístek → lístky (e düşer), věta → věty, chlebíček → chlebíčky. Bazı kelimeler hep çoğuldur: housle (keman), šaty (elbise), záda (sırt). člověk → lidé düzensizdir.",
 rows:[
  ["obraz → obrazy","eril cansız: -y","resimler"],
  ["lístek → lístky","-ek → -ky","biletler"],
  ["věta → věty","dişil -a → -y","bölümler, cümleler"],
  ["vajíčko → vajíčka","nötr -o → -a","yumurtalar"],
  ["člověk → lidé","düzensiz","insan → insanlar"],
  ["housle, šaty","hep çoğul","keman, elbise"]
 ],
 cmp:"Türkçede tek bir -ler eki var; Çekçede çoğul eki cinsiyete ve sona göre değişir.",
 tips:[
  "-ek ile bitenlerde e düşer: lístek → lístky, chlebíček → chlebíčky.",
  "Çoğul fiil: lidé čekají, housle jsou.",
  "2–4 ile çoğul, 5 ve üstü ile başka biçim: dva chlebíčky, pět chlebíčků."
 ],
 err:"\"housle je fantastická\" demek. housle çoğul: housle jsou fantastické.",
 ex:[
  ["Housle jsou fantastické.","Kemanlar harika."],
  ["Dva chlebíčky, prosím.","İki chlebíček, lütfen."],
  ["Lidé jsou elegantní.","İnsanlar şık."]
 ],
 more:[
  {
   h:"Konserde görgü",
   p:"Senfonide bölümler (věty) arasında alkışlanmaz; herkes sonunda alkışlar. tleskat = alkışlamak.",
   ex:[["Lidé tleskají potom.","İnsanlar sonra alkışlar."],["Netleskám. Slibuju!","Alkışlamıyorum. Söz!"]]
  }
 ],
 q:[
  ["\"lístek\" çoğulu hangisi?",["lístky","lísteky","lístka"]],
  ["\"insanlar\" hangisi?",["lidé","člověky","lidi jsou"]]
 ]
},
{
 d:16,
 t:"Saat: Kolik je hodin? V kolik?",
 what:"Saat sormak: Kolik je hodin? Cevap: je jedna hodina, jsou dvě / tři / čtyři hodiny, je pět hodin. \"Saat kaçta?\" = V kolik? Cevap: v deset (onda), ve dvě (ikide). Gün dilimleri: ráno, dopoledne, odpoledne, večer.",
 rows:[
  ["je jedna hodina","1","saat bir"],
  ["jsou dvě hodiny","2–4: jsou … hodiny","saat iki"],
  ["je pět hodin","5+: je … hodin","saat beş"],
  ["v deset, ve dvě","v / ve + sayı","onda, ikide"],
  ["čtvrt na deset","çeyrek + sonraki saat","dokuzu çeyrek geçe"],
  ["dopoledne / odpoledne","","öğleden önce / sonra"]
 ],
 cmp:"Türkçede \"saat dokuz\" hep aynı; Çekçede sayıya göre fiil ve isim değişir: jsou dvě hodiny, je pět hodin.",
 tips:[
  "\"čtvrt na deset\" kelimesi kelimesine \"onun çeyreği\": 9.15. Hep bir sonraki saate bakılır.",
  "mít čas = vakti olmak: Máte čas? Nemám čas.",
  "přesně = tam zamanında: přesně v deset."
 ],
 err:"\"je dvě hodiny\" demek. 2–4 ile: jsou dvě hodiny.",
 ex:[
  ["Kolik je hodin? – Je devět hodin.","Saat kaç? – Saat dokuz."],
  ["Schůzka je v deset.","Toplantı onda."],
  ["Odpoledne nemám čas.","Öğleden sonra vaktim yok."]
 ],
 more:[
  {
   h:"Saat 9.15 ve 9.30",
   p:"Çekçede çeyrek ve buçuk bir sonraki saate göre söylenir: čtvrt na deset (9.15), půl desáté (9.30). Buçuğu 17. derste tekrar ediyoruz.",
   ex:[["Je čtvrt na deset.","Dokuzu çeyrek geçiyor."],["Je půl desáté.","Saat dokuz buçuk."]]
  }
 ],
 q:[
  ["\"Saat üç\" hangisi?",["Jsou tři hodiny.","Je tři hodin.","Jsou tři hodin."]],
  ["\"Saat kaçta?\" hangisi?",["V kolik?","Kolik je hodin?","Kdy je hodina?"]]
 ]
},
{
 d:17,
 t:"Saat tekrarı: za pět minut sedm, v půl desáté",
 what:"\"… var\" için za + dakika: za pět minut sedm (yediye beş var). Buçuk bir sonraki saate göre: půl osmé (7.30), půl desáté (9.30). \"… -de\" için v: v osm, v půl desáté, ve čtvrt na osm.",
 rows:[
  ["za pět minut sedm","za + dakika + saat","yediye beş var"],
  ["půl osmé","buçuk + sonraki saat","yedi buçuk"],
  ["v půl desáté","v + buçuk","dokuz buçukta"],
  ["čtvrt na osm","","yediyi çeyrek geçe"],
  ["dvě a půl hodiny","süre","iki buçuk saat"],
  ["začátek · konec","","başlangıç · bitiş"]
 ],
 cmp:"Türkçede \"yedi buçuk\" önceki saate bakar; Çekçede \"půl osmé\" (sekizin yarısı) sonrakine bakar.",
 tips:[
  "Buçuklu saat dişil sıra sayısıyla söylenir: půl osmé, půl deváté, půl desáté.",
  "Süre ile saat farklı: dvě a půl hodiny (süre), v půl třetí (saat).",
  "Tiyatroda paltoyu vestiyere bırak: šatna."
 ],
 err:"7.30 için \"půl sedmé\" demek. Doğrusu: půl osmé.",
 ex:[
  ["Je za pět minut sedm.","Yediye beş var."],
  ["Konec je v půl desáté.","Bitiş dokuz buçukta."],
  ["Balet je dvě a půl hodiny.","Bale iki buçuk saat."]
 ],
 more:[
  {
   h:"Tiyatroda",
   p:"šatna (vestiyer), program (kitapçık), balkon, řada (sıra), místo (koltuk). Lístek na balkon = balkon bileti.",
   ex:[["Kde jsou naše místa?","Yerlerimiz nerede?"],["Balkon, první řada.","Balkon, ilk sıra."]]
  }
 ],
 q:[
  ["7.30 hangisi?",["půl osmé","půl sedmé","sedm a půl hodin"]],
  ["\"Yediye beş var\" hangisi?",["za pět minut sedm","pět minut po sedmé","sedm a pět"]]
 ]
},
{
 d:18,
 t:"Dönüşlü fiiller: dívat se, těšit se, dát si",
 what:"Bazı Çekçe fiiller yanında se ya da si taşır ve bunlar fiilin parçasıdır: dívat se (izlemek), těšit se (dört gözle beklemek), bát se (korkmak), dát si (bir şey almak, yiyip içmek). se / si cümlenin ikinci yerine gider.",
 rows:[
  ["dívám se, díváme se","dívat se","izliyorum, izliyoruz"],
  ["těším se","těšit se","sabırsızlanıyorum"],
  ["bojím se","bát se","korkuyorum"],
  ["dám si, dáš si","dát si","alayım, alır mısın"],
  ["na co se díváme?","dívat se na + -i hâli","ne izliyoruz?"],
  ["odpočívat","se almaz","dinlenmek"]
 ],
 cmp:"Türkçedeki \"yıkanmak, sevinmek\" gibi dönüşlü anlamlar; ama Çekçede se / si ayrı bir kelime olarak yazılır.",
 tips:[
  "se / si cümlede ikinci sıraya gider: Já se dívám…, Na co se díváme?",
  "dívat se na + -i hâli: dívám se na film, na fotbal.",
  "těšit se na + -i hâli: Těším se na sobotu."
 ],
 err:"\"Dívám na film\" demek. se eksik: Dívám se na film.",
 ex:[
  ["Na co se díváme?","Ne izliyoruz?"],
  ["Těším se!","Sabırsızlanıyorum!"],
  ["Dáš si popcorn, nebo pivo?","Patlamış mısır mı alırsın, bira mı?"]
 ],
 more:[
  {
   h:"Haftanın tekrarı",
   p:"Günler v / ve ile: v pondělí kurz, v úterý galerie, ve středu koncert, ve čtvrtek balet, v pátek kino, v sobotu muzeum, v neděli odpočíváme.",
   ex:[["V neděli odpočíváme.","Pazar dinleniyoruz."],["V sobotu je muzeum.","Cumartesi müze var."]]
  }
 ],
 q:[
  ["\"Film izliyorum\" hangisi?",["Dívám se na film.","Dívám na film.","Se dívám film."]],
  ["\"Korkuyorum\" hangisi?",["Bojím se.","Bát se.","Bojím si."]]
 ]
},
{
 d:19,
 t:"muset: zorunda olmak · vstávat, učit se",
 what:"muset = zorunda olmak, \"…mam lazım\": musím, musíš, musí, musíme, musíte, musí. Ardından mastar gelir: musím uklízet. Yer için kısaltılmış kalıp: musím do muzea (müzeye gitmem lazım). Günlük rutin fiilleri: vstávat (kalkmak), učit se (ders çalışmak), uklízet (toplamak), vařit (yemek yapmak).",
 rows:[
  ["musím, musíš, musí","muset","…mam, …man lazım"],
  ["musím do muzea","muset + do + yer","müzeye gitmem lazım"],
  ["vstávám, nevstávám","vstávat","kalkıyorum, kalkmıyorum"],
  ["učím se","učit se","ders çalışıyorum"],
  ["každý den / každou sobotu","","her gün / her cumartesi"],
  ["mám volno","mít volno","boşum, iznim var"]
 ],
 cmp:"Türkçedeki \"-malıyım / lazım\" gibi; Çekçede ayrı bir fiil (muset) ve ardından mastar.",
 tips:[
  "muset + mastar: musím jít, musím uklízet.",
  "\"Gitmem lazım\" için fiil düşebilir: Musím do práce.",
  "Olumsuz nemusím = zorunda değilim (yasak değil!)."
 ],
 err:"\"Nemusím\" kelimesini \"yapmamalıyım\" sanmak. nemusím = gerek yok, zorunda değilim.",
 ex:[
  ["Dopoledne musím do muzea.","Öğleden önce müzeye gitmem lazım."],
  ["V sobotu nevstávám v šest.","Cumartesi altıda kalkmam."],
  ["Odpoledne se učím česky.","Öğleden sonra Çekçe çalışıyorum."]
 ],
 more:[
  {
   h:"Ev işleri",
   p:"uklízet (toplamak, temizlemek), mýt nádobí (bulaşık yıkamak), prát / pračka (çamaşır / makine), nakoupit (alışveriş yapmak).",
   ex:[["Nádobí umyju večer.","Bulaşığı akşam yıkarım."],["Odpoledne nakoupím.","Öğleden sonra alışveriş yaparım."]]
  }
 ],
 q:[
  ["\"Gitmem lazım\" hangisi?",["Musím jít.","Musím jdu.","Mám jít musím."]],
  ["\"nemusím\" ne demek?",["zorunda değilim","yapmamalıyım","istemiyorum"]]
 ]
},
{
 d:20,
 t:"mi / mě: bolí mě, je mi teplo, mně je … let",
 what:"Bazı durumlar Çekçede \"bana\" ile söylenir: Je mi teplo (sıcakladım, kelimesi kelimesine: bana sıcak), Je mi zima (üşüyorum), Je mi špatně (kendimi kötü hissediyorum). Ağrı için bolí mě (beni ağrıtıyor): bolí mě hlava. Yaş: Je mi třicet let / Mně je sedmdesát dva.",
 rows:[
  ["je mi teplo","mi = bana","sıcakladım"],
  ["je mi zima","","üşüyorum"],
  ["bolí mě hlava","mě = beni","başım ağrıyor"],
  ["bolí mě nohy","çoğul da bolí","ayaklarım ağrıyor"],
  ["je mi třicet let","yaş","otuz yaşındayım"],
  ["mám žízeň","mít","susadım"]
 ],
 cmp:"Türkçedeki \"başım ağrıyor\" yapısına benzer, ama Çekçede kişi \"mě / mi\" ile söylenir: bolí mě hlava.",
 tips:[
  "Yaş: 1 rok, 2–4 roky, 5+ let: je mi pět let.",
  "Vurgulamak için mně başa gelir: Mně je teplo (bana ise sıcak).",
  "Mě nebolí nic = hiçbir yerim ağrımıyor (çift olumsuz normal)."
 ],
 err:"\"Jsem teplo\" demek. Doğrusu: Je mi teplo.",
 ex:[
  ["Bolí mě nohy.","Ayaklarım ağrıyor."],
  ["Je mi teplo. A mám žízeň.","Sıcakladım. Bir de susadım."],
  ["Mně je sedmdesát dva!","Ben yetmiş iki yaşındayım!"]
 ],
 more:[
  {
   h:"Müzede",
   p:"vstupenka (bilet), sleva (indirim), senioři (65 yaş üstü), výtah (asansör), schody (merdiven), pěšky (yürüyerek).",
   ex:[["Senioři mají slevu.","Yaşlılara indirim var."],["Jdeme pěšky!","Yürüyerek gidiyoruz!"]]
  }
 ],
 q:[
  ["\"Üşüyorum\" hangisi?",["Je mi zima.","Jsem zima.","Mám zima."]],
  ["\"Başım ağrıyor\" hangisi?",["Bolí mě hlava.","Bolím hlavu.","Mám bolí hlava."]]
 ]
},
{
 d:21,
 t:"Yön: kam? do, přes, podél · rovně, doleva, doprava",
 what:"Nereye? = kam? Cevapta do + ismin -e hâli: do Troji, do parku. Geçiş için přes (üstünden): přes most. Boyunca: podél (podél Vltavy). Yön kelimeleri değişmez: rovně (düz), doleva (sola), doprava (sağa). Araçla gitmek: jet (bu sefer), jezdit (düzenli).",
 rows:[
  ["kam?","","nereye?"],
  ["do Troji, do parku","do + ilgi hâli","Troja'ya, parka"],
  ["přes most","přes + -i hâli","köprünün üstünden"],
  ["podél Vltavy","podél + ilgi hâli","Vltava boyunca"],
  ["rovně · doleva · doprava","","düz · sola · sağa"],
  ["jedu / jezdím","jet / jezdit","gidiyorum / giderim"]
 ],
 cmp:"Türkçede yön eki isme eklenir (-e, -a); Çekçede önce bir edat gelir, isim de değişir: do parku.",
 tips:[
  "kde? (nerede) ile kam? (nereye) farklı: Kde jsi? – V parku. Kam jedeš? – Do parku.",
  "jet = şu anki tek yolculuk, jezdit = alışkanlık.",
  "na kole = bisikletle (bisikletin üstünde)."
 ],
 err:"\"Jedu v parku\" demek. Yöne gidiş: Jedu do parku.",
 ex:[
  ["Kam jedeme? – Do Troji.","Nereye gidiyoruz? – Troja'ya."],
  ["Nejdřív rovně, potom doleva.","Önce düz, sonra sola."],
  ["Přes most a do parku.","Köprüden geçip parka."]
 ],
 more:[
  {
   h:"jet ve jezdit",
   p:"jet = belli bir yolculuk (şimdi, bugün): Dnes jedu do Troji. jezdit = düzenli: Jezdím na kole každý den.",
   ex:[["Jezdíte každý den?","Her gün biner misiniz?"],["Dnes jedu do Troji.","Bugün Troja'ya gidiyorum."]]
  }
 ],
 q:[
  ["\"Parka gidiyorum\" hangisi?",["Jedu do parku.","Jedu v parku.","Jedu na park."]],
  ["\"Sola\" hangisi?",["doleva","vlevo jet","levá"]]
 ]
},
{
 d:22,
 t:"Doktorda: Co vás trápí? · bolí mě · od kdy?",
 what:"Doktor \"Co vás trápí?\" (Şikâyetiniz ne?) diye sorar. Ağrı: bolí mě hlava / břicho; boğaz için kalıp: bolí mě v krku. Ateş: mám horečku. Süre: od kdy? – od neděle (pazardan beri). Doktorun emirleri emir kipindedir: posaďte se, otevřete pusu, dýchejte.",
 rows:[
  ["Co vás trápí?","","Şikâyetiniz ne?"],
  ["bolí mě hlava / břicho","","başım / karnım ağrıyor"],
  ["bolí mě v krku","kalıp","boğazım ağrıyor"],
  ["mám horečku","mít + -i hâli","ateşim var"],
  ["od kdy? – od neděle","od + ilgi hâli","ne zamandan beri? – pazardan beri"],
  ["posaďte se, otevřete","emir (vy)","oturun, açın"]
 ],
 cmp:"Türkçedeki \"-den beri\" Çekçede od ile: od neděle, od pondělí.",
 tips:[
  "Emir kipi (vy) genelde -te ile biter: otevřete, dýchejte, posaďte se.",
  "Geçmiş olsun: Uzdravte se! (resmi), Uzdrav se! (samimi).",
  "Çekya'da hastalık raporu: neschopenka."
 ],
 err:"\"Mám bolest hlava\" demek. Doğal kalıp: Bolí mě hlava.",
 ex:[
  ["Je mi špatně. Bolí mě hlava.","Kendimi kötü hissediyorum. Başım ağrıyor."],
  ["Od kdy? – Od neděle.","Ne zamandan beri? – Pazardan beri."],
  ["Tři dny doma a hodně pít.","Üç gün evde ve bol sıvı."]
 ],
 more:[
  {
   h:"žádný: hiç",
   p:"žádný olumsuz cümlede \"hiç\" demek ve ismin cinsiyetine uyar: žádná práce, žádné běhání.",
   ex:[["Tento týden žádná práce.","Bu hafta iş yok."],["A žádné běhání!","Koşu da yok!"]]
  }
 ],
 q:[
  ["\"Boğazım ağrıyor\" hangisi?",["Bolí mě v krku.","Bolí mě krk v.","Mám krk."]],
  ["\"Pazardan beri\" hangisi?",["od neděle","v neděli","do neděle"]]
 ]
},
{
 d:23,
 t:"Kibar rica: Máte chvilku? Můžete mi pomoct? Chtěl/a bych…",
 what:"Resmi ortamda rica kalıpları: Máte chvilku? (Bir dakikanız var mı?), Můžete mi pomoct? (Bana yardım edebilir misiniz?), Chtěla bych… / Chtěl bych… (…isterdim). Chtěl/a bych konuşanın cinsiyetine göre değişir. Tabelalar: otevřeno (açık), zavřeno (kapalı).",
 rows:[
  ["Máte chvilku?","","Bir dakikanız var mı?"],
  ["Můžete mi pomoct?","moci + mastar","Bana yardım edebilir misiniz?"],
  ["chtěla bych / chtěl bych","kadın / erkek","…isterdim"],
  ["musím podepsat","muset + mastar","imzalamam lazım"],
  ["otevřeno / zavřeno","","açık / kapalı"],
  ["od osmi do pěti","od … do …","sekizden beşe"]
 ],
 cmp:"Türkçedeki \"…isterdim\" gibi kibar; ama Çekçede konuşanın cinsiyeti duyulur.",
 tips:[
  "chci (istiyorum) doğrudan, chtěl/a bych daha kibar.",
  "Samimi biçimler: Máš chvilku? Můžeš mi pomoct?",
  "Saat aralığı: od osmi do pěti (sayılar ilgi hâlinde)."
 ],
 err:"Kadın konuşurken \"chtěl bych\" demek. Kadın: chtěla bych.",
 ex:[
  ["Máte chvilku? Můžete mi pomoct?","Bir dakikanız var mı? Bana yardım edebilir misiniz?"],
  ["{g:Chtěla|Chtěl} bych jít na úřad.","Daireye gitmek isterdim."],
  ["V pátek je zavřeno.","Cuma kapalı."]
 ],
 more:[
  {
   h:"Formda",
   p:"formulář (form), adresa (adres), číslo pasu (pasaport numarası), zaměstnavatel (işveren), razítko (mühür), podpis (imza), datum (tarih).",
   ex:[["Tady potřebujete razítko.","Burada mühür lazım."],["Tady dole. A datum.","Burada, aşağıda. Bir de tarih."]]
  }
 ],
 q:[
  ["Erkek konuşurken \"…isterdim\":",["chtěl bych","chtěla bych","chtěli bych"]],
  ["\"Kapalı\" hangisi?",["zavřeno","otevřeno","zavřít"]]
 ]
},
{
 d:24,
 t:"Gelecek zaman: bude, koupím, pojedeme, upeču",
 what:"Gelecek iki yolla kurulur. 1) být fiilinin geleceği: budu, budeš, bude… (bude jí šedesát = altmış yaşında olacak). 2) Tamamlanacak bir iş anlatan fiillerin şimdiki biçimi gelecek demektir: koupím (alacağım), upeču (pişireceğim), zapomene (unutacak), pojedeme (gideceğiz).",
 rows:[
  ["bude, budou","být → gelecek","olacak"],
  ["budu se učit","budu + mastar","öğreneceğim"],
  ["koupím","koupit (bitirilecek iş)","alacağım"],
  ["upeču","upéct","pişireceğim"],
  ["pojedeme","jet → pojedeme","gideceğiz"],
  ["zapomene","zapomenout","unutacak"]
 ],
 cmp:"Türkçede -ecek eki var; Çekçede bazı fiiller şimdiki biçimleriyle zaten geleceği anlatır.",
 tips:[
  "kupuju = alıyorum (şu an), koupím = alacağım (yapıp bitireceğim).",
  "\"Gideceğim\" için po- eklenir: jedu → pojedu, jdu → půjdu.",
  "Telefonda: Máš chvilku? Poslouchej… Ahoj, pusu!"
 ],
 err:"\"budu koupit\" demek. Tamamlanacak işte bude kullanılmaz: koupím.",
 ex:[
  ["Bude jí šedesát.","Altmış yaşında olacak."],
  ["Koupím lístky.","Biletleri alacağım."],
  ["Pojedeme vlakem.","Trenle gideceğiz."]
 ],
 more:[
  {
   h:"Sürpriz parti",
   p:"oslava (kutlama), narozeniny (doğum günü, hep çoğul), překvapení (sürpriz), dárek (hediye), kytky (çiçekler).",
   ex:[
    ["Máma má příští sobotu narozeniny.","Annemin gelecek cumartesi doğum günü."],
    ["Máma nic neví. Pšt!","Annemin hiçbir şeyden haberi yok. Şşş!"]
   ]
  }
 ],
 q:[
  ["\"Alacağım\" hangisi?",["koupím","budu koupit","kupuju"]],
  ["\"Trenle gideceğiz\" hangisi?",["Pojedeme vlakem.","Jedeme vlakem byli.","Budeme jet vlak."]]
 ]
},
{
 d:25,
 t:"Araçla gitmek: tramvají, metrem, autobusem",
 what:"\"…ile gitmek\" için araç adı araç hâline (7. hal) girer ve önüne edat gelmez: jet tramvají, metrem, autobusem, autem, vlakem. Yürüyerek: pěšky. Toplu taşımada: nastupovat (binmek), vystupovat (inmek), zastávka (durak).",
 rows:[
  ["tramvaj → tramvají","dişil: -í","tramvayla"],
  ["metro → metrem","nötr: -em","metroyla"],
  ["autobus → autobusem","eril: -em","otobüsle"],
  ["auto → autem","","arabayla"],
  ["vlak → vlakem","","trenle"],
  ["pěšky","değişmez","yürüyerek"]
 ],
 cmp:"Türkçedeki \"-le, -la\" gibi tek bir ek; ama Çekçede sonu cinsiyete göre değişir: metrem, tramvají.",
 tips:[
  "Araçlarla edat yok: jedu metrem (\"s metrem\" değil).",
  "Bisiklet istisna: na kole (bisikletle).",
  "Prag'da kâğıt bilet binince damgalanır: označit jízdenku."
 ],
 err:"\"Jedu s autobusem\" demek. Doğrusu edatsız: Jedu autobusem.",
 ex:[
  ["Jedeme tramvají.","Tramvayla gidiyoruz."],
  ["Do práce jezdím metrem.","İşe metroyla giderim."],
  ["Příští zastávka – Křižíkova. Vystupujeme!","Sonraki durak Křižíkova. İniyoruz!"]
 ],
 more:[
  {
   h:"Bilet kontrolü",
   p:"revizor (kontrolör), kontrola jízdenek (bilet kontrolü), pokuta (ceza), zaplatit hned (hemen ödemek).",
   ex:[["Kontrola jízdenek!","Bilet kontrolü!"],["Když platím hned, osm set.","Hemen ödersem sekiz yüz."]]
  }
 ],
 q:[
  ["\"Metroyla\" hangisi?",["metrem","s metrem","metrou"]],
  ["\"Tramvayla\" hangisi?",["tramvají","tramvajem","s tramvaj"]]
 ]
},
{
 d:26,
 t:"Geçmiş zaman: byl / byla jsem",
 what:"Geçmiş zaman, fiilin -l biçimi + být ile kurulur: byl jsem (erkek), byla jsem (kadın), byli jsme (biz). 3. kişide být düşer: Petr jel, máma byla. -l biçimi konuşanın cinsiyetine ve sayısına uyar: -l (erkek), -la (kadın), -li (çoğul).",
 rows:[
  ["byl jsem / byla jsem","erkek / kadın","-dım (olmak)"],
  ["byl jste / byla jste","vy, tek kişi","-dınız"],
  ["byli jsme","çoğul","-dık"],
  ["jel / jela / jeli","jet","gitti (araçla)"],
  ["dělal jsem","dělat","yaptım"],
  ["měl jsem","mít","vardı (bende)"]
 ],
 cmp:"Türkçede -di eki herkese aynı; Çekçede geçmiş biçim konuşanın cinsiyetini gösterir: byl / byla.",
 tips:[
  "jsem, jsi, jsme, jste cümlede ikinci yere gider: V sobotu jsem byla v Brně.",
  "3. kişide yardımcı fiil yok: Petr zmokl, máma plakala.",
  "Olumsuz: ne- -l biçimine eklenir: neměl jsem, nebyla jsem."
 ],
 err:"\"Jsem byla\" ile başlamak. jsem ikinci sıraya gider: Byla jsem v Brně.",
 ex:[
  ["O víkendu {g:jsem byla|jsem byl} v Brně.","Hafta sonu Brno'daydım."],
  ["Jeli jsme vlakem.","Trenle gittik."],
  ["Pršelo celý den.","Bütün gün yağmur yağdı."]
 ],
 more:[
  {
   h:"Hava geçmişte",
   p:"Özne almayan hava fiilleri nötr -lo ile: pršelo (yağmur yağdı), bylo krásně (hava güzeldi), svítilo slunce (güneş parladı).",
   ex:[["Ráno svítilo slunce.","Sabah güneş parlıyordu."],["Bylo krásně!","Hava çok güzeldi!"]]
  }
 ],
 q:[
  ["Bir kadın \"Prag'daydım\" derken:",["Byla jsem v Praze.","Byl jsem v Praze.","Jsem byla v Praze."]],
  ["\"Yağmur yağdı\" hangisi?",["Pršelo.","Pršel.","Prší bylo."]]
 ]
},
{
 d:27,
 t:"Sayı ve isim: koruna – koruny – korun",
 what:"Çekçede sayıdan sonra isim üç biçim alır: 1 ile tekil (jedna koruna, jedno pivo), 2–4 ile çoğul (dvě koruny, tři piva), 5 ve üstünde çoğul ilgi hâli (pět korun, pět piv). Kural bütün isimler için aynı.",
 rows:[
  ["jedna koruna","1","bir kron"],
  ["dvě, tři, čtyři koruny","2–4","iki, üç, dört kron"],
  ["pět korun","5+","beş kron"],
  ["jedno pivo · dvě piva · pět piv","","bira"],
  ["jeden hermelín · dva hermelíny","","hermelín"],
  ["zvlášť, nebo dohromady?","","ayrı mı, birlikte mi?"]
 ],
 cmp:"Türkçede sayıdan sonra isim hep tekil kalır; Çekçede üç farklı biçim var.",
 tips:[
  "Fiyatlarda en çok \"korun\" duyarsın, çünkü fiyatlar çoğunlukla 5'ten büyük.",
  "Aynı kural her isimde: jedna káva, dvě kávy, pět káv.",
  "Hesap: Zaplatíme! Ya da: Platím, prosím."
 ],
 err:"\"pět piva\" demek. 5 ve üstünde: pět piv.",
 ex:[
  ["Velké pivo stojí padesát devět korun.","Büyük bira elli dokuz kron."],
  ["Dvě velká točená, prosím!","İki büyük fıçı bira, lütfen!"],
  ["Pět piv?! Já mám jenom dvě!","Beş bira mı?! Ben sadece iki içtim!"]
 ],
 more:[
  {
   h:"Birahanede",
   p:"hospoda (birahane), točené (fıçı), tácek (altlık), čárka (çizgi), Na zdraví! (Şerefe!), spropitné (bahşiş).",
   ex:[["Na zdraví!","Şerefe!"],["Ještě jedno, prosím!","Bir tane daha, lütfen!"]]
  }
 ],
 q:[
  ["\"Beş bira\" hangisi?",["pět piv","pět piva","pět pivo"]],
  ["\"Üç kron\" hangisi?",["tři koruny","tři korun","tři koruna"]]
 ]
},
{
 d:28,
 t:"Üç zaman bir arada · resmi dil",
 what:"Bir projeyi anlatırken üç zaman birlikte kullanılır: geçmiş (byli jsme na stavbě), şimdiki (Karlín je historický), gelecek (na střeše bude zahrada, stavba začne na jaře). Müşteriyle hep \"vy\": Posaďte se, Dáte si kávu?, vám (size).",
 rows:[
  ["byli jsme, viděli jsme","geçmiş","-dık"],
  ["je, jsou","şimdiki","-dir"],
  ["bude, budou","gelecek (být)","olacak"],
  ["začne, zůstane","tamamlanacak iş","başlayacak, kalacak"],
  ["Posaďte se, prosím.","resmi emir","Oturun, lütfen."],
  ["vám, vás","resmi \"siz\"","size, sizi"]
 ],
 cmp:"Türkçedeki gibi zaman eki fiile gelir; Çekçede bazı fiiller (začne, zůstane) şimdiki biçimde geleceği anlatır.",
 tips:[
  "Gelecek için bude + sıfat: dům bude hotový.",
  "Resmi kalıplar: Dáte si…? Těším se na spolupráci.",
  "Sayı + daire: dvacet čtyři bytů (5+ kuralı)."
 ],
 err:"\"Stavba bude začne\" demek. Tamamlanacak iş tek fiille: Stavba začne.",
 ex:[
  ["Minulý měsíc jsme byli na stavbě.","Geçen ay şantiyedeydik."],
  ["Na střeše bude zahrada.","Çatıda bahçe olacak."],
  ["Hotové to bude za dva roky.","İki yıl sonra hazır olacak."]
 ],
 more:[
  {
   h:"Toplantı dili",
   p:"Posaďte se (oturun), prezentovat (sunmak), rozpočet (bütçe), vysvětlit (açıklamak), spolupráce (iş birliği).",
   ex:[
    ["Pan Dvořák vám to vysvětlí.","Bay Dvořák size açıklayacak."],
    ["Těším se na spolupráci.","İş birliğimizi dört gözle bekliyorum."]
   ]
  }
 ],
 q:[
  [
   "\"Çatıda bahçe olacak\" hangisi?",
   ["Na střeše bude zahrada.","Na střeše je zahrada byla.","Na střeše budu zahrada."]
  ],
  ["\"İnşaat başlayacak\" hangisi?",["Stavba začne.","Stavba bude začne.","Stavba začala bude."]]
 ]
},
{
 d:29,
 t:"líbí se mi: beğenmek · ilk ayın tekrarı",
 what:"líbí se mi = hoşuma gidiyor, beğeniyorum. Beğenilen şey cümlenin öznesidir: Líbí se mi Vltava (Vltava hoşuma gidiyor). Çoğul için líbí se aynı kalır: Líbí se mi staré domy. Soru: Co se vám líbí? (resmi), Co se ti líbí? (samimi).",
 rows:[
  ["líbí se mi","mi = bana","hoşuma gidiyor"],
  ["nelíbí se mi","","hoşuma gitmiyor"],
  ["co se vám líbí?","resmi","neyi beğeniyorsunuz?"],
  ["co se ti líbí?","samimi","neyi beğeniyorsun?"],
  ["mám rád / ráda","alışkanlık, sevgi","severim"],
  ["nejvíc","","en çok"]
 ],
 cmp:"Türkçedeki \"hoşuma gidiyor\" yapısına çok benzer: beğenilen şey özne, kişi \"bana\".",
 tips:[
  "líbí se mi daha çok görünüş ve ilk izlenim için; mám rád alışkanlık ve sevgi için.",
  "\"Prag'ı seviyorum\" için ikisi de olur: Líbí se mi Praha / Mám {g:ráda|rád} Prahu.",
  "Bu derste ilk ayın bütün kalıpları bir arada; sunumunu kendi cümlelerinle tekrar et."
 ],
 err:"\"Líbím Prahu\" demek. Doğrusu: Líbí se mi Praha.",
 ex:[
  ["Líbí se mi Vltava a staré domy.","Vltava'yı ve eski evleri beğeniyorum."],
  ["Nelíbí se mi tramvaj dvacet dva.","22 numaralı tramvayı sevmiyorum."],
  ["Co se vám v Praze líbí nejvíc?","Prag'da en çok neyi beğeniyorsunuz?"]
 ],
 more:[
  {
   h:"Tebrik ve teşekkür",
   p:"Gratuluju! (Tebrikler!), Jsem na vás hrdý / hrdá (Sizinle gurur duyuyorum), Děkuju za všechno (Her şey için teşekkürler).",
   ex:[["Gratuluju!","Tebrikler!"],["Na tenhle kurz nikdy nezapomenu.","Bu kursu hiç unutmayacağım."]]
  }
 ],
 q:[
  ["\"Prag hoşuma gidiyor\" hangisi?",["Líbí se mi Praha.","Líbím Prahu.","Mi líbí Praha se."]],
  ["Resmi \"Neyi beğeniyorsunuz?\" hangisi?",["Co se vám líbí?","Co se ti líbí?","Co líbíte?"]]
 ]
}
];
