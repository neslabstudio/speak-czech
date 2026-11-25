/* çeviri en: dinleme (CEVIRI.en.D, anahtar dinlemenin id'si) ve kadro (CEVIRI.en.KADRO). scripts/donustur.rb ile icerik/mufredat.json'dan üretildi; elle düzenleme. */
CEVIRI.en=CEVIRI.en||{};
CEVIRI.en.D={
g1:{
 ttr:"Mrs Nováková",
 scene:"Mrs Nováková talks about herself, her dog and her new neighbour.",
 lines:[
  "Hello! My name is Nováková.",
  "I'm from Prague and I live downstairs.",
  "My dog's name is Bobík.",
  "My new neighbour lives upstairs.",
  "{g:Her|His} name is {A}, and {g:she|he} is from Canada.",
  "{A} speaks a little Czech."
 ],
 words:["my name is …","I'm from …","upstairs, downstairs","neighbour","dog","my"],
 q:[
  ["Where does Mrs Nováková live?",["Dole.","Nahoře.","Z Kanady."]],
  ["What's the dog's name?",["Bobík","Nováková","{A}"]],
  ["Where is the new neighbour from?",["Z Kanady.","Z Prahy.","Dole."]]
 ]
},
g2:{
 ttr:"My name is Tomáš",
 scene:"Tomáš talks about himself, his work and his new colleague.",
 lines:[
  "My name is Tomáš and I'm from Prague.",
  "I'm an architect, but I make models.",
  "I work at the studio. Mr Dvořák is my boss.",
  "There is a new colleague at the studio.",
  "{g:Her|His} name is {A}, and {g:she|he} is from Canada.",
  "{g:She|He} is an architect too. We are colleagues."
 ],
 words:["architect","I work in …","model","boss","colleague","too"],
 q:[
  ["What does Tomáš do?",["Dělá makety.","Je šéf.","Bydlí nahoře."]],
  ["Who is the boss?",["Pan Dvořák.","Tomáš.","{A}."]],
  ["Where is Tomáš from?",["Z Prahy.","Z Kanady.","Z ateliéru."]]
 ]
},
g3:{
 ttr:"My name is Jakub",
 scene:"Jakub talks about his flat and his new flatmate.",
 lines:[
  "Hi! My name is Jakub and I live here.",
  "My flat is big and nice.",
  "The kitchen is small, but nice.",
  "My room is small, but the window is big.",
  "The bedroom is big and the bed is new.",
  "{A} lives here too. {g:She|He} is from Canada."
 ],
 words:["flat","kitchen","room","bedroom","bed","big, small"],
 q:[
  ["What is the kitchen like?",["Malá, ale hezká.","Velká.","Nová."]],
  ["What is Jakub's room like?",["Malý, ale okno je velké.","Velký a hezký.","Nový."]],
  ["Who else lives here?",["{A}.","Paní Nováková.","Tomáš."]]
 ]
},
g4:{
 ttr:"My name is Petr",
 scene:"Petr, the teacher, talks about his day and his new student.",
 lines:[
  "Good morning! My name is Petr and I'm a teacher.",
  "My course is every morning.",
  "I read in the morning and listen to music in the evening.",
  "{A} is my student.",
  "{g:She|He} runs in the park in the morning. In the evening {g:she|he} exercises at home.",
  "{A} speaks Czech every day. That's nice!"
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
 scene:"Věra, the cashier, talks about her shop and a customer.",
 lines:[
  "Hello! My name is Věra.",
  "We have bread, rohlíky, eggs and apples.",
  "But we don't have cheese. Sorry!",
  "A rohlík costs three crowns and an apple five.",
  "One egg costs six crowns.",
  "In the evening {A} comes in. {g:She|He} is from Canada and speaks a little Czech."
 ],
 words:["crown","bread","bread roll","cheese","egg","apple"],
 q:[
  ["How much is a rohlík?",["Tři koruny.","Pět korun.","Šest korun."]],
  ["What don't they have?",["Sýr.","Chleba.","Vejce."]],
  ["How much is one egg?",["Šest korun.","Tři koruny.","Deset korun."]]
 ]
},
g6:{
 ttr:"At the café",
 scene:"The waiter talks about the café and a customer who comes every day.",
 lines:[
  "Hello! I work here at the café.",
  "We have coffee, tea, water and cake.",
  "We have only one cake, but it is good.",
  "{A} is here every day.",
  "{g:She|He} has coffee with milk, but without sugar.",
  "{A} pays by card and speaks a little Czech."
 ],
 words:["café","coffee","tea","cake","with, without","by card, in cash"],
 q:[
  ["What does the café have?",["Kávu, čaj, vodu a dort.","Jenom kávu.","Sýr a chleba."]],
  ["How does {A} take the coffee?",["S mlékem.","Bez mléka.","Jenom čaj."]],
  ["How many cakes does the café have?",["Jenom jeden.","Dva.","Deset."]]
 ]
},
g7:{
 ttr:"I'm going to work",
 scene:"{A} talks about getting to work every morning.",
 lines:[
  "I live in Vinohrady and I work at Anděl.",
  "Every day I go to work by metro.",
  "A ticket costs thirty crowns.",
  "At Můstek I change to line B.",
  "It takes me only fifteen minutes.",
  "On the metro I read or listen to music."
 ],
 words:["metro","ticket","transfer","line","fifteen","thirty"],
 q:[
  ["How long does it take {A}?",["Patnáct minut.","Dvacet pět minut.","Třicet minut."]],
  ["Where does {A} change?",["Na Můstku.","Na Andělu.","Na Vinohradech."]],
  ["What does {A} do on the metro?",["Čte nebo poslouchá hudbu.","Běhá.","Kreslí."]]
 ]
},
g8:{
 ttr:"My name is Klára",
 scene:"Klára talks about herself and her trip to Prague.",
 lines:[
  "Hi! I'm Klára and I'm twenty-seven.",
  "I'm from Brno and I'm a graphic designer.",
  "Jakub is my brother. He lives in Prague.",
  "The train from Brno is late.",
  "{A} is at the station. {g:She|He} is from Canada.",
  "I'm a little tired, but I'm fine."
 ],
 words:["sister","brother","train","station","delay","tired"],
 q:[
  ["How old is Klára?",["Dvacet sedm.","Třicet jedna.","Dvacet."]],
  ["What does Klára do?",["Je grafička.","Je architektka.","Je učitelka."]],
  ["How is Klára?",["Je trochu unavená.","Má se špatně.","Je doma."]]
 ]
},
g9:{
 ttr:"My room",
 scene:"Jakub talks about his room and his keys, which are lost again.",
 lines:[
  "Hi! I'm Jakub and this is my room.",
  "My desk is by the window. The bed is next to the wardrobe.",
  "On the desk there is my phone and a lamp.",
  "There is a box under the bed. There are books in the box.",
  "But where are my keys?",
  "Just a moment… They are in the kitchen, in the fridge!"
 ],
 words:["by","next to","under","box","keys","phone"],
 q:[
  ["Where is Jakub's desk?",["U okna.","Vedle skříně.","V kuchyni."]],
  ["Where are the books?",["V krabici pod postelí.","Na stole.","U okna."]],
  ["Where are the keys?",["V lednici.","Na stole.","Pod postelí."]]
 ]
},
g10:{
 ttr:"My workout",
 scene:"Tomáš talks about how he works out every day.",
 lines:[
  "My name is Tomáš and I work out every day.",
  "At seven in the morning I do yoga.",
  "Yoga is easy and good for the back.",
  "In the evening I have a workout with weights.",
  "Weights are good for the arms.",
  "I run too; that is good for the legs."
 ],
 words:["yoga","workout","weights","back","arm, hand","leg, foot"],
 q:[
  ["What does Tomáš do at seven in the morning?",["Cvičí jógu.","Běhá.","Má trénink s činkami."]],
  ["What are weights good for?",["Pro ruce.","Pro záda.","Pro hlavu."]],
  ["What does Tomáš do in the evening?",["Má trénink s činkami.","Cvičí jógu.","Je doma."]]
 ]
},
g11:{
 ttr:"I like cooking",
 scene:"Jakub talks about his cooking, Klára and his cat Micka.",
 lines:[
  "I often cook in the evening. I like svíčková.",
  "Svíčková is meat with cream sauce and dumplings.",
  "My sister Klára doesn't eat meat.",
  "Klára is a vegetarian, but she likes dumplings.",
  "Klára has a cat called Micka. She only eats meat.",
  "I drink water and Klára drinks tea."
 ],
 words:["to cook","svíčková","meat","dumpling","vegetarian","cat"],
 q:[
  ["What does Jakub like?",["Svíčkovou.","Klobásy.","Mrkev."]],
  ["What does Micka eat?",["Jenom maso.","Knedlíky.","Sýr."]],
  ["What does Klára drink?",["Čaj.","Vodu.","Kávu."]]
 ]
},
g12:{
 ttr:"My week",
 scene:"Mrs Nováková talks about her week.",
 lines:[
  "My name is Nováková and I live in Prague.",
  "On Monday and Wednesday I draw.",
  "On Tuesday and Thursday I'm in the park with Bobík.",
  "On Friday I usually read books.",
  "On Saturday and Sunday I'm always at home.",
  "Sometimes I have coffee in a café."
 ],
 words:["Monday","Wednesday","Friday","Saturday","Sunday","sometimes"],
 q:[
  ["When does Mrs Nováková draw?",["V pondělí a ve středu.","V úterý a ve čtvrtek.","V sobotu a v neděli."]],
  ["What does she do on Friday?",["Čte knihy.","Kreslí.","Je v parku."]],
  ["Where is she at the weekend?",["Doma.","V parku.","V kavárně."]]
 ]
},
g13:{
 ttr:"I run in any weather",
 scene:"Tomáš talks about running in the park in any weather.",
 lines:[
  "I'm Tomáš and I often run in the park.",
  "Sometimes it's lovely and the sun is shining.",
  "Sometimes it rains and the wind blows, but I run anyway.",
  "Sometimes it snows and it's minus five degrees.",
  "I like rain and I don't like fog.",
  "At home I always have hot tea."
 ],
 words:["it's raining","it's snowing","the wind is blowing","the sun is shining","fog","hot"],
 q:[
  ["Where does Tomáš run?",["V parku.","V posilovně.","Doma."]],
  ["What doesn't Tomáš like?",["Mlhu.","Déšť.","Sníh."]],
  ["What does Tomáš drink at home?",["Horký čaj.","Kávu.","Vodu."]]
 ]
},
g14:{
 ttr:"My year",
 scene:"Petr talks about his birthday and the seasons.",
 lines:[
  "My name is Petr and I'm a Czech teacher.",
  "My birthday is in November.",
  "In November there is often fog in Prague.",
  "I like spring because it's lovely.",
  "In August I don't work and I read books.",
  "In winter I drink hot tea and read."
 ],
 words:["birthday","November","spring","August","winter","month"],
 q:[
  ["When is Petr's birthday?",["V listopadu.","V březnu.","V srpnu."]],
  ["Which season does Petr like?",["Jaro.","Zimu.","Léto."]],
  ["What does Petr do in August?",["Čte knihy.","Pracuje.","Běhá v parku."]]
 ]
},
g15:{
 ttr:"At the market",
 scene:"Věra talks about the mugs she makes and sells at the Náplavka market on Saturday.",
 lines:[
  "My name is Věra and I make mugs.",
  "On Saturday I'm always at the market at Náplavka.",
  "I have small and big mugs.",
  "A small mug is seventy crowns, a big one eighty.",
  "The mug with a cat is ninety crowns.",
  "I have a lot of friends at the market."
 ],
 words:["market","seventy","eighty","ninety","mug","friend"],
 q:[
  ["What does Věra make?",["Dělá hrnky.","Dělá sýr.","Dělá dorty."]],
  ["How much is a big mug?",["Osmdesát korun.","Sedmdesát korun.","Devadesát korun."]],
  ["How much is the mug with a cat?",["Devadesát korun.","Sto korun.","Padesát korun."]]
 ]
},
g16:{
 ttr:"I'm here at eight",
 scene:"Mr Dvořák talks about his working day.",
 lines:[
  "My name is Dvořák and I'm the boss at the studio.",
  "I'm at work at eight sharp every day.",
  "In the morning I have meetings with clients.",
  "At twelve I have a coffee.",
  "In the afternoon I do budgets and projects.",
  "At six o'clock I'm at home."
 ],
 words:["sharp","in the morning, in the afternoon","meeting","client","budget","project"],
 q:[
  ["What time is Mr Dvořák at work?",["V osm.","V devět.","V deset."]],
  ["What does he do in the morning?",["Má schůzky s klienty.","Dělá rozpočty.","Pije kávu."]],
  ["Where is he at six?",["Doma.","V práci.","V zasedačce."]]
 ]
},
g17:{
 ttr:"I like colours",
 scene:"Petr talks about his colourful things.",
 lines:[
  "I'm Petr and I like colours.",
  "My bike is red.",
  "My jacket is yellow because it often rains.",
  "My umbrella is blue and green.",
  "At home I have a white kitchen and a black table.",
  "But I don't like the colour black."
 ],
 words:["colour","red","yellow","blue","white","black"],
 q:[
  ["What colour is Petr's bike?",["Červené.","Modré.","Žluté."]],
  ["What colour is his jacket?",["Žlutá.","Zelená.","Černá."]],
  ["Which colour doesn't Petr like?",["Černou.","Bílou.","Červenou."]]
 ]
},
g18:{
 ttr:"My favourite gallery",
 scene:"Klára talks about her favourite gallery.",
 lines:[
  "Hi, I'm Klára and I like modern art.",
  "My favourite gallery is in Prague.",
  "The building is old and big.",
  "I like abstract pictures and modern sculptures.",
  "A ticket is a hundred and fifty crowns.",
  "I am often there with Jakub."
 ],
 words:["gallery","art","modern","abstract","sculpture","favourite"],
 q:[
  ["What does Klára like?",["Moderní umění.","Staré obrazy.","Keramiku."]],
  ["What does Klára like at the gallery?",["Abstraktní obrazy a moderní sochy.","Staré obrazy.","Velké budovy."]],
  ["Who does Klára go to the gallery with?",["S Jakubem.","S kamarádkou.","S kolegou."]]
 ]
},
g19:{
 ttr:"My grandma",
 scene:"{A} talks about {g:her|his} grandma and family.",
 lines:[
  "My grandma is from Prague.",
  "In 1968 she went to Canada.",
  "Grandma is my Czech teacher.",
  "I speak a little Czech, but grandma speaks it well.",
  "My brother is younger and lives in Toronto.",
  "We have a lot of photos from Prague."
 ],
 words:["grandma","family","in 1968","younger","photo","name"],
 q:[
  ["Where is grandma from?",["Z Prahy.","Z Kanady.","Z Ostravy."]],
  ["When did grandma go to Canada?",["V roce šedesát osm.","V roce osmdesát.","V září."]],
  ["Where does the brother live?",["V Torontu.","V Praze.","V Brně."]]
 ]
},
g20:{
 ttr:"My weekend",
 scene:"Klára talks about her weekends.",
 lines:[
  "On Friday evening I go to the cinema.",
  "I usually go alone.",
  "On Saturday I go to Prague. Jakub lives there.",
  "Sometimes we go to a concert together.",
  "On Sunday I go for a walk in the park.",
  "In the evening I go home and read."
 ],
 words:["cinema","to go (regularly)","alone","together","concert","walk"],
 q:[
  ["Where does Klára go on Friday evening?",["Do kina.","Do divadla.","Do knihovny."]],
  ["Where does she go on Saturday?",["Do Prahy.","Do Brna.","Na chatu."]],
  ["What does she do on Sunday?",["Chodí na procházku.","Jde do obchodu.","Jde na koncert."]]
 ]
},
g21:{
 ttr:"My friend the actor",
 scene:"Jakub talks about his friend who is an actor.",
 lines:[
  "I like the theatre and I go there often.",
  "My friend Filip is an actor at the National Theatre.",
  "Tonight I have a ticket for his performance.",
  "The performance is at seven, my seat is downstairs.",
  "Filip is a good actor and he dances too.",
  "Then we go to a café together."
 ],
 words:["actor, actress","performance","to dance","seat","ticket","together"],
 q:[
  ["What does Filip do?",["Je herec.","Je učitel.","Je architekt."]],
  ["What time is the performance?",["V sedm.","V půl osmé.","Ve čtvrt na deset."]],
  ["Where do they go afterwards?",["Do kavárny.","Domů.","Do kina."]]
 ]
},
g22:{
 ttr:"My list",
 scene:"Paní Nováková talks about her Saturday shopping.",
 lines:[
  "On Saturday morning I go to the shop.",
  "I always have a small list.",
  "I need bread, butter and milk.",
  "My dog Bobík likes ham.",
  "At home we're one person and one dog.",
  "Then I go home and cook."
 ],
 words:["list","to need","butter","ham","person, people","shop"],
 q:[
  ["When does Paní Nováková go shopping?",["V sobotu dopoledne.","V neděli odpoledne.","V pátek večer."]],
  ["What does Bobík like?",["Šunku.","Sýr.","Máslo."]],
  ["Who is at home?",["Jeden člověk a jeden pes.","Dva lidé.","Jeden člověk a kočka."]]
 ]
},
g23:{
 ttr:"My favourite composer",
 scene:"Tomáš talks about classical music and concerts.",
 lines:[
  "I like classical music and I often go to concerts.",
  "My favourite composer is Antonín Dvořák.",
  "My boss's name is Dvořák too!",
  "I go to concerts in an elegant jacket.",
  "In the interval I have an open sandwich and tea.",
  "At the end I always clap."
 ],
 words:["classical music","composer","elegant","jacket","interval","to clap"],
 q:[
  ["What does Tomáš like?",["Klasiku.","Balet.","Kino."]],
  ["What does he eat in the interval?",["Chlebíček.","Dort.","Rohlík."]],
  ["What does he wear to concerts?",["Elegantní sako.","Bundu.","Kabát."]]
 ]
},
g24:{
 ttr:"My favourite cinema",
 scene:"Klára talks about her weekends and the cinema.",
 lines:[
  "On Saturday morning I run, but in the afternoon I rest.",
  "I love the cinema and I watch films often.",
  "My favourite cinema is the Lucerna.",
  "I look forward to the film all week.",
  "At the cinema I always have popcorn.",
  "Then I go to a café with a friend."
 ],
 words:["to rest","to watch","to look forward","film","popcorn","cinema"],
 q:[
  ["What does Klára do on Saturday morning?",["Běhá.","Odpočívá.","Pracuje."]],
  ["What does she eat at the cinema?",["Popcorn.","Chlebíček.","Dort."]],
  ["Where does she go afterwards?",["Do kavárny.","Do kina.","Do práce."]]
 ]
},
g25:{
 ttr:"My Saturday",
 scene:"Paní Věra talks about her Saturday.",
 lines:[
  "On Saturday I get up at six.",
  "First I drink coffee and eat a roll with jam.",
  "Then I have to tidy up and vacuum.",
  "In the morning I have ceramics at the workshop.",
  "In the afternoon I study English.",
  "In the evening I rest and watch a film."
 ],
 words:["to get up","jam","to have to","to tidy up","to vacuum","to learn"],
 q:[
  ["What time does Paní Věra get up on Saturday?",["V šest.","V sedm.","V deset."]],
  ["What does she do in the morning?",["Má keramiku.","Spí.","Běhá."]],
  ["What does she do in the afternoon?",["Učí se anglicky.","Uklízí.","Spí."]]
 ]
},
g26:{
 ttr:"I go on foot",
 scene:"Paní Nováková talks about her days.",
 lines:[
  "I live in Prague and I walk a lot.",
  "Bobík comes to the park with me every day.",
  "On Tuesdays I go to a museum or a gallery.",
  "I have a senior discount, which is good.",
  "I don't like lifts; I walk.",
  "Sometimes my legs hurt afterwards."
 ],
 words:["on foot","with me","museum","discount","senior","lift"],
 q:[
  ["Where does Paní Nováková go with Bobík every day?",["Do parku.","Do muzea.","Do obchodu."]],
  ["Where does she go on Tuesdays?",["Do muzea nebo do galerie.","Do kina.","Do divadla."]],
  ["Does she take the lift?",["Ne, jde pěšky.","Ano, výtah má ráda.","Ne, jede metrem."]]
 ]
},
g27:{
 ttr:"By bike to the course",
 scene:"Petr talks about cycling to the course.",
 lines:[
  "I ride my bike every day.",
  "I ride to the course along the river.",
  "First I go straight on and then over the bridge.",
  "I have a helmet, because it's important.",
  "In the park I have a lemonade.",
  "I don't like hills, but it's good training."
 ],
 words:["by bike","along","straight on","across","helmet","hill"],
 q:[
  ["Where does Petr cycle to?",["Do kurzu.","Do zoo.","Na zámek."]],
  ["Why does he wear a helmet?",["Protože je to důležité.","Protože je zima.","Protože prší."]],
  ["What doesn't he like?",["Kopec.","Limonádu.","Řeku."]]
 ]
},
g28:{
 ttr:"My team",
 scene:"Tomáš talks about the team he supports.",
 lines:[
  "I'm from Ostrava and I like football.",
  "My team is Baník Ostrava.",
  "When Baník play, I watch on TV.",
  "Sometimes I go to the match by train.",
  "I cheer, sing and clap.",
  "Baník don't win often, but they're my team."
 ],
 words:["to support","match","team","television","when","to win"],
 q:[
  ["Where is Tomáš from?",["Z Ostravy.","Z Prahy.","Z Kanady."]],
  ["Which sport does he like?",["Fotbal.","Hokej.","Balet."]],
  ["What does he do at the match?",["Fandí, zpívá a tleská.","Spí.","Jí popcorn."]]
 ]
},
g29:{
 ttr:"My surgery",
 scene:"The doctor talks about her surgery.",
 lines:[
  "I'm a doctor and I have a surgery in Vinohrady.",
  "In winter there are a lot of people here.",
  "They have a fever and a cough.",
  "In the morning I work at the surgery; in the afternoon I'm at home.",
  "When I am ill, I have to stay at home too.",
  "But I'm usually healthy!"
 ],
 words:["doctor","surgery","fever","cough","ill, healthy","when"],
 q:[
  ["Where is the doctor's surgery?",["Na Vinohradech.","V Ostravě.","V Torontu."]],
  ["What happens at the surgery in winter?",["Je tam hodně lidí.","Je tam jenom doktorka.","Je tam pes."]],
  ["How is the doctor usually?",["Zdravá.","Nemocná.","Unavená."]]
 ]
},
g30:{
 ttr:"The night tram",
 scene:"Jakub talks about getting home on Friday night.",
 lines:[
  "On Friday evening I'm at a café with friends.",
  "I go home late by night bus or tram.",
  "Nobody talks on the night tram.",
  "I get on by the theatre and get off by the park.",
  "Sometimes I don't have my keys and {A} is asleep!",
  "Then I have to wait."
 ],
 words:["night","nobody","to get on, to get off","bus","to travel","late"],
 q:[
  ["Where is Jakub on Friday evening?",["V kavárně s kamarády.","Doma.","V práci."]],
  ["How does he get home?",["Nočním autobusem nebo tramvají.","Autem.","Na kole."]],
  ["What does he sometimes not have?",["Klíče.","Jízdenku.","Telefon."]]
 ]
},
g31:{
 ttr:"Punctuality matters",
 scene:"Mr Dvořák talks about how the studio works.",
 lines:[
  "I'm the boss and I like punctuality.",
  "The studio is open from eight to five.",
  "I'm always here at eight.",
  "I don't like lateness.",
  "On Saturday and Sunday it's closed.",
  "But sometimes I'm here on Saturday too!"
 ],
 words:["punctuality","open, closed","from eight to five","boss","late","always"],
 q:[
  ["When is the studio open?",["Od osmi do pěti.","Celý den.","Jenom ráno."]],
  ["What time is Mr Dvořák at the studio every day?",["V osm.","V devět.","V deset."]],
  ["What is the studio like at the weekend?",["Je zavřeno.","Je otevřeno.","Je plný."]]
 ]
},
g32:{
 ttr:"I missed the train",
 scene:"Paní Věra talks about her weekend.",
 lines:[
  "On Saturday I was in a village at my sister's.",
  "In the morning I missed the train!",
  "I waited an hour at the station.",
  "My sister made schnitzel and potato salad.",
  "We were all there and we laughed.",
  "I was very happy."
 ],
 words:["I missed the train","village","schnitzel","potato salad","to laugh","happy"],
 q:[
  ["Where was Paní Věra on Saturday?",["Na vesnici.","V Praze.","Doma."]],
  ["What happened in the morning?",["Vlak jí ujel.","Zapomněla telefon.","Byla nemocná."]],
  ["What did her sister cook?",["Řízek a bramborový salát.","Svíčkovou.","Knedlíky."]]
 ]
},
g33:{
 ttr:"My first half marathon",
 scene:"Klára talks about her first half marathon.",
 lines:[
  "Yesterday I ran a half marathon for the first time.",
  "In the morning I walked to the start.",
  "I had new shoes.",
  "At the start I ran fast.",
  "Now my legs hurt, but I made it.",
  "I've got a medal and I'm proud!"
 ],
 words:["to run","for the first time","shoes","start, finish","to make it","medal"],
 q:[
  ["When did Klára run?",["Včera.","Dnes.","V neděli."]],
  ["How did she get to the start?",["Pěšky.","Tramvají.","Na kole."]],
  ["What was new?",["Boty.","Medaile.","Bunda."]]
 ]
},
g34:{
 ttr:"My pub",
 scene:"Petr talks about his favourite pub.",
 lines:[
  "On Fridays I go to the pub with friends.",
  "Draught beer costs fifty crowns there.",
  "I always have two beers and a pickled sausage.",
  "I go to the pub by bike.",
  "In a café beer is more expensive.",
  "On Saturday I paid five hundred crowns there!"
 ],
 words:["pub","draught beer","tally mark","beer mat","more expensive","to pay"],
 q:[
  ["Where does Petr go on Fridays?",["Do hospody.","Do kina.","Do posilovny."]],
  ["How much is a beer?",["Padesát korun.","Sto korun.","Dvacet korun."]],
  ["How much did he pay on Saturday?",["Pět set korun.","Dvě stě korun.","Tisíc korun."]]
 ]
},
g35:{
 ttr:"A party for Mum",
 scene:"Klára talks about her mum's party.",
 lines:[
  "My mum's birthday is on Saturday.",
  "She'll be sixty and there'll be a party.",
  "I'll invite the family and friends.",
  "I'll bake a chocolate cake.",
  "Jakub will buy flowers.",
  "Mum doesn't know anything; it's a surprise!"
 ],
 words:["party","to invite","to bake","chocolate","surprise","doesn't know anything"],
 q:[
  ["When is her mum's birthday?",["V sobotu.","V neděli.","V pátek."]],
  ["What will Klára do?",["Upeče dort.","Koupí kytky.","Pošle zprávu."]],
  ["What will Jakub buy?",["Kytky.","Dort.","Čokoládu."]]
 ]
},
g36:{
 ttr:"Our new project",
 scene:"Mr Dvořák talks about his work and the new project.",
 lines:[
  "I've been an architect for thirty years.",
  "I built flats and offices.",
  "Now we have a new project in Smíchov.",
  "There'll be a garden and lots of greenery on the roof.",
  "We'll start building in spring.",
  "I'm very happy with it."
 ],
 words:["architect","to build","office","roof","greenery","satisfied"],
 q:[
  ["How long has Mr Dvořák been an architect?",["Třicet let.","Deset let.","Dvacet let."]],
  ["Where is the new project?",["Na Smíchově.","Na Andělu.","Na Vinohradech."]],
  ["What will be on the roof?",["Zahrada.","Kavárna.","Kino."]]
 ]
},
g37:{
 ttr:"I'm staying here",
 scene:"Paní Nováková talks about her flat.",
 lines:[
  "I've lived in Vinohrady for fifty years.",
  "My flat is small, but quiet.",
  "I have a lovely view of the park.",
  "The rent is eight thousand a month.",
  "I don't want to move.",
  "This is my home and I'm staying here!"
 ],
 words:["view","rent","a month","quiet, noisy","to move (house)","to stay"],
 q:[
  ["How long has Paní Nováková lived in Vinohrady?",["Padesát let.","Dvacet let.","Deset let."]],
  ["What is her flat like?",["Malý a tichý.","Velký a hlučný.","Malý a hlučný."]],
  ["How much is the rent?",["Osm tisíc měsíčně.","Dvacet tisíc měsíčně.","Pět tisíc měsíčně."]]
 ]
},
g38:{
 ttr:"My course",
 scene:"Petr talks about his students.",
 lines:[
  "I've been a Czech teacher for ten years.",
  "I have students from Canada, Turkey and England.",
  "All the students have a bit of stage fright.",
  "They make mistakes, but never mind.",
  "I correct the mistakes and we all keep learning.",
  "At the end of the course I'm really glad."
 ],
 words:["student","course","stage fright","mistake","to correct","to be glad"],
 q:[
  ["How long has Petr been a teacher?",["Deset let.","Dvacet let.","Pět let."]],
  ["What do all his students have?",["Trému.","Diplom.","Slovník."]],
  ["How does Petr feel at the end of the course?",["Má velkou radost.","Je nervózní.","Je nemocný."]]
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
 style:"Fast and cheerful; says \"ty\"."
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
 style:"Cheerful and joking; says \"vy\"."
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
