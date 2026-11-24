const L = [
/* Oku ve Yaz: okuma metni (lines: ["Konuşan: Çekçe", "Konuşan: Türkçe"]), Çekçe sorular (cq: [soru, Türkçesi,
   kabul edilen cevaplar]), Pravda/Nepravda (tf: [cümle, doğru mu, Türkçesi]), Yaz (w: [Türkçe, kabul edilen cevaplar]).
   scripts/donustur.rb ile icerik/mufredat.json'dan üretildi; elle düzenleme. */
{
 day:1,
 t:"Selamlaşma: Dobré ráno! Jak se jmenujete? Těší mě.",
 lines:[
  ["Paní Nováková: Dobré ráno!","Nováková Hanım: Günaydın!"],
  ["{A}: Dobré ráno!","{A}: Günaydın!"],
  ["Paní Nováková: Jak se jmenujete?","Nováková Hanım: Adınız ne?"],
  ["{A}: Jmenuji se {A}.","{A}: Benim adım {A}."],
  ["Paní Nováková: Promiňte, nerozumím.","Nováková Hanım: Affedersiniz, anlamadım."],
  ["{A}: {A}. Jmenuji se {A}.","{A}: {A}. Benim adım {A}."],
  ["Paní Nováková: Těší mě. Jmenuji se Nováková.","Nováková Hanım: Memnun oldum. Benim adım Nováková."],
  ["{A}: Těší mě, paní Nováková.","{A}: Memnun oldum, Nováková Hanım."],
  ["{A}: To je pes?","{A}: Bu bir köpek mi?"],
  ["Paní Nováková: Ano. To je Bobík.","Nováková Hanım: Evet. Bu Bobík."],
  ["Paní Nováková: Mluvíte česky?","Nováková Hanım: Çekçe konuşuyor musunuz?"],
  ["{A}: Ano, trochu.","{A}: Evet, biraz."],
  ["Paní Nováková: Prosím.","Nováková Hanım: Buyurun."],
  ["{A}: Děkuji.","{A}: Teşekkür ederim."],
  ["Paní Nováková: Na shledanou, {g:paní|pane} {A5}!","Nováková Hanım: Hoşça kalın, {A} {g:Hanım|Bey}!"],
  ["{A}: Na shledanou!","{A}: Hoşça kalın!"]
 ],
 cq:[
  ["Jak se jmenuje pes?","Köpeğin adı ne?",["Bobík","Jmenuje se Bobík.","Pes se jmenuje Bobík."]],
  ["Jak se jmenuje paní?","Hanımın adı ne?",["Nováková","Jmenuje se Nováková.","Paní Nováková."]],
  ["Mluví {A} česky?","{A} Çekçe konuşuyor mu?",["Ano, trochu.","Trochu.","Ano."]]
 ],
 tf:[
  ["Paní Nováková: Jak se jmenujete?",true,"Nováková Hanım: Adınız ne?"],
  ["{A}: Ne, nerozumím.",false,"{A}: Hayır, anlamıyorum."],
  ["Paní Nováková: Ano. To je Bobík.",true,"Nováková Hanım: Evet. Bu Bobík."],
  ["{A}: Mluvíte česky?",false,"{A}: Çekçe konuşuyor musunuz?"]
 ],
 w:[
  ["Günaydın!",["Dobré ráno!"]],
  ["Benim adım {A}.",["Jmenuji se {A}.","Jmenuju se {A}."]],
  ["Adınız ne?",["Jak se jmenujete?"]],
  ["Memnun oldum.",["Těší mě."]],
  ["Affedersiniz, anlamıyorum.",["Promiňte, nerozumím."]],
  ["Çekçe konuşuyor musunuz? Evet, biraz.",["Mluvíte česky? Ano, trochu."]],
  ["Bu bir köpek.",["To je pes."]]
 ]
},
{
 day:2,
 t:"Tanışma: Odkud jste? Co děláte? Bydlím…",
 lines:[
  [
   "Paní Nováková: Dobré ráno, {g:paní|pane} {A5}! Jak se máte?",
   "Nováková Hanım: Günaydın, {A} {g:Hanım|Bey}! Nasılsınız?"
  ],
  ["{A}: Mám se dobře, děkuji.","{A}: İyiyim, teşekkür ederim."],
  ["Paní Nováková: Běháte? Každé ráno?","Nováková Hanım: Koşuyor musunuz? Her sabah mı?"],
  ["{A}: Ano, každé ráno.","{A}: Evet, her sabah."],
  ["Paní Nováková: To je rohlík?","Nováková Hanım: Bu rohlík mi?"],
  ["{A}: Ano. Prosím!","{A}: Evet. Buyurun!"],
  ["Paní Nováková: Děkuji! Odkud jste?","Nováková Hanım: Teşekkürler! Nerelisiniz?"],
  ["{A}: Jsem z Kanady.","{A}: Kanadalıyım."],
  ["Paní Nováková: Z Kanady! Co děláte?","Nováková Hanım: Kanada'dan! Ne iş yapıyorsunuz?"],
  ["{A}: Jsem {g:architektka|architekt}.","{A}: Mimarım."],
  ["Paní Nováková: Jsem učitelka.","Nováková Hanım: Ben öğretmenim."],
  ["{A}: Bydlíte tady?","{A}: Burada mı oturuyorsunuz?"],
  ["Paní Nováková: Ano, tady. Dole.","Nováková Hanım: Evet, burada. Aşağıda."],
  ["{A}: Bydlím tam, nahoře.","{A}: Ben orada oturuyorum, yukarıda."],
  ["Paní Nováková: {g:Nová sousedka|Nový soused}!","Nováková Hanım: Yeni komşu!"],
  ["{A}: Ano. Na shledanou!","{A}: Evet. Hoşça kalın!"],
  ["Paní Nováková: Na shledanou!","Nováková Hanım: Hoşça kalın!"]
 ],
 cq:[
  ["Odkud je {A}?","{A} nereli?",["Z Kanady.","Je z Kanady.","{A} je z Kanady."]],
  ["Co dělá paní Nováková?","Nováková Hanım ne iş yapıyor?",["Je učitelka.","Učitelka.","Paní Nováková je učitelka."]],
  ["Bydlí paní Nováková nahoře?","Nováková Hanım yukarıda mı oturuyor?",["Ne, dole.","Ne. Bydlí dole.","Ne."]],
  ["Co dělá {A} každé ráno?","{A} her sabah ne yapıyor?",["Běhá.","Každé ráno běhá.","{A} běhá."]]
 ],
 tf:[
  ["Paní Nováková: Jsem učitelka.",true,"Nováková Hanım: Ben öğretmenim."],
  ["{A}: Bydlím dole.",false,"{A}: Aşağıda oturuyorum."],
  ["{A}: Jsem z Kanady.",true,"{A}: Kanadalıyım."],
  ["Paní Nováková: Bydlím nahoře.",false,"Nováková Hanım: Yukarıda oturuyorum."]
 ],
 w:[
  ["Nerelisiniz?",["Odkud jste?"]],
  ["Kanadalıyım.",["Jsem z Kanady."]],
  ["Ne iş yapıyorsunuz?",["Co děláte?"]],
  ["Mimarım.",["Jsem {g:architektka|architekt}."]],
  ["Yukarıda oturuyorum.",["Bydlím nahoře."]],
  ["Her sabah koşuyorum.",["Každé ráno běhám.","Běhám každé ráno."]],
  ["Nasılsınız? İyiyim.",["Jak se máte? Mám se dobře."]]
 ]
},
{
 day:3,
 t:"-i hâli: kávu, vodu · Co si dáte?",
 lines:[
  ["Číšník: Dobrý den! Co si dáte?","Garson: İyi günler! Ne alırsınız?"],
  ["{A}: Dobrý den. Kávu, prosím.","{A}: İyi günler. Kahve, lütfen."],
  ["Číšník: Kávu. Mléko, nebo cukr?","Garson: Kahve. Süt mü, şeker mi?"],
  ["{A}: Mléko. Máte javorový sirup?","{A}: Süt. Akçaağaç şurubunuz var mı?"],
  ["Číšník: Javorový sirup? Ne, nemáme.","Garson: Akçaağaç şurubu mu? Hayır, yok."],
  ["{A}: A med?","{A}: Ya bal?"],
  ["Číšník: Med máme.","Garson: Bal var."],
  ["{A}: Dobře. Med, prosím.","{A}: Tamam. Bal, lütfen."],
  ["Číšník: Med a káva?","Garson: Bal ve kahve mi?"],
  ["{A}: Ano! Med a káva.","{A}: Evet! Bal ve kahve."],
  ["Číšník: Chcete vodu?","Garson: Su ister misiniz?"],
  ["{A}: Ano, vodu, prosím.","{A}: Evet, su, lütfen."],
  ["Číšník: A čaj?","Garson: Ya çay?"],
  ["{A}: Ne, děkuji. Jenom kávu a vodu.","{A}: Hayır, teşekkürler. Sadece kahve ve su."],
  ["Číšník: Dobře. Hned!","Garson: Tamam. Hemen!"]
 ],
 cq:[
  ["Co si dá {A}?","{A} ne alıyor?",["Kávu.","Kávu a vodu.","Dá si kávu."]],
  ["Mají javorový sirup?","Akçaağaç şurubu var mı?",["Ne.","Ne, nemají."]],
  ["Chce {A} čaj?","{A} çay istiyor mu?",["Ne.","Ne, nechce.","Ne, jenom kávu a vodu."]]
 ],
 tf:[
  ["Číšník: Javorový sirup? Ne, nemáme.",true,"Garson: Akçaağaç şurubu mu? Hayır, yok."],
  ["Číšník: Med nemáme.",false,"Garson: Bal yok."],
  ["{A}: Ne, děkuji. Jenom kávu a vodu.",true,"{A}: Hayır, teşekkürler. Sadece kahve ve su."],
  ["{A}: Čaj, prosím.",false,"{A}: Çay, lütfen."]
 ],
 w:[
  ["Kahve, lütfen.",["Kávu, prosím."]],
  ["Akçaağaç şurubunuz var mı?",["Máte javorový sirup?"]],
  ["Hayır, yok.",["Ne, nemáme."]],
  ["Süt mü, şeker mi?",["Mléko, nebo cukr?"]],
  ["Sadece su, lütfen.",["Jenom vodu, prosím."]],
  ["Ne alırsınız?",["Co si dáte?"]],
  ["Çay istiyorum.",["Chci čaj."]]
 ]
},
{
 day:4,
 t:"s ve bez: s medem, bez cukru · Chutná vám?",
 lines:[
  ["Číšník: Chutná vám?","Garson: Beğendiniz mi?"],
  ["{A}: Ano! Káva s medem je dobrá.","{A}: Evet! Ballı kahve güzel."],
  ["Číšník: Bez cukru?","Garson: Şekersiz mi?"],
  ["{A}: Ano, bez cukru.","{A}: Evet, şekersiz."],
  ["Číšník: Ještě něco? Máme dort.","Garson: Başka bir şey? Pastamız var."],
  ["{A}: Dort? Ano, prosím.","{A}: Pasta mı? Evet, lütfen."],
  ["Číšník: Medovník. Je výborný.","Garson: Medovník. Harika."],
  ["{A}: Kousek, prosím.","{A}: Bir dilim, lütfen."],
  ["Číšník: Prosím.","Garson: Buyurun."],
  ["{A}: Je výborný! Lepší s kávou.","{A}: Harika! Kahveyle daha güzel."],
  ["Číšník: Ještě kousek?","Garson: Bir dilim daha?"],
  ["{A}: Ne, děkuji. Účet, prosím.","{A}: Hayır, teşekkürler. Hesap, lütfen."],
  ["Číšník: Voda je zdarma. Platíte kartou?","Garson: Su ücretsiz. Kartla mı ödüyorsunuz?"],
  ["{A}: Ne, platím hotově.","{A}: Hayır, nakit ödüyorum."],
  ["Číšník: Děkuji. Prosím, zpátky.","Garson: Teşekkürler. Buyurun, para üstünüz."],
  ["{A}: Dnes medovník, zítra dort!","{A}: Bugün medovník, yarın pasta!"],
  ["Číšník: Na shledanou!","Garson: Hoşça kalın!"]
 ],
 cq:[
  ["Je káva s medem dobrá?","Ballı kahve güzel mi?",["Ano.","Ano, je dobrá."]],
  ["Co je zdarma?","Ne ücretsiz?",["Voda.","Voda je zdarma."]],
  ["Jak platí {A}?","{A} nasıl ödüyor?",["Hotově.","Platí hotově."]]
 ],
 tf:[
  ["Číšník: Medovník. Je výborný.",true,"Garson: Medovník. Harika."],
  ["{A}: Ano, platím kartou.",false,"{A}: Evet, kartla ödüyorum."],
  ["Číšník: Voda je zdarma.",true,"Garson: Su ücretsiz."],
  ["{A}: Ano, ještě kousek.",false,"{A}: Evet, bir dilim daha."]
 ],
 w:[
  ["Ballı kahve.",["Káva s medem."]],
  ["Şekersiz, lütfen.",["Bez cukru, prosím."]],
  ["Beğendiniz mi?",["Chutná vám?"]],
  ["Medovník harika.",["Medovník je výborný."]],
  ["Hesap, lütfen.",["Účet, prosím."]],
  ["Kartla ödüyorum.",["Platím kartou."]],
  ["Bugün medovník, yarın pasta.",["Dnes medovník, zítra dort."]]
 ]
},
{
 day:5,
 t:"Sayılar 1–10 · Kolik stojí?",
 lines:[
  ["Věra: Dobrý den!","Věra: İyi günler!"],
  ["{A}: Dobrý den! Máte chleba?","{A}: İyi günler! Ekmeğiniz var mı?"],
  ["Věra: Máme. Jeden?","Věra: Var. Bir tane mi?"],
  ["{A}: Ano, jeden. A máslo.","{A}: Evet, bir. Ve tereyağı."],
  ["Věra: Chleba a máslo. Sýr?","Věra: Ekmek ve tereyağı. Peynir?"],
  ["{A}: Ano, sýr. A dvě jablka.","{A}: Evet, peynir. Ve iki elma."],
  ["{A}: Kolik stojí rohlík?","{A}: Rohlík ne kadar?"],
  ["Věra: Tři koruny.","Věra: Üç kron."],
  ["{A}: Tři rohlíky, prosím.","{A}: Üç rohlík, lütfen."],
  ["Věra: Tři rohlíky: devět korun.","Věra: Üç rohlík: dokuz kron."],
  ["{A}: A vejce? Kolik stojí vejce?","{A}: Ya yumurta? Yumurta ne kadar?"],
  ["Věra: Šest korun.","Věra: Altı kron."],
  ["{A}: Čtyři vejce, prosím.","{A}: Dört yumurta, lütfen."],
  ["Věra: Čtyři vejce. Ještě něco?","Věra: Dört yumurta. Başka bir şey?"],
  ["{A}: Ne, děkuji. Na shledanou!","{A}: Hayır, teşekkürler. Hoşça kalın!"],
  ["Věra: Na shledanou!","Věra: Hoşça kalın!"]
 ],
 cq:[
  ["Kolik stojí rohlík?","Rohlík ne kadar?",["Tři koruny.","3 koruny.","Rohlík stojí tři koruny."]],
  ["Kolik stojí vejce?","Yumurta ne kadar?",["Šest korun.","6 korun.","Vejce stojí šest korun."]],
  ["Má Věra chleba?","Věra'nın ekmeği var mı?",["Ano.","Ano, má."]]
 ],
 tf:[
  ["Věra: Tři koruny.",true,"Věra: Üç kron."],
  ["Věra: Deset korun.",false,"Věra: On kron."],
  ["{A}: Čtyři vejce, prosím.",true,"{A}: Dört yumurta, lütfen."],
  ["{A}: Dvě vejce, prosím.",false,"{A}: İki yumurta, lütfen."]
 ],
 w:[
  ["Rohlík ne kadar?",["Kolik stojí rohlík?"]],
  ["Üç kron.",["Tři koruny."]],
  ["Ekmeğiniz var mı?",["Máte chleba?"]],
  ["Dört yumurta, lütfen.",["Čtyři vejce, prosím."]],
  ["İki elma.",["Dvě jablka."]],
  ["Peynir ve tereyağı.",["Sýr a máslo."]],
  ["Dokuz kron.",["Devět korun."]]
 ]
}
];
/* ders adları (17-akis.js: KURS.dersAd); İngilizceleri 05-en-dersler.js'de UI_DIL.en'e eklenir */
const DERS_AD={
1:"Merhaba!",
2:"Nerelisiniz?",
3:"Kafede: sipariş",
4:"Kafede: tatlı ve hesap",
5:"Bakkalda: 1–10"
};
