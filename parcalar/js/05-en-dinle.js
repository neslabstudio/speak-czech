/* çeviri en: dinleme (CEVIRI.en.D, anahtar dinlemenin id'si) ve kadro (CEVIRI.en.KADRO). scripts/donustur.rb ile icerik/mufredat.json'dan üretildi; elle düzenleme. */
CEVIRI.en=CEVIRI.en||{};
CEVIRI.en.D={
g1:{
 ttr:"Mrs Nováková",
 scene:"Mrs Nováková talks about herself as she goes out with Bobík in the morning.",
 lines:[
  "Good morning! My name is Nováková.",
  "This is Bobík. Bobík is a dog.",
  "This is {A}.",
  "{A} speaks Czech. A little.",
  "Nice to meet you, {A}!",
  "Goodbye!"
 ],
 words:["good morning","my name is …","this is …","dog","a little","goodbye"],
 q:[
  ["What's the dog's name?",["Bobík","Nováková","{A}"]],
  ["How does {A} speak Czech?",["Trochu.","Ne.","Prosím."]],
  ["What does Mrs Nováková say at the end?",["Na shledanou!","Dobré ráno!","Děkuji."]]
 ]
},
g2:{
 ttr:"The new neighbour",
 scene:"In the evening Mrs Nováková talks about her new neighbour.",
 lines:[
  "My name is Nováková. I'm a teacher.",
  "I live here, downstairs.",
  "A new neighbour lives upstairs.",
  "{A} is the name. From Canada.",
  "{A}'s an architect.",
  "Runs every morning."
 ],
 words:["I live","upstairs, downstairs","neighbour","architect","teacher","every morning"],
 q:[
  ["What does Mrs Nováková do?",["Je učitelka.","Je {g:architektka|architekt}.","Běhá."]],
  ["Where does the new neighbour live?",["Nahoře.","Dole.","Z Kanady."]],
  ["What does the new neighbour do every morning?",["Běhá.","Bydlí.","Je učitelka."]]
 ]
},
g3:{
 ttr:"I'm a waiter",
 scene:"The waiter talks about his café and today's customer.",
 lines:[
  "Hello! I'm a waiter.",
  "The café is here.",
  "We have coffee, tea and water.",
  "{A} wants coffee and honey.",
  "Maple syrup? We don't have it.",
  "Honey and coffee? OK!"
 ],
 words:["café","waiter","coffee","tea","water","honey"],
 q:[
  ["What does {A} want?",["Kávu a med.","Čaj.","Vodu."]],
  ["What does the café not have?",["Javorový sirup.","Kávu.","Čaj."]],
  ["Who is speaking?",["Číšník.","{A}.","Paní Nováková."]]
 ]
},
g4:{
 ttr:"Medovník",
 scene:"Leaving the café, {A} talks about today's coffee and cake.",
 lines:[
  "Coffee with honey is good.",
  "Without sugar.",
  "The medovník is excellent.",
  "Better with coffee!",
  "The water is free. I'm paying in cash.",
  "Medovník today, cake tomorrow!"
 ],
 words:["with honey","without sugar","medovník","excellent","free","in cash"],
 q:[
  ["How is the coffee?",["S medem.","S cukrem.","S mlékem."]],
  ["How does {A} pay?",["Hotově.","Kartou.","Zdarma."]],
  ["What's for tomorrow?",["Dort.","Medovník.","Káva."]]
 ]
},
g5:{
 ttr:"My name is Věra",
 scene:"Věra, the cashier, talks about the shop and today's prices.",
 lines:[
  "Hello. My name is Věra.",
  "A rohlík costs three crowns.",
  "An apple costs five crowns.",
  "An egg costs six crowns.",
  "{A} has bread, butter and cheese.",
  "And four eggs."
 ],
 words:["crown","bread","cheese","butter","egg","apple"],
 q:[
  ["How much is a rohlík?",["Tři koruny.","Pět korun.","Šest korun."]],
  ["How much is an apple?",["Pět korun.","Tři koruny.","Deset korun."]],
  ["How many eggs does {A} get?",["Čtyři.","Dvě.","Deset."]]
 ]
}
};
CEVIRI.en.KADRO={
jakub:{
 role:"Flatmate",
 job:"Software developer, works from home most days",
 about:"He's from Brno and is Klára's brother. Calm and funny. He loves cooking and makes svíčková every Saturday, but he always forgets his keys somewhere.",
 likes:"Cooking, beer, football",
 style:"Short, relaxed sentences; says \"ty\"."
},
klara:{
 role:"Jakub's sister",
 job:"Graphic designer in Brno",
 about:"She talks very fast and loves modern art. She's a vegetarian. Her cat Micka is fat and lazy, but Klára loves her.",
 likes:"Galleries, cats, surprises",
 style:"Fast and cheerful; says \"ty\" from lesson 13."
},
novakova:{
 role:"Downstairs neighbour",
 job:"Retired teacher",
 about:"Czech is her life, so she corrects every mistake. Her old dog Bobík steals rohlíky. She climbs stairs faster than anybody.",
 likes:"Museums, bábovka cake, walks with Bobík",
 style:"Always polite; says \"vy\" and \"paní / pane\"."
},
vera:{
 role:"Cashier at the corner shop",
 job:"Works at the corner grocery",
 about:"She knows everyone in the street and what they buy. She does ceramics every Saturday. Her granddaughter is a little typhoon.",
 likes:"Ceramics, her granddaughter, good bread",
 style:"Friendly and polite; says \"vy\"."
},
tomas:{
 role:"Colleague at the studio",
 job:"Architect who makes models",
 about:"He's from Ostrava and thinks Ostrava beer is the best. He drinks a lot of coffee, even at the gym. He finds concert tickets, but claps between the movements.",
 likes:"Coffee, models, the pub on Friday",
 style:"Cheerful and joking; says \"ty\" from lesson 14."
},
petr:{
 role:"Czech teacher",
 job:"Teaches a Czech course for foreigners at Karlovo náměstí",
 about:"He cycles everywhere, even in the rain, so he's always wet. He plays the guitar but doesn't sing. Everything is \"perfektní!\" to him.",
 likes:"Cycling, the guitar, rain",
 style:"Patient and clear; always says \"vy\" to his students."
},
dvorak:{
 role:"Head of the studio",
 job:"Architect and owner of the studio",
 about:"Strict, but kind. He's at work at eight every day and doesn't like people being late. People mix him up with the composer Dvořák.",
 likes:"Punctuality, tea, a good project",
 style:"Short and formal; always \"vy\"."
},
cisnik:{
 role:"Waiter at the café",
 job:"Works at a small café in Vinohrady",
 about:"He's young and likes to joke. He has no maple syrup, but he recommends the medovník.",
 likes:"Coffee, medovník",
 style:"Polite: \"Co si dáte?\""
},
doktorka:{
 role:"GP (family doctor)",
 job:"Has a surgery in Vinohrady",
 about:"Calm and practical. She doesn't give antibiotics when they aren't needed. She recommends tea with honey and rest.",
 likes:"Clear answers, healthy patients",
 style:"Formal and short: \"Posaďte se. Co vás trápí?\""
},
klientka:{
 role:"Client of the studio",
 job:"Investor building a block of flats in Karlín",
 about:"She knows exactly what she wants: green spaces, parking and a fair price. She's polite, but she asks about everything.",
 likes:"Historic buildings, roof gardens",
 style:"Formal; always \"vy\"."
}
};
