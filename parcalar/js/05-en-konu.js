/* çeviri en: konu (CEVIRI.en.K; İngilizce anlatım çeviri değil, ayrı yazıldı). scripts/donustur.rb ile icerik/mufredat.json'dan üretildi; elle düzenleme. */
CEVIRI.en=CEVIRI.en||{};
CEVIRI.en.K=[
{
 d:1,
 t:"How to read Czech · Greetings",
 what:"Czech is read as it is written: each letter always has the same sound. In this lesson you learn your first greetings and how to say your name.",
 rows:[
  ["c","ts","co (tso) = what"],
  ["j","y","jmenuji (ymenuyi) = my name is"],
  ["ě","ye","děkuji (dyekuyi) = thank you"],
  ["š","sh","těší (tyeshee) = pleases"],
  ["ň","ny","promiňte (promin'te) = sorry"],
  ["á, é, í, ú, ů","long vowel","prosím (proseem) = please"]
 ],
 cmp:"Unlike English, there are no silent letters, and a letter never changes its sound.",
 tips:[
  "The stress is always on the first syllable: DĚ-ku-ji, PRO-sím.",
  "A vowel with a stroke is twice as long: prosím = proseem.",
  "Address people you don't know as \"paní\" (Mrs) or \"pan\" (Mr)."
 ],
 err:"Reading c as in \"cat\". In Czech, c is always \"ts\": co = \"tso\".",
 ex:[
  ["Dobré ráno!","Good morning!"],
  ["Jak se jmenujete? – Jmenuji se {A}.","What's your name? – My name is {A}."],
  ["Promiňte, nerozumím.","Sorry, I don't understand."]
 ],
 more:[
  {
   h:"paní and pan",
   p:"Call a woman you don't know \"paní\" and a man \"pan\": paní Nováková, pan Dvořák. When you speak to a man directly, the form changes: Na shledanou, pane Dvořáku! For a woman it stays the same: Na shledanou, paní Nováková!",
   ex:[
    ["Těší mě, paní Nováková.","Nice to meet you, Mrs Nováková."],
    ["Na shledanou, {g:paní|pane} {A5}!","Goodbye, {A}!"]
   ]
  }
 ],
 q:[
  ["Which one is \"What's your name?\"",["Jak se jmenujete?","Mluvíte česky?","Těší mě."]],
  ["How do you read \"děkuji\"?",["dyekuyi","dekuchi","dekuji"]]
 ]
},
{
 d:2,
 t:"Introductions: Odkud jste? Co děláte?",
 what:"Three questions come up when you meet someone: where are you from, what do you do, where do you live. The answers are short set phrases: Jsem z…, Jsem…, Bydlím…",
 rows:[
  ["Odkud jste?","","Where are you from?"],
  ["Jsem z Kanady.","z + place","I'm from Canada."],
  ["Co děláte?","","What do you do?"],
  ["Jsem architektka.","a woman says","I'm an architect."],
  ["Jsem architekt.","a man says","I'm an architect."],
  ["Bydlím nahoře.","","I live upstairs."]
 ],
 cmp:"There is no \"a\" or \"an\": Jsem učitelka = I am a teacher.",
 tips:[
  "The female form of a job often ends in -ka: architekt → architektka, učitel → učitelka.",
  "Jsem = I am. Jsem z Kanady = I am from Canada.",
  "A short answer to Jak se máte?: Mám se dobře, děkuji."
 ],
 err:"Saying Jsem z Kanada. After z the place name changes: z Kanady, z Prahy.",
 ex:[
  ["Odkud jste? – Jsem z Kanady.","Where are you from? – I'm from Canada."],
  ["Co děláte? – Jsem {g:architektka|architekt}.","What do you do? – I'm an architect."],
  ["Bydlím tady, nahoře.","I live here, upstairs."]
 ],
 more:[
  {
   h:"Female and male forms",
   p:"Some words change depending on whether a person is a woman or a man: soused / sousedka (neighbour), nový / nová (new), učitel / učitelka (teacher). The exercises use the form you chose.",
   ex:[
    ["{g:Nová sousedka|Nový soused}!","A new neighbour!"],
    ["Jsem učitelka. / Jsem učitel.","I'm a teacher (woman / man)."]
   ]
  }
 ],
 q:[
  ["Which one is \"Where are you from?\"",["Odkud jste?","Co děláte?","Jak se máte?"]],
  ["How does a woman say \"I'm an architect\"?",["Jsem architektka.","Jsem architekt.","Jsem architekta."]]
 ]
},
{
 d:3,
 t:"Asking for things: kávu, vodu · Co si dáte?",
 what:"When you ask for something, the end of the noun changes: káva → kávu, voda → vodu. Feminine nouns ending in -a change -a to -u. Mléko, čaj, med and cukr stay the same.",
 rows:[
  ["káva → kávu","-a → -u","Kávu, prosím. = A coffee, please."],
  ["voda → vodu","-a → -u","Chcete vodu? = Would you like water?"],
  ["čaj","no change","Chci čaj. = I want tea."],
  ["mléko","no change","Mléko, prosím. = Milk, please."],
  ["co si dáte?","set phrase","What will you have?"],
  ["chci / chcete","chtít","I want / do you want"]
 ],
 cmp:"English doesn't change the noun here; Czech does, but only feminine nouns ending in -a.",
 tips:[
  "The easiest way to order: noun + prosím. Kávu, prosím.",
  "Co si dáte? is the waiter's question; answer: Kávu, prosím.",
  "Saying no politely: Ne, děkuji."
 ],
 err:"Saying \"Káva, prosím\" when ordering. It should be: Kávu, prosím.",
 ex:[
  ["Kávu, prosím.","A coffee, please."],
  ["Chcete vodu? – Ano, vodu, prosím.","Would you like water? – Yes, water, please."],
  ["Máte javorový sirup? – Ne, nemáme.","Do you have maple syrup? – No, we don't."]
 ],
 more:[
  {
   h:"máte, máme, nemáme",
   p:"mít (to have) mostly appears in these three forms at a café: Máte…? (Do you have…?), Máme. (We have.), Nemáme. (We don't have.). The negative is made with ne-: máme → nemáme.",
   ex:[
    ["Máte med? – Máme.","Do you have honey? – We do."],
    ["Máte javorový sirup? – Nemáme.","Do you have maple syrup? – We don't."]
   ]
  }
 ],
 q:[
  ["Which one is \"A coffee, please.\"?",["Kávu, prosím.","Káva, prosím.","Kávy, prosím."]],
  ["How does the waiter say \"We don't have it.\"?",["Nemáme.","Máme.","Máte?"]]
 ]
},
{
 d:4,
 t:"With and without: s medem, bez cukru",
 what:"s = with, bez = without. The noun after them changes; learn them as set phrases for now: s medem (with honey), s mlékem (with milk), bez cukru (without sugar).",
 rows:[
  ["s medem","med → medem","with honey"],
  ["s mlékem","mléko → mlékem","with milk"],
  ["s kávou","káva → kávou","with coffee"],
  ["bez cukru","cukr → cukru","without sugar"],
  ["bez mléka","mléko → mléka","without milk"],
  ["chutná vám?","set phrase","do you like it? (food)"]
 ],
 cmp:"Like English \"with\" and \"without\", but in Czech the noun after them also changes its ending.",
 tips:[
  "s + noun: -em (masculine, neuter), -ou (feminine -a): s medem, s kávou.",
  "bez + noun: -u or -a: bez cukru, bez mléka.",
  "Asking for the bill: Účet, prosím."
 ],
 err:"Saying \"s med\". After s the noun changes: s medem.",
 ex:[
  ["Káva s mlékem, prosím.","Coffee with milk, please."],
  ["Čaj bez cukru.","Tea without sugar."],
  ["Platím kartou. / Platím hotově.","I'm paying by card. / I'm paying in cash."]
 ],
 more:[
  {
   h:"dobrý, výborný, lepší",
   p:"dobrý = good; výborný = excellent; lepší = better. With a feminine noun the ending is -á: káva je dobrá. With a masculine noun it stays -ý: medovník je výborný.",
   ex:[
    ["Káva je dobrá.","The coffee is good."],
    ["Medovník je výborný. Lepší s kávou!","The medovník is excellent. Better with coffee!"]
   ]
  }
 ],
 q:[
  ["Which one is \"without sugar\"?",["bez cukru","s cukrem","bez cukr"]],
  ["Which one is \"coffee with honey\"?",["káva s medem","káva s med","káva bez medu"]]
 ]
},
{
 d:5,
 t:"Numbers 1–10 · Kolik stojí?",
 what:"Numbers from 1 to 10. To ask the price: Kolik stojí…? (How much is…?). The word for crown changes with the number: 1 koruna, 2–4 koruny, 5 and more korun.",
 rows:[
  ["jeden / jedna / jedno","1","one (masculine / feminine / neuter)"],
  ["dva / dvě","2","two (masculine / feminine and neuter)"],
  ["tři, čtyři","3, 4","three, four"],
  ["pět, šest, sedm","5, 6, 7","five, six, seven"],
  ["osm, devět, deset","8, 9, 10","eight, nine, ten"],
  ["jedna koruna, dvě koruny, pět korun","1 · 2–4 · 5+","crown: form depends on the number"]
 ],
 cmp:"In English the plural is the same after any number (five crowns). In Czech, 2–4 take one plural and 5+ another: dvě koruny, pět korun.",
 tips:[
  "Kolik stojí…? = How much is…?",
  "sedm and osm sound like \"sedum\", \"osum\".",
  "Number + noun + prosím: Čtyři vejce, prosím."
 ],
 err:"Saying \"pět koruny\". After 5: pět korun.",
 ex:[
  ["Kolik stojí rohlík? – Tři koruny.","How much is a rohlík? – Three crowns."],
  ["Dvě jablka, prosím.","Two apples, please."],
  ["Vejce stojí šest korun.","An egg costs six crowns."]
 ],
 more:[
  {
   h:"jeden, jedna, jedno; dva, dvě",
   p:"1 and 2 agree with the gender of the noun: jeden chleba (masculine), jedna koruna (feminine), jedno jablko (neuter); dva rohlíky but dvě jablka, dvě koruny.",
   ex:[
    ["jeden chleba, jedna koruna, jedno vejce","one bread, one crown, one egg"],
    ["dva rohlíky, dvě jablka","two rohlíky, two apples"]
   ]
  }
 ],
 q:[
  ["Which one is \"How much is it?\"",["Kolik stojí?","Co si dáte?","Máte…?"]],
  ["How do you say 5 crowns?",["pět korun","pět koruny","pět koruna"]]
 ]
}
];
