const L = [
/* Oku ve Yaz: okuma metni (lines: ["Konuşan: Çekçe", "Konuşan: Türkçe"]), Çekçe sorular (cq: [soru, Türkçesi,
   kabul edilen cevaplar]), Pravda/Nepravda (tf: [cümle, doğru mu, Türkçesi]), Yaz (w: [Türkçe, kabul edilen cevaplar]).
   scripts/donustur.rb ile icerik/mufredat.json'dan üretildi; elle düzenleme. */
{
 day:1,
 t:"Selamlaşma ve tanışma: Odkud jste? Co děláte? Bydlím… Pracuji…",
 lines:[
  ["Paní Nováková: Dobré ráno!","Nováková Hanım: Günaydın!"],
  ["{A}: Dobré ráno!","{A}: Günaydın!"],
  ["Paní Nováková: Vy jste {g:nová sousedka|nový soused}?","Nováková Hanım: Yeni komşu siz misiniz?"],
  ["{A}: Ano. Jmenuji se {A}. Bydlím tady, nahoře.","{A}: Evet. Benim adım {A}. Burada, yukarıda oturuyorum."],
  [
   "Paní Nováková: Těší mě. Nováková. Bydlím dole. A to je můj pes, Bobík.",
   "Nováková Hanım: Memnun oldum. Nováková. Aşağıda oturuyorum. Bu da köpeğim Bobík."
  ],
  ["{A}: Těší mě. Dobrý den, Bobíku!","{A}: Memnun oldum. İyi günler Bobík!"],
  ["Paní Nováková: Vy běháte? Ráno?","Nováková Hanım: Koşuyor musunuz? Sabah sabah?"],
  ["{A}: Ano, každé ráno. V Riegrových sadech.","{A}: Evet, her sabah. Riegrovy sady'de."],
  ["Paní Nováková: Já taky! S Bobíkem. Ale pomalu…","Nováková Hanım: Ben de! Bobík'le. Ama yavaş…"],
  ["Paní Nováková: Odkud jste, {g:paní|pane} {A5}?","Nováková Hanım: Nerelisiniz {A} {g:Hanım|Bey}?"],
  [
   "{A}: Jsem z Kanady, z Toronta. Ale moje babička je z Prahy.",
   "{A}: Kanadalıyım, Toronto'dan. Ama büyükannem Praglı."
  ],
  [
   "Paní Nováková: Z Prahy! Proto máte české jméno. A co děláte v Praze?",
   "Nováková Hanım: Praglı! Çek isminiz o yüzden. Peki Prag'da ne yapıyorsunuz?"
  ],
  [
   "{A}: Jsem {g:architektka|architekt}. Pracuji v ateliéru na Andělu.",
   "{A}: Mimarım. Anděl'de bir mimarlık ofisinde çalışıyorum."
  ],
  [
   "Paní Nováková: {g:Architektka|Architekt}! A mluvíte česky?",
   "Nováková Hanım: Mimar! Peki Çekçe konuşuyor musunuz?"
  ],
  ["{A}: Trochu. Promiňte, nerozumím všechno.","{A}: Biraz. Affedersiniz, her şeyi anlamıyorum."],
  [
   "Paní Nováková: Mluvíte dobře! Já jsem učitelka. Čeština je můj život.",
   "Nováková Hanım: Konuşmanız iyi! Ben öğretmenim. Çekçe benim hayatım."
  ],
  ["{A}: Učitelka? To je dobře. Děkuji!","{A}: Öğretmen mi? Bu iyi. Teşekkürler!"],
  ["Paní Nováková: Bobíku, ne! Ne! To je rohlík!","Nováková Hanım: Bobík, hayır! Hayır! O rohlík!"],
  ["{A}: Prosím, Bobíku!","{A}: Buyur, Bobík!"],
  [
   "Paní Nováková: Ach, promiňte! Děkuji. Na shledanou, {g:paní|pane} {A5}!",
   "Nováková Hanım: Ah, kusura bakmayın! Teşekkür ederim. Hoşça kalın, {A} {g:Hanım|Bey}!"
  ],
  ["{A}: Na shledanou!","{A}: Hoşça kalın!"]
 ],
 cq:[
  ["Kde bydlí paní Nováková?","Nováková Hanım nerede oturuyor?",["dole","Bydlí dole.","Dole."]],
  ["Co dělá {A} každé ráno?","{A} her sabah ne yapıyor?",["běhá","Běhá.","Každé ráno běhá."]],
  [
   "Co dělá {A} v Praze?",
   "{A} ne iş yapıyor?",
   ["Je {g:architektka|architekt}.","{g:Architektka|Architekt}.","Je {g:architektka|architekt}. Pracuje v ateliéru."]
  ],
  ["Co je paní Nováková?","Nováková Hanım şimdi ne?",["učitelka","Učitelka.","Je učitelka."]],
  ["Co jí Bobík?","Bobík ne yiyor?",["rohlík","Rohlík.","Jí rohlík."]]
 ],
 tf:[
  ["{A}: Těší mě. Dobrý den, Bobíku!",true,"{A}: Memnun oldum. İyi günler Bobík!"],
  ["Paní Nováková: Bydlím nahoře.",false,"Nováková Hanım: Yukarıda oturuyorum."],
  [
   "Paní Nováková: Mluvíte dobře! Já jsem učitelka. Čeština je můj život.",
   true,
   "Nováková Hanım: Konuşmanız iyi! Ben öğretmenim. Çekçe benim hayatım."
  ],
  ["{A}: Jsem z Prahy, z Brna.",false,"{A}: Praglıyım, Brno'dan."]
 ],
 w:[
  [
   "Benim adım {A}. Mimarım.",
   ["Jmenuji se {A}. Jsem {g:architektka|architekt}.","Jmenuju se {A}. Jsem {g:architektka|architekt}."]
  ],
  ["Nerelisiniz? Kanada'dan.",["Odkud jste? Jsem z Kanady."]],
  ["Burada, yukarıda oturuyorum.",["Bydlím tady, nahoře."]],
  ["Her sabah koşuyorum.",["Každé ráno běhám."]],
  ["Affedersiniz, anlamıyorum.",["Promiňte, nerozumím."]],
  ["Hoşça kalın, Nováková Hanım!",["Na shledanou, paní Nováková!"]],
  ["Çekçe biraz konuşuyorum.",["Mluvím trochu česky."]]
 ]
},
{
 day:2,
 t:"-i hali (kávu, vodu); dám si, chci; s / bez; nebo",
 lines:[
  ["Číšník: Dobrý den. Co si dáte? Kávu, nebo čaj?","Garson: İyi günler. Ne alırsınız? Kahve mi, çay mı?"],
  ["{A}: Dobrý den. Kávu, prosím. S javorovým sirupem.","{A}: İyi günler. Kahve, lütfen. Akçaağaç şurubuyla."],
  [
   "Číšník: S javorovým sirupem? To nemáme. To je Kanada, ne Praha!",
   "Garson: Akçaağaç şurubuyla mı? O yok. Orası Kanada, burası Prag!"
  ],
  ["{A}: Ha ha. Promiňte, jsem z Kanady.","{A}: Ha ha. Kusura bakmayın, Kanadalıyım."],
  ["Číšník: Máme med. Ale med do kávy? Ne, ne.","Garson: Balımız var. Ama kahveye bal mı? Yok, yok."],
  ["{A}: Dobře. Dám si kávu s mlékem. Bez cukru.","{A}: Peki. Sütlü kahve alayım. Şekersiz."],
  ["Číšník: S mlékem, bez cukru. A čaj?","Garson: Sütlü, şekersiz. Çay da ister misiniz?"],
  ["{A}: Ne, děkuji. Jenom kávu. A vodu, prosím.","{A}: Hayır, teşekkürler. Sadece kahve. Bir de su, lütfen."],
  ["Číšník: Voda je zdarma. Ještě něco?","Garson: Su ücretsiz. Başka bir şey?"],
  ["{A}: A co je to? Tady.","{A}: Peki bu ne? Şurada."],
  ["Číšník: To je medovník. Dort s medem. Dnes je dobrý.","Garson: Bu medovník. Ballı pasta. Bugün güzel."],
  ["{A}: Med! Medovník, prosím.","{A}: Bal! Medovník, lütfen."],
  ["Číšník: Prosím: káva, voda a medovník. Chutná vám?","Garson: Buyurun: kahve, su ve medovník. Beğendiniz mi?"],
  ["{A}: Mmm, ano! Medovník je výborný!","{A}: Mmm, evet! Medovník harika!"],
  ["Číšník: A káva?","Garson: Ya kahve?"],
  ["{A}: Káva je… dobrá. Ale s javorovým sirupem je lepší!","{A}: Kahve… güzel. Ama akçaağaç şurubuyla daha iyi!"],
  ["Číšník: Ha ha! Zítra – káva s medem. Pro Kanadu!","Garson: Ha ha! Yarın ballı kahve. Kanada için!"],
  ["{A}: Ha ha. Účet, prosím. Platím kartou.","{A}: Ha ha. Hesap, lütfen. Kartla ödüyorum."],
  ["Číšník: Prosím. Děkuji. Na shledanou!","Garson: Buyurun. Teşekkürler. Hoşça kalın!"]
 ],
 cq:[
  [
   "Co chce {A} do kávy?",
   "{A} kahvesine ne istiyor?",
   ["javorový sirup","Javorový sirup.","Chce javorový sirup.","Chce do kávy javorový sirup."]
  ],
  [
   "Jakou kávu pije {A}?",
   "{A} kahveyi nasıl içiyor?",
   ["s mlékem, bez cukru","S mlékem a bez cukru.","Pije kávu s mlékem, bez cukru."]
  ],
  ["Kolik stojí voda?","Su ne kadar?",["zdarma","Zdarma.","Voda je zdarma.","Nic."]],
  [
   "Co je medovník?",
   "Medovník nedir?",
   ["dort s medem","Dort s medem.","Je to dort s medem.","Medovník je dort s medem."]
  ],
  ["Jak platí {A}?","{A} nasıl ödüyor?",["kartou","Kartou.","Platí kartou."]]
 ],
 tf:[
  ["{A}: Dobře. Dám si kávu s mlékem. Bez cukru.",true,"{A}: Peki. Sütlü kahve alayım. Şekersiz."],
  ["Číšník: Javorový sirup máme.",false,"Garson: Akçaağaç şurubumuz var."],
  ["Číšník: Ha ha! Zítra – káva s medem. Pro Kanadu!",true,"Garson: Ha ha! Yarın ballı kahve. Kanada için!"],
  ["{A}: Dám si čaj s cukrem.",false,"{A}: Şekerli çay alayım."]
 ],
 w:[
  ["Ne alırsınız? Kahve mi, çay mı?",["Co si dáte? Kávu, nebo čaj?"]],
  ["Sütlü kahve alayım.",["Dám si kávu s mlékem."]],
  ["Şekersiz, lütfen.",["Bez cukru, prosím."]],
  ["Su istiyorum.",["Chci vodu."]],
  ["Hesap, lütfen. Kartla ödüyorum.",["Účet, prosím. Platím kartou."]],
  ["Kahve mi, çay mı?",["Kávu, nebo čaj?"]],
  ["Bu ne? Bu medovník.",["Co je to? To je medovník."]]
 ]
},
{
 day:3,
 t:"Sayılar 1–10, onlar ve yüzler; Kolik stojí?; mít (mám, máte), potřebovat",
 lines:[
  ["Věra: Dobrý večer! Prosím?","Věra: İyi akşamlar! Buyurun?"],
  [
   "{A}: Dobrý večer. Mám seznam, ale nerozumím. Prosím.",
   "{A}: İyi akşamlar. Bir listem var ama anlamıyorum. Buyurun."
  ],
  [
   "Věra: Chleba, máslo, sýr, deset vajec… a pivo, pivo, pivo!",
   "Věra: Ekmek, tereyağı, peynir, on yumurta… ve bira, bira, bira!"
  ],
  ["{A}: Pivo, pivo, pivo? To je Jakub!","{A}: Bira, bira, bira mı? Bu Jakub!"],
  [
   "Věra: Ha ha. Tak: chleba stojí čtyřicet korun. Máslo šedesát.",
   "Věra: Ha ha. O zaman: ekmek kırk kron. Tereyağı altmış."
  ],
  ["{A}: A sýr? Kolik stojí sýr?","{A}: Ya peynir? Peynir ne kadar?"],
  ["Věra: Sýr padesát. Deset vajec sedmdesát.","Věra: Peynir elli. On yumurta yetmiş."],
  ["{A}: Dobře. Máte jablka?","{A}: Tamam. Elmanız var mı?"],
  [
   "Věra: Máme. Jablka jsou dnes v akci. Kilo jenom třicet korun.",
   "Věra: Var. Elmalar bugün indirimde. Kilosu sadece otuz kron."
  ],
  ["{A}: Výborně! Kilo jablek, prosím.","{A}: Harika! Bir kilo elma, lütfen."],
  ["Věra: A pivo? Kolik piv?","Věra: Ya bira? Kaç bira?"],
  ["{A}: Pivo, pivo, pivo… tři piva!","{A}: Bira, bira, bira… üç bira!"],
  ["Věra: Tři piva – šedesát korun. Ještě něco?","Věra: Üç bira altmış kron. Başka bir şey?"],
  ["{A}: Pět rohlíků, prosím.","{A}: Beş rohlík, lütfen."],
  ["Věra: Pět rohlíků – dvacet korun. Potřebujete tašku?","Věra: Beş rohlík yirmi kron. Poşet lazım mı?"],
  ["{A}: Ne, děkuji. Mám tašku.","{A}: Hayır, teşekkürler. Çantam var."],
  ["Věra: Dohromady tři sta třicet korun.","Věra: Toplam üç yüz otuz kron."],
  ["{A}: Tři sta třicet. Kartou, prosím.","{A}: Üç yüz otuz. Kartla, lütfen."],
  [
   "Věra: Děkuji. A Jakub… pivo, pivo, pivo! Ha ha. Na shledanou!",
   "Věra: Teşekkürler. Ve Jakub… bira, bira, bira! Ha ha. Hoşça kalın!"
  ],
  ["{A}: Na shledanou! Hezký víkend!","{A}: Hoşça kalın! İyi hafta sonları!"]
 ],
 cq:[
  [
   "Kolik stojí chleba?",
   "Ekmek ne kadar?",
   ["čtyřicet korun","Čtyřicet korun.","Chleba stojí čtyřicet korun.","40 korun"]
  ],
  ["Co je dnes v akci?","Bugün ne indirimde?",["jablka","Jablka.","Dnes jsou v akci jablka."]],
  ["Co je na seznamu třikrát?","Listede ne üç kez yazıyor?",["pivo","Pivo.","Na seznamu je třikrát pivo."]],
  ["Potřebuje {A} tašku?","Poşet lazım mı?",["Ne, mám tašku.","Ne.","Ne, má tašku.","Nepotřebuje."]],
  [
   "Kolik je to dohromady?",
   "Toplam ne kadar?",
   ["tři sta třicet korun","Tři sta třicet korun.","Dohromady je to tři sta třicet korun.","330 korun"]
  ]
 ],
 tf:[
  ["Věra: Sýr padesát. Deset vajec sedmdesát.",true,"Věra: Peynir elli. On yumurta yetmiş."],
  ["Věra: Chleba stojí sto korun.",false,"Věra: Ekmek yüz kron."],
  ["{A}: Tři sta třicet. Kartou, prosím.",true,"{A}: Üç yüz otuz. Kartla, lütfen."],
  ["{A}: Platím hotově.",false,"{A}: Nakit ödüyorum."]
 ],
 w:[
  ["Peynir ne kadar? Elli kron.",["Kolik stojí sýr? Padesát korun."]],
  ["Elmanız var mı?",["Máte jablka?"]],
  ["Beş rohlík, lütfen.",["Pět rohlíků, prosím."]],
  ["Hayır, teşekkürler. Çantam var.",["Ne, děkuji. Mám tašku.","Ne, děkuju. Mám tašku."]],
  ["Toplam üç yüz otuz kron.",["Dohromady tři sta třicet korun."]],
  ["Ne kadar?",["Kolik to stojí?"]],
  ["Bir kilo elma, lütfen.",["Kilo jablek, prosím."]]
 ]
},
{
 day:4,
 t:"Eşyaları tanımak: Co je to? To je… Kde je…? tady / tam, na stole, v krabici; on / ona / ono (stůl, lampa, okno)",
 lines:[
  [
   "Jakub: Tak. Krabice, krabice, krabice… Co je v krabici číslo jedna?",
   "Jakub: Evet. Kutu, kutu, kutu… Bir numaralı kutuda ne var?"
  ],
  ["{A}: Hm… To je lampa. A to je hrnek.","{A}: Hım… Bu bir lamba. Bu da kupa."],
  ["Jakub: Jeden hrnek?","Jakub: Bir kupa mı?"],
  ["{A}: Ne, dva hrnky. Jeden pro mě, jeden pro tebe.","{A}: Hayır, iki kupa. Biri benim için, biri senin için."],
  ["Jakub: Super. A kde je stůl?","Jakub: Süper. Peki masa nerede?"],
  ["{A}: Stůl je tady. A židle jsou tam, u okna.","{A}: Masa burada. Sandalyeler de orada, pencerenin yanında."],
  ["Jakub: A gauč? Kde je gauč?","Jakub: Ya kanepe? Kanepe nerede?"],
  ["{A}: Gauč je… v kuchyni?!","{A}: Kanepe… mutfakta mı?!"],
  ["Jakub: Promiň. Gauč je velký a dveře jsou malé…","Jakub: Pardon. Kanepe büyük, kapı küçük…"],
  ["{A}: A co je to? Obraz?","{A}: Peki bu ne? Tablo mu?"],
  ["Jakub: Ne, to je zrcadlo. A kdo je to? To jsi ty!","Jakub: Hayır, bu ayna. Peki bu kim? Bu sensin!"],
  ["{A}: Ha ha. A to? To je postel?","{A}: Ha ha. Ya bu? Bu yatak mı?"],
  ["Jakub: Ne, to je skříň. Postel je v ložnici.","Jakub: Hayır, bu dolap. Yatak yatak odasında."],
  [
   "{A}: Ložnice, kuchyně, koupelna… a pracovna. Pro mě!",
   "{A}: Yatak odası, mutfak, banyo… bir de çalışma odası. Benim için!"
  ],
  ["Jakub: Pro tebe? A já? Já pracuju doma!","Jakub: Senin için mi? Ya ben? Ben evde çalışıyorum!"],
  ["{A}: Ty máš gauč. V kuchyni!","{A}: Senin kanepen var. Mutfakta!"],
  ["Jakub: Ha ha. A teď… kde jsou klíče?","Jakub: Ha ha. Şimdi de… anahtarlar nerede?"],
  ["{A}: Klíče? Na stole ne. V krabici ne…","{A}: Anahtarlar mı? Masada yok. Kutuda yok…"],
  ["Jakub: Tady! V lednici.","Jakub: Burada! Buzdolabında."],
  ["{A}: V lednici?! A kde je mléko?","{A}: Buzdolabında mı?! Peki süt nerede?"],
  ["Jakub: Mléko je… v krabici s knihami.","Jakub: Süt… kitap kutusunda."]
 ],
 cq:[
  [
   "Co je v krabici číslo jedna?",
   "Bir numaralı kutuda ne var?",
   ["lampa a dva hrnky","Lampa a hrnky.","V krabici je lampa a dva hrnky."]
  ],
  ["Kde je gauč?","Kanepe nerede?",["v kuchyni","V kuchyni.","Gauč je v kuchyni."]],
  ["Co není obraz?","{A} neyi tablo sanıyor?",["zrcadlo","Zrcadlo.","To je zrcadlo."]],
  ["Kde jsou klíče?","Anahtarlar nerede?",["v lednici","V lednici.","Klíče jsou v lednici."]],
  ["Kde je mléko?","Süt nerede?",["v krabici s knihami","V krabici s knihami.","Mléko je v krabici s knihami."]]
 ],
 tf:[
  ["{A}: Stůl je tady. A židle jsou tam, u okna.",true,"{A}: Masa burada. Sandalyeler de orada, pencerenin yanında."],
  ["Jakub: Gauč je v ložnici.",false,"Jakub: Kanepe yatak odasında."],
  ["{A}: Ty máš gauč. V kuchyni!",true,"{A}: Senin kanepen var. Mutfakta!"],
  ["{A}: Klíče jsou na stole.",false,"{A}: Anahtarlar masada."]
 ],
 w:[
  ["Bu ne? Bu bir lamba.",["Co je to? To je lampa."]],
  ["Masa nerede? Masa burada.",["Kde je stůl? Stůl je tady."]],
  ["Anahtarlar buzdolabında.",["Klíče jsou v lednici."]],
  ["Yatak yatak odasında.",["Postel je v ložnici."]],
  ["Bu kupa senin için.",["Ten hrnek je pro tebe."]],
  ["Kanepe nerede? Mutfakta.",["Kde je gauč? V kuchyni."]],
  ["Pencere büyük.",["Okno je velké."]]
 ]
},
{
 day:5,
 t:"být (jsem, jsi, je…) ve şahıs zamirleri; ty / vy",
 lines:[
  ["Tomáš: Dobré ráno! Vy jste {g:paní|pan} {A}?","Tomáš: Günaydın! {A} {g:Hanım|Bey} siz misiniz?"],
  ["{A}: Ano, já jsem {A}. Dobré ráno!","{A}: Evet, ben {A}. Günaydın!"],
  [
   "Tomáš: Já jsem Tomáš, architekt. Vítejte v ateliéru, {g:paní kolegyně|pane kolego}!",
   "Tomáš: Ben Tomáš, mimar. Ofise hoş geldiniz, meslektaşım!"
  ],
  ["{A}: Děkuji! Vy jste z Prahy?","{A}: Teşekkürler! Siz Praglı mısınız?"],
  ["Tomáš: Ne, jsem z Ostravy. A vy? Odkud jste?","Tomáš: Hayır, Ostravalıyım. Ya siz? Nerelisiniz?"],
  ["{A}: Jsem z Kanady, z Toronta.","{A}: Kanadalıyım, Toronto'dan."],
  [
   "Tomáš: Z Kanady! Hokej! Tady je váš stůl. A tohle je moje kafe. Kafe číslo tři!",
   "Tomáš: Kanada'dan! Hokey! İşte masanız. Bu da benim kahvem. Üç numaralı kahve!"
  ],
  ["{A}: Tři? Ráno?","{A}: Üç mü? Sabah sabah?"],
  ["Tomáš: Ano. Ráno je kafe číslo jedna!","Tomáš: Evet. Sabah bir numara kahvedir!"],
  ["{A}: A kdo je to? Tam.","{A}: Peki bu kim? Şurada."],
  ["Tomáš: To je pan Dvořák. On je šéf. Je přísný, ale hodný.","Tomáš: Bu Bay Dvořák. O şef. Sert ama iyi biri."],
  ["{A}: Přísný?","{A}: Sert mi?"],
  [
   "Tomáš: Trochu. Pan Dvořák a kafe: tři – ano. Čtyři – ne!",
   "Tomáš: Biraz. Bay Dvořák ve kahve: üç olur. Dört olmaz!"
  ],
  ["{A}: A tohle je kafe číslo…?","{A}: Peki bu kaç numaralı kahve…?"],
  ["Tomáš: Pšt! Čtyři.","Tomáš: Şşşt! Dört."],
  ["{A}: Ha ha! A co je to?","{A}: Ha ha! Peki bu ne?"],
  ["Tomáš: To je moje maketa. Karlín!","Tomáš: Bu benim maketim. Karlín!"],
  ["{A}: Je krásná!","{A}: Çok güzel!"],
  [
   "Tomáš: Děkuji. Pan Dvořák taky říká: krásná. Ale kafe číslo čtyři… ne!",
   "Tomáš: Teşekkürler. Bay Dvořák da \"güzel\" diyor. Ama dört numaralı kahve… olmaz!"
  ]
 ],
 cq:[
  ["Co dělá Tomáš?","Tomáš ne iş yapıyor?",["Je architekt.","Architekt.","Tomáš je architekt."]],
  [
   "Jaký je pan Dvořák?",
   "Bay Dvořák nasıl biri?",
   ["přísný, ale hodný","Přísný, ale hodný.","Je přísný, ale hodný.","Pan Dvořák je přísný, ale hodný."]
  ],
  ["Co má Tomáš?","Tomáš'ın elinde ne var?",["kafe číslo tři","Kafe.","Má kafe číslo tři.","Má kafe."]],
  [
   "Kolikáté kafe má Tomáš?",
   "Tomáš aslında kaçıncı kahvesinde?",
   ["čtyři","Čtvrté.","čtvrté","Má čtvrté kafe.","Kafe číslo čtyři."]
  ]
 ],
 tf:[
  ["{A}: Jsem z Kanady, z Toronta.",true,"{A}: Kanadalıyım, Toronto'dan."],
  ["Tomáš: Jsem z Prahy.",false,"Tomáš: Praglıyım."],
  ["Tomáš: To je moje maketa. Karlín!",true,"Tomáš: Bu benim maketim. Karlín!"],
  ["Tomáš: Pan Dvořák je přísný a zlý.",false,"Tomáš: Bay Dvořák sert ve kötü biri."]
 ],
 w:[
  ["Ben {A}, mimarım.",["Já jsem {A}, {g:architektka|architekt}.","Jsem {A}, {g:architektka|architekt}."]],
  ["Nerelisiniz?",["Odkud jste?"]],
  ["Ben Kanadalıyım.",["Jsem z Kanady.","Já jsem z Kanady."]],
  ["O şef. Sert ama iyi biri.",["On je šéf. Je přísný, ale hodný."]],
  ["Hoş geldiniz! (resmi)",["Vítejte!"]],
  ["O (kadın) mimar.",["Ona je architektka."]],
  ["Biz Prag'dayız.",["My jsme v Praze."]]
 ]
},
{
 day:6,
 t:"11–19, bileşik sayılar (25, 47…), yüzler ve bin",
 lines:[
  ["Jakub: Tady je metro. Stanice Náměstí Míru.","Jakub: İşte metro. Náměstí Míru istasyonu."],
  ["{A}: Kolik stojí jízdenka?","{A}: Bilet ne kadar?"],
  [
   "Jakub: Třicet minut – třicet korun. Devadesát minut – čtyřicet korun.",
   "Jakub: Otuz dakika otuz kron. Doksan dakika kırk kron."
  ],
  ["{A}: A tohle? Sto dvacet korun?","{A}: Ya bu? Yüz yirmi kron mu?"],
  ["Jakub: To je jízdenka na dvacet čtyři hodin.","Jakub: Bu yirmi dört saatlik bilet."],
  ["{A}: A jízdenka na měsíc?","{A}: Peki aylık bilet?"],
  [
   "Jakub: Pět set padesát korun. Na rok – tři tisíce šest set padesát.",
   "Jakub: Beş yüz elli kron. Yıllığı üç bin altı yüz elli."
  ],
  ["{A}: Tři tisíce! Dnes devadesát minut, prosím.","{A}: Üç bin! Bugün doksan dakikalık, lütfen."],
  [
   "Jakub: Dobře. Linka A: dvě stanice – Můstek. Tam je přestup.",
   "Jakub: Tamam. A hattı: iki durak – Můstek. Orada aktarma var."
  ],
  ["{A}: A potom?","{A}: Peki sonra?"],
  [
   "Jakub: Linka B, tři stanice: Národní třída, Karlovo náměstí a Anděl.",
   "Jakub: B hattı, üç durak: Národní třída, Karlovo náměstí ve Anděl."
  ],
  ["{A}: Kolik minut?","{A}: Kaç dakika?"],
  [
   "Jakub: Čtrnáct, patnáct minut. Na Andělu: výstup Anděl, ne Na Knížecí!",
   "Jakub: On dört, on beş dakika. Anděl'de: Anděl çıkışı, Na Knížecí değil!"
  ],
  [
   "{A}: Výstup Anděl. Děkuji! A ty? Kde je tvoje jízdenka?",
   "{A}: Anděl çıkışı. Teşekkürler! Ya sen? Senin biletin nerede?"
  ],
  ["Jakub: Moje? Moment… Jízdenka je… tady? Ne.","Jakub: Benimki mi? Bir dakika… Bilet… burada mı? Yok."],
  ["{A}: Jedna jízdenka. Jedna!","{A}: Bir bilet. Bir tane!"],
  ["Jakub: Aha… Ještě jedna. Čtyřicet korun.","Jakub: Haa… Bir tane daha. Kırk kron."],
  ["{A}: Ha ha. Metro je tady!","{A}: Ha ha. Metro geldi!"]
 ],
 cq:[
  [
   "Kolik stojí jízdenka na devadesát minut?",
   "90 dakikalık bilet ne kadar?",
   ["čtyřicet korun","Čtyřicet korun.","Stojí čtyřicet korun.","40 korun"]
  ],
  [
   "Kolik stojí jízdenka na měsíc?",
   "Aylık bilet ne kadar?",
   ["pět set padesát korun","Pět set padesát korun.","Stojí pět set padesát korun.","550 korun"]
  ],
  ["Kde je přestup?","Aktarma nerede?",["na Můstku","Na Můstku.","Přestup je na Můstku.","Můstek"]],
  [
   "Kolik minut to trvá?",
   "Yolculuk kaç dakika?",
   ["čtrnáct, patnáct minut","Patnáct minut.","Čtrnáct, patnáct minut.","To trvá čtrnáct, patnáct minut."]
  ],
  ["Co nemá Jakub?","Jakub neyi unutuyor?",["jízdenku","Jízdenku.","Jakub nemá jízdenku.","Nemá jízdenku."]]
 ],
 tf:[
  ["Jakub: To je jízdenka na dvacet čtyři hodin.",true,"Jakub: Bu yirmi dört saatlik bilet."],
  ["Jakub: Na Andělu je výstup Na Knížecí.",false,"Jakub: Anděl'de çıkış Na Knížecí."],
  [
   "Jakub: Čtrnáct, patnáct minut. Na Andělu: výstup Anděl, ne Na Knížecí!",
   true,
   "Jakub: On dört, on beş dakika. Anděl'de: Anděl çıkışı, Na Knížecí değil!"
  ],
  ["Jakub: Linka A, pět stanic.",false,"Jakub: A hattı, beş durak."]
 ],
 w:[
  ["Bilet ne kadar?",["Kolik stojí jízdenka?"]],
  ["Yirmi dört saatlik bilet yüz yirmi kron.",["Jízdenka na dvacet čtyři hodin stojí sto dvacet korun."]],
  ["Aktarma Můstek'te.",["Přestup je na Můstku."]],
  ["Çıkış nerede?",["Kde je výstup?"]],
  ["On beş dakika.",["Patnáct minut."]],
  ["Aktarma nerede?",["Kde je přestup?"]],
  ["Biletin nerede?",["Kde je tvoje jízdenka?"]]
 ]
},
{
 day:7,
 t:"Jak se máš?; olumsuzluk ne- (nemám, nejím, není); kdy, proč, protože",
 lines:[
  [
   "Klára: Dobrý večer! Vy jste {A}? Já jsem Klára. Těší mě!",
   "Klára: İyi akşamlar! {A} siz misiniz? Ben Klára. Memnun oldum!"
  ],
  ["{A}: Dobrý večer! Těší mě. Jak se máte?","{A}: İyi akşamlar! Memnun oldum. Nasılsınız?"],
  [
   "Klára: Já se mám super, ale vlak – hrozný! Dvacet minut zpoždění! Micka nespí, nejí a nemá ráda vlak!",
   "Klára: Ben süperim ama tren berbat! Yirmi dakika rötar! Micka uyumuyor, yemiyor ve treni sevmiyor!"
  ],
  ["{A}: Pomalu, prosím! Nerozumím.","{A}: Yavaş, lütfen! Anlamıyorum."],
  ["Klára: Promiňte! Vlak – má – zpoždění. Dvacet minut.","Klára: Pardon! Tren – rötarlı. Yirmi dakika."],
  ["{A}: Proč?","{A}: Neden?"],
  ["Klára: Nevím. Protože je to vlak!","Klára: Bilmiyorum. Çünkü tren bu!"],
  ["{A}: Ha ha. A to je Micka? Jak se má Micka?","{A}: Ha ha. Bu Micka mı? Micka nasıl?"],
  ["Klára: Micka je unavená. Je vždycky unavená.","Klára: Micka yorgun. Hep yorgun."],
  ["{A}: Micka je krásná!","{A}: Micka çok güzel!"],
  [
   "Klára: Krásná? Ne, ne. Tlustá a líná. Ale mám ráda Micku.",
   "Klára: Güzel mi? Yok yok. Şişman ve tembel. Ama Micka'yı seviyorum."
  ],
  ["Klára: A kde je Jakub? Kdy je tady?","Klára: Peki Jakub nerede? Ne zaman gelecek?"],
  ["{A}: Jakub je doma. Nevím proč.","{A}: Jakub evde. Neden bilmiyorum."],
  ["Klára: Já vím proč! Jakub je líný. A Micka taky!","Klára: Ben biliyorum neden! Jakub tembel. Micka da!"],
  ["Klára: Mám hlad! Co je doma?","Klára: Acıktım! Evde ne var?"],
  ["{A}: Pivo, sýr a klobása.","{A}: Bira, peynir ve sucuk."],
  ["Klára: Klobása? Já nejím maso! Jsem vegetariánka!","Klára: Sucuk mu? Ben et yemiyorum! Vejetaryenim!"],
  [
   "{A}: Aha. Promiňte. Tak sýr… a koláče! Doma jsou dva koláče.",
   "{A}: Haa. Kusura bakmayın. O zaman peynir… bir de koláč! Evde iki koláč var."
  ],
  ["Klára: Super! Vy mluvíte česky dobře!","Klára: Süper! Siz iyi Çekçe konuşuyorsunuz!"],
  ["{A}: Ne, nemluvím dobře. Mluvím trochu.","{A}: Hayır, iyi konuşmuyorum. Biraz konuşuyorum."],
  [
   "Klára: Trochu? Ne, ne – mluvíte dobře. Já mluvím rychle, vy mluvíte pomalu. To je všechno!",
   "Klára: Biraz mı? Yok yok, iyi konuşuyorsunuz. Ben hızlı konuşuyorum, siz yavaş. O kadar!"
  ]
 ],
 cq:[
  [
   "Kolik minut má vlak zpoždění?",
   "Tren kaç dakika rötarlı?",
   ["dvacet minut","Dvacet minut.","Vlak má dvacet minut zpoždění.","20 minut"]
  ],
  ["Jaká je Micka?","Klára'ya göre Micka nasıl?",["tlustá a líná","Tlustá a líná.","Micka je tlustá a líná."]],
  ["Kde je Jakub?","Jakub nerede?",["doma","Doma.","Jakub je doma."]],
  [
   "Proč Klára nejí klobásu?",
   "Klára neden sucuk yemiyor?",
   ["Je vegetariánka.","Protože je vegetariánka.","Nejí maso.","Protože nejí maso."]
  ],
  ["Jak mluví Klára?","Klára nasıl konuşuyor?",["rychle","Rychle.","Klára mluví rychle.","Mluví rychle."]]
 ],
 tf:[
  ["Klára: Micka je unavená. Je vždycky unavená.",true,"Klára: Micka yorgun. Hep yorgun."],
  ["Klára: Vlak má pět minut zpoždění.",false,"Klára: Trenin beş dakika rötarı var."],
  [
   "{A}: Aha. Promiňte. Tak sýr… a koláče! Doma jsou dva koláče.",
   true,
   "{A}: Haa. Kusura bakmayın. O zaman peynir… bir de koláč! Evde iki koláč var."
  ],
  ["Klára: Jím maso. Mám ráda klobásu.",false,"Klára: Et yerim. Sucuk severim."]
 ],
 w:[
  ["Nasılsınız? İyiyim, teşekkürler.",["Jak se máte? Mám se dobře, děkuji.","Jak se máte? Mám se dobře, děkuju."]],
  ["Ben et yemiyorum.",["Já nejím maso.","Nejím maso."]],
  ["Tren ne zaman burada?",["Kdy je tady vlak?"]],
  ["Yavaş, lütfen! Anlamıyorum.",["Pomalu, prosím! Nerozumím."]],
  ["Acıktım.",["Mám hlad."]],
  ["Neden? Bilmiyorum.",["Proč? Nevím."]],
  ["Jakub nerede? Evde.",["Kde je Jakub? Doma."]]
 ]
},
{
 day:8,
 t:"mít rád / ráda; \"to je drahé / dobré\"; a, ale, nebo",
 lines:[
  ["Jakub: To je Náplavka. Tady je farmářský trh.","Jakub: Burası Náplavka. Burada çiftçi pazarı var."],
  ["{A}: Krásné! A řeka… Vltava!","{A}: Ne güzel! Ve nehir… Vltava!"],
  ["Jakub: Já mám rád klobásy. Klobása a pivo!","Jakub: Ben sucuğu severim. Sucuk ve bira!"],
  ["{A}: A já mám {g:ráda|rád} sýr a med. Kolik stojí med?","{A}: Ben de peynir ve bal severim. Bal ne kadar?"],
  ["Jakub: Dvě stě korun.","Jakub: İki yüz kron."],
  ["{A}: Dvě stě? To je drahé!","{A}: İki yüz mü? Bu pahalı!"],
  [
   "Jakub: Ano, drahé, ale dobré. A klobása – sto deset korun. Drahá, ale mám hlad!",
   "Jakub: Evet, pahalı ama güzel. Sucuk da yüz on kron. Pahalı ama açım!"
  ],
  ["{A}: Ty máš vždycky hlad!","{A}: Sen hep açsın!"],
  ["Jakub: Pozor! Pozor, kolo!","Jakub: Dikkat! Dikkat, bisiklet!"],
  ["{A}: Ach! Kdo je to? Je celý mokrý!","{A}: Ah! Bu kim? Sırılsıklam!"],
  [
   "Jakub: To je Petr, můj kamarád. Prší, ale Petr je na kole. Každý den!",
   "Jakub: Bu Petr, arkadaşım. Yağmur yağıyor ama Petr bisiklette. Her gün!"
  ],
  ["{A}: A co dělá Petr?","{A}: Peki Petr ne iş yapıyor?"],
  [
   "Jakub: Petr je učitel. Učí češtinu. Kurz češtiny pro cizince.",
   "Jakub: Petr öğretmen. Çekçe öğretiyor. Yabancılar için Çekçe kursu."
  ],
  ["{A}: Kurz? Kde? A kdy?","{A}: Kurs mu? Nerede? Ne zaman?"],
  ["Jakub: Tady v Praze. V pondělí a ve středu večer.","Jakub: Burada, Prag'da. Pazartesi ve çarşamba akşamları."],
  ["{A}: Kolik stojí kurz?","{A}: Kurs ne kadar?"],
  [
   "Jakub: Dva tisíce korun. A plán: za tři týdny mluvíš pět minut česky. O Praze!",
   "Jakub: İki bin kron. Plan da şu: üç hafta sonra beş dakika Çekçe konuşuyorsun. Prag hakkında!"
  ],
  ["{A}: Pět minut česky? To je super… nebo hrozné!","{A}: Beş dakika Çekçe mi? Bu süper… ya da korkunç!"],
  ["Jakub: Ne, ne. Petr vždycky říká: perfektní!","Jakub: Yok yok. Petr hep \"mükemmel!\" der."],
  ["{A}: Dobře. V pondělí jsem tam!","{A}: Tamam. Pazartesi oradayım!"],
  ["Jakub: A já mám klobásu. Perfektní!","Jakub: Ben de sucuğumu aldım. Mükemmel!"]
 ],
 cq:[
  [
   "Co má rád Jakub?",
   "Jakub ne sever?",
   ["klobásy a pivo","Klobásy a pivo.","Jakub má rád klobásy a pivo.","Klobásu a pivo."]
  ],
  ["Co má {g:ráda|rád} {A}?","{A} ne sever?",["sýr a med","Sýr a med.","Má {g:ráda|rád} sýr a med."]],
  [
   "Jaký je med?",
   "Bal nasıl?",
   ["drahý, ale dobrý","Drahý, ale dobrý.","Med je drahý, ale dobrý.","Je drahý, ale dobrý."]
  ],
  [
   "Proč je Petr mokrý?",
   "Petr neden ıslak?",
   ["Prší a je na kole.","Protože prší.","Prší a Petr je na kole.","Protože prší a je na kole."]
  ],
  [
   "Kdy je kurz?",
   "Kurs ne zaman?",
   ["v pondělí a ve středu večer","V pondělí a ve středu.","Kurz je v pondělí a ve středu večer."]
  ]
 ],
 tf:[
  ["Jakub: Já mám rád klobásy. Klobása a pivo!",true,"Jakub: Ben sucuğu severim. Sucuk ve bira!"],
  ["Jakub: Med stojí dvacet korun.",false,"Jakub: Bal yirmi kron."],
  ["Jakub: Ne, ne. Petr vždycky říká: perfektní!",true,"Jakub: Yok yok. Petr hep \"mükemmel!\" der."],
  ["Jakub: Petr je číšník.",false,"Jakub: Petr garson."]
 ],
 w:[
  ["Ben peynir severim. (kadın)",["Mám {g:ráda|rád} sýr."]],
  ["Pahalı ama güzel.",["Je to drahé, ale dobré."]],
  ["Bal ne kadar?",["Kolik stojí med?"]],
  ["Dikkat, bisiklet!",["Pozor, kolo!"]],
  ["Pazartesi oradayım.",["V pondělí jsem tam."]],
  ["Sucuk severim.",["Mám rád klobásu."]],
  ["Kurs ne zaman?",["Kdy je kurz?"]]
 ]
},
{
 day:9,
 t:"Vücut: hlava, ruce, nohy, záda, břicho; chodím, cvičím; mám rád / nemám rád",
 lines:[
  [
   "Tomáš: Tak, tady je moje fitko. Dole je posilovna, nahoře je jóga.",
   "Tomáš: İşte benim spor salonum. Aşağıda ağırlık salonu, yukarıda yoga."
  ],
  ["{A}: Krásné! Kolik stojí vstup?","{A}: Çok güzel! Giriş ne kadar?"],
  [
   "Tomáš: Jeden vstup sto padesát korun. Měsíční permanentka devět set devadesát.",
   "Tomáš: Tek giriş yüz elli kron. Aylık üyelik dokuz yüz doksan."
  ],
  ["{A}: A vy chodíte často?","{A}: Siz sık gelir misiniz?"],
  ["Tomáš: Každý den! Ráno posilovna… a potom kafe.","Tomáš: Her gün! Sabah ağırlık… sonra kahve."],
  ["{A}: Kafe? V posilovně?","{A}: Kahve mi? Spor salonunda mı?"],
  [
   "Tomáš: Ano! Tam je kávovar. To je můj trénink: činky a espresso!",
   "Tomáš: Evet! Orada kahve makinesi var. Benim antrenmanım bu: dambıl ve espresso!"
  ],
  ["{A}: Ha ha. A co cvičíte?","{A}: Ha ha. Peki ne çalışıyorsunuz?"],
  [
   "Tomáš: Deset minut běžím, potom ruce, nohy a břicho.",
   "Tomáš: On dakika koşuyorum, sonra kollar, bacaklar ve karın."
  ],
  [
   "{A}: Já nemám {g:ráda|rád} posilovnu. Ráno běhám – každé ráno, v šest. A večer mám {g:ráda|rád} jógu.",
   "{A}: Ben ağırlık salonunu sevmem. Sabahları koşarım, her sabah altıda. Akşam da yogayı severim."
  ],
  [
   "Tomáš: Každé ráno v šest? To je pro mě těžké! A jóga… moje záda…",
   "Tomáš: Her sabah altıda mı? Benim için zor! Yoga da… sırtım…"
  ],
  ["{A}: Jóga je pro záda dobrá. A pro hlavu taky!","{A}: Yoga sırt için iyidir. Kafa için de!"],
  ["Tomáš: Hm. Kdy je jóga?","Tomáš: Hım. Yoga ne zaman?"],
  ["{A}: Dnes v sedm. Nahoře.","{A}: Bugün yedide. Yukarıda."],
  ["Tomáš: Tak dobře. Dnes jóga – pro mě taky!","Tomáš: Peki o zaman. Bugün yoga, benim için de!"],
  ["{A}: Opravdu? Výborně!","{A}: Gerçekten mi? Harika!"],
  ["Tomáš: Ale potom… kafe!","Tomáš: Ama sonra… kahve!"]
 ],
 cq:[
  ["Co je nahoře ve fitku?","Spor salonunda yukarıda ne var?",["jóga","Jóga.","Nahoře je jóga."]],
  [
   "Kolik stojí měsíční permanentka?",
   "Aylık üyelik ne kadar?",
   ["devět set devadesát korun","Devět set devadesát korun.","Stojí devět set devadesát korun.","990 korun"]
  ],
  [
   "Jaký je trénink Tomáše?",
   "Tomáš'ın antrenmanı ne?",
   ["činky a espresso","Činky a espresso.","Jeho trénink je činky a espresso."]
  ],
  ["Co dělá {A} ráno?","{A} sabahları ne yapar?",["běhá","Běhá.","Ráno běhá.","Každé ráno běhá."]],
  ["Co má {A} {g:ráda|rád} večer?","{A} akşamları neyi sever?",["jógu","Jógu.","Večer má {g:ráda|rád} jógu.","Jóga."]]
 ],
 tf:[
  ["Tomáš: Každý den! Ráno posilovna… a potom kafe.",true,"Tomáš: Her gün! Sabah ağırlık… sonra kahve."],
  ["Tomáš: Dole je jóga, nahoře posilovna.",false,"Tomáš: Aşağıda yoga, yukarıda ağırlık salonu."],
  ["{A}: Dnes v sedm. Nahoře.",true,"{A}: Bugün yedide. Yukarıda."],
  ["Tomáš: Chodím do fitka jednou týdně.",false,"Tomáš: Spor salonuna haftada bir giderim."]
 ],
 w:[
  ["Giriş ne kadar?",["Kolik stojí vstup?"]],
  ["Sık gelir misiniz?",["Chodíte často?"]],
  ["Yogayı severim.",["Mám {g:ráda|rád} jógu."]],
  ["Sırtım!",["Moje záda!"]],
  ["Yoga bugün yedide.",["Jóga je dnes v sedm."]],
  ["Sık sık spor salonuna giderim.",["Často chodím do fitka."]],
  ["Sırtım ağrıyor.",["Bolí mě záda."]]
 ]
},
{
 day:10,
 t:"Renkler (modrý, zelený, žlutý, bílý); dělám, chci; za dva týdny",
 lines:[
  ["Věra: Dobrý den, {g:paní|pane} {A5}! Vy taky tady?","Věra: İyi günler {A} {g:Hanım|Bey}! Siz de mi buradasınız?"],
  ["{A}: Paní Věra! Dobrý den! Vy děláte keramiku?","{A}: Věra Hanım! İyi günler! Siz seramik mi yapıyorsunuz?"],
  [
   "Věra: Ano, každou sobotu. Obchod je práce, keramika je relax.",
   "Věra: Evet, her cumartesi. Dükkân iş, seramik rahatlama."
  ],
  ["{A}: Co děláte?","{A}: Ne yapıyorsunuz?"],
  [
   "Věra: Hrnek. Pro vnučku. Je jí pět let – je to malý tajfun!",
   "Věra: Kupa. Torunum için. Beş yaşında; küçük bir kasırga!"
  ],
  ["{A}: Ha ha. A já? Co dělám já?","{A}: Ha ha. Ya ben? Ben ne yapıyorum?"],
  ["Věra: Tady je hlína a voda. Nejdřív koule.","Věra: İşte çamur ve su. Önce bir top."],
  ["{A}: Koule… a potom?","{A}: Top… sonra?"],
  ["Věra: Potom hrnek, nebo miska. Pomalu!","Věra: Sonra kupa ya da kâse. Yavaş!"],
  ["{A}: Hm. To je hrnek, nebo miska?","{A}: Hım. Bu kupa mı, kâse mi?"],
  ["Věra: To je… to je váza. Moderní váza!","Věra: Bu… bu bir vazo. Modern vazo!"],
  [
   "{A}: Ha ha. Ne, ne. To je miska. Miska na klíče – pro Jakuba!",
   "{A}: Ha ha. Yok yok. Bu bir kâse. Anahtar kâsesi, Jakub için!"
  ],
  [
   "Věra: Výborný nápad! A jaká barva? Modrá, zelená, žlutá, bílá?",
   "Věra: Harika fikir! Peki hangi renk? Mavi, yeşil, sarı, beyaz?"
  ],
  ["{A}: Modrá. Jako Vltava.","{A}: Mavi. Vltava gibi."],
  [
   "Věra: Krásné. Hotové je to za dva týdny. Pec je velká a horká.",
   "Věra: Çok güzel. İki hafta sonra hazır olur. Fırın büyük ve sıcak."
  ],
  ["{A}: Za dva týdny? Tak dlouho!","{A}: İki hafta mı? O kadar uzun!"],
  ["Věra: Keramika, to je trpělivost, {g:paní|pane} {A5}.","Věra: Seramik sabır demek, {A} {g:Hanım|Bey}."],
  ["{A}: Trpělivost? Tu nemám. Ale Jakub nemá klíče!","{A}: Sabır mı? O bende yok. Ama Jakub'un da anahtarları yok!"]
 ],
 cq:[
  [
   "Kdy dělá Věra keramiku?",
   "Věra seramiği ne zaman yapar?",
   ["každou sobotu","Každou sobotu.","Věra dělá keramiku každou sobotu.","V sobotu."]
  ],
  ["Co dělá Věra?","Věra ne yapıyor?",["hrnek pro vnučku","Hrnek.","Dělá hrnek pro vnučku.","Hrnek pro vnučku."]],
  ["Co dělá {A}?","{A} ne yapıyor?",["misku na klíče","Misku.","Dělá misku na klíče.","Misku pro Jakuba."]],
  ["Jaká je miska?","Kâse hangi renk?",["modrá","Modrá.","Miska je modrá.","Je modrá."]],
  ["Kdy je to hotové?","Ne zaman hazır olur?",["za dva týdny","Za dva týdny.","Je to hotové za dva týdny."]]
 ],
 tf:[
  [
   "Věra: Hrnek. Pro vnučku. Je jí pět let – je to malý tajfun!",
   true,
   "Věra: Kupa. Torunum için. Beş yaşında; küçük bir kasırga!"
  ],
  ["Věra: Dělám keramiku každou neděli.",false,"Věra: Her pazar seramik yaparım."],
  [
   "Věra: Krásné. Hotové je to za dva týdny. Pec je velká a horká.",
   true,
   "Věra: Çok güzel. İki hafta sonra hazır olur. Fırın büyük ve sıcak."
  ],
  ["{A}: Miska je zelená.",false,"{A}: Kâse yeşil."]
 ],
 w:[
  ["Her cumartesi seramik yaparım.",["Každou sobotu dělám keramiku."]],
  ["Bu kupa mı, kâse mi?",["To je hrnek, nebo miska?"]],
  ["Hangi renk? Mavi.",["Jaká barva? Modrá."]],
  ["İki hafta sonra hazır.",["Je to hotové za dva týdny."]],
  ["Harika fikir!",["Výborný nápad!"]],
  ["Kâse mavi.",["Miska je modrá."]],
  ["Ne yapıyorsunuz?",["Co děláte?"]]
 ]
},
{
 day:11,
 t:"Haftanın günleri (v pondělí, ve středu…); hava: prší, sněží, fouká vítr, svítí slunce, je zima / teplo; mevsimler",
 lines:[
  ["Jakub: Tak, nový týden. Jaké je počasí?","Jakub: Evet, yeni hafta. Hava nasıl?"],
  ["{A}: Moment… V pondělí prší.","{A}: Bir saniye… Pazartesi yağmur yağıyor."],
  ["Jakub: Prší? A v úterý?","Jakub: Yağmur mu? Ya salı?"],
  ["{A}: V úterý taky prší. A je zima – osm stupňů.","{A}: Salı da yağmurlu. Hava da soğuk: sekiz derece."],
  ["Jakub: Osm stupňů? Je listopad, je podzim.","Jakub: Sekiz derece mi? Kasımdayız, sonbahar."],
  ["{A}: A v Torontu je minus deset!","{A}: Toronto'da da eksi on!"],
  ["Jakub: Minus deset? V listopadu?","Jakub: Eksi on mu? Kasımda?"],
  ["{A}: Ano. V Kanadě je zima dlouhá. A hodně sněží.","{A}: Evet. Kanada'da kış uzun. Çok da kar yağar."],
  [
   "Jakub: Tady je zima krátká. Sněží jenom trochu. A jaro je krásné.",
   "Jakub: Burada kış kısa. Biraz kar yağar. İlkbahar da çok güzel."
  ],
  ["{A}: Kdy je tady jaro?","{A}: Burada ilkbahar ne zaman?"],
  ["Jakub: V březnu a v dubnu. A léto je teplé – třicet stupňů!","Jakub: Mart ve nisanda. Yaz da sıcak: otuz derece!"],
  [
   "{A}: Třicet! A teď podzim: prší, fouká vítr a ráno je mlha.",
   "{A}: Otuz! Şimdi de sonbahar: yağmur, rüzgâr, sabahları da sis."
  ],
  ["Jakub: Mlha a ty ráno běháš…","Jakub: Sis var ve sen sabahları koşuyorsun…"],
  [
   "{A}: Ano. A nevidím nic! Ha ha. Ve středu svítí slunce. Dvanáct stupňů.",
   "{A}: Evet. Ve hiçbir şey görmüyorum! Ha ha. Çarşamba güneşli. On iki derece."
  ],
  ["Jakub: A ve čtvrtek a v pátek?","Jakub: Ya perşembe ve cuma?"],
  ["{A}: Ve čtvrtek fouká vítr. V pátek je zima, ale slunce.","{A}: Perşembe rüzgârlı. Cuma soğuk ama güneşli."],
  ["Jakub: A víkend? Sobota a neděle?","Jakub: Ya hafta sonu? Cumartesi ve pazar?"],
  [
   "{A}: V sobotu je krásně! Patnáct stupňů. V neděli zase prší.",
   "{A}: Cumartesi hava çok güzel! On beş derece. Pazar yine yağmurlu."
  ],
  [
   "Jakub: Petr říká: příští sobotu – na kole do Troji!",
   "Jakub: Petr diyor ki: gelecek cumartesi bisikletle Troja'ya!"
  ],
  ["{A}: S Petrem? Na kole? Tak v sobotu prší!","{A}: Petr'le mi? Bisikletle mi? O zaman cumartesi yağmur yağar!"]
 ],
 cq:[
  ["Jaké je počasí v pondělí?","Pazartesi hava nasıl?",["Prší.","V pondělí prší."]],
  ["Kolik stupňů je v úterý?","Salı kaç derece?",["osm stupňů","Osm stupňů.","V úterý je osm stupňů.","8 stupňů"]],
  [
   "Kdy je v Praze jaro?",
   "Prag'da ilkbahar ne zaman?",
   ["v březnu a v dubnu","V březnu a v dubnu.","Jaro je v březnu a v dubnu."]
  ],
  ["Jaké je počasí v sobotu?","Cumartesi hava nasıl?",["Je krásně.","V sobotu je krásně.","Patnáct stupňů."]],
  [
   "Co říká Petr?",
   "Petr ne öneriyor?",
   ["na kole do Troji","Na kole do Troji.","Petr říká: příští sobotu na kole do Troji.","Do Troji na kole."]
  ]
 ],
 tf:[
  ["{A}: Ano. V Kanadě je zima dlouhá. A hodně sněží.",true,"{A}: Evet. Kanada'da kış uzun. Çok da kar yağar."],
  ["{A}: Ve středu prší.",false,"{A}: Çarşamba yağmur yağıyor."],
  ["{A}: Ve čtvrtek fouká vítr. V pátek je zima, ale slunce.",true,"{A}: Perşembe rüzgârlı. Cuma soğuk ama güneşli."],
  ["Jakub: Tady je zima dlouhá a hodně sněží.",false,"Jakub: Burada kış uzun ve çok kar yağar."]
 ],
 w:[
  ["Hava nasıl? Yağmur yağıyor.",["Jaké je počasí? Prší."]],
  ["Salı günü hava soğuk, sekiz derece.",["V úterý je zima, osm stupňů."]],
  ["Çarşamba güneşli.",["Ve středu svítí slunce."]],
  ["Kanada'da kış uzun.",["V Kanadě je zima dlouhá."]],
  ["Cumartesi hava çok güzel!",["V sobotu je krásně!"]],
  ["Rüzgâr esiyor.",["Fouká vítr."]],
  ["Pazar günü yine yağmur yağıyor.",["V neděli zase prší."]]
 ]
},
{
 day:12,
 t:"Şimdiki zaman: -ám / -ím / -u (dělám, chodím, čtu); ne yaparsınız?",
 lines:[
  [
   "Petr: Dobrý večer! Je pondělí, první lekce. Promiňte, jsem mokrý. Prší a já jezdím vždycky na kole.",
   "Petr: İyi akşamlar! Bugün pazartesi, ilk ders. Kusura bakmayın, ıslağım. Yağmur yağıyor ve ben hep bisikletle gelirim."
  ],
  ["{A}: Dobrý večer, pane učiteli!","{A}: İyi akşamlar öğretmenim!"],
  [
   "Petr: Tak, první lekce. {g:Paní|Pane} {A5}, co děláte?",
   "Petr: Evet, ilk ders. {A} {g:Hanım|Bey}, ne iş yapıyorsunuz?"
  ],
  [
   "{A}: Jsem {g:architektka|architekt}. Pracuju v ateliéru. Kreslím domy a dělám makety.",
   "{A}: Mimarım. Bir ofiste çalışıyorum. Ev çiziyorum ve maket yapıyorum."
  ],
  ["Petr: Výborně! A co děláte ve volném čase?","Petr: Harika! Peki boş zamanınızda ne yapıyorsunuz?"],
  [
   "{A}: Chodím do galerie. Čtu knihy. A poslouchám hudbu.",
   "{A}: Galeriye giderim. Kitap okurum. Bir de müzik dinlerim."
  ],
  ["Petr: Jakou hudbu?","Petr: Ne tür müzik?"],
  [
   "{A}: Kanadský pop… a jazz. A vy? Co děláte ve volném čase?",
   "{A}: Kanada popu… ve caz. Ya siz? Boş zamanınızda ne yaparsınız?"
  ],
  [
   "Petr: Já jezdím na kole. Každý den! A hraju na kytaru.",
   "Petr: Ben bisiklete binerim. Her gün! Bir de gitar çalarım."
  ],
  ["{A}: Na kytaru? A zpíváte?","{A}: Gitar mı? Şarkı da söyler misiniz?"],
  [
   "Petr: Ne, ne. Nezpívám. Když zpívám, můj pes pláče!",
   "Petr: Yok yok. Şarkı söylemem. Ben şarkı söyleyince köpeğim ağlıyor!"
  ],
  ["{A}: Ha ha!","{A}: Ha ha!"],
  [
   "Petr: A teď úkol. Tento týden je kultura: galerie, koncert, divadlo, kino.",
   "Petr: Şimdi ödev. Bu hafta kültür haftası: galeri, konser, tiyatro, sinema."
  ],
  ["{A}: Kultura každý den?","{A}: Her gün kültür mü?"],
  [
   "Petr: Ano! A v pondělí mluvíte česky: co děláte a co vidíte.",
   "Petr: Evet! Pazartesi de Çekçe anlatıyorsunuz: ne yapıyorsunuz, ne görüyorsunuz."
  ],
  ["{A}: Dobře. Galerie, koncert, divadlo… Jdu!","{A}: Tamam. Galeri, konser, tiyatro… Gidiyorum!"],
  ["Petr: Perfektní! Tak – ahoj… ne, ne: na shledanou!","Petr: Mükemmel! O zaman – hoşça kal… yok yok: hoşça kalın!"]
 ],
 cq:[
  ["Co dělá {A} v práci?","{A} işte ne yapıyor?",["Kreslí domy a dělá makety.","Kreslí domy.","Pracuje v ateliéru."]],
  [
   "Co dělá {A} ve volném čase?",
   "{A} boş zamanında ne yapar?",
   [
    "čte, poslouchá hudbu, chodí do galerie",
    "Čte a poslouchá hudbu.",
    "Čte, poslouchá hudbu a chodí do galerie.",
    "Chodí do galerie."
   ]
  ],
  ["Na co hraje Petr?","Petr ne çalar?",["kytaru","Na kytaru.","Petr hraje na kytaru.","Hraje na kytaru."]],
  ["Co dělá pes, když Petr zpívá?","Petr şarkı söyleyince ne oluyor?",["Jeho pes pláče.","Pláče.","Pes pláče."]]
 ],
 tf:[
  [
   "{A}: Chodím do galerie. Čtu knihy. A poslouchám hudbu.",
   true,
   "{A}: Galeriye giderim. Kitap okurum. Bir de müzik dinlerim."
  ],
  ["Petr: Jezdím do kurzu autem.",false,"Petr: Kursa arabayla gelirim."],
  [
   "Petr: Ano! A v pondělí mluvíte česky: co děláte a co vidíte.",
   true,
   "Petr: Evet! Pazartesi de Çekçe anlatıyorsunuz: ne yapıyorsunuz, ne görüyorsunuz."
  ],
  ["Petr: Zpívám každý den.",false,"Petr: Her gün şarkı söylerim."]
 ],
 w:[
  [
   "Ben mimarım. Ev çiziyorum.",
   ["Jsem {g:architektka|architekt}. Kreslím domy.","Já jsem {g:architektka|architekt}. Kreslím domy."]
  ],
  ["Boş zamanımda kitap okurum.",["Ve volném čase čtu knihy."]],
  ["Galeriye giderim.",["Chodím do galerie."]],
  ["Müzik dinlerim.",["Poslouchám hudbu."]],
  ["Boş zamanınızda ne yapıyorsunuz?",["Co děláte ve volném čase?"]],
  ["Gitar çalarım.",["Hraju na kytaru."]],
  ["Şarkı söylemem.",["Nezpívám."]]
 ]
},
{
 day:13,
 t:"Cinsiyet: ten / ta / to; sıfat uyumu (velký, velká, velké); jaký? · tykání",
 lines:[
  ["Klára: Tak, to je Veletržní palác. Moderní umění!","Klára: İşte Veletržní palác. Modern sanat!"],
  ["{A}: Ta budova je velká! Je stará?","{A}: Bina çok büyük! Eski mi?"],
  [
   "Klára: Ano, je z roku tisíc devět set dvacet osm. Poslouchej… můžeme si tykat? Já jsem Klára.",
   "Klára: Evet, 1928'den. Baksana… senli benli konuşalım mı? Ben Klára."
  ],
  ["{A}: {g:Ráda|Rád}! Já jsem {A}.","{A}: Seve seve! Ben {A}."],
  [
   "Klára: Super. Dnes je úterý a já mám volno. Tady je vstupenka – dárek pro tebe.",
   "Klára: Süper. Bugün salı ve benim iznim var. İşte bilet, sana hediye."
  ],
  ["{A}: Děkuju! A jaký je ten obraz? Ten velký.","{A}: Teşekkürler! Peki şu resim nasıl? Şu büyük olan."],
  ["Klára: To je Kupka. František Kupka. Je abstraktní.","Klára: Bu Kupka. František Kupka. Soyut."],
  ["{A}: Je modrý, červený a žlutý… Ale co je to?","{A}: Mavi, kırmızı ve sarı… Ama bu ne?"],
  ["Klára: To je hudba! Barvy jako hudba.","Klára: Bu müzik! Müzik gibi renkler."],
  ["{A}: Hm. A ta malá socha? Ta je hezká.","{A}: Hım. Ya şu küçük heykel? O güzel."],
  ["Klára: To je kočka.","Klára: Bu bir kedi."],
  ["{A}: Ta kočka je tlustá… jako Micka!","{A}: Bu kedi şişman… Micka gibi!"],
  ["Klára: Ha ha! Ano. To je moje oblíbená socha.","Klára: Ha ha! Evet. Bu benim en sevdiğim heykel."],
  ["{A}: A tohle? Je to obraz, nebo okno?","{A}: Ya bu? Resim mi, pencere mi?"],
  [
   "Klára: To je okno! Ale je to krásné okno. Tam je Praha.",
   "Klára: Bu pencere! Ama güzel bir pencere. Orada Prag var."
  ],
  [
   "{A}: Moderní umění je zajímavé. Ale já mám {g:ráda|rád} staré domy. Jsem {g:architektka|architekt}!",
   "{A}: Modern sanat ilginç. Ama ben eski evleri severim. Mimarım!"
  ],
  ["Klára: Tak příště – Pražský hrad!","Klára: O zaman bir dahakine Prag Kalesi!"]
 ],
 cq:[
  ["Jaká je budova?","Bina nasıl?",["velká a stará","Velká a stará.","Budova je velká a stará.","Je velká a stará."]],
  [
   "Jaké barvy má Kupkův obraz?",
   "Kupka'nın resmi hangi renkler?",
   [
    "modrý, červený a žlutý",
    "Modrou, červenou a žlutou.",
    "Modrý, červený a žlutý.",
    "Obraz je modrý, červený a žlutý."
   ]
  ],
  ["Co je ta malá socha?","Küçük heykel ne?",["kočka","Kočka.","Je to kočka.","To je kočka."]],
  ["Co není obraz?","{A} neyi resim sanıyor?",["okno","Okno.","To je okno."]],
  [
   "Kam jdou příště?",
   "Bir dahaki sefere nereye gidecekler?",
   ["na Pražský hrad","Na Pražský hrad.","Příště jdou na Pražský hrad.","Pražský hrad."]
  ]
 ],
 tf:[
  ["Klára: To je Kupka. František Kupka. Je abstraktní.",true,"Klára: Bu Kupka. František Kupka. Soyut."],
  ["Klára: Ta budova je nová.",false,"Klára: Bu bina yeni."],
  [
   "Klára: To je okno! Ale je to krásné okno. Tam je Praha.",
   true,
   "Klára: Bu pencere! Ama güzel bir pencere. Orada Prag var."
  ],
  ["Klára: Můžeme si vykat?",false,"Klára: \"Siz\" diye konuşalım mı?"]
 ],
 w:[
  ["Bu resim büyük.",["Ten obraz je velký."]],
  ["Bu heykel güzel.",["Ta socha je hezká."]],
  ["Bu pencere eski.",["To okno je staré."]],
  ["Senli benli konuşalım mı?",["Můžeme si tykat?"]],
  ["Modern sanat ilginç.",["Moderní umění je zajímavé."]],
  ["Bu heykel küçük.",["Ta socha je malá."]],
  ["Bu bina eski.",["Ta budova je stará."]]
 ]
},
{
 day:14,
 t:"Aile; iyelik: můj, tvůj, jeho, její, náš · tykání",
 lines:[
  [
   "Tomáš: Dobré ráno! Mám otázku. Jsme kolegové… Můžeme si tykat? Já jsem Tomáš.",
   "Tomáš: Günaydın! Bir sorum var. Meslektaşız… Senli benli konuşalım mı? Ben Tomáš."
  ],
  ["{A}: Jasně! Já jsem {A}. Ahoj, Tomáši!","{A}: Tabii! Ben {A}. Selam Tomáš!"],
  ["Tomáš: Ahoj! A kdo je na fotce? To je tvoje rodina?","Tomáš: Selam! Peki fotoğrafta kim var? Bu senin ailen mi?"],
  ["{A}: Ano. To je moje máma a můj táta. Jsou v Torontu.","{A}: Evet. Bu annem, bu da babam. Toronto'dalar."],
  ["Tomáš: A ten kluk? To je tvůj bratr?","Tomáš: Ya şu çocuk? Erkek kardeşin mi?"],
  ["{A}: Ano, můj bratr Lukáš. Hraje hokej.","{A}: Evet, kardeşim Lukáš. Hokey oynuyor."],
  ["Tomáš: Hokej! Kanada a hokej… Ale Češi jsou lepší!","Tomáš: Hokey! Kanada ve hokey… Ama Çekler daha iyi!"],
  ["{A}: Ha ha. Uvidíme! A tohle je moje babička. Je z Prahy.","{A}: Ha ha. Göreceğiz! Bu da büyükannem. Praglı."],
  ["Tomáš: Z Prahy? Opravdu?","Tomáš: Praglı mı? Gerçekten mi?"],
  [
   "{A}: Ano. V roce šedesát osm – Kanada. Ale doma mluví vždycky česky.",
   "{A}: Evet. 1968'de Kanada'ya gitmiş. Ama evde hep Çekçe konuşur."
  ],
  ["Tomáš: Proto máš české jméno!","Tomáš: Senin Çek ismin o yüzden!"],
  ["{A}: Ano. Moje jméno je od babičky.","{A}: Evet. İsmim büyükannemden."],
  ["Tomáš: A ten pes? To je váš pes?","Tomáš: Ya şu köpek? Sizin köpeğiniz mi?"],
  ["{A}: To je náš pes Max. Je u táty, v Kanadě.","{A}: Bu bizim köpeğimiz Max. Babamın yanında, Kanada'da."],
  [
   "Tomáš: Moje rodina je v Ostravě. Máma, táta, dvě sestry… a moje babička. Její koláče jsou nejlepší!",
   "Tomáš: Benim ailem Ostrava'da. Annem, babam, iki kız kardeşim… ve büyükannem. Onun kekleri en iyisi!"
  ],
  ["{A}: A pan Dvořák? Má rodinu?","{A}: Peki Bay Dvořák? Ailesi var mı?"],
  ["Tomáš: Jeho rodina je ateliér. A jeho dítě je… e-mail!","Tomáš: Onun ailesi bu ofis. Çocuğu da… e-posta!"],
  ["{A}: Ha ha!","{A}: Ha ha!"],
  [
   "Tomáš: A ještě něco: mám dva lístky na koncert. Dnes je středa – dnes večer Česká filharmonie. Dvořák!",
   "Tomáš: Bir şey daha: iki konser biletim var. Bugün çarşamba, bu akşam Çek Filarmoni. Dvořák!"
  ],
  ["{A}: Dvořák? Náš šéf?","{A}: Dvořák mı? Bizim şef mi?"],
  ["Tomáš: Ne! Antonín Dvořák, skladatel. Jdeš?","Tomáš: Hayır! Antonín Dvořák, besteci. Geliyor musun?"],
  ["{A}: Jasně, jdu!","{A}: Tabii, geliyorum!"]
 ],
 cq:[
  [
   "Kdo je na fotce?",
   "Fotoğrafta kimler var?",
   ["máma, táta a bratr","Máma, táta a bratr.","Na fotce je máma, táta a bratr.","Rodina."]
  ],
  ["Co hraje bratr Lukáš?","Kardeşi Lukáš ne oynuyor?",["hokej","Hokej.","Lukáš hraje hokej.","Hraje hokej."]],
  [
   "Od koho má {A} jméno?",
   "{A'in} ismi kimden?",
   ["od babičky","Od babičky.","Má jméno od babičky.","Jméno je od babičky."]
  ],
  ["Co je „dítě“ pana Dvořáka?","Tomáš'a göre şefin \"çocuğu\" ne?",["e-mail","E-mail.","Jeho dítě je e-mail."]],
  [
   "Co má Tomáš?",
   "Tomáš'ın elinde ne var?",
   ["dva lístky na koncert","Lístky na koncert.","Má dva lístky na koncert.","Dva lístky."]
  ]
 ],
 tf:[
  ["{A}: Ano, můj bratr Lukáš. Hraje hokej.",true,"{A}: Evet, kardeşim Lukáš. Hokey oynuyor."],
  ["{A}: Moje máma a můj táta jsou v Praze.",false,"{A}: Annem ve babam Prag'da."],
  ["{A}: Ano. Moje jméno je od babičky.",true,"{A}: Evet. İsmim büyükannemden."],
  ["Tomáš: Moje rodina je v Brně.",false,"Tomáš: Ailem Brno'da."]
 ],
 w:[
  ["Bu benim ailem.",["To je moje rodina."]],
  ["Bu senin erkek kardeşin mi?",["To je tvůj bratr?"]],
  ["Büyükannem Praglı.",["Moje babička je z Prahy."]],
  ["Onun kekleri en iyisi.",["Její koláče jsou nejlepší."]],
  ["Senli benli konuşalım mı?",["Můžeme si tykat?"]],
  ["Bu benim kardeşim.",["To je můj bratr."]],
  ["Ailen nerede?",["Kde je tvoje rodina?"]]
 ]
},
{
 day:15,
 t:"Çoğul isimler: obraz → obrazy, lístek → lístky, chlebíček → chlebíčky; housle, šaty, lidé",
 lines:[
  ["Tomáš: Tak, přestávka! Dvacet minut.","Tomáš: Evet, ara! Yirmi dakika."],
  [
   "{A}: Ta hudba je krásná. A housle! Housle jsou fantastické.",
   "{A}: Müzik çok güzel. Ya kemanlar! Kemanlar harika."
  ],
  ["Tomáš: Ano. A lidé jsou elegantní. Šaty, saka…","Tomáš: Evet. İnsanlar da çok şık. Elbiseler, ceketler…"],
  ["{A}: Tomáši, pozor: ty tleskáš mezi větami!","{A}: Tomáš, dikkat: sen bölümler arasında alkışlıyorsun!"],
  [
   "Tomáš: Mezi větami? Ale ta hudba je super! Proč ne?",
   "Tomáš: Bölümler arasında mı? Ama müzik süper! Neden olmasın?"
  ],
  [
   "{A}: Symfonie má čtyři věty. Lidé čekají a tleskají potom.",
   "{A}: Senfoninin dört bölümü var. İnsanlar bekler ve sonra alkışlar."
  ],
  ["Tomáš: Aha… Proto je ta paní vedle tak přísná!","Tomáš: Haa… Yanımdaki hanım o yüzden bu kadar sert bakıyor!"],
  ["{A}: Ha ha. Ano. Dáme si něco?","{A}: Ha ha. Evet. Bir şey alalım mı?"],
  ["Tomáš: Dvě vody a dva chlebíčky. Ne – čtyři chlebíčky!","Tomáš: İki su ve iki chlebíček. Yok, dört chlebíček!"],
  ["{A}: Čtyři?","{A}: Dört mü?"],
  ["Tomáš: Dva pro tebe, dva pro mě. Mám hlad.","Tomáš: İkisi senin, ikisi benim. Açım."],
  [
   "{A}: Chlebíčky jsou krásné. Šunka, vajíčka, okurky…",
   "{A}: Chlebíčekler çok güzel. Jambon, yumurta, salatalık turşusu…"
  ],
  ["Tomáš: Česká klasika. Chlebíčky a Dvořák!","Tomáš: Çek klasiği. Chlebíček ve Dvořák!"],
  ["{A}: A druhá polovina?","{A}: Peki ikinci yarı?"],
  ["Tomáš: Dvě věty. A já netleskám. Slibuju!","Tomáš: İki bölüm. Ve ben alkışlamıyorum. Söz!"],
  ["{A}: Uvidíme!","{A}: Göreceğiz!"]
 ],
 cq:[
  [
   "Jak dlouhá je přestávka?",
   "Ara kaç dakika?",
   ["dvacet minut","Dvacet minut.","Přestávka je dvacet minut.","20 minut"]
  ],
  ["Jaké jsou housle?","Kemanlar nasıl?",["fantastické","Fantastické.","Housle jsou fantastické."]],
  [
   "Kolik chlebíčků si dá Tomáš?",
   "Tomáš kaç chlebíček alıyor?",
   ["čtyři","Čtyři.","Čtyři chlebíčky.","Dá si čtyři chlebíčky."]
  ],
  [
   "Co dělá Tomáš špatně?",
   "Tomáš'ın hatası ne?",
   ["tleská mezi větami","Tleská mezi větami.","Tomáš tleská mezi větami."]
  ],
  [
   "Co slibuje Tomáš?",
   "İkinci yarı için ne söz veriyor?",
   ["Netleskám. Slibuju!","Netleskám. Slibuji!","Že netleská.","Slibuje, že netleská."]
  ]
 ],
 tf:[
  ["Tomáš: Ano. A lidé jsou elegantní. Šaty, saka…",true,"Tomáš: Evet. İnsanlar da çok şık. Elbiseler, ceketler…"],
  ["Tomáš: Přestávka je pět minut.",false,"Tomáš: Ara beş dakika."],
  [
   "{A}: Chlebíčky jsou krásné. Šunka, vajíčka, okurky…",
   true,
   "{A}: Chlebíčekler çok güzel. Jambon, yumurta, salatalık turşusu…"
  ],
  ["{A}: Symfonie má dvě věty.",false,"{A}: Senfoninin iki bölümü var."]
 ],
 w:[
  ["Kemanlar harika.",["Housle jsou fantastické."]],
  ["İnsanlar çok şık.",["Lidé jsou elegantní."]],
  ["İki su ve dört chlebíček, lütfen.",["Dvě vody a čtyři chlebíčky, prosím."]],
  ["Senfoninin dört bölümü var.",["Symfonie má čtyři věty."]],
  ["Ara yirmi dakika.",["Přestávka je dvacet minut."]],
  ["İki su, lütfen.",["Dvě vody, prosím."]],
  ["İnsanlar bekliyor.",["Lidé čekají."]]
 ]
},
{
 day:16,
 t:"Saat: Kolik je hodin? V kolik? dopoledne / odpoledne, půl hodiny, čtvrt na deset; mít čas",
 lines:[
  ["Pan Dvořák: Dobré ráno, {g:paní|pane} {A5}. Kolik je hodin?","Bay Dvořák: Günaydın {A} {g:Hanım|Bey}. Saat kaç?"],
  ["{A}: Dobré ráno, pane Dvořáku. Je devět hodin.","{A}: Günaydın Bay Dvořák. Saat dokuz."],
  ["Pan Dvořák: Devět. A kde je Tomáš?","Bay Dvořák: Dokuz. Peki Tomáš nerede?"],
  ["{A}: Tomáš tady ještě není. Včera večer – koncert…","{A}: Tomáš henüz burada değil. Dün akşam konser vardı…"],
  [
   "Pan Dvořák: Koncert. Hm. Zítra máme schůzku s klientem.",
   "Bay Dvořák: Konser. Hım. Yarın müşteriyle toplantımız var."
  ],
  ["{A}: V kolik je schůzka?","{A}: Toplantı saat kaçta?"],
  [
   "Pan Dvořák: Zítra dopoledne, v deset hodin. Máte čas?",
   "Bay Dvořák: Yarın öğleden önce, saat onda. Vaktiniz var mı?"
  ],
  [
   "{A}: Dopoledne ano. Odpoledne nemám čas – ve dvě jedu na stavbu.",
   "{A}: Öğleden önce var. Öğleden sonra yok, ikide şantiyeye gidiyorum."
  ],
  [
   "Pan Dvořák: Dobře. Schůzka je jenom půl hodiny. Ale v deset – ne v deset deset!",
   "Bay Dvořák: Güzel. Toplantı sadece yarım saat. Ama saat onda, onu on geçe değil!"
  ],
  ["{A}: Rozumím. Přesně v deset.","{A}: Anladım. Tam onda."],
  ["Pan Dvořák: Klient je důležitý. Máte prezentaci?","Bay Dvořák: Müşteri önemli. Sunumunuz hazır mı?"],
  ["{A}: Ano. Prezentace je hotová. A zasedačka je volná.","{A}: Evet. Sunum hazır. Toplantı odası da boş."],
  ["Pan Dvořák: Aha, tady je Tomáš. Čtvrt na deset!","Bay Dvořák: Ha, işte Tomáš. Dokuzu çeyrek geçiyor!"],
  ["{A}: Ha ha. Tomáš a kafe…","{A}: Ha ha. Tomáš ve kahve…"],
  ["Pan Dvořák: Práce je práce. Kafe – až po schůzce.","Bay Dvořák: İş iştir. Kahve ancak toplantıdan sonra."],
  ["{A}: Dobře, pane Dvořáku.","{A}: Tamam, Bay Dvořák."],
  ["Pan Dvořák: Vy jste vždycky přesně, {g:paní|pane} {A5}.","Bay Dvořák: Siz hep dakiksiniz {A} {g:Hanım|Bey}."],
  ["{A}: Protože ráno běhám. V šest!","{A}: Çünkü sabahları koşuyorum. Altıda!"],
  ["Pan Dvořák: V šest? To je disciplína. Výborně.","Bay Dvořák: Altıda mı? Bu disiplin. Harika."]
 ],
 cq:[
  ["Kolik je hodin?","Saat kaç?",["devět hodin","Devět.","Je devět hodin.","9 hodin"]],
  [
   "Kdy je schůzka?",
   "Toplantı ne zaman?",
   ["zítra v deset","Zítra v deset.","Schůzka je zítra v deset.","Zítra dopoledne v deset hodin."]
  ],
  [
   "Co dělá {A} odpoledne?",
   "{A} öğleden sonra ne yapıyor?",
   ["Jede na stavbu.","Odpoledne jede na stavbu.","Na stavbu."]
  ],
  [
   "V kolik je tady Tomáš?",
   "Tomáš kaçta geliyor?",
   ["čtvrt na deset","Ve čtvrt na deset.","Čtvrt na deset.","Tomáš je tady ve čtvrt na deset."]
  ],
  [
   "Proč je {A} vždycky přesně?",
   "{A} neden hep dakik?",
   ["Ráno běhá v šest.","Ráno běhá.","Protože ráno běhá v šest.","Běhá v šest."]
  ]
 ],
 tf:[
  [
   "Pan Dvořák: Koncert. Hm. Zítra máme schůzku s klientem.",
   true,
   "Bay Dvořák: Konser. Hım. Yarın müşteriyle toplantımız var."
  ],
  ["Pan Dvořák: Schůzka je dnes odpoledne.",false,"Bay Dvořák: Toplantı bugün öğleden sonra."],
  ["Pan Dvořák: Práce je práce. Kafe – až po schůzce.",true,"Bay Dvořák: İş iştir. Kahve ancak toplantıdan sonra."],
  ["Pan Dvořák: Schůzka je dvě hodiny.",false,"Bay Dvořák: Toplantı iki saat."]
 ],
 w:[
  ["Saat kaç? Saat dokuz.",["Kolik je hodin? Je devět hodin."]],
  ["Toplantı saat kaçta?",["V kolik je schůzka?"]],
  ["Yarın öğleden önce saat onda.",["Zítra dopoledne v deset hodin."]],
  ["Öğleden sonra vaktim yok.",["Odpoledne nemám čas."]],
  ["Tam onda.",["Přesně v deset."]],
  ["Vaktiniz var mı?",["Máte čas?"]],
  ["Toplantı yarım saat.",["Schůzka je půl hodiny."]]
 ]
},
{
 day:17,
 t:"Saat tekrarı: za pět minut sedm, v půl desáté, čtvrt; tiyatroda vestiyer",
 lines:[
  ["{A}: Uf! Kolik je hodin?","{A}: Of! Saat kaç?"],
  ["Jakub: Za pět minut sedm. Jsme tady!","Jakub: Yediye beş var. Yetiştik!"],
  ["{A}: Tramvaj dvacet dva… zase pozdě!","{A}: Yirmi iki numaralı tramvay… yine gecikti!"],
  ["Jakub: Rychle, šatna! Můj kabát a tvoje bunda.","Jakub: Çabuk, vestiyer! Benim paltom, senin montun."],
  ["{A}: A program? Program stojí padesát korun.","{A}: Ya program? Program elli kron."],
  ["Jakub: Jeden program, prosím. V kolik je přestávka?","Jakub: Bir program, lütfen. Ara saat kaçta?"],
  ["{A}: Přestávka je v osm. A konec v půl desáté.","{A}: Ara sekizde. Bitişi de dokuz buçukta."],
  ["Jakub: V půl desáté? Dvě a půl hodiny! A já mám hlad…","Jakub: Dokuz buçukta mı? İki buçuk saat! Ben de açım…"],
  ["{A}: O přestávce jsou chlebíčky. Vím to!","{A}: Arada chlebíček var. Biliyorum!"],
  ["Jakub: Dobře. Kde jsou naše místa?","Jakub: Tamam. Yerlerimiz nerede?"],
  ["{A}: Balkon, první řada. Místa patnáct a šestnáct.","{A}: Balkon, ilk sıra. On beş ve on altı numara."],
  ["Jakub: Balkon? To je vysoko!","Jakub: Balkon mu? Çok yüksek!"],
  [
   "{A}: Ale je tam dobře vidět. A lístek stojí jenom čtyři sta padesát.",
   "{A}: Ama oradan iyi görünüyor. Bilet de sadece dört yüz elli."
  ],
  ["Jakub: Čtyři sta padesát… jeden?!","Jakub: Dört yüz elli… tanesi mi?!"],
  ["{A}: Jeden. Je to Národní divadlo, Jakube!","{A}: Tanesi. Burası Ulusal Tiyatro, Jakub!"],
  [
   "Jakub: Hm. Labutě tancují dvě a půl hodiny… a já spím.",
   "Jakub: Hım. Kuğular iki buçuk saat dans ediyor… ben de uyuyorum."
  ],
  ["{A}: Ne, ne! Je sedm hodin. Začátek! Pšt!","{A}: Yok yok! Saat yedi. Başlıyor! Şşşt!"]
 ],
 cq:[
  ["Kolik je hodin?","Saat kaç?",["za pět minut sedm","Za pět minut sedm.","Je za pět minut sedm."]],
  [
   "Proč jdou pozdě?",
   "Neden geç kalıyorlar?",
   [
    "Tramvaj dvacet dva je zase pozdě.",
    "Tramvaj je pozdě.",
    "Protože tramvaj dvacet dva je zase pozdě.",
    "Tramvaj má zpoždění."
   ]
  ],
  [
   "Jak dlouho je balet?",
   "Bale ne kadar sürüyor?",
   ["dvě a půl hodiny","Dvě a půl hodiny.","Balet je dvě a půl hodiny."]
  ],
  [
   "Kolik stojí lístek na balkon?",
   "Balkon bileti ne kadar?",
   ["čtyři sta padesát korun","Čtyři sta padesát korun.","Lístek stojí čtyři sta padesát korun.","450 korun"]
  ]
 ],
 tf:[
  ["Jakub: Rychle, šatna! Můj kabát a tvoje bunda.",true,"Jakub: Çabuk, vestiyer! Benim paltom, senin montun."],
  ["{A}: Přestávka je v devět.",false,"{A}: Ara saat dokuzda."],
  ["{A}: Jeden. Je to Národní divadlo, Jakube!",true,"{A}: Tanesi. Burası Ulusal Tiyatro, Jakub!"],
  ["{A}: Naše místa jsou dole, v první řadě.",false,"{A}: Yerlerimiz aşağıda, ilk sırada."]
 ],
 w:[
  ["Saat kaç? Yediye beş var.",["Kolik je hodin? Za pět minut sedm."]],
  ["Ara saat kaçta?",["V kolik je přestávka?"]],
  ["Bitiş dokuz buçukta.",["Konec je v půl desáté."]],
  ["Tramvay yine gecikti.",["Tramvaj je zase pozdě."]],
  ["Yerlerimiz balkonda.",["Naše místa jsou na balkoně."]],
  ["Paltom ve montun.",["Můj kabát a tvoje bunda."]],
  ["Saat yedi. Başlıyor!",["Je sedm hodin. Začátek!"]]
 ]
},
{
 day:18,
 t:"Dönüşlü fiiller: dívat se, těšit se, dát si; günlerin tekrarı",
 lines:[
  [
   "Jakub: To je Lucerna. Staré kino. Je z roku tisíc devět set devět.",
   "Jakub: İşte Lucerna. Eski bir sinema. 1909'dan."
  ],
  ["{A}: Krásné! A co je to? Kůň… vzhůru nohama?","{A}: Çok güzel! Peki bu ne? At… baş aşağı mı?"],
  [
   "Jakub: To je svatý Václav na koni. Ale kůň je vzhůru nohama. To je David Černý.",
   "Jakub: Bu atının üstünde Aziz Václav. Ama at baş aşağı. David Černý'nin işi."
  ],
  ["{A}: Ha ha. Praha je trochu bláznivá.","{A}: Ha ha. Prag biraz çılgın."],
  ["Jakub: Trochu? Hodně! Tak – na co se díváme?","Jakub: Biraz mı? Çok! Neyse, ne izliyoruz?"],
  ["{A}: Český film s anglickými titulky. Těším se!","{A}: İngilizce altyazılı bir Çek filmi. Sabırsızlanıyorum!"],
  [
   "Jakub: Já taky. Dáš si popcorn, nebo pivo? V Lucerně je pivo!",
   "Jakub: Ben de. Patlamış mısır mı, bira mı? Lucerna'da bira var!"
  ],
  ["{A}: Pivo v kině? To je Praha! Dám si popcorn.","{A}: Sinemada bira mı? İşte Prag! Ben patlamış mısır alayım."],
  [
   "Jakub: Lucerna je pasáž. Jsou tady obchody, kavárna, kino a velký sál.",
   "Jakub: Lucerna bir pasaj. Burada dükkânlar, kafe, sinema ve büyük bir salon var."
  ],
  ["{A}: A kde je pokladna?","{A}: Peki gişe nerede?"],
  ["Jakub: Lístky mám v telefonu.","Jakub: Biletler telefonumda."],
  ["{A}: Pojď, reklamy už běží!","{A}: Gel, reklamlar başladı bile!"],
  ["Jakub: A ten týden? Kultura každý den!","Jakub: Peki bu hafta? Her gün kültür!"],
  [
   "{A}: Ano. V pondělí kurz, v úterý galerie, ve středu koncert, ve čtvrtek balet…",
   "{A}: Evet. Pazartesi kurs, salı galeri, çarşamba konser, perşembe bale…"
  ],
  ["Jakub: V pátek kino. A v sobotu… spím!","Jakub: Cuma sinema. Cumartesi de… uyuyorum!"],
  ["{A}: Ne! V sobotu je muzeum. S paní Novákovou.","{A}: Hayır! Cumartesi müze var. Nováková Hanım'la."],
  ["Jakub: S paní Novákovou? Tak já se dívám na fotbal.","Jakub: Nováková Hanım'la mı? O zaman ben futbol izliyorum."],
  ["{A}: A v neděli?","{A}: Peki pazar?"],
  [
   "Jakub: V neděli odpočíváme. Celý den. A v úterý… zase práce.",
   "Jakub: Pazar dinleniyoruz. Bütün gün. Salı da… yine iş."
  ],
  [
   "{A}: A v pondělí kurz. Těším se – a trochu se bojím!",
   "{A}: Pazartesi de kurs. Sabırsızlanıyorum… ve biraz korkuyorum!"
  ]
 ],
 cq:[
  [
   "Odkdy je kino Lucerna?",
   "Lucerna sineması ne zamandan?",
   [
    "z roku tisíc devět set devět",
    "Z roku 1909.",
    "Z roku tisíc devět set devět.",
    "Kino je z roku tisíc devět set devět."
   ]
  ],
  ["Co je divné na soše?","Heykelde ne garip?",["Kůň je vzhůru nohama.","Kůň vzhůru nohama."]],
  [
   "Jaký film se dívají?",
   "Nasıl bir film izliyorlar?",
   [
    "český film s anglickými titulky",
    "Český film.",
    "Český film s anglickými titulky.",
    "Dívají se na český film s anglickými titulky."
   ]
  ],
  [
   "Co dělá Jakub v sobotu?",
   "Jakub cumartesi ne yapacak?",
   ["Dívá se na fotbal.","Fotbal.","Jakub se dívá na fotbal."]
  ]
 ],
 tf:[
  [
   "{A}: Český film s anglickými titulky. Těším se!",
   true,
   "{A}: İngilizce altyazılı bir Çek filmi. Sabırsızlanıyorum!"
  ],
  ["Jakub: Lucerna je nové kino.",false,"Jakub: Lucerna yeni bir sinema."],
  ["{A}: Ne! V sobotu je muzeum. S paní Novákovou.",true,"{A}: Hayır! Cumartesi müze var. Nováková Hanım'la."],
  ["{A}: Dám si pivo.",false,"{A}: Bira alayım."]
 ],
 w:[
  ["Pazartesi kurs, çarşamba konser.",["V pondělí kurz, ve středu koncert."]],
  ["Ne izliyoruz?",["Na co se díváme?"]],
  ["Sabırsızlanıyorum!",["Těším se!"]],
  ["Pazar dinleniyoruz.",["V neděli odpočíváme."]],
  ["Patlamış mısır alayım.",["Dám si popcorn."]],
  ["Sabırsızlanıyorum!",["Těším se!"]],
  ["Futbol izliyorum.",["Dívám se na fotbal."]]
 ]
},
{
 day:19,
 t:"Cumartesi sabahı: kahvaltı ve ev işleri; muset (musím); vstávat, učit se; každý / každou; mít volno",
 lines:[
  ["Jakub: Dobré ráno! Je sobota a je osm hodin. Ty spíš?","Jakub: Günaydın! Cumartesi ve saat sekiz. Uyuyor musun?"],
  [
   "{A}: Spím. V sobotu nevstávám v šest. V sobotu neběhám!",
   "{A}: Uyuyorum. Cumartesi altıda kalkmıyorum. Cumartesi koşmuyorum!"
  ],
  [
   "Jakub: Já vstávám obvykle v sedm. Každý den. I v sobotu. A snídaně je hotová!",
   "Jakub: Ben genelde yedide kalkarım. Her gün. Cumartesi de. Kahvaltı da hazır!"
  ],
  ["{A}: Snídaně? Co je k snídani?","{A}: Kahvaltı mı? Kahvaltıda ne var?"],
  ["Jakub: Chleba s máslem, marmeláda a pomerančový džus.","Jakub: Tereyağlı ekmek, reçel ve portakal suyu."],
  [
   "{A}: Mňam! Ale dopoledne musím do muzea. S paní Novákovou.",
   "{A}: Mmm! Ama öğleden önce müzeye gitmem lazım. Nováková Hanım'la."
  ],
  [
   "Jakub: A já uklízím. Byt je hrozný! Kuchyně, koupelna, nádobí…",
   "Jakub: Ben de temizlik yapıyorum. Ev berbat! Mutfak, banyo, bulaşık…"
  ],
  ["{A}: Promiň! Nádobí umyju večer.","{A}: Pardon! Bulaşığı akşam yıkarım."],
  [
   "Jakub: Večer vařím já. Každou sobotu! A ty myješ nádobí. Dohoda?",
   "Jakub: Akşam yemeği ben yapıyorum. Her cumartesi! Sen de bulaşığı yıkıyorsun. Anlaştık mı?"
  ],
  ["{A}: Dohoda! Co vaříš?","{A}: Anlaştık! Ne pişiriyorsun?"],
  ["Jakub: Svíčkovou. Jako moje máma. Ale nemáme smetanu.","Jakub: Svíčková. Annem gibi. Ama kremamız yok."],
  [
   "{A}: Tak napiš nákupní seznam. Odpoledne nakoupím.",
   "{A}: O zaman alışveriş listesi yaz. Öğleden sonra alışveriş yaparım."
  ],
  ["Jakub: Smetana, mrkev, knedlíky… a pivo.","Jakub: Krema, havuç, knedlík… bir de bira."],
  ["{A}: A potom se učím česky. V pondělí je kurz.","{A}: Sonra da Çekçe çalışıyorum. Pazartesi kurs var."],
  ["Jakub: A pračka? Prádlo je ještě v pračce!","Jakub: Ya çamaşır makinesi? Çamaşırlar hâlâ makinede!"],
  ["{A}: Ach jo. Sobota je taky práce…","{A}: Off. Cumartesi de iş…"],
  ["Jakub: Ha ha. A příští týden? Kdy máš volno?","Jakub: Ha ha. Peki gelecek hafta? Ne zaman boşsun?"],
  [
   "{A}: V pátek večer mám volno. A teď… ještě deset minut. Dobrou noc!",
   "{A}: Cuma akşamı boşum. Şimdi de… on dakika daha. İyi geceler!"
  ]
 ],
 cq:[
  [
   "V kolik vstává Jakub?",
   "Jakub kaçta kalkar?",
   ["v sedm, každý den","V sedm.","Jakub vstává v sedm.","Obvykle vstává v sedm."]
  ],
  [
   "Co je k snídani?",
   "Kahvaltıda ne var?",
   [
    "chleba s máslem a marmeláda",
    "Chleba s máslem a marmeláda.",
    "Chleba, máslo, marmeláda a džus.",
    "K snídani je chleba s máslem, marmeláda a pomerančový džus."
   ]
  ],
  [
   "Kam musí {A} dopoledne?",
   "Öğleden önce {A} nereye gitmeli?",
   ["do muzea s paní Novákovou","Do muzea.","Musí do muzea.","Do muzea s paní Novákovou."]
  ],
  ["Co chybí na svíčkovou?","Svíčková için ne eksik?",["smetana","Smetana.","Chybí smetana.","Nemají smetanu."]],
  ["Kdo myje nádobí?","Bulaşığı kim yıkıyor?",["{A}","{A}.","{A} myje nádobí."]],
  [
   "Kdy má {A} příští týden volno?",
   "{A} gelecek hafta ne zaman boş?",
   ["v pátek večer","V pátek večer.","V pátek.","V pátek večer má volno."]
  ]
 ],
 tf:[
  [
   "{A}: Mňam! Ale dopoledne musím do muzea. S paní Novákovou.",
   true,
   "{A}: Mmm! Ama öğleden önce müzeye gitmem lazım. Nováková Hanım'la."
  ],
  ["Jakub: Já vstávám obvykle v devět.",false,"Jakub: Ben genelde dokuzda kalkarım."],
  ["{A}: A potom se učím česky. V pondělí je kurz.",true,"{A}: Sonra da Çekçe çalışıyorum. Pazartesi kurs var."],
  ["Jakub: Máme smetanu.",false,"Jakub: Kremamız var."]
 ],
 w:[
  ["Cumartesi altıda kalkmıyorum.",["V sobotu nevstávám v šest."]],
  ["Genelde yedide kalkarım.",["Obvykle vstávám v sedm."]],
  ["Kahvaltı hazır!",["Snídaně je hotová!"]],
  ["Bulaşığı akşam yıkarım.",["Nádobí umyju večer."]],
  ["Öğleden sonra alışveriş yaparım.",["Odpoledne nakoupím."]],
  ["Cuma akşamı boşum.",["V pátek večer mám volno."]],
  ["Kahvaltıda ne var?",["Co je k snídani?"]],
  ["Müzeye gitmem lazım.",["Musím do muzea."]]
 ]
},
{
 day:20,
 t:"mi / mě: bolí mě, je mi teplo, mně je 72 let; mám žízeň",
 lines:[
  [
   "Paní Nováková: Tak, {g:paní|pane} {A5}: sobota, Národní muzeum! Krásná budova, že?",
   "Nováková Hanım: Evet {A} {g:Hanım|Bey}: cumartesi, Ulusal Müze! Güzel bina, değil mi?"
  ],
  ["{A}: Krásná a velká! Kolik stojí vstupenka?","{A}: Güzel ve büyük! Bilet ne kadar?"],
  [
   "Paní Nováková: Dvě stě padesát korun. Ale senioři mají slevu. Mně je sedmdesát dva!",
   "Nováková Hanım: İki yüz elli kron. Ama yaşlılara indirim var. Ben yetmiş iki yaşındayım!"
  ],
  ["{A}: Ha ha. A Bobík? Kde je Bobík?","{A}: Ha ha. Ya Bobík? Bobík nerede?"],
  ["Paní Nováková: Bobík je doma. Pes a muzeum – to ne!","Nováková Hanım: Bobík evde. Köpek ve müze, olmaz!"],
  ["{A}: Co je tady? To je… velryba?","{A}: Burada ne var? Bu… balina mı?"],
  [
   "Paní Nováková: Ano, kostra velryby. Je dlouhá dvacet dva metry!",
   "Nováková Hanım: Evet, balina iskeleti. Yirmi iki metre uzunluğunda!"
  ],
  ["{A}: Fantastické! A tam nahoře?","{A}: Harika! Peki yukarıda ne var?"],
  [
   "Paní Nováková: Tam je kopule. Odtamtud je vidět celé Václavské náměstí. Ale schody… hodně schodů.",
   "Nováková Hanım: Orada kubbe var. Oradan bütün Václavské náměstí görünüyor. Ama merdiven… çok merdiven."
  ],
  ["{A}: Je tady výtah?","{A}: Burada asansör var mı?"],
  [
   "Paní Nováková: Výtah? Ne, ne. Já jsem učitelka. Jdeme pěšky!",
   "Nováková Hanım: Asansör mü? Yok yok. Ben öğretmenim. Yürüyerek çıkıyoruz!"
  ],
  ["{A}: Uf… Bolí mě nohy.","{A}: Of… Ayaklarım ağrıyor."],
  [
   "Paní Nováková: Mě nebolí nic! Ha ha. Ale je mi teplo.",
   "Nováková Hanım: Benim hiçbir yerim ağrımıyor! Ha ha. Ama sıcakladım."
  ],
  ["{A}: Mně je taky teplo. A mám žízeň.","{A}: Ben de sıcakladım. Bir de susadım."],
  [
   "Paní Nováková: Dole je kavárna. Dáme si čaj a kousek dortu. Já zvu!",
   "Nováková Hanım: Aşağıda kafe var. Çay ve bir dilim pasta alalım. Benden!"
  ],
  ["{A}: Děkuju, paní Nováková. Vy jste fantastická!","{A}: Teşekkürler Nováková Hanım. Siz harikasınız!"],
  [
   "Paní Nováková: Ne, ne. Já jsem jenom stará učitelka.",
   "Nováková Hanım: Yok, yok. Ben sadece yaşlı bir öğretmenim."
  ]
 ],
 cq:[
  [
   "Kolik stojí vstupenka?",
   "Bilet ne kadar?",
   ["dvě stě padesát korun","Dvě stě padesát korun.","Vstupenka stojí dvě stě padesát korun.","250 korun"]
  ],
  ["Co mají senioři?","Yaşlılara ne var?",["sleva","slevu","Slevu.","Mají slevu.","Senioři mají slevu."]],
  [
   "Proč Bobík není v muzeu?",
   "Bobík neden müzede değil?",
   ["Pes a muzeum – to ne!","Pes a muzeum – to ne.","Protože pes a muzeum – to ne!","Pes do muzea nesmí."]
  ],
  [
   "Jak dlouhá je velryba?",
   "Balina kaç metre?",
   ["dvacet dva metry","Dvacet dva metry.","Velryba je dlouhá dvacet dva metry.","22 metrů"]
  ],
  ["Co {g:ji|ho} bolí?","{A'in} neresi ağrıyor?",["nohy","Nohy.","Bolí {g:ji|ho} nohy.","Bolí mě nohy."]]
 ],
 tf:[
  [
   "Paní Nováková: Ano, kostra velryby. Je dlouhá dvacet dva metry!",
   true,
   "Nováková Hanım: Evet, balina iskeleti. Yirmi iki metre uzunluğunda!"
  ],
  ["Paní Nováková: Je mi šedesát let.",false,"Nováková Hanım: Altmış yaşındayım."],
  [
   "Paní Nováková: Dole je kavárna. Dáme si čaj a kousek dortu. Já zvu!",
   true,
   "Nováková Hanım: Aşağıda kafe var. Çay ve bir dilim pasta alalım. Benden!"
  ],
  ["Paní Nováková: Jedeme výtahem.",false,"Nováková Hanım: Asansörle çıkıyoruz."]
 ],
 w:[
  ["Ayaklarım ağrıyor.",["Bolí mě nohy."]],
  ["Sıcakladım.",["Je mi teplo."]],
  ["Susadım.",["Mám žízeň."]],
  ["Ben otuz bir yaşındayım.",["Je mi třicet jedna let."]],
  ["Asansör var mı?",["Je tady výtah?"]],
  ["Hiçbir yerim ağrımıyor.",["Mě nebolí nic."]],
  ["Üşüyorum.",["Je mi zima."]]
 ]
},
{
 day:21,
 t:"Yön: kam? do, přes, podél; rovně, doleva, doprava; jet / jezdit; hava",
 lines:[
  ["Petr: Dobré ráno, {g:paní|pane} {A5}! Tady je vaše kolo.","Petr: Günaydın {A} {g:Hanım|Bey}! İşte bisikletiniz."],
  [
   "{A}: Dobré ráno! Sobota a slunce! Ale kolo je… růžové?",
   "{A}: Günaydın! Cumartesi ve güneş! Ama bisiklet… pembe mi?"
  ],
  [
   "Petr: Ano, z půjčovny. Tři sta korun na den. A tady je helma.",
   "Petr: Evet, kiralık. Günlüğü üç yüz kron. Bu da kask."
  ],
  ["{A}: Děkuju. Kam jedeme?","{A}: Teşekkürler. Nereye gidiyoruz?"],
  [
   "Petr: Do Troji. Podél Vltavy, asi dvanáct kilometrů.",
   "Petr: Troja'ya. Vltava boyunca, aşağı yukarı on iki kilometre."
  ],
  ["{A}: Dvanáct kilometrů! Je to daleko?","{A}: On iki kilometre! Uzak mı?"],
  [
   "Petr: Ne, ne. Hodina na kole. Nejdřív rovně, u řeky.",
   "Petr: Yok yok. Bisikletle bir saat. Önce dümdüz, nehrin yanından."
  ],
  ["{A}: Rovně… a potom?","{A}: Dümdüz… ya sonra?"],
  [
   "Petr: Potom doleva, přes most. A potom doprava, do parku.",
   "Petr: Sonra sola, köprünün üstünden. Sonra da sağa, parka."
  ],
  ["{A}: Doleva, most, doprava. Dobře. A kopec?","{A}: Sol, köprü, sağ. Tamam. Peki yokuş var mı?"],
  ["Petr: Kopec ne. Cesta je rovná. Jenom zámek je nahoře.","Petr: Yokuş yok. Yol düz. Sadece şato yukarıda."],
  ["{A}: A vy jezdíte každý den, že?","{A}: Siz her gün bisiklete biniyorsunuz, değil mi?"],
  ["Petr: Každý den! V dešti, ve sněhu…","Petr: Her gün! Yağmurda, karda…"],
  ["{A}: A dnes? Dnes je krásně! Neprší!","{A}: Ya bugün? Bugün hava çok güzel! Yağmur yok!"],
  ["Petr: Ano, dnes je slunce. To je zázrak!","Petr: Evet, bugün güneş var. Bu bir mucize!"],
  ["{A}: Pozor! Pes! Doprava!","{A}: Dikkat! Köpek! Sağa!"],
  ["Petr: Uf. Kdo je to?","Petr: Of. Bu kim?"],
  ["{A}: To je Bobík! A tam je paní Nováková. Dobré ráno!","{A}: Bu Bobík! Orada da Nováková Hanım. Günaydın!"],
  [
   "Petr: Ha ha. Celá Praha je dnes u řeky. Tak – rovně, do Troji!",
   "Petr: Ha ha. Bugün bütün Prag nehir kenarında. Hadi, dümdüz, Troja'ya!"
  ],
  ["{A}: A v Troji?","{A}: Peki Troja'da?"],
  [
   "Petr: V Troji je zámek, zoo… a limonáda. Perfektní!",
   "Petr: Troja'da şato, hayvanat bahçesi… ve limonata var. Mükemmel!"
  ]
 ],
 cq:[
  ["Kam jedou?","Nereye gidiyorlar?",["do Troji","Do Troji.","Jedou do Troji.","Na kole do Troji."]],
  [
   "Kolik je to kilometrů?",
   "Kaç kilometre?",
   ["dvanáct kilometrů","Dvanáct kilometrů.","Je to asi dvanáct kilometrů.","12 kilometrů"]
  ],
  ["Jaké je kolo z půjčovny?","Kiralık bisiklet ne renk?",["růžové","Růžové.","Kolo je růžové.","Je růžové."]],
  [
   "Proč Petr říká „zázrak“?",
   "Petr neden \"mucize\" diyor?",
   ["Neprší, je slunce.","Protože neprší.","Neprší a je slunce.","Dnes je slunce."]
  ],
  [
   "Koho vidí na cestě?",
   "Yolda kimi görüyorlar?",
   ["Bobíka a paní Novákovou","Bobíka a paní Novákovou.","Vidí Bobíka a paní Novákovou.","Paní Novákovou."]
  ]
 ],
 tf:[
  [
   "Petr: Do Troji. Podél Vltavy, asi dvanáct kilometrů.",
   true,
   "Petr: Troja'ya. Vltava boyunca, aşağı yukarı on iki kilometre."
  ],
  ["Petr: Kolo stojí tři sta korun na hodinu.",false,"Petr: Bisiklet saati üç yüz kron."],
  ["Petr: Ano, dnes je slunce. To je zázrak!",true,"Petr: Evet, bugün güneş var. Bu bir mucize!"],
  ["Petr: Nejdřív doleva, přes most.",false,"Petr: Önce sola, köprüden geç."]
 ],
 w:[
  ["Nereye gidiyoruz?",["Kam jedeme?"]],
  ["Önce dümdüz, sonra sola.",["Nejdřív rovně, potom doleva."]],
  ["Köprünün üstünden, parka.",["Přes most, do parku."]],
  ["Uzak mı?",["Je to daleko?"]],
  ["Bugün hava çok güzel!",["Dnes je krásně!"]],
  ["Sağa dön!",["Doprava!"]],
  ["Nehir boyunca gidiyoruz.",["Jedeme podél řeky."]]
 ]
},
{
 day:22,
 t:"Sağlık: Co vás trápí? Bolí mě hlava / břicho / v krku; mám horečku; je mi špatně; od kdy?",
 lines:[
  ["Doktorka: Dobrý den. Posaďte se. Co vás trápí?","Doktor: İyi günler. Oturun. Şikâyetiniz ne?"],
  [
   "{A}: Dobrý den. Je mi špatně. Bolí mě hlava a bolí mě břicho.",
   "{A}: İyi günler. Kendimi kötü hissediyorum. Başım ağrıyor, karnım ağrıyor."
  ],
  ["Doktorka: Od kdy?","Doktor: Ne zamandan beri?"],
  ["{A}: Od neděle. A v noci mám horečku.","{A}: Pazardan beri. Geceleri de ateşim var."],
  ["Doktorka: Kolik?","Doktor: Kaç derece?"],
  ["{A}: Třicet osm a půl.","{A}: Otuz sekiz buçuk."],
  ["Doktorka: Hm. Kašlete?","Doktor: Hım. Öksürüyor musunuz?"],
  ["{A}: Ano, trochu. A bolí mě v krku.","{A}: Evet, biraz. Boğazım da ağrıyor."],
  ["Doktorka: Otevřete pusu… Řekněte „á“.","Doktor: Ağzınızı açın… \"aa\" deyin."],
  ["{A}: Ááá…","{A}: Aaa…"],
  [
   "Doktorka: Krk je červený. Teď dýchejte zhluboka. Nádech… výdech.",
   "Doktor: Boğaz kızarmış. Şimdi derin nefes alın. Nefes al… nefes ver."
  ],
  ["{A}: Nádech… výdech. Jako v józe!","{A}: Nefes al… nefes ver. Yogadaki gibi!"],
  ["Doktorka: Ha ha. A v sobotu? {g:Byla|Byl} jste venku?","Doktor: Ha ha. Peki cumartesi? Dışarıda mıydınız?"],
  ["{A}: V sobotu – kolo, Troja, déšť…","{A}: Cumartesi bisiklet, Troja, yağmur…"],
  [
   "Doktorka: Kolo v dešti! To je viróza. Antibiotika nepotřebujete.",
   "Doktor: Yağmurda bisiklet! Bu bir viral enfeksiyon. Antibiyotiğe gerek yok."
  ],
  ["{A}: A co mám dělat?","{A}: Peki ne yapmalıyım?"],
  [
   "Doktorka: Tři dny doma. Čaj s medem, hodně pít a spát. Tady je recept – lék na horečku a sirup.",
   "Doktor: Üç gün evde. Ballı çay, bol sıvı ve uyku. İşte reçete: ateş düşürücü ve şurup."
  ],
  ["{A}: A práce? Ve čtvrtek mám schůzku.","{A}: Peki iş? Perşembe toplantım var."],
  [
   "Doktorka: Tady je neschopenka. Tento týden žádná práce. A žádné běhání!",
   "Doktor: İşte hastalık raporu. Bu hafta iş yok. Koşu da yok!"
  ],
  ["{A}: Ani ráno?","{A}: Sabah da mı?"],
  ["Doktorka: Ani ráno. Uzdravte se!","Doktor: Sabah da. Geçmiş olsun!"]
 ],
 cq:[
  [
   "Co {g:ji|ho} bolí?",
   "{A'in} şikâyetleri ne?",
   ["Bolí mě hlava a břicho.","Hlava a břicho.","Bolí {g:ji|ho} hlava a břicho.","Hlava, břicho a krk."]
  ],
  [
   "Jakou má {A} horečku?",
   "Ateşi kaç?",
   ["třicet osm a půl","Třicet osm a půl.","Má horečku třicet osm a půl.","38,5"]
  ],
  [
   "Proč je {A} {g:nemocná|nemocný}?",
   "Doktora göre neden hasta?",
   ["kolo v dešti","Kolo v dešti.","Protože {g:jela|jel} na kole v dešti.","Je to viróza."]
  ],
  ["Potřebuje {A} antibiotika?","Antibiyotik gerekiyor mu?",["Ne, je to viróza.","Ne.","Ne, nepotřebuje."]],
  [
   "Co doktorka zakazuje?",
   "Doktor neyi yasaklıyor?",
   ["práci a běhání","Práci a běhání.","Žádná práce a žádné běhání.","Běhání."]
  ]
 ],
 tf:[
  ["{A}: Třicet osm a půl.",true,"{A}: Otuz sekiz buçuk."],
  ["Doktorka: Potřebujete antibiotika.",false,"Doktor: Antibiyotiğe ihtiyacınız var."],
  [
   "Doktorka: Kolo v dešti! To je viróza. Antibiotika nepotřebujete.",
   true,
   "Doktor: Yağmurda bisiklet! Bu bir viral enfeksiyon. Antibiyotiğe gerek yok."
  ],
  ["{A}: Horečku mám od pátku.",false,"{A}: Cumadan beri ateşim var."]
 ],
 w:[
  ["Başım ağrıyor.",["Bolí mě hlava."]],
  ["Karnım ağrıyor.",["Bolí mě břicho."]],
  ["Ateşim var.",["Mám horečku."]],
  ["Pazardan beri kendimi kötü hissediyorum.",["Od neděle je mi špatně."]],
  ["Geçmiş olsun!",["Uzdravte se!"]],
  ["Boğazım ağrıyor.",["Bolí mě v krku."]],
  ["Öksürüyor musunuz?",["Kašlete?"]]
 ]
},
{
 day:23,
 t:"Kibar rica: chtěla bych, můžete mi pomoct? máte chvilku?; musím podepsat; otevřeno / zavřeno",
 lines:[
  [
   "{A}: Dobrý den, pane Dvořáku. Máte chvilku? Můžete mi pomoct?",
   "{A}: İyi günler Bay Dvořák. Bir dakikanız var mı? Bana yardım edebilir misiniz?"
  ],
  [
   "Pan Dvořák: Dobrý den, {g:paní|pane} {A5}. Jste {g:zdravá|zdravý}? Výborně. Co potřebujete?",
   "Bay Dvořák: İyi günler {A} {g:Hanım|Bey}. İyileştiniz mi? Harika. Neye ihtiyacınız var?"
  ],
  [
   "{A}: Mám formulář z úřadu pro cizince a trochu nerozumím.",
   "{A}: Yabancılar dairesinden bir formum var ve biraz anlamıyorum."
  ],
  [
   "Pan Dvořák: Ukažte… Aha. Tady chtějí adresu v Praze.",
   "Bay Dvořák: Gösterin… Haa. Burada Prag'daki adresinizi istiyorlar."
  ],
  ["{A}: Adresu mám. Vinohrady.","{A}: Adresim var. Vinohrady."],
  [
   "Pan Dvořák: Dobře. A tady je číslo pasu. Máte pas?",
   "Bay Dvořák: Güzel. Burası da pasaport numarası. Pasaportunuz var mı?"
  ],
  ["{A}: Ano, kanadský pas. A tady? „Zaměstnavatel“?","{A}: Evet, Kanada pasaportu. Peki burası? \"İşveren\" mi?"],
  [
   "Pan Dvořák: To je ateliér. To jsme my. Tady potřebujete razítko.",
   "Bay Dvořák: O bu ofis. Yani biziz. Buraya mühür lazım."
  ],
  ["{A}: Razítko? Od vás?","{A}: Mühür mü? Sizden mi?"],
  [
   "Pan Dvořák: Ano. Počkejte, prosím… Tady je razítko a můj podpis.",
   "Bay Dvořák: Evet. Bekleyin lütfen… İşte mühür ve imzam."
  ],
  ["{A}: Děkuju! A tady musím podepsat já?","{A}: Teşekkürler! Burayı da ben mi imzalamalıyım?"],
  ["Pan Dvořák: Ano, tady dole. A datum.","Bay Dvořák: Evet, burada aşağıda. Bir de tarih."],
  [
   "{A}: {g:Chtěla|Chtěl} bych jít na úřad zítra. Je zítra otevřeno?",
   "{A}: Yarın daireye gitmek istiyorum. Yarın açık mı?"
  ],
  [
   "Pan Dvořák: Zítra je středa. Otevřeno je od osmi do pěti. Ale v pátek je zavřeno.",
   "Bay Dvořák: Yarın çarşamba. Sekizden beşe açık. Ama cuma kapalı."
  ],
  ["{A}: Dobře. Půjdu zítra ráno.","{A}: Tamam. Yarın sabah giderim."],
  ["Pan Dvořák: Ráno? V deset je schůzka!","Bay Dvořák: Sabah mı? Onda toplantı var!"],
  ["{A}: Půjdu v osm. Přesně v osm, pane Dvořáku!","{A}: Sekizde giderim. Tam sekizde, Bay Dvořák!"],
  ["Pan Dvořák: Vy a přesnost. Výborně.","Bay Dvořák: Siz ve dakiklik. Harika."]
 ],
 cq:[
  [
   "Odkud je formulář?",
   "Form nereden?",
   ["z úřadu pro cizince","Z úřadu pro cizince.","Formulář je z úřadu pro cizince."]
  ],
  [
   "Co potřebuje {A} do formuláře?",
   "Formda neler lazım?",
   ["adresa, číslo pasu, razítko","Adresu, číslo pasu a razítko.","Potřebuje adresu, číslo pasu a razítko."]
  ],
  ["Odkud je razítko?","Mühür nereden?",["z ateliéru","Z ateliéru.","Od pana Dvořáka.","Razítko je z ateliéru."]],
  ["Je úřad v pátek otevřený?","Cuma daire açık mı?",["Je zavřeno.","Ne.","Ne, v pátek je zavřeno."]],
  ["V kolik půjde {A} na úřad?","{A} daireye kaçta gidecek?",["v osm","V osm.","Půjde v osm.","Přesně v osm."]]
 ],
 tf:[
  [
   "Pan Dvořák: To je ateliér. To jsme my. Tady potřebujete razítko.",
   true,
   "Bay Dvořák: O bu ofis. Yani biziz. Buraya mühür lazım."
  ],
  ["Pan Dvořák: Úřad je otevřený od deseti do šesti.",false,"Bay Dvořák: Daire ondan altıya açık."],
  ["{A}: Půjdu v osm. Přesně v osm, pane Dvořáku!",true,"{A}: Sekizde giderim. Tam sekizde, Bay Dvořák!"],
  ["{A}: Mám český pas.",false,"{A}: Çek pasaportum var."]
 ],
 w:[
  ["Bir dakikanız var mı?",["Máte chvilku?"]],
  ["Bana yardım edebilir misiniz?",["Můžete mi pomoct?"]],
  ["Burayı imzalamalıyım.",["Tady musím podepsat."]],
  ["Yarın açık mı?",["Je zítra otevřeno?"]],
  ["Cuma kapalı.",["V pátek je zavřeno."]],
  ["Burayı imzalamam lazım mı?",["Musím tady podepsat?"]],
  ["Bekleyin, lütfen.",["Počkejte, prosím."]]
 ]
},
{
 day:24,
 t:"Gelecek: bude, koupím, pojedeme, upeču, zapomene; telefon kalıpları (Máš chvilku? Poslouchej…)",
 lines:[
  ["Klára: Ahoj {A5}! Máš chvilku?","Klára: Selam {A}! Bir dakikan var mı?"],
  ["{A}: Ahoj Kláro! Jasně. Jak se máš?","{A}: Selam Klára! Tabii. Nasılsın?"],
  [
   "Klára: Super! Poslouchej: máma má příští sobotu narozeniny. Bude jí šedesát!",
   "Klára: Süper! Dinle: annem gelecek cumartesi doğum günü. Altmış yaşında olacak!"
  ],
  ["{A}: Šedesát! To bude velká oslava.","{A}: Altmış! Büyük bir kutlama olacak."],
  [
   "Klára: Ano! Uděláme oslavu – překvapení. Máma nic neví. Pšt!",
   "Klára: Evet! Sürpriz bir parti yapacağız. Annemin hiçbir şeyden haberi yok. Şşşt!"
  ],
  ["{A}: Pšt! A kde bude oslava?","{A}: Şşşt! Peki parti nerede olacak?"],
  [
   "Klára: U nás v Brně, na zahradě. Přijedete s Jakubem?",
   "Klára: Bizde, Brno'da, bahçede. Jakub'la gelecek misiniz?"
  ],
  ["{A}: Ano, pojedeme vlakem. V kolik?","{A}: Evet, trenle geleceğiz. Saat kaçta?"],
  [
   "Klára: Oslava začíná ve tři. Vlak jede z Prahy v deset a v Brně je v půl jedné.",
   "Klára: Parti üçte başlıyor. Tren Prag'dan onda kalkıyor, Brno'ya on iki buçukta varıyor."
  ],
  ["{A}: Dobře. Koupím lístky. Kolik stojí?","{A}: Tamam. Biletleri ben alırım. Ne kadar?"],
  ["Klára: Dvě stě padesát korun.","Klára: İki yüz elli kron."],
  ["{A}: A dárek? Co jí koupíme?","{A}: Peki hediye? Ona ne alacağız?"],
  ["Klára: Máma má ráda kytky… a keramiku.","Klára: Annem çiçek sever… bir de seramik."],
  ["{A}: Keramiku! Udělám hrnek. Jako Věra!","{A}: Seramik! Ben kupa yaparım. Věra gibi!"],
  ["Klára: Super! Ale je to za týden.","Klára: Süper! Ama bir hafta sonra."],
  ["{A}: Hm… Pec, dva týdny… To nejde. Tak koupím kytky.","{A}: Hım… Fırın, iki hafta… Olmaz. O zaman çiçek alırım."],
  ["Klára: A já upeču dort. Čokoládový!","Klára: Ben de pasta yapacağım. Çikolatalı!"],
  ["{A}: A Jakub?","{A}: Peki Jakub?"],
  ["Klára: Jakub zapomene! Pošli mu zprávu… třikrát!","Klára: Jakub unutur! Ona mesaj at… üç kere!"],
  ["{A}: Ha ha. Pošlu. Tak v sobotu ve tři!","{A}: Ha ha. Atarım. O zaman cumartesi üçte!"],
  ["Klára: Ahoj, pusu!","Klára: Hoşça kal, öptüm!"]
 ],
 cq:[
  ["Kolik bude mámě let?","Anne kaç yaşında olacak?",["šedesát","Šedesát.","Bude jí šedesát.","Šedesát let."]],
  [
   "Kde bude oslava?",
   "Parti nerede olacak?",
   ["v Brně, na zahradě","V Brně.","Oslava bude v Brně, na zahradě.","Na zahradě."]
  ],
  [
   "V kolik začíná oslava?",
   "Parti saat kaçta başlıyor?",
   ["ve tři","Ve tři.","Oslava začíná ve tři.","Ve tři hodiny."]
  ],
  [
   "Proč {A} neudělá hrnek?",
   "{A} neden kupa yapamıyor?",
   ["Pec – dva týdny.","Pec trvá dva týdny.","Protože pec – dva týdny.","Nemá čas."]
  ],
  [
   "Co udělá Klára?",
   "Klára ne yapacak?",
   ["upeče čokoládový dort","Upeče dort.","Klára upeče čokoládový dort.","Čokoládový dort."]
  ]
 ],
 tf:[
  [
   "Klára: Ano! Uděláme oslavu – překvapení. Máma nic neví. Pšt!",
   true,
   "Klára: Evet! Sürpriz bir parti yapacağız. Annemin hiçbir şeyden haberi yok. Şşşt!"
  ],
  ["Klára: Oslava začíná v deset.",false,"Klára: Parti onda başlıyor."],
  ["Klára: A já upeču dort. Čokoládový!",true,"Klára: Ben de pasta yapacağım. Çikolatalı!"],
  ["Klára: Máma o oslavě ví.",false,"Klára: Annem partiden haberdar."]
 ],
 w:[
  ["Annemin gelecek cumartesi doğum günü.",["Máma má příští sobotu narozeniny."]],
  ["Altmış yaşında olacak.",["Bude jí šedesát."]],
  ["Trenle gideceğiz.",["Pojedeme vlakem."]],
  ["Biletleri ben alırım.",["Koupím lístky."]],
  ["Jakub unutacak!",["Jakub zapomene!"]],
  ["Pasta yapacağım.",["Upeču dort."]],
  ["Bir dakikan var mı?",["Máš chvilku?"]]
 ]
},
{
 day:25,
 t:"Ulaşım: tramvají, metrem, autobusem, autem, pěšky; zastávka; nastupovat / vystupovat; bilet kontrolü",
 lines:[
  ["Tomáš: Rychle, {A5}, nastupuj! Tramvaj jede!","Tomáš: Çabuk {A}, bin! Tramvay kalkıyor!"],
  ["{A}: Uf! Tramvaj je plná. Proč nejedeme metrem?","{A}: Off! Tramvay dolu. Neden metroyla gitmiyoruz?"],
  [
   "Tomáš: Na stavbu v Karlíně jedeme tramvají. Je to jenom šest zastávek.",
   "Tomáš: Karlín'deki şantiyeye tramvayla gidiyoruz. Sadece altı durak."
  ],
  ["{A}: Šest zastávek. A kde vystupujeme?","{A}: Altı durak. Peki nerede iniyoruz?"],
  [
   "Tomáš: Na zastávce Křižíkova. Potom pět minut pěšky. Pojď dozadu, tam je místo.",
   "Tomáš: Křižíkova durağında. Sonra beş dakika yürüyüş. Arkaya gel, orada yer var."
  ],
  [
   "{A}: V Torontu jezdím do práce autem. Tady auto nepotřebuju.",
   "{A}: Toronto'da işe arabayla giderim. Burada arabaya ihtiyacım yok."
  ],
  [
   "Tomáš: V Praze auto nikdo nepotřebuje. Metro, tramvaj, autobus… a v noci noční tramvaj.",
   "Tomáš: Prag'da kimsenin arabaya ihtiyacı yok. Metro, tramvay, otobüs… gece de gece tramvayı."
  ],
  ["{A}: Ty jezdíš do práce autobusem?","{A}: Sen işe otobüsle mi gidiyorsun?"],
  ["Tomáš: Autobusem a metrem. A ty běháš, že?","Tomáš: Otobüsle ve metroyla. Sen de koşuyorsun, değil mi?"],
  [
   "{A}: Ráno běhám. Do práce jezdím metrem, nebo jdu pěšky.",
   "{A}: Sabahları koşuyorum. İşe metroyla gidiyorum ya da yürüyorum."
  ],
  ["Tomáš: Pěšky z Vinohrad na Anděl? To je hodina!","Tomáš: Vinohrady'den Anděl'e yürüyerek mi? Bir saat!"],
  ["{A}: Ano. Dobrý trénink!","{A}: Evet. İyi antrenman!"],
  [
   "Tomáš: Hm… Pozor. Ten pán s odznakem… To je revizor! Kontrola jízdenek!",
   "Tomáš: Hım… Dikkat. Şu rozetli bey… Kontrolör! Bilet kontrolü!"
  ],
  ["{A}: Já mám jízdenku v aplikaci. A ty?","{A}: Benim biletim uygulamada. Ya seninki?"],
  [
   "Tomáš: Já mám papírovou jízdenku. Tady je… Ach ne. Není označená! Označovač je tady, ale teď je pozdě.",
   "Tomáš: Benim kâğıt biletim var. İşte… Ah hayır. Damgalanmamış! Damgalama makinesi burada ama artık çok geç."
  ],
  ["{A}: Není označená? To je jako žádná jízdenka, Tomáši.","{A}: Damgalanmamış mı? Bu hiç bilet yokmuş gibi, Tomáš."],
  [
   "Tomáš: Pokuta je tisíc pět set korun. Když platím hned – osm set.",
   "Tomáš: Cezası bin beş yüz kron. Hemen ödersem sekiz yüz."
  ],
  ["{A}: Osm set korun… To je hodně kafe!","{A}: Sekiz yüz kron… Bu çok kahve eder!"],
  ["Tomáš: Dobře, dobře. Platím. Příští týden žádné kafe.","Tomáš: Tamam, tamam. Ödüyorum. Gelecek hafta kahve yok."],
  [
   "{A}: Ha ha. Uvidíme. Příští zastávka – Křižíkova. Vystupujeme!",
   "{A}: Ha ha. Göreceğiz. Sonraki durak Křižíkova. İniyoruz!"
  ]
 ],
 cq:[
  ["Kam jedou?","Nereye gidiyorlar?",["na stavbu v Karlíně","Na stavbu.","Jedou na stavbu v Karlíně.","Do Karlína."]],
  ["Kolik je to zastávek?","Kaç durak?",["šest zastávek","Šest.","Šest zastávek.","Je to šest zastávek."]],
  [
   "Jak jezdí {A} do práce v Torontu?",
   "{A} Toronto'da işe neyle gider?",
   ["autem","Autem.","V Torontu jezdí autem.","Jezdí autem."]
  ],
  [
   "Kde má {A} jízdenku?",
   "{A'in} bileti nerede?",
   ["v aplikaci","V aplikaci.","Má jízdenku v aplikaci.","V telefonu."]
  ],
  ["Co je špatně s jízdenkou Tomáše?","Tomáš'ın biletindeki sorun ne?",["Není označená.","Jízdenka není označená."]]
 ],
 tf:[
  [
   "Tomáš: Na zastávce Křižíkova. Potom pět minut pěšky. Pojď dozadu, tam je místo.",
   true,
   "Tomáš: Křižíkova durağında. Sonra beş dakika yürüyüş. Arkaya gel, orada yer var."
  ],
  ["Tomáš: Vystupujeme na Andělu.",false,"Tomáš: Anděl'de iniyoruz."],
  ["{A}: Osm set korun… To je hodně kafe!",true,"{A}: Sekiz yüz kron… Bu çok kahve eder!"],
  ["Tomáš: Moje jízdenka je označená.",false,"Tomáš: Biletim damgalı."]
 ],
 w:[
  ["Tramvayla gidiyoruz.",["Jedeme tramvají."]],
  ["Nerede iniyoruz?",["Kde vystupujeme?"]],
  ["Burada arabaya ihtiyacım yok.",["Tady auto nepotřebuju.","Tady auto nepotřebuji."]],
  ["Biletim uygulamada.",["Mám jízdenku v aplikaci."]],
  ["Sonraki durak Křižíkova.",["Příští zastávka Křižíkova."]],
  ["Otobüsle gidiyorum.",["Jedu autobusem."]],
  ["Ceza bin beş yüz kron.",["Pokuta je tisíc pět set korun."]]
 ]
},
{
 day:26,
 t:"Geçmiş zaman: byl / byla jsem, jel / jela, dělal / dělala; jeli jsme, tančili jsme; vlak mi ujel",
 lines:[
  [
   "Petr: Dobrý večer! Dnes je pondělí. Co jste {g:dělala|dělal} o víkendu, {g:paní|pane} {A5}?",
   "Petr: İyi akşamlar! Bugün pazartesi. Hafta sonu ne yaptınız, {A} {g:Hanım|Bey}?"
  ],
  [
   "{A}: O víkendu {g:jsem byla|jsem byl} v Brně. Máma Kláry a Jakuba měla narozeniny. Šedesát!",
   "{A}: Hafta sonu Brno'daydım. Klára ile Jakub'un annesinin doğum günüydü. Altmış!"
  ],
  ["Petr: Šedesát! A jak jste {g:jela|jel}? Vlakem?","Petr: Altmış! Nasıl gittiniz? Trenle mi?"],
  ["{A}: Ano, jeli jsme vlakem z hlavního nádraží. S Jakubem.","{A}: Evet, ana gardan trenle gittik. Jakub'la."],
  ["Petr: A jaká byla oslava?","Petr: Parti nasıldı?"],
  [
   "{A}: Fantastická! Na zahradě bylo třicet hostů: rodina, sousedé, kamarádi…",
   "{A}: Harika! Bahçede otuz misafir vardı: aile, komşular, arkadaşlar…"
  ],
  ["Petr: A co jste jedli?","Petr: Ne yediniz?"],
  [
   "{A}: Řízky, bramborový salát a čokoládový dort. Klára ho upekla.",
   "{A}: Şnitzel, patates salatası ve çikolatalı pasta. Pastayı Klára yaptı."
  ],
  ["Petr: A máma? Byla překvapená?","Petr: Ya anne? Şaşırdı mı?"],
  [
   "{A}: Velmi! Plakala a smála se. Potom sfoukla svíčky a všichni zpívali.",
   "{A}: Çok! Hem ağladı hem güldü. Sonra mumları üfledi ve herkes şarkı söyledi."
  ],
  ["Petr: A Jakub? Nezapomněl?","Petr: Ya Jakub? Unutmadı mı?"],
  [
   "{A}: Zapomněl! Klára mu poslala tři zprávy… a Jakub zapomněl dárek ve vlaku!",
   "{A}: Unuttu! Klára ona üç mesaj gönderdi… ve Jakub hediyeyi trende unuttu!"
  ],
  ["Petr: Ha ha! Typický Jakub. A dárek?","Petr: Ha ha! Tam Jakub. Peki hediye?"],
  [
   "{A}: Dárek našel průvodčí. Máma ho dostane poštou. Ale na oslavě byla šťastná!",
   "{A}: Hediyeyi kondüktör buldu. Anne onu postayla alacak. Ama partide çok mutluydu!"
  ],
  ["Petr: A potom?","Petr: Sonra?"],
  ["{A}: Potom jsme tančili. Domů jsme přijeli v noci.","{A}: Sonra dans ettik. Eve gece geldik."],
  [
   "Petr: Výborně. A já? V sobotu jsem jel na kole na Karlštejn.",
   "Petr: Harika. Ya ben? Cumartesi bisikletle Karlštejn'e gittim."
  ],
  ["{A}: Na Karlštejn? Na kole? To je daleko!","{A}: Karlštejn'e mi? Bisikletle mi? Çok uzak!"],
  [
   "Petr: Čtyřicet kilometrů. Ráno svítilo slunce. Bylo krásně!",
   "Petr: Kırk kilometre. Sabah güneş parlıyordu. Hava çok güzeldi!"
  ],
  ["{A}: A potom pršelo, že?","{A}: Sonra da yağmur yağdı, değil mi?"],
  [
   "Petr: Ano. Pršelo celý den. Neměl jsem deštník ani pláštěnku. Zmokl jsem.",
   "Petr: Evet. Bütün gün yağdı. Ne şemsiyem vardı ne yağmurluğum. Sırılsıklam oldum."
  ],
  ["{A}: Jako vždycky! A viděl jste hrad?","{A}: Her zamanki gibi! Kaleyi gördünüz mü?"],
  [
   "Petr: Viděl. Karlštejn je malá vesnice a nahoře je hrad – nádherný! Ale vlak zpátky mi ujel.",
   "Petr: Gördüm. Karlštejn küçük bir köy, yukarıda da kale var, muhteşem! Ama dönüş trenini kaçırdım."
  ],
  ["{A}: Tak jste jel zpátky na kole? V dešti?","{A}: Yani geri bisikletle mi döndünüz? Yağmurda?"],
  [
   "Petr: Ano. Perfektní víkend! A teď úkol: příští pondělí je finále. Moje Praha – pět minut česky!",
   "Petr: Evet. Mükemmel bir hafta sonu! Şimdi ödev: gelecek pazartesi final. Benim Prag'ım, beş dakika Çekçe!"
  ],
  ["{A}: Pět minut… Už se trochu bojím!","{A}: Beş dakika… Şimdiden biraz korkuyorum!"]
 ],
 cq:[
  [
   "Kde {g:byla|byl} {A} o víkendu?",
   "{A} hafta sonu neredeydi?",
   ["v Brně","V Brně.","O víkendu {g:byla|byl} v Brně.","{g:Byla|Byl} v Brně."]
  ],
  [
   "Co jedli na oslavě?",
   "Partide ne yediler?",
   [
    "řízky, bramborový salát a dort",
    "Řízky a salát.",
    "Řízky, bramborový salát a čokoládový dort.",
    "Jedli řízky, bramborový salát a dort."
   ]
  ],
  ["Kdo našel dárek?","Hediyeyi kim buldu?",["průvodčí","Průvodčí.","Dárek našel průvodčí."]],
  [
   "Kam jel Petr v sobotu?",
   "Petr cumartesi nereye gitti?",
   ["na Karlštejn","Na Karlštejn.","Petr jel na Karlštejn.","Jel na kole na Karlštejn."]
  ],
  [
   "Proč jel Petr zpátky na kole?",
   "Petr neden bisikletle döndü?",
   ["Vlak mu ujel.","Protože mu ujel vlak.","Ujel mu vlak."]
  ]
 ],
 tf:[
  [
   "{A}: Řízky, bramborový salát a čokoládový dort. Klára ho upekla.",
   true,
   "{A}: Şnitzel, patates salatası ve çikolatalı pasta. Pastayı Klára yaptı."
  ],
  ["{A}: Jeli jsme autem.",false,"{A}: Arabayla gittik."],
  [
   "Petr: Čtyřicet kilometrů. Ráno svítilo slunce. Bylo krásně!",
   true,
   "Petr: Kırk kilometre. Sabah güneş parlıyordu. Hava çok güzeldi!"
  ],
  ["Petr: V sobotu bylo krásně celý den.",false,"Petr: Cumartesi bütün gün hava güzeldi."]
 ],
 w:[
  ["Hafta sonu Brno'daydım.",["O víkendu {g:jsem byla|jsem byl} v Brně."]],
  ["Trenle gittik.",["Jeli jsme vlakem."]],
  ["Anne çok şaşırdı.",["Máma byla velmi překvapená."]],
  ["Şemsiyem yoktu.",["{g:Neměla|Neměl} jsem deštník."]],
  ["Treni kaçırdım.",["Vlak mi ujel."]],
  ["Dün evdeydim.",["Včera {g:jsem byla|jsem byl} doma."]],
  ["Dans ettik.",["Tančili jsme."]],
  ["Ne yediniz?",["Co jste jedli?"]]
 ]
},
{
 day:27,
 t:"koruna / koruny / korun; hesap: zvlášť, nebo dohromady?; spropitné",
 lines:[
  [
   "Tomáš: Tak, tohle je moje hospoda. Dvě velká točená, prosím!",
   "Tomáš: İşte benim birahanem. İki büyük fıçı bira, lütfen!"
  ],
  ["{A}: Tomáši, kolik stojí pivo?","{A}: Tomáš, bira ne kadar?"],
  [
   "Tomáš: Velké pivo – padesát devět korun. Malé – čtyřicet dva.",
   "Tomáš: Büyük bira elli dokuz kron. Küçük kırk iki."
  ],
  ["{A}: Padesát devět korun? V Torontu je pivo dražší.","{A}: Elli dokuz kron mu? Toronto'da bira daha pahalı."],
  ["Tomáš: A v Ostravě je levnější. A lepší! Ostravar!","Tomáš: Ostrava'da da daha ucuz. Ve daha iyi! Ostravar!"],
  [
   "{A}: Ha ha. Ty a Ostrava… Podívej, číšník dělá čárky na tácek. Proč?",
   "{A}: Ha ha. Sen ve Ostrava… Baksana, garson altlığa çizgi çiziyor. Neden?"
  ],
  [
   "Tomáš: Jedna čárka – jedno pivo. Na konci číšník spočítá čárky a zaplatíme.",
   "Tomáš: Bir çizgi, bir bira. Sonunda garson çizgileri sayar, biz de öderiz."
  ],
  [
   "{A}: Žádný papír, jenom tácek a tužka? To je chytré!",
   "{A}: Hiç kâğıt yok, sadece altlık ve kalem mi? Çok akıllıca!"
  ],
  ["Tomáš: Česká hospoda! Na zdraví!","Tomáš: Çek birahanesi! Şerefe!"],
  ["{A}: Na zdraví! Mám hlad. Co je tady dobré?","{A}: Şerefe! Acıktım. Burada ne güzel?"],
  ["Tomáš: Utopenec, nebo nakládaný hermelín.","Tomáš: Utopenec ya da turşu hermelín peyniri."],
  ["{A}: Utopenec? Co to je?","{A}: Utopenec mi? O ne?"],
  ["Tomáš: Klobása v octě s cibulí. Je to výborné!","Tomáš: Sirkede soğanlı sucuk. Çok lezzetli!"],
  ["{A}: Hm… Ne, děkuju. Dám si hermelín.","{A}: Hım… Hayır, teşekkürler. Hermelín alayım."],
  ["Tomáš: Ještě jedno, prosím!","Tomáš: Bir tane daha, lütfen!"],
  ["{A}: Tomáši, to je třetí pivo!","{A}: Tomáš, bu üçüncü bira!"],
  ["Tomáš: Pivo je jako kafe. Tři – ano, čtyři – ne!","Tomáš: Bira kahve gibidir. Üç evet, dört hayır!"],
  ["{A}: Jako u pana Dvořáka! Tak zaplatíme?","{A}: Bay Dvořák'taki gibi! Ödeyelim mi?"],
  ["Tomáš: Platíme zvlášť, nebo dohromady?","Tomáš: Ayrı mı ödüyoruz, birlikte mi?"],
  ["{A}: Dohromady. Dnes zvu já!","{A}: Birlikte. Bugün benden!"],
  [
   "Tomáš: Opravdu? Tak: pět piv a dva hermelíny – čtyři sta dvacet pět korun.",
   "Tomáš: Gerçekten mi? O zaman: beş bira ve iki hermelín, dört yüz yirmi beş kron."
  ],
  ["{A}: Pět piv?! Já mám jenom dvě!","{A}: Beş bira mı?! Ben sadece iki içtim!"],
  [
   "Tomáš: Čárky nelžou! Ha ha. A spropitné – deset procent.",
   "Tomáš: Çizgiler yalan söylemez! Ha ha. Bir de bahşiş, yüzde on."
  ],
  [
   "{A}: Jedna koruna, dvě koruny, pět korun… České koruny jsou těžké!",
   "{A}: Bir kron, iki kron, beş kron… Çek kronu zor!"
  ]
 ],
 cq:[
  [
   "Kolik stojí velké pivo?",
   "Büyük bira ne kadar?",
   ["padesát devět korun","Padesát devět korun.","Velké pivo stojí padesát devět korun.","59 korun"]
  ],
  [
   "Proč dělá číšník čárky na tácek?",
   "Garson neden altlığa çizgi çiziyor?",
   ["Jedna čárka – jedno pivo.","Čárka je jedno pivo.","Protože jedna čárka je jedno pivo."]
  ],
  [
   "Co je utopenec?",
   "Utopenec nedir?",
   ["klobása v octě s cibulí","Klobása v octě.","Utopenec je klobása v octě s cibulí."]
  ],
  ["Co jí {A}?","{A} ne yiyor?",["nakládaný hermelín","Hermelín.","Nakládaný hermelín.","Jí hermelín."]],
  ["Kdo platí účet?","Hesabı kim ödüyor?",["{A}","{A}.","Platí {A}.","Dohromady platí {A}."]]
 ],
 tf:[
  [
   "Tomáš: Jedna čárka – jedno pivo. Na konci číšník spočítá čárky a zaplatíme.",
   true,
   "Tomáš: Bir çizgi, bir bira. Sonunda garson çizgileri sayar, biz de öderiz."
  ],
  ["Tomáš: Malé pivo stojí padesát devět korun.",false,"Tomáš: Küçük bira elli dokuz kron."],
  ["Tomáš: Pivo je jako kafe. Tři – ano, čtyři – ne!",true,"Tomáš: Bira kahve gibidir. Üç evet, dört hayır!"],
  ["{A}: Platíme zvlášť.",false,"{A}: Ayrı ödüyoruz."]
 ],
 w:[
  ["İki büyük fıçı bira, lütfen!",["Dvě velká točená, prosím!"]],
  ["Şerefe!",["Na zdraví!"]],
  ["Ayrı mı ödüyoruz, birlikte mi?",["Platíme zvlášť, nebo dohromady?"]],
  ["Bugün benden!",["Dnes zvu já!"]],
  ["Bir tane daha, lütfen!",["Ještě jedno, prosím!"]],
  ["Bira ne kadar?",["Kolik stojí pivo?"]],
  ["Bahşiş yüzde on.",["Spropitné je deset procent."]]
 ]
},
{
 day:28,
 t:"Kibar dil (posaďte se, dáte si…?, vám); üç zaman bir arada: byli jsme · je · bude, začne",
 lines:[
  [
   "{A}: Dobrý den. Vítejte v ateliéru. Posaďte se, prosím.",
   "{A}: İyi günler. Ofisimize hoş geldiniz. Oturun, lütfen."
  ],
  [
   "Klientka: Dobrý den. Děkuji. Pan Dvořák říká, že projekt dnes prezentujete vy.",
   "Müşteri: İyi günler. Teşekkür ederim. Bay Dvořák projeyi bugün sizin sunacağınızı söylüyor."
  ],
  [
   "{A}: Ano. Je to můj první projekt v Praze. Dáte si kávu, nebo čaj?",
   "{A}: Evet. Prag'daki ilk projem. Kahve mi alırsınız, çay mı?"
  ],
  [
   "Klientka: Kávu, prosím. Tak – co budeme stavět v Karlíně?",
   "Müşteri: Kahve, lütfen. Evet, Karlín'de ne inşa edeceğiz?"
  ],
  ["{A}: Tady je maketa. Je to bytový dům u řeky.","{A}: İşte maket. Nehir kenarında bir apartman."],
  ["Klientka: Kolik bytů tam bude?","Müşteri: Kaç daire olacak?"],
  [
   "{A}: Dvacet čtyři bytů. Malé byty pro jednoho a velké byty pro rodiny.",
   "{A}: Yirmi dört daire. Tek kişilik küçük daireler ve aileler için büyük daireler."
  ],
  ["Klientka: A zahrada? Lidé v Karlíně chtějí zeleň.","Müşteri: Ya bahçe? Karlín'de insanlar yeşillik istiyor."],
  ["{A}: Na střeše bude zahrada. A dole bude kavárna.","{A}: Çatıda bir bahçe olacak. Aşağıda da bir kafe."],
  [
   "Klientka: Zahrada na střeše! To je krásný nápad. A parkování?",
   "Müşteri: Çatıda bahçe! Çok güzel bir fikir. Ya otopark?"
  ],
  [
   "{A}: Parkování je v garáži pod domem. A kola jsou vedle vchodu.",
   "{A}: Otopark binanın altındaki garajda. Bisikletler de girişin yanında."
  ],
  [
   "Klientka: Výborně. Ale na pozemku je stará továrna, že?",
   "Müşteri: Harika. Ama arsada eski bir fabrika var, değil mi?"
  ],
  [
   "{A}: Ano. Minulý měsíc jsme byli na stavbě a viděli jsme ji. Ta továrna zůstane.",
   "{A}: Evet. Geçen ay şantiyedeydik ve onu gördük. O fabrika kalacak."
  ],
  ["Klientka: Zůstane? Proč?","Müşteri: Kalacak mı? Neden?"],
  [
   "{A}: Karlín je historický. Stará cihlová továrna a nové byty – to je Karlín.",
   "{A}: Karlín tarihî bir semt. Eski tuğla fabrika ve yeni daireler: işte Karlín bu."
  ],
  ["Klientka: Rozumím. A kdy bude dům hotový?","Müşteri: Anlıyorum. Bina ne zaman hazır olacak?"],
  [
   "{A}: Stavba začne na jaře. Hotové to bude za dva roky.",
   "{A}: İnşaat ilkbaharda başlayacak. İki yıl sonra hazır olacak."
  ],
  ["Klientka: A kolik to bude stát?","Müşteri: Peki maliyeti ne olacak?"],
  [
   "{A}: Rozpočet je tady, v tabulce. Pan Dvořák vám ho vysvětlí.",
   "{A}: Bütçe burada, tabloda. Bay Dvořák size açıklayacak."
  ],
  [
   "Klientka: Dobře. Mluvíte česky velmi dobře. Jak dlouho jste v Praze?",
   "Müşteri: Peki. Çok iyi Çekçe konuşuyorsunuz. Ne zamandır Prag'dasınız?"
  ],
  ["{A}: Jenom měsíc. Učím se každý den.","{A}: Sadece bir aydır. Her gün çalışıyorum."],
  [
   "Klientka: Jenom měsíc? To je výborné. A projekt je výborný taky.",
   "Müşteri: Sadece bir ay mı? Harika. Proje de harika."
  ],
  ["{A}: Děkuji. Těším se na spolupráci.","{A}: Teşekkür ederim. İş birliğimizi dört gözle bekliyorum."],
  ["Klientka: Já taky. Na shledanou!","Müşteri: Ben de. Hoşça kalın!"]
 ],
 cq:[
  [
   "Co je to maketa?",
   "Maket ne?",
   ["bytový dům u řeky","Bytový dům.","Je to bytový dům u řeky.","Maketa je bytový dům u řeky."]
  ],
  ["Kolik bytů tam bude?","Kaç daire olacak?",["dvacet čtyři","Dvacet čtyři.","Dvacet čtyři bytů.","24 bytů"]],
  ["Kde bude zahrada?","Bahçe nerede olacak?",["na střeše","Na střeše.","Zahrada bude na střeše."]],
  ["Co bude se starou továrnou?","Eski fabrikaya ne olacak?",["Zůstane.","Továrna zůstane.","Stará továrna zůstane."]],
  ["Kdy bude dům hotový?","Bina ne zaman hazır olacak?",["za dva roky","Za dva roky.","Dům bude hotový za dva roky."]]
 ],
 tf:[
  ["{A}: Tady je maketa. Je to bytový dům u řeky.",true,"{A}: İşte maket. Nehir kenarında bir apartman."],
  ["{A}: Zahrada bude pod domem.",false,"{A}: Bahçe binanın altında olacak."],
  ["{A}: Jenom měsíc. Učím se každý den.",true,"{A}: Sadece bir aydır. Her gün çalışıyorum."],
  ["{A}: Stará továrna nezůstane.",false,"{A}: Eski fabrika kalmayacak."]
 ],
 w:[
  ["Oturun, lütfen.",["Posaďte se, prosím."]],
  ["Çatıda bir bahçe olacak.",["Na střeše bude zahrada."]],
  ["İnşaat ilkbaharda başlayacak.",["Stavba začne na jaře."]],
  ["Bütçe tabloda.",["Rozpočet je v tabulce."]],
  ["İş birliğimizi dört gözle bekliyorum.",["Těším se na spolupráci."]],
  ["Ne zamandır Prag'dasınız?",["Jak dlouho jste v Praze?"]],
  ["Geçen ay şantiyedeydik.",["Minulý měsíc jsme byli na stavbě."]]
 ]
},
{
 day:29,
 t:"líbí se mi / nelíbí se mi; Co se vám líbí?; ilk ayın tekrarı",
 lines:[
  [
   "Petr: Výborně! Děkuji, {g:paní|pane} {A5}. To byla krásná prezentace.",
   "Petr: Harika! Teşekkürler, {A} {g:Hanım|Bey}. Çok güzel bir sunumdu."
  ],
  ["{A}: Opravdu? {g:Byla|Byl} jsem nervózní…","{A}: Gerçekten mi? Çok heyecanlıydım…"],
  ["Petr: {g:Mluvila|Mluvil} jste pět minut česky. Bez papíru!","Petr: Beş dakika Çekçe konuştunuz. Kâğıtsız!"],
  ["{A}: Bez papíru… ale s velkou trémou!","{A}: Kâğıtsız… ama büyük bir sahne heyecanıyla!"],
  ["Petr: Co se vám v Praze líbí nejvíc?","Petr: Prag'da en çok neyi seviyorsunuz?"],
  [
   "{A}: Líbí se mi Vltava a staré domy. A lidé: sousedka, kolegové… a vy, pane učiteli.",
   "{A}: Vltava'yı ve eski evleri seviyorum. Bir de insanları: komşum, iş arkadaşlarım… ve siz, öğretmenim."
  ],
  ["Petr: A co se vám nelíbí?","Petr: Peki neyi sevmiyorsunuz?"],
  ["{A}: Nelíbí se mi tramvaj dvacet dva. Vždycky má zpoždění!","{A}: 22 numaralı tramvayı sevmiyorum. Hep rötarlı!"],
  [
   "Petr: Ha ha. To je pravda. A mně se líbí déšť… a moji studenti!",
   "Petr: Ha ha. Bu doğru. Ben de yağmuru seviyorum… ve öğrencilerimi!"
  ],
  ["{A}: Podívejte – paní Nováková je tady taky. S bábovkou!","{A}: Bakın, Nováková Hanım da burada. Elinde bábovka!"],
  ["Petr: Vaše sousedka! Opravila vám nějaké chyby?","Petr: Komşunuz! Size hata düzeltti mi?"],
  ["{A}: Dvě chyby. Jenom dvě!","{A}: İki hata. Sadece iki!"],
  ["Petr: Jenom dvě chyby za pět minut? To je úspěch!","Petr: Beş dakikada sadece iki hata mı? Bu bir başarı!"],
  ["{A}: A Bobík? Pozor – Bobík má váš rohlík!","{A}: Ya Bobík? Dikkat, Bobík sizin rohlík'inizi kaptı!"],
  [
   "Petr: To nic. Bobík má rohlík, já mám bábovku. Perfektní!",
   "Petr: Önemli değil. Bobík'te rohlík, bende bábovka. Mükemmel!"
  ],
  [
   "{A}: Před měsícem jsem {g:nerozuměla|nerozuměl} nic. A dnes…",
   "{A}: Bir ay önce hiçbir şey anlamıyordum. Ve bugün…"
  ],
  [
   "Petr: A dnes mluvíte o Praze pět minut. Gratuluju! Tady je diplom a slovník.",
   "Petr: Bugün Prag hakkında beş dakika konuşuyorsunuz. Tebrikler! İşte diplomanız ve bir sözlük."
  ],
  ["{A}: Slovník! Ten potřebuju. Děkuju!","{A}: Sözlük! Buna ihtiyacım var. Teşekkürler!"],
  ["Petr: Jsem na vás hrdý. A co teď?","Petr: Sizinle gurur duyuyorum. Peki şimdi ne olacak?"],
  [
   "{A}: Příští měsíc přijede moje máma z Kanady. Ukážu jí Prahu. A budu se učit dál.",
   "{A}: Gelecek ay annem Kanada'dan gelecek. Ona Prag'ı göstereceğim. Ve öğrenmeye devam edeceğim."
  ],
  ["Petr: Přesně tak. Nový měsíc, nová čeština!","Petr: Aynen öyle. Yeni ay, yeni Çekçe!"],
  ["{A}: Na tenhle kurz nikdy nezapomenu.","{A}: Bu kursu hiç unutmayacağım."]
 ],
 cq:[
  [
   "Co {g:měla|měl} {A} na prezentaci?",
   "{A} sunum sırasında ne hissetti?",
   ["trému","Trému.","{g:Měla|Měl} trému.","{g:Byla|Byl} nervózní."]
  ],
  [
   "Co má {A} v Praze {g:ráda|rád}?",
   "{A} Prag'da neyi seviyor?",
   ["Vltavu a staré domy","Vltavu a staré domy.","Má {g:ráda|rád} Vltavu a staré domy.","Vltavu, staré domy a lidi."]
  ],
  [
   "Kolik chyb opravila paní Nováková?",
   "Nováková Hanım kaç hata düzeltti?",
   ["dvě","Dvě.","Dvě chyby.","Opravila dvě chyby."]
  ],
  [
   "Co dělá Bobík?",
   "Bobík ne yapıyor?",
   ["Má rohlík pana učitele.","Má rohlík.","Bobík má rohlík pana učitele.","Bobík má rohlík."]
  ],
  [
   "Co dostane {A} od Petra?",
   "Petr {A'e} ne veriyor?",
   ["diplom a slovník","Diplom a slovník.","Dostane diplom a slovník.","Diplom."]
  ]
 ],
 tf:[
  ["{A}: Bez papíru… ale s velkou trémou!",true,"{A}: Kâğıtsız… ama büyük bir sahne heyecanıyla!"],
  ["{A}: Líbí se mi tramvaj dvacet dva.",false,"{A}: 22 numaralı tramvayı seviyorum."],
  ["{A}: Slovník! Ten potřebuju. Děkuju!",true,"{A}: Sözlük! Buna ihtiyacım var. Teşekkürler!"],
  ["Petr: Paní Nováková opravila deset chyb.",false,"Petr: Nováková Hanım on hata düzeltti."]
 ],
 w:[
  ["Prag'da en çok neyi seviyorsunuz?",["Co se vám v Praze líbí nejvíc?"]],
  ["Vltava'yı seviyorum.",["Líbí se mi Vltava."]],
  ["Bu doğru.",["To je pravda."]],
  ["Tebrikler!",["Gratuluju!","Gratuluji!"]],
  ["Bu kursu hiç unutmayacağım.",["Na tenhle kurz nikdy nezapomenu."]],
  ["Prag'ı seviyorum.",["Líbí se mi Praha."]],
  ["Bir ay önce hiçbir şey anlamıyordum.",["Před měsícem jsem {g:nerozuměla|nerozuměl} nic."]]
 ]
}
];
/* ders adları (17-akis.js: KURS.dersAd); İngilizceleri 05-en-dersler.js'de UI_DIL.en'e eklenir */
const DERS_AD={
1:"Yeni komşu",
2:"Kafede",
3:"Bakkalda",
4:"Yeni ev",
5:"Ofiste",
6:"Metro",
7:"Ana garda",
8:"Cumartesi Náplavka'da",
9:"Spor salonunda",
10:"Seramik",
11:"Haftanın hava durumu",
12:"İlk ders",
13:"Galeride",
14:"Aile fotoğrafları",
15:"Arada",
16:"Saat onda toplantı",
17:"Ulusal Tiyatro'da",
18:"Lucerna Sineması",
19:"Cumartesi sabahı",
20:"Ulusal Müze'de",
21:"Bisikletle Troja'ya",
22:"Doktorda",
23:"Form",
24:"Doğum günü",
25:"Tramvayla Karlín'e",
26:"Hafta sonu ne yaptınız?",
27:"Birahanede",
28:"Müşteriye sunum",
29:"Benim Prag'ım"
};
