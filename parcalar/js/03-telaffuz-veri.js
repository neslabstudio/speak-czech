const PSETS = [
/* Söyle: p: [Çekçe, okunuş (boş: ekran okunus() ile üretir), Türkçe]. scripts/donustur.rb ile icerik/mufredat.json'dan üretildi; elle düzenleme. */
{
 day:1,
 t:"Selamlaşma ve tanışma: Odkud jste? Co děláte? Bydlím… Pracuji…",
 p:[
  ["těší mě","","memnun oldum"],
  ["co děláte?","","ne yapıyorsunuz? ne iş yapıyorsunuz?"],
  ["architekt","","mimar"],
  ["mluvíte česky?","","Çekçe konuşuyor musunuz?"],
  ["trochu","","biraz"],
  ["učitel","","öğretmen"],
  ["děkuji","","teşekkür ederim"],
  ["promiňte","","affedersiniz"],
  ["Těší mě. Dobrý den, Bobíku!","","Memnun oldum. İyi günler Bobík!"],
  ["Ano, každé ráno. V Riegrových sadech.","","Evet, her sabah. Riegrovy sady'de."],
  ["Trochu. Promiňte, nerozumím všechno.","","Biraz. Affedersiniz, her şeyi anlamıyorum."],
  ["Učitelka? To je dobře. Děkuji!","","Öğretmen mi? Bu iyi. Teşekkürler!"]
 ]
},
{
 day:2,
 t:"-i hali (kávu, vodu); dám si, chci; s / bez; nebo",
 p:[
  ["čaj","","çay"],
  ["chtít","","istemek"],
  ["číšník","","garson"],
  ["dobře","","tamam, iyi"],
  ["lepší","","daha iyi"],
  ["ještě něco?","","başka bir şey?"],
  ["chutná vám?","","beğendiniz mi?"],
  ["účet","","hesap"],
  ["A co je to? Tady.","","Peki bu ne? Şurada."],
  ["Med! Medovník, prosím.","","Bal! Medovník, lütfen."],
  ["S mlékem, bez cukru. A čaj?","","Sütlü, şekersiz. Çay da ister misiniz?"],
  ["Voda je zdarma. Ještě něco?","","Su ücretsiz. Başka bir şey?"]
 ]
},
{
 day:3,
 t:"Sayılar 1–10, onlar ve yüzler; Kolik stojí?; mít (mám, máte), potřebovat",
 p:[
  ["tři","","üç"],
  ["čtyři","","dört"],
  ["pět","","beş"],
  ["šest","","altı"],
  ["devět","","dokuz"],
  ["třicet","","otuz"],
  ["čtyřicet","","kırk"],
  ["šedesát, sedmdesát, osmdesát, devadesát","","altmış, yetmiş, seksen, doksan"],
  ["Pivo, pivo, pivo? To je Jakub!","","Bira, bira, bira mı? Bu Jakub!"],
  ["A sýr? Kolik stojí sýr?","","Ya peynir? Peynir ne kadar?"],
  ["Dobře. Máte jablka?","","Tamam. Elmanız var mı?"],
  ["Výborně! Kilo jablek, prosím.","","Harika! Bir kilo elma, lütfen."]
 ]
},
{
 day:4,
 t:"Eşyaları tanımak: Co je to? To je… Kde je…? tady / tam, na stole, v krabici; on / ona / ono (stůl, lampa, okno)",
 p:[
  ["stůl","","masa"],
  ["židle","","sandalye"],
  ["dveře","","kapı"],
  ["gauč","","kanepe"],
  ["skříň","","dolap, gardırop"],
  ["klíče","","anahtarlar"],
  ["kuchyně","","mutfak"],
  ["ložnice","","yatak odası"],
  ["Gauč je… v kuchyni?!","","Kanepe… mutfakta mı?!"],
  ["A co je to? Obraz?","","Peki bu ne? Tablo mu?"],
  ["Ty máš gauč. V kuchyni!","","Senin kanepen var. Mutfakta!"],
  ["V lednici?! A kde je mléko?","","Buzdolabında mı?! Peki süt nerede?"]
 ]
},
{
 day:5,
 t:"být (jsem, jsi, je…) ve şahıs zamirleri; ty / vy",
 p:[
  ["šéf","","şef, patron"],
  ["stůl","","masa"],
  ["číslo","","numara, sayı"],
  ["přísný","","sert, katı"],
  ["přítel","","arkadaş; burada: ev arkadaşı"],
  ["já","","ben"],
  ["ty","","sen"],
  ["on","","o"],
  ["Ano, já jsem {A}. Dobré ráno!","","Evet, ben {A}. Günaydın!"],
  ["Děkuji! Vy jste z Prahy?","","Teşekkürler! Siz Praglı mısınız?"],
  ["Jsem z Kanady, z Toronta.","","Kanadalıyım, Toronto'dan."],
  ["A kdo je to? Tam.","","Peki bu kim? Şurada."]
 ]
},
{
 day:6,
 t:"11–19, bileşik sayılar (25, 47…), yüzler ve bin",
 p:[
  ["třináct","","on üç"],
  ["čtrnáct","","on dört"],
  ["šestnáct","","on altı"],
  ["měsíc","","ay"],
  ["přestup","","aktarma"],
  ["koláč","","koláč"],
  ["jedenáct","","on bir"],
  ["dvanáct","","on iki"],
  ["Kolik stojí jízdenka?","","Bilet ne kadar?"],
  ["A tohle? Sto dvacet korun?","","Ya bu? Yüz yirmi kron mu?"],
  ["A jízdenka na měsíc?","","Peki aylık bilet?"],
  ["Tři tisíce! Dnes devadesát minut, prosím.","","Üç bin! Bugün doksan dakikalık, lütfen."]
 ]
},
{
 day:7,
 t:"Jak se máš?; olumsuzluk ne- (nemám, nejím, není); kdy, proč, protože",
 p:[
  ["mám se dobře","","iyiyim"],
  ["špatně","","kötü"],
  ["proč?","","neden?"],
  ["protože","","çünkü"],
  ["zpoždění","","rötar, gecikme"],
  ["rychle","","hızlı"],
  ["kočka","","kedi"],
  ["vždycky","","her zaman, hep"],
  ["Pomalu, prosím! Nerozumím.","","Yavaş, lütfen! Anlamıyorum."],
  ["Micka je krásná!","","Micka çok güzel!"],
  ["Jakub je doma. Nevím proč.","","Jakub evde. Neden bilmiyorum."],
  ["Pivo, sýr a klobása.","","Bira, peynir ve sucuk."]
 ]
},
{
 day:8,
 t:"mít rád / ráda; \"to je drahé / dobré\"; a, ale, nebo",
 p:[
  ["farmářský trh","","çiftçi pazarı"],
  ["řeka","","nehir"],
  ["říká","","diyor"],
  ["prší","","yağmur yağıyor"],
  ["každý den","","her gün"],
  ["učitel","","öğretmen"],
  ["učit","","öğretmek"],
  ["čeština","","Çekçe"],
  ["Krásné! A řeka… Vltava!","","Ne güzel! Ve nehir… Vltava!"],
  ["Dvě stě? To je drahé!","","İki yüz mü? Bu pahalı!"],
  ["Ty máš vždycky hlad!","","Sen hep açsın!"],
  ["A co dělá Petr?","","Peki Petr ne iş yapıyor?"]
 ]
},
{
 day:9,
 t:"Vücut: hlava, ruce, nohy, záda, břicho; chodím, cvičím; mám rád / nemám rád",
 p:[
  ["měsíční permanentka","","aylık üyelik kartı"],
  ["chodit","","gitmek"],
  ["často","","sık sık"],
  ["každý den","","her gün"],
  ["cvičit","","egzersiz yapmak, çalışmak"],
  ["běžet","","koşmak"],
  ["činky","","dambıl, ağırlıklar"],
  ["břicho","","karın"],
  ["Krásné! Kolik stojí vstup?","","Çok güzel! Giriş ne kadar?"],
  ["A vy chodíte často?","","Siz sık gelir misiniz?"],
  ["Kafe? V posilovně?","","Kahve mi? Spor salonunda mı?"],
  ["Dnes v sedm. Nahoře.","","Bugün yedide. Yukarıda."]
 ]
},
{
 day:10,
 t:"Renkler (modrý, zelený, žlutý, bílý); dělám, chci; za dva týdny",
 p:[
  ["každou sobotu","","her cumartesi"],
  ["obchod","","dükkân"],
  ["vnučka","","kız torun"],
  ["nejdřív","","önce"],
  ["žlutý","","sarı"],
  ["trpělivost","","sabır"],
  ["keramika","","seramik"],
  ["dílna","","atölye"],
  ["Koule… a potom?","","Top… sonra?"],
  ["Modrá. Jako Vltava.","","Mavi. Vltava gibi."],
  ["Za dva týdny? Tak dlouho!","","İki hafta mı? O kadar uzun!"],
  ["Potom hrnek, nebo miska. Pomalu!","","Sonra kupa ya da kâse. Yavaş!"]
 ]
},
{
 day:11,
 t:"Haftanın günleri (v pondělí, ve středu…); hava: prší, sněží, fouká vítr, svítí slunce, je zima / teplo; mevsimler",
 p:[
  ["počasí","","hava"],
  ["jaké je počasí?","","hava nasıl?"],
  ["pondělí, úterý, středa, čtvrtek","","pazartesi, salı, çarşamba, perşembe"],
  ["pátek, sobota, neděle","","cuma, cumartesi, pazar"],
  ["je krásně","","hava çok güzel"],
  ["stupeň","","derece"],
  ["březen, duben","","mart, nisan"],
  ["příští","","gelecek"],
  ["Moment… V pondělí prší.","","Bir saniye… Pazartesi yağmur yağıyor."],
  ["A v Torontu je minus deset!","","Toronto'da da eksi on!"],
  ["Kdy je tady jaro?","","Burada ilkbahar ne zaman?"],
  ["Tak, nový týden. Jaké je počasí?","","Evet, yeni hafta. Hava nasıl?"]
 ]
},
{
 day:12,
 t:"Şimdiki zaman: -ám / -ím / -u (dělám, chodím, čtu); ne yaparsınız?",
 p:[
  ["pane učiteli!","","öğretmenim!"],
  ["dělat","","yapmak"],
  ["chodit","","gitmek"],
  ["číst","","okumak"],
  ["poslouchat","","dinlemek"],
  ["vidět","","görmek"],
  ["volný čas","","boş zaman"],
  ["když","","-ınca, -dığında"],
  ["Dobrý večer, pane učiteli!","","İyi akşamlar öğretmenim!"],
  ["Na kytaru? A zpíváte?","","Gitar mı? Şarkı da söyler misiniz?"],
  ["Kultura každý den?","","Her gün kültür mü?"],
  ["Dobře. Galerie, koncert, divadlo… Jdu!","","Tamam. Galeri, konser, tiyatro… Gidiyorum!"]
 ]
},
{
 day:13,
 t:"Cinsiyet: ten / ta / to; sıfat uyumu (velký, velká, velké); jaký? · tykání",
 p:[
  ["umění","","sanat"],
  ["socha","","heykel"],
  ["červený","","kırmızı"],
  ["žlutý","","sarı"],
  ["poslouchej","","baksana, dinle"],
  ["můžeme si tykat?","","senli benli konuşalım mı?"],
  ["příště","","bir dahaki sefere"],
  ["galerie","","galeri"],
  ["Ta budova je velká! Je stará?","","Bina çok büyük! Eski mi?"],
  ["{g:Ráda|Rád}! Já jsem {A}.","","Seve seve! Ben {A}."],
  ["Ta kočka je tlustá… jako Micka!","","Bu kedi şişman… Micka gibi!"],
  ["To je hudba! Barvy jako hudba.","","Bu müzik! Müzik gibi renkler."]
 ]
},
{
 day:14,
 t:"Aile; iyelik: můj, tvůj, jeho, její, náš · tykání",
 p:[
  ["dítě","","çocuk"],
  ["můžeme si tykat?","","senli benli konuşalım mı?"],
  ["jasně","","tabii"],
  ["Češi","","Çekler"],
  ["v roce šedesát osm","","1968'de"],
  ["nejlepší","","en iyi"],
  ["dnes večer","","bu akşam"],
  ["rodina","","aile"],
  ["Jasně! Já jsem {A}. Ahoj, Tomáši!","","Tabii! Ben {A}. Selam Tomáš!"],
  ["Ano, můj bratr Lukáš. Hraje hokej.","","Evet, kardeşim Lukáš. Hokey oynuyor."],
  ["Ano. Moje jméno je od babičky.","","Evet. İsmim büyükannemden."],
  ["A pan Dvořák? Má rodinu?","","Peki Bay Dvořák? Ailesi var mı?"]
 ]
},
{
 day:15,
 t:"Çoğul isimler: obraz → obrazy, lístek → lístky, chlebíček → chlebíčky; housle, šaty, lidé",
 p:[
  ["přestávka","","ara, teneffüs"],
  ["člověk → lidé","","insan → insanlar"],
  ["věta","","bölüm; cümle"],
  ["čekat","","beklemek"],
  ["chlebíček","","chlebíček"],
  ["šunka","","jambon"],
  ["vajíčko","","yumurta"],
  ["saka, šaty","","ceketler, elbiseler"],
  ["Tomáši, pozor: ty tleskáš mezi větami!","","Tomáš, dikkat: sen bölümler arasında alkışlıyorsun!"],
  ["Chlebíčky jsou krásné. Šunka, vajíčka, okurky…","","Chlebíčekler çok güzel. Jambon, yumurta, salatalık turşusu…"],
  ["A druhá polovina?","","Peki ikinci yarı?"],
  ["Tak, přestávka! Dvacet minut.","","Evet, ara! Yirmi dakika."]
 ]
},
{
 day:16,
 t:"Saat: Kolik je hodin? V kolik? dopoledne / odpoledne, půl hodiny, čtvrt na deset; mít čas",
 p:[
  ["je devět hodin","","saat dokuz"],
  ["ve dvě","","ikide"],
  ["čtvrt na deset","","dokuzu çeyrek geçe"],
  ["půl hodiny","","yarım saat"],
  ["včera večer","","dün akşam"],
  ["schůzka","","toplantı"],
  ["mít čas","","vakti olmak"],
  ["přesně","","tam, tam zamanında"],
  ["V kolik je schůzka?","","Toplantı saat kaçta?"],
  ["Rozumím. Přesně v deset.","","Anladım. Tam onda."],
  ["Dobře, pane Dvořáku.","","Tamam, Bay Dvořák."],
  ["Protože ráno běhám. V šest!","","Çünkü sabahları koşuyorum. Altıda!"]
 ]
},
{
 day:17,
 t:"Saat tekrarı: za pět minut sedm, v půl desáté, čtvrt; tiyatroda vestiyer",
 p:[
  ["za pět minut sedm","","yediye beş var"],
  ["půl","","buçuk"],
  ["čtvrt","","çeyrek"],
  ["začátek","","başlangıç"],
  ["pozdě","","geç"],
  ["šatna","","vestiyer"],
  ["labuť","","kuğu"],
  ["tančit","","dans etmek"],
  ["Tramvaj dvacet dva… zase pozdě!","","Yirmi iki numaralı tramvay… yine gecikti!"],
  ["A program? Program stojí padesát korun.","","Ya program? Program elli kron."],
  ["O přestávce jsou chlebíčky. Vím to!","","Arada chlebíček var. Biliyorum!"],
  ["Jeden. Je to Národní divadlo, Jakube!","","Tanesi. Burası Ulusal Tiyatro, Jakub!"]
 ]
},
{
 day:18,
 t:"Dönüşlü fiiller: dívat se, těšit se, dát si; günlerin tekrarı",
 p:[
  ["pondělí, úterý, středa, čtvrtek","","pazartesi, salı, çarşamba, perşembe"],
  ["pátek, sobota, neděle","","cuma, cumartesi, pazar"],
  ["těšit se","","sabırsızlanmak, dört gözle beklemek"],
  ["odpočívat","","dinlenmek"],
  ["kůň","","at"],
  ["vzhůru nohama","","baş aşağı"],
  ["hodně","","çok"],
  ["pasáž","","pasaj"],
  ["A kde je pokladna?","","Peki gişe nerede?"],
  ["Pojď, reklamy už běží!","","Gel, reklamlar başladı bile!"],
  ["A v neděli?","","Peki pazar?"],
  ["Lístky mám v telefonu.","","Biletler telefonumda."]
 ]
},
{
 day:19,
 t:"Cumartesi sabahı: kahvaltı ve ev işleri; muset (musím); vstávat, učit se; každý / každou; mít volno",
 p:[
  ["snídaně","","kahvaltı"],
  ["chleba","","ekmek"],
  ["pomerančový džus","","portakal suyu"],
  ["vařit","","yemek pişirmek"],
  ["učit se","","öğrenmek, ders çalışmak"],
  ["pračka","","çamaşır makinesi"],
  ["ach jo","","off, ah"],
  ["kdy máš volno?","","ne zaman boşsun?"],
  ["Snídaně? Co je k snídani?","","Kahvaltı mı? Kahvaltıda ne var?"],
  ["Promiň! Nádobí umyju večer.","","Pardon! Bulaşığı akşam yıkarım."],
  ["Dohoda! Co vaříš?","","Anlaştık! Ne pişiriyorsun?"],
  [
   "Tak napiš nákupní seznam. Odpoledne nakoupím.",
   "",
   "O zaman alışveriş listesi yaz. Öğleden sonra alışveriş yaparım."
  ]
 ]
},
{
 day:20,
 t:"mi / mě: bolí mě, je mi teplo, mně je 72 let; mám žízeň",
 p:[
  ["mě nebolí nic","","hiçbir yerim ağrımıyor"],
  ["mít žízeň","","susamak"],
  ["náměstí","","meydan"],
  ["schody","","merdiven"],
  ["pěšky","","yürüyerek"],
  ["že?","","değil mi?"],
  ["muzeum","","müze"],
  ["senior","","yaşlı, 65 yaş üstü"],
  ["Krásná a velká! Kolik stojí vstupenka?","","Güzel ve büyük! Bilet ne kadar?"],
  ["Co je tady? To je… velryba?","","Burada ne var? Bu… balina mı?"],
  ["Fantastické! A tam nahoře?","","Harika! Peki yukarıda ne var?"],
  ["Je tady výtah?","","Burada asansör var mı?"]
 ]
},
{
 day:21,
 t:"Yön: kam? do, přes, podél; rovně, doleva, doprava; jet / jezdit; hava",
 p:[
  ["půjčovna","","kiralama yeri"],
  ["růžový","","pembe"],
  ["přes","","üstünden, karşıya"],
  ["rovně","","dümdüz"],
  ["řeka","","nehir"],
  ["déšť","","yağmur"],
  ["je krásně","","hava çok güzel"],
  ["jet","","gitmek"],
  ["Děkuju. Kam jedeme?","","Teşekkürler. Nereye gidiyoruz?"],
  ["Dvanáct kilometrů! Je to daleko?","","On iki kilometre! Uzak mı?"],
  ["Rovně… a potom?","","Dümdüz… ya sonra?"],
  ["Doleva, most, doprava. Dobře. A kopec?","","Sol, köprü, sağ. Tamam. Peki yokuş var mı?"]
 ]
},
{
 day:22,
 t:"Sağlık: Co vás trápí? Bolí mě hlava / břicho / v krku; mám horečku; je mi špatně; od kdy?",
 p:[
  ["posaďte se","","oturun"],
  ["je mi špatně","","kendimi kötü hissediyorum"],
  ["bolí mě v krku","","boğazım ağrıyor"],
  ["horečka","","ateş"],
  ["kašlat","","öksürmek"],
  ["dýchejte zhluboka","","derin nefes alın"],
  ["neschopenka","","hastalık raporu"],
  ["hodně pít","","bol sıvı almak"],
  ["Třicet osm a půl.","","Otuz sekiz buçuk."],
  ["Nádech… výdech. Jako v józe!","","Nefes al… nefes ver. Yogadaki gibi!"],
  ["V sobotu – kolo, Troja, déšť…","","Cumartesi bisiklet, Troja, yağmur…"],
  ["A co mám dělat?","","Peki ne yapmalıyım?"]
 ]
},
{
 day:23,
 t:"Kibar rica: chtěla bych, můžete mi pomoct? máte chvilku?; musím podepsat; otevřeno / zavřeno",
 p:[
  ["máte chvilku?","","bir dakikanız var mı?"],
  ["můžete mi pomoct?","","bana yardım edebilir misiniz?"],
  ["potřebovat","","neye ihtiyacınız var?"],
  ["formulář","","form"],
  ["úřad","","resmi daire"],
  ["zaměstnavatel","","işveren"],
  ["ukažte","","gösterin"],
  ["počkejte, prosím","","bekleyin lütfen"],
  ["Adresu mám. Vinohrady.","","Adresim var. Vinohrady."],
  ["Ano, kanadský pas. A tady? „Zaměstnavatel“?","","Evet, Kanada pasaportu. Peki burası? \"İşveren\" mi?"],
  ["Razítko? Od vás?","","Mühür mü? Sizden mi?"],
  ["Děkuju! A tady musím podepsat já?","","Teşekkürler! Burayı da ben mi imzalamalıyım?"]
 ]
},
{
 day:24,
 t:"Gelecek: bude, koupím, pojedeme, upeču, zapomene; telefon kalıpları (Máš chvilku? Poslouchej…)",
 p:[
  ["bude jí šedesát","","altmış yaşında olacak"],
  ["překvapení","","sürpriz"],
  ["přijet","","gelmek"],
  ["začínat","","başlamak"],
  ["v půl jedné","","on iki buçukta"],
  ["udělat","","yapmak"],
  ["čokoládový","","çikolatalı"],
  ["máš chvilku?","","bir dakikan var mı?"],
  ["Ahoj Kláro! Jasně. Jak se máš?","","Selam Klára! Tabii. Nasılsın?"],
  ["Šedesát! To bude velká oslava.","","Altmış! Büyük bir kutlama olacak."],
  ["Pšt! A kde bude oslava?","","Şşşt! Peki parti nerede olacak?"],
  ["Ano, pojedeme vlakem. V kolik?","","Evet, trenle geleceğiz. Saat kaçta?"]
 ]
},
{
 day:25,
 t:"Ulaşım: tramvají, metrem, autobusem, autem, pěšky; zastávka; nastupovat / vystupovat; bilet kontrolü",
 p:[
  ["příští zastávka","","sonraki durak"],
  ["noční","","gece"],
  ["označit","","damgalamak"],
  ["označovač","","bilet damgalama makinesi"],
  ["ach ne","","ah hayır"],
  ["nastupovat","","binmek"],
  ["plný","","dolu, kalabalık"],
  ["zastávka","","durak"],
  ["Šest zastávek. A kde vystupujeme?","","Altı durak. Peki nerede iniyoruz?"],
  ["Ty jezdíš do práce autobusem?","","Sen işe otobüsle mi gidiyorsun?"],
  ["Ano. Dobrý trénink!","","Evet. İyi antrenman!"],
  ["Rychle, {A5}, nastupuj! Tramvaj jede!","","Çabuk {A}, bin! Tramvay kalkıyor!"]
 ]
},
{
 day:26,
 t:"Geçmiş zaman: byl / byla jsem, jel / jela, dělal / dělala; jeli jsme, tančili jsme; vlak mi ujel",
 p:[
  ["hlavní nádraží","","ana gar"],
  ["řízek","","şnitzel"],
  ["překvapený","","şaşırmış"],
  ["sfouknout svíčky","","mumları üflemek"],
  ["svíčka","","mum"],
  ["všichni","","herkes"],
  ["průvodčí","","kondüktör"],
  ["poštou","","postayla"],
  ["A potom pršelo, že?","","Sonra da yağmur yağdı, değil mi?"],
  ["Jako vždycky! A viděl jste hrad?","","Her zamanki gibi! Kaleyi gördünüz mü?"],
  ["Pět minut… Už se trochu bojím!","","Beş dakika… Şimdiden biraz korkuyorum!"],
  ["Šedesát! A jak jste {g:jela|jel}? Vlakem?","","Altmış! Nasıl gittiniz? Trenle mi?"]
 ]
},
{
 day:27,
 t:"koruna / koruny / korun; hesap: zvlášť, nebo dohromady?; spropitné",
 p:[
  ["točené pivo","","fıçı bira"],
  ["dražší","","daha pahalı"],
  ["čárka","","çizgi"],
  ["spočítat","","saymak, hesaplamak"],
  ["tužka","","kurşun kalem"],
  ["chytrý","","akıllı, akıllıca"],
  ["ještě jedno","","bir tane daha"],
  ["zvlášť, nebo dohromady?","","ayrı mı, birlikte mi?"],
  ["Tomáši, kolik stojí pivo?","","Tomáš, bira ne kadar?"],
  ["Utopenec? Co to je?","","Utopenec mi? O ne?"],
  ["Tomáši, to je třetí pivo!","","Tomáš, bu üçüncü bira!"],
  ["Jako u pana Dvořáka! Tak zaplatíme?","","Bay Dvořák'taki gibi! Ödeyelim mi?"]
 ]
},
{
 day:28,
 t:"Kibar dil (posaďte se, dáte si…?, vám); üç zaman bir arada: byli jsme · je · bude, začne",
 p:[
  ["stavět","","inşa etmek"],
  ["bytový dům","","apartman"],
  ["zeleň","","yeşillik"],
  ["střecha","","çatı"],
  ["garáž","","garaj"],
  ["vchod","","giriş"],
  ["minulý měsíc","","geçen ay"],
  ["zůstat","","kalmak"],
  ["Jenom měsíc. Učím se každý den.","","Sadece bir aydır. Her gün çalışıyorum."],
  ["Děkuji. Těším se na spolupráci.","","Teşekkür ederim. İş birliğimizi dört gözle bekliyorum."],
  ["Kolik bytů tam bude?","","Kaç daire olacak?"],
  ["Rozumím. A kdy bude dům hotový?","","Anlıyorum. Bina ne zaman hazır olacak?"]
 ]
},
{
 day:29,
 t:"líbí se mi / nelíbí se mi; Co se vám líbí?; ilk ayın tekrarı",
 p:[
  ["nějaký","","bir, birkaç, herhangi"],
  ["chyba","","hata"],
  ["úspěch","","başarı"],
  ["před měsícem","","bir ay önce"],
  ["přesně tak","","aynen öyle"],
  ["líbit se","","hoşa gitmek"],
  ["co se vám líbí?","","neyi seviyorsunuz?"],
  ["nejvíc","","en çok"],
  ["Opravdu? {g:Byla|Byl} jsem nervózní…","","Gerçekten mi? Çok heyecanlıydım…"],
  ["Bez papíru… ale s velkou trémou!","","Kâğıtsız… ama büyük bir sahne heyecanıyla!"],
  ["Dvě chyby. Jenom dvě!","","İki hata. Sadece iki!"],
  ["Slovník! Ten potřebuju. Děkuju!","","Sözlük! Buna ihtiyacım var. Teşekkürler!"]
 ]
}
];
