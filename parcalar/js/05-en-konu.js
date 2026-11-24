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
  ["jsem","I am","Jsem z Kanady. = I'm from Canada."],
  ["jste","you are (formal)","Odkud jste? = Where are you from?"]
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
  ["já jsem","I am","Já jsem architekt."],
  ["ty jsi","you are (informal)","Ty jsi Jakub?"],
  ["on / ona je","he / she is","On je šéf."],
  ["my jsme","we are","My jsme kolegové."],
  ["vy jste","you are (formal; plural)","Vy jste nová kolegyně?"],
  ["oni jsou","they are","Oni jsou architekti."]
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
  ["jeden / jedna / jedno","1","jeden rohlík, jedna koruna, jedno vejce"],
  ["dva / dvě","2","dva rohlíky, dvě vejce"],
  ["tři, čtyři","3, 4","tři koruny"],
  ["pět, šest, sedm","5, 6, 7","pět korun"],
  ["osm, devět, deset","8, 9, 10","deset korun"],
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
}
];
