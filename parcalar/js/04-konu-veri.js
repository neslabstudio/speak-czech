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
}
];
