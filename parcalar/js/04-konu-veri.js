const KONU=[
/* Konu: dilbilgisi anlatımı; q: [soru, seçenekler], ilk seçenek doğru cevap. scripts/donustur.rb ile icerik/mufredat.json'dan üretildi; elle düzenleme. */
{
 d:1,
 t:"Çekçe nasıl okunur? Selamlaşma",
 what:"Çekçe yazıldığı gibi okunur: her harf hep aynı sesi verir. Bu derste ilk selamları ve adını söylemeyi öğreniyoruz.",
 rows:[
  ["c","ts","co (tso) = ne"],
  ["j","y","jmenuji (ymenuyi) = adım"],
  ["ě","ye","děkuji (dyekuyi) = teşekkürler"],
  ["š","ş","těší (tyeşii) = memnun eder"],
  ["ň","ny","promiňte (promin'te) = affedersiniz"],
  ["á, é, í, ú, ů","uzun ünlü","prosím (prosiim) = lütfen"]
 ],
 cmp:"Türkçe gibi: okunmayan harf yok, her harf hep aynı sesi verir.",
 tips:[
  "Vurgu her zaman ilk hecede: DĚ-ku-ji, PRO-sím.",
  "Çizgili ünlü iki kat uzun okunur: prosím = prosiim.",
  "Tanımadığın birine \"paní\" (hanım) ya da \"pan\" (bey) diye seslen."
 ],
 err:"c'yi Türkçedeki gibi \"c\" okumak. Çekçede c her zaman \"ts\" sesidir: co = \"tso\".",
 ex:[
  ["Dobré ráno!","Günaydın!"],
  ["Jak se jmenujete? – Jmenuji se {A}.","Adınız ne? – Benim adım {A}."],
  ["Promiňte, nerozumím.","Affedersiniz, anlamıyorum."]
 ],
 more:[
  {
   h:"paní ve pan",
   p:"Tanımadığın kadına \"paní\", erkeğe \"pan\" dersin: paní Nováková, pan Dvořák. Erkeğe doğrudan seslenirken biçim değişir: Na shledanou, pane Dvořáku! Kadında değişmez: Na shledanou, paní Nováková!",
   ex:[
    ["Těší mě, paní Nováková.","Memnun oldum, Nováková Hanım."],
    ["Na shledanou, {g:paní|pane} {A5}!","Hoşça kalın, {A} {g:Hanım|Bey}!"]
   ]
  }
 ],
 q:[
  ["\"Adınız ne?\" hangisi?",["Jak se jmenujete?","Mluvíte česky?","Těší mě."]],
  ["\"děkuji\" nasıl okunur?",["dyekuyi","dekuci","dekuji"]]
 ]
},
{
 d:2,
 t:"Tanışma: Odkud jste? Co děláte?",
 what:"Tanışırken üç soru sık gelir: nerelisiniz, ne iş yapıyorsunuz, nerede oturuyorsunuz. Cevaplar kısa kalıplar: Jsem z…, Jsem…, Bydlím…",
 rows:[
  ["Odkud jste?","","Nerelisiniz?"],
  ["Jsem z Kanady.","z + yer adı","Kanadalıyım."],
  ["Co děláte?","","Ne iş yapıyorsunuz?"],
  ["Jsem architektka.","kadın söyler","Mimarım."],
  ["Jsem architekt.","erkek söyler","Mimarım."],
  ["Bydlím nahoře.","","Yukarıda oturuyorum."]
 ],
 cmp:"Türkçedeki gibi \"bir\" kelimesi yok: Jsem učitelka = öğretmenim.",
 tips:[
  "Meslekte kadın biçimi çoğu zaman -ka ile biter: architekt → architektka, učitel → učitelka.",
  "Jsem = (ben) -im. Jsem z Kanady = Kanadalıyım.",
  "Jak se máte? sorusuna kısa cevap: Mám se dobře, děkuji."
 ],
 err:"Jsem z Kanada demek. z'den sonra yer adı değişir: z Kanady, z Prahy.",
 ex:[
  ["Odkud jste? – Jsem z Kanady.","Nerelisiniz? – Kanadalıyım."],
  ["Co děláte? – Jsem {g:architektka|architekt}.","Ne iş yapıyorsunuz? – Mimarım."],
  ["Bydlím tady, nahoře.","Burada oturuyorum, yukarıda."]
 ],
 more:[
  {
   h:"Kadın ve erkek biçimleri",
   p:"Bazı kelimeler kişinin kadın ya da erkek olmasına göre değişir: soused / sousedka (komşu), nový / nová (yeni), učitel / učitelka (öğretmen). Alıştırmalar senin seçtiğin biçimle gelir.",
   ex:[["{g:Nová sousedka|Nový soused}!","Yeni komşu!"],["Jsem učitelka. / Jsem učitel.","Öğretmenim (kadın / erkek)."]]
  }
 ],
 q:[
  ["\"Nerelisiniz?\" hangisi?",["Odkud jste?","Co děláte?","Jak se máte?"]],
  ["Kadın mimar nasıl der?",["Jsem architektka.","Jsem architekt.","Jsem architekta."]]
 ]
},
{
 d:3,
 t:"-i hâli: kávu, vodu · Co si dáte?",
 what:"Bir şey isterken ismin sonu değişir: káva → kávu, voda → vodu. -a ile biten dişil isimlerde -a, -u olur. Mléko, čaj, med, cukr değişmez.",
 rows:[
  ["káva → kávu","-a → -u","Kávu, prosím. = Kahve, lütfen."],
  ["voda → vodu","-a → -u","Chcete vodu? = Su ister misiniz?"],
  ["čaj","değişmez","Chci čaj. = Çay istiyorum."],
  ["mléko","değişmez","Mléko, prosím. = Süt, lütfen."],
  ["co si dáte?","kalıp","Ne alırsınız?"],
  ["chci / chcete","chtít","istiyorum / istiyor musunuz"]
 ],
 cmp:"Türkçedeki -i hâline benzer (kahveyi). Ama Çekçede yalnızca -a ile biten dişil isimler değişir.",
 tips:[
  "Siparişte en kolayı: isim + prosím. Kávu, prosím.",
  "Co si dáte? garsonun sorusu; cevap: Kávu, prosím.",
  "Hayır demek kibar: Ne, děkuji."
 ],
 err:"Bir şey isterken \"Káva, prosím\" demek. Doğrusu: Kávu, prosím.",
 ex:[
  ["Kávu, prosím.","Kahve, lütfen."],
  ["Chcete vodu? – Ano, vodu, prosím.","Su ister misiniz? – Evet, su, lütfen."],
  ["Máte javorový sirup? – Ne, nemáme.","Akçaağaç şurubunuz var mı? – Hayır, yok."]
 ],
 more:[
  {
   h:"máte, máme, nemáme",
   p:"mít (sahip olmak) kafede en çok bu üç biçimle geçer: Máte…? (… var mı?), Máme. (Var.), Nemáme. (Yok.). Olumsuzluk ne- ile yapılır: máme → nemáme.",
   ex:[
    ["Máte med? – Máme.","Balınız var mı? – Var."],
    ["Máte javorový sirup? – Nemáme.","Akçaağaç şurubunuz var mı? – Yok."]
   ]
  }
 ],
 q:[
  ["\"Kahve, lütfen.\" hangisi?",["Kávu, prosím.","Káva, prosím.","Kávy, prosím."]],
  ["Garsonun \"Yok.\" demesi hangisi?",["Nemáme.","Máme.","Máte?"]]
 ]
},
{
 d:4,
 t:"s ve bez: s medem, bez cukru",
 what:"s = ile, bez = -sız. İkisinden sonra isim değişir; şimdilik kalıp olarak öğren: s medem (ballı), s mlékem (sütlü), bez cukru (şekersiz).",
 rows:[
  ["s medem","med → medem","ballı"],
  ["s mlékem","mléko → mlékem","sütlü"],
  ["s kávou","káva → kávou","kahveyle"],
  ["bez cukru","cukr → cukru","şekersiz"],
  ["bez mléka","mléko → mléka","sütsüz"],
  ["chutná vám?","kalıp","beğendiniz mi? (yiyecek)"]
 ],
 cmp:"Türkçedeki -li ve -sız eklerine benzer: ballı = s medem, şekersiz = bez cukru. Ama Çekçede ek değil, ismin önüne gelen bir kelime.",
 tips:[
  "s + isim: -em (erkek, nötr), -ou (dişil -a): s medem, s kávou.",
  "bez + isim: -u ya da -a: bez cukru, bez mléka.",
  "Hesabı isterken: Účet, prosím."
 ],
 err:"\"s med\" demek. s'den sonra isim değişir: s medem.",
 ex:[
  ["Káva s mlékem, prosím.","Sütlü kahve, lütfen."],
  ["Čaj bez cukru.","Şekersiz çay."],
  ["Platím kartou. / Platím hotově.","Kartla ödüyorum. / Nakit ödüyorum."]
 ],
 more:[
  {
   h:"dobrý, výborný, lepší",
   p:"dobrý = iyi, güzel; výborný = harika; lepší = daha iyi. Dişil isimde son -á olur: káva je dobrá. Erkek isimde -ý kalır: medovník je výborný.",
   ex:[["Káva je dobrá.","Kahve güzel."],["Medovník je výborný. Lepší s kávou!","Medovník harika. Kahveyle daha güzel!"]]
  }
 ],
 q:[
  ["\"Şekersiz\" hangisi?",["bez cukru","s cukrem","bez cukr"]],
  ["\"Ballı kahve\" hangisi?",["káva s medem","káva s med","káva bez medu"]]
 ]
},
{
 d:5,
 t:"Sayılar 1–10 · Kolik stojí?",
 what:"1'den 10'a sayılar. Fiyat sorarken: Kolik stojí…? (… ne kadar?). Kronun biçimi sayıya göre değişir: 1 koruna, 2–4 koruny, 5 ve üstü korun.",
 rows:[
  ["jeden / jedna / jedno","1","bir (erkek / dişil / nötr)"],
  ["dva / dvě","2","iki (erkek / dişil ve nötr)"],
  ["tři, čtyři","3, 4","üç, dört"],
  ["pět, šest, sedm","5, 6, 7","beş, altı, yedi"],
  ["osm, devět, deset","8, 9, 10","sekiz, dokuz, on"],
  ["jedna koruna, dvě koruny, pět korun","1 · 2–4 · 5+","kron: sayıya göre biçim"]
 ],
 cmp:"Türkçede sayıdan sonra isim tekil kalır (beş kron). Çekçede 2–4'ten sonra çoğul, 5'ten sonra başka bir biçim gelir: dvě koruny, pět korun.",
 tips:[
  "Kolik stojí…? = … ne kadar?",
  "sedm ve osm \"sedum\", \"osum\" diye okunur.",
  "Sayı + isim + prosím: Čtyři vejce, prosím."
 ],
 err:"\"pět koruny\" demek. 5'ten sonra: pět korun.",
 ex:[
  ["Kolik stojí rohlík? – Tři koruny.","Rohlík ne kadar? – Üç kron."],
  ["Dvě jablka, prosím.","İki elma, lütfen."],
  ["Vejce stojí šest korun.","Yumurta altı kron."]
 ],
 more:[
  {
   h:"jeden, jedna, jedno; dva, dvě",
   p:"1 ve 2 ismin cinsine uyar: jeden chleba (erkek), jedna koruna (dişil), jedno jablko (nötr); dva rohlíky ama dvě jablka, dvě koruny.",
   ex:[
    ["jeden chleba, jedna koruna, jedno vejce","bir ekmek, bir kron, bir yumurta"],
    ["dva rohlíky, dvě jablka","iki rohlík, iki elma"]
   ]
  }
 ],
 q:[
  ["\"Ne kadar?\" hangisi?",["Kolik stojí?","Co si dáte?","Máte…?"]],
  ["5 kron nasıl denir?",["pět korun","pět koruny","pět koruna"]]
 ]
}
];
