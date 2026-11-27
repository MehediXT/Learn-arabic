// Madinah Book 1, lesson by lesson.
// words: [arabic, english, bangla, emoji]
// rule: HTML. {{arabic}} becomes a tap-to-hear phrase; {{arabic|g}} colours it (g green, b blue, o orange, p pink).
// ex: example sentences [arabic, english]. build: sentences to put in order. qs: extra quiz questions.
window.BOOK1 = [
{
  id:"b1-1", ar:"هَذَا", title:"This is…", goal:"Point at things near you and ask “What is this?”",
  words:[
    ["بَيْتٌ","house","বাড়ি","🏠"],["مَسْجِدٌ","mosque","মসজিদ","🕌"],["بَابٌ","door","দরজা","🚪"],["كِتَابٌ","book","বই","📖"],
    ["قَلَمٌ","pen","কলম","🖊️"],["مِفْتَاحٌ","key","চাবি","🔑"],["مَكْتَبٌ","desk","টেবিল",""],["سَرِيرٌ","bed","খাট","🛏️"],
    ["كُرْسِيٌّ","chair","চেয়ার","🪑"],["نَجْمٌ","star","তারা","⭐"],["قَمِيصٌ","shirt","জামা","👕"],["طَبِيبٌ","doctor","ডাক্তার","🧑‍⚕️"],
    ["وَلَدٌ","boy","ছেলে","👦"],["طَالِبٌ","student","ছাত্র","🧑‍🎓"],["رَجُلٌ","man","পুরুষ","👨"],["تَاجِرٌ","merchant","ব্যবসায়ী","🧑‍💼"],
    ["مُدَرِّسٌ","teacher","শিক্ষক","👨‍🏫"],["كَلْبٌ","dog","কুকুর","🐕"],["قِطٌّ","cat","বিড়াল","🐈"],["حِمَارٌ","donkey","গাধা","🫏"],
    ["حِصَانٌ","horse","ঘোড়া","🐎"],["جَمَلٌ","camel","উট","🐪"],["دِيكٌ","rooster","মোরগ","🐓"],["مِنْدِيلٌ","handkerchief","রুমাল",""]
  ],
  rule:`<p>{{هَذَا|g}} means <b>this</b>. Use it for something <b>near</b> you (a boy-word).</p>
<p>The two little lines at the end of {{بَيْتٌ}} sound like “<b>un</b>”. They mean <b>a / an</b>: {{بَيْتٌ}} = <i>a house</i>.</p>
<p>Ask with:</p>
<ul><li>{{مَا|b}} = <b>what?</b> for things and animals</li>
<li>{{مَنْ|o}} = <b>who?</b> for people</li>
<li>{{أَ|p}} at the start = <b>is it…?</b> Answer {{نَعَمْ}} (yes) or {{لَا}} (no).</li></ul>`,
  ex:[["هَذَا بَيْتٌ.","This is a house."],["مَا هَذَا؟ هَذَا كِتَابٌ.","What is this? This is a book."],["أَهَذَا قَلَمٌ؟ نَعَمْ، هَذَا قَلَمٌ.","Is this a pen? Yes, this is a pen."],["أَهَذَا بَيْتٌ؟ لَا، هَذَا مَسْجِدٌ.","Is this a house? No, this is a mosque."],["مَنْ هَذَا؟ هَذَا طَبِيبٌ.","Who is this? This is a doctor."]],
  build:[["هَذَا بَيْتٌ","This is a house."],["مَا هَذَا؟","What is this?"],["مَنْ هَذَا؟","Who is this?"],["أَهَذَا قَلَمٌ؟","Is this a pen?"]],
  qs:[
    {q:"You want to ask about a cat 🐈. Which word do you use?", o:["مَا","مَنْ"], a:0, x:"A cat is not a person, so we ask with مَا (what)."},
    {q:"You want to ask about a doctor 🧑‍⚕️. Which word do you use?", o:["مَنْ","مَا"], a:0, x:"A doctor is a person, so we ask with مَنْ (who)."},
    {q:"{{أَهَذَا بَيْتٌ؟}} (the picture is a mosque 🕌)", o:["لَا، هَذَا مَسْجِدٌ","نَعَمْ، هَذَا بَيْتٌ"], a:0, x:"It is not a house, so we say لَا (no)."},
    {q:"What does the ending “un” in {{كِتَابٌ}} mean?", o:["a / an","the","my"], a:0, x:"Tanween (ـٌ) is like “a”: كِتَابٌ = a book."}
  ]
},
{
  id:"b1-2", ar:"ذَلِكَ", title:"That is…", goal:"Talk about things far away and join words with “and”.",
  words:[["إِمَامٌ","imam","ইমাম","🧔"],["لَبَنٌ","milk","দুধ","🥛"],["حَجَرٌ","stone","পাথর","🪨"],["سُكَّرٌ","sugar","চিনি",""],["وَ","and","এবং",""],["ذَلِكَ","that (far)","ওটা",""]],
  rule:`<p>{{ذَلِكَ|g}} means <b>that</b>. Use it for something <b>far</b> away.</p>
<p>Point near: {{هَذَا}}. Point far: {{ذَلِكَ}}.</p>
<p>{{وَ|b}} means <b>and</b>. It is written joined to the next word: {{وَذَلِكَ}}.</p>`,
  ex:[["هَذَا بَيْتٌ وَذَلِكَ مَسْجِدٌ.","This is a house and that is a mosque."],["مَا ذَلِكَ؟ ذَلِكَ نَجْمٌ.","What is that? That is a star."],["أَذَلِكَ حَجَرٌ؟ لَا، ذَلِكَ بَيْتٌ.","Is that a stone? No, that is a house."],["مَنْ ذَلِكَ؟ ذَلِكَ إِمَامٌ.","Who is that? That is an imam."],["هَذَا لَبَنٌ وَذَلِكَ سُكَّرٌ.","This is milk and that is sugar."]],
  build:[["ذَلِكَ نَجْمٌ","That is a star."],["هَذَا لَبَنٌ وَذَلِكَ سُكَّرٌ","This is milk and that is sugar."],["مَنْ ذَلِكَ؟","Who is that?"]],
  qs:[
    {q:"A star is far up in the sky ⭐. What do you say?", o:["ذَلِكَ نَجْمٌ","هَذَا نَجْمٌ"], a:0, x:"The star is far, so we use ذَلِكَ."},
    {q:"The milk is in your hand 🥛. What do you say?", o:["هَذَا لَبَنٌ","ذَلِكَ لَبَنٌ"], a:0, x:"It is near you, so we use هَذَا."},
    {q:"What does {{وَ}} mean?", o:["and","or","in"], a:0}
  ]
},
{
  id:"b1-3", ar:"الْ", title:"The… and describing words", goal:"Say “the” and make your first full sentence: The house is big.",
  words:[
    ["كَبِيرٌ","big","বড়","🐘"],["صَغِيرٌ","small","ছোট","🐭"],["جَدِيدٌ","new","নতুন","✨"],["قَدِيمٌ","old","পুরাতন",""],["جَمِيلٌ","beautiful","সুন্দর","🌸"],
    ["طَوِيلٌ","tall / long","লম্বা","🦒"],["قَصِيرٌ","short","খাটো",""],["قَرِيبٌ","near","কাছে",""],["بَعِيدٌ","far","দূরে",""],["ثَقِيلٌ","heavy","ভারী","🏋️"],
    ["خَفِيفٌ","light (weight)","হালকা","🪶"],["حَارٌّ","hot","গরম","🔥"],["بَارِدٌ","cold","ঠান্ডা","🧊"],["نَظِيفٌ","clean","পরিষ্কার","🧼"],["وَسِخٌ","dirty","নোংরা",""],
    ["غَنِيٌّ","rich","ধনী","💰"],["فَقِيرٌ","poor","গরিব",""],["مَرِيضٌ","sick","অসুস্থ","🤒"],["جَالِسٌ","sitting","বসা","🧘"],["وَاقِفٌ","standing","দাঁড়ানো","🧍"],
    ["حُلْوٌ","sweet","মিষ্টি","🍭"],["مَاءٌ","water","পানি","💧"],["تُفَّاحٌ","apple","আপেল","🍎"],["وَرَقٌ","paper","কাগজ","📄"],["دُكَّانٌ","shop","দোকান","🏪"]
  ],
  rule:`<p>{{الْ|g}} means <b>the</b>. When you add it, the “un” ending goes away: {{بَيْتٌ}} → {{الْبَيْتُ}}.</p>
<p>Never use both together. {{الْبَيْتٌ}} is wrong.</p>
<p><b>Moon letters</b>: you say the “l”: {{الْقَمَرُ}} (al-qamar). <b>Sun letters</b>: the “l” is silent and the next letter is doubled: {{الشَّمْسُ}} (ash-shams).</p>
<p>A <b>full sentence</b> has two parts. The first has {{الْ}} and tells <i>who/what</i> ({{الْبَيْتُ|g}}). The second has no {{الْ}} and tells <i>news</i> about it ({{كَبِيرٌ|b}}).</p>
<p>{{الْبَيْتُ كَبِيرٌ}} = The house is big. You don’t need a word for “is”!</p>`,
  ex:[["الْبَيْتُ كَبِيرٌ.","The house is big."],["الْوَلَدُ جَالِسٌ وَالْمُدَرِّسُ وَاقِفٌ.","The boy is sitting and the teacher is standing."],["الْمَاءُ بَارِدٌ.","The water is cold."],["الْقَلَمُ جَدِيدٌ.","The pen is new."],["التُّفَّاحُ حُلْوٌ.","The apple is sweet."],["الْمَسْجِدُ قَرِيبٌ.","The mosque is near."]],
  build:[["الْبَيْتُ كَبِيرٌ","The house is big."],["الْمَاءُ بَارِدٌ","The water is cold."],["الْوَلَدُ جَالِسٌ","The boy is sitting."]],
  qs:[
    {q:"Which one is correct?", o:["الْكِتَابُ","الْكِتَابٌ"], a:0, x:"الْ and the “un” ending never go together."},
    {q:"In {{الشَّمْسُ}} do you say the “l”?", o:["No, it is a sun letter","Yes, it is a moon letter"], a:0, x:"ش is a sun letter: ash-shams."},
    {q:"“The house is big” in Arabic is…", o:["الْبَيْتُ كَبِيرٌ","بَيْتٌ الْكَبِيرُ","الْكَبِيرُ بَيْتٌ"], a:0},
    {q:"{{الْمَاءُ ___}} (the water is hot 🔥)", o:["حَارٌّ","بَارِدٌ","حُلْوٌ"], a:0}
  ]
},
{
  id:"b1-4", ar:"أَيْنَ؟", title:"Where? In, on, from, to", goal:"Ask “Where is…?” and use the little words in, on, from and to.",
  words:[
    ["أَيْنَ","where?","কোথায়?","❓"],["فِي","in","মধ্যে",""],["عَلَى","on","উপরে",""],["مِنْ","from","থেকে",""],["إِلَى","to","দিকে",""],
    ["غُرْفَةٌ","room","কক্ষ","🚪"],["مَطْبَخٌ","kitchen","রান্নাঘর","🍳"],["حَمَّامٌ","bathroom","গোসলখানা","🛁"],["مِرْحَاضٌ","toilet","শৌচাগার","🚽"],["فَصْلٌ","classroom","শ্রেণিকক্ষ",""],
    ["مَدْرَسَةٌ","school","বিদ্যালয়","🏫"],["جَامِعَةٌ","university","বিশ্ববিদ্যালয়","🎓"],["سُوقٌ","market","বাজার","🛒"],["السَّمَاءُ","the sky","আকাশ","🌤️"],["مُدِيرٌ","headmaster","প্রধান শিক্ষক",""],
    ["هُوَ","he / it","সে (ছেলে)",""],["هِيَ","she / it","সে (মেয়ে)",""],["أَنْتَ","you (boy)","তুমি (ছেলে)",""],["أَنْتِ","you (girl)","তুমি (মেয়ে)",""],["أَنَا","I","আমি",""],
    ["ذَهَبَ","he went","সে গেল","🚶"],["خَرَجَ","he went out","সে বের হলো",""]
  ],
  rule:`<p>{{أَيْنَ|b}} = <b>where?</b></p>
<p>The little words {{فِي}} (in), {{عَلَى}} (on), {{مِنْ}} (from) and {{إِلَى}} (to) pull the end of the next word <b>down</b>. It gets a <b>kasra</b> (i): {{الْبَيْتُ}} → {{فِي الْبَيْتِ|g}}.</p>
<p>Grammar name: the word after them is <b>majroor</b> (pulled down).</p>
<p>Instead of a name you can say {{هُوَ}} (he), {{هِيَ}} (she), {{أَنْتَ}} / {{أَنْتِ}} (you), {{أَنَا}} (I). For things, {{هُوَ}} and {{هِيَ}} mean “it”.</p>
<p>Before {{الْ}}, {{مِنْ}} becomes {{مِنَ}}: {{مِنَ الْبَيْتِ}}.</p>`,
  ex:[["أَيْنَ مُحَمَّدٌ؟ هُوَ فِي الْبَيْتِ.","Where is Muhammad? He is in the house."],["أَيْنَ الْكِتَابُ؟ هُوَ عَلَى الْمَكْتَبِ.","Where is the book? It is on the desk."],["أَيْنَ عَائِشَةُ؟ هِيَ فِي الْغُرْفَةِ.","Where is Aisha? She is in the room."],["ذَهَبَ حَامِدٌ إِلَى الْمَسْجِدِ.","Hamid went to the mosque."],["خَرَجَ مُحَمَّدٌ مِنَ الْفَصْلِ.","Muhammad went out of the classroom."],["مِنْ أَيْنَ أَنْتَ؟ أَنَا مِنَ الْيَابَانِ.","Where are you from? I am from Japan."]],
  build:[["الْكِتَابُ عَلَى الْمَكْتَبِ","The book is on the desk."],["هُوَ فِي الْبَيْتِ","He is in the house."],["ذَهَبَ حَامِدٌ إِلَى الْمَسْجِدِ","Hamid went to the mosque."]],
  qs:[
    {q:"{{الْكِتَابُ عَلَى ___}}", o:["الْمَكْتَبِ","الْمَكْتَبُ","الْمَكْتَبَ"], a:0, x:"After عَلَى the word ends with kasra."},
    {q:"{{أَيْنَ عَائِشَةُ؟ ___ فِي الْغُرْفَةِ.}}", o:["هِيَ","هُوَ","أَنَا"], a:0, x:"Aisha is a girl, so we say هِيَ."},
    {q:"What does {{إِلَى}} mean?", o:["to","from","on"], a:0},
    {q:"“Where are you from?” (to a boy)", o:["مِنْ أَيْنَ أَنْتَ؟","أَيْنَ أَنْتِ؟","مَنْ أَنْتَ؟"], a:0}
  ]
},
{
  id:"b1-5", ar:"كِتَابُ مُحَمَّدٍ", title:"Whose is it? (Muhammad’s book)", goal:"Say who owns something, and say here, there and under.",
  words:[
    ["حَقِيبَةٌ","bag","ব্যাগ","👜"],["سَيَّارَةٌ","car","গাড়ি","🚗"],["مُغْلَقٌ","closed","বন্ধ","🔒"],["بِنْتٌ","girl / daughter","মেয়ে","👧"],["ابْنٌ","son","পুত্র","👦"],
    ["اسْمٌ","name","নাম","🏷️"],["عَمٌّ","uncle (father’s brother)","চাচা",""],["خَالٌ","uncle (mother’s brother)","মামা",""],["رَسُولٌ","messenger","রাসূল / বার্তাবাহক",""],["شَارِعٌ","street","রাস্তা","🛣️"],
    ["الْكَعْبَةُ","the Kaaba","কাবা","🕋"],["هُنَا","here","এখানে","👇"],["هُنَاكَ","there","ওখানে","👉"],["تَحْتَ","under","নিচে","⬇️"],["يَا","O… (calling someone)","হে",""]
  ],
  rule:`<p>To say <b>Muhammad’s book</b>, put the thing first and the owner second: {{كِتَابُ|g}} {{مُحَمَّدٍ|b}}.</p>
<ul><li>The <b>first</b> word (the thing) has <b>no</b> {{الْ}} and <b>no</b> “un”: {{كِتَابُ}}.</li>
<li>The <b>second</b> word (the owner) ends with <b>kasra</b>: {{مُحَمَّدٍ}}, {{الْبَيْتِ}}.</li></ul>
<p>This pair is called <b>idaafa</b>. {{بَابُ الْبَيْتِ}} = the door of the house. {{بَيْتُ اللهِ}} = the House of Allah.</p>
<p>{{تَحْتَ}} (under) also makes the next word end in kasra: {{تَحْتَ السَّرِيرِ}}.</p>
<p>To call someone, say {{يَا}}: {{يَا مُحَمَّدُ!}} (O Muhammad!)</p>`,
  ex:[["هَذَا كِتَابُ مُحَمَّدٍ.","This is Muhammad’s book."],["بَابُ الْبَيْتِ مُغْلَقٌ.","The door of the house is closed."],["أَيْنَ حَقِيبَةُ حَامِدٍ؟ هِيَ هُنَاكَ.","Where is Hamid’s bag? It is there."],["الْقِطُّ تَحْتَ السَّرِيرِ.","The cat is under the bed."],["مُحَمَّدٌ رَسُولُ اللهِ.","Muhammad is the Messenger of Allah."],["يَا عَمِّي!","O my uncle!"]],
  build:[["هَذَا كِتَابُ مُحَمَّدٍ","This is Muhammad’s book."],["الْقِطُّ تَحْتَ السَّرِيرِ","The cat is under the bed."],["بَابُ الْبَيْتِ مُغْلَقٌ","The door of the house is closed."]],
  qs:[
    {q:"“Muhammad’s book” is…", o:["كِتَابُ مُحَمَّدٍ","الْكِتَابُ مُحَمَّدٍ","كِتَابٌ مُحَمَّدٍ"], a:0, x:"The first word of an idaafa has no الْ and no tanween."},
    {q:"{{الْقِطُّ تَحْتَ ___}}", o:["السَّرِيرِ","السَّرِيرُ","سَرِيرٌ"], a:0},
    {q:"How do you call your friend Hamid?", o:["يَا حَامِدُ","هَذَا حَامِدٌ","أَيْنَ حَامِدٌ"], a:0},
    {q:"What does {{هُنَاكَ}} mean?", o:["there","here","under"], a:0}
  ]
},
{
  id:"b1-6", ar:"هَذِهِ", title:"Girl-words: this (هَذِهِ)", goal:"Learn that Arabic words are boy-words or girl-words.",
  words:[
    ["أُمٌّ","mother","মা","👩"],["أَبٌ","father","বাবা","👨"],["سَيَّارَةٌ","car","গাড়ি","🚗"],["دَرَّاجَةٌ","bicycle","সাইকেল","🚲"],["بَقَرَةٌ","cow","গাভী","🐄"],
    ["عَيْنٌ","eye","চোখ","👁️"],["أُذُنٌ","ear","কান","👂"],["يَدٌ","hand","হাত","✋"],["رِجْلٌ","leg / foot","পা","🦵"],["رَأْسٌ","head","মাথা",""],
    ["وَجْهٌ","face","মুখমণ্ডল","🙂"],["فَمٌ","mouth","মুখ","👄"],["أَنْفٌ","nose","নাক","👃"],["نَافِذَةٌ","window","জানালা","🪟"],["مِلْعَقَةٌ","spoon","চামচ","🥄"],
    ["قِدْرٌ","cooking pot","হাঁড়ি","🍲"],["ثَلَّاجَةٌ","fridge","ফ্রিজ",""],["مِكْوَاةٌ","iron (for clothes)","ইস্ত্রি",""],["شَايٌ","tea","চা","🍵"],["قَهْوَةٌ","coffee","কফি","☕"],
    ["فَلَّاحٌ","farmer","কৃষক","🧑‍🌾"],["سَرِيعٌ","fast","দ্রুত","💨"],["الشَّرْقُ","the east","পূর্ব","🌅"],["الْغَرْبُ","the west","পশ্চিম","🌇"]
  ],
  rule:`<p>In Arabic every word is a <b>boy-word</b> or a <b>girl-word</b>.</p>
<p>The letter {{ة|p}} at the end is the <b>girl sign</b> (taa marbuta): {{سَيَّارَةٌ}}, {{بَقَرَةٌ}}.</p>
<p>For girl-words, say {{هَذِهِ|p}} (this) instead of {{هَذَا}}.</p>
<p>Some girl-words have no {{ة}}:</p>
<ul><li>words that are only for females: {{أُمٌّ}}, {{بِنْتٌ}}</li>
<li>body parts that come in pairs: {{عَيْنٌ}}, {{أُذُنٌ}}, {{يَدٌ}}, {{رِجْلٌ}}</li></ul>
<p>{{لِـ}} means <b>for / belongs to</b>. {{لِمَنْ هَذَا؟}} = Whose is this? {{الْحَمْدُ لِلّٰهِ}} = All praise belongs to Allah.</p>`,
  ex:[["هَذِهِ سَيَّارَةٌ وَهَذِهِ دَرَّاجَةٌ.","This is a car and this is a bicycle."],["هَذِهِ عَيْنٌ وَهَذِهِ أُذُنٌ.","This is an eye and this is an ear."],["هَذِهِ بَقَرَةٌ.","This is a cow."],["لِمَنْ هَذَا؟ هَذَا لِيَاسِرٍ.","Whose is this? This belongs to Yasir."],["الْحَمْدُ لِلّٰهِ.","All praise belongs to Allah."]],
  build:[["هَذِهِ سَيَّارَةٌ","This is a car."],["هَذِهِ عَيْنٌ وَهَذِهِ أُذُنٌ","This is an eye and this is an ear."],["لِمَنْ هَذَا؟","Whose is this?"]],
  qs:[
    {q:"{{___ بَقَرَةٌ}} 🐄", o:["هَذِهِ","هَذَا"], a:0, x:"بَقَرَةٌ ends in ة, so it is a girl-word."},
    {q:"{{___ عَيْنٌ}} 👁️", o:["هَذِهِ","هَذَا"], a:0, x:"Body parts that come in pairs are girl-words."},
    {q:"Which one is a girl-word without ة?", o:["يَدٌ","بَابٌ","قَلَمٌ"], a:0},
    {q:"{{___ قَلَمٌ}} 🖊️", o:["هَذَا","هَذِهِ"], a:0}
  ]
},
{
  id:"b1-7", ar:"تِلْكَ", title:"That (girl-word): تِلْكَ", goal:"Point far away at girl-words, and meet the three endings.",
  words:[["دَجَاجَةٌ","hen","মুরগি","🐔"],["بَطَّةٌ","duck","হাঁস","🦆"],["بَيْضَةٌ","egg","ডিম","🥚"],["نَاقَةٌ","she-camel","উটনী","🐪"],["مُمَرِّضَةٌ","nurse","নার্স","👩‍⚕️"],["مُؤَذِّنٌ","muadhdhin (caller to prayer)","মুয়াজ্জিন","📢"],["تِلْكَ","that (girl-word, far)","ওটা (মেয়ে-শব্দ)",""]],
  rule:`<p>Now you have all four pointing words:</p>
<table class="mini"><tr><th></th><th>near</th><th>far</th></tr>
<tr><td>boy-word</td><td>{{هَذَا}}</td><td>{{ذَلِكَ}}</td></tr>
<tr><td>girl-word</td><td>{{هَذِهِ}}</td><td>{{تِلْكَ}}</td></tr></table>
<p><b>Endings are like clothes.</b> A word changes its last vowel for its job:</p>
<ul><li><b>u</b> (damma) for the main word: {{الْبَيْتُ|g}}. Grammar name: <i>marfoo‘</i>.</li>
<li><b>a</b> (fatha) for the word something is done to: {{الْبَيْتَ|b}}. Grammar name: <i>mansoob</i>.</li>
<li><b>i</b> (kasra) after in, on, from and in an idaafa: {{الْبَيْتِ|o}}. Grammar name: <i>majroor</i>.</li></ul>`,
  ex:[["هَذِهِ دَجَاجَةٌ وَتِلْكَ بَطَّةٌ.","This is a hen and that is a duck."],["تِلْكَ نَاقَةٌ.","That is a she-camel."],["مَنْ تِلْكَ؟ تِلْكَ مُمَرِّضَةٌ.","Who is that? That is a nurse."],["هَذَا طَبِيبٌ وَتِلْكَ مُمَرِّضَةٌ.","This is a doctor and that is a nurse."],["أَيْنَ الْبَيْضُ؟ هُوَ فِي الثَّلَّاجَةِ.","Where are the eggs? They are in the fridge."]],
  build:[["تِلْكَ نَاقَةٌ","That is a she-camel."],["هَذِهِ دَجَاجَةٌ وَتِلْكَ بَطَّةٌ","This is a hen and that is a duck."]],
  qs:[
    {q:"A duck far away 🦆. What do you say?", o:["تِلْكَ بَطَّةٌ","هَذِهِ بَطَّةٌ","ذَلِكَ بَطَّةٌ"], a:0},
    {q:"A camel far away 🐪 (boy-word جَمَلٌ)", o:["ذَلِكَ جَمَلٌ","تِلْكَ جَمَلٌ"], a:0},
    {q:"After {{فِي}} the ending is…", o:["kasra (i)","damma (u)","fatha (a)"], a:0}
  ]
},
{
  id:"b1-8", ar:"هَذَا الرَّجُلُ", title:"This man… (pointing + the)", goal:"Tell the difference between “This is a man” and “this man”.",
  words:[["مُسْتَشْفًى","hospital","হাসপাতাল","🏥"],["سِكِّينٌ","knife","ছুরি","🔪"],["مُهَنْدِسٌ","engineer","প্রকৌশলী","👷"],["أُخْتٌ","sister","বোন","👧"],["مَعَ","with","সাথে",""]],
  rule:`<p>{{هَذَا رَجُلٌ}} = This <b>is</b> a man. (a full sentence)</p>
<p>{{هَذَا الرَّجُلُ}} = this man… (not finished yet!) Add news to finish it: {{هَذَا الرَّجُلُ|g}} {{تَاجِرٌ|b}} = This man is a merchant.</p>
<p>So: pointing word + word with {{الْ}} = “this ___”. Then add the news.</p>
<p>Words that end in {{ى}} or {{ـًى}} like {{مُسْتَشْفًى}} never show their ending: {{إِلَى الْمُسْتَشْفَى}}.</p>`,
  ex:[["هَذَا الرَّجُلُ تَاجِرٌ.","This man is a merchant."],["هَذِهِ السَّيَّارَةُ جَدِيدَةٌ.","This car is new."],["ذَلِكَ الْوَلَدُ مَرِيضٌ.","That boy is sick."],["ذَهَبَ حَامِدٌ إِلَى الْمُسْتَشْفَى.","Hamid went to the hospital."],["تِلْكَ الْمُمَرِّضَةُ أُخْتُ الْمُهَنْدِسِ.","That nurse is the engineer’s sister."]],
  build:[["هَذَا الرَّجُلُ تَاجِرٌ","This man is a merchant."],["ذَلِكَ الْوَلَدُ مَرِيضٌ","That boy is sick."]],
  qs:[
    {q:"Which means “This is a book”?", o:["هَذَا كِتَابٌ","هَذَا الْكِتَابُ"], a:0, x:"هَذَا الْكِتَابُ means “this book…” and still needs news."},
    {q:"“This car is new” is…", o:["هَذِهِ السَّيَّارَةُ جَدِيدَةٌ","هَذِهِ سَيَّارَةٌ الْجَدِيدَةُ","هَذَا السَّيَّارَةُ جَدِيدٌ"], a:0},
    {q:"{{ذَهَبَ حَامِدٌ إِلَى ___}} 🏥", o:["الْمُسْتَشْفَى","الْمَسْجِدُ","مُسْتَشْفًى"], a:0}
  ]
},
{
  id:"b1-9", ar:"كِتَابٌ جَدِيدٌ", title:"Describing words (a new book)", goal:"Put a describing word after a noun so they match.",
  words:[
    ["الْعَرَبِيَّةُ","Arabic (language)","আরবি",""],["لُغَةٌ","language","ভাষা","🗣️"],["سَهْلٌ","easy","সহজ","👍"],["صَعْبٌ","difficult","কঠিন",""],["مُجْتَهِدٌ","hard-working","পরিশ্রমী","💪"],
    ["شَهِيرٌ","famous","বিখ্যাত","🌟"],["طَائِرٌ","bird","পাখি","🐦"],["عُصْفُورٌ","sparrow","চড়ুই","🐤"],["مَدِينَةٌ","city","শহর","🏙️"],["مَكْتَبَةٌ","library","লাইব্রেরি","📚"],
    ["مُسْتَوْصَفٌ","clinic","ক্লিনিক",""],["فِنْجَانٌ","cup","পেয়ালা","☕"],["مِرْوَحَةٌ","fan","পাখা",""],["فَاكِهَةٌ","fruit","ফল","🍇"],["وَزِيرٌ","minister","মন্ত্রী",""],
    ["الْيَوْمَ","today","আজ","📅"],["الْآنَ","now","এখন","⏰"],["لِمَاذَا","why?","কেন?","🤔"]
  ],
  rule:`<p>A describing word (adjective) comes <b>after</b> the noun: {{كِتَابٌ|g}} {{جَدِيدٌ|b}} = a new book.</p>
<p>It copies the noun like a shadow:</p>
<ul><li><b>a</b> or <b>the</b>: {{كِتَابٌ جَدِيدٌ}} → {{الْكِتَابُ الْجَدِيدُ}}</li>
<li><b>boy or girl</b>: {{بِنْتٌ صَغِيرَةٌ}} (a small girl)</li>
<li><b>ending</b>: {{فِي بَيْتٍ كَبِيرٍ}} (in a big house)</li></ul>
<p>Careful! {{الْوَلَدُ صَغِيرٌ}} = The boy <b>is</b> small (a sentence). {{الْوَلَدُ الصَّغِيرُ}} = the small boy (a phrase).</p>`,
  ex:[["هَذَا طَالِبٌ مُجْتَهِدٌ.","This is a hard-working student."],["اللُّغَةُ الْعَرَبِيَّةُ سَهْلَةٌ.","The Arabic language is easy."],["الْمَدِينَةُ الْمُنَوَّرَةُ مَدِينَةٌ جَمِيلَةٌ.","Madinah al-Munawwarah is a beautiful city."],["ذَهَبْتُ إِلَى الْمَكْتَبَةِ الْجَدِيدَةِ.","I went to the new library."],["لِمَاذَا ذَهَبَ حَامِدٌ إِلَى الْمُسْتَوْصَفِ؟","Why did Hamid go to the clinic?"]],
  build:[["هَذَا طَالِبٌ مُجْتَهِدٌ","This is a hard-working student."],["اللُّغَةُ الْعَرَبِيَّةُ سَهْلَةٌ","The Arabic language is easy."]],
  qs:[
    {q:"“a hard-working girl student”", o:["طَالِبَةٌ مُجْتَهِدَةٌ","طَالِبَةٌ مُجْتَهِدٌ","الطَّالِبَةُ مُجْتَهِدَةٌ"], a:0, x:"The describing word copies the girl sign ة."},
    {q:"Which means “the small boy”?", o:["الْوَلَدُ الصَّغِيرُ","الْوَلَدُ صَغِيرٌ"], a:0},
    {q:"{{فِي بَيْتٍ ___}}", o:["كَبِيرٍ","كَبِيرٌ","الْكَبِيرِ"], a:0, x:"It copies the kasra and the “a” (no الْ)."}
  ]
},
{
  id:"b1-10", ar:"كِتَابِي", title:"My, your, his, her", goal:"Stick small endings on a word to say who it belongs to.",
  words:[["طِفْلٌ","child","শিশু","👶"],["زَمِيلٌ","classmate","সহপাঠী","🧑‍🤝‍🧑"],["زَوْجٌ","husband","স্বামী",""],["وَاحِدٌ","one","এক","1️⃣"],["شَابٌّ","young man","যুবক",""],["أُحِبُّ","I love","আমি ভালোবাসি","❤️"],["أَخٌ","brother","ভাই","👦"]],
  rule:`<p>Glue a small ending to a word to show who owns it:</p>
<table class="mini"><tr><td>{{كِتَابِي}}</td><td>my book</td><td>ـِي</td></tr>
<tr><td>{{كِتَابُكَ}}</td><td>your book (boy)</td><td>ـكَ</td></tr>
<tr><td>{{كِتَابُكِ}}</td><td>your book (girl)</td><td>ـكِ</td></tr>
<tr><td>{{كِتَابُهُ}}</td><td>his book</td><td>ـهُ</td></tr>
<tr><td>{{كِتَابُهَا}}</td><td>her book</td><td>ـهَا</td></tr></table>
<p>A word with an ending already means “the”, so it never takes {{الْ}}.</p>
<p>{{أَبٌ}} and {{أَخٌ}} are special: {{أَبُوكَ}} (your father), {{أَخُوهُ}} (his brother), but {{أَبِي}} (my father).</p>`,
  ex:[["مَا اسْمُكَ؟ اسْمِي حَامِدٌ.","What is your name? My name is Hamid."],["مَا اسْمُكِ؟ اسْمِي فَاطِمَةُ.","What is your name? (to a girl) My name is Fatima."],["هَذَا قَلَمِي وَذَلِكَ قَلَمُكَ.","This is my pen and that is your pen."],["أَيْنَ أَبُوكَ؟ هُوَ فِي الْمَسْجِدِ.","Where is your father? He is in the mosque."],["أَنَا أُحِبُّ أُمِّي.","I love my mother."],["بَيْتُهَا كَبِيرٌ.","Her house is big."]],
  build:[["مَا اسْمُكَ؟","What is your name?"],["اسْمِي حَامِدٌ","My name is Hamid."],["أَنَا أُحِبُّ أُمِّي","I love my mother."]],
  qs:[
    {q:"“my book”", o:["كِتَابِي","كِتَابُكَ","كِتَابُهُ"], a:0},
    {q:"Ask a girl her name.", o:["مَا اسْمُكِ؟","مَا اسْمُكَ؟","مَا اسْمُهُ؟"], a:0},
    {q:"“her house”", o:["بَيْتُهَا","بَيْتُهُ","الْبَيْتُهَا"], a:0},
    {q:"Which one is wrong?", o:["الْقَلَمِي","قَلَمِي"], a:0, x:"A word with an owner-ending never takes الْ."}
  ]
},
{
  id:"b1-11", ar:"هَؤُلَاءِ", title:"These people, we, they", goal:"Talk about groups of people.",
  words:[["هَؤُلَاءِ","these (people)","এরা",""],["أُولَئِكَ","those (people)","ওরা",""],["نَحْنُ","we","আমরা",""],["هُمْ","they (boys/men)","তারা (পুরুষ)",""],["هُنَّ","they (girls/women)","তারা (নারী)",""],["أَنْتُمْ","you all","তোমরা",""],["مُسْلِمٌ","Muslim","মুসলিম",""],["مُسْلِمُونَ","Muslims","মুসলিমরা",""],["مُدَرِّسُونَ","teachers","শিক্ষকগণ",""],["طَالِبَاتٌ","girl students","ছাত্রীরা",""]],
  rule:`<p>For a group of people use {{هَؤُلَاءِ|g}} (these) and {{أُولَئِكَ|g}} (those).</p>
<p>Many people-words make the plural with an ending:</p>
<ul><li>boys/men: add {{ـُونَ|b}}: {{مُسْلِمٌ}} → {{مُسْلِمُونَ}}, {{مُدَرِّسٌ}} → {{مُدَرِّسُونَ}}</li>
<li>girls/women: change {{ة}} to {{ـَاتٌ|p}}: {{طَالِبَةٌ}} → {{طَالِبَاتٌ}}</li></ul>
<p>After {{فِي}}, {{مِنْ}} and friends, {{ـُونَ}} becomes {{ـِينَ}}: {{مَعَ الْمُسْلِمِينَ}}.</p>`,
  ex:[["هَؤُلَاءِ مُدَرِّسُونَ.","These are teachers."],["أُولَئِكَ مُهَنْدِسُونَ.","Those are engineers."],["هَؤُلَاءِ طَالِبَاتٌ.","These are girl students."],["نَحْنُ مُسْلِمُونَ.","We are Muslims."],["مِنْ أَيْنَ أَنْتُمْ؟ نَحْنُ مِنَ الْهِنْدِ.","Where are you all from? We are from India."]],
  build:[["نَحْنُ مُسْلِمُونَ","We are Muslims."],["هَؤُلَاءِ مُدَرِّسُونَ","These are teachers."]],
  qs:[
    {q:"Plural of {{مُسْلِمٌ}} (men)", o:["مُسْلِمُونَ","مُسْلِمَاتٌ","مُسْلِمَةٌ"], a:0},
    {q:"Plural of {{طَالِبَةٌ}}", o:["طَالِبَاتٌ","طَالِبُونَ","طُلَّابٌ"], a:0},
    {q:"“We are Muslims”", o:["نَحْنُ مُسْلِمُونَ","هُمْ مُسْلِمُونَ","أَنْتُمْ مُسْلِمُونَ"], a:0}
  ]
},
{
  id:"b1-12", ar:"رِجَالٌ", title:"Broken plurals", goal:"Learn plurals that change the inside of the word.",
  words:[
    ["رِجَالٌ","men","পুরুষেরা",""],["أَوْلَادٌ","boys / children","ছেলেরা",""],["آبَاءٌ","fathers","পিতারা",""],["أُمَّهَاتٌ","mothers","মায়েরা",""],["عَالِمٌ","scholar","আলেম",""],
    ["عُلَمَاءُ","scholars","আলেমগণ",""],["وُزَرَاءُ","ministers","মন্ত্রীরা",""],["قَوِيٌّ","strong","শক্তিশালী","💪"],["ضَعِيفٌ","weak","দুর্বল",""],["شَجَرَةٌ","tree","গাছ","🌳"],
    ["دَفْتَرٌ","notebook","খাতা","📓"],["عَمَّةٌ","aunt (father’s sister)","ফুফু",""],["خَالَةٌ","aunt (mother’s sister)","খালা",""],["سَيِّدٌ","sir / Mr.","জনাব",""],["سَيِّدَةٌ","madam / Mrs.","ভদ্রমহিলা",""],
    ["كَيْفَ حَالُكَ؟","How are you?","কেমন আছ?","👋"],["بِخَيْرٍ","fine, well","ভালো","😊"],["بَعْدَ","after","পরে",""]
  ],
  rule:`<p>Many plurals are <b>broken</b>: the word is taken apart and built again in a new shape, like a toy.</p>
<table class="mini"><tr><td>{{رَجُلٌ}}</td><td>→</td><td>{{رِجَالٌ}}</td><td>men</td></tr>
<tr><td>{{وَلَدٌ}}</td><td>→</td><td>{{أَوْلَادٌ}}</td><td>boys</td></tr>
<tr><td>{{كِتَابٌ}}</td><td>→</td><td>{{كُتُبٌ}}</td><td>books</td></tr>
<tr><td>{{عَالِمٌ}}</td><td>→</td><td>{{عُلَمَاءُ}}</td><td>scholars</td></tr>
<tr><td>{{قَوِيٌّ}}</td><td>→</td><td>{{أَقْوِيَاءُ}}</td><td>strong (people)</td></tr></table>
<p>There is no single rule, so always learn a word <b>with its plural</b>, like a pair of shoes.</p>`,
  ex:[["كَيْفَ حَالُكَ؟ بِخَيْرٍ، وَالْحَمْدُ لِلّٰهِ.","How are you? Fine, praise be to Allah."],["هَؤُلَاءِ عُلَمَاءُ.","These are scholars."],["الرِّجَالُ أَقْوِيَاءُ.","The men are strong."],["أَيْنَ الْأَوْلَادُ؟ هُمْ فِي الْمَدْرَسَةِ.","Where are the children? They are at school."]],
  build:[["كَيْفَ حَالُكَ؟","How are you?"],["هَؤُلَاءِ عُلَمَاءُ","These are scholars."]],
  qs:[
    {q:"Plural of {{رَجُلٌ}}", o:["رِجَالٌ","رَجُلُونَ","رَجُلَاتٌ"], a:0},
    {q:"Plural of {{كِتَابٌ}}", o:["كُتُبٌ","كِتَابَاتٌ","أَكْتَابٌ"], a:0},
    {q:"Someone asks {{كَيْفَ حَالُكَ؟}}. You answer…", o:["بِخَيْرٍ، وَالْحَمْدُ لِلّٰهِ","اسْمِي حَامِدٌ","أَنَا مِنَ الْهِنْدِ"], a:0}
  ]
},
{
  id:"b1-13", ar:"طُلَّابٌ جُدُدٌ", title:"Groups of people, described", goal:"Use plural describing words for people.",
  words:[
    ["طُلَّابٌ","students","ছাত্ররা",""],["صَدِيقٌ","friend","বন্ধু","🤝"],["أَصْدِقَاءُ","friends","বন্ধুরা",""],["ضَيْفٌ","guest","মেহমান",""],["ضُيُوفٌ","guests","মেহমানরা",""],
    ["شَيْخٌ","old man / shaykh","বৃদ্ধ / শায়খ","👴"],["نَاسٌ","people","মানুষ","👥"],["نِسَاءٌ","women","নারীরা",""],["زَوْجَةٌ","wife","স্ত্রী",""],["حَاجٌّ","pilgrim","হাজী",""],
    ["حُجَّاجٌ","pilgrims","হাজীগণ",""],["مَلْعَبٌ","playground","খেলার মাঠ","⚽"],["مَطْعَمٌ","restaurant","রেস্তোরাঁ","🍽️"],["قَرْيَةٌ","village","গ্রাম","🏡"],["جُدُدٌ","new (people)","নতুনরা",""]
  ],
  rule:`<p>When the noun is a group of <b>people</b>, the describing word is plural too:</p>
<ul><li>{{طُلَّابٌ جُدُدٌ}} = new students</li>
<li>{{رِجَالٌ طِوَالٌ}} = tall men</li>
<li>{{مُدَرِّسُونَ مُجْتَهِدُونَ}} = hard-working teachers</li></ul>
<p>Owner-endings work on plurals too: {{أَصْدِقَائِي}} = my friends.</p>`,
  ex:[["هَؤُلَاءِ طُلَّابٌ جُدُدٌ.","These are new students."],["أَصْدِقَائِي فِي الْمَلْعَبِ.","My friends are in the playground."],["الْحُجَّاجُ فِي مَكَّةَ.","The pilgrims are in Makkah."],["الضُّيُوفُ فِي الْمَطْعَمِ.","The guests are in the restaurant."]],
  build:[["هَؤُلَاءِ طُلَّابٌ جُدُدٌ","These are new students."],["أَصْدِقَائِي فِي الْمَلْعَبِ","My friends are in the playground."]],
  qs:[
    {q:"“new students”", o:["طُلَّابٌ جُدُدٌ","طُلَّابٌ جَدِيدٌ"], a:0},
    {q:"Plural of {{صَدِيقٌ}}", o:["أَصْدِقَاءُ","صَدِيقُونَ","صُدُقٌ"], a:0}
  ]
},
{
  id:"b1-14", ar:"كِتَابُنَا", title:"Our, your, their + Abu", goal:"Use plural owner-endings and the special words أَبُو and أَخُو.",
  words:[["إِخْوَةٌ","brothers","ভাইয়েরা",""],["حَدِيقَةٌ","garden","বাগান","🌷"],["مَطَارٌ","airport","বিমানবন্দর","🛫"],["كُلِّيَّةٌ","college / faculty","কলেজ / অনুষদ",""],["شَهْرٌ","month","মাস","🗓️"],["دِينٌ","religion","ধর্ম",""],["الْقِبْلَةُ","the qibla","কিবলা","🕋"],["أَهْلًا وَسَهْلًا","welcome!","স্বাগতম!","🤗"],["حَفِيدٌ","grandson","নাতি",""],["شَفَاهُ اللهُ","may Allah heal him","আল্লাহ তাকে সুস্থ করুন",""]],
  rule:`<table class="mini"><tr><td>{{بَيْتُنَا}}</td><td>our house</td><td>ـنَا</td></tr>
<tr><td>{{بَيْتُكُمْ}}</td><td>your house (you all)</td><td>ـكُمْ</td></tr>
<tr><td>{{بَيْتُهُمْ}}</td><td>their house (men)</td><td>ـهُمْ</td></tr>
<tr><td>{{بَيْتُهُنَّ}}</td><td>their house (women)</td><td>ـهُنَّ</td></tr></table>
<p><b>The special words</b> {{أَبٌ}} (father) and {{أَخٌ}} (brother) grow a long vowel when they own something. The vowel shows the ending:</p>
<ul><li>{{أَبُو|g}} for the main word: {{هَذَا أَبُو بَكْرٍ}}</li>
<li>{{أَبَا|b}} when something is done to it</li>
<li>{{أَبِي|o}} after in, on, from: {{مَعَ أَخِيهِ}}</li></ul>`,
  ex:[["أَهْلًا وَسَهْلًا!","Welcome!"],["أَيْنَ أَخُوكَ؟ هُوَ فِي الْمَطَارِ.","Where is your brother? He is at the airport."],["هَذَا بَيْتُنَا وَتِلْكَ حَدِيقَتُنَا.","This is our house and that is our garden."],["مَا دِينُكُمْ؟ دِينُنَا الْإِسْلَامُ.","What is your religion? Our religion is Islam."],["ذَهَبَ حَامِدٌ مَعَ أَبِيهِ.","Hamid went with his father."]],
  build:[["دِينُنَا الْإِسْلَامُ","Our religion is Islam."],["هَذَا بَيْتُنَا","This is our house."]],
  qs:[
    {q:"“our house”", o:["بَيْتُنَا","بَيْتُكُمْ","بَيْتُهُمْ"], a:0},
    {q:"{{ذَهَبَ حَامِدٌ مَعَ ___}} (his father)", o:["أَبِيهِ","أَبُوهُ","أَبَاهُ"], a:0, x:"After مَعَ the word is majroor, so أَبُو becomes أَبِي."}
  ]
},
{
  id:"b1-15", ar:"ذَهَبْتُ", title:"I went, you went (past verbs)", goal:"Say what you and others did.",
  words:[["كَتَبَ","he wrote","সে লিখল","✍️"],["جَلَسَ","he sat","সে বসল","🪑"],["رَجَعَ","he returned","সে ফিরল","↩️"],["دَخَلَ","he entered","সে প্রবেশ করল",""],["فَتَحَ","he opened","সে খুলল",""],["قَرَأَ","he read","সে পড়ল","📖"],["دَرْسٌ","lesson","পাঠ",""],["امْتِحَانٌ","exam","পরীক্ষা","📝"],["أُسْبُوعٌ","week","সপ্তাহ",""],["مَتَى","when?","কখন?","🕐"]],
  rule:`<p>A <b>verb</b> is a doing word. {{ذَهَبَ}} = he went. Change the end to change <b>who</b> did it:</p>
<table class="mini"><tr><td>{{ذَهَبَ}}</td><td>he went</td></tr>
<tr><td>{{ذَهَبْتَ}}</td><td>you (boy) went</td></tr>
<tr><td>{{ذَهَبْتِ}}</td><td>you (girl) went</td></tr>
<tr><td>{{ذَهَبْتُ}}</td><td>I went</td></tr>
<tr><td>{{ذَهَبُوا}}</td><td>they went</td></tr>
<tr><td>{{ذَهَبْتُمْ}}</td><td>you all went</td></tr>
<tr><td>{{ذَهَبْنَا}}</td><td>we went</td></tr></table>
<p>Try every verb in the <b>Verb Machine</b>.</p>`,
  ex:[["أَيْنَ ذَهَبْتَ؟ ذَهَبْتُ إِلَى الْمَكْتَبَةِ.","Where did you go? I went to the library."],["مَتَى رَجَعْتَ مِنَ الْمَدْرَسَةِ؟","When did you return from school?"],["كَتَبْتُ الدَّرْسَ.","I wrote the lesson."],["دَخَلْنَا الْفَصْلَ وَجَلَسْنَا.","We entered the classroom and sat down."],["أَيْنَ ذَهَبُوا؟ ذَهَبُوا إِلَى السُّوقِ.","Where did they go? They went to the market."]],
  build:[["ذَهَبْتُ إِلَى الْمَكْتَبَةِ","I went to the library."],["كَتَبْتُ الدَّرْسَ","I wrote the lesson."]],
  qs:[
    {q:"“I went”", o:["ذَهَبْتُ","ذَهَبْتَ","ذَهَبَ"], a:0},
    {q:"“we sat”", o:["جَلَسْنَا","جَلَسُوا","جَلَسْتُمْ"], a:0},
    {q:"Ask a girl: “Where did you go?”", o:["أَيْنَ ذَهَبْتِ؟","أَيْنَ ذَهَبْتَ؟","أَيْنَ ذَهَبَتْ؟"], a:0}
  ]
},
{
  id:"b1-16", ar:"ذَهَبَتْ", title:"She went (girl verbs)", goal:"Talk about what a girl or woman did.",
  words:[["طَائِرَةٌ","airplane","বিমান","✈️"],["فُنْدُقٌ","hotel","হোটেল","🏨"],["نَهْرٌ","river","নদী","🏞️"],["بَحْرٌ","sea","সমুদ্র","🌊"],["بِالطَّائِرَةِ","by plane","বিমানে",""]],
  rule:`<p>For <b>she</b>, add {{ـَتْ|p}} to the verb: {{ذَهَبَ}} → {{ذَهَبَتْ}} (she went).</p>
<ul><li>{{ذَهَبَتْ آمِنَةُ}} = Amina went.</li>
<li>{{هِيَ رَجَعَتْ}} = She returned.</li></ul>
<p>If the next word starts with {{الْ}}, the sukun becomes kasra so it is easy to say: {{خَرَجَتِ الْبِنْتُ}}.</p>`,
  ex:[["ذَهَبَتْ أُمِّي إِلَى السُّوقِ.","My mother went to the market."],["أَيْنَ آمِنَةُ؟ خَرَجَتْ.","Where is Amina? She went out."],["سَافَرْنَا بِالطَّائِرَةِ.","We travelled by plane."],["الْفُنْدُقُ قَرِيبٌ مِنَ الْبَحْرِ.","The hotel is near the sea."]],
  build:[["ذَهَبَتْ أُمِّي إِلَى السُّوقِ","My mother went to the market."],["الْفُنْدُقُ قَرِيبٌ مِنَ الْبَحْرِ","The hotel is near the sea."]],
  qs:[
    {q:"“Fatima went out”", o:["خَرَجَتْ فَاطِمَةُ","خَرَجَ فَاطِمَةُ","خَرَجْتُ فَاطِمَةُ"], a:0},
    {q:"{{ذَهَبَتْ}} means…", o:["she went","you went","I went"], a:0}
  ]
},
{
  id:"b1-17", ar:"كِتَابُ مُحَمَّدٍ هَذَا", title:"This book of Muhammad’s", goal:"Point at something that already has an owner.",
  words:[["رَخِيصٌ","cheap","সস্তা","🏷️"],["غَالٍ","expensive","দামি","💎"],["شَرِكَةٌ","company","কোম্পানি","🏢"],["مُدِيرُ الشَّرِكَةِ","company director","কোম্পানির পরিচালক",""],["قُمْصَانٌ","shirts","জামাগুলো","👕"]],
  rule:`<p>In an idaafa nothing can come between the two words. So the pointing word goes <b>after</b> the pair:</p>
<p>{{كِتَابُ مُحَمَّدٍ|g}} {{هَذَا|b}} = this book of Muhammad’s.</p>
<p>Compare:</p>
<ul><li>{{هَذَا كِتَابُ مُحَمَّدٍ}} = <b>This is</b> Muhammad’s book.</li>
<li>{{كِتَابُ مُحَمَّدٍ هَذَا جَدِيدٌ}} = This book of Muhammad’s <b>is new</b>.</li></ul>`,
  ex:[["هَذَا قَمِيصُ حَامِدٍ.","This is Hamid’s shirt."],["قَمِيصُ حَامِدٍ هَذَا رَخِيصٌ.","This shirt of Hamid’s is cheap."],["سَيَّارَةُ الْمُدِيرِ تِلْكَ جَدِيدَةٌ.","That car of the headmaster’s is new."],["مُدِيرُ الشَّرِكَةِ فِي مَكْتَبِهِ.","The company director is in his office."]],
  build:[["قَمِيصُ حَامِدٍ هَذَا رَخِيصٌ","This shirt of Hamid’s is cheap."]],
  qs:[
    {q:"“This book of Muhammad’s is new”", o:["كِتَابُ مُحَمَّدٍ هَذَا جَدِيدٌ","هَذَا كِتَابُ مُحَمَّدٍ جَدِيدٌ","هَذَا الْكِتَابُ مُحَمَّدٍ جَدِيدٌ"], a:0}
  ]
},
{
  id:"b1-18", ar:"كَمْ؟", title:"Numbers 1–10 and “how many?”", goal:"Count things and ask “how many?”",
  words:[["وَاحِدٌ","one (١)","এক","1️⃣"],["اثْنَانِ","two (٢)","দুই","2️⃣"],["ثَلَاثَةٌ","three (٣)","তিন","3️⃣"],["أَرْبَعَةٌ","four (٤)","চার","4️⃣"],["خَمْسَةٌ","five (٥)","পাঁচ","5️⃣"],["سِتَّةٌ","six (٦)","ছয়","6️⃣"],["سَبْعَةٌ","seven (٧)","সাত","7️⃣"],["ثَمَانِيَةٌ","eight (٨)","আট","8️⃣"],["تِسْعَةٌ","nine (٩)","নয়","9️⃣"],["عَشَرَةٌ","ten (١٠)","দশ","🔟"],["كَمْ","how many?","কতগুলো?","🔢"],["سَنَةٌ","year","বছর",""],["رَكْعَةٌ","rak‘ah (unit of prayer)","রাকাত",""],["عِيدٌ","Eid, festival","ঈদ","🎉"],["سَبُّورَةٌ","board","বোর্ড",""]],
  rule:`<p>{{كَمْ|b}} = how many? The word after it is <b>one thing</b> with a fatha ending: {{كَمْ كِتَابًا؟}} (how many books?)</p>
<p>Arabic numbers: ١ ٢ ٣ ٤ ٥ ٦ ٧ ٨ ٩ ١٠</p>
<p>A fun surprise: numbers <b>3 to 10</b> do the opposite of their noun. Boy-word noun → number with {{ة}}: {{ثَلَاثَةُ أَوْلَادٍ}}. Girl-word noun → number without {{ة}}: {{ثَلَاثُ بَنَاتٍ}}.</p>`,
  ex:[["كَمْ أَخًا لَكَ؟ لِي ثَلَاثَةُ إِخْوَةٍ.","How many brothers do you have? I have three brothers."],["كَمْ رَكْعَةً فِي صَلَاةِ الْمَغْرِبِ؟ ثَلَاثُ رَكَعَاتٍ.","How many rak‘ahs in the Maghrib prayer? Three."],["فِي الْفَصْلِ عَشَرَةُ طُلَّابٍ.","There are ten students in the class."],["كَمْ عُمُرُكَ؟","How old are you?"]],
  build:[["كَمْ كِتَابًا عِنْدَكَ؟","How many books do you have?"]],
  qs:[
    {q:"{{كَمْ ___ ؟}} (how many books?)", o:["كِتَابًا","كُتُبٌ","كِتَابٌ"], a:0},
    {q:"What number is ٧?", o:["seven","six","eight"], a:0},
    {q:"“three boys”", o:["ثَلَاثَةُ أَوْلَادٍ","ثَلَاثُ أَوْلَادٍ"], a:0, x:"وَلَدٌ is a boy-word, so the number takes ة."}
  ]
},
{
  id:"b1-19", ar:"بِكَمْ؟", title:"How much? All, half, price", goal:"Go shopping: ask the price and say “all” and “half”.",
  words:[["بِكَمْ","for how much?","কত দামে?","💰"],["ثَمَنٌ","price","দাম",""],["كُلٌّ","all, every","সব, প্রত্যেক",""],["نِصْفٌ","half","অর্ধেক","🌗"],["حَافِلَةٌ","bus","বাস","🚌"],["رَاكِبٌ","passenger","যাত্রী",""],["بَلَدٌ","country","দেশ",""],["جَيْبٌ","pocket","পকেট",""],["سُؤَالٌ","question","প্রশ্ন","❓"],["شُكْرًا","thank you","ধন্যবাদ","🙏"],["مُخْتَلِفٌ","different","ভিন্ন",""],["رِيَالٌ","riyal (money)","রিয়াল",""]],
  rule:`<p>{{بِكَمْ|b}} = for how much? {{بِكَمْ هَذَا؟}} = How much is this?</p>
<p>{{كُلُّ|g}} + one thing = every: {{كُلُّ طَالِبٍ}} (every student).</p>
<p>{{كُلُّ|g}} + a group = all of: {{كُلُّ الطُّلَّابِ}} (all the students), {{كُلُّهُمْ}} (all of them), {{كُلُّنَا}} (all of us).</p>`,
  ex:[["بِكَمْ هَذَا الْقَمِيصُ؟ بِعَشَرَةِ رِيَالَاتٍ.","How much is this shirt? Ten riyals."],["الرُّكَّابُ كُلُّهُمْ فِي الْحَافِلَةِ.","All the passengers are on the bus."],["كُلُّنَا مُسْلِمُونَ.","All of us are Muslims."],["عِنْدِي سُؤَالٌ.","I have a question."],["شُكْرًا يَا أُسْتَاذُ.","Thank you, teacher."]],
  build:[["بِكَمْ هَذَا الْقَمِيصُ؟","How much is this shirt?"],["كُلُّنَا مُسْلِمُونَ","All of us are Muslims."]],
  qs:[
    {q:"You want to know the price. You say…", o:["بِكَمْ هَذَا؟","كَمْ عُمُرُكَ؟","مَا هَذَا؟"], a:0},
    {q:"“all of us”", o:["كُلُّنَا","كُلُّهُمْ","كُلُّكُمْ"], a:0}
  ]
},
{
  id:"b1-20", ar:"هَذِهِ كُتُبٌ", title:"Plurals of things", goal:"Learn that a plural of things is treated like “she”.",
  words:[["حَرْفٌ","letter (of the alphabet)","অক্ষর","🔤"],["حُرُوفٌ","letters","অক্ষরগুলো",""],["كَلِمَةٌ","word","শব্দ",""],["كَلِمَاتٌ","words","শব্দগুলো",""],["دُرُوسٌ","lessons","পাঠগুলো",""],["غُرَفٌ","rooms","কক্ষগুলো",""],["مَجَلَّةٌ","magazine","পত্রিকা","📰"],["أَعْمَامٌ","uncles","চাচারা",""]],
  rule:`<p>When there are many <b>things</b> (not people), Arabic treats them like <b>one girl</b>:</p>
<ul><li>use {{هَذِهِ}} and {{تِلْكَ}}: {{هَذِهِ كُتُبٌ}} = These are books.</li>
<li>use a girl describing word: {{الدُّرُوسُ سَهْلَةٌ}} = The lessons are easy.</li>
<li>use {{هِيَ}}: {{أَيْنَ الْكُتُبُ؟ هِيَ عَلَى الْمَكْتَبِ}}.</li></ul>
<p>For people we still use {{هَؤُلَاءِ}} and {{هُمْ}}.</p>`,
  ex:[["هَذِهِ كُتُبٌ جَدِيدَةٌ.","These are new books."],["الدُّرُوسُ سَهْلَةٌ.","The lessons are easy."],["تِلْكَ غُرَفٌ كَبِيرَةٌ.","Those are big rooms."],["كَمْ حَرْفًا فِي هَذِهِ الْكَلِمَةِ؟","How many letters are in this word?"]],
  build:[["هَذِهِ كُتُبٌ جَدِيدَةٌ","These are new books."],["الدُّرُوسُ سَهْلَةٌ","The lessons are easy."]],
  qs:[
    {q:"{{___ كُتُبٌ}} (these are books)", o:["هَذِهِ","هَؤُلَاءِ","هَذَا"], a:0, x:"Books are things, so the plural is treated like one girl."},
    {q:"{{الدُّرُوسُ ___}}", o:["سَهْلَةٌ","سَهْلٌ","سَهْلُونَ"], a:0}
  ]
},
{
  id:"b1-21", ar:"نُحِبُّهُ", title:"We love him (doing words + who)", goal:"Say “I love it”, “we love him” and ask about colours.",
  words:[["أُحِبُّ","I love","আমি ভালোবাসি","❤️"],["نُحِبُّ","we love","আমরা ভালোবাসি",""],["لَوْنٌ","colour","রং","🎨"],["أَلْوَانٌ","colours","রংগুলো",""],["وَاسِعٌ","wide, spacious","প্রশস্ত",""],["أَنَّ","that","যে",""]],
  rule:`<p>Glue the owner-endings to a <b>verb</b> and they mean <i>him, her, you, me</i>:</p>
<ul><li>{{أُحِبُّهُ}} = I love him / it</li>
<li>{{نُحِبُّكَ}} = we love you</li>
<li>{{يُحِبُّنِي}} = he loves me (with a verb, “me” is {{ـنِي|p}})</li></ul>
<p>{{مَا لَوْنُ…؟}} = What colour is…?</p>`,
  ex:[["نُحِبُّ اللهَ وَرَسُولَهُ.","We love Allah and His Messenger."],["أُحِبُّ أُمِّي وَأَبِي.","I love my mother and my father."],["مَا لَوْنُ سَيَّارَتِكَ؟","What colour is your car?"],["الْبَيْتُ وَاسِعٌ.","The house is spacious."]],
  build:[["نُحِبُّ اللهَ وَرَسُولَهُ","We love Allah and His Messenger."]],
  qs:[
    {q:"“I love him”", o:["أُحِبُّهُ","أُحِبُّكَ","نُحِبُّهُ"], a:0},
    {q:"“What colour is your car?”", o:["مَا لَوْنُ سَيَّارَتِكَ؟","بِكَمْ سَيَّارَتُكَ؟","أَيْنَ سَيَّارَتُكَ؟"], a:0}
  ]
},
{
  id:"b1-22", ar:"أَحْمَرُ", title:"Colours", goal:"Name colours, for boy-words and girl-words.",
  words:[["أَحْمَرُ","red","লাল","🔴"],["أَزْرَقُ","blue","নীল","🔵"],["أَخْضَرُ","green","সবুজ","🟢"],["أَصْفَرُ","yellow","হলুদ","🟡"],["أَبْيَضُ","white","সাদা","⚪"],["أَسْوَدُ","black","কালো","⚫"],["قَالَ","he said","সে বলল","💬"],["قَالَتْ","she said","সে (মেয়ে) বলল",""],["مَفَاتِيحُ","keys","চাবিগুলো",""],["دَقِيقَةٌ","minute","মিনিট","⏱️"]],
  rule:`<p>Colours have a boy shape and a girl shape:</p>
<table class="mini"><tr><th>boy-word</th><th>girl-word</th><th></th></tr>
<tr><td>{{أَحْمَرُ}}</td><td>{{حَمْرَاءُ}}</td><td>red</td></tr>
<tr><td>{{أَزْرَقُ}}</td><td>{{زَرْقَاءُ}}</td><td>blue</td></tr>
<tr><td>{{أَخْضَرُ}}</td><td>{{خَضْرَاءُ}}</td><td>green</td></tr>
<tr><td>{{أَصْفَرُ}}</td><td>{{صَفْرَاءُ}}</td><td>yellow</td></tr>
<tr><td>{{أَبْيَضُ}}</td><td>{{بَيْضَاءُ}}</td><td>white</td></tr>
<tr><td>{{أَسْوَدُ}}</td><td>{{سَوْدَاءُ}}</td><td>black</td></tr></table>
<p>Colour words never take the “un” ending: {{قَلَمٌ أَحْمَرُ}} (a red pen).</p>`,
  ex:[["هَذَا قَلَمٌ أَحْمَرُ.","This is a red pen."],["السَّيَّارَةُ بَيْضَاءُ.","The car is white."],["لَوْنُ السَّمَاءِ أَزْرَقُ.","The colour of the sky is blue."],["الشَّجَرَةُ خَضْرَاءُ.","The tree is green."],["قَالَ الْمُدَرِّسُ: اجْلِسْ.","The teacher said: Sit down."]],
  build:[["السَّيَّارَةُ بَيْضَاءُ","The car is white."],["هَذَا قَلَمٌ أَحْمَرُ","This is a red pen."]],
  qs:[
    {q:"{{الشَّجَرَةُ ___}} 🟢", o:["خَضْرَاءُ","أَخْضَرُ","خَضْرَاءٌ"], a:0, x:"شَجَرَةٌ is a girl-word, so we use the girl shape."},
    {q:"{{أَزْرَقُ}} is…", o:["blue","green","yellow"], a:0},
    {q:"“a white car”", o:["سَيَّارَةٌ بَيْضَاءُ","سَيَّارَةٌ أَبْيَضُ"], a:0}
  ]
},
{
  id:"b1-23", ar:"كِتَابَانِ", title:"Two of something (the dual)", goal:"Say “two books”, “these two” and finish Book 1!",
  words:[["كِتَابَانِ","two books","দুটি বই","📚"],["بِنْتَانِ","two girls","দুটি মেয়ে",""],["هَذَانِ","these two (boys)","এই দুজন (ছেলে)",""],["هَاتَانِ","these two (girls)","এই দুজন (মেয়ে)",""],["عَيْنَانِ","two eyes","দুই চোখ","👀"],["يَدَانِ","two hands","দুই হাত","🙌"]],
  rule:`<p>Arabic has a special form for <b>two</b>. Add {{ـَانِ|g}}: {{كِتَابٌ}} → {{كِتَابَانِ}} (two books).</p>
<p>After in, on, from, or when something is done to it, use {{ـَيْنِ|o}}: {{فِي كِتَابَيْنِ}}.</p>
<p>Girl-words keep their {{ة}} as a normal {{ت}}: {{سَيَّارَةٌ}} → {{سَيَّارَتَانِ}}.</p>
<p>Pointing at two: {{هَذَانِ}} (boys) and {{هَاتَانِ}} (girls).</p>
<p class="win">Mabrook! You have reached the end of Book 1. 🎉</p>`,
  ex:[["هَذَانِ كِتَابَانِ.","These are two books."],["هَاتَانِ بِنْتَانِ.","These are two girls."],["لِي عَيْنَانِ وَأُذُنَانِ.","I have two eyes and two ears."],["فِي الْبَيْتِ سَيَّارَتَانِ.","There are two cars at the house."]],
  build:[["هَذَانِ كِتَابَانِ","These are two books."],["هَاتَانِ بِنْتَانِ","These are two girls."]],
  qs:[
    {q:"“two pens”", o:["قَلَمَانِ","أَقْلَامٌ","قَلَمٌ"], a:0},
    {q:"“these two girls”", o:["هَاتَانِ بِنْتَانِ","هَذَانِ بِنْتَانِ"], a:0},
    {q:"{{سَيَّارَةٌ}} → two cars", o:["سَيَّارَتَانِ","سَيَّارَةَانِ","سَيَّارَاتٌ"], a:0}
  ]
}
];
