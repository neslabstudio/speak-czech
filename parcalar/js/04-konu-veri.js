const KONU=[
/* Konu: dilbilgisi anlatımı; q: [soru, seçenekler], ilk seçenek doğru cevap. scripts/donustur.rb ile icerik/mufredat.json'dan üretildi; elle düzenleme. */
{
 d:1,
 t:"Çekçe sesler · jsem, jste",
 what:"Çekçe yazıldığı gibi okunur: her harf hep aynı sesi verir. Kendini tanıtırken Jsem…, Jmenuji se…, Bydlím… dersin; soruyu geri sormak için A vy? yeter.",
 rows:[
  ["c","ts","co (tso) = ne"],
  ["j","y","jmenuji (ymenuyi) = adım"],
  ["ě","ye","děkuji (dyekuyi) = teşekkürler"],
  ["š","ş","těší (tyeşii) = memnun eder"],
  ["jsem","já jsem","ben … -im"],
  ["jste","vy jste","siz … -siniz"]
 ],
 cmp:"Türkçedeki -im, -siniz ekleri Çekçede ayrı bir kelime: jsem (-im), jste (-siniz).",
 tips:[
  "Vurgu her zaman ilk hecede: DĚ-ku-ji, NA-ho-ře.",
  "Çizgili ünlü iki kat uzun okunur: paní = panii.",
  "Soruyu geri sormak için A vy? (Ya siz?) yeter."
 ],
 err:"c'yi Türkçedeki gibi okumak. Çekçede c her zaman \"ts\" sesidir.",
 ex:[
  ["Jak se jmenujete? – Jmenuji se {A}. A vy?","Adınız ne? – Benim adım {A}. Ya siz?"],
  ["Kde bydlíte? – Bydlím nahoře.","Nerede oturuyorsunuz? – Yukarıda oturuyorum."],
  ["Odkud jste? – Jsem z Kanady.","Nerelisiniz? – Kanadalıyım."]
 ],
 more:[
  {
   h:"paní",
   p:"Tanımadığın bir kadına soyadıyla seslenirken önüne paní koyarsın: paní Nováková. Seslenirken de değişmez: Na shledanou, paní Nováková!",
   ex:[
    ["Těší mě, paní Nováková.","Memnun oldum, Nováková Hanım."],
    ["Dobrý den, paní Nováková!","İyi günler, Nováková Hanım!"]
   ]
  }
 ],
 q:[
  ["\"Ya siz?\" hangisi?",["A vy?","Odkud jste?","Těší mě."]],
  ["\"Nerede oturuyorsunuz?\" hangisi?",["Kde bydlíte?","Jak se jmenujete?","Mluvíte česky?"]]
 ]
},
{
 d:2,
 t:"být: jsem, jsi, je… · Kdo je to?",
 what:"být (olmak) Çekçenin en önemli fiili; her şahısta biçimi değişir. Zamir (já, vy…) çoğu zaman söylenmez: Jsem architekt = (Ben) mimarım.",
 rows:[
  ["já jsem","","ben … -im"],
  ["ty jsi","samimi","sen … -sin"],
  ["on / ona je","erkek / kadın","o … -dir"],
  ["my jsme","","biz … -iz"],
  ["vy jste","resmî; çoğul","siz … -siniz"],
  ["oni jsou","","onlar … -dir"]
 ],
 cmp:"Türkçedeki -im, -sin, -dir ekleri Çekçede fiilin kendisi: jsem, jsi, je. \"O\" için iki kelime var: on (erkek), ona (kadın).",
 tips:[
  "ty: arkadaşa ve aileye. vy: tanımadığına, iş yerinde ve birden çok kişiye.",
  "Kişi için Kdo je to? (Bu kim?), eşya için Co je to? (Bu ne?).",
  "Çekçede \"bir\" kelimesi yok: Jsem architektka = Mimarım."
 ],
 err:"\"Já je architekt\" demek. já ile jsem gelir: Já jsem architekt.",
 ex:[
  ["Kdo je to? – To je pan Dvořák. On je šéf.","Bu kim? – Bu Dvořák Bey. O şef."],
  ["Jsem {g:architektka|architekt}, ale dělám makety.","Mimarım ama maket yapıyorum."],
  ["Oni jsou taky kolegové.","Onlar da iş arkadaşı."]
 ],
 more:[
  {
   h:"pan ve pane",
   p:"Bir erkeğe soyadıyla pan dersin: pan Dvořák. Doğrudan seslenirken biçim değişir: Dobrý den, pane Dvořáku!",
   ex:[["To je pan Dvořák.","Bu Dvořák Bey."],["Dobrý den, pane Dvořáku!","İyi günler, Dvořák Bey!"]]
  }
 ],
 q:[
  ["\"Onlar\" hangisi?",["oni jsou","on je","my jsme"]],
  ["\"Biz iş arkadaşıyız.\" hangisi?",["My jsme kolegové.","My jsou kolegové.","My jste kolegové."]]
 ]
},
{
 d:3,
 t:"ten, ta, to · velký, velká, velké",
 what:"Çekçede her ismin bir cinsi var: eril, dişil ya da nötr. \"Bu\" (ten, ta, to) ve sıfat bu cinse uyar: ten pokoj, ta kuchyně, to okno.",
 rows:[
  ["ten pokoj","eril: sessiz harfle biter","bu oda"],
  ["ta kuchyně","dişil: -a, -e","bu mutfak"],
  ["to okno","nötr: -o","bu pencere"],
  ["velký pokoj","-ý","büyük oda"],
  ["velká kuchyně","-á","büyük mutfak"],
  ["velké okno","-é","büyük pencere"]
 ],
 cmp:"Türkçede cinsiyet yok; Çekçede isim, sıfat ve \"bu\" birlikte değişir.",
 tips:[
  "Sessiz harfle biten isim çoğu zaman eril: pokoj, stůl, byt. (postel istisna: dişil.)",
  "-a ile biten isim çoğu zaman dişil (koupelna), -o ile biten nötr (okno).",
  "dveře hep çoğul: Dveře jsou tam."
 ],
 err:"\"velký kuchyně\" demek. kuchyně dişil: velká kuchyně.",
 ex:[
  ["Ta kuchyně je malá, ale hezká.","Bu mutfak küçük ama güzel."],
  ["Ten pokoj je velký!","Bu oda büyük!"],
  ["Co je to? – To je gauč.","Bu ne? – Bu kanepe."]
 ],
 more:[
  {
   h:"tady ve tam",
   p:"tady = burada, tam = orada. Ev gösterirken çok kullanılır: Tady je kuchyně a tam je koupelna.",
   ex:[["Tady je lednice.","Buzdolabı burada."],["Koupelna je tam.","Banyo orada."]]
  }
 ],
 q:[
  ["\"ta\" hangi isimle gelir?",["kuchyně","pokoj","okno"]],
  ["\"Büyük pencere\" hangisi?",["velké okno","velký okno","velká okno"]]
 ]
},
{
 d:4,
 t:"Şimdiki zaman: -ám, -ím",
 what:"Çekçede fiilin sonu kişiye göre değişir. -at ile biten fiiller -ám, -it ile bitenler -ím alır: běhat → běhám, cvičit → cvičím.",
 rows:[
  ["dělat","dělám · děláte","yapmak"],
  ["běhat","běhám · běháte","koşmak"],
  ["poslouchat","poslouchám · posloucháte","dinlemek"],
  ["cvičit","cvičím · cvičíte","spor yapmak"],
  ["kreslit","kreslím · kreslíte","resim çizmek"],
  ["číst","čtu · čtete","okumak (düzensiz)"]
 ],
 cmp:"Türkçedeki gibi kişi fiilin sonunda: koşuyorum = běhám, koşuyorsunuz = běháte.",
 tips:[
  "Ben: -ám / -ím; siz: -áte / -íte.",
  "Zaman sözcükleri (ráno, večer, každý den) cümlenin başında da sonunda da olabilir.",
  "Anlamadığında: Promiňte, nerozumím."
 ],
 err:"\"Já běhat\" demek. Fiil çekilir: Já běhám.",
 ex:[
  ["Co děláte ráno? – Ráno běhám v parku.","Sabah ne yapıyorsunuz? – Sabah parkta koşuyorum."],
  ["Večer cvičím doma.","Akşam evde spor yapıyorum."],
  ["Poslouchám hudbu a kreslím.","Müzik dinliyorum ve resim çiziyorum."]
 ],
 more:[
  {
   h:"pane učiteli!",
   p:"Öğretmene seslenirken: pane učiteli! (erkek öğretmen), paní učitelko! (kadın öğretmen).",
   ex:[["Dobré ráno, pane učiteli!","Günaydın öğretmenim!"],["Promiňte, paní učitelko.","Affedersiniz öğretmenim."]]
  }
 ],
 q:[
  ["\"Koşuyorum\" hangisi?",["běhám","běhat","běháte"]],
  ["\"Akşam evde spor yapıyorum.\" hangisi?",["Večer cvičím doma.","Večer cvičit doma.","Ráno cvičím doma."]]
 ]
},
{
 d:5,
 t:"Sayılar 1–10 · Máte…? · Kolik stojí?",
 what:"1'den 10'a sayılar. Bir şey var mı diye sorarken Máte…?, cevap Máme. / Nemáme. Fiyat sorarken Kolik stojí…?",
 rows:[
  ["jeden / jedna / jedno","eril / dişil / nötr","bir"],
  ["dva / dvě","eril / dişil-nötr","iki"],
  ["tři, čtyři","+ koruny","üç, dört"],
  ["pět, šest, sedm","+ korun","beş, altı, yedi"],
  ["osm, devět, deset","+ korun","sekiz, dokuz, on"],
  ["máte? · máme · nemáme","mít","var mı? · var · yok"]
 ],
 cmp:"Türkçede sayıdan sonra isim tekil kalır (beş kron). Çekçede 2–4'ten sonra bir biçim, 5'ten sonra başka bir biçim gelir: tři koruny, pět korun.",
 tips:[
  "1 ve 2 ismin cinsine uyar: jeden rohlík, jedna koruna, jedno vejce; dva rohlíky, dvě vejce.",
  "sedm ve osm \"sedum\", \"osum\" diye okunur.",
  "Dükkânda Prosím? = Buyurun?"
 ],
 err:"\"pět koruny\" demek. 5'ten sonra: pět korun.",
 ex:[
  ["Kolik stojí rohlík? – Rohlík stojí tři koruny.","Rohlík ne kadar? – Rohlík üç kron."],
  ["Máte sýr? – Ne, sýr nemáme.","Peyniriniz var mı? – Hayır, peynir yok."],
  ["Dvě jablka stojí deset korun.","İki elma on kron."]
 ],
 more:[
  {
   h:"koruna, koruny, korun",
   p:"1 koruna, 2–4 koruny, 5 ve üstü korun. Fiyatlarda hep bu üç biçim geçer.",
   ex:[["jedna koruna","bir kron"],["tři koruny, šest korun","üç kron, altı kron"]]
  }
 ],
 q:[
  ["\"Ne kadar?\" hangisi?",["Kolik stojí?","Máte…?","Prosím?"]],
  ["\"Altı kron\" hangisi?",["šest korun","šest koruny","šest koruna"]]
 ]
},
{
 d:6,
 t:"-i hâli: kávu, vodu · dám si, chci",
 what:"Sipariş verirken ya da bir şey isterken isim -i hâline girer. -a ile biten dişil isim -u olur: káva → kávu, voda → vodu. Eril ve nötr isimlerin çoğu değişmez: čaj, dort, mléko.",
 rows:[
  ["káva → kávu","-a → -u","kahve → kahveyi"],
  ["voda → vodu","-a → -u","su → suyu"],
  ["čaj, dort","değişmez","çay, pasta"],
  ["mléko","değişmez","süt"],
  ["dám si …","sipariş","… alacağım"],
  ["chci … · nechci …","chtít","… istiyorum · … istemiyorum"]
 ],
 cmp:"Türkçede de \"kahve\" → \"kahveyi\" olur. Çekçede bu değişim en çok -a ile biten dişil isimlerde görünür: kávu, vodu.",
 tips:[
  "Garson Co si dáte? diye sorar; cevap Dám si … ile başlar.",
  "nebo = ya da: S mlékem, nebo bez mléka?",
  "s ve bez ismi değiştirir: s mlékem, bez mléka, bez cukru. Şimdilik kalıp olarak ezberle."
 ],
 err:"\"Dám si káva\" demek. káva -i hâlinde kávu olur: Dám si kávu.",
 ex:[
  ["Dám si kávu s mlékem.","Sütlü kahve alacağım."],
  ["Dám si vodu, čaj nechci.","Su alacağım, çay istemiyorum."],
  ["Platíte kartou, nebo hotově?","Kartla mı, nakit mi ödüyorsunuz?"]
 ],
 more:[
  {
   h:"Platit, prosím!",
   p:"Çek kafelerinde hesabı böyle istersin. Garson Platíte kartou, nebo hotově? diye sorar; cevap Platím kartou. ya da Platím hotově.",
   ex:[["Platit, prosím!","Hesap, lütfen!"],["Platím hotově.","Nakit ödüyorum."]]
  }
 ],
 q:[
  ["\"Kahve alacağım.\" hangisi?",["Dám si kávu.","Dám si káva.","Dám si kávy."]],
  ["\"Sütsüz\" hangisi?",["bez mléka","s mlékem","bez mléko"]]
 ]
},
{
 d:7,
 t:"Sayılar 11–30 · jet: jedu, jedeš",
 what:"11–19 arası sayılar -náct ile biter. 20 ve 30'dan sonra birler, Türkçedeki gibi arkadan gelir: dvacet pět = yirmi beş. jet araçla gitmek demek; kişiye göre çekimi düzensiz.",
 rows:[
  ["jedenáct, dvanáct","11, 12","on bir, on iki"],
  ["třináct … devatenáct","-náct","on üç … on dokuz"],
  ["dvacet, třicet","20, 30","yirmi, otuz"],
  ["dvacet pět","20 + 5","yirmi beş"],
  ["já jedu · ty jedeš","jet","gidiyorum · gidiyorsun"],
  ["my jedeme · vy jedete","jet","gidiyoruz · gidiyorsunuz"]
 ],
 cmp:"Türkçedeki gibi büyük sayı önce gelir: dvacet pět = yirmi beş. 11–19 ise tek kelime: sonundaki -náct \"on\" demek.",
 tips:[
  "jet = araçla gitmek: metro, tramvay, araba.",
  "5 ve üstü sayılardan sonra: korun, minut, stanic (dvacet pět minut).",
  "Prag metrosunda üç hat var: A, B, C. Hatlar değişirken přestup (aktarma) yaparsın."
 ],
 err:"\"dvacet pět koruny\" demek. 5 ile biten sayıdan sonra: dvacet pět korun.",
 ex:[
  ["Kam jedeš? – Jedu do práce.","Nereye gidiyorsun? – İşe gidiyorum."],
  ["Jízdenka stojí třicet korun.","Bilet otuz kron."],
  ["Jedu dvacet pět minut.","Yirmi beş dakika gidiyorum."]
 ],
 more:[
  {
   h:"jedenáct … devatenáct",
   p:"Bazı sayılar -náct'tan önce kısalır: čtyři → čtrnáct, pět → patnáct, devět → devatenáct. Vurgu yine ilk hecede: PAT-náct.",
   ex:[["patnáct minut","on beş dakika"],["devatenáct korun","on dokuz kron"]]
  }
 ],
 q:[["\"On beş\" hangisi?",["patnáct","pět","dvacet pět"]],["\"Gidiyorsun\" hangisi?",["jedeš","jedu","jedeme"]]]
},
{
 d:8,
 t:"ty ve vy: jsi, jste · Kolik je ti let?",
 what:"Arkadaşa ve aileye ty (sen), tanımadığına ve iş yerinde vy (siz) dersin. Fiil de değişir: jsi / jste, děláš / děláte. Yaşı Çekçede \"bana … yıl\" diye söylersin: Je mi … let.",
 rows:[
  ["odkud jsi?","ty","nerelisin?"],
  ["odkud jste?","vy","nerelisiniz?"],
  ["co děláš?","ty","ne iş yapıyorsun?"],
  ["co děláte?","vy","ne iş yapıyorsunuz?"],
  ["jak se máš?","ty","nasılsın?"],
  ["kolik je ti let? · je mi … let","ty","kaç yaşındasın? · … yaşındayım"]
 ],
 cmp:"Türkçedeki sen / siz farkının aynısı. Çekçede fiilin sonu da değişir: ty ile çoğu zaman -š (děláš, máš), vy ile -te (děláte).",
 tips:[
  "ty ile fiil çoğu zaman -š ile biter: děláš, máš, jedeš. jsi istisna.",
  "Yaş: Je mi dvacet sedm let. 1–4'ten sonra roky gelir; sonra öğreneceksin.",
  "Soruyu geri sormak için A ty?, yaş sorusunda A tobě?"
 ],
 err:"\"Jsem třicet jedna let\" demek. Doğrusu: Je mi třicet jedna let.",
 ex:[
  ["Jak se máš? – Mám se dobře. A ty?","Nasılsın? – İyiyim. Ya sen?"],
  ["Kolik je ti let? – Je mi dvacet sedm let.","Kaç yaşındasın? – Yirmi yedi yaşındayım."],
  ["Co děláš? – Jsem grafička.","Ne iş yapıyorsun? – Grafik tasarımcıyım."]
 ],
 more:[
  {
   h:"A ty? ve A tobě?",
   p:"Çoğu soruyu A ty? ile geri sorarsın. Yaş sorusu \"sana\" ile kurulduğu için (je ti) geri sorarken A tobě? dersin.",
   ex:[["Je mi dvacet sedm let. A tobě?","Yirmi yedi yaşındayım. Ya sen?"],["Mám se dobře. A ty?","İyiyim. Ya sen?"]]
  }
 ],
 q:[
  ["\"Nerelisin?\" (samimi) hangisi?",["Odkud jsi?","Odkud jste?","Kde bydlíte?"]],
  ["\"Otuz bir yaşındayım.\" hangisi?",["Je mi třicet jedna let.","Jsem třicet jedna let.","Mám třicet jedna let."]]
 ]
},
{
 d:9,
 t:"Kde je…? · v, na · pod, vedle, u",
 what:"Bir şeyin yerini sorarken Kde je…?, çoğulda Kde jsou…? dersin. v (içinde) ve na (üstünde) ile isim -de hâline girer: krabice → v krabici, stůl → na stole. pod, vedle ve u da ismi değiştirir.",
 rows:[
  ["v krabici","krabice → krabici","kutuda"],
  ["v kuchyni","kuchyně → kuchyni","mutfakta"],
  ["na stole","stůl → stole","masada"],
  ["na gauči","gauč → gauči","kanepede"],
  ["pod knihou","pod + -ou, -em","kitabın altında"],
  ["vedle lednice · u dveří","vedle, u + -e, -í","buzdolabının yanında · kapının yanında"]
 ],
 cmp:"Türkçede -de eki ismin sonuna gelir (kutuda). Çekçede önce v ya da na gelir, isim de biraz değişir: v krabici.",
 tips:[
  "v = içinde (v krabici), na = üstünde (na stole).",
  "pod (altında), vedle ve u (yanında) da ismi değiştirir. Şimdilik kalıp olarak ezberle.",
  "Tek şey için Kde je…?, çoğul için Kde jsou…? (klíče, dveře)."
 ],
 err:"\"v stůl\" demek. Üstünde için na, isim de değişir: na stole.",
 ex:[
  ["Kde je lampa? – Lampa je v krabici.","Lamba nerede? – Lamba kutuda."],
  ["Klíče jsou na stole.","Anahtarlar masada."],
  ["Telefon je na gauči, pod knihou.","Telefon kanepede, kitabın altında."]
 ],
 more:[
  {
   h:"tvůj, tvoje",
   p:"Samimi konuşmada \"senin\": tvůj (eril), tvoje (dişil, nötr, çoğul). Kendi eşyan için můj, moje.",
   ex:[["Tvoje lampa je v krabici.","Lamban kutuda."],["Kde je můj telefon?","Telefonum nerede?"]]
  }
 ],
 q:[
  ["\"Masada\" hangisi?",["na stole","v stole","na stůl"]],
  ["\"Lamba kutuda.\" hangisi?",["Lampa je v krabici.","Lampa je na krabice.","Lampa je v krabice."]]
 ]
},
{
 d:10,
 t:"často, každé ráno, v sedm · vücut",
 what:"Ne sıklıkla yaptığını často (sık sık), každý den, každé ráno ile söylersin. Saat için v + sayı: v sedm = saat yedide. Vücut kelimeleri: hlava, ruka, noha, záda, břicho.",
 rows:[
  ["často","sıklık","sık sık"],
  ["každý den · každé ráno","každý, každé","her gün · her sabah"],
  ["v sedm","v + sayı","saat yedide"],
  ["hlava · ruka · noha","dişil","baş · kol, el · bacak, ayak"],
  ["záda","hep çoğul","sırt"],
  ["břicho","nötr","karın"]
 ],
 cmp:"Türkçede \"saat yedide\", Çekçede v sedm. \"Her\" için každý; nötr isimle každé: každé ráno.",
 tips:[
  "často = sık sık: Cvičíte často? – Ano, cvičím často.",
  "záda (sırt) hep çoğul: Záda jsou…",
  "ruka hem kol hem el, noha hem bacak hem ayak demek."
 ],
 err:"\"každý ráno\" demek. ráno nötr: každé ráno.",
 ex:[
  ["Cvičíte často? – Ano, cvičím často.","Sık spor yapıyor musunuz? – Evet, sık yapıyorum."],
  ["Cvičím jógu každé ráno v sedm.","Her sabah yedide yoga yapıyorum."],
  ["Jóga je dobrá pro záda.","Yoga sırt için iyi."]
 ],
 more:[
  {
   h:"těžký, lehký",
   p:"těžký hem \"zor\" hem \"ağır\", lehký hem \"kolay\" hem \"hafif\" demek. Bir iş için: Je to těžké? Bir eşya için: Činky jsou těžké.",
   ex:[["Je to těžké? – Ne, je to lehké.","Zor mu? – Hayır, kolay."],["Činky jsou těžké.","Dambıllar ağır."]]
  }
 ],
 q:[
  ["\"Her sabah\" hangisi?",["každé ráno","každý ráno","každá ráno"]],
  ["\"Saat yedide\" hangisi?",["v sedm","na sedm","sedm"]]
 ]
},
{
 d:11,
 t:"Olumsuzluk: nejím, není · mám rád, mám ráda",
 what:"Olumsuz için fiilin başına ne- eklersin ve bitişik yazarsın: jím → nejím, piji → nepiji. být istisna: je → není. Bir şeyi sevdiğini mám rád (erkek) ya da mám ráda (kadın) ile söylersin.",
 rows:[
  ["jím → nejím","ne- + fiil","yiyorum → yemiyorum"],
  ["piji → nepiji","ne- + fiil","içiyorum → içmiyorum"],
  ["mám → nemám","ne- + fiil","var (bende) → yok"],
  ["je → není","být: istisna","-dir → değil"],
  ["mám rád · mám ráda","erkek · kadın","severim"],
  ["máš rád? · má ráda","ty · ona","sever misin? · sever"]
 ],
 cmp:"Türkçede olumsuzluk fiilin içine girer (yemiyorum). Çekçede fiilin başına ne- gelir: nejím.",
 tips:[
  "ne- fiile bitişik yazılır: nejím, nevařím, nepiji.",
  "být istisna: je → není, jsem → nejsem.",
  "rád / ráda konuşanın cinsine göre: Klára má ráda knedlíky. Jakub má rád svíčkovou."
 ],
 err:"\"Já ne jím maso\" demek. ne- fiile bitişik: Já nejím maso.",
 ex:[
  ["Jíš maso? – Ne, nejím maso.","Et yer misin? – Hayır, et yemem."],
  ["Mám ráda knedlíky.","Knedlik severim."],
  ["Knedlík není maso.","Knedlik et değil."]
 ],
 more:[
  {
   h:"mám hlad",
   p:"Türkçede \"açım\", Çekçede \"açlığım var\": mám hlad. Olumsuzu: nemám hlad.",
   ex:[["Máš hlad? – Ano, mám hlad.","Aç mısın? – Evet, açım."],["Micka má taky hlad.","Micka da aç."]]
  }
 ],
 q:[
  ["\"Et yemem.\" hangisi?",["Nejím maso.","Ne jím maso.","Jím ne maso."]],
  ["Bir kadın \"Knedlik severim.\" nasıl der?",["Mám ráda knedlíky.","Mám rád knedlíky.","Jsem ráda knedlíky."]]
 ]
},
{
 d:12,
 t:"v pondělí, ve středu, o víkendu · dnes, zítra, včera",
 what:"Günle \"-de\" için v + gün dersin: v pondělí, v úterý. Bazı günlerde v yerine ve gelir: ve středu, ve čtvrtek. -a ve -e ile biten günler değişir: středa → ve středu, sobota → v sobotu, neděle → v neděli. Hafta sonu: o víkendu.",
 rows:[
  ["v pondělí · v úterý","pondělí, úterý","pazartesi · salı günü"],
  ["ve středu","středa → středu","çarşamba günü"],
  ["ve čtvrtek · v pátek","čtvrtek, pátek","perşembe · cuma günü"],
  ["v sobotu · v neděli","sobota → sobotu · neděle → neděli","cumartesi · pazar günü"],
  ["o víkendu","víkend → víkendu","hafta sonu"],
  ["vždycky · obvykle · někdy · nikdy","ne sıklıkla?","her zaman · genelde · bazen · asla"]
 ],
 cmp:"Türkçede \"pazartesi günü\" ya da \"pazartesileri\" dersin; Çekçede ikisi de v pondělí.",
 tips:[
  "Söylemesi zor olunca v yerine ve gelir: ve středu, ve čtvrtek.",
  "-a ile biten günler değişir: středa → ve středu, sobota → v sobotu.",
  "nikdy ile fiil olumsuz olur: V neděli nikdy nepracuji."
 ],
 err:"\"v středa\" demek. Doğrusu: ve středu.",
 ex:[
  ["Kdy pracujete? – Pracuji v pondělí.","Ne zaman çalışıyorsunuz? – Pazartesi çalışıyorum."],
  ["Dnes je sobota a zítra je neděle.","Bugün cumartesi, yarın pazar."],
  ["V neděli nikdy nepracuji.","Pazar günü asla çalışmam."]
 ],
 more:[
  {
   h:"Pátek byl včera.",
   p:"Dün için geçmiş zaman gerekir: byl (eril), byla (dişil), bylo (nötr). Şimdilik kalıp olarak öğren; geçmiş zamanı ileride göreceksin.",
   ex:[["Včera byl pátek.","Dün cumaydı."],["Pátek byl včera.","Cuma dündü."]]
  }
 ],
 q:[
  ["\"Çarşamba günü\" hangisi?",["ve středu","v středa","ve středa"]],
  [
   "\"Pazar günü asla çalışmam.\" hangisi?",
   ["V neděli nikdy nepracuji.","V neděli nikdy pracuji.","V neděle nikdy nepracuji."]
  ]
 ]
},
{
 d:13,
 t:"Hava: prší, je zima, je teplo · proč? protože",
 what:"Havayı Jaké je počasí? ile sorarsın. Cevapta çoğu zaman özne yok: prší (yağmur yağıyor), sněží (kar yağıyor), je zima (hava soğuk), je teplo (hava sıcak). Sebep sormak için proč?, cevap için protože.",
 rows:[
  ["prší","pršet","yağmur yağıyor"],
  ["sněží","sněžit","kar yağıyor"],
  ["fouká vítr · svítí slunce","foukat, svítit","rüzgâr esiyor · güneş parlıyor"],
  ["je zima · je teplo","je + -o / -a","hava soğuk · hava sıcak"],
  ["je pět stupňů","5+ → stupňů","beş derece"],
  ["proč? · protože","soru · cevap","neden? · çünkü"]
 ],
 cmp:"Türkçede \"yağmur yağıyor\" iki kelime, Çekçede tek kelime: prší. \"Hava soğuk\" yerine je zima dersin.",
 tips:[
  "zima hem \"kış\" hem \"soğuk\" demek: je zima = hava soğuk.",
  "Derece: jeden stupeň, dva stupně, pět stupňů.",
  "proč? sorusunun cevabı protože ile başlar: Protože prší."
 ],
 err:"\"Počasí je zima\" demek. Doğrusu: Je zima.",
 ex:[
  ["Jaké je počasí? – Prší a je zima.","Hava nasıl? – Yağmur yağıyor ve soğuk."],
  ["Proč neběháš? – Protože fouká vítr.","Neden koşmuyorsun? – Çünkü rüzgâr esiyor."],
  ["V Torontu je minus deset stupňů.","Toronto'da eksi on derece."]
 ],
 more:[
  {
   h:"déšť, sníh · prší, sněží",
   p:"déšť (yağmur) ve sníh (kar) isim, prší ve sněží fiil. Havayı anlatırken fiil daha yaygın: Prší. Sněží.",
   ex:[["Déšť je jenom voda.","Yağmur sadece su."],["Sníh je krásný.","Kar çok güzel."]]
  }
 ],
 q:[
  ["\"Hava soğuk.\" hangisi?",["Je zima.","Počasí je zima.","Je zimu."]],
  ["\"Neden?\" sorusunun cevabı neyle başlar?",["protože","proč","kdy"]]
 ]
},
{
 d:14,
 t:"v březnu, v zimě, na jaře · Kdy máte narozeniny?",
 what:"Ayla \"-de\" için v + ay dersin; ay adı biraz değişir: březen → v březnu, listopad → v listopadu. Mevsimlerde: na jaře, v létě, na podzim, v zimě. Doğum günü: Kdy máte narozeniny?",
 rows:[
  ["v lednu · v únoru · v březnu","leden, únor, březen","ocakta · şubatta · martta"],
  ["v dubnu · v květnu · v červnu","duben, květen, červen","nisanda · mayısta · haziranda"],
  ["v červenci · v srpnu · v září","červenec, srpen, září","temmuzda · ağustosta · eylülde"],
  ["v říjnu · v listopadu · v prosinci","říjen, listopad, prosinec","ekimde · kasımda · aralıkta"],
  ["na jaře · v létě","jaro, léto","ilkbaharda · yazın"],
  ["na podzim · v zimě","podzim, zima","sonbaharda · kışın"]
 ],
 cmp:"Çekçe ay adları doğadan gelir: listopad \"yaprak düşümü\", květen \"çiçek\" (květ) ayı. Ay adları küçük harfle yazılır.",
 tips:[
  "Çoğu ay -u alır: v březnu, v listopadu. září değişmez: v září.",
  "Mevsimlerde edat değişir: na jaře, na podzim ama v létě, v zimě.",
  "narozeniny hep çoğul: Kdy máte narozeniny? – Narozeniny mám v březnu."
 ],
 err:"\"v březen\" demek. Doğrusu: v březnu.",
 ex:[
  ["Kdy máte narozeniny? – Narozeniny mám v březnu.","Doğum gününüz ne zaman? – Doğum günüm martta."],
  ["V zimě je v Kanadě minus dvacet stupňů.","Kışın Kanada'da eksi yirmi derece olur."],
  ["Na jaře a na podzim je krásně.","İlkbaharda ve sonbaharda hava çok güzel."]
 ],
 more:[
  {
   h:"Jaká je zima? · Jaké je léto?",
   p:"Bir şeyin nasıl olduğunu jaký ile sorarsın; ismin cinsine göre değişir: jaká (zima, dişil), jaké (léto, počasí, nötr), jaký (podzim, eril).",
   ex:[["Jaká je zima v Kanadě?","Kanada'da kış nasıl?"],["Jaké je v Praze léto?","Prag'da yaz nasıl?"]]
  }
 ],
 q:[
  ["\"Martta\" hangisi?",["v březnu","v březen","na březnu"]],
  ["\"İlkbaharda\" hangisi?",["na jaře","v jaře","na jaro"]]
 ]
},
{
 d:15,
 t:"Sayılar 40–100 · to je drahé, to je levné",
 what:"Onlukların çoğu -desát ile biter: padesát, šedesát, sedmdesát… 40 čtyřicet, 100 sto. Bir şeyin pahalı ya da ucuz olduğunu to je ile söylersin; sıfat nötr biçimde gelir: To je drahé. To je levné.",
 rows:[
  ["čtyřicet","40","kırk"],
  ["padesát · šedesát","50 · 60","elli · altmış"],
  ["sedmdesát · osmdesát","70 · 80","yetmiş · seksen"],
  ["devadesát · sto","90 · 100","doksan · yüz"],
  ["to je drahé","drahý → drahé","bu pahalı"],
  ["to je levné","levný → levné","bu ucuz"]
 ],
 cmp:"Türkçedeki gibi önce onluk, sonra birlik gelir: padesát pět = elli beş.",
 tips:[
  "5 ve üstü sayılardan sonra isim değişir: padesát korun, sto korun.",
  "to je + nötr sıfat (-é): To je drahé, to je levné, to je hezké.",
  "Bir şeyin kendisi için sıfat ismin cinsine göre: Sýr je drahý. Káva je drahá."
 ],
 err:"Bir fiyat için \"To je drahý\" demek. Doğrusu: To je drahé.",
 ex:[
  ["Kolik stojí kilo jablek? – Kilo jablek stojí padesát korun.","Bir kilo elma kaç para? – Bir kilo elma elli kron."],
  ["To je drahé, ne? – To není drahé, je to levné.","Pahalı, değil mi? – Pahalı değil, ucuz."],
  ["Celý sýr stojí sto korun.","Bütün peynir yüz kron."]
 ],
 more:[
  {
   h:"Pozor!",
   p:"Pozor! \"Dikkat!\" demek. Sokakta, tramvayda ya da bir bisiklet gelince sık duyarsın.",
   ex:[["Pozor, kolo!","Dikkat, bisiklet!"],["Pozor, Kláro!","Dikkat, Klára!"]]
  }
 ],
 q:[
  ["\"Yetmiş\" hangisi?",["sedmdesát","sedmnáct","sedmset"]],
  ["\"Bu ucuz.\" hangisi?",["To je levné.","To je levný.","To je levná."]]
 ]
},
{
 d:16,
 t:"Saat: Kolik je hodin? V kolik? · dopoledne, odpoledne",
 what:"Saati Kolik je hodin? ile sorarsın. Cevap sayıya göre değişir: je jedna hodina, jsou dvě (tři, čtyři) hodiny, je pět hodin. Bir şeyin saatini V kolik? ile sorarsın: v deset, ve dvě.",
 rows:[
  ["je jedna hodina","1","saat bir"],
  ["jsou dvě hodiny","2, 3, 4","saat iki"],
  ["je devět hodin","5 ve üstü","saat dokuz"],
  ["v kolik? · v deset","v + sayı","saat kaçta? · onda"],
  ["ve dvě · ve tři · ve čtyři","ve + 2, 3, 4","ikide · üçte · dörtte"],
  ["dopoledne · odpoledne","öğleden önce · sonra","öğleden önce · öğleden sonra"]
 ],
 cmp:"Türkçedeki \"saat kaç?\" ve \"saat kaçta?\" farkı Çekçede de var: Kolik je hodin? – V kolik?",
 tips:[
  "1: hodina, 2–4: hodiny, 5 ve üstü: hodin.",
  "ve dvě, ve tři, ve čtyři; ötekiler v ile: v pět, v deset.",
  "přesně v deset = tam onda."
 ],
 err:"\"Je devět hodina\" demek. 5 ve üstünde: Je devět hodin.",
 ex:[
  ["Kolik je hodin? – Je devět hodin.","Saat kaç? – Saat dokuz."],
  ["V kolik je schůzka? – Schůzka je v deset.","Toplantı saat kaçta? – Toplantı onda."],
  ["Máte čas ve čtyři? – Ano, ve čtyři mám čas.","Dörtte vaktiniz var mı? – Evet, dörtte vaktim var."]
 ],
 more:[
  {
   h:"mít čas",
   p:"Türkçede \"vaktim var\", Çekçede \"zamanım var\": mám čas. Olumsuzu: nemám čas.",
   ex:[["Máte čas odpoledne?","Öğleden sonra vaktiniz var mı?"],["Dopoledne nemám čas.","Öğleden önce vaktim yok."]]
  }
 ],
 q:[
  ["\"Saat dokuz.\" hangisi?",["Je devět hodin.","Je devět hodina.","Jsou devět hodiny."]],
  ["\"Saat ikide\" hangisi?",["ve dvě","v dvě","na dvě"]]
 ]
},
{
 d:17,
 t:"Renkler ve sıfat uyumu: modrý, modrá, modré · Jaký? Jaká?",
 what:"Sıfat ismin cinsine uyar: modrý hrnek (eril), modrá miska (dişil), modré okno (nötr). -i hâlinde dişil sıfat -ou alır: Chci modrou barvu. Soru sözcüğü de uyar: jaký hrnek?, jaká miska?, jakou barvu?",
 rows:[
  ["modrý hrnek","eril: -ý","mavi kupa"],
  ["modrá miska","dişil: -á","mavi kase"],
  ["modré okno","nötr: -é","mavi pencere"],
  ["chci modrou barvu","-i hâli, dişil: -ou","mavi istiyorum"],
  ["jaký? · jaká? · jakou?","eril · dişil · -i hâli","nasıl? hangi?"],
  ["bílý · černý · červený · zelený · žlutý","renkler","beyaz · siyah · kırmızı · yeşil · sarı"]
 ],
 cmp:"Türkçede sıfat hiç değişmez (mavi kase, mavi kupa). Çekçede ismin cinsine göre sonu değişir.",
 tips:[
  "Sözlükte sıfat eril biçimde durur: modrý. Dişil isimle -á, nötr isimle -é.",
  "-i hâlinde dişil sıfat -ou alır: Jakou barvu chcete? – Chci modrou barvu.",
  "barva dişil: Jaká je ta barva?"
 ],
 err:"\"modrý miska\" demek. miska dişil: modrá miska.",
 ex:[
  ["Jakou barvu chcete? – Chci modrou barvu.","Hangi rengi istersiniz? – Mavi istiyorum."],
  ["Jaká je ta váza? – Ta váza je bílá a červená.","O vazo nasıl? – Beyaz ve kırmızı."],
  ["Ten hrnek je černý.","O kupa siyah."]
 ],
 more:[
  {
   h:"nejdřív, potom",
   p:"Sırayı nejdřív (önce) ve potom (sonra) ile anlatırsın.",
   ex:[
    ["Nejdřív děláme misku, potom vázu.","Önce kase, sonra vazo yapıyoruz."],
    ["Potom je miska v peci.","Sonra kase fırında."]
   ]
  }
 ],
 q:[
  ["\"Mavi kase\" hangisi?",["modrá miska","modrý miska","modré miska"]],
  ["\"Hangi rengi istersiniz?\" hangisi?",["Jakou barvu chcete?","Jaká barva chcete?","Jaký barvu chcete?"]]
 ]
},
{
 d:18,
 t:"líbí se mi, nelíbí se mi · starý, moderní, zajímavý",
 what:"Çekçede \"beğenmek\" Türkçedeki \"hoşuma gitmek\" gibi kurulur: beğenilen şey özne olur. Líbí se mi = hoşuma gidiyor. Kime hoş geldiğini mi (bana), ti (sana), vám (size) söyler. Olumsuzu: nelíbí se mi.",
 rows:[
  ["líbí se mi","mi = bana","hoşuma gidiyor"],
  ["líbí se ti?","ti = sana","hoşuna gidiyor mu?"],
  ["líbí se vám?","vám = size","hoşunuza gidiyor mu?"],
  ["nelíbí se mi","ne-","hoşuma gitmiyor"],
  ["ten obraz se mi líbí","şey + se mi líbí","o resim hoşuma gidiyor"],
  ["moderní · starý · zajímavý","-í değişmez · -ý değişir","modern · eski · ilginç"]
 ],
 cmp:"Türkçedeki \"hoşuma gidiyor\" kalıbının aynısı: beğenilen şey özne, sen \"bana\" olursun: Ten obraz se mi líbí.",
 tips:[
  "Cevapta soru kalıbını tekrarla: Líbí se ti? – Ano, líbí se mi.",
  "Geri sorarken A tobě? (samimi) ya da A vám? (resmî).",
  "-í ile biten sıfatlar (moderní, abstraktní) hiç değişmez: moderní obraz, moderní socha."
 ],
 err:"\"Já líbím ten obraz\" demek. Doğrusu: Ten obraz se mi líbí.",
 ex:[
  ["Líbí se ti ten obraz? – Ano, líbí se mi.","Bu resim hoşuna gidiyor mu? – Evet, hoşuma gidiyor."],
  ["Ta socha se mi nelíbí.","O heykel hoşuma gitmiyor."],
  ["Budova je stará, ale umění je moderní.","Bina eski ama sanat modern."]
 ],
 more:[
  {
   h:"oblíbený",
   p:"oblíbený = en sevdiğin, gözde: můj oblíbený malíř (en sevdiğim ressam).",
   ex:[
    ["Je to můj oblíbený malíř.","O benim en sevdiğim ressam."],
    ["Moje oblíbená barva je modrá.","En sevdiğim renk mavi."]
   ]
  }
 ],
 q:[
  ["\"Bu resim hoşuma gidiyor.\" hangisi?",["Ten obraz se mi líbí.","Já líbím ten obraz.","Ten obraz mi se líbí."]],
  ["\"Hoşuna gidiyor mu?\" (samimi) hangisi?",["Líbí se ti?","Líbí se vám?","Líbíš se?"]]
 ]
},
{
 d:19,
 t:"İyelik: můj, váš, jeho, její, náš · Máte sourozence?",
 what:"Kimin olduğunu iyelik sözcükleri söyler: můj (benim), váš (sizin), jeho (onun, erkeğin), její (onun, kadının), náš (bizim). můj, váš ve náš ismin cinsine göre değişir: můj táta, moje máma; náš děda, naše babička. jeho ve její değişmez.",
 rows:[
  ["můj táta · moje máma","benim","babam · annem"],
  ["váš táta · vaše babička","sizin","babanız · büyükanneniz"],
  ["náš děda · naše rodina","bizim","dedemiz · ailemiz"],
  ["jeho jméno","onun (erkeğin)","onun adı"],
  ["její jméno","onun (kadının)","onun adı"],
  ["starší · mladší","karşılaştırma","daha büyük · daha küçük"]
 ],
 cmp:"Türkçede \"onun\" tek; Çekçede erkek için jeho, kadın için její.",
 tips:[
  "jeho ve její hiç değişmez: jeho máma, jeho táta.",
  "Kardeş sorusu: Máte sourozence? – Mám bratra. Mám sestru.",
  "mám + -i hâli: bratr → bratra, sestra → sestru."
 ],
 err:"\"Mám bratr\" demek. Doğrusu: Mám bratra.",
 ex:[
  ["Máte sourozence? – Mám starší sestru. A vy?","Kardeşiniz var mı? – Bir ablam var. Ya siz?"],
  ["Jak se jmenuje váš táta? – Jeho jméno je Karel.","Babanızın adı ne? – Onun adı Karel."],
  ["To je naše babička.","Bu bizim büyükannemiz."]
 ],
 more:[
  {
   h:"v roce šedesát osm",
   p:"Yıl için v roce + sayı: v roce šedesát osm = 1968'de. jela geçmiş zaman (gitti); geçmiş zamanı ileride göreceksin.",
   ex:[
    ["Babička jela do Kanady v roce šedesát osm.","Büyükanne 1968'de Kanada'ya gitti."],
    ["Babička je z Prahy.","Büyükanne Praglı."]
   ]
  }
 ],
 q:[
  ["\"Onun adı\" (kadının) hangisi?",["její jméno","jeho jméno","jejího jméno"]],
  ["\"Bir erkek kardeşim var.\" hangisi?",["Mám bratra.","Mám bratr.","Jsem bratra."]]
 ]
},
{
 d:20,
 t:"Kam? jít, jet + do, na · jít ve chodit",
 what:"Yürüyerek gitmek jít (jdu, jdete), araçla gitmek jet (jedu, jedete). Nereye? do + -in hâli: do kina, do divadla, do knihovny. Bazı yerlerle na: na výlet, na chatu, na koncert, na procházku. Sık sık gidiyorsan chodit: Do kina chodím často.",
 rows:[
  ["jdu · jdete","jít","gidiyorum · gidiyorsunuz (yürüyerek)"],
  ["jedu · jedete","jet","gidiyorum · gidiyorsunuz (araçla)"],
  ["chodím · chodíte","chodit","giderim · gidersiniz (alışkanlık)"],
  ["do kina · do divadla","kino, divadlo → -a","sinemaya · tiyatroya"],
  ["do knihovny · do obchodu","knihovna → -y · obchod → -u","kütüphaneye · dükkâna"],
  ["na výlet · na chatu · na procházku","na + -i hâli","geziye · kulübeye · yürüyüşe"]
 ],
 cmp:"Türkçede \"gitmek\" tek fiil; Çekçede yürüyerek jít, araçla jet, alışkanlık için chodit.",
 tips:[
  "jít şimdi ya da bir kez: V sobotu jdu do divadla.",
  "chodit sık sık ya da her zaman: Do kina chodím často.",
  "domů = eve (yön), doma = evde (yer)."
 ],
 err:"\"Jdu na kino\" demek. Doğrusu: Jdu do kina.",
 ex:[
  ["Kam jdete v sobotu? – Jdu do divadla. A vy?","Cumartesi nereye gidiyorsunuz? – Tiyatroya gidiyorum. Ya siz?"],
  ["Jedu na výlet na chatu.","Kulübeye geziye gidiyorum."],
  ["S kým jdete? – Jdu s Jakubem. Jdeme spolu.","Kiminle gidiyorsunuz? – Jakub'la gidiyorum. Birlikte gidiyoruz."]
 ],
 more:[
  {
   h:"sám, sama",
   p:"\"Yalnız, tek başına\": erkek sám, kadın sama.",
   ex:[
    ["Petr jede na výlet sám.","Petr geziye yalnız gidiyor."],
    ["Klára jde do kina sama.","Klára sinemaya yalnız gidiyor."]
   ]
  }
 ],
 q:[
  ["\"Sinemaya gidiyorum.\" hangisi?",["Jdu do kina.","Jdu na kino.","Jdu v kino."]],
  ["\"Sinemaya sık giderim.\" hangisi?",["Do kina chodím často.","Do kina jdu často.","Do kina jedu často."]]
 ]
},
{
 d:21,
 t:"Saat: v půl osmé · čtvrt na deset · za pět minut sedm",
 what:"Buçuk ve çeyrek Çekçede bir sonraki saate göre söylenir. půl osmé \"sekizin yarısı\", yani 7.30. čtvrt na deset \"ona çeyrek\", yani 9.15. \"… var\" için za … minut: za pět minut sedm = yediye beş var.",
 rows:[
  ["půl osmé","7.30","yedi buçuk"],
  ["v půl osmé","v + půl","yedi buçukta"],
  ["čtvrt na deset","9.15","dokuzu çeyrek geçiyor"],
  ["ve čtvrt na deset","ve + čtvrt","dokuzu çeyrek geçe"],
  ["za pět minut sedm","6.55","yediye beş var"],
  ["je pozdě","","geç oldu"]
 ],
 cmp:"Türkçede \"yedi buçuk\" dersin, Çekçede \"sekizin yarısı\": půl osmé. Hep bir sonraki saati düşün.",
 tips:[
  "půl ve čtvrt bir sonraki saatle: 7.30 = půl osmé, 9.15 = čtvrt na deset.",
  "Bir saatte: v půl osmé, ve čtvrt na deset.",
  "za pět minut sedm: \"beş dakika sonra yedi\", yani 6.55."
 ],
 err:"\"v půl sedm\" demek (7.30 sanıp). 7.30 = v půl osmé.",
 ex:[
  ["V kolik je balet? – Balet je v půl osmé.","Bale saat kaçta? – Bale yedi buçukta."],
  ["Kolik je hodin? – Je za pět minut sedm.","Saat kaç? – Yediye beş var."],
  ["Tramvaj jede ve čtvrt na deset.","Tramvay dokuzu çeyrek geçe kalkıyor."]
 ],
 more:[
  {
   h:"řada, místo",
   p:"Tiyatro biletinde řada (sıra) ve místo (koltuk) yazar: řada pět, místo deset.",
   ex:[["Kde je naše místo?","Yerimiz nerede?"],["Naše místo je na balkoně.","Yerimiz balkonda."]]
  }
 ],
 q:[
  ["\"Yedi buçukta\" hangisi?",["v půl osmé","v půl sedm","v sedm"]],
  ["\"Yediye beş var\" hangisi?",["za pět minut sedm","pět minut sedm","v sedm"]]
 ]
},
{
 d:22,
 t:"Çoğul: rohlíky, jablka, rajčata · potřebovat",
 what:"Çoğul, ismin sonuna göre değişir. Eril ve dişil isimler çoğunlukla -y ya da -e alır; nötr -o, -a olur. 2, 3, 4 ile bu çoğul kullanılır: dva rohlíky, tři rajčata. potřebovat = ihtiyacı olmak: potřebuji, potřebujete.",
 rows:[
  ["rohlík → rohlíky","eril","simit → simitler"],
  ["pomeranč → pomeranče","eril, -č ile","portakal → portakallar"],
  ["okurka → okurky","dişil","salatalık → salatalıklar"],
  ["jablko → jablka","nötr","elma → elmalar"],
  ["rajče → rajčata","nötr, -e ile","domates → domatesler"],
  ["člověk → lidé","düzensiz","insan → insanlar"],
  ["potřebuji · potřebujete","potřebovat","ihtiyacım var · ihtiyacınız var"]
 ],
 cmp:"Türkçede sayıdan sonra tekil dersin (iki simit); Çekçede 2, 3, 4'ten sonra çoğul: dva rohlíky.",
 tips:[
  "2, 3, 4 + çoğul: dva banány, tři rajčata.",
  "Bazı isimler hep çoğul: brambory (patates).",
  "potřebovat -i hâli ister: Potřebuji rýži a mouku."
 ],
 err:"\"dva rohlík\" demek. 2–4 ile çoğul: dva rohlíky.",
 ex:[
  [
   "Co potřebujete? – Potřebuji dva rohlíky a tři rajčata.",
   "Neye ihtiyacınız var? – İki simit ve üç domatese ihtiyacım var."
  ],
  ["Kolik to dělá? – Dohromady to dělá devadesát osm korun.","Ne kadar tutuyor? – Hepsi doksan sekiz kron."],
  ["Rajčata jsou dnes v akci.","Domatesler bugün indirimde."]
 ],
 more:[
  {
   h:"5 ve üstü",
   p:"5 ve üstü sayılarla isim başka bir biçim alır: šest lidí (altı kişi). Şimdilik kalıp olarak öğren.",
   ex:[["Vařím pro šest lidí.","Altı kişiye yemek yapıyorum."],["Tady je hodně lidí.","Burada çok insan var."]]
  }
 ],
 q:[
  ["\"İki simit\" hangisi?",["dva rohlíky","dva rohlík","dvě rohlíky"]],
  ["\"Üç domates\" hangisi?",["tři rajčata","tři rajče","tři jablko"]]
 ]
},
{
 d:23,
 t:"moct + mastar: můžu, můžete, můžeme",
 what:"moct = -abilmek. Arkasından fiilin mastarı gelir: Můžu čekat. Můžeme tleskat. Soru da aynı: Můžeme teď tleskat?",
 rows:[
  ["já můžu","ben","yapabilirim"],
  ["ty můžeš","sen","yapabilirsin"],
  ["on, ona může","o","yapabilir"],
  ["my můžeme","biz","yapabiliriz"],
  ["vy můžete","siz","yapabilirsiniz"],
  ["oni můžou","onlar","yapabilirler"],
  ["nemůžu","ne-","yapamam"]
 ],
 cmp:"Türkçede \"-abil\" fiile eklenir (bekleyebilirim); Çekçede ayrı bir fiil gelir: můžu čekat.",
 tips:["moct + mastar: můžu čekat, můžeme tleskat.","Olumsuz: nemůžu, nemůžeme.","Kibar soru: Můžete…? (…abilir misiniz?)"],
 err:"\"Můžu čekám\" demek. moct'tan sonra mastar: Můžu čekat.",
 ex:[
  [
   "Můžeme teď tleskat? – Ne, teď ještě ne. Můžeme tleskat potom.",
   "Şimdi alkışlayabilir miyiz? – Hayır, şimdi daha değil. Sonra alkışlayabiliriz."
  ],
  ["Líbí se vám symfonie? – Ano, je fantastická.","Senfoniyi beğeniyor musunuz? – Evet, harika."],
  ["Můžu tady čekat.","Burada bekleyebilirim."]
 ],
 more:[
  {
   h:"začátek, konec",
   p:"Konserin başı ve sonu: začátek, konec. Kdy je začátek? Kdy je konec?",
   ex:[["Začátek je v půl osmé.","Başlangıç yedi buçukta."],["Konec je v deset.","Bitiş onda."]]
  }
 ],
 q:[
  ["\"Bekleyebiliriz\" hangisi?",["Můžeme čekat.","Můžu čekat.","Můžete čekat."]],
  ["\"Alkışlayabilir miyiz?\" hangisi?",["Můžeme tleskat?","Můžete tleskat?","Můžu tleskat?"]]
 ]
},
{
 d:24,
 t:"Dönüşlü fiiller: dívat se, těšit se, bát se",
 what:"Bazı fiiller se ile kullanılır: dívat se (izlemek), těšit se (dört gözle beklemek), bát se (korkmak). se cümlede çoğunlukla ikinci sırada durur: Těšíš se na film? Já se taky těším.",
 rows:[
  ["dívám se","dívat se","izliyorum"],
  ["díváme se","","izliyoruz"],
  ["těším se na…","těšit se na + -i hâli","…i dört gözle bekliyorum"],
  ["těšíš se?","","dört gözle bekliyor musun?"],
  ["bojím se","bát se","korkuyorum"],
  ["nebojím se","ne-","korkmuyorum"]
 ],
 cmp:"Türkçede \"dört gözle beklemek\" bir deyim; Çekçede tek fiil: těšit se.",
 tips:[
  "se ikinci sırada: Já se těším. Těšíš se?",
  "dívat se na + -i hâli: dívám se na film.",
  "těšit se na + -i hâli: těším se na film."
 ],
 err:"\"Těším na film\" demek, se'yi unutmak. Doğrusu: Těším se na film.",
 ex:[
  ["Těšíš se na film? – Ano, těším se. A ty?","Filmi dört gözle bekliyor musun? – Evet, bekliyorum. Ya sen?"],
  ["Bojíš se? – Nebojím se.","Korkuyor musun? – Korkmuyorum."],
  ["Díváme se na film.","Film izliyoruz."]
 ],
 more:[
  {
   h:"odpočívat",
   p:"odpočívat (dinlenmek) se almaz: Dnes celý den odpočívám.",
   ex:[
    ["Dnes celý den odpočívám.","Bugün bütün gün dinleniyorum."],
    ["Já dnes taky odpočívám.","Ben de bugün dinleniyorum."]
   ]
  }
 ],
 q:[
  ["\"Korkuyor musun?\" hangisi?",["Bojíš se?","Bojíš?","Bojím se?"]],
  ["\"Filmi dört gözle bekliyorum\" hangisi?",["Těším se na film.","Těším na film.","Těšíš se na film."]]
 ]
},
{
 d:25,
 t:"muset: musím, musíš · vstávat, uklízet",
 what:"muset = zorunda olmak, -mek lazım. Arkasından mastar gelir: Musím uklízet. Musíš vstávat.",
 rows:[
  ["já musím","ben","…mam lazım"],
  ["ty musíš","sen","…man lazım"],
  ["on, ona musí","o","…ması lazım"],
  ["my musíme","biz","…mamız lazım"],
  ["vy musíte","siz","…manız lazım"],
  ["vstávám · vstáváš","vstávat","kalkıyorum · kalkıyorsun"]
 ],
 cmp:"Türkçede \"toplamam lazım\" dersin; Çekçede \"zorundayım toplamak\": Musím uklízet.",
 tips:[
  "muset + mastar: musím nakoupit.",
  "\"nemusím\" = gerek yok: Dnes nemusím vstávat.",
  "i = ve de, bile: Vysávám i kuchyni."
 ],
 err:"\"Musím uklízím\" demek. muset'ten sonra mastar: Musím uklízet.",
 ex:[
  [
   "Co musíš dnes dělat? – Musím uklízet. A ty? – Já musím nakoupit.",
   "Bugün ne yapman lazım? – Toplamam lazım. Ya sen? – Alışveriş yapmam lazım."
  ],
  ["V kolik vstáváš? – Vstávám v sedm.","Kaçta kalkıyorsun? – Yedide kalkıyorum."],
  ["Ještě deset minut!","On dakika daha!"]
 ],
 more:[
  {
   h:"mýt, umýt",
   p:"mýt = yıkamak, umýt = yıkayıp bitirmek. Myju nádobí: bulaşık yıkıyorum. Musím umýt nádobí: bulaşıkları yıkamam lazım.",
   ex:[["Myju nádobí.","Bulaşık yıkıyorum."],["Musím umýt nádobí.","Bulaşıkları yıkamam lazım."]]
  }
 ],
 q:[
  ["\"Alışveriş yapmam lazım\" hangisi?",["Musím nakoupit.","Musíš nakoupit.","Musí nakoupit."]],
  ["\"Kaçta kalkıyorsun?\" hangisi?",["V kolik vstáváš?","V kolik vstávám?","Kolik vstáváš?"]]
 ]
},
{
 d:26,
 t:"mi, mě: je mi teplo · bolí mě nohy · mám žízeň",
 what:"Bazı durumları Çekçede \"bana\" (mi) ve \"beni\" (mě) ile söylersin. je mi teplo: bana sıcak, yani sıcakladım. bolí mě nohy: ayaklar beni ağrıtıyor, yani ayaklarım ağrıyor. mám žízeň: susuzluğum var, yani susadım.",
 rows:[
  ["je mi teplo","mi = bana","sıcakladım"],
  ["je vám teplo?","vám = size","sıcakladınız mı?"],
  ["bolí mě nohy","mě = beni","ayaklarım ağrıyor"],
  ["bolí vás nohy?","vás = sizi","ayaklarınız ağrıyor mu?"],
  ["mám žízeň","mít","susadım"],
  ["máte žízeň?","","susadınız mı?"]
 ],
 cmp:"Türkçede \"ayaklarım ağrıyor\" dersin; Çekçede \"ayaklar beni ağrıtıyor\": bolí mě nohy.",
 tips:[
  "je mi + durum: je mi teplo, je mi zima.",
  "bolí mě + vücut: bolí mě hlava, bolí mě záda.",
  "Kibar soru vy ile: Je vám teplo? Bolí vás nohy?"
 ],
 err:"\"Jsem teplo\" demek. Doğrusu: Je mi teplo.",
 ex:[
  ["Je vám teplo? – Ano, je mi teplo.","Sıcakladınız mı? – Evet, sıcakladım."],
  ["Bolí vás nohy? – Ano, bolí mě nohy.","Ayaklarınız ağrıyor mu? – Evet, ayaklarım ağrıyor."],
  ["Máte žízeň? – Ano, mám žízeň.","Susadınız mı? – Evet, susadım."]
 ],
 more:[
  {
   h:"já zvu, se mnou",
   p:"Já zvu! = Benden! (ben ısmarlıyorum). se mnou = benimle.",
   ex:[
    ["Vstupenky jsou tady, já zvu!","Biletler burada, benden!"],
    ["Bobík chodí se mnou do parku.","Bobík benimle parka gelir."]
   ]
  }
 ],
 q:[
  ["\"Sıcakladım\" hangisi?",["Je mi teplo.","Jsem teplo.","Je mě teplo."]],
  ["\"Ayaklarım ağrıyor\" hangisi?",["Bolí mě nohy.","Bolí mi nohy.","Je mi nohy."]]
 ]
},
{
 d:27,
 t:"Yön: rovně, doleva, doprava · přes, podél",
 what:"Yol tarifinde: rovně (düz), doleva (sola), doprava (sağa). přes = …den geçerek: přes most. podél = boyunca: podél řeky. Uzak ve yakın: daleko, blízko.",
 rows:[
  ["rovně","","düz"],
  ["doleva","","sola"],
  ["doprava","","sağa"],
  ["přes most","přes + -i hâli","köprüden geçerek"],
  ["podél řeky","podél + -in hâli","nehir boyunca"],
  ["je to daleko · je to blízko","","uzak · yakın"]
 ],
 cmp:"Türkçede \"köprüden geçerek\" dersin; Çekçede tek kelime yeter: přes most.",
 tips:[
  "Yol tarifi: rovně, potom doleva, potom doprava.",
  "přes most, přes park: …den geçerek.",
  "Je to daleko? – Ne, je to blízko."
 ],
 err:"\"Ne, daleko.\" demek. Uzak değilse: Ne, je to blízko.",
 ex:[
  ["Kam jedeme teď? – Jedeme rovně a potom doleva.","Şimdi nereye gidiyoruz? – Düz gidip sonra sola."],
  ["Je to daleko? – Ne, je to blízko.","Uzak mı? – Hayır, yakın."],
  ["Jedeme přes most a potom doprava.","Köprüden geçip sonra sağa gidiyoruz."]
 ],
 more:[
  {
   h:"na kole, do kopce",
   p:"Bisikletle: na kole. Yokuş yukarı: do kopce.",
   ex:[["Jedeme na kole.","Bisikletle gidiyoruz."],["Cesta je do kopce.","Yol yokuş yukarı."]]
  }
 ],
 q:[
  ["\"Sola\" hangisi?",["doleva","doprava","rovně"]],
  ["\"Köprüden geçerek\" hangisi?",["přes most","na most","do most"]]
 ]
},
{
 d:28,
 t:"hrát: hraju fotbal · hraju na kytaru · rád / ráda + fiil",
 what:"hrát iki türlü kullanılır: spor -i hâliyle (hraju fotbal, hraju hokej), çalgı na ile (hraju na kytaru, hraju na klavír). Bir şeyi yapmayı sevdiğini rád / ráda + fiil ile söylersin: Rád hraju hokej. Ráda zpívám.",
 rows:[
  ["hraju fotbal","hrát + spor","futbol oynuyorum"],
  ["hraju hokej","","hokey oynuyorum"],
  ["hraju na kytaru","hrát na + çalgı","gitar çalıyorum"],
  ["hraju na klavír","","piyano çalıyorum"],
  ["rád hraju","erkek: rád","oynamayı severim"],
  ["ráda zpívám","kadın: ráda","şarkı söylemeyi severim"],
  ["hraju · hraješ · hraje","hrát","oynuyorum · oynuyorsun · oynuyor"]
 ],
 cmp:"Türkçede \"oynamak\" ve \"çalmak\" ayrı fiiller; Çekçede ikisi de hrát: hraju fotbal, hraju na kytaru.",
 tips:[
  "Spor: hrát + -i hâli: hraju fotbal.",
  "Çalgı: hrát na + -i hâli: hraju na kytaru.",
  "rád / ráda + fiil: Rád hraju. Ráda zpívám."
 ],
 err:"\"Hraju kytaru\" demek. Çalgıyla na gerekir: Hraju na kytaru.",
 ex:[
  [
   "Co děláš ve volném čase? – Hraju na kytaru. A ty? – Rád hraju hokej.",
   "Boş zamanında ne yaparsın? – Gitar çalarım. Ya sen? – Hokey oynamayı severim."
  ],
  ["Díváš se na zápas?","Maçı izliyor musun?"],
  ["Když hraju na klavír, ráda zpívám.","Piyano çalarken şarkı söylemeyi severim."]
 ],
 more:[
  {
   h:"když",
   p:"když = …dığında, …ken: Když prší, jsem doma.",
   ex:[["Když prší, jsem doma.","Yağmur yağınca evdeyim."],["Když hraju, zpívám.","Çalarken şarkı söylerim."]]
  }
 ],
 q:[
  ["\"Gitar çalıyorum\" hangisi?",["Hraju na kytaru.","Hraju kytaru.","Hraju na kytara."]],
  ["\"Futbol oynuyorum\" hangisi?",["Hraju fotbal.","Hraju na fotbal.","Hraju na kytaru."]]
 ]
},
{
 d:29,
 t:"Co vás trápí? · bolí mě… · emir kipi: posaďte se, pijte",
 what:"Doktor Co vás trápí? diye sorar. Cevap: bolí mě + yer (bolí mě hlava, bolí mě v krku) ya da je mi špatně. Doktorun önerileri emir kipiyle gelir: posaďte se (oturun), pijte (için), uzdravte se (geçmiş olsun).",
 rows:[
  ["co vás trápí?","","şikâyetiniz ne?"],
  ["bolí mě hlava","bolí mě + yer","başım ağrıyor"],
  ["bolí mě v krku","v krku","boğazım ağrıyor"],
  ["je mi špatně","je mi + durum","kendimi kötü hissediyorum"],
  ["mám horečku · mám kašel","mít","ateşim var · öksürüğüm var"],
  ["posaďte se · pijte","emir (vy)","oturun · için"],
  ["od kdy? · od neděle","od + -den beri","ne zamandan beri? · pazardan beri"]
 ],
 cmp:"Türkçede \"geçmiş olsun\" dersin; Çekçede \"iyileşin\": Uzdravte se!",
 tips:[
  "bolí mě + vücut: bolí mě záda, bolí mě ruka.",
  "vy ile emir -te ile biter: pijte, posaďte se.",
  "od + -den beri: od neděle, od pondělí."
 ],
 err:"\"Mám bolí hlava\" demek. Doğrusu: Bolí mě hlava.",
 ex:[
  ["Co vás trápí? – Bolí mě v krku.","Şikâyetiniz ne? – Boğazım ağrıyor."],
  ["Od kdy? – Od neděle.","Ne zamandan beri? – Pazardan beri."],
  ["Máte horečku? – Ano, mám horečku.","Ateşiniz var mı? – Evet, ateşim var."]
 ],
 more:[
  {
   h:"nemocný, zdravý",
   p:"Hasta: nemocný / nemocná. Sağlıklı: zdravý / zdravá.",
   ex:[["Jsem nemocná.","Hastayım. (kadın)"],["Jsem zdravý.","Sağlıklıyım. (erkek)"]]
  }
 ],
 q:[
  ["\"Başım ağrıyor\" hangisi?",["Bolí mě hlava.","Bolí mi hlava.","Mám hlava."]],
  ["\"Oturun\" hangisi?",["Posaďte se.","Posaďte.","Se posaďte."]]
 ]
},
{
 d:30,
 t:"Araçla: jedu tramvají, metrem, autobusem · jezdit · nastupovat, vystupovat",
 what:"Bir araçla gittiğini araç hâliyle söylersin: jedu tramvají, metrem, autobusem, autem, vlakem. jezdit alışkanlık içindir: Jezdím tramvají do práce (her gün). jet şimdiki ya da tek bir yolculuk için: Dnes jedu metrem.",
 rows:[
  ["tramvaj → tramvají","dişil","tramvayla"],
  ["metro → metrem","nötr","metroyla"],
  ["autobus → autobusem","eril","otobüsle"],
  ["auto → autem","nötr","arabayla"],
  ["vlak → vlakem","eril","trenle"],
  ["jezdím · jezdíte","jezdit (her zaman)","giderim · gidersiniz"],
  ["nastupuji · vystupuji","nastupovat, vystupovat","biniyorum · iniyorum"]
 ],
 cmp:"Türkçede \"-la, -le\" eklersin: tramvayla. Çekçede ismin sonu değişir: tramvají, metrem.",
 tips:[
  "Eril ve nötr isimler -em alır: metrem, autobusem.",
  "Dişil: tramvaj → tramvají.",
  "jezdit = düzenli; jet = şimdi, bir kez."
 ],
 err:"\"Jedu s tramvají\" demek. s gerekmez: Jedu tramvají.",
 ex:[
  [
   "Jak jezdíte do práce? – Jezdím tramvají. A vy? – Já jezdím metrem.",
   "İşe nasıl gidiyorsunuz? – Tramvayla. Ya siz? – Ben metroyla."
  ],
  ["Vystupuji na příští zastávce.","Sonraki durakta iniyorum."],
  ["Máte jízdenku? – Ano, mám jízdenku v aplikaci.","Biletiniz var mı? – Evet, biletim uygulamada."]
 ],
 more:[
  {
   h:"označit",
   p:"Kâğıt bileti tramvayda damgalarsın: označit jízdenku. Damgasız bilet = pokuta (ceza).",
   ex:[["Moje jízdenka není označená.","Biletim damgalı değil."],["Mám papírovou jízdenku.","Kâğıt biletim var."]]
  }
 ],
 q:[
  ["\"Tramvayla gidiyorum\" hangisi?",["Jedu tramvají.","Jedu tramvaj.","Jedu s tramvají."]],
  ["\"Metroyla giderim (her gün)\" hangisi?",["Jezdím metrem.","Jezdím metro.","Jedu metro."]]
 ]
},
{
 d:31,
 t:"Kibar rica: Máte chvilku? Můžete mi pomoct? Chtěla bych…",
 what:"Kibar bir ricaya Máte chvilku? (Bir dakikanız var mı?) ile başlarsın. Sonra Můžete mi pomoct? (Bana yardım edebilir misiniz?). İsteğini chtěl / chtěla bych (…mak isterdim) ile söylersin. Emir kipi prosím ile kibar olur: Počkejte, prosím.",
 rows:[
  ["máte chvilku?","","bir dakikanız var mı?"],
  ["můžete mi pomoct?","moct + mastar","bana yardım edebilir misiniz?"],
  ["chtěl bych","erkek","isterdim"],
  ["chtěla bych","kadın","isterdim"],
  ["ukažte · počkejte","emir (vy)","gösterin · bekleyin"],
  ["od osmi do pěti","od … do …","sekizden beşe"]
 ],
 cmp:"Türkçedeki \"…mak isterdim\" gibi: Chtěla bych… \"chci\" (istiyorum) daha doğrudan.",
 tips:[
  "Rica başlatmak için: Máte chvilku?",
  "chtěl / chtěla bych + mastar: Chtěl bych jít zítra.",
  "Emir + prosím kibar olur: Počkejte, prosím."
 ],
 err:"\"Chci bych\" demek. Doğrusu: chtěla bych (kadın), chtěl bych (erkek).",
 ex:[
  ["Máte chvilku? – Ano, mám chvilku.","Bir dakikanız var mı? – Evet, var."],
  ["Můžete mi pomoct? – Ano, můžu vám pomoct.","Bana yardım edebilir misiniz? – Evet, edebilirim."],
  ["Jaká je vaše adresa? – Moje adresa je Mánesova dvacet.","Adresiniz ne? – Adresim Mánesova yirmi."]
 ],
 more:[
  {
   h:"otevřeno, zavřeno",
   p:"Kapıdaki yazılar: otevřeno (açık), zavřeno (kapalı). Saatler od … do … ile: od osmi do pěti.",
   ex:[
    ["Na úřadě je otevřeno od osmi do pěti.","Daire sekizden beşe açık."],
    ["V neděli je zavřeno.","Pazar günü kapalı."]
   ]
  }
 ],
 q:[
  ["\"Bana yardım edebilir misiniz?\" hangisi?",["Můžete mi pomoct?","Můžu vám pomoct?","Můžete pomoct?"]],
  ["\"İsterdim\" (kadın) hangisi?",["Chtěla bych","Chtěl bych","Chci bych"]]
 ]
},
{
 d:32,
 t:"Geçmiş zaman: byl / byla jsem · dělal / dělala jste?",
 what:"Geçmiş zaman fiilin -l biçimi ve být ile yapılır: byl jsem (erkek), byla jsem (kadın). Soru: Co jste dělal? Co jste dělala? Üçüncü kişide být düşer: Jakub zapomněl telefon.",
 rows:[
  ["já jsem byl / byla","ben","…dım"],
  ["ty jsi byl / byla","sen","…dın"],
  ["on byl · ona byla","o","…dı"],
  ["my jsme byli","biz","…dık"],
  ["vy jste byl / byla","siz (kibar)","…dınız"],
  ["oni byli","onlar","…dılar"],
  ["dělat → dělal, dělala","-t → -l, -la","yaptı"]
 ],
 cmp:"Türkçede \"-dı\" eki kadın ve erkek için aynı; Çekçede ayrı: byl / byla.",
 tips:[
  "Mastarın -t'si düşer, -l gelir: dělat → dělal, hrát → hrál.",
  "Kadın -la: byla, dělala, vařila.",
  "Üçüncü kişide jsem ya da jste yok: Jakub zapomněl telefon."
 ],
 err:"\"Já byl jsem\" demek. jsem ikinci sırada durur: Byl jsem doma. Já jsem byl doma.",
 ex:[
  [
   "Co jste dělala o víkendu? – Byla jsem na vesnici. A vy? – Já jsem byl doma.",
   "Hafta sonu ne yaptınız? – Köydeydim. Ya siz? – Ben evdeydim."
  ],
  ["Řízek byl nádherný!","Şnitzel harikaydı!"],
  ["Všichni jsme se smáli.","Hepimiz güldük."]
 ],
 more:[
  {
   h:"vlak mi ujel",
   p:"\"Treni kaçırdım\" Çekçede \"tren benden kaçtı\": Vlak mi ujel.",
   ex:[["Vlak mi ujel!","Treni kaçırdım!"],["Jakub zapomněl telefon.","Jakub telefonunu unuttu."]]
  }
 ],
 q:[
  ["\"Köydeydim\" (kadın) hangisi?",["Byla jsem na vesnici.","Byl jsem na vesnici.","Jsem byla na vesnici."]],
  ["\"Ne yaptınız?\" (erkeğe) hangisi?",["Co jste dělal?","Co jste dělala?","Co jsi dělal?"]]
 ]
},
{
 d:33,
 t:"Geçmiş zaman 2: běžel / běžela · šel / šla · jel / jela",
 what:"Hareket fiillerinin geçmişi: běžet → běžel, běžela; jít → šel, šla (düzensiz); jet → jel, jela. jsem ve jsi ikinci sırada durur: Běžela jsem deset kilometrů. Jak jsi jela domů?",
 rows:[
  ["běžet → běžel, běžela","koşmak","koştu"],
  ["jít → šel, šla","yürüyerek gitmek (düzensiz)","gitti"],
  ["jet → jel, jela","araçla gitmek","gitti"],
  ["běžela jsem","kadın, ben","koştum"],
  ["jel jsi?","erkek, sen","gittin mi?"],
  ["dokázala jsem to","dokázat","başardım"]
 ],
 cmp:"Türkçede tek \"gitti\" var; Çekçede yürüyerek šel, araçla jel.",
 tips:[
  "jít → šel, šla: bambaşka bir kök.",
  "ty ile soru: Kolik jsi běžela? Jak jsi jel?",
  "mít radost = sevinmek: Mám velkou radost."
 ],
 err:"\"Jel jsem pěšky\" demek. Yürüyerek gittiysen: Šel jsem pěšky.",
 ex:[
  [
   "Kolik kilometrů jsi běžela? – Běžela jsem deset kilometrů. A ty?",
   "Kaç kilometre koştun? – On kilometre koştum. Ya sen?"
  ],
  ["Jak jsi jela domů? – Jela jsem tramvají.","Eve nasıl gittin? – Tramvayla gittim."],
  ["Šla jsem pěšky.","Yürüyerek gittim."]
 ],
 more:[
  {
   h:"rychle, pomalu",
   p:"Nasıl? rychle (hızlı), pomalu (yavaş).",
   ex:[["Na startu jsem běžela rychle.","Başlangıçta hızlı koştum."],["Potom jsem běžela pomalu.","Sonra yavaş koştum."]]
  }
 ],
 q:[
  ["\"Yürüyerek gittim\" (kadın) hangisi?",["Šla jsem pěšky.","Jela jsem pěšky.","Šel jsem pěšky."]],
  ["\"Tramvayla mı gittin?\" (erkeğe) hangisi?",["Jel jsi tramvají?","Šel jsi tramvají?","Jela jsi tramvají?"]]
 ]
},
{
 d:34,
 t:"Sayı ve isim: koruna, koruny, korun · yüzler ve bin",
 what:"Sayıdan sonra isim üç biçim alır: 1 → koruna, 2–4 → koruny, 5 ve üstü → korun. Yüzler: sto, dvě stě, tři sta, pět set. Bin: tisíc.",
 rows:[
  ["jedna koruna","1","bir kron"],
  ["dvě koruny","2, 3, 4","iki kron"],
  ["pět korun","5 ve üstü","beş kron"],
  ["sto · dvě stě","100 · 200","yüz · iki yüz"],
  ["tři sta · čtyři sta","300 · 400","üç yüz · dört yüz"],
  ["pět set · šest set","500 · 600","beş yüz · altı yüz"],
  ["tisíc","1000","bin"]
 ],
 cmp:"Türkçede sayıdan sonra isim değişmez: iki kron, beş kron. Çekçede değişir: dvě koruny, pět korun.",
 tips:[
  "1: koruna, 2–4: koruny, 5 ve üstü: korun (saatteki gibi: hodina, hodiny, hodin).",
  "Yüzler: sto, dvě stě, tři sta, pět set.",
  "Fiyat sorusu: Kolik to dělá?"
 ],
 err:"\"pět koruny\" demek. 5 ve üstü: pět korun.",
 ex:[
  ["Platíte zvlášť, nebo dohromady? – Zvlášť, prosím.","Ayrı mı ödüyorsunuz, birlikte mi? – Ayrı, lütfen."],
  ["Kolik to dělá? – Tři sta dvacet korun.","Ne kadar tutuyor? – Üç yüz yirmi kron."],
  ["Na zdraví!","Şerefe!"]
 ],
 more:[
  {
   h:"spropitné",
   p:"Çek birahanesinde bahşiş genelde yüzde on: deset procent.",
   ex:[
    ["Spropitné je obvykle deset procent.","Bahşiş genelde yüzde on."],
    ["Tady máte dvě stě korun.","Buyurun, iki yüz kron."]
   ]
  }
 ],
 q:[
  ["\"Beş kron\" hangisi?",["pět korun","pět koruny","pět koruna"]],
  ["\"Üç yüz\" hangisi?",["tři sta","tři sto","tři set"]]
 ]
},
{
 d:35,
 t:"Gelecek zaman: bude, koupím, pojedeme, upeču",
 what:"Gelecek zaman iki türlü yapılır. být'in gelecek biçimi: bude oslava (parti olacak), bude jí šedesát (altmış yaşına girecek). Bitmiş bir eylemi anlatan fiillerin şimdiki biçimi de geleceği anlatır: koupím (alacağım), upeču (pişireceğim), pojedeme (gideceğiz).",
 rows:[
  ["bude","být","olacak"],
  ["bude jí šedesát","","altmış yaşına girecek"],
  ["koupím · koupíme","koupit","alacağım · alacağız"],
  ["upeču · upečeš","upéct","pişireceğim · pişireceksin"],
  ["pojedeme vlakem","jet → pojedu","trenle gideceğiz"],
  ["přijedu","přijet","geleceğim"]
 ],
 cmp:"Türkçede \"-ecek\" eki; Çekçede bazı fiillerin şimdiki biçimi zaten geleceği anlatır: koupím = alacağım.",
 tips:[
  "být: budu, budeš, bude, budeme.",
  "koupit, upéct, přijet: şimdiki biçimleri gelecek demektir.",
  "jet → pojedu, pojedeme: gideceğim, gideceğiz."
 ],
 err:"\"Budu koupit\" demek. Doğrusu: Koupím.",
 ex:[
  ["Co koupíme? – Koupíme kytky.","Ne alacağız? – Çiçek alacağız."],
  ["Jak tam pojedeme? – Pojedeme vlakem.","Oraya nasıl gideceğiz? – Trenle gideceğiz."],
  ["Máš chvilku? – Ano, mám chvilku.","Bir dakikan var mı? – Evet, var."]
 ],
 more:[
  {
   h:"to nejde",
   p:"Olmaz, mümkün değil: To nejde.",
   ex:[["To nejde, v pátek je máma doma.","Olmaz, cuma günü annem evde."],["Pošlu ti zprávu.","Sana mesaj atarım."]]
  }
 ],
 q:[
  ["\"Çiçek alacağız\" hangisi?",["Koupíme kytky.","Budeme koupit kytky.","Koupím kytky."]],
  ["\"Trenle gideceğiz\" hangisi?",["Pojedeme vlakem.","Jedeme vlak.","Pojedu vlakem."]]
 ]
},
{
 d:36,
 t:"Gelecek zaman 2: budu + mastar · stavíme, budeme stavět, začali jsme",
 what:"Süren ya da tekrarlanan eylemlerde gelecek zaman budu + mastar ile yapılır: budeme stavět (inşa edeceğiz), budu prezentovat (sunacağım). Bitmiş bir eylemi anlatan fiillerde budu kullanılmaz, şimdiki biçim geleceği anlatır: začneme (başlayacağız). Aynı fiilin üç zamanı: stavíme, stavěli jsme, budeme stavět.",
 rows:[
  ["budu stavět","ben","inşa edeceğim"],
  ["budeš stavět","sen","inşa edeceksin"],
  ["bude stavět","o","inşa edecek"],
  ["budeme stavět","biz","inşa edeceğiz"],
  ["budete stavět","siz","inşa edeceksiniz"],
  ["budou stavět","onlar","inşa edecekler"],
  ["začneme · začali jsme","začít","başlayacağız · başladık"]
 ],
 cmp:"Türkçede hep \"-ecek\" eki var. Çekçede iki yol var: budu + mastar (budu stavět) ya da fiilin kendi biçimi (začnu, koupím).",
 tips:[
  "budu + mastar: budeme stavět, budu prezentovat.",
  "začít, koupit, upéct ile budu yok: začneme, koupím, upeču.",
  "Üç zaman: stavíme (şimdi) · stavěli jsme (geçmiş) · budeme stavět (gelecek)."
 ],
 err:"\"Budu začít\" demek. Doğrusu: Začnu.",
 ex:[
  ["Co budeme stavět? – Budeme stavět bytový dům.","Ne inşa edeceğiz? – Bir apartman binası inşa edeceğiz."],
  ["Kdy začneme? – Začneme na jaře.","Ne zaman başlayacağız? – İlkbaharda başlayacağız."],
  ["Projekt jsme začali už v zimě.","Projeye kışın başladık."]
 ],
 more:[
  {
   h:"na jaře, za dva roky",
   p:"Ne zaman? na jaře (ilkbaharda), v zimě (kışın), za dva roky (iki yıl sonra).",
   ex:[
    ["Začneme na jaře.","İlkbaharda başlayacağız."],
    ["Za dva roky tam budou bydlet lidé.","İki yıl sonra orada insanlar oturacak."]
   ]
  }
 ],
 q:[
  ["\"İnşa edeceğiz\" hangisi?",["Budeme stavět.","Budeme stavíme.","Stavěli jsme."]],
  ["\"İlkbaharda başlayacağız\" hangisi?",["Začneme na jaře.","Budeme začít na jaře.","Začali jsme na jaře."]]
 ]
},
{
 d:37,
 t:"Üç zaman bir arada: byla jsem tu · bydlím · budu bydlet",
 what:"Kursta öğrendiğimiz üç zaman: bydlím (oturuyorum), bydlela jsem (oturdum), budu bydlet (oturacağım). Geçmiş -l ile, gelecek budu + mastar ile. Bitmiş eylemde gelecek fiilin kendi biçimiyle: podepíšu (imzalayacağım).",
 rows:[
  ["bydlím","şimdi","oturuyorum"],
  ["bydlela jsem · bydlel jsem","geçmiş","oturdum"],
  ["budu bydlet","gelecek","oturacağım"],
  ["byla jsem tu","být, geçmiş","buradaydım"],
  ["budu tu","být, gelecek","burada olacağım"],
  ["podepíšu · zůstanu","bitmiş eylem","imzalayacağım · kalacağım"]
 ],
 cmp:"Türkçedeki -yor / -dı / -ecek gibi: bydlím / bydlela jsem / budu bydlet.",
 tips:["Geçmiş: Byla jsem tu minulý měsíc.","Gelecek: Budu tady bydlet.","Fiyat: Nájem stojí dvacet tisíc měsíčně."],
 err:"\"Budu podepsat\" demek. Doğrusu: Podepíšu.",
 ex:[
  ["Kolik stojí nájem? – Nájem stojí dvacet tisíc měsíčně.","Kira ne kadar? – Kira aylık yirmi bin."],
  ["Líbí se ti výhled? – Ano, moc se mi líbí.","Manzarayı beğendin mi? – Evet, çok beğendim."],
  ["Byla jsem tu minulý měsíc.","Geçen ay buradaydım."]
 ],
 more:[
  {
   h:"tichý, hlučný",
   p:"Zıt sıfatlar: tichý (sessiz), hlučný (gürültülü). Kadın isimle: tichá, hlučná.",
   ex:[["Byt je tichý.","Daire sessiz."],["Tramvaj je hlučná.","Tramvay gürültülü."]]
  }
 ],
 q:[
  [
   "\"Geçen ay buradaydım\" (kadın) hangisi?",
   ["Byla jsem tu minulý měsíc.","Budu tu minulý měsíc.","Jsem tu minulý měsíc."]
  ],
  ["\"Burada oturacağım\" hangisi?",["Budu tady bydlet.","Budu tady bydlím.","Bydlela jsem tady."]]
 ]
},
{
 d:38,
 t:"Co se vám líbí? · tekrar",
 what:"líbit se ile \"beğenmek\": beğenilen şey öznedir, beğenen kişi mi / ti / vám biçimindedir (bana, sana, size). Co se vám líbí? (Neyi beğeniyorsunuz?) – Líbí se mi Vltava. nejvíc = en çok. Bu derste kursun büyük kalıplarını da tekrar ediyoruz.",
 rows:[
  ["líbí se mi","bana","beğeniyorum"],
  ["líbí se ti","sana","beğeniyorsun"],
  ["líbí se vám","size","beğeniyorsunuz"],
  ["líbí se mu · líbí se jí","ona (erkek · kadın)","beğeniyor"],
  ["nejvíc se mi líbí","en çok","en çok beğeniyorum"],
  ["mně se líbí","vurgulu","ben … beğeniyorum"]
 ],
 cmp:"Türkçede \"Vltava'yı beğeniyorum\" deriz. Çekçede \"Vltava bana hoş geliyor\" gibi: Líbí se mi Vltava.",
 tips:[
  "Soru ve cevap: Co se vám líbí? – Líbí se mi…",
  "nejvíc: Nejvíc se mi líbí Vltava.",
  "Vurgu için mně: Mně se nejvíc líbí Petřín."
 ],
 err:"\"Já líbím Vltavu\" demek. Doğrusu: Líbí se mi Vltava.",
 ex:[
  [
   "Co se vám v Praze líbí nejvíc? – Nejvíc se mi líbí Vltava. A vám?",
   "Prag'da en çok neyi beğeniyorsunuz? – En çok Vltava'yı beğeniyorum. Ya siz?"
  ],
  ["Mně se nejvíc líbí Petřín.","Ben en çok Petřín'i beğeniyorum."],
  ["Přesně tak!","Aynen öyle!"]
 ],
 more:[
  {
   h:"Tekrar: üç zaman",
   p:"Kursun özeti: bydlím (şimdi), byla jsem (geçmiş), budu se učit (gelecek).",
   ex:[
    ["Před měsícem jsem byla na Petříně.","Bir ay önce Petřín'deydim."],
    ["Budu se učit dál.","Öğrenmeye devam edeceğim."]
   ]
  }
 ],
 q:[
  ["\"Neyi beğeniyorsunuz?\" hangisi?",["Co se vám líbí?","Co vám líbí?","Co se vy líbí?"]],
  [
   "\"En çok Vltava'yı beğeniyorum\" hangisi?",
   ["Nejvíc se mi líbí Vltava.","Nejvíc líbím Vltavu.","Nejvíc se mě líbí Vltava."]
  ]
 ]
}
];
