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
  ["Dobrý den!","","İyi günler!"],
  ["Každé ráno běhám.","","Her sabah koşuyorum."],
  ["Promiňte, nerozumím.","","Affedersiniz, anlamıyorum."],
  ["To je dobře.","","Bu iyi."]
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
  ["Co je to?","","Bu ne?"],
  ["Med! Medovník, prosím.","","Bal! Medovník, lütfen."],
  ["S mlékem, prosím.","","Sütlü, lütfen."],
  ["Voda je zdarma.","","Su ücretsiz."]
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
  ["šedesát, sedmdesát, osmdesát","","altmış, yetmiş, seksen"],
  ["Kolik piv?","","Kaç bira?"],
  ["Kolik stojí sýr?","","Peynir ne kadar?"],
  ["Dobře. Máte jablka?","","Tamam. Elmanız var mı?"],
  ["Kilo jablek, prosím.","","Bir kilo elma, lütfen."]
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
  ["Gauč v kuchyni?!","","Kanepe mutfakta mı?!"],
  ["To je obraz?","","Bu tablo mu?"],
  ["Ty máš gauč.","","Senin kanepen var."],
  ["Kde je mléko?","","Süt nerede?"]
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
  ["Dobré ráno!","","Günaydın!"],
  ["Odkud jste?","","Nerelisiniz?"],
  ["Jsem {g:architektka|architekt}.","","Mimarım."],
  ["Kdo je to?","","Bu kim?"]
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
  ["Sto dvacet korun?","","Yüz yirmi kron mu?"],
  ["Jízdenka na měsíc?","","Aylık bilet mi?"],
  ["Devadesát minut, prosím.","","Doksan dakikalık, lütfen."]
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
  ["Kočka je krásná!","","Kedi çok güzel!"],
  ["Nevím proč.","","Neden bilmiyorum."],
  ["Pivo a klobása.","","Bira ve sucuk."]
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
  ["Krásná řeka!","","Ne güzel bir nehir!"],
  ["To je drahé!","","Bu pahalı!"],
  ["Máš vždycky hlad!","","Hep açsın!"],
  ["Kdo učí češtinu?","","Çekçeyi kim öğretiyor?"]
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
  ["Kolik stojí vstup?","","Giriş ne kadar?"],
  ["Chodíte často?","","Sık gelir misiniz?"],
  ["Kafe? V posilovně?","","Kahve mi? Spor salonunda mı?"],
  ["Dnes v sedm.","","Bugün yedide."]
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
  ["Modrá jako řeka.","","Nehir gibi mavi."],
  ["Za dva týdny?","","İki hafta sonra mı?"],
  ["Hrnek, nebo miska?","","Kupa mı, kâse mi?"]
 ]
},
{
 day:11,
 t:"Haftanın günleri (v pondělí, ve středu…); hava: prší, sněží, fouká vítr, svítí slunce, je zima / teplo; mevsimler",
 p:[
  ["počasí","","hava"],
  ["jaké je počasí?","","hava nasıl?"],
  ["pondělí, úterý, středa","","pazartesi, salı, çarşamba"],
  ["pátek, sobota, neděle","","cuma, cumartesi, pazar"],
  ["je krásně","","hava çok güzel"],
  ["stupeň","","derece"],
  ["březen, duben","","mart, nisan"],
  ["příští","","gelecek"],
  ["V pondělí prší.","","Pazartesi yağmur yağıyor."],
  ["Je minus deset!","","Eksi on derece!"],
  ["Kdy je jaro?","","İlkbahar ne zaman?"],
  ["Nový týden.","","Yeni bir hafta."]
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
  ["Dobrý večer!","","İyi akşamlar!"],
  ["A zpíváte?","","Şarkı da söyler misiniz?"],
  ["Kultura každý den?","","Her gün kültür mü?"],
  ["Dobře, jdu!","","Tamam, gidiyorum!"]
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
  ["Budova je stará?","","Bina eski mi?"],
  ["Ano, {g:ráda|rád}!","","Evet, seve seve!"],
  ["Kočka je tlustá.","","Kedi şişman."],
  ["Barvy jako hudba.","","Müzik gibi renkler."]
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
  ["Ahoj, kolego!","","Selam meslektaşım!"],
  ["Bratr hraje hokej.","","Erkek kardeşim hokey oynuyor."],
  ["Mám české jméno.","","Çek bir ismim var."],
  ["Má rodinu?","","Ailesi var mı?"]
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
  ["Tleskáš mezi větami!","","Bölümler arasında alkışlıyorsun!"],
  ["Chlebíčky jsou krásné.","","Chlebíčekler çok güzel."],
  ["A druhá polovina?","","Peki ikinci yarı?"],
  ["Tak, přestávka!","","Evet, ara!"]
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
  ["Kdy je schůzka?","","Toplantı ne zaman?"],
  ["Přesně v deset.","","Tam onda."],
  ["Dobře, rozumím.","","Tamam, anladım."],
  ["Ráno běhám.","","Sabahları koşuyorum."]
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
  ["Zase pozdě!","","Yine geç!"],
  ["Kolik stojí program?","","Program ne kadar?"],
  ["Vím to!","","Biliyorum!"],
  ["To je divadlo!","","Burası tiyatro!"]
 ]
},
{
 day:18,
 t:"Dönüşlü fiiller: dívat se, těšit se, dát si; günlerin tekrarı",
 p:[
  ["pondělí, úterý, středa","","pazartesi, salı, çarşamba"],
  ["pátek, sobota, neděle","","cuma, cumartesi, pazar"],
  ["těšit se","","sabırsızlanmak, dört gözle beklemek"],
  ["odpočívat","","dinlenmek"],
  ["kůň","","at"],
  ["vzhůru nohama","","baş aşağı"],
  ["hodně","","çok"],
  ["pasáž","","pasaj"],
  ["Kde je pokladna?","","Gişe nerede?"],
  ["Reklamy už běží!","","Reklamlar başladı bile!"],
  ["A v neděli?","","Peki pazar?"],
  ["Lístky mám.","","Biletler bende."]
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
  ["Kdy je snídaně?","","Kahvaltı ne zaman?"],
  ["Nádobí umyju večer.","","Bulaşığı akşam yıkarım."],
  ["Dohoda! Co vaříš?","","Anlaştık! Ne pişiriyorsun?"],
  ["Napiš nákupní seznam.","","Alışveriş listesi yaz."]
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
  ["Kolik stojí vstupenka?","","Bilet ne kadar?"],
  ["To je velryba?","","Bu balina mı?"],
  ["A tam nahoře?","","Peki yukarıda?"],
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
  ["Je to daleko?","","Uzak mı?"],
  ["Rovně… a potom?","","Dümdüz… ya sonra?"],
  ["Doleva, potom doprava.","","Sola, sonra sağa."]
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
  ["Mám horečku.","","Ateşim var."],
  ["Nádech, výdech.","","Nefes al, nefes ver."],
  ["Kolo a déšť…","","Bisiklet ve yağmur…"],
  ["Co mám dělat?","","Ne yapmalıyım?"]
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
  ["Adresu mám.","","Adresim var."],
  ["Kanadský pas.","","Kanada pasaportu."],
  ["Razítko? Od vás?","","Mühür mü? Sizden mi?"],
  ["Musím podepsat?","","İmzalamam gerekiyor mu?"]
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
  ["Jak se máš?","","Nasılsın?"],
  ["To bude oslava!","","Bu bir kutlama olacak!"],
  ["Kde bude oslava?","","Parti nerede olacak?"],
  ["Pojedeme vlakem.","","Trenle gideceğiz."]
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
  ["Kde vystupujeme?","","Nerede iniyoruz?"],
  ["Jezdíš autobusem?","","Otobüsle mi gidiyorsun?"],
  ["Ano. Dobrý trénink!","","Evet. İyi antrenman!"],
  ["Rychle, nastupuj!","","Çabuk, bin!"]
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
  ["Potom pršelo.","","Sonra yağmur yağdı."],
  ["Viděl jste hrad?","","Kaleyi gördünüz mü?"],
  ["Trochu se bojím!","","Biraz korkuyorum!"],
  ["Jeli jsme vlakem.","","Trenle gittik."]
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
  ["Kolik stojí pivo?","","Bira ne kadar?"],
  ["Co to je?","","O ne?"],
  ["Třetí pivo!","","Üçüncü bira!"],
  ["Tak zaplatíme?","","Ödeyelim mi?"]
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
  ["Jenom měsíc.","","Sadece bir ay."],
  ["Děkuji, těším se.","","Teşekkür ederim, sabırsızlanıyorum."],
  ["Kolik bytů?","","Kaç daire?"],
  ["Kdy bude hotový?","","Ne zaman hazır olacak?"]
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
  ["{g:Byla|Byl} jsem nervózní.","","Çok heyecanlıydım."],
  ["Bez papíru!","","Kâğıtsız!"],
  ["Jenom dvě chyby!","","Sadece iki hata!"],
  ["Slovník potřebuju!","","Sözlüğe ihtiyacım var!"]
 ]
}
];
