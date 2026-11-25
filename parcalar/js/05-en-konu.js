/* çeviri en: konu (CEVIRI.en.K; İngilizce anlatım çeviri değil, ayrı yazıldı). scripts/donustur.rb ile icerik/mufredat.json'dan üretildi; elle düzenleme. */
CEVIRI.en=CEVIRI.en||{};
CEVIRI.en.K=[
{
 d:1,
 t:"Czech sounds · jsem, jste",
 what:"Czech is read as it is written: each letter always has the same sound. To introduce yourself, say Jsem…, Jmenuji se…, Bydlím…; to ask the question back, A vy? is enough.",
 rows:[
  ["c","ts","co (tso) = what"],
  ["j","y","jmenuji (ymenuyi) = my name is"],
  ["ě","ye","děkuji (dyekuyi) = thank you"],
  ["š","sh","těší (tyeshee) = pleases"],
  ["jsem","já jsem","I am"],
  ["jste","vy jste","you are (formal)"]
 ],
 cmp:"Like English \"I am\" and \"you are\", but in Czech \"I\" and \"you\" are usually left out: Jsem z Kanady.",
 tips:[
  "The stress is always on the first syllable: DĚ-ku-ji, NA-ho-ře.",
  "A vowel with a stroke is twice as long: paní = panee.",
  "To ask the same question back, just say A vy? (And you?)."
 ],
 err:"Reading c as in \"cat\". In Czech, c is always \"ts\".",
 ex:[
  ["Jak se jmenujete? – Jmenuji se {A}. A vy?","What's your name? – My name is {A}. And you?"],
  ["Kde bydlíte? – Bydlím nahoře.","Where do you live? – I live upstairs."],
  ["Odkud jste? – Jsem z Kanady.","Where are you from? – I'm from Canada."]
 ],
 more:[
  {
   h:"paní",
   p:"Put paní before the surname of a woman you don't know well: paní Nováková. It stays the same when you speak to her: Na shledanou, paní Nováková!",
   ex:[
    ["Těší mě, paní Nováková.","Nice to meet you, Mrs Nováková."],
    ["Dobrý den, paní Nováková!","Hello, Mrs Nováková!"]
   ]
  }
 ],
 q:[
  ["Which one is \"And you?\"",["A vy?","Odkud jste?","Těší mě."]],
  ["Which one is \"Where do you live?\"",["Kde bydlíte?","Jak se jmenujete?","Mluvíte česky?"]]
 ]
},
{
 d:2,
 t:"být: jsem, jsi, je… · Kdo je to?",
 what:"být (to be) is the most important Czech verb; its form changes with each person. The pronoun (já, vy…) is usually left out: Jsem architekt = I am an architect.",
 rows:[
  ["já jsem","","I am"],
  ["ty jsi","informal","you are"],
  ["on / ona je","he / she","he / she is"],
  ["my jsme","","we are"],
  ["vy jste","formal; plural","you are"],
  ["oni jsou","","they are"]
 ],
 cmp:"Like am / is / are, but Czech has a different form for each person: jsem, jsi, je, jsme, jste, jsou.",
 tips:[
  "ty: for friends and family. vy: for people you don't know, at work, and for more than one person.",
  "For people ask Kdo je to? (Who is it?), for things Co je to? (What is it?).",
  "There is no \"a\" or \"an\": Jsem architektka = I am an architect."
 ],
 err:"Saying \"Já je architekt\". With já comes jsem: Já jsem architekt.",
 ex:[
  ["Kdo je to? – To je pan Dvořák. On je šéf.","Who is that? – That's Mr Dvořák. He's the boss."],
  ["Jsem {g:architektka|architekt}, ale dělám makety.","I'm an architect, but I make models."],
  ["Oni jsou taky kolegové.","They are colleagues too."]
 ],
 more:[
  {
   h:"pan and pane",
   p:"Use pan with a man's surname: pan Dvořák. When you speak to him directly, it changes: Dobrý den, pane Dvořáku!",
   ex:[["To je pan Dvořák.","That's Mr Dvořák."],["Dobrý den, pane Dvořáku!","Hello, Mr Dvořák!"]]
  }
 ],
 q:[
  ["Which one is \"they are\"?",["oni jsou","on je","my jsme"]],
  ["Which one is \"We are colleagues.\"?",["My jsme kolegové.","My jsou kolegové.","My jste kolegové."]]
 ]
},
{
 d:3,
 t:"ten, ta, to · velký, velká, velké",
 what:"Every Czech noun has a gender: masculine, feminine or neuter. \"This\" (ten, ta, to) and adjectives follow it: ten pokoj, ta kuchyně, to okno.",
 rows:[
  ["ten pokoj","masculine: ends in a consonant","this room"],
  ["ta kuchyně","feminine: -a, -e","this kitchen"],
  ["to okno","neuter: -o","this window"],
  ["velký pokoj","-ý","a big room"],
  ["velká kuchyně","-á","a big kitchen"],
  ["velké okno","-é","a big window"]
 ],
 cmp:"English has no gender for things; in Czech the noun, the adjective and \"this\" change together.",
 tips:[
  "A noun ending in a consonant is usually masculine: pokoj, stůl, byt. (postel is an exception: feminine.)",
  "A noun ending in -a is usually feminine (koupelna), one ending in -o is neuter (okno).",
  "dveře is always plural: Dveře jsou tam."
 ],
 err:"Saying \"velký kuchyně\". kuchyně is feminine: velká kuchyně.",
 ex:[
  ["Ta kuchyně je malá, ale hezká.","The kitchen is small, but nice."],
  ["Ten pokoj je velký!","The room is big!"],
  ["Co je to? – To je gauč.","What's that? – That's the sofa."]
 ],
 more:[
  {
   h:"tady and tam",
   p:"tady = here, tam = there. You use them a lot when you show someone a flat: Tady je kuchyně a tam je koupelna.",
   ex:[["Tady je lednice.","Here's the fridge."],["Koupelna je tam.","The bathroom is there."]]
  }
 ],
 q:[
  ["Which noun goes with \"ta\"?",["kuchyně","pokoj","okno"]],
  ["Which one is \"a big window\"?",["velké okno","velký okno","velká okno"]]
 ]
},
{
 d:4,
 t:"Present tense: -ám, -ím",
 what:"In Czech the end of the verb changes with the person. Verbs ending in -at take -ám, verbs ending in -it take -ím: běhat → běhám, cvičit → cvičím.",
 rows:[
  ["dělat","dělám · děláte","to do"],
  ["běhat","běhám · běháte","to run"],
  ["poslouchat","poslouchám · posloucháte","to listen"],
  ["cvičit","cvičím · cvičíte","to exercise"],
  ["kreslit","kreslím · kreslíte","to draw"],
  ["číst","čtu · čtete","to read (irregular)"]
 ],
 cmp:"In English only \"he / she\" adds -s; in Czech every person has its own ending: běhám (I run), běháte (you run).",
 tips:[
  "I: -ám / -ím; you (formal): -áte / -íte.",
  "Time words (ráno, večer, každý den) can go at the start or at the end.",
  "When you don't understand: Promiňte, nerozumím."
 ],
 err:"Saying \"Já běhat\". The verb changes: Já běhám.",
 ex:[
  ["Co děláte ráno? – Ráno běhám v parku.","What do you do in the morning? – I run in the park."],
  ["Večer cvičím doma.","In the evening I exercise at home."],
  ["Poslouchám hudbu a kreslím.","I listen to music and I draw."]
 ],
 more:[
  {
   h:"pane učiteli!",
   p:"To call a teacher: pane učiteli! (a man), paní učitelko! (a woman).",
   ex:[["Dobré ráno, pane učiteli!","Good morning, sir!"],["Promiňte, paní učitelko.","Excuse me, miss."]]
  }
 ],
 q:[
  ["Which one is \"I run\"?",["běhám","běhat","běháte"]],
  [
   "Which one is \"In the evening I exercise at home.\"?",
   ["Večer cvičím doma.","Večer cvičit doma.","Ráno cvičím doma."]
  ]
 ]
},
{
 d:5,
 t:"Numbers 1–10 · Máte…? · Kolik stojí?",
 what:"Numbers from 1 to 10. To ask if they have something: Máte…?; the answer is Máme. / Nemáme. To ask the price: Kolik stojí…?",
 rows:[
  ["jeden / jedna / jedno","masc. / fem. / neut.","one"],
  ["dva / dvě","masc. / fem.-neut.","two"],
  ["tři, čtyři","+ koruny","three, four"],
  ["pět, šest, sedm","+ korun","five, six, seven"],
  ["osm, devět, deset","+ korun","eight, nine, ten"],
  ["máte? · máme · nemáme","mít","do you have? · we have · we don't"]
 ],
 cmp:"In English the plural is the same after any number (five crowns). In Czech, 2–4 take one form and 5+ another: tři koruny, pět korun.",
 tips:[
  "1 and 2 follow the gender of the noun: jeden rohlík, jedna koruna, jedno vejce; dva rohlíky, dvě vejce.",
  "sedm and osm sound like \"sedum\", \"osum\".",
  "In a shop, Prosím? = Can I help you?"
 ],
 err:"Saying \"pět koruny\". After 5: pět korun.",
 ex:[
  ["Kolik stojí rohlík? – Rohlík stojí tři koruny.","How much is a rohlík? – A rohlík costs three crowns."],
  ["Máte sýr? – Ne, sýr nemáme.","Do you have cheese? – No, we don't."],
  ["Dvě jablka stojí deset korun.","Two apples cost ten crowns."]
 ],
 more:[
  {
   h:"koruna, koruny, korun",
   p:"1 koruna, 2–4 koruny, 5 and more korun. Prices always use these three forms.",
   ex:[["jedna koruna","one crown"],["tři koruny, šest korun","three crowns, six crowns"]]
  }
 ],
 q:[
  ["Which one is \"How much is it?\"",["Kolik stojí?","Máte…?","Prosím?"]],
  ["Which one is \"six crowns\"?",["šest korun","šest koruny","šest koruna"]]
 ]
},
{
 d:6,
 t:"Accusative: kávu, vodu · dám si, chci",
 what:"When you order or ask for something, the noun takes the accusative. A feminine noun in -a changes to -u: káva → kávu, voda → vodu. Most masculine and neuter nouns stay the same: čaj, dort, mléko.",
 rows:[
  ["káva → kávu","-a → -u","coffee"],
  ["voda → vodu","-a → -u","water"],
  ["čaj, dort","no change","tea, cake"],
  ["mléko","no change","milk"],
  ["dám si …","ordering","I'll have …"],
  ["chci … · nechci …","chtít","I want … · I don't want …"]
 ],
 cmp:"English nouns do not change when they are the object. In Czech, feminine nouns in -a do: Dám si kávu.",
 tips:[
  "The waiter asks Co si dáte?; your answer starts with Dám si …",
  "nebo = or: S mlékem, nebo bez mléka?",
  "s and bez change the noun too: s mlékem, bez mléka, bez cukru. Learn them as set phrases for now."
 ],
 err:"Saying \"Dám si káva\". In the accusative káva becomes kávu: Dám si kávu.",
 ex:[
  ["Dám si kávu s mlékem.","I'll have a coffee with milk."],
  ["Dám si vodu, čaj nechci.","I'll have water, I don't want tea."],
  ["Platíte kartou, nebo hotově?","Are you paying by card or in cash?"]
 ],
 more:[
  {
   h:"Platit, prosím!",
   p:"This is how you ask for the bill in a Czech café. The waiter asks Platíte kartou, nebo hotově?; you answer Platím kartou. or Platím hotově.",
   ex:[["Platit, prosím!","The bill, please!"],["Platím hotově.","I'm paying in cash."]]
  }
 ],
 q:[
  ["Which one is \"I'll have a coffee.\"?",["Dám si kávu.","Dám si káva.","Dám si kávy."]],
  ["Which one is \"without milk\"?",["bez mléka","s mlékem","bez mléko"]]
 ]
},
{
 d:7,
 t:"Numbers 11–30 · jet: jedu, jedeš",
 what:"Numbers 11–19 end in -náct. After 20 and 30 the units follow, as in English: dvacet pět = twenty-five. jet means to go by vehicle; its forms are irregular.",
 rows:[
  ["jedenáct, dvanáct","11, 12","eleven, twelve"],
  ["třináct … devatenáct","-náct","thirteen … nineteen"],
  ["dvacet, třicet","20, 30","twenty, thirty"],
  ["dvacet pět","20 + 5","twenty-five"],
  ["já jedu · ty jedeš","jet","I'm going · you're going"],
  ["my jedeme · vy jedete","jet","we're going · you're going"]
 ],
 cmp:"Like English -teen, Czech -náct makes 11–19: patnáct = fifteen.",
 tips:[
  "jet = to go by vehicle: metro, tram, car.",
  "After 5 and more use korun, minut, stanic (dvacet pět minut).",
  "The Prague metro has three lines: A, B, C. To switch lines you make a přestup (transfer)."
 ],
 err:"Saying \"dvacet pět koruny\". After a number ending in 5: dvacet pět korun.",
 ex:[
  ["Kam jedeš? – Jedu do práce.","Where are you going? – I'm going to work."],
  ["Jízdenka stojí třicet korun.","A ticket costs thirty crowns."],
  ["Jedu dvacet pět minut.","It takes me twenty-five minutes."]
 ],
 more:[
  {
   h:"jedenáct … devatenáct",
   p:"Some numbers get shorter before -náct: čtyři → čtrnáct, pět → patnáct, devět → devatenáct. The stress stays on the first syllable: PAT-náct.",
   ex:[["patnáct minut","fifteen minutes"],["devatenáct korun","nineteen crowns"]]
  }
 ],
 q:[
  ["Which one is \"fifteen\"?",["patnáct","pět","dvacet pět"]],
  ["Which one is \"you are going\"?",["jedeš","jedu","jedeme"]]
 ]
},
{
 d:8,
 t:"ty and vy: jsi, jste · Kolik je ti let?",
 what:"Use ty with friends and family, vy with people you don't know and at work. The verb changes too: jsi / jste, děláš / děláte. Age is said as \"to me are … years\": Je mi … let.",
 rows:[
  ["odkud jsi?","ty","where are you from?"],
  ["odkud jste?","vy","where are you from? (formal)"],
  ["co děláš?","ty","what do you do?"],
  ["co děláte?","vy","what do you do? (formal)"],
  ["jak se máš?","ty","how are you?"],
  ["kolik je ti let? · je mi … let","ty","how old are you? · I'm … years old"]
 ],
 cmp:"English has one \"you\"; Czech has two, and the verb ending changes: with ty usually -š (děláš, máš), with vy -te (děláte).",
 tips:[
  "With ty the verb usually ends in -š: děláš, máš, jedeš. jsi is the exception.",
  "Age: Je mi dvacet sedm let. After 1–4 you say roky; that comes later.",
  "To ask back, say A ty?; for age, say A tobě?"
 ],
 err:"Saying \"Jsem třicet jedna let\". The right way: Je mi třicet jedna let.",
 ex:[
  ["Jak se máš? – Mám se dobře. A ty?","How are you? – I'm fine. And you?"],
  ["Kolik je ti let? – Je mi dvacet sedm let.","How old are you? – I'm twenty-seven."],
  ["Co děláš? – Jsem grafička.","What do you do? – I'm a graphic designer."]
 ],
 more:[
  {
   h:"A ty? and A tobě?",
   p:"You ask most questions back with A ty? The age question uses \"to you\" (je ti), so you ask it back with A tobě?",
   ex:[["Je mi dvacet sedm let. A tobě?","I'm twenty-seven. And you?"],["Mám se dobře. A ty?","I'm fine. And you?"]]
  }
 ],
 q:[
  ["Which one is \"Where are you from?\" (informal)",["Odkud jsi?","Odkud jste?","Kde bydlíte?"]],
  ["Which one is \"I'm thirty-one.\"?",["Je mi třicet jedna let.","Jsem třicet jedna let.","Mám třicet jedna let."]]
 ]
},
{
 d:9,
 t:"Kde je…? · v, na · pod, vedle, u",
 what:"To ask where something is, say Kde je…?; for plurals Kde jsou…? After v (in) and na (on) the noun changes: krabice → v krabici, stůl → na stole. pod, vedle and u change the noun too.",
 rows:[
  ["v krabici","krabice → krabici","in the box"],
  ["v kuchyni","kuchyně → kuchyni","in the kitchen"],
  ["na stole","stůl → stole","on the table"],
  ["na gauči","gauč → gauči","on the sofa"],
  ["pod knihou","pod + -ou, -em","under the book"],
  ["vedle lednice · u dveří","vedle, u + -e, -í","next to the fridge · by the door"]
 ],
 cmp:"In English only the preposition shows the place. In Czech the noun changes too: v krabici, na stole.",
 tips:[
  "v = in (v krabici), na = on (na stole).",
  "pod (under), vedle and u (next to, by) change the noun too. Learn them as set phrases for now.",
  "For one thing say Kde je…?, for plurals Kde jsou…? (klíče, dveře)."
 ],
 err:"Saying \"v stůl\". For \"on\" use na, and the noun changes: na stole.",
 ex:[
  ["Kde je lampa? – Lampa je v krabici.","Where's the lamp? – The lamp is in the box."],
  ["Klíče jsou na stole.","The keys are on the table."],
  ["Telefon je na gauči, pod knihou.","The phone is on the sofa, under the book."]
 ],
 more:[
  {
   h:"tvůj, tvoje",
   p:"Informal \"your\": tvůj (masculine), tvoje (feminine, neuter, plural). For your own things: můj, moje.",
   ex:[["Tvoje lampa je v krabici.","Your lamp is in the box."],["Kde je můj telefon?","Where is my phone?"]]
  }
 ],
 q:[
  ["Which one is \"on the table\"?",["na stole","v stole","na stůl"]],
  ["Which one is \"The lamp is in the box.\"?",["Lampa je v krabici.","Lampa je na krabice.","Lampa je v krabice."]]
 ]
},
{
 d:10,
 t:"často, každé ráno, v sedm · the body",
 what:"Say how often you do something with často (often), každý den, každé ráno. For the time use v + number: v sedm = at seven. Body words: hlava, ruka, noha, záda, břicho.",
 rows:[
  ["často","how often","often"],
  ["každý den · každé ráno","každý, každé","every day · every morning"],
  ["v sedm","v + number","at seven"],
  ["hlava · ruka · noha","feminine","head · arm, hand · leg, foot"],
  ["záda","always plural","back"],
  ["břicho","neuter","belly"]
 ],
 cmp:"English says \"at seven\", Czech v sedm. \"Every\" is každý; with a neuter noun každé: každé ráno.",
 tips:[
  "často = often: Cvičíte často? – Ano, cvičím často.",
  "záda (back) is always plural: Záda jsou…",
  "ruka means both arm and hand, noha both leg and foot."
 ],
 err:"Saying \"každý ráno\". ráno is neuter: každé ráno.",
 ex:[
  ["Cvičíte často? – Ano, cvičím často.","Do you work out often? – Yes, I do."],
  ["Cvičím jógu každé ráno v sedm.","I do yoga every morning at seven."],
  ["Jóga je dobrá pro záda.","Yoga is good for the back."]
 ],
 more:[
  {
   h:"těžký, lehký",
   p:"těžký means both \"hard\" and \"heavy\", lehký both \"easy\" and \"light\". For a task: Je to těžké? For a thing: Činky jsou těžké.",
   ex:[["Je to těžké? – Ne, je to lehké.","Is it hard? – No, it's easy."],["Činky jsou těžké.","The weights are heavy."]]
  }
 ],
 q:[
  ["Which one is \"every morning\"?",["každé ráno","každý ráno","každá ráno"]],
  ["Which one is \"at seven\"?",["v sedm","na sedm","sedm"]]
 ]
},
{
 d:11,
 t:"Negation: nejím, není · mám rád, mám ráda",
 what:"For the negative, put ne- in front of the verb and write it as one word: jím → nejím, piji → nepiji. být is the exception: je → není. To say you like something: mám rád (man) or mám ráda (woman).",
 rows:[
  ["jím → nejím","ne- + verb","I eat → I don't eat"],
  ["piji → nepiji","ne- + verb","I drink → I don't drink"],
  ["mám → nemám","ne- + verb","I have → I don't have"],
  ["je → není","být: exception","is → isn't"],
  ["mám rád · mám ráda","man · woman","I like"],
  ["máš rád? · má ráda","ty · ona","do you like? · she likes"]
 ],
 cmp:"English adds \"don't\". Czech just puts ne- in front of the verb: nejím.",
 tips:[
  "ne- is written together with the verb: nejím, nevařím, nepiji.",
  "být is the exception: je → není, jsem → nejsem.",
  "rád / ráda follows the speaker: Klára má ráda knedlíky. Jakub má rád svíčkovou."
 ],
 err:"Saying \"Já ne jím maso\". ne- joins the verb: Já nejím maso.",
 ex:[
  ["Jíš maso? – Ne, nejím maso.","Do you eat meat? – No, I don't."],
  ["Mám ráda knedlíky.","I like dumplings."],
  ["Knedlík není maso.","A dumpling isn't meat."]
 ],
 more:[
  {
   h:"mám hlad",
   p:"Czech says \"I have hunger\": mám hlad. The negative: nemám hlad.",
   ex:[
    ["Máš hlad? – Ano, mám hlad.","Are you hungry? – Yes, I'm hungry."],
    ["Micka má taky hlad.","Micka is hungry too."]
   ]
  }
 ],
 q:[
  ["Which one is \"I don't eat meat.\"?",["Nejím maso.","Ne jím maso.","Jím ne maso."]],
  ["How does a woman say \"I like dumplings.\"?",["Mám ráda knedlíky.","Mám rád knedlíky.","Jsem ráda knedlíky."]]
 ]
},
{
 d:12,
 t:"v pondělí, ve středu, o víkendu · dnes, zítra, včera",
 what:"On a day: v + day: v pondělí, v úterý. Before some days v becomes ve: ve středu, ve čtvrtek. Days ending in -a and -e change: středa → ve středu, sobota → v sobotu, neděle → v neděli. At the weekend: o víkendu.",
 rows:[
  ["v pondělí · v úterý","pondělí, úterý","on Monday · on Tuesday"],
  ["ve středu","středa → středu","on Wednesday"],
  ["ve čtvrtek · v pátek","čtvrtek, pátek","on Thursday · on Friday"],
  ["v sobotu · v neděli","sobota → sobotu · neděle → neděli","on Saturday · on Sunday"],
  ["o víkendu","víkend → víkendu","at the weekend"],
  ["vždycky · obvykle · někdy · nikdy","how often?","always · usually · sometimes · never"]
 ],
 cmp:"English says \"on Monday\" or \"on Mondays\"; Czech says v pondělí for both.",
 tips:[
  "When it is hard to say, v becomes ve: ve středu, ve čtvrtek.",
  "Days ending in -a change: středa → ve středu, sobota → v sobotu.",
  "With nikdy the verb is negative: V neděli nikdy nepracuji."
 ],
 err:"Saying \"v středa\". The right way: ve středu.",
 ex:[
  ["Kdy pracujete? – Pracuji v pondělí.","When do you work? – I work on Monday."],
  ["Dnes je sobota a zítra je neděle.","Today is Saturday and tomorrow is Sunday."],
  ["V neděli nikdy nepracuji.","I never work on Sunday."]
 ],
 more:[
  {
   h:"Pátek byl včera.",
   p:"For yesterday you need the past tense: byl (masculine), byla (feminine), bylo (neuter). Learn it as a set phrase for now; the past tense comes later.",
   ex:[["Včera byl pátek.","Yesterday was Friday."],["Pátek byl včera.","Friday was yesterday."]]
  }
 ],
 q:[
  ["Which one is \"on Wednesday\"?",["ve středu","v středa","ve středa"]],
  [
   "Which one is \"I never work on Sunday.\"?",
   ["V neděli nikdy nepracuji.","V neděli nikdy pracuji.","V neděle nikdy nepracuji."]
  ]
 ]
},
{
 d:13,
 t:"Weather: prší, je zima, je teplo · proč? protože",
 what:"Ask about the weather with Jaké je počasí? The answer usually has no subject: prší (it's raining), sněží (it's snowing), je zima (it's cold), je teplo (it's warm). Ask why with proč?, answer with protože.",
 rows:[
  ["prší","pršet","it's raining"],
  ["sněží","sněžit","it's snowing"],
  ["fouká vítr · svítí slunce","foukat, svítit","the wind blows · the sun shines"],
  ["je zima · je teplo","je + -o / -a","it's cold · it's warm"],
  ["je pět stupňů","5+ → stupňů","it's five degrees"],
  ["proč? · protože","question · answer","why? · because"]
 ],
 cmp:"English needs \"it\": it's raining. Czech has no \"it\": prší, je zima.",
 tips:[
  "zima means both \"winter\" and \"cold\": je zima = it's cold.",
  "Degrees: jeden stupeň, dva stupně, pět stupňů.",
  "The answer to proč? starts with protože: Protože prší."
 ],
 err:"Saying \"Počasí je zima\". The right way: Je zima.",
 ex:[
  ["Jaké je počasí? – Prší a je zima.","What's the weather like? – It's raining and cold."],
  ["Proč neběháš? – Protože fouká vítr.","Why aren't you running? – Because the wind is blowing."],
  ["V Torontu je minus deset stupňů.","It's minus ten degrees in Toronto."]
 ],
 more:[
  {
   h:"déšť, sníh · prší, sněží",
   p:"déšť (rain) and sníh (snow) are nouns; prší and sněží are verbs. For the weather the verb is more common: Prší. Sněží.",
   ex:[["Déšť je jenom voda.","Rain is just water."],["Sníh je krásný.","The snow is beautiful."]]
  }
 ],
 q:[
  ["Which one is \"It's cold.\"?",["Je zima.","Počasí je zima.","Je zimu."]],
  ["How does the answer to \"Why?\" start?",["protože","proč","kdy"]]
 ]
},
{
 d:14,
 t:"v březnu, v zimě, na jaře · Kdy máte narozeniny?",
 what:"In a month: v + month; the month changes a little: březen → v březnu, listopad → v listopadu. Seasons: na jaře, v létě, na podzim, v zimě. Birthday: Kdy máte narozeniny?",
 rows:[
  ["v lednu · v únoru · v březnu","leden, únor, březen","in January · February · March"],
  ["v dubnu · v květnu · v červnu","duben, květen, červen","in April · May · June"],
  ["v červenci · v srpnu · v září","červenec, srpen, září","in July · August · September"],
  ["v říjnu · v listopadu · v prosinci","říjen, listopad, prosinec","in October · November · December"],
  ["na jaře · v létě","jaro, léto","in spring · in summer"],
  ["na podzim · v zimě","podzim, zima","in autumn · in winter"]
 ],
 cmp:"Czech month names come from nature, not Latin: listopad is \"leaf fall\", květen the month of flowers (květ). They are written in lower case.",
 tips:[
  "Most months take -u: v březnu, v listopadu. září does not change: v září.",
  "Seasons use different prepositions: na jaře, na podzim, but v létě, v zimě.",
  "narozeniny is always plural: Kdy máte narozeniny? – Narozeniny mám v březnu."
 ],
 err:"Saying \"v březen\". The right way: v březnu.",
 ex:[
  ["Kdy máte narozeniny? – Narozeniny mám v březnu.","When is your birthday? – My birthday is in March."],
  ["V zimě je v Kanadě minus dvacet stupňů.","In winter it's minus twenty degrees in Canada."],
  ["Na jaře a na podzim je krásně.","It's lovely in spring and in autumn."]
 ],
 more:[
  {
   h:"Jaká je zima? · Jaké je léto?",
   p:"Ask what something is like with jaký; it changes with the noun: jaká (zima, feminine), jaké (léto, počasí, neuter), jaký (podzim, masculine).",
   ex:[
    ["Jaká je zima v Kanadě?","What is winter like in Canada?"],
    ["Jaké je v Praze léto?","What is summer like in Prague?"]
   ]
  }
 ],
 q:[
  ["Which one is \"in March\"?",["v březnu","v březen","na březnu"]],
  ["Which one is \"in spring\"?",["na jaře","v jaře","na jaro"]]
 ]
},
{
 d:15,
 t:"Numbers 40–100 · to je drahé, to je levné",
 what:"Most tens end in -desát: padesát, šedesát, sedmdesát… 40 is čtyřicet, 100 is sto. To say something is expensive or cheap, use to je with the neuter form: To je drahé. To je levné.",
 rows:[
  ["čtyřicet","40","forty"],
  ["padesát · šedesát","50 · 60","fifty · sixty"],
  ["sedmdesát · osmdesát","70 · 80","seventy · eighty"],
  ["devadesát · sto","90 · 100","ninety · a hundred"],
  ["to je drahé","drahý → drahé","that's expensive"],
  ["to je levné","levný → levné","that's cheap"]
 ],
 cmp:"As in English, the tens come first: padesát pět = fifty-five.",
 tips:[
  "After 5 and more the noun changes: padesát korun, sto korun.",
  "to je + neuter adjective (-é): To je drahé, to je levné, to je hezké.",
  "For the thing itself, the adjective follows the noun: Sýr je drahý. Káva je drahá."
 ],
 err:"Saying \"To je drahý\" about a price. The right way: To je drahé.",
 ex:[
  [
   "Kolik stojí kilo jablek? – Kilo jablek stojí padesát korun.",
   "How much is a kilo of apples? – A kilo of apples is fifty crowns."
  ],
  ["To je drahé, ne? – To není drahé, je to levné.","That's expensive, isn't it? – It's not expensive, it's cheap."],
  ["Celý sýr stojí sto korun.","The whole cheese is a hundred crowns."]
 ],
 more:[
  {
   h:"Pozor!",
   p:"Pozor! means \"Watch out!\" You hear it often in the street, on the tram or when a bike is coming.",
   ex:[["Pozor, kolo!","Watch out, a bike!"],["Pozor, Kláro!","Watch out, Klára!"]]
  }
 ],
 q:[
  ["Which one is \"seventy\"?",["sedmdesát","sedmnáct","sedmset"]],
  ["Which one is \"That's cheap.\"?",["To je levné.","To je levný.","To je levná."]]
 ]
}
];
