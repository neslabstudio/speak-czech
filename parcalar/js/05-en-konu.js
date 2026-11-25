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
},
{
 d:16,
 t:"Time: Kolik je hodin? V kolik? · dopoledne, odpoledne",
 what:"Ask the time with Kolik je hodin? The answer depends on the number: je jedna hodina, jsou dvě (tři, čtyři) hodiny, je pět hodin. Ask when something is with V kolik?: v deset, ve dvě.",
 rows:[
  ["je jedna hodina","1","it's one o'clock"],
  ["jsou dvě hodiny","2, 3, 4","it's two o'clock"],
  ["je devět hodin","5 and more","it's nine o'clock"],
  ["v kolik? · v deset","v + number","at what time? · at ten"],
  ["ve dvě · ve tři · ve čtyři","ve + 2, 3, 4","at two · three · four"],
  ["dopoledne · odpoledne","before · after noon","in the morning · in the afternoon"]
 ],
 cmp:"As in English, \"what time is it?\" and \"at what time?\" are different: Kolik je hodin? – V kolik?",
 tips:[
  "1: hodina, 2–4: hodiny, 5 and more: hodin.",
  "ve dvě, ve tři, ve čtyři; the others with v: v pět, v deset.",
  "přesně v deset = at ten sharp."
 ],
 err:"Saying \"Je devět hodina\". With 5 and more: Je devět hodin.",
 ex:[
  ["Kolik je hodin? – Je devět hodin.","What time is it? – It's nine o'clock."],
  ["V kolik je schůzka? – Schůzka je v deset.","What time is the meeting? – The meeting is at ten."],
  ["Máte čas ve čtyři? – Ano, ve čtyři mám čas.","Do you have time at four? – Yes, I have time at four."]
 ],
 more:[
  {
   h:"mít čas",
   p:"To have time: mám čas. The negative: nemám čas.",
   ex:[
    ["Máte čas odpoledne?","Do you have time in the afternoon?"],
    ["Dopoledne nemám čas.","I don't have time in the morning."]
   ]
  }
 ],
 q:[
  ["Which one is \"It's nine o'clock.\"?",["Je devět hodin.","Je devět hodina.","Jsou devět hodiny."]],
  ["Which one is \"at two\"?",["ve dvě","v dvě","na dvě"]]
 ]
},
{
 d:17,
 t:"Colours and adjective agreement: modrý, modrá, modré · Jaký? Jaká?",
 what:"The adjective follows the gender of the noun: modrý hrnek (masculine), modrá miska (feminine), modré okno (neuter). As an object, a feminine adjective ends in -ou: Chci modrou barvu. The question word follows too: jaký hrnek?, jaká miska?, jakou barvu?",
 rows:[
  ["modrý hrnek","masculine: -ý","a blue mug"],
  ["modrá miska","feminine: -á","a blue bowl"],
  ["modré okno","neuter: -é","a blue window"],
  ["chci modrou barvu","object, feminine: -ou","I want blue"],
  ["jaký? · jaká? · jakou?","masculine · feminine · object","what … like? which?"],
  ["bílý · černý · červený · zelený · žlutý","colours","white · black · red · green · yellow"]
 ],
 cmp:"English adjectives never change (a blue bowl, a blue mug). Czech adjectives change their ending with the noun.",
 tips:[
  "Dictionaries list the masculine form: modrý. With a feminine noun -á, with a neuter noun -é.",
  "As an object, a feminine adjective takes -ou: Jakou barvu chcete? – Chci modrou barvu.",
  "barva is feminine: Jaká je ta barva?"
 ],
 err:"Saying \"modrý miska\". miska is feminine: modrá miska.",
 ex:[
  ["Jakou barvu chcete? – Chci modrou barvu.","Which colour would you like? – I want blue."],
  ["Jaká je ta váza? – Ta váza je bílá a červená.","What's that vase like? – It's white and red."],
  ["Ten hrnek je černý.","That mug is black."]
 ],
 more:[
  {
   h:"nejdřív, potom",
   p:"Tell the order with nejdřív (first) and potom (then).",
   ex:[
    ["Nejdřív děláme misku, potom vázu.","First we make the bowl, then the vase."],
    ["Potom je miska v peci.","Then the bowl goes in the kiln."]
   ]
  }
 ],
 q:[
  ["Which one is \"a blue bowl\"?",["modrá miska","modrý miska","modré miska"]],
  ["Which one is \"Which colour would you like?\"",["Jakou barvu chcete?","Jaká barva chcete?","Jaký barvu chcete?"]]
 ]
},
{
 d:18,
 t:"líbí se mi, nelíbí se mi · starý, moderní, zajímavý",
 what:"Czech says \"it pleases me\": the thing you like is the subject. Líbí se mi = I like it. mi (to me), ti (to you), vám (to you, formal) show who likes it. The negative: nelíbí se mi.",
 rows:[
  ["líbí se mi","mi = to me","I like it"],
  ["líbí se ti?","ti = to you","do you like it?"],
  ["líbí se vám?","vám = to you (formal)","do you like it?"],
  ["nelíbí se mi","ne-","I don't like it"],
  ["ten obraz se mi líbí","thing + se mi líbí","I like that picture"],
  ["moderní · starý · zajímavý","-í never changes · -ý changes","modern · old · interesting"]
 ],
 cmp:"English says \"I like the picture\"; Czech says \"the picture pleases me\": Ten obraz se mi líbí.",
 tips:[
  "Answer with the same pattern: Líbí se ti? – Ano, líbí se mi.",
  "To ask back: A tobě? (informal) or A vám? (formal).",
  "Adjectives ending in -í (moderní, abstraktní) never change: moderní obraz, moderní socha."
 ],
 err:"Saying \"Já líbím ten obraz\". The right way: Ten obraz se mi líbí.",
 ex:[
  ["Líbí se ti ten obraz? – Ano, líbí se mi.","Do you like this picture? – Yes, I like it."],
  ["Ta socha se mi nelíbí.","I don't like that sculpture."],
  ["Budova je stará, ale umění je moderní.","The building is old, but the art is modern."]
 ],
 more:[
  {
   h:"oblíbený",
   p:"oblíbený = favourite: můj oblíbený malíř (my favourite painter).",
   ex:[
    ["Je to můj oblíbený malíř.","He's my favourite painter."],
    ["Moje oblíbená barva je modrá.","My favourite colour is blue."]
   ]
  }
 ],
 q:[
  ["Which one is \"I like this picture.\"?",["Ten obraz se mi líbí.","Já líbím ten obraz.","Ten obraz mi se líbí."]],
  ["Which one is \"Do you like it?\" (informal)",["Líbí se ti?","Líbí se vám?","Líbíš se?"]]
 ]
},
{
 d:19,
 t:"Possessives: můj, váš, jeho, její, náš · Máte sourozence?",
 what:"Possessives tell whose something is: můj (my), váš (your, formal), jeho (his), její (her), náš (our). můj, váš and náš change with the noun: můj táta, moje máma; náš děda, naše babička. jeho and její never change.",
 rows:[
  ["můj táta · moje máma","my","my dad · my mum"],
  ["váš táta · vaše babička","your","your dad · your grandma"],
  ["náš děda · naše rodina","our","our grandpa · our family"],
  ["jeho jméno","his","his name"],
  ["její jméno","her","her name"],
  ["starší · mladší","comparison","older · younger"]
 ],
 cmp:"Like English his / her: jeho for a man, její for a woman.",
 tips:[
  "jeho and její never change: jeho máma, jeho táta.",
  "Siblings: Máte sourozence? – Mám bratra. Mám sestru.",
  "mám + object: bratr → bratra, sestra → sestru."
 ],
 err:"Saying \"Mám bratr\". The right way: Mám bratra.",
 ex:[
  ["Máte sourozence? – Mám starší sestru. A vy?","Do you have siblings? – I have an older sister. And you?"],
  ["Jak se jmenuje váš táta? – Jeho jméno je Karel.","What's your dad's name? – His name is Karel."],
  ["To je naše babička.","That's our grandma."]
 ],
 more:[
  {
   h:"v roce šedesát osm",
   p:"For a year: v roce + number: v roce šedesát osm = in 1968. jela is the past tense (she went); the past tense comes later.",
   ex:[
    ["Babička jela do Kanady v roce šedesát osm.","Grandma went to Canada in 1968."],
    ["Babička je z Prahy.","Grandma is from Prague."]
   ]
  }
 ],
 q:[
  ["Which one is \"her name\"?",["její jméno","jeho jméno","jejího jméno"]],
  ["Which one is \"I have a brother.\"?",["Mám bratra.","Mám bratr.","Jsem bratra."]]
 ]
},
{
 d:20,
 t:"Kam? jít, jet + do, na · jít and chodit",
 what:"On foot: jít (jdu, jdete); by vehicle: jet (jedu, jedete). Where to? do + genitive: do kina, do divadla, do knihovny. Some places take na: na výlet, na chatu, na koncert, na procházku. For something you do regularly: chodit: Do kina chodím často.",
 rows:[
  ["jdu · jdete","jít","I'm going · you're going (on foot)"],
  ["jedu · jedete","jet","I'm going · you're going (by vehicle)"],
  ["chodím · chodíte","chodit","I go · you go (regularly)"],
  ["do kina · do divadla","kino, divadlo → -a","to the cinema · to the theatre"],
  ["do knihovny · do obchodu","knihovna → -y · obchod → -u","to the library · to the shop"],
  ["na výlet · na chatu · na procházku","na + accusative","on a trip · to the cottage · for a walk"]
 ],
 cmp:"English has one \"go\"; Czech has jít (on foot), jet (by vehicle) and chodit (regularly).",
 tips:[
  "jít is now or once: V sobotu jdu do divadla.",
  "chodit is often or always: Do kina chodím často.",
  "domů = home (direction), doma = at home (place)."
 ],
 err:"Saying \"Jdu na kino\". The right way: Jdu do kina.",
 ex:[
  [
   "Kam jdete v sobotu? – Jdu do divadla. A vy?",
   "Where are you going on Saturday? – I'm going to the theatre. And you?"
  ],
  ["Jedu na výlet na chatu.","I'm going on a trip to the cottage."],
  [
   "S kým jdete? – Jdu s Jakubem. Jdeme spolu.",
   "Who are you going with? – I'm going with Jakub. We're going together."
  ]
 ],
 more:[
  {
   h:"sám, sama",
   p:"\"Alone\": sám for a man, sama for a woman.",
   ex:[
    ["Petr jede na výlet sám.","Petr is going on the trip alone."],
    ["Klára jde do kina sama.","Klára is going to the cinema alone."]
   ]
  }
 ],
 q:[
  ["Which one is \"I'm going to the cinema.\"?",["Jdu do kina.","Jdu na kino.","Jdu v kino."]],
  ["Which one is \"I often go to the cinema.\"?",["Do kina chodím často.","Do kina jdu často.","Do kina jedu často."]]
 ]
},
{
 d:21,
 t:"Time: v půl osmé · čtvrt na deset · za pět minut sedm",
 what:"Czech counts half and quarter hours towards the next hour. půl osmé is \"half of eight\", i.e. 7:30. čtvrt na deset is \"a quarter to ten\" in the sense of a quarter of the way to ten, i.e. 9:15. For \"to the hour\" use za … minut: za pět minut sedm = five to seven.",
 rows:[
  ["půl osmé","7:30","half past seven"],
  ["v půl osmé","v + půl","at half past seven"],
  ["čtvrt na deset","9:15","quarter past nine"],
  ["ve čtvrt na deset","ve + čtvrt","at quarter past nine"],
  ["za pět minut sedm","6:55","five to seven"],
  ["je pozdě","","it's late"]
 ],
 cmp:"English says \"half past seven\"; Czech says \"half of eight\": půl osmé. Always think of the next hour.",
 tips:[
  "půl and čtvrt use the next hour: 7:30 = půl osmé, 9:15 = čtvrt na deset.",
  "At a time: v půl osmé, ve čtvrt na deset.",
  "za pět minut sedm: \"seven in five minutes\", i.e. 6:55."
 ],
 err:"Saying \"v půl sedm\" for 7:30. 7:30 = v půl osmé.",
 ex:[
  ["V kolik je balet? – Balet je v půl osmé.","What time is the ballet? – The ballet is at half past seven."],
  ["Kolik je hodin? – Je za pět minut sedm.","What time is it? – It's five to seven."],
  ["Tramvaj jede ve čtvrt na deset.","The tram goes at quarter past nine."]
 ],
 more:[
  {
   h:"řada, místo",
   p:"A theatre ticket shows řada (row) and místo (seat): řada pět, místo deset.",
   ex:[["Kde je naše místo?","Where are our seats?"],["Naše místo je na balkoně.","Our seats are on the balcony."]]
  }
 ],
 q:[
  ["Which one is \"at half past seven\"?",["v půl osmé","v půl sedm","v sedm"]],
  ["Which one is \"five to seven\"?",["za pět minut sedm","pět minut sedm","v sedm"]]
 ]
},
{
 d:22,
 t:"Plural: rohlíky, jablka, rajčata · potřebovat",
 what:"The plural depends on how the noun ends. Masculine and feminine nouns usually take -y or -e; neuter -o becomes -a. Use this plural with 2, 3, 4: dva rohlíky, tři rajčata. potřebovat = to need: potřebuji, potřebujete.",
 rows:[
  ["rohlík → rohlíky","masculine","roll → rolls"],
  ["pomeranč → pomeranče","masculine, ending in -č","orange → oranges"],
  ["okurka → okurky","feminine","cucumber → cucumbers"],
  ["jablko → jablka","neuter","apple → apples"],
  ["rajče → rajčata","neuter, ending in -e","tomato → tomatoes"],
  ["člověk → lidé","irregular","person → people"],
  ["potřebuji · potřebujete","potřebovat","I need · you need"]
 ],
 cmp:"As in English, 2, 3 and 4 take the plural: dva rohlíky (two rolls).",
 tips:[
  "2, 3, 4 + plural: dva banány, tři rajčata.",
  "Some nouns are always plural: brambory (potatoes).",
  "potřebovat takes the object form: Potřebuji rýži a mouku."
 ],
 err:"Saying \"dva rohlík\". With 2–4 use the plural: dva rohlíky.",
 ex:[
  [
   "Co potřebujete? – Potřebuji dva rohlíky a tři rajčata.",
   "What do you need? – I need two rolls and three tomatoes."
  ],
  [
   "Kolik to dělá? – Dohromady to dělá devadesát osm korun.",
   "How much is that? – Altogether it's ninety-eight crowns."
  ],
  ["Rajčata jsou dnes v akci.","The tomatoes are on offer today."]
 ],
 more:[
  {
   h:"5 and more",
   p:"With 5 and more the noun takes another form: šest lidí (six people). Learn it as a phrase for now.",
   ex:[["Vařím pro šest lidí.","I'm cooking for six people."],["Tady je hodně lidí.","There are a lot of people here."]]
  }
 ],
 q:[
  ["Which one is \"two rolls\"?",["dva rohlíky","dva rohlík","dvě rohlíky"]],
  ["Which one is \"three tomatoes\"?",["tři rajčata","tři rajče","tři jablko"]]
 ]
},
{
 d:23,
 t:"moct + infinitive: můžu, můžete, můžeme",
 what:"moct = can, to be able to. The verb after it stays in the infinitive: Můžu čekat. Můžeme tleskat. Questions work the same: Můžeme teď tleskat?",
 rows:[
  ["já můžu","I","I can"],
  ["ty můžeš","you","you can"],
  ["on, ona může","he, she","he, she can"],
  ["my můžeme","we","we can"],
  ["vy můžete","you","you can"],
  ["oni můžou","they","they can"],
  ["nemůžu","ne-","I can't"]
 ],
 cmp:"Like English \"can\": can + verb → můžu + infinitive: můžu čekat (I can wait).",
 tips:[
  "moct + infinitive: můžu čekat, můžeme tleskat.",
  "Negative: nemůžu, nemůžeme.",
  "Polite question: Můžete…? (Could you…?)"
 ],
 err:"Saying \"Můžu čekám\". After moct use the infinitive: Můžu čekat.",
 ex:[
  [
   "Můžeme teď tleskat? – Ne, teď ještě ne. Můžeme tleskat potom.",
   "Can we clap now? – No, not yet. We can clap later."
  ],
  ["Líbí se vám symfonie? – Ano, je fantastická.","Do you like the symphony? – Yes, it's fantastic."],
  ["Můžu tady čekat.","I can wait here."]
 ],
 more:[
  {
   h:"začátek, konec",
   p:"The beginning and the end of a concert: začátek, konec. Kdy je začátek? Kdy je konec?",
   ex:[["Začátek je v půl osmé.","It starts at half past seven."],["Konec je v deset.","It ends at ten."]]
  }
 ],
 q:[
  ["Which one is \"We can wait\"?",["Můžeme čekat.","Můžu čekat.","Můžete čekat."]],
  ["Which one is \"Can we clap?\"",["Můžeme tleskat?","Můžete tleskat?","Můžu tleskat?"]]
 ]
},
{
 d:24,
 t:"Reflexive verbs: dívat se, těšit se, bát se",
 what:"Some verbs come with se: dívat se (to watch), těšit se (to look forward), bát se (to be afraid). se usually stands second in the sentence: Těšíš se na film? Já se taky těším.",
 rows:[
  ["dívám se","dívat se","I'm watching"],
  ["díváme se","","we're watching"],
  ["těším se na…","těšit se na + object form","I'm looking forward to…"],
  ["těšíš se?","","are you looking forward?"],
  ["bojím se","bát se","I'm afraid"],
  ["nebojím se","ne-","I'm not afraid"]
 ],
 cmp:"Like \"to look forward to\", těšit se needs its small extra word: se.",
 tips:[
  "se stands second: Já se těším. Těšíš se?",
  "dívat se na + object form: dívám se na film.",
  "těšit se na + object form: těším se na film."
 ],
 err:"Saying \"Těším na film\" without se. Correct: Těším se na film.",
 ex:[
  ["Těšíš se na film? – Ano, těším se. A ty?","Are you looking forward to the film? – Yes, I am. And you?"],
  ["Bojíš se? – Nebojím se.","Are you afraid? – I'm not afraid."],
  ["Díváme se na film.","We're watching a film."]
 ],
 more:[
  {
   h:"odpočívat",
   p:"odpočívat (to rest) has no se: Dnes celý den odpočívám.",
   ex:[["Dnes celý den odpočívám.","Today I'm resting all day."],["Já dnes taky odpočívám.","I'm resting today too."]]
  }
 ],
 q:[
  ["Which one is \"Are you afraid?\"",["Bojíš se?","Bojíš?","Bojím se?"]],
  ["Which one is \"I'm looking forward to the film\"?",["Těším se na film.","Těším na film.","Těšíš se na film."]]
 ]
},
{
 d:25,
 t:"muset: musím, musíš · vstávat, uklízet",
 what:"muset = to have to, must. The infinitive follows: Musím uklízet. Musíš vstávat.",
 rows:[
  ["já musím","I","I have to"],
  ["ty musíš","you","you have to"],
  ["on, ona musí","he, she","he, she has to"],
  ["my musíme","we","we have to"],
  ["vy musíte","you","you have to"],
  ["vstávám · vstáváš","vstávat","I get up · you get up"]
 ],
 cmp:"Just like \"I have to clean\": musím + infinitive: Musím uklízet.",
 tips:[
  "muset + infinitive: musím nakoupit.",
  "\"nemusím\" = I don't have to: Dnes nemusím vstávat.",
  "i = also, even: Vysávám i kuchyni."
 ],
 err:"Saying \"Musím uklízím\". After muset use the infinitive: Musím uklízet.",
 ex:[
  [
   "Co musíš dnes dělat? – Musím uklízet. A ty? – Já musím nakoupit.",
   "What do you have to do today? – I have to tidy up. And you? – I have to do the shopping."
  ],
  ["V kolik vstáváš? – Vstávám v sedm.","What time do you get up? – I get up at seven."],
  ["Ještě deset minut!","Ten more minutes!"]
 ],
 more:[
  {
   h:"mýt, umýt",
   p:"mýt = to wash, umýt = to wash and finish. Myju nádobí: I'm washing the dishes. Musím umýt nádobí: I have to wash the dishes.",
   ex:[["Myju nádobí.","I'm washing the dishes."],["Musím umýt nádobí.","I have to wash the dishes."]]
  }
 ],
 q:[
  ["Which one is \"I have to do the shopping\"?",["Musím nakoupit.","Musíš nakoupit.","Musí nakoupit."]],
  ["Which one is \"What time do you get up?\"",["V kolik vstáváš?","V kolik vstávám?","Kolik vstáváš?"]]
 ]
},
{
 d:26,
 t:"mi, mě: je mi teplo · bolí mě nohy · mám žízeň",
 what:"Czech says some states with \"to me\" (mi) and \"me\" (mě). je mi teplo: it is warm to me, i.e. I'm warm. bolí mě nohy: the legs hurt me, i.e. my legs hurt. mám žízeň: I have thirst, i.e. I'm thirsty.",
 rows:[
  ["je mi teplo","mi = to me","I'm warm"],
  ["je vám teplo?","vám = to you","are you warm?"],
  ["bolí mě nohy","mě = me","my legs hurt"],
  ["bolí vás nohy?","vás = you","do your legs hurt?"],
  ["mám žízeň","mít","I'm thirsty"],
  ["máte žízeň?","","are you thirsty?"]
 ],
 cmp:"English says \"my legs hurt\"; Czech says \"the legs hurt me\": bolí mě nohy.",
 tips:[
  "je mi + state: je mi teplo, je mi zima.",
  "bolí mě + body part: bolí mě hlava, bolí mě záda.",
  "Polite questions with vy: Je vám teplo? Bolí vás nohy?"
 ],
 err:"Saying \"Jsem teplo\". Correct: Je mi teplo.",
 ex:[
  ["Je vám teplo? – Ano, je mi teplo.","Are you warm? – Yes, I'm warm."],
  ["Bolí vás nohy? – Ano, bolí mě nohy.","Do your legs hurt? – Yes, my legs hurt."],
  ["Máte žízeň? – Ano, mám žízeň.","Are you thirsty? – Yes, I'm thirsty."]
 ],
 more:[
  {
   h:"já zvu, se mnou",
   p:"Já zvu! = It's on me! se mnou = with me.",
   ex:[
    ["Vstupenky jsou tady, já zvu!","Here are the tickets, it's on me!"],
    ["Bobík chodí se mnou do parku.","Bobík goes to the park with me."]
   ]
  }
 ],
 q:[
  ["Which one is \"I'm warm\"?",["Je mi teplo.","Jsem teplo.","Je mě teplo."]],
  ["Which one is \"My legs hurt\"?",["Bolí mě nohy.","Bolí mi nohy.","Je mi nohy."]]
 ]
},
{
 d:27,
 t:"Directions: rovně, doleva, doprava · přes, podél",
 what:"For directions: rovně (straight on), doleva (to the left), doprava (to the right). přes = across, over: přes most. podél = along: podél řeky. Far and near: daleko, blízko.",
 rows:[
  ["rovně","","straight on"],
  ["doleva","","to the left"],
  ["doprava","","to the right"],
  ["přes most","přes + object form","over the bridge"],
  ["podél řeky","podél + \"of\" form","along the river"],
  ["je to daleko · je to blízko","","it's far · it's near"]
 ],
 cmp:"Like English: \"over the bridge\" → přes most, \"along the river\" → podél řeky.",
 tips:[
  "Directions: rovně, potom doleva, potom doprava.",
  "přes most, přes park: across.",
  "Je to daleko? – Ne, je to blízko."
 ],
 err:"Answering \"Ne, daleko.\" If it's not far: Ne, je to blízko.",
 ex:[
  ["Kam jedeme teď? – Jedeme rovně a potom doleva.","Where are we going now? – Straight on and then left."],
  ["Je to daleko? – Ne, je to blízko.","Is it far? – No, it's near."],
  ["Jedeme přes most a potom doprava.","We go over the bridge and then right."]
 ],
 more:[
  {
   h:"na kole, do kopce",
   p:"By bike: na kole. Uphill: do kopce.",
   ex:[["Jedeme na kole.","We're going by bike."],["Cesta je do kopce.","The way is uphill."]]
  }
 ],
 q:[
  ["Which one is \"to the left\"?",["doleva","doprava","rovně"]],
  ["Which one is \"over the bridge\"?",["přes most","na most","do most"]]
 ]
},
{
 d:28,
 t:"hrát: hraju fotbal · hraju na kytaru · rád / ráda + verb",
 what:"hrát works in two ways: sports take the object form (hraju fotbal, hraju hokej), instruments take na (hraju na kytaru, hraju na klavír). Say you like doing something with rád / ráda + verb: Rád hraju hokej. Ráda zpívám.",
 rows:[
  ["hraju fotbal","hrát + sport","I play football"],
  ["hraju hokej","","I play hockey"],
  ["hraju na kytaru","hrát na + instrument","I play the guitar"],
  ["hraju na klavír","","I play the piano"],
  ["rád hraju","man: rád","I like playing"],
  ["ráda zpívám","woman: ráda","I like singing"],
  ["hraju · hraješ · hraje","hrát","I play · you play · he/she plays"]
 ],
 cmp:"English \"play the guitar\" has \"the\"; Czech has na: hraju na kytaru.",
 tips:[
  "Sport: hrát + object form: hraju fotbal.",
  "Instrument: hrát na + object form: hraju na kytaru.",
  "rád / ráda + verb: Rád hraju. Ráda zpívám."
 ],
 err:"Saying \"Hraju kytaru\". Instruments need na: Hraju na kytaru.",
 ex:[
  [
   "Co děláš ve volném čase? – Hraju na kytaru. A ty? – Rád hraju hokej.",
   "What do you do in your free time? – I play the guitar. And you? – I like playing hockey."
  ],
  ["Díváš se na zápas?","Are you watching the match?"],
  ["Když hraju na klavír, ráda zpívám.","When I play the piano, I like to sing."]
 ],
 more:[
  {
   h:"když",
   p:"když = when: Když prší, jsem doma.",
   ex:[["Když prší, jsem doma.","When it rains, I'm at home."],["Když hraju, zpívám.","When I play, I sing."]]
  }
 ],
 q:[
  ["Which one is \"I play the guitar\"?",["Hraju na kytaru.","Hraju kytaru.","Hraju na kytara."]],
  ["Which one is \"I play football\"?",["Hraju fotbal.","Hraju na fotbal.","Hraju na kytaru."]]
 ]
},
{
 d:29,
 t:"Co vás trápí? · bolí mě… · imperative: posaďte se, pijte",
 what:"The doctor asks Co vás trápí? Answer with bolí mě + body part (bolí mě hlava, bolí mě v krku) or je mi špatně. The doctor's advice comes in the imperative: posaďte se (sit down), pijte (drink), uzdravte se (get well).",
 rows:[
  ["co vás trápí?","","what's the problem?"],
  ["bolí mě hlava","bolí mě + body part","I have a headache"],
  ["bolí mě v krku","v krku","I have a sore throat"],
  ["je mi špatně","je mi + state","I feel ill"],
  ["mám horečku · mám kašel","mít","I have a fever · a cough"],
  ["posaďte se · pijte","imperative (vy)","sit down · drink"],
  ["od kdy? · od neděle","od = since","since when? · since Sunday"]
 ],
 cmp:"English says \"get well soon\"; Czech says \"heal yourself\": Uzdravte se!",
 tips:[
  "bolí mě + body part: bolí mě záda, bolí mě ruka.",
  "The vy imperative ends in -te: pijte, posaďte se.",
  "od = since: od neděle, od pondělí."
 ],
 err:"Saying \"Mám bolí hlava\". Correct: Bolí mě hlava.",
 ex:[
  ["Co vás trápí? – Bolí mě v krku.","What's the problem? – I have a sore throat."],
  ["Od kdy? – Od neděle.","Since when? – Since Sunday."],
  ["Máte horečku? – Ano, mám horečku.","Do you have a fever? – Yes, I have a fever."]
 ],
 more:[
  {
   h:"nemocný, zdravý",
   p:"Ill: nemocný / nemocná. Healthy: zdravý / zdravá.",
   ex:[["Jsem nemocná.","I'm ill. (woman)"],["Jsem zdravý.","I'm healthy. (man)"]]
  }
 ],
 q:[
  ["Which one is \"I have a headache\"?",["Bolí mě hlava.","Bolí mi hlava.","Mám hlava."]],
  ["Which one is \"Sit down\"?",["Posaďte se.","Posaďte.","Se posaďte."]]
 ]
},
{
 d:30,
 t:"By transport: jedu tramvají, metrem, autobusem · jezdit · nastupovat, vystupovat",
 what:"Say how you travel with the instrumental form: jedu tramvají, metrem, autobusem, autem, vlakem. jezdit is for habits: Jezdím tramvají do práce (every day). jet is for now or one trip: Dnes jedu metrem.",
 rows:[
  ["tramvaj → tramvají","feminine","by tram"],
  ["metro → metrem","neuter","by metro"],
  ["autobus → autobusem","masculine","by bus"],
  ["auto → autem","neuter","by car"],
  ["vlak → vlakem","masculine","by train"],
  ["jezdím · jezdíte","jezdit (regularly)","I go · you go"],
  ["nastupuji · vystupuji","nastupovat, vystupovat","I'm getting on · I'm getting off"]
 ],
 cmp:"English uses \"by\": by tram. Czech changes the ending instead: tramvají, metrem.",
 tips:[
  "Masculine and neuter nouns take -em: metrem, autobusem.",
  "Feminine: tramvaj → tramvají.",
  "jezdit = regularly; jet = now, once."
 ],
 err:"Saying \"Jedu s tramvají\". No s: Jedu tramvají.",
 ex:[
  [
   "Jak jezdíte do práce? – Jezdím tramvají. A vy? – Já jezdím metrem.",
   "How do you get to work? – By tram. And you? – I go by metro."
  ],
  ["Vystupuji na příští zastávce.","I'm getting off at the next stop."],
  ["Máte jízdenku? – Ano, mám jízdenku v aplikaci.","Do you have a ticket? – Yes, I have a ticket in the app."]
 ],
 more:[
  {
   h:"označit",
   p:"You validate a paper ticket on the tram: označit jízdenku. An unvalidated ticket = pokuta (a fine).",
   ex:[
    ["Moje jízdenka není označená.","My ticket isn't validated."],
    ["Mám papírovou jízdenku.","I have a paper ticket."]
   ]
  }
 ],
 q:[
  ["Which one is \"I'm going by tram\"?",["Jedu tramvají.","Jedu tramvaj.","Jedu s tramvají."]],
  ["Which one is \"I go by metro (every day)\"?",["Jezdím metrem.","Jezdím metro.","Jedu metro."]]
 ]
},
{
 d:31,
 t:"Polite requests: Máte chvilku? Můžete mi pomoct? Chtěla bych…",
 what:"Start a polite request with Máte chvilku? (Do you have a moment?), then Můžete mi pomoct? (Can you help me?). Say what you want with chtěl / chtěla bych (I would like). An imperative with prosím is polite: Počkejte, prosím.",
 rows:[
  ["máte chvilku?","","do you have a moment?"],
  ["můžete mi pomoct?","moct + infinitive","can you help me?"],
  ["chtěl bych","man","I'd like"],
  ["chtěla bych","woman","I'd like"],
  ["ukažte · počkejte","imperative (vy)","show · wait"],
  ["od osmi do pěti","od … do …","from eight to five"]
 ],
 cmp:"Like English \"I would like…\": Chtěla bych… \"chci\" (I want) is more direct.",
 tips:[
  "To start a request: Máte chvilku?",
  "chtěl / chtěla bych + infinitive: Chtěl bych jít zítra.",
  "Imperative + prosím is polite: Počkejte, prosím."
 ],
 err:"Saying \"Chci bych\". Correct: chtěla bych (woman), chtěl bych (man).",
 ex:[
  ["Máte chvilku? – Ano, mám chvilku.","Do you have a moment? – Yes, I do."],
  ["Můžete mi pomoct? – Ano, můžu vám pomoct.","Can you help me? – Yes, I can help you."],
  ["Jaká je vaše adresa? – Moje adresa je Mánesova dvacet.","What's your address? – My address is Mánesova twenty."]
 ],
 more:[
  {
   h:"otevřeno, zavřeno",
   p:"Signs on doors: otevřeno (open), zavřeno (closed). Opening hours with od … do …: od osmi do pěti.",
   ex:[
    ["Na úřadě je otevřeno od osmi do pěti.","The office is open from eight to five."],
    ["V neděli je zavřeno.","It's closed on Sunday."]
   ]
  }
 ],
 q:[
  ["Which one is \"Can you help me?\"",["Můžete mi pomoct?","Můžu vám pomoct?","Můžete pomoct?"]],
  ["Which one is \"I'd like\" (woman)?",["Chtěla bych","Chtěl bych","Chci bych"]]
 ]
},
{
 d:32,
 t:"Past tense: byl / byla jsem · dělal / dělala jste?",
 what:"The past tense uses the -l form of the verb plus být: byl jsem (man), byla jsem (woman). Question: Co jste dělal? Co jste dělala? In the third person být drops: Jakub zapomněl telefon.",
 rows:[
  ["já jsem byl / byla","I","I was"],
  ["ty jsi byl / byla","you","you were"],
  ["on byl · ona byla","he · she","he was · she was"],
  ["my jsme byli","we","we were"],
  ["vy jste byl / byla","you (polite)","you were"],
  ["oni byli","they","they were"],
  ["dělat → dělal, dělala","-t → -l, -la","did"]
 ],
 cmp:"English past has one form for everyone; Czech changes for men and women: byl / byla.",
 tips:[
  "The infinitive -t becomes -l: dělat → dělal, hrát → hrál.",
  "Women add -la: byla, dělala, vařila.",
  "No jsem or jste in the third person: Jakub zapomněl telefon."
 ],
 err:"Saying \"Já byl jsem\". jsem comes second: Byl jsem doma. Já jsem byl doma.",
 ex:[
  [
   "Co jste dělala o víkendu? – Byla jsem na vesnici. A vy? – Já jsem byl doma.",
   "What did you do at the weekend? – I was in a village. And you? – I was at home."
  ],
  ["Řízek byl nádherný!","The schnitzel was wonderful!"],
  ["Všichni jsme se smáli.","We all laughed."]
 ],
 more:[
  {
   h:"vlak mi ujel",
   p:"\"I missed the train\" is \"the train ran away from me\": Vlak mi ujel.",
   ex:[["Vlak mi ujel!","I missed the train!"],["Jakub zapomněl telefon.","Jakub forgot his phone."]]
  }
 ],
 q:[
  [
   "Which one is \"I was in a village\" (woman)?",
   ["Byla jsem na vesnici.","Byl jsem na vesnici.","Jsem byla na vesnici."]
  ],
  ["Which one is \"What did you do?\" (to a man)?",["Co jste dělal?","Co jste dělala?","Co jsi dělal?"]]
 ]
},
{
 d:33,
 t:"Past tense 2: běžel / běžela · šel / šla · jel / jela",
 what:"The past of verbs of movement: běžet → běžel, běžela; jít → šel, šla (irregular); jet → jel, jela. jsem and jsi come second: Běžela jsem deset kilometrů. Jak jsi jela domů?",
 rows:[
  ["běžet → běžel, běžela","to run","ran"],
  ["jít → šel, šla","to go on foot (irregular)","went"],
  ["jet → jel, jela","to go by transport","went"],
  ["běžela jsem","woman, I","I ran"],
  ["jel jsi?","man, you","did you go?"],
  ["dokázala jsem to","dokázat","I made it"]
 ],
 cmp:"English has one \"went\"; Czech has šel (on foot) and jel (by transport).",
 tips:[
  "jít → šel, šla: a completely different stem.",
  "Questions with ty: Kolik jsi běžela? Jak jsi jel?",
  "mít radost = to be glad: Mám velkou radost."
 ],
 err:"Saying \"Jel jsem pěšky\". If you walked: Šel jsem pěšky.",
 ex:[
  [
   "Kolik kilometrů jsi běžela? – Běžela jsem deset kilometrů. A ty?",
   "How many kilometres did you run? – I ran ten kilometres. And you?"
  ],
  ["Jak jsi jela domů? – Jela jsem tramvají.","How did you get home? – I went by tram."],
  ["Šla jsem pěšky.","I walked."]
 ],
 more:[
  {
   h:"rychle, pomalu",
   p:"How? rychle (fast), pomalu (slowly).",
   ex:[["Na startu jsem běžela rychle.","At the start I ran fast."],["Potom jsem běžela pomalu.","Then I ran slowly."]]
  }
 ],
 q:[
  ["Which one is \"I walked\" (woman)?",["Šla jsem pěšky.","Jela jsem pěšky.","Šel jsem pěšky."]],
  ["Which one is \"Did you go by tram?\" (to a man)?",["Jel jsi tramvají?","Šel jsi tramvají?","Jela jsi tramvají?"]]
 ]
},
{
 d:34,
 t:"Numbers and nouns: koruna, koruny, korun · hundreds and a thousand",
 what:"After a number the noun takes one of three forms: 1 → koruna, 2–4 → koruny, 5 and more → korun. Hundreds: sto, dvě stě, tři sta, pět set. A thousand: tisíc.",
 rows:[
  ["jedna koruna","1","one crown"],
  ["dvě koruny","2, 3, 4","two crowns"],
  ["pět korun","5 and more","five crowns"],
  ["sto · dvě stě","100 · 200","a hundred · two hundred"],
  ["tři sta · čtyři sta","300 · 400","three hundred · four hundred"],
  ["pět set · šest set","500 · 600","five hundred · six hundred"],
  ["tisíc","1000","a thousand"]
 ],
 cmp:"English only has crown and crowns; Czech has three forms: koruna, koruny, korun.",
 tips:[
  "1: koruna, 2–4: koruny, 5 and more: korun (just like hodina, hodiny, hodin).",
  "Hundreds: sto, dvě stě, tři sta, pět set.",
  "Asking the price: Kolik to dělá?"
 ],
 err:"Saying \"pět koruny\". With 5 and more: pět korun.",
 ex:[
  ["Platíte zvlášť, nebo dohromady? – Zvlášť, prosím.","Are you paying separately or together? – Separately, please."],
  ["Kolik to dělá? – Tři sta dvacet korun.","How much is it? – Three hundred and twenty crowns."],
  ["Na zdraví!","Cheers!"]
 ],
 more:[
  {
   h:"spropitné",
   p:"In a Czech pub the tip is usually about ten per cent: deset procent.",
   ex:[
    ["Spropitné je obvykle deset procent.","The tip is usually ten per cent."],
    ["Tady máte dvě stě korun.","Here's two hundred crowns."]
   ]
  }
 ],
 q:[
  ["Which one is \"five crowns\"?",["pět korun","pět koruny","pět koruna"]],
  ["Which one is \"three hundred\"?",["tři sta","tři sto","tři set"]]
 ]
},
{
 d:35,
 t:"Future: bude, koupím, pojedeme, upeču",
 what:"The future works in two ways. být has its own future: bude oslava (there will be a party), bude jí šedesát (she will be sixty). Verbs for a completed action use their present form for the future: koupím (I'll buy), upeču (I'll bake), pojedeme (we'll go).",
 rows:[
  ["bude","být","will be"],
  ["bude jí šedesát","","she'll be sixty"],
  ["koupím · koupíme","koupit","I'll buy · we'll buy"],
  ["upeču · upečeš","upéct","I'll bake · you'll bake"],
  ["pojedeme vlakem","jet → pojedu","we'll go by train"],
  ["přijedu","přijet","I'll come"]
 ],
 cmp:"English adds \"will\"; in Czech some verbs already mean the future in their present form: koupím = I'll buy.",
 tips:[
  "být: budu, budeš, bude, budeme.",
  "koupit, upéct, přijet: the present form means the future.",
  "jet → pojedu, pojedeme: I'll go, we'll go."
 ],
 err:"Saying \"Budu koupit\". Correct: Koupím.",
 ex:[
  ["Co koupíme? – Koupíme kytky.","What shall we buy? – We'll buy flowers."],
  ["Jak tam pojedeme? – Pojedeme vlakem.","How will we get there? – We'll go by train."],
  ["Máš chvilku? – Ano, mám chvilku.","Do you have a moment? – Yes, I do."]
 ],
 more:[
  {
   h:"to nejde",
   p:"That's not possible: To nejde.",
   ex:[
    ["To nejde, v pátek je máma doma.","That won't work, Mum is at home on Friday."],
    ["Pošlu ti zprávu.","I'll send you a message."]
   ]
  }
 ],
 q:[
  ["Which one is \"We'll buy flowers\"?",["Koupíme kytky.","Budeme koupit kytky.","Koupím kytky."]],
  ["Which one is \"We'll go by train\"?",["Pojedeme vlakem.","Jedeme vlak.","Pojedu vlakem."]]
 ]
},
{
 d:36,
 t:"Future 2: budu + infinitive · stavíme, budeme stavět, začali jsme",
 what:"For ongoing or repeated actions the future is budu + infinitive: budeme stavět (we will build), budu prezentovat (I will present). Verbs for a completed action do not take budu; their present form means the future: začneme (we will start). Three tenses of one verb: stavíme, stavěli jsme, budeme stavět.",
 rows:[
  ["budu stavět","I","I will build"],
  ["budeš stavět","you","you will build"],
  ["bude stavět","he · she","he / she will build"],
  ["budeme stavět","we","we will build"],
  ["budete stavět","you (polite)","you will build"],
  ["budou stavět","they","they will build"],
  ["začneme · začali jsme","začít","we will start · we started"]
 ],
 cmp:"English always uses \"will\". Czech has two ways: budu + infinitive (budu stavět) or the verb's own form (začnu, koupím).",
 tips:[
  "budu + infinitive: budeme stavět, budu prezentovat.",
  "No budu with začít, koupit, upéct: začneme, koupím, upeču.",
  "Three tenses: stavíme (now) · stavěli jsme (past) · budeme stavět (future)."
 ],
 err:"Saying \"Budu začít\". Correct: Začnu.",
 ex:[
  [
   "Co budeme stavět? – Budeme stavět bytový dům.",
   "What are we going to build? – We're going to build an apartment building."
  ],
  ["Kdy začneme? – Začneme na jaře.","When will we start? – We'll start in spring."],
  ["Projekt jsme začali už v zimě.","We started the project back in winter."]
 ],
 more:[
  {
   h:"na jaře, za dva roky",
   p:"When? na jaře (in spring), v zimě (in winter), za dva roky (in two years).",
   ex:[
    ["Začneme na jaře.","We'll start in spring."],
    ["Za dva roky tam budou bydlet lidé.","In two years people will live there."]
   ]
  }
 ],
 q:[
  ["Which one is \"We will build\"?",["Budeme stavět.","Budeme stavíme.","Stavěli jsme."]],
  ["Which one is \"We'll start in spring\"?",["Začneme na jaře.","Budeme začít na jaře.","Začali jsme na jaře."]]
 ]
},
{
 d:37,
 t:"Three tenses together: byla jsem tu · bydlím · budu bydlet",
 what:"The three tenses from the course: bydlím (I live), bydlela jsem (I lived), budu bydlet (I will live). The past uses -l, the future budu + infinitive. For a completed action the future is the verb's own form: podepíšu (I will sign).",
 rows:[
  ["bydlím","now","I live"],
  ["bydlela jsem · bydlel jsem","past","I lived"],
  ["budu bydlet","future","I will live"],
  ["byla jsem tu","být, past","I was here"],
  ["budu tu","být, future","I will be here"],
  ["podepíšu · zůstanu","completed action","I will sign · I will stay"]
 ],
 cmp:"Like English live / lived / will live: bydlím / bydlela jsem / budu bydlet.",
 tips:["Past: Byla jsem tu minulý měsíc.","Future: Budu tady bydlet.","Price: Nájem stojí dvacet tisíc měsíčně."],
 err:"Saying \"Budu podepsat\". Correct: Podepíšu.",
 ex:[
  ["Kolik stojí nájem? – Nájem stojí dvacet tisíc měsíčně.","How much is the rent? – It's twenty thousand a month."],
  ["Líbí se ti výhled? – Ano, moc se mi líbí.","Do you like the view? – Yes, I like it a lot."],
  ["Byla jsem tu minulý měsíc.","I was here last month."]
 ],
 more:[
  {
   h:"tichý, hlučný",
   p:"Opposites: tichý (quiet), hlučný (noisy). With a feminine noun: tichá, hlučná.",
   ex:[["Byt je tichý.","The flat is quiet."],["Tramvaj je hlučná.","The tram is noisy."]]
  }
 ],
 q:[
  [
   "Which one is \"I was here last month\" (woman)?",
   ["Byla jsem tu minulý měsíc.","Budu tu minulý měsíc.","Jsem tu minulý měsíc."]
  ],
  ["Which one is \"I will live here\"?",["Budu tady bydlet.","Budu tady bydlím.","Bydlela jsem tady."]]
 ]
},
{
 d:38,
 t:"Co se vám líbí? · review",
 what:"líbit se means \"to like\", but the thing you like is the subject and the person who likes it takes mi / ti / vám (to me, to you). Co se vám líbí? (What do you like?) – Líbí se mi Vltava. nejvíc = the most. This lesson also reviews the big patterns of the course.",
 rows:[
  ["líbí se mi","to me","I like"],
  ["líbí se ti","to you","you like"],
  ["líbí se vám","to you (polite)","you like"],
  ["líbí se mu · líbí se jí","to him · to her","he likes · she likes"],
  ["nejvíc se mi líbí","the most","I like … most"],
  ["mně se líbí","stressed","I (for my part) like"]
 ],
 cmp:"English says \"I like the Vltava\". Czech says \"the Vltava is pleasing to me\": Líbí se mi Vltava.",
 tips:[
  "Question and answer: Co se vám líbí? – Líbí se mi…",
  "nejvíc: Nejvíc se mi líbí Vltava.",
  "For stress use mně: Mně se nejvíc líbí Petřín."
 ],
 err:"Saying \"Já líbím Vltavu\". Correct: Líbí se mi Vltava.",
 ex:[
  [
   "Co se vám v Praze líbí nejvíc? – Nejvíc se mi líbí Vltava. A vám?",
   "What do you like most in Prague? – I like the Vltava most. And you?"
  ],
  ["Mně se nejvíc líbí Petřín.","I like Petřín most."],
  ["Přesně tak!","Exactly!"]
 ],
 more:[
  {
   h:"Review: three tenses",
   p:"The course in a nutshell: bydlím (now), byla jsem (past), budu se učit (future).",
   ex:[["Před měsícem jsem byla na Petříně.","A month ago I was on Petřín."],["Budu se učit dál.","I'll keep learning."]]
  }
 ],
 q:[
  ["Which one is \"What do you like?\"",["Co se vám líbí?","Co vám líbí?","Co se vy líbí?"]],
  [
   "Which one is \"I like the Vltava most\"?",
   ["Nejvíc se mi líbí Vltava.","Nejvíc líbím Vltavu.","Nejvíc se mě líbí Vltava."]
  ]
 ]
}
];
