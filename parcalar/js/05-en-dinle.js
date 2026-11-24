/* çeviri en: dinleme (CEVIRI.en.D, anahtar dinlemenin id'si) ve kadro (CEVIRI.en.KADRO). scripts/donustur.rb ile icerik/mufredat.json'dan üretildi; elle düzenleme. */
CEVIRI.en=CEVIRI.en||{};
CEVIRI.en.D={
g1:{
 ttr:"Mrs Nováková",
 scene:"Mrs Nováková talks about herself and her new neighbour.",
 lines:[
  "My name is Nováková. I'm from Prague.",
  "I live downstairs.",
  "My dog's name is Bobík.",
  "A new neighbour lives upstairs.",
  "The name is {A}. From Canada.",
  "{A} speaks a little Czech."
 ],
 words:["my name is …","I'm from …","upstairs, downstairs","neighbour","dog","a little"],
 q:[
  ["Where does Mrs Nováková live?",["Dole.","Nahoře.","Z Kanady."]],
  ["What's the dog's name?",["Bobík","Nováková","{A}"]],
  ["Where is the new neighbour from?",["Z Kanady.","Z Prahy.","Dole."]]
 ]
},
g2:{
 ttr:"My name is Tomáš",
 scene:"Tomáš talks about himself and the studio.",
 lines:[
  "My name is Tomáš and I'm an architect.",
  "I work at the studio and I make models.",
  "Mr Dvořák is the boss.",
  "{A} is our new colleague.",
  "{g:She|He} is an architect too.",
  "We are colleagues."
 ],
 words:["architect","I work in …","model","boss","colleague","too"],
 q:[
  ["What does Tomáš do?",["Dělá makety.","Je šéf.","Bydlí nahoře."]],
  ["Who is the boss?",["Pan Dvořák.","Tomáš.","{A}."]],
  ["Tomáš and {A} are…",["kolegové.","sousedé.","šéf."]]
 ]
},
g3:{
 ttr:"My name is Jakub",
 scene:"Jakub talks about the flat.",
 lines:[
  "My name is Jakub and I live here.",
  "The flat is big and nice.",
  "The kitchen is small.",
  "The bedroom is there. The bed is new.",
  "This room is big.",
  "{A} lives here too."
 ],
 words:["flat","kitchen","bedroom","bed","big, small","here, there"],
 q:[
  ["What is the kitchen like?",["Malá.","Velká.","Nová."]],
  ["What is new?",["Postel.","Kuchyně.","Byt."]],
  ["Who lives here?",["Jakub a {A}.","Jakub a paní Nováková.","Tomáš."]]
 ]
},
g4:{
 ttr:"My name is Petr",
 scene:"Petr, the teacher, talks about the course and a new student.",
 lines:[
  "My name is Petr and I'm a teacher.",
  "The course is every morning.",
  "{A} is a student.",
  "In the morning, {A} runs in the park.",
  "In the evening, {A} exercises at home.",
  "I read in the morning and listen to music in the evening."
 ],
 words:["teacher","course","student","in the park","at home","music"],
 q:[
  ["What does {A} do in the morning?",["Běhá v parku.","Čte.","Cvičí doma."]],
  ["What does Petr do in the evening?",["Poslouchá hudbu.","Běhá.","Kreslí."]],
  ["When is the course?",["Každý den ráno.","Večer.","Doma."]]
 ]
},
g5:{
 ttr:"My name is Věra",
 scene:"Věra, the cashier, talks about the shop and the prices.",
 lines:[
  "Hello. My name is Věra.",
  "We have bread, rohlíky and eggs.",
  "But we don't have cheese.",
  "A rohlík costs three crowns.",
  "An apple costs five crowns.",
  "One egg costs six crowns."
 ],
 words:["crown","bread","bread roll","cheese","egg","apple"],
 q:[
  ["How much is a rohlík?",["Tři koruny.","Pět korun.","Šest korun."]],
  ["What don't they have?",["Sýr.","Chleba.","Vejce."]],
  ["How much is one egg?",["Šest korun.","Tři koruny.","Deset korun."]]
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
