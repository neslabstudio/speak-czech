/* çeviri en: konu (CEVIRI.en.K; İngilizce anlatım çeviri değil, ayrı yazıldı). scripts/donustur.rb ile icerik/mufredat.json'dan üretildi; elle düzenleme. */
CEVIRI.en=CEVIRI.en||{};
CEVIRI.en.K=[
{
 d:1,
 t:"How to read Czech. Introductions",
 what:"Czech is read the way it is written: each letter always has the same sound. In the first lesson we learn the most common greetings and introductions as ready-made phrases. The rules come later.",
 rows:[
  ["c","ts","co (tso) = what"],
  ["j","y","jmenuji (ymenuyi) = my name is"],
  ["y, ý","i, ee","dobrý (dobree) = good"],
  ["č, š, ž","ch, sh, zh","každé (kazh-deh) = every"],
  ["ě","ye","děkuji (dyekuyi) = thank you"],
  ["á, é, í, ú, ů","long vowel","ráno (raano) = morning"]
 ],
 cmp:"Unlike English, there are no silent letters, and each letter keeps its sound.",
 tips:[
  "Stress is always on the first syllable: DĚ-ku-ji, NA shle-da-nou.",
  "A vowel with a mark is twice as long: ráno = raano.",
  "With people you don't know, use \"vy\" and start with \"Dobrý den\"."
 ],
 err:"Reading c as \"k\" or \"s\". In Czech c is always \"ts\": co = \"tso\".",
 ex:[
  ["Jmenuji se {A}.","My name is {A}."],
  ["Odkud jste?","Where are you from?"],
  ["Bydlím tady, nahoře.","I live here, upstairs."]
 ],
 more:[
  {
   h:"What do you do?",
   p:"Co děláte? means both \"what are you doing?\" and \"what do you do (for work)?\". In the answer the job comes straight after jsem, with no \"a\": Jsem architektka (woman), Jsem architekt (man).",
   ex:[
    ["Co děláte? – Jsem {g:architektka|architekt}.","What do you do? – I'm an architect."],
    ["Já jsem učitelka.","I'm a teacher."]
   ]
  }
 ],
 q:[
  ["How do you read \"co\"?",["tso","ko","cho"]],
  ["Which one means \"Where are you from?\"",["Odkud jste?","Co děláte?","Jak se máte?"]]
 ]
},
{
 d:2,
 t:"The accusative: kávu, vodu · dám si, chci",
 what:"When you order or want something, the noun takes the accusative case. Feminine nouns ending in -a change to -u: káva → kávu, voda → vodu. Masculine inanimate and neuter nouns stay the same: čaj, mléko.",
 rows:[
  ["káva → kávu","-a → -u","coffee"],
  ["voda → vodu","-a → -u","water"],
  ["čaj → čaj","no change","tea"],
  ["mléko → mléko","no change","milk"],
  ["dám si …","phrase","I'll have …"],
  ["chci …","phrase","I want …"]
 ],
 cmp:"English has no endings like this. In Czech only feminine nouns in -a change here.",
 tips:[
  "The most natural way to order: Dám si … (I'll have …).",
  "s = with (s mlékem), bez = without (bez cukru): learn them as phrases for now.",
  "\"nebo\" = or: Kávu, nebo čaj?"
 ],
 err:"Saying \"Dám si káva\". An ordered feminine noun takes -u: Dám si kávu.",
 ex:[
  ["Dám si kávu s mlékem.","I'll have coffee with milk."],
  ["Chci vodu.","I want water."],
  ["Co si dáte?","What will you have?"]
 ],
 more:[
  {
   h:"Do you have it? Yes. No.",
   p:"Máte …? = Do you have …? The answer: máme (we have), nemáme (we don't have).",
   ex:[["Máte med? – Máme.","Do you have honey? – We do."],["Javorový sirup nemáme.","We don't have maple syrup."]]
  }
 ],
 q:[
  ["Which means \"I'll have a coffee\"?",["Dám si kávu.","Dám si káva.","Dám si kávě."]],
  ["Which means \"without sugar\"?",["bez cukru","s cukrem","nebo cukr"]]
 ]
},
{
 d:3,
 t:"Numbers 1–10, tens, hundreds · Kolik stojí?",
 what:"To ask the price, say Kolik stojí …? (How much is …?). Learn 1–10 by heart; the tens are regular after 20, 30, 40 (padesát, šedesát…). \"one\" and \"two\" change with gender: jeden rohlík, jedna koruna, dvě koruny.",
 rows:[
  ["jeden / jedna / jedno","masc. / fem. / neut.","one"],
  ["dva / dvě","masc. / fem.-neut.","two"],
  ["dvacet, třicet, čtyřicet","","20, 30, 40"],
  ["padesát … devadesát","number + desát","50 … 90"],
  ["sto, dvě stě, tři sta","","100, 200, 300"],
  ["koruna · koruny · korun","1 · 2–4 · 5+","crown"]
 ],
 cmp:"In English the plural is the same after 2 and after 5. In Czech the noun changes again from 5 up: dvě koruny, but pět korun.",
 tips:[
  "Prices: 1 koruna, 2–4 koruny, 5 and more korun.",
  "Altogether: dohromady.",
  "If you don't catch a number: \"Prosím, napište to.\" (Please write it down.)"
 ],
 err:"Saying \"pět koruny\". From 5 up it is pět korun.",
 ex:[
  ["Kolik stojí sýr? – Padesát korun.","How much is the cheese? – Fifty crowns."],
  ["Tři piva, prosím.","Three beers, please."],
  ["Dohromady tři sta třicet korun.","Three hundred and thirty crowns altogether."]
 ],
 more:[
  {
   h:"mít: to have",
   p:"mít = to have. mám (I have), máte (you have), máme (we have). Negative: nemám.",
   ex:[["Mám tašku.","I have a bag."],["Máte jablka?","Do you have apples?"]]
  }
 ],
 q:[
  ["Which means \"five crowns\"?",["pět korun","pět koruny","pět koruna"]],
  ["Which means \"two crowns\"?",["dvě koruny","dva korun","dvě korun"]],
  ["Which is 60?",["šedesát","šestdesát","šestnáct"]]
 ]
},
{
 d:4,
 t:"Things: Co je to? Kde je…? · ten, ta, to",
 what:"Every Czech noun has a gender: masculine (stůl), feminine (lampa) or neuter (okno). You can usually tell from the ending: a consonant is usually masculine, -a feminine, -o neuter. To ask where something is: Kde je …? (one), Kde jsou …? (more).",
 rows:[
  ["stůl, gauč, hrnek","consonant → masc. (ten)","table, sofa, mug"],
  ["lampa, židle, krabice","-a / -e → fem. (ta)","lamp, chair, box"],
  ["okno, zrcadlo","-o → neut. (to)","window, mirror"],
  ["Co je to? – To je …","phrase","What is it? – It's …"],
  ["Kde je …? / Kde jsou …?","one / more","Where is / are …?"],
  ["v / na / u","in / on / by","v krabici, na stole, u okna"]
 ],
 cmp:"English nouns have no gender. In Czech, adjectives and \"this\" follow the noun's gender.",
 tips:[
  "\"To je …\" is the same for every gender: To je stůl. To je lampa. To je okno.",
  "After a place word the noun changes: stůl → na stole, krabice → v krabici. Learn these as phrases for now.",
  "dveře (door) and klíče (keys) are plural: Kde jsou klíče?"
 ],
 err:"Saying \"Kde je klíče?\". klíče is plural: Kde jsou klíče?",
 ex:[
  ["Co je to? – To je zrcadlo.","What is it? – It's a mirror."],
  ["Stůl je tady, židle jsou tam.","The table is here, the chairs are there."],
  ["Postel je v ložnici.","The bed is in the bedroom."]
 ],
 more:[
  {
   h:"Big, small: adjectives agree",
   p:"An adjective follows the noun's gender: velký stůl, velká lampa, velké okno. The full rule is in lesson 13.",
   ex:[["Gauč je velký.","The sofa is big."],["Dveře jsou malé.","The door is small."]]
  }
 ],
 q:[
  ["What gender is \"lampa\"?",["feminine","masculine","neuter"]],
  ["Which means \"Where are the keys?\"",["Kde jsou klíče?","Kde je klíče?","Co je klíče?"]]
 ]
},
{
 d:5,
 t:"být (to be) and personal pronouns · ty / vy",
 what:"být means \"to be\". The pronoun is often left out, because the verb already shows who is speaking: Jsem z Kanady = I'm from Canada.",
 rows:[
  ["já jsem","","I am"],
  ["ty jsi","informal","you are"],
  ["on / ona je","","he / she is"],
  ["my jsme","","we are"],
  ["vy jste","formal or plural","you are"],
  ["oni jsou","","they are"]
 ],
 cmp:"In English you always say the pronoun. In Czech you add it only for emphasis: Já jsem Tomáš.",
 tips:[
  "Use \"vy\" with people you don't know and with your boss: Vy jste z Prahy?",
  "Negative: nejsem, nejsi, není…: Nejsem z Prahy.",
  "For a question, keep the word order and raise your voice: Jste z Prahy?"
 ],
 err:"Saying \"Ona jsem architektka\". The verb follows the person: ona je, já jsem.",
 ex:[["Já jsem {A}.","I'm {A}."],["On je šéf.","He's the boss."],["Odkud jste?","Where are you from?"]],
 more:[
  {
   h:"z and v: from and in",
   p:"z = from (z Kanady, z Ostravy), v = in (v Praze, v ateliéru). The ending of the noun changes; learn city names as phrases for now.",
   ex:[["Jsem z Ostravy.","I'm from Ostrava."],["Jsem v Praze.","I'm in Prague."]]
  }
 ],
 q:[
  ["Which goes with \"my\"?",["my jsme","my jste","my jsou"]],
  ["Which is the formal \"Where are you from?\"",["Odkud jste?","Odkud jsi?","Odkud je?"]]
 ]
},
{
 d:6,
 t:"11–19, compound numbers, hundreds and a thousand",
 what:"Numbers 11–19 end in -náct: jedenáct, dvanáct… Compound numbers go from big to small, like in English: dvacet čtyři (twenty-four). Hundreds: sto, dvě stě, tři sta, pět set. Thousands: tisíc, dva tisíce, pět tisíc.",
 rows:[
  ["jedenáct, dvanáct, třináct","… + náct","11, 12, 13"],
  ["čtrnáct, patnáct","careful: shortened","14, 15"],
  ["dvacet jedna, dvacet čtyři","tens + units","21, 24"],
  ["sto, dvě stě, tři sta","","100, 200, 300"],
  ["pět set, šest set","5+ → set","500, 600"],
  ["tisíc, tři tisíce","","1000, 3000"]
 ],
 cmp:"Like English, big numbers go first: tři tisíce šest set padesát = three thousand six hundred and fifty (no \"and\" in Czech).",
 tips:[
  "14 and 15 are irregular: čtrnáct (not čtyři…), patnáct (not pět…).",
  "Hundreds: 200 dvě stě, 300–400 sta, 500 and up set.",
  "Duration: na dvacet čtyři hodin = for twenty-four hours."
 ],
 err:"Saying \"pětnáct\". 15 is patnáct.",
 ex:[
  ["Jízdenka stojí čtyřicet korun.","The ticket costs forty crowns."],
  ["Na rok tři tisíce šest set padesát.","For a year, three thousand six hundred and fifty."],
  ["Čtrnáct, patnáct minut.","Fourteen, fifteen minutes."]
 ],
 more:[
  {
   h:"On the metro: stanice, přestup, výstup",
   p:"stanice = station, přestup = change, výstup = exit. Some stops take \"na\": na Můstku, na Andělu.",
   ex:[["Přestup je na Můstku.","You change at Můstek."],["Kde je výstup?","Where is the exit?"]]
  }
 ],
 q:[["Which is 15?",["patnáct","pětnáct","padesát"]],["Which is 500?",["pět set","pět sta","pět stě"]]]
},
{
 d:7,
 t:"The negative: ne- · Jak se máš? · kdy, proč, protože",
 what:"To make a verb negative, add ne- to the front of it, written as one word: mám → nemám, jím → nejím, mluvím → nemluvím. The one irregular form: je → není. Question words: kdy (when), proč (why); in the answer, protože (because).",
 rows:[
  ["mám → nemám","ne- + verb","I have → I don't have"],
  ["jím → nejím","","I eat → I don't eat"],
  ["spí → nespí","","sleeps → doesn't sleep"],
  ["je → není","irregular","is → isn't"],
  ["Jak se máš? / Jak se máte?","informal / formal","How are you?"],
  ["proč? – protože …","","why? – because …"]
 ],
 cmp:"English uses \"don't\" as a separate word. Czech puts ne- in front of the verb, as one word.",
 tips:[
  "ne- is always joined: nevím, nemám, nemluvím.",
  "Answers: Mám se dobře (I'm fine), Mám se super, Jde to (OK, so-so).",
  "A double negative is normal in Czech: Nevidím nic (I can't see anything)."
 ],
 err:"Writing \"ne mám\" as two words. It is one word: nemám.",
 ex:[
  ["Já nejím maso.","I don't eat meat."],
  ["Jakub není doma.","Jakub isn't at home."],
  ["Proč? – Protože je to vlak!","Why? – Because it's a train!"]
 ],
 more:[
  {
   h:"Mám hlad: to be hungry",
   p:"Some states use \"mít\" (to have): mám hlad (I'm hungry), mám žízeň (I'm thirsty, lesson 20).",
   ex:[["Mám hlad!","I'm hungry!"],["Ty máš vždycky hlad.","You're always hungry."]]
  }
 ],
 q:[
  ["Which means \"I don't know\"?",["nevím","ne vím","nevim jsem"]],
  ["Which means \"He isn't at home\"?",["Není doma.","Nejé doma.","Ne je doma."]]
 ]
},
{
 d:8,
 t:"mít rád / ráda: to like · drahé, dobré",
 what:"\"To like\" in Czech is mít rád. The word rád follows the speaker's gender: a man says \"mám rád\", a woman says \"mám ráda\". Negative: nemám rád / ráda. The thing you like takes the accusative: káva → mám rád kávu.",
 rows:[
  ["mám rád","said by a man","I like"],
  ["mám ráda","said by a woman","I like"],
  ["nemám rád / ráda","","I don't like"],
  ["to je drahé / dobré","general comment","it's expensive / good"],
  ["a · ale · nebo","","and · but · or"],
  ["mám rád kávu","accusative","I like coffee"]
 ],
 cmp:"In English \"I like\" is the same for everyone. In Czech you can hear whether a man or a woman is speaking.",
 tips:[
  "\"To je drahé!\" (That's expensive!) is a general comment, with the neuter -é ending.",
  "To praise something anyway: drahé, ale dobré (expensive, but good).",
  "The app shows the right form for the gender you chose."
 ],
 err:"A woman saying \"mám rád\". A woman says mám ráda.",
 ex:[
  ["Mám {g:ráda|rád} sýr a med.","I like cheese and honey."],
  ["Jakub má rád pivo.","Jakub likes beer."],
  ["Je to drahé, ale dobré.","It's expensive, but good."]
 ],
 more:[
  {
   h:"Days: v pondělí, ve středu",
   p:"\"On (a day)\" is v / ve: v pondělí (on Monday), ve středu (on Wednesday). All the days are in lesson 11.",
   ex:[
    ["V pondělí a ve středu večer.","On Monday and Wednesday evenings."],
    ["V pondělí jsem tam.","On Monday I'm there."]
   ]
  }
 ],
 q:[["How does a woman say \"I like\"?",["mám ráda","mám rád","mám rádi"]],["Which means \"but\"?",["ale","a","nebo"]]]
},
{
 d:9,
 t:"The body and regular actions: chodím, cvičím",
 what:"Body words: hlava (head), ruka – ruce (hand, arm), noha – nohy (foot, leg), záda (back, always plural), břicho (stomach). For \"going regularly\" use chodit: chodím do fitka (I go to the gym). How often: každý den, často (often), ráno, večer.",
 rows:[
  ["hlava","feminine","head"],
  ["ruka → ruce","irregular plural","hand / hands"],
  ["noha → nohy","","foot / feet"],
  ["záda","always plural","back"],
  ["chodím, chodíte","-ím verb","I go (regularly)"],
  ["cvičím, cvičíte","-ím verb","I exercise"]
 ],
 cmp:"English uses \"go\" for everything. Czech has a separate verb for going regularly or on foot: chodit.",
 tips:[
  "chodit = to go on foot or regularly: chodím do práce, chodím na jógu.",
  "záda is plural: Moje záda jsou… (my back is…).",
  "Times: v sedm (at seven), v šest (at six)."
 ],
 err:"Saying \"Chodím v fitko\". Going somewhere uses \"do\": chodím do fitka.",
 ex:[
  ["Chodím do fitka každý den.","I go to the gym every day."],
  ["Deset minut běžím, potom ruce a nohy.","I run for ten minutes, then arms and legs."],
  ["Jóga je pro záda dobrá.","Yoga is good for your back."]
 ],
 more:[
  {
   h:"nemám rád: I don't like",
   p:"Negative: nemám rád (man), nemám ráda (woman).",
   ex:[
    ["Nemám {g:ráda|rád} posilovnu.","I don't like the weights room."],
    ["Večer mám {g:ráda|rád} jógu.","In the evening I like yoga."]
   ]
  }
 ],
 q:[
  ["Which means \"hands\"?",["ruce","ruky","rukové"]],
  ["Which means \"I go to the gym\"?",["Chodím do fitka.","Chodím v fitku.","Chodím fitko."]]
 ]
},
{
 d:10,
 t:"Colours and adjective agreement · za dva týdny",
 what:"Colours are adjectives and follow the noun's gender: modrý hrnek (masc.), modrá miska (fem.), modré okno (neut.). Ask: Jaká barva? (What colour?) \"In (two weeks)\": za dva týdny.",
 rows:[
  ["modrý / modrá / modré","masc. / fem. / neut.","blue"],
  ["zelený / zelená / zelené","","green"],
  ["žlutý / žlutá / žluté","","yellow"],
  ["bílý / bílá / bílé","","white"],
  ["Jaký? Jaká? Jaké?","","What kind? Which?"],
  ["za dva týdny","za + time","in two weeks"]
 ],
 cmp:"In English a colour never changes (a blue mug, a blue bowl). In Czech the ending follows the noun's gender.",
 tips:[
  "Masculine -ý, feminine -á, neuter -é: the same rule for all these adjectives.",
  "barva (colour) is feminine: Jaká barva?",
  "dělám = I make / I do; Co děláte? = What are you making?"
 ],
 err:"Saying \"modrý miska\". miska is feminine: modrá miska.",
 ex:[
  ["Miska je modrá. Jako Vltava.","The bowl is blue. Like the Vltava."],
  ["Hrnek je modrý a žlutý.","The mug is blue and yellow."],
  ["Hotové je to za dva týdny.","It'll be ready in two weeks."]
 ],
 more:[
  {
   h:"každou sobotu: every Saturday",
   p:"každý (every) changes too: každý den, každé ráno, každou sobotu.",
   ex:[["Každou sobotu dělám keramiku.","Every Saturday I do ceramics."],["Každé ráno běhám.","I run every morning."]]
  }
 ],
 q:[
  ["Which means \"a blue bowl\"?",["modrá miska","modrý miska","modré miska"]],
  ["Which means \"in two weeks\"?",["za dva týdny","před dva týdny","v dva týdny"]]
 ]
},
{
 d:11,
 t:"Days, weather, seasons",
 what:"\"On (a day)\" is v / ve + the day: v pondělí, v úterý, ve středu, ve čtvrtek, v pátek, v sobotu, v neděli. Weather phrases have no subject: prší (it's raining), sněží (it's snowing), je zima (it's cold), je teplo (it's warm), je krásně (it's lovely).",
 rows:[
  ["pondělí → v pondělí","","on Monday"],
  ["středa → ve středu","-a → -u","on Wednesday"],
  ["sobota → v sobotu","-a → -u","on Saturday"],
  ["prší / sněží","","it's raining / snowing"],
  ["je zima / je teplo","","it's cold / warm"],
  ["jaro, léto, podzim, zima","","spring, summer, autumn, winter"]
 ],
 cmp:"English needs \"it\": it's raining. Czech just says prší.",
 tips:[
  "Use \"ve\" before days starting with st- or čt-: ve středu, ve čtvrtek (easier to say).",
  "zima has two meanings: winter and cold (je zima).",
  "Temperatures: osm stupňů, minus deset."
 ],
 err:"Saying \"v středu\". It is ve středu.",
 ex:[
  ["V pondělí prší.","On Monday it's raining."],
  ["V sobotu je krásně.","On Saturday it's lovely."],
  ["Jaké je počasí?","What's the weather like?"]
 ],
 more:[
  {
   h:"Months: v březnu, v dubnu",
   p:"Months also take \"v\", and the ending changes: březen → v březnu, duben → v dubnu, listopad → v listopadu.",
   ex:[["Jaro je v březnu a v dubnu.","Spring is in March and April."],["V listopadu je zima.","It's cold in November."]]
  }
 ],
 q:[
  ["Which means \"on Wednesday\"?",["ve středu","v středa","ve středa"]],
  ["Which means \"it's snowing\"?",["sněží","prší","fouká"]]
 ]
},
{
 d:12,
 t:"Present tense: -ám, -ím, -u",
 what:"In the \"I\" form, Czech verbs end in one of three ways: -ám (dělám, poslouchám), -ím (chodím, kreslím, vidím) or -u (čtu, hraju, pracuju). The \"you (formal)\" form: děláte, chodíte, čtete. The easiest way is to learn each verb with its \"I\" form.",
 rows:[
  ["dělat → dělám, děláte","-ám group","to do"],
  ["poslouchat → poslouchám","-ám","to listen"],
  ["chodit → chodím, chodíte","-ím group","to go"],
  ["kreslit → kreslím","-ím","to draw"],
  ["číst → čtu, čtete","-u group","to read"],
  ["hrát → hraju, hrajete","-u","to play"]
 ],
 cmp:"In English only \"he/she\" changes (I read, she reads). In Czech every person has its own ending.",
 tips:[
  "Learn new verbs in the \"I\" form: čtu, hraju, pracuju.",
  "In speech you also hear pracuju for pracuji and jmenuju for jmenuji; both are correct.",
  "hrát na + instrument (na kytaru), hrát + game (hokej)."
 ],
 err:"Saying \"čtím\". číst is irregular: čtu, čteš, čte.",
 ex:[
  ["Kreslím domy a dělám makety.","I draw houses and make models."],
  ["Ve volném čase čtu knihy.","In my free time I read books."],
  ["Hraju na kytaru.","I play the guitar."]
 ],
 more:[
  {
   h:"když: when",
   p:"když joins two sentences: Když zpívám, můj pes pláče (When I sing, my dog cries).",
   ex:[
    ["Když prší, jezdím na kole.","When it rains, I still ride my bike."],
    ["Když mám volno, čtu.","When I'm free, I read."]
   ]
  }
 ],
 q:[["Which means \"I read\"?",["čtu","čtím","čtám"]],["What is the \"I\" form of dělat?",["dělám","dělím","dělu"]]]
},
{
 d:13,
 t:"ten, ta, to and adjective agreement · tykání",
 what:"\"This / that\" follows the noun's gender: ten (masc.), ta (fem.), to (neut.). Adjectives follow too: ten velký obraz, ta velká socha, to velké okno. The question word jaký? (what kind?) changes the same way: jaký, jaká, jaké.",
 rows:[
  ["ten obraz je velký","masc.: -ý","this painting is big"],
  ["ta socha je velká","fem.: -á","this statue is big"],
  ["to okno je velké","neut.: -é","this window is big"],
  ["jaký? jaká? jaké?","","what kind? what is it like?"],
  ["starý / stará / staré","","old"],
  ["Můžeme si tykat?","","Can we say \"ty\"?"]
 ],
 cmp:"In English \"this\" and adjectives never change. In Czech all three follow the noun's gender.",
 tips:[
  "First find the noun's gender, then pick the ending: -ý / -á / -é.",
  "Adjectives in -í, like moderní and abstraktní, don't change.",
  "Usually the older person or the woman suggests tykání: Můžeme si tykat?"
 ],
 err:"Saying \"ta obraz\". obraz is masculine: ten obraz.",
 ex:[
  ["Ten obraz je modrý a žlutý.","This painting is blue and yellow."],
  ["Ta kočka je tlustá.","This cat is fat."],
  ["To je krásné okno.","That's a beautiful window."]
 ],
 more:[
  {
   h:"Tykání: saying \"ty\"",
   p:"\"vy\" is formal, \"ty\" is friendly. When you switch, the verb changes too: jste → jsi, máte → máš, and names take the vocative: Kláro!, Tomáši!",
   ex:[["Můžeme si tykat? – {g:Ráda|Rád}!","Can we say \"ty\"? – Gladly!"],["Dárek pro tebe.","A present for you."]]
  }
 ],
 q:[
  ["Which means \"this statue\"?",["ta socha","ten socha","to socha"]],
  ["Which means \"The window is big\"?",["Okno je velké.","Okno je velký.","Okno je velká."]],
  ["Which one never changes?",["moderní","velký","starý"]]
 ]
},
{
 d:14,
 t:"Family and possessives: můj, tvůj, jeho, její, náš",
 what:"Possessives follow the noun's gender too: můj bratr, moje sestra, moje jméno. jeho (his) and její (her) don't change; they depend on the owner.",
 rows:[
  ["můj / moje","masc. / fem.-neut.","my"],
  ["tvůj / tvoje","","your (informal)"],
  ["jeho","owner is a man","his"],
  ["její","owner is a woman","her"],
  ["náš / naše","","our"],
  ["váš / vaše","","your (formal, plural)"]
 ],
 cmp:"Like English his / her, jeho and její depend on the owner. But můj, tvůj, náš change with the noun, which English never does.",
 tips:[
  "můj and tvůj go with masculine nouns, moje and tvoje with feminine and neuter nouns.",
  "Choose jeho / její by the owner, not by the noun.",
  "In speech you also hear má, tvá instead of moje, tvoje."
 ],
 err:"Saying \"můj sestra\". sestra is feminine: moje sestra.",
 ex:[
  ["To je moje máma a můj táta.","This is my mum and my dad."],
  ["To je tvůj bratr?","Is that your brother?"],
  ["Její koláče jsou nejlepší.","Her koláče are the best."]
 ],
 more:[
  {
   h:"A concert ticket: lístek na …",
   p:"\"A ticket for …\" = lístek na + accusative: lístek na koncert, dva lístky na balet.",
   ex:[
    ["Mám dva lístky na koncert.","I have two tickets for a concert."],
    ["Jdeš? – Jdu!","Are you coming? – I'm coming!"]
   ]
  }
 ],
 q:[
  ["Which means \"my sister\"?",["moje sestra","můj sestra","moje sestry"]],
  ["A woman's cakes: \"… koláče\"",["její","jeho","jejího"]]
 ]
},
{
 d:15,
 t:"Plurals: obrazy, lístky, chlebíčky · lidé",
 what:"Plurals usually end in -y, -e or -a: obraz → obrazy, lístek → lístky (the e drops), věta → věty, chlebíček → chlebíčky. Some words are always plural: housle (violin), šaty (dress), záda (back). člověk → lidé is irregular.",
 rows:[
  ["obraz → obrazy","masc. inanimate: -y","paintings"],
  ["lístek → lístky","-ek → -ky","tickets"],
  ["věta → věty","fem. -a → -y","movements, sentences"],
  ["vajíčko → vajíčka","neut. -o → -a","eggs"],
  ["člověk → lidé","irregular","person → people"],
  ["housle, šaty","always plural","violin, dress"]
 ],
 cmp:"English mostly adds -s. Czech plural endings depend on the gender and the ending of the noun.",
 tips:[
  "In words ending in -ek the e drops: lístek → lístky, chlebíček → chlebíčky.",
  "Plural verb: lidé čekají, housle jsou.",
  "With 2–4 use this plural; from 5 up there is another form: dva chlebíčky, pět chlebíčků."
 ],
 err:"Saying \"housle je fantastická\". housle is plural: housle jsou fantastické.",
 ex:[
  ["Housle jsou fantastické.","The violins are fantastic."],
  ["Dva chlebíčky, prosím.","Two chlebíčky, please."],
  ["Lidé jsou elegantní.","The people are elegant."]
 ],
 more:[
  {
   h:"Concert manners",
   p:"People don't clap between the movements (věty) of a symphony; everybody claps at the end. tleskat = to clap.",
   ex:[["Lidé tleskají potom.","People clap afterwards."],["Netleskám. Slibuju!","I won't clap. I promise!"]]
  }
 ],
 q:[
  ["What is the plural of \"lístek\"?",["lístky","lísteky","lístka"]],
  ["Which means \"people\"?",["lidé","člověky","lidi jsou"]]
 ]
},
{
 d:16,
 t:"Telling the time: Kolik je hodin? V kolik?",
 what:"To ask the time: Kolik je hodin? Answers: je jedna hodina, jsou dvě / tři / čtyři hodiny, je pět hodin. \"At what time?\" = V kolik? Answers: v deset (at ten), ve dvě (at two). Parts of the day: ráno, dopoledne, odpoledne, večer.",
 rows:[
  ["je jedna hodina","1","it's one o'clock"],
  ["jsou dvě hodiny","2–4: jsou … hodiny","it's two o'clock"],
  ["je pět hodin","5+: je … hodin","it's five o'clock"],
  ["v deset, ve dvě","v / ve + number","at ten, at two"],
  ["čtvrt na deset","quarter + next hour","a quarter past nine"],
  ["dopoledne / odpoledne","","in the morning / afternoon"]
 ],
 cmp:"In English \"it's … o'clock\" never changes. In Czech the verb and the noun change with the number: jsou dvě hodiny, je pět hodin.",
 tips:[
  "\"čtvrt na deset\" means \"a quarter towards ten\": 9:15. Czech always looks at the next hour.",
  "mít čas = to have time: Máte čas? Nemám čas.",
  "přesně = exactly, on time: přesně v deset."
 ],
 err:"Saying \"je dvě hodiny\". With 2–4: jsou dvě hodiny.",
 ex:[
  ["Kolik je hodin? – Je devět hodin.","What time is it? – It's nine o'clock."],
  ["Schůzka je v deset.","The meeting is at ten."],
  ["Odpoledne nemám čas.","I don't have time in the afternoon."]
 ],
 more:[
  {
   h:"9:15 and 9:30",
   p:"Quarters and halves look at the next hour: čtvrt na deset (9:15), půl desáté (9:30). We practise \"half past\" again in lesson 17.",
   ex:[["Je čtvrt na deset.","It's a quarter past nine."],["Je půl desáté.","It's half past nine."]]
  }
 ],
 q:[
  ["Which means \"It's three o'clock\"?",["Jsou tři hodiny.","Je tři hodin.","Jsou tři hodin."]],
  ["Which means \"At what time?\"",["V kolik?","Kolik je hodin?","Kdy je hodina?"]]
 ]
},
{
 d:17,
 t:"Time revision: za pět minut sedm, v půl desáté",
 what:"\"… to\" uses za + minutes: za pět minut sedm (five to seven). \"Half past\" looks at the next hour: půl osmé (7:30), půl desáté (9:30). \"At …\" uses v: v osm, v půl desáté, ve čtvrt na osm.",
 rows:[
  ["za pět minut sedm","za + minutes + hour","five to seven"],
  ["půl osmé","half + next hour","half past seven"],
  ["v půl desáté","v + half","at half past nine"],
  ["čtvrt na osm","","a quarter past seven"],
  ["dvě a půl hodiny","duration","two and a half hours"],
  ["začátek · konec","","start · end"]
 ],
 cmp:"English \"half past seven\" looks back. Czech \"půl osmé\" (half of the eighth) looks forward.",
 tips:[
  "Half hours use an ordinal: půl osmé, půl deváté, půl desáté.",
  "Duration and clock time are different: dvě a půl hodiny (how long), v půl třetí (when).",
  "At the theatre, leave your coat at the cloakroom: šatna."
 ],
 err:"Saying \"půl sedmé\" for 7:30. It is půl osmé.",
 ex:[
  ["Je za pět minut sedm.","It's five to seven."],
  ["Konec je v půl desáté.","The end is at half past nine."],
  ["Balet je dvě a půl hodiny.","The ballet is two and a half hours long."]
 ],
 more:[
  {
   h:"At the theatre",
   p:"šatna (cloakroom), program (programme), balkon (balcony), řada (row), místo (seat). Lístek na balkon = a balcony ticket.",
   ex:[["Kde jsou naše místa?","Where are our seats?"],["Balkon, první řada.","Balcony, first row."]]
  }
 ],
 q:[
  ["Which is 7:30?",["půl osmé","půl sedmé","sedm a půl hodin"]],
  ["Which means \"five to seven\"?",["za pět minut sedm","pět minut po sedmé","sedm a pět"]]
 ]
},
{
 d:18,
 t:"Reflexive verbs: dívat se, těšit se, dát si",
 what:"Some Czech verbs come with se or si, which is part of the verb: dívat se (to watch), těšit se (to look forward), bát se (to be afraid), dát si (to have something to eat or drink). se / si goes to the second place in the sentence.",
 rows:[
  ["dívám se, díváme se","dívat se","I watch, we watch"],
  ["těším se","těšit se","I'm looking forward to it"],
  ["bojím se","bát se","I'm afraid"],
  ["dám si, dáš si","dát si","I'll have, will you have"],
  ["na co se díváme?","dívat se na + acc.","what are we watching?"],
  ["odpočívat","no se","to rest"]
 ],
 cmp:"Like \"enjoy yourself\" in English, but in Czech many everyday verbs need se / si, and it is a separate word.",
 tips:[
  "se / si goes to the second place: Já se dívám…, Na co se díváme?",
  "dívat se na + accusative: dívám se na film, na fotbal.",
  "těšit se na + accusative: Těším se na sobotu."
 ],
 err:"Saying \"Dívám na film\". se is missing: Dívám se na film.",
 ex:[
  ["Na co se díváme?","What are we watching?"],
  ["Těším se!","I'm looking forward to it!"],
  ["Dáš si popcorn, nebo pivo?","Will you have popcorn or beer?"]
 ],
 more:[
  {
   h:"The week again",
   p:"Days with v / ve: v pondělí kurz, v úterý galerie, ve středu koncert, ve čtvrtek balet, v pátek kino, v sobotu muzeum, v neděli odpočíváme.",
   ex:[["V neděli odpočíváme.","On Sunday we rest."],["V sobotu je muzeum.","On Saturday there's the museum."]]
  }
 ],
 q:[
  ["Which means \"I'm watching a film\"?",["Dívám se na film.","Dívám na film.","Se dívám film."]],
  ["Which means \"I'm afraid\"?",["Bojím se.","Bát se.","Bojím si."]]
 ]
},
{
 d:19,
 t:"muset: to have to · vstávat, učit se",
 what:"muset = to have to, must: musím, musíš, musí, musíme, musíte, musí. An infinitive follows: musím uklízet. For a place there is a short form: musím do muzea (I have to go to the museum). Everyday routine verbs: vstávat (to get up), učit se (to study), uklízet (to tidy up), vařit (to cook).",
 rows:[
  ["musím, musíš, musí","muset","I / you / he must"],
  ["musím do muzea","muset + do + place","I have to go to the museum"],
  ["vstávám, nevstávám","vstávat","I get up, I don't get up"],
  ["učím se","učit se","I'm studying"],
  ["každý den / každou sobotu","","every day / every Saturday"],
  ["mám volno","mít volno","I'm free, I have time off"]
 ],
 cmp:"Like English \"have to\" + verb. But for a place, Czech can drop the verb: Musím do práce (I have to go to work).",
 tips:[
  "muset + infinitive: musím jít, musím uklízet.",
  "\"I have to go to…\" can drop the verb: Musím do práce.",
  "Negative nemusím = I don't have to (not \"I mustn't\")."
 ],
 err:"Thinking \"nemusím\" means \"I mustn't\". It means \"I don't have to\".",
 ex:[
  ["Dopoledne musím do muzea.","In the morning I have to go to the museum."],
  ["V sobotu nevstávám v šest.","On Saturday I don't get up at six."],
  ["Odpoledne se učím česky.","In the afternoon I study Czech."]
 ],
 more:[
  {
   h:"Housework",
   p:"uklízet (to tidy, to clean), mýt nádobí (to wash the dishes), prát / pračka (to do laundry / washing machine), nakoupit (to do the shopping).",
   ex:[
    ["Nádobí umyju večer.","I'll wash the dishes this evening."],
    ["Odpoledne nakoupím.","I'll do the shopping in the afternoon."]
   ]
  }
 ],
 q:[
  ["Which means \"I have to go\"?",["Musím jít.","Musím jdu.","Mám jít musím."]],
  ["What does \"nemusím\" mean?",["I don't have to","I mustn't","I don't want to"]]
 ]
},
{
 d:20,
 t:"mi / mě: bolí mě, je mi teplo, mně je … let",
 what:"Some feelings are said with \"to me\" in Czech: Je mi teplo (I'm hot, lit. it is warm to me), Je mi zima (I'm cold), Je mi špatně (I feel unwell). For pain use bolí mě (it hurts me): bolí mě hlava. Age: Je mi třicet let / Mně je sedmdesát dva.",
 rows:[
  ["je mi teplo","mi = to me","I'm hot"],
  ["je mi zima","","I'm cold"],
  ["bolí mě hlava","mě = me","I have a headache"],
  ["bolí mě nohy","plural also bolí","my legs hurt"],
  ["je mi třicet let","age","I'm thirty"],
  ["mám žízeň","mít","I'm thirsty"]
 ],
 cmp:"English says \"I am cold\". Czech says \"it is cold to me\": Je mi zima.",
 tips:[
  "Age: 1 rok, 2–4 roky, 5+ let: je mi pět let.",
  "For emphasis put mně first: Mně je teplo (I'm hot, at least).",
  "Mě nebolí nic = nothing hurts me (a double negative is normal)."
 ],
 err:"Saying \"Jsem teplo\". It is Je mi teplo.",
 ex:[
  ["Bolí mě nohy.","My legs hurt."],
  ["Je mi teplo. A mám žízeň.","I'm hot. And I'm thirsty."],
  ["Mně je sedmdesát dva!","I'm seventy-two!"]
 ],
 more:[
  {
   h:"At the museum",
   p:"vstupenka (ticket), sleva (discount), senioři (over-65s), výtah (lift), schody (stairs), pěšky (on foot).",
   ex:[["Senioři mají slevu.","Seniors get a discount."],["Jdeme pěšky!","We're walking!"]]
  }
 ],
 q:[
  ["Which means \"I'm cold\"?",["Je mi zima.","Jsem zima.","Mám zima."]],
  ["Which means \"I have a headache\"?",["Bolí mě hlava.","Bolím hlavu.","Mám bolí hlava."]]
 ]
},
{
 d:21,
 t:"Directions: kam? do, přes, podél · rovně, doleva, doprava",
 what:"Where to? = kam? In the answer use do + the genitive: do Troji, do parku. Across: přes (přes most). Along: podél (podél Vltavy). Direction words don't change: rovně (straight on), doleva (left), doprava (right). Going by vehicle: jet (this trip), jezdit (regularly).",
 rows:[
  ["kam?","","where to?"],
  ["do Troji, do parku","do + genitive","to Troja, to the park"],
  ["přes most","přes + accusative","over the bridge"],
  ["podél Vltavy","podél + genitive","along the Vltava"],
  ["rovně · doleva · doprava","","straight on · left · right"],
  ["jedu / jezdím","jet / jezdit","I'm going / I go"]
 ],
 cmp:"English uses \"where\" for both place and direction. Czech has kde? (where) and kam? (where to).",
 tips:[
  "kde? and kam? are different: Kde jsi? – V parku. Kam jedeš? – Do parku.",
  "jet = one trip now, jezdit = a habit.",
  "na kole = by bike (on the bike)."
 ],
 err:"Saying \"Jedu v parku\". Going somewhere: Jedu do parku.",
 ex:[
  ["Kam jedeme? – Do Troji.","Where are we going? – To Troja."],
  ["Nejdřív rovně, potom doleva.","First straight on, then left."],
  ["Přes most a do parku.","Over the bridge and into the park."]
 ],
 more:[
  {
   h:"jet and jezdit",
   p:"jet = a particular trip (now, today): Dnes jedu do Troji. jezdit = regularly: Jezdím na kole každý den.",
   ex:[["Jezdíte každý den?","Do you ride every day?"],["Dnes jedu do Troji.","Today I'm going to Troja."]]
  }
 ],
 q:[
  ["Which means \"I'm going to the park\"?",["Jedu do parku.","Jedu v parku.","Jedu na park."]],
  ["Which means \"left\" (direction)?",["doleva","vlevo jet","levá"]]
 ]
},
{
 d:22,
 t:"At the doctor's: Co vás trápí? · bolí mě · od kdy?",
 what:"The doctor asks \"Co vás trápí?\" (What's the problem?). Pain: bolí mě hlava / břicho; for the throat: bolí mě v krku. Temperature: mám horečku. How long: od kdy? – od neděle (since Sunday). The doctor's instructions are imperatives: posaďte se, otevřete pusu, dýchejte.",
 rows:[
  ["Co vás trápí?","","What's the problem?"],
  ["bolí mě hlava / břicho","","I have a headache / stomach ache"],
  ["bolí mě v krku","phrase","I have a sore throat"],
  ["mám horečku","mít + accusative","I have a temperature"],
  ["od kdy? – od neděle","od + genitive","since when? – since Sunday"],
  ["posaďte se, otevřete","imperative (vy)","sit down, open"]
 ],
 cmp:"English \"since Sunday\" is od neděle in Czech.",
 tips:[
  "The formal imperative usually ends in -te: otevřete, dýchejte, posaďte se.",
  "Get well soon: Uzdravte se! (formal), Uzdrav se! (informal).",
  "In Czechia a sick note is called a neschopenka."
 ],
 err:"Saying \"Mám bolest hlava\". The natural phrase is Bolí mě hlava.",
 ex:[
  ["Je mi špatně. Bolí mě hlava.","I feel unwell. I have a headache."],
  ["Od kdy? – Od neděle.","Since when? – Since Sunday."],
  ["Tři dny doma a hodně pít.","Three days at home and drink a lot."]
 ],
 more:[
  {
   h:"žádný: no, not any",
   p:"žádný means \"no / not any\" in a negative sentence and follows the noun's gender: žádná práce, žádné běhání.",
   ex:[["Tento týden žádná práce.","No work this week."],["A žádné běhání!","And no running!"]]
  }
 ],
 q:[
  ["Which means \"I have a sore throat\"?",["Bolí mě v krku.","Bolí mě krk v.","Mám krk."]],
  ["Which means \"since Sunday\"?",["od neděle","v neděli","do neděle"]]
 ]
},
{
 d:23,
 t:"Polite requests: Máte chvilku? Můžete mi pomoct? Chtěl/a bych…",
 what:"Polite phrases for formal situations: Máte chvilku? (Do you have a moment?), Můžete mi pomoct? (Can you help me?), Chtěla bych… / Chtěl bych… (I would like…). Chtěl/a bych changes with the speaker's gender. Signs: otevřeno (open), zavřeno (closed).",
 rows:[
  ["Máte chvilku?","","Do you have a moment?"],
  ["Můžete mi pomoct?","moci + infinitive","Can you help me?"],
  ["chtěla bych / chtěl bych","woman / man","I would like"],
  ["musím podepsat","muset + infinitive","I have to sign"],
  ["otevřeno / zavřeno","","open / closed"],
  ["od osmi do pěti","od … do …","from eight to five"]
 ],
 cmp:"Like English \"I would like\", but in Czech you can hear whether a man or a woman is speaking.",
 tips:[
  "chci (I want) is direct; chtěl/a bych is more polite.",
  "Informal forms: Máš chvilku? Můžeš mi pomoct?",
  "Opening hours: od osmi do pěti (the numbers change after od and do)."
 ],
 err:"A woman saying \"chtěl bych\". A woman says chtěla bych.",
 ex:[
  ["Máte chvilku? Můžete mi pomoct?","Do you have a moment? Can you help me?"],
  ["{g:Chtěla|Chtěl} bych jít na úřad.","I would like to go to the office."],
  ["V pátek je zavřeno.","On Friday it's closed."]
 ],
 more:[
  {
   h:"On the form",
   p:"formulář (form), adresa (address), číslo pasu (passport number), zaměstnavatel (employer), razítko (stamp), podpis (signature), datum (date).",
   ex:[["Tady potřebujete razítko.","You need a stamp here."],["Tady dole. A datum.","Down here. And the date."]]
  }
 ],
 q:[
  ["How does a man say \"I would like\"?",["chtěl bych","chtěla bych","chtěli bych"]],
  ["Which means \"closed\"?",["zavřeno","otevřeno","zavřít"]]
 ]
},
{
 d:24,
 t:"The future: bude, koupím, pojedeme, upeču",
 what:"There are two ways to talk about the future. 1) The future of být: budu, budeš, bude… (bude jí šedesát = she'll be sixty). 2) Verbs for a job you will finish use their present form for the future: koupím (I'll buy), upeču (I'll bake), zapomene (he'll forget), pojedeme (we'll go).",
 rows:[
  ["bude, budou","být → future","will be"],
  ["budu se učit","budu + infinitive","I'll learn"],
  ["koupím","koupit (finished action)","I'll buy"],
  ["upeču","upéct","I'll bake"],
  ["pojedeme","jet → pojedeme","we'll go"],
  ["zapomene","zapomenout","he'll forget"]
 ],
 cmp:"English always uses \"will\". In Czech some verbs already mean the future in their present form.",
 tips:[
  "kupuju = I'm buying (now), koupím = I'll buy (and finish).",
  "For \"I'll go\" add po-: jedu → pojedu, jdu → půjdu.",
  "On the phone: Máš chvilku? Poslouchej… Ahoj, pusu!"
 ],
 err:"Saying \"budu koupit\". For a finished action, don't use budu: koupím.",
 ex:[
  ["Bude jí šedesát.","She'll be sixty."],
  ["Koupím lístky.","I'll buy the tickets."],
  ["Pojedeme vlakem.","We'll go by train."]
 ],
 more:[
  {
   h:"A surprise party",
   p:"oslava (party), narozeniny (birthday, always plural), překvapení (surprise), dárek (present), kytky (flowers).",
   ex:[
    ["Máma má příští sobotu narozeniny.","Mum has her birthday next Saturday."],
    ["Máma nic neví. Pšt!","Mum knows nothing. Shh!"]
   ]
  }
 ],
 q:[
  ["Which means \"I'll buy\"?",["koupím","budu koupit","kupuju"]],
  ["Which means \"We'll go by train\"?",["Pojedeme vlakem.","Jedeme vlakem byli.","Budeme jet vlak."]]
 ]
},
{
 d:25,
 t:"Travelling by: tramvají, metrem, autobusem",
 what:"\"By (tram, bus…)\" uses the instrumental case, with no preposition: jet tramvají, metrem, autobusem, autem, vlakem. On foot: pěšky. On public transport: nastupovat (to get on), vystupovat (to get off), zastávka (stop).",
 rows:[
  ["tramvaj → tramvají","fem.: -í","by tram"],
  ["metro → metrem","neut.: -em","by metro"],
  ["autobus → autobusem","masc.: -em","by bus"],
  ["auto → autem","","by car"],
  ["vlak → vlakem","","by train"],
  ["pěšky","no change","on foot"]
 ],
 cmp:"English says \"by bus\". Czech has no word for \"by\"; the ending does the job: autobusem.",
 tips:[
  "No preposition with vehicles: jedu metrem (not \"s metrem\").",
  "The bike is the exception: na kole (by bike).",
  "In Prague you stamp a paper ticket when you get on: označit jízdenku."
 ],
 err:"Saying \"Jedu s autobusem\". It is just Jedu autobusem.",
 ex:[
  ["Jedeme tramvají.","We're going by tram."],
  ["Do práce jezdím metrem.","I go to work by metro."],
  ["Příští zastávka – Křižíkova. Vystupujeme!","Next stop Křižíkova. We're getting off!"]
 ],
 more:[
  {
   h:"Ticket check",
   p:"revizor (inspector), kontrola jízdenek (ticket check), pokuta (fine), zaplatit hned (to pay at once).",
   ex:[["Kontrola jízdenek!","Ticket check!"],["Když platím hned, osm set.","If I pay now, eight hundred."]]
  }
 ],
 q:[
  ["Which means \"by metro\"?",["metrem","s metrem","metrou"]],
  ["Which means \"by tram\"?",["tramvají","tramvajem","s tramvaj"]]
 ]
},
{
 d:26,
 t:"The past tense: byl / byla jsem",
 what:"The past is made with the -l form of the verb + být: byl jsem (man), byla jsem (woman), byli jsme (we). In the third person být is left out: Petr jel, máma byla. The -l form follows the speaker's gender and number: -l (man), -la (woman), -li (plural).",
 rows:[
  ["byl jsem / byla jsem","man / woman","I was"],
  ["byl jste / byla jste","vy, one person","you were"],
  ["byli jsme","plural","we were"],
  ["jel / jela / jeli","jet","went (by vehicle)"],
  ["dělal jsem","dělat","I did"],
  ["měl jsem","mít","I had"]
 ],
 cmp:"In English \"I was\" is the same for everyone. In Czech the past form shows the speaker's gender: byl / byla.",
 tips:[
  "jsem, jsi, jsme, jste go to the second place: V sobotu jsem byla v Brně.",
  "No helper verb in the third person: Petr zmokl, máma plakala.",
  "Negative: add ne- to the -l form: neměl jsem, nebyla jsem."
 ],
 err:"Starting with \"Jsem byla\". jsem goes second: Byla jsem v Brně.",
 ex:[
  ["O víkendu {g:jsem byla|jsem byl} v Brně.","At the weekend I was in Brno."],
  ["Jeli jsme vlakem.","We went by train."],
  ["Pršelo celý den.","It rained all day."]
 ],
 more:[
  {
   h:"Weather in the past",
   p:"Weather verbs without a subject use neuter -lo: pršelo (it rained), bylo krásně (it was lovely), svítilo slunce (the sun was shining).",
   ex:[["Ráno svítilo slunce.","In the morning the sun was shining."],["Bylo krásně!","It was lovely!"]]
  }
 ],
 q:[
  ["How does a woman say \"I was in Prague\"?",["Byla jsem v Praze.","Byl jsem v Praze.","Jsem byla v Praze."]],
  ["Which means \"It rained\"?",["Pršelo.","Pršel.","Prší bylo."]]
 ]
},
{
 d:27,
 t:"Numbers and nouns: koruna – koruny – korun",
 what:"After a number a Czech noun has three forms: with 1 the singular (jedna koruna, jedno pivo), with 2–4 the plural (dvě koruny, tři piva), and from 5 up the genitive plural (pět korun, pět piv). The rule is the same for all nouns.",
 rows:[
  ["jedna koruna","1","one crown"],
  ["dvě, tři, čtyři koruny","2–4","two, three, four crowns"],
  ["pět korun","5+","five crowns"],
  ["jedno pivo · dvě piva · pět piv","","beer"],
  ["jeden hermelín · dva hermelíny","","hermelín"],
  ["zvlášť, nebo dohromady?","","separately or together?"]
 ],
 cmp:"English has one plural for 2 and for 5. Czech has a different form from 5 up.",
 tips:[
  "In prices you hear \"korun\" most, because most prices are 5 or more.",
  "The same rule works for every noun: jedna káva, dvě kávy, pět káv.",
  "The bill: Zaplatíme! or Platím, prosím."
 ],
 err:"Saying \"pět piva\". From 5 up: pět piv.",
 ex:[
  ["Velké pivo stojí padesát devět korun.","A large beer costs fifty-nine crowns."],
  ["Dvě velká točená, prosím!","Two large draught beers, please!"],
  ["Pět piv?! Já mám jenom dvě!","Five beers?! I only had two!"]
 ],
 more:[
  {
   h:"At the pub",
   p:"hospoda (pub), točené (draught), tácek (beer mat), čárka (line), Na zdraví! (Cheers!), spropitné (tip).",
   ex:[["Na zdraví!","Cheers!"],["Ještě jedno, prosím!","One more, please!"]]
  }
 ],
 q:[
  ["Which means \"five beers\"?",["pět piv","pět piva","pět pivo"]],
  ["Which means \"three crowns\"?",["tři koruny","tři korun","tři koruna"]]
 ]
},
{
 d:28,
 t:"Three tenses together · formal language",
 what:"When you present a project you use all three tenses: past (byli jsme na stavbě), present (Karlín je historický) and future (na střeše bude zahrada, stavba začne na jaře). With a client always use \"vy\": Posaďte se, Dáte si kávu?, vám (to you).",
 rows:[
  ["byli jsme, viděli jsme","past","we were, we saw"],
  ["je, jsou","present","is, are"],
  ["bude, budou","future (být)","will be"],
  ["začne, zůstane","finished action","will start, will stay"],
  ["Posaďte se, prosím.","formal imperative","Please sit down."],
  ["vám, vás","formal \"you\"","to you, you"]
 ],
 cmp:"English uses \"will\" for the future. Czech uses bude, or the present form of verbs like začne, zůstane.",
 tips:[
  "For the future with an adjective: dům bude hotový.",
  "Formal phrases: Dáte si…? Těším se na spolupráci.",
  "Number + flats: dvacet čtyři bytů (the 5+ rule)."
 ],
 err:"Saying \"Stavba bude začne\". One verb is enough: Stavba začne.",
 ex:[
  ["Minulý měsíc jsme byli na stavbě.","Last month we were at the site."],
  ["Na střeše bude zahrada.","There will be a garden on the roof."],
  ["Hotové to bude za dva roky.","It will be ready in two years."]
 ],
 more:[
  {
   h:"Meeting language",
   p:"Posaďte se (sit down), prezentovat (to present), rozpočet (budget), vysvětlit (to explain), spolupráce (working together).",
   ex:[
    ["Pan Dvořák vám to vysvětlí.","Mr Dvořák will explain it to you."],
    ["Těším se na spolupráci.","I look forward to working together."]
   ]
  }
 ],
 q:[
  [
   "Which means \"There will be a garden on the roof\"?",
   ["Na střeše bude zahrada.","Na střeše je zahrada byla.","Na střeše budu zahrada."]
  ],
  ["Which means \"Work will start\"?",["Stavba začne.","Stavba bude začne.","Stavba začala bude."]]
 ]
},
{
 d:29,
 t:"líbí se mi: to like · review of the first month",
 what:"líbí se mi = I like it (it pleases me). The thing you like is the subject: Líbí se mi Vltava (the Vltava pleases me). It stays líbí se in the plural too: Líbí se mi staré domy. Question: Co se vám líbí? (formal), Co se ti líbí? (informal).",
 rows:[
  ["líbí se mi","mi = to me","I like it"],
  ["nelíbí se mi","","I don't like it"],
  ["co se vám líbí?","formal","what do you like?"],
  ["co se ti líbí?","informal","what do you like?"],
  ["mám rád / ráda","habit, love","I like, I love"],
  ["nejvíc","","most"]
 ],
 cmp:"Like English \"it pleases me\": the thing you like is the subject, and you are \"to me\".",
 tips:[
  "líbí se mi is more for how things look and first impressions; mám rád is for habits and love.",
  "For \"I like Prague\" both work: Líbí se mi Praha / Mám {g:ráda|rád} Prahu.",
  "This lesson brings together the phrases of the whole first month. Retell the talk in your own words."
 ],
 err:"Saying \"Líbím Prahu\". It is Líbí se mi Praha.",
 ex:[
  ["Líbí se mi Vltava a staré domy.","I like the Vltava and the old houses."],
  ["Nelíbí se mi tramvaj dvacet dva.","I don't like tram twenty-two."],
  ["Co se vám v Praze líbí nejvíc?","What do you like most in Prague?"]
 ],
 more:[
  {
   h:"Congratulations and thanks",
   p:"Gratuluju! (Congratulations!), Jsem na vás hrdý / hrdá (I'm proud of you), Děkuju za všechno (Thank you for everything).",
   ex:[["Gratuluju!","Congratulations!"],["Na tenhle kurz nikdy nezapomenu.","I'll never forget this course."]]
  }
 ],
 q:[
  ["Which means \"I like Prague\"?",["Líbí se mi Praha.","Líbím Prahu.","Mi líbí Praha se."]],
  ["Which is the formal \"What do you like?\"",["Co se vám líbí?","Co se ti líbí?","Co líbíte?"]]
 ]
}
];
