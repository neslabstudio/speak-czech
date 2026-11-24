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
  ["jsem","ben … -im","Jsem z Kanady. = Kanadalıyım."],
  ["jste","siz … -siniz","Odkud jste? = Nerelisiniz?"]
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
  ["já jsem","ben","Já jsem architekt."],
  ["ty jsi","sen (samimi)","Ty jsi Jakub?"],
  ["on / ona je","o","On je šéf."],
  ["my jsme","biz","My jsme kolegové."],
  ["vy jste","siz (resmî; çoğul)","Vy jste nová kolegyně?"],
  ["oni jsou","onlar","Oni jsou architekti."]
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
  ["jeden / jedna / jedno","1","jeden rohlík, jedna koruna, jedno vejce"],
  ["dva / dvě","2","dva rohlíky, dvě vejce"],
  ["tři, čtyři","3, 4","tři koruny"],
  ["pět, šest, sedm","5, 6, 7","pět korun"],
  ["osm, devět, deset","8, 9, 10","deset korun"],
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
}
];
