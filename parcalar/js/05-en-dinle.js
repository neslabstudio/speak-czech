/* çeviri en: dinleme (CEVIRI.en.D, anahtar dinlemenin id'si) ve kadro (CEVIRI.en.KADRO). scripts/donustur.rb ile icerik/mufredat.json'dan üretildi; elle düzenleme. */
CEVIRI.en=CEVIRI.en||{};
CEVIRI.en.D={
g1:{
 ttr:"My new neighbour",
 scene:"Paní Nováková is walking Bobík in the evening and talks about herself and her new neighbour.",
 lines:[
  "Hello. My name is Nováková.",
  "I live in Prague, in Vinohrady. I live downstairs.",
  "I'm a teacher.",
  "This is my dog, Bobík. Bobík is a good dog… but he likes rohlíky!",
  "This morning I have a new neighbour. {g:She|He} lives upstairs.",
  "{g:She|He} is an architect and speaks a little Czech. {g:She|He} speaks well!"
 ],
 words:["good day, hello","my name is …","neighbour","new","I live","architect"],
 q:[
  ["What does Bobík like?",["rohlíky","mléko","kávu"]],
  ["What does the new neighbour do?",["Je {g:architektka|architekt}.","Je učitelka.","Je v důchodu."]],
  ["How does the new neighbour speak Czech?",["trochu","vůbec ne","rychle"]]
 ]
},
g2:{
 ttr:"My café",
 scene:"The waiter talks about his café and an unusual customer this morning.",
 lines:[
  "Hello. I'm a waiter. I work in a café in Vinohrady.",
  "This morning there's a {g:lady|gentleman} from Canada here.",
  "{g:She|He} wants coffee with maple syrup! We don't have maple syrup.",
  "{g:She|He} has coffee with milk, no sugar. And medovník.",
  "Medovník is a honey cake. It's excellent – and {g:she|he} likes it!",
  "Tomorrow we'll have coffee with honey. For Canada!"
 ],
 words:["café","coffee","milk","sugar","without","waiter"],
 q:[
  ["Where does the waiter work?",["v kavárně","v potravinách","v ateliéru"]],
  ["What don't they have at the café?",["javorový sirup","káva","voda"]],
  ["What will they have tomorrow?",["káva s medem","čaj zdarma","dort zdarma"]]
 ]
},
g3:{
 ttr:"My shop",
 scene:"Věra, the cashier, talks about her Friday evening.",
 lines:[
  "My name is Věra. I'm at the grocery every day.",
  "A rohlík is four crowns, bread forty.",
  "Today apples are on sale. Only thirty crowns a kilo.",
  "In the evening {A} is here. {g:She|He} has a list from Jakub.",
  "On the list: bread, butter, cheese… and beer, beer, beer! Ha ha.",
  "Three hundred and thirty crowns altogether. {A} pays by card."
 ],
 words:["three","four","thirty","forty","crown","list"],
 q:[
  ["How much is a rohlík?",["čtyři koruny","čtyřicet korun","deset korun"]],
  ["How much is a kilo of apples?",["třicet korun","šedesát korun","padesát korun"]],
  ["How does {A} pay?",["kartou","hotově","neplatí"]]
 ]
},
g4:{
 ttr:"My new flat",
 scene:"{A} talks about the new flat and the first evening among the boxes.",
 lines:[
  "I'm home. This is my new flat in Vinohrady.",
  "Here's the kitchen. It's small. There's the bedroom and the bathroom.",
  "And here's my study! I have a table, a chair, a lamp and books here.",
  "Here's a box, a box, a box…",
  "And the keys? The keys are in the fridge. And the milk is in the box with the books!"
 ],
 words:["flat, apartment","box","lamp","table","chair","fridge"],
 q:[
  ["What is the kitchen like?",["malá","velká","nová"]],
  ["What is in the study?",["stůl, židle, lampa a knihy","postel a skříň","gauč a zrcadlo"]],
  ["What is everywhere?",["krabice","postel","lednice"]]
 ]
},
g5:{
 ttr:"Me and coffee",
 scene:"Tomáš talks about himself and his first morning at the studio.",
 lines:[
  "Hi! I'm Tomáš. I'm an architect and I'm from Ostrava.",
  "Now I'm in Prague, at a studio at Anděl.",
  "Coffee number one, coffee number two, coffee number three…",
  "Today there's a new colleague here. {g:She|He} is from Canada and {g:she|he} is an architect.",
  "And pan Dvořák? Pan Dvořák says: three coffees – yes, four – no!"
 ],
 words:["I","you","you","architecture studio","colleague","Mr, sir"],
 q:[
  ["Where does Tomáš work?",["v ateliéru na Andělu","v kavárně","doma"]],
  ["What does the new colleague do?",["Je {g:architektka|architekt}.","Je číšník.","Je šéf."]],
  ["How many coffees are OK, according to the boss?",["tři – ano, čtyři – ne","pět","jedna"]]
 ]
},
g6:{
 ttr:"Me and the ticket",
 scene:"Jakub talks about the morning he took {A} to the metro.",
 lines:[
  "I'm Jakub. I work from home, but today I'm going by metro.",
  "Thirty minutes costs thirty crowns, ninety minutes forty.",
  "Line A – two stops – Můstek. Change. Line B – three stops – Anděl.",
  "Fourteen, fifteen minutes. {A} has a ticket.",
  "And me? I don't have a ticket! One more – forty crowns."
 ],
 words:["fourteen","fifteen","metro, underground","station, stop","line","ticket"],
 q:[
  ["How is Jakub travelling today?",["metrem","na kole","pěšky"]],
  ["How many stops on line A?",["dvě stanice","tři stanice","deset stanic"]],
  ["What doesn't Jakub have?",["jízdenka","metro","karta"]]
 ]
},
g7:{
 ttr:"Going to Prague",
 scene:"Klára is on the train from Brno to Prague, talking very fast.",
 lines:[
  "Hi! I'm Klára. I live in Brno and I'm a graphic designer.",
  "Today I'm going to Prague by train. Why? Because my brother Jakub is there.",
  "The train is late. Twenty minutes!",
  "Micka doesn't sleep, doesn't eat and doesn't like the train.",
  "I'm a vegetarian. I don't eat meat. And I'm hungry!"
 ],
 words:["how?","why?","because","train","delay","meat"],
 q:[
  ["How is Klára travelling?",["vlakem","metrem","na kole"]],
  ["What doesn't Micka do?",["nespí a nejí","nemluví","neběhá"]],
  ["How does Klára feel?",["Mám hlad!","Je mi zima.","Jsem unavená."]]
 ]
},
g8:{
 ttr:"Me and my bike",
 scene:"Petr talks about his Saturday morning and the \"accident\" at Náplavka.",
 lines:[
  "Hello, I'm Petr. I'm a Czech teacher.",
  "I like cycling. I ride my bike every day – in the rain too.",
  "Today is Saturday and I'm going to Náplavka. There's a market here.",
  "Cheese, honey, sausages… Honey is expensive, but good.",
  "Watch out! There's a {g:woman|man} here and I'm on my bike! Sorry!"
 ],
 words:["market","expensive","good, nice, tasty","bicycle","watch out!","every day"],
 q:[
  ["What does Petr do?",["Je učitel češtiny.","Je architekt.","Je číšník."]],
  ["When does Petr ride his bike?",["každý den – i v dešti","jenom v sobotu","v neděli"]],
  ["What is there at the market?",["sýr, med, klobásy","knihy","kola"]]
 ]
},
g9:{
 ttr:"My workout",
 scene:"Tomáš talks about his day at the gym.",
 lines:[
  "I'm Tomáš. I go to the gym every day.",
  "Weights in the morning: I run for ten minutes, then arms, legs and stomach.",
  "Yoga? Yoga is hard for me. My back…",
  "But today I'm at yoga. At seven. My colleague {A} likes yoga.",
  "And me? I sleep! Ha ha. Yoga is relaxing."
 ],
 words:["gym","weights room","yoga","to go","every day","to run"],
 q:[
  ["How often does Tomáš go to the gym?",["každý den","v sobotu","jednou"]],
  ["What is yoga like for Tomáš?",["těžká","lehká","krásná"]],
  ["What does Tomáš do in yoga?",["spí","běží","pije kafe"]]
 ]
},
g10:{
 ttr:"Ceramics on Saturday",
 scene:"Věra talks about the ceramics workshop she goes to every Saturday.",
 lines:[
  "Every Saturday I do ceramics. The shop is work, ceramics is relaxing.",
  "Today I'm making a mug for my granddaughter. She's five.",
  "The mug is blue and yellow. My granddaughter likes yellow.",
  "{A} is here too. {g:She|He}'s making a bowl – blue, like the Vltava.",
  "It'll be ready in two weeks. Ceramics – that's patience."
 ],
 words:["ceramics","every Saturday","shop","work","relaxation","granddaughter"],
 q:[
  ["What is ceramics for Věra?",["relax","práce","obchod"]],
  ["What colours is the mug?",["modrý a žlutý","červený","bílý"]],
  ["What does ceramics mean, according to Věra?",["trpělivost","rychle","zábava"]]
 ]
},
g11:{
 ttr:"Winter in Canada, autumn in Prague",
 scene:"{A} compares winter in Toronto with autumn in Prague.",
 lines:[
  "I'm from Canada, from Toronto. In Canada the winter is long.",
  "In November it's minus ten in Toronto and it snows a lot.",
  "Here in Prague it's autumn now. It's raining, it's windy and there's fog in the morning.",
  "I run every morning – in the rain too, in the fog too.",
  "I like autumn in Prague. The colours are beautiful."
 ],
 words:["it's windy","fog","minus","autumn","winter; cold","November"],
 q:[
  ["What is the weather like in Toronto in November?",["minus deset a sněží","třicet stupňů","svítí slunce"]],
  ["What season is it in Prague now?",["podzim","zima","léto"]],
  ["When does {A} run?",["každé ráno","v sobotu","večer"]]
 ]
},
g12:{
 ttr:"My first course",
 scene:"{A} talks about the first Czech lesson on Monday evening.",
 lines:[
  "It's Monday and in the evening I have a Czech course.",
  "The teacher is Petr. He's wet again – he rides his bike in the rain too.",
  "In my free time I read, listen to music and go to galleries.",
  "Petr plays the guitar, but he doesn't sing. When he sings, his dog cries!",
  "Homework: this week is culture. A gallery, a concert, the theatre, the cinema."
 ],
 words:["to do","to go","to go, to ride","to listen","to sing","guitar"],
 q:[
  ["When is the course?",["v pondělí večer","v sobotu ráno","ve čtvrtek"]],
  ["Why is Petr wet?",["Jezdí na kole i v dešti.","Je v řece.","Pije vodu."]],
  ["What is on the homework list?",["galerie, koncert, divadlo, kino","posilovna a jóga","keramika"]]
 ]
},
g13:{
 ttr:"At the gallery",
 scene:"Klára talks about the gallery she visited with {A} on Tuesday.",
 lines:[
  "I'm a graphic designer and I like modern art.",
  "Today is Tuesday and I have the day off. I'm at the Veletržní palác.",
  "The big painting is blue, red and yellow. That's Kupka.",
  "The little statue is a cat. A fat cat… like my Micka!",
  "Modern art is interesting. And {A} is my friend now – we say \"ty\"!"
 ],
 words:["art","modern","what is it like? what kind?","big","small","painting, picture"],
 q:[
  ["Why is Klára free today?",["Je úterý a má volno.","Je nemocná.","Je sobota."]],
  ["What does Klára like?",["moderní umění","staré obrazy","balet"]],
  ["How do Klára and {A} talk to each other now?",["tykají si","vykají si","mluví anglicky"]]
 ]
},
g14:{
 ttr:"My family",
 scene:"{A} looks at the photos on the desk and talks about the family.",
 lines:[
  "This is my family. My mum and my dad live in Toronto.",
  "My grandmother is from Prague. Since sixty-eight she has lived in Canada.",
  "At home she always speaks Czech. And my name is from my grandmother.",
  "Our dog Max is with my dad, in Canada.",
  "Tomáš has family in Ostrava. His grandmother bakes the best koláče."
 ],
 words:["family","name","his","the best"],
 q:[
  ["How does the grandmother speak at home?",["vždycky česky","anglicky","málo"]],
  ["What is the dog's name?",["Max","Bobík","Micka"]],
  ["What does Tomáš's grandmother do?",["peče nejlepší koláče","hraje hokej","běhá"]]
 ]
},
g15:{
 ttr:"At the Rudolfinum",
 scene:"Tomáš talks about the concert evening.",
 lines:[
  "Today I'm at the Rudolfinum. The Czech Philharmonic is playing Dvořák.",
  "I'm wearing a jacket. My only jacket!",
  "It's the interval. We're having two waters and four chlebíčky.",
  "The chlebíčky are excellent: ham, eggs, gherkins.",
  "But careful: a symphony has four movements. I clap between the movements…",
  "And the lady next to me is strict. Now I don't clap any more. I promise!"
 ],
 words:["interval, break","to clap","between","movement; sentence","next to","let's have"],
 q:[
  ["What is the Czech Philharmonic playing?",["Dvořáka","Mozarta","pop"]],
  ["How many jackets does Tomáš have?",["jediné sako","dvě saka","žádné sako"]],
  ["What is on the chlebíček?",["šunka, vajíčka, okurky","med","sýr a pivo"]]
 ]
},
g16:{
 ttr:"My day",
 scene:"The boss, pan Dvořák, describes his working day.",
 lines:[
  "I'm Dvořák, head of the studio. I'm here at eight every day.",
  "Work is work. At nine I drink tea – not coffee.",
  "Today at ten we have a meeting with a client. It's half an hour.",
  "{g:Ms|Mr} {A} is always here on time. {g:She|He} runs in the morning – at six!",
  "Tomáš? Tomáš is here at a quarter past nine."
 ],
 words:["at ten","a quarter past nine","half an hour","meeting","client","exactly, on time"],
 q:[
  ["What time does the boss come to the studio?",["v osm","v devět","v deset"]],
  ["What does the boss drink at nine?",["čaj","kafe","vodu"]],
  ["How long is the meeting?",["půl hodiny","hodinu","deset minut"]]
 ]
},
g17:{
 ttr:"The ballet",
 scene:"Jakub talks about the ballet at the National Theatre on Thursday evening.",
 lines:[
  "It's Thursday, five to seven. I'm at the National Theatre.",
  "Tram twenty-two is late again!",
  "The ballet is Swan Lake. Start at seven, interval at eight, end at half past nine.",
  "Two and a half hours! And I'm hungry.",
  "There are chlebíčky in the interval. Phew.",
  "The swans dance… and I sleep. Shh!"
 ],
 words:["five to seven","at eight","half","quarter","hour","beginning, start"],
 q:[
  ["What time is the interval?",["v osm","v sedm","v půl desáté"]],
  ["What is there in the interval?",["chlebíčky","pivo","popcorn"]],
  ["What does Jakub do at the ballet?",["spí","tancuje","zpívá"]]
 ]
},
g18:{
 ttr:"Culture every day",
 scene:"{A} is at the cinema on Friday evening and talks about the week.",
 lines:[
  "It's Friday. I'm at the Lucerna cinema with Jakub.",
  "In the passage there's a horse – upside down! Prague is a bit crazy.",
  "We're watching a Czech film with English subtitles.",
  "Jakub has a beer, I have popcorn.",
  "And tomorrow, on Saturday, the museum. I'm looking forward to it!"
 ],
 words:["cinema","film","subtitles","English","horse","upside down"],
 q:[
  ["What day is it today?",["pátek","sobota","čtvrtek"]],
  ["What does Jakub have?",["pivo","popcorn","čaj"]],
  ["What is on tomorrow?",["muzeum","koncert","kurz"]]
 ]
},
g19:{
 ttr:"My Saturday",
 scene:"Jakub talks about his Saturday.",
 lines:[
  "It's Saturday. I get up at seven, like every day.",
  "I'm making breakfast: bread, butter, jam. {A} is still asleep.",
  "In the morning {A} goes to the museum. I tidy up.",
  "The flat is awful. And the laundry is still in the washing machine!",
  "In the evening I cook. Today svíčková, like my mum's.",
  "And the dishes? {A} washes the dishes. Deal!"
 ],
 words:["to get up","breakfast","bread","jam","to tidy up, to clean","the dishes"],
 q:[
  ["What does Jakub make for breakfast?",["chleba, máslo, marmeláda","kávu a dort","svíčkovou"]],
  ["What does Jakub do while {A} is at the museum?",["Uklízí.","Spí.","Běhá."]],
  ["Where is the laundry?",["v pračce","v kuchyni","v obchodě"]]
 ]
},
g20:{
 ttr:"Me and the stairs",
 scene:"Paní Nováková talks about her day at the museum.",
 lines:[
  "I'm seventy-two years old. But my legs don't hurt!",
  "Today I'm at the National Museum. {A} is here with me.",
  "Here's a whale – twenty-two metres long!",
  "Up there is the dome. A lift? No. I walk!",
  "There's a café downstairs. I'll have tea and a piece of cake. I'm hot."
 ],
 words:["museum","to hurt","foot, leg","whale","long","metre"],
 q:[
  ["How old is Mrs Nováková?",["sedmdesát dva","šedesát","osmdesát"]],
  ["How does she get up to the dome?",["pěšky","výtahem","na kole"]],
  ["What does she have at the café?",["čaj a kousek dortu","pivo","kávu s mlékem"]]
 ]
},
g21:{
 ttr:"The bike and the rain",
 scene:"Petr talks about the Saturday ride to Troja.",
 lines:[
  "I ride my bike every day. Today is Saturday and I'm going to Troja.",
  "First straight on, by the river. Then left, over the bridge, and right into the park.",
  "In Troja there's a château and the zoo.",
  "Today it's sunny. It's a miracle!",
  "But… wait a moment. And now? It's raining. As always! Never mind. Perfect!"
 ],
 words:["to ride, to go","by bike","to","over, across","straight on","bridge"],
 q:[
  ["How do they go first?",["rovně, u řeky","doleva","přes most"]],
  ["What is there in Troja?",["zámek a zoo","kino","muzeum"]],
  ["What is the weather like at the end?",["Prší.","Sněží.","Je krásně."]]
 ]
},
g22:{
 ttr:"I'm ill",
 scene:"{A} is back from the doctor on Monday morning and talks about it.",
 lines:[
  "It's Monday and I feel unwell.",
  "I have a headache, a stomach ache and a sore throat.",
  "At night I have a temperature – thirty-eight and a half. And I'm coughing.",
  "Three days at home, tea with honey and lots of sleep.",
  "And running? No running this week. Not even in the morning! That's hard for me."
 ],
 words:["I feel unwell","I have a sore throat","throat, neck","temperature, fever","at night","to cough"],
 q:[
  ["When is the temperature?",["v noci","ráno","celý den"]],
  ["What should {A} do, according to the doctor?",["tři dny doma, čaj s medem a spát","běhat každé ráno","pracovat"]],
  ["What is hard for {A}?",["žádné běhání","žádný čaj","žádná práce"]]
 ]
},
g23:{
 ttr:"A form and a parcel",
 scene:"{A} talks about a day full of paperwork.",
 lines:[
  "Today I have a form from the foreigners' office. It's difficult.",
  "I need an address, a passport number and a stamp.",
  "Tomorrow I'm going to the office. It's open from eight to five. On Friday it's closed.",
  "And then the post office: I have a parcel from Canada!",
  "Maple syrup from my mum. And pancakes tomorrow!"
 ],
 words:["form","office, authority","address","passport","stamp","from eight to five"],
 q:[
  ["What hours is the office open?",["od osmi do pěti","od deseti do dvou","celý den"]],
  ["What is in the parcel?",["javorový sirup","knihy","kafe"]],
  ["Who is the parcel from?",["od mámy","od Kláry","od pana Dvořáka"]]
 ]
},
g24:{
 ttr:"A party for Mum",
 scene:"Klára talks about the plan for her mother's surprise birthday party.",
 lines:[
  "Hi, I'm Klára. My mum has her birthday next Saturday.",
  "She'll be sixty! We're having a party – a surprise. Mum knows nothing.",
  "The party will be at our place in Brno, in the garden, at three.",
  "Jakub and {A} will come by train from Prague.",
  "{A} will buy flowers. I'll bake a chocolate cake.",
  "And Jakub? Jakub will forget! I'll send him three messages."
 ],
 words:["birthday","she'll be sixty","will be","celebration, party","surprise","knows nothing"],
 q:[
  ["What does Mum know?",["nic","všechno","trochu"]],
  ["How will Jakub and {A} come?",["vlakem","autem","na kole"]],
  ["How many messages will Klára send Jakub?",["tři zprávy","jednu zprávu","deset zpráv"]]
 ]
},
g25:{
 ttr:"The inspector",
 scene:"Tomáš tells what happened to him on the tram.",
 lines:[
  "Today we're going by tram to the building site in Karlín. The tram is full.",
  "I have a paper ticket. But it isn't stamped!",
  "And then – an inspector. Ticket check.",
  "The fine is one thousand five hundred crowns. If I pay now, eight hundred.",
  "Eight hundred crowns! Next week I walk. And coffee? No coffee!"
 ],
 words:["full","ticket inspector","check","paper","to stamp","fine"],
 q:[
  ["What kind of ticket does Tomáš have?",["papírovou jízdenku","jízdenku v aplikaci","žádnou"]],
  ["How much is the fine if he pays at once?",["osm set korun","tisíc pět set korun","sto korun"]],
  ["What will Tomáš do next week?",["Chodí pěšky.","Jezdí autem.","Spí."]]
 ]
},
g26:{
 ttr:"A party for Mum",
 scene:"Klára talks about her mum's birthday party.",
 lines:[
  "On Saturday we had a party. Mum turned sixty.",
  "Mum didn't know anything! I baked a chocolate cake.",
  "There were thirty guests, and everybody sang.",
  "Jakub left the present on the train… Typical Jakub!",
  "But Mum was happy. We danced until night."
 ],
 words:["guest","everybody","typical","happy"],
 q:[
  ["What did Klára bake?",["čokoládový dort","řízky","chleba"]],
  ["How many guests were there?",["třicet hostů","deset hostů","sto hostů"]],
  ["What did Jakub forget?",["dárek ve vlaku","klíče","jízdenku"]]
 ]
},
g27:{
 ttr:"My pub",
 scene:"Tomáš talks about his Friday evening.",
 lines:[
  "Every Friday I'm at the pub. A large beer is fifty-nine crowns.",
  "The waiter draws lines on the beer mat. One line – one beer.",
  "Today there are five lines on the mat. Three are mine!",
  "Today {A} is paying for everything. And {g:she|he} gives a ten per cent tip.",
  "But beer from Ostrava is better. Cheers!"
 ],
 words:["pub","line","beer mat","to give","cheers!","vinegar"],
 q:[
  ["When is Tomáš at the pub?",["každý pátek","každé ráno","v neděli"]],
  ["What does one line mean?",["jedno pivo","jedna koruna","jeden hermelín"]],
  ["How much is the tip?",["deset procent","pět korun","nic"]]
 ]
},
g28:{
 ttr:"A smile",
 scene:"Mr Dvořák talks about the client meeting.",
 lines:[
  "Today at ten we had a meeting with a client.",
  "{g:Ms|Mr} {A} gave the presentation. In Czech!",
  "A garden on the roof, an old factory, new flats… The client was happy.",
  "And me? I smiled. Yes, me!",
  "Tomáš saw it… and drank coffee number five."
 ],
 words:["factory","happy, satisfied"],
 q:[
  ["What time was the meeting?",["v deset","v osm","ve dvě"]],
  ["How was the client?",["spokojená","nervózní","unavená"]],
  ["What did Tomáš do?",["Vypil kafe číslo pět.","Usmál se.","Spal."]]
 ]
},
g29:{
 ttr:"My Prague",
 scene:"Part of {A}'s talk \"Moje Praha\".",
 lines:[
  "My name is {A}. I'm an architect and I've lived in Prague for a month.",
  "Every morning I run in Riegrovy sady. You can see all of Prague from there.",
  "I like the Vltava, the trams and the old houses in Karlín.",
  "My grandmother is from Prague. Now I know why she loves it so much.",
  "Prague is a bit crazy… but it's my new home."
 ],
 words:["home"],
 q:[
  ["Where does {A} run every morning?",["v Riegrových sadech","u Vltavy","v posilovně"]],
  ["What does {A} like?",["Vltavu, tramvaje a staré domy","déšť","hospodu"]],
  ["What is Prague for {A}?",["nový domov","velké město","práce"]]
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
