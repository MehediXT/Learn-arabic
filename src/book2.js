// Madinah Book 2: the main grammar topics, in the order the book teaches them.
window.BOOK2 = [
{
  id:"b2-1", ar:"إِنَّ", title:"Inna: “Truly…”", goal:"Use إِنَّ to make a sentence strong and sure.",
  words:[["إِنَّ","truly, indeed","নিশ্চয়ই",""],["أَنَّ","that","যে",""],["غَفُورٌ","Forgiving","ক্ষমাশীল",""],["رَحِيمٌ","Merciful","দয়ালু",""],["عُسْرٌ","hardship","কষ্ট",""],["يُسْرٌ","ease","স্বস্তি",""],["عَلِمْتُ","I learned / I knew","আমি জানলাম",""],["قَالَ","he said","সে বলল",""]],
  rule:`<p>{{إِنَّ|g}} means <b>truly / surely</b>. It comes at the start of a sentence (or after {{قَالَ}}).</p>
<p>It has a power: the <b>first noun</b> changes its ending to <b>fatha</b>. The news keeps its damma.</p>
<p>{{اللهُ غَفُورٌ}} → {{إِنَّ اللهَ غَفُورٌ}}</p>
<p>In the middle of a sentence, after a verb like {{عَلِمْتُ}}, use {{أَنَّ|b}}: {{عَلِمْتُ أَنَّ خَالِدًا مَرِيضٌ}}.</p>
<p>With pronouns: {{إِنَّهُ}} (truly he), {{إِنِّي}} (truly I), {{إِنَّنَا}} (truly we).</p>`,
  ex:[["إِنَّ اللهَ غَفُورٌ رَحِيمٌ.","Truly Allah is Forgiving, Merciful. (2:173)"],["إِنَّ مَعَ الْعُسْرِ يُسْرًا.","Truly with hardship comes ease. (94:6)"],["إِنَّ اللهَ مَعَ الصَّابِرِينَ.","Truly Allah is with the patient. (2:153)"],["عَلِمْتُ أَنَّ خَالِدًا مَرِيضٌ.","I learned that Khalid is ill."],["قَالَتْ أُمِّي: إِنَّكَ مُجْتَهِدٌ.","My mother said: You are truly hard-working."]],
  build:[["إِنَّ اللهَ غَفُورٌ رَحِيمٌ","Truly Allah is Forgiving, Merciful."]],
  qs:[
    {q:"{{إِنَّ ___ فِي الْفَصْلِ}} (the teacher)", o:["الْمُدَرِّسَ","الْمُدَرِّسُ","الْمُدَرِّسِ"], a:0, x:"إِنَّ gives its noun a fatha."},
    {q:"{{عَلِمْتُ ___ الْمُدِيرَ فِي مَكْتَبِهِ}}", o:["أَنَّ","إِنَّ"], a:0, x:"After a verb in the middle of a sentence we use أَنَّ."}
  ]
},
{
  id:"b2-2", ar:"لَكِنَّ وَكَأَنَّ", title:"Inna’s sisters: but, as if, I wish, maybe", goal:"Use لَكِنَّ, كَأَنَّ, لَيْتَ, لَعَلَّ and لِأَنَّ.",
  words:[["لَكِنَّ","but","কিন্তু",""],["كَأَنَّ","as if","যেন",""],["لَيْتَ","I wish","হায়! যদি",""],["لَعَلَّ","perhaps, I hope","হয়তো",""],["لِأَنَّ","because","কারণ",""],["كَسْلَانُ","lazy","অলস","😴"],["شَبَابٌ","youth","যৌবন",""],["لَاعِبٌ","player","খেলোয়াড়","⚽"]],
  rule:`<p>These five work just like {{إِنَّ}}: their noun takes a <b>fatha</b>.</p>
<ul><li>{{لَكِنَّ}} = but</li><li>{{كَأَنَّ}} = as if, it looks like</li>
<li>{{لَيْتَ}} = I wish (for something hard or impossible)</li>
<li>{{لَعَلَّ}} = perhaps, I hope</li><li>{{لِأَنَّ}} = because ({{لِـ}} + {{أَنَّ}})</li></ul>`,
  ex:[["مُحَمَّدٌ مُجْتَهِدٌ لَكِنَّ حَامِدًا كَسْلَانُ.","Muhammad is hard-working but Hamid is lazy."],["كَأَنَّكَ مِنَ الْيَابَانِ.","It is as if you are from Japan."],["لَيْتَ الشَّبَابَ يَعُودُ.","I wish youth would return!"],["لَعَلَّ الْمُدَرِّسَ فِي غُرْفَتِهِ.","Perhaps the teacher is in his room."],["رَجَعَ حَامِدٌ مِنَ الْمَدْرَسَةِ لِأَنَّهُ مَرِيضٌ.","Hamid came back from school because he is ill."]],
  build:[["لَعَلَّ الْمُدَرِّسَ فِي غُرْفَتِهِ","Perhaps the teacher is in his room."]],
  qs:[
    {q:"Which one means “because”?", o:["لِأَنَّ","لَكِنَّ","لَيْتَ"], a:0},
    {q:"{{الْبَيْتُ صَغِيرٌ لَكِنَّ ___ كَبِيرَةٌ}} (the garden)", o:["الْحَدِيقَةَ","الْحَدِيقَةُ","الْحَدِيقَةِ"], a:0}
  ]
},
{
  id:"b2-3", ar:"ذُو عِلْمٍ", title:"Owner of…, or, hundred and thousand", goal:"Use ذُو / ذَاتُ, tell أَمْ from أَوْ, and count to a thousand.",
  words:[["ذُو","owner of (boy)","অধিকারী (পুরুষ)",""],["ذَاتُ","owner of (girl)","অধিকারিণী",""],["أَمْ","or (in a question)","নাকি",""],["أَوْ","or","অথবা",""],["مِائَةٌ","hundred","একশ","💯"],["أَلْفٌ","thousand","এক হাজার",""],["قَامُوسٌ","dictionary","অভিধান","📕"],["ذَكِيٌّ","clever","বুদ্ধিমান","🧠"],["صَفْحَةٌ","page","পৃষ্ঠা","📄"],["مُتَزَوِّجٌ","married","বিবাহিত","💍"]],
  rule:`<p>{{ذُو|g}} = <b>having / owner of</b>. The next word is always majroor (kasra): {{ذُو عِلْمٍ}} = knowledgeable. For a girl: {{ذَاتُ عِلْمٍ}}.</p>
<p>Two kinds of “or”:</p><ul><li>{{أَمْ|b}} inside a question: {{أَأَنْتَ مِنَ الْهِنْدِ أَمْ مِنْ بَاكِسْتَانَ؟}}</li><li>{{أَوْ|o}} everywhere else: {{خُذْ هَذَا أَوْ ذَاكَ}}</li></ul>
<p>{{مِائَةٌ}} and {{أَلْفٌ}} are followed by one thing in kasra: {{مِائَةُ رَجُلٍ}}, {{أَلْفُ امْرَأَةٍ}}. The alif in {{مِائَة}} is written but not said.</p>`,
  ex:[["إِنَّ اللهَ هُوَ الرَّزَّاقُ ذُو الْقُوَّةِ الْمَتِينُ.","Truly Allah is the Provider, Possessor of strength. (51:58)"],["هَذِهِ الطَّالِبَةُ ذَاتُ عِلْمٍ.","This student is knowledgeable."],["أَأَنْتَ مِنَ الْهِنْدِ أَمْ مِنْ بَاكِسْتَانَ؟","Are you from India or Pakistan?"],["خُذْ هَذَا أَوْ ذَاكَ.","Take this or that."],["بِكَمْ هَذَا الْقَامُوسُ؟ بِمِائَةِ رُوبِيَّةٍ.","How much is this dictionary? A hundred rupees."]],
  build:[["خُذْ هَذَا أَوْ ذَاكَ","Take this or that."]],
  qs:[
    {q:"In a question we say…", o:["أَمْ","أَوْ"], a:0},
    {q:"{{هَذَا رَجُلٌ ذُو ___}} (wealth)", o:["مَالٍ","مَالٌ","مَالًا"], a:0}
  ]
},
{
  id:"b2-4", ar:"مَا وَلَا وَسَ", title:"Not, will, and “is not”", goal:"Say “I didn’t”, “I don’t”, “I will” and “it is not”.",
  words:[["مَا","did not (past)","না (অতীত)",""],["لَا","does not (present)","না (বর্তমান)",""],["سَـ / سَوْفَ","will","করবে",""],["لَيْسَ","is not","নয়",""],["بَلَى","yes (to a “not” question)","হ্যাঁ, অবশ্যই",""],["مَتْحَفٌ","museum","জাদুঘর","🏛️"],["غَدًا","tomorrow","আগামীকাল",""],["أَمْسِ","yesterday","গতকাল",""],["لَا بَأْسَ","no problem","কোনো সমস্যা নেই","👌"]],
  rule:`<ul><li>Past “not”: {{مَا|g}} + past verb: {{مَا ذَهَبْتُ}} = I did not go.</li>
<li>Present “not”: {{لَا|b}} + present verb: {{لَا أَذْهَبُ}} = I don’t go.</li>
<li>Future: {{سَـ|o}} or {{سَوْفَ}} + present verb: {{سَأَذْهَبُ}} = I will go.</li></ul>
<p>{{لَيْسَ|p}} = <b>is not</b>. Its news takes a <b>fatha</b>: {{لَيْسَ الطَّالِبُ مَرِيضًا}}. You can also say {{لَيْسَ الطَّالِبُ بِمَرِيضٍ}} with {{بِـ}}.</p>`,
  ex:[["مَا ذَهَبْتُ إِلَى الْمَتْحَفِ.","I did not go to the museum."],["لَا أَذْهَبُ إِلَى الْمَتْحَفِ.","I am not going to the museum."],["سَأَذْهَبُ غَدًا إِنْ شَاءَ اللهُ.","I will go tomorrow, if Allah wills."],["لَيْسَ الطَّالِبُ مَرِيضًا.","The student is not ill."],["أَلَيْسَ اللهُ بِأَحْكَمِ الْحَاكِمِينَ؟","Is Allah not the wisest of judges? (95:8)"]],
  build:[["سَأَذْهَبُ غَدًا","I will go tomorrow."],["لَيْسَ الطَّالِبُ مَرِيضًا","The student is not ill."]],
  qs:[
    {q:"“I did not write”", o:["مَا كَتَبْتُ","لَا كَتَبْتُ","سَأَكْتُبُ"], a:0},
    {q:"{{لَيْسَ الْبَيْتُ ___}}", o:["كَبِيرًا","كَبِيرٌ","كَبِيرٍ"], a:0, x:"The news of لَيْسَ takes fatha."}
  ]
},
{
  id:"b2-5", ar:"أَكَلَ الْوَلَدُ التُّفَّاحَةَ", title:"Who did it, and to what?", goal:"Build sentences with a verb, a doer and an object.",
  words:[["أَكَلَ","he ate","সে খেল","🍽️"],["شَرِبَ","he drank","সে পান করল","🥤"],["سَمِعَ","he heard","সে শুনল","👂"],["حَفِظَ","he memorised","সে মুখস্থ করল",""],["فَهِمَ","he understood","সে বুঝল","💡"],["غَسَلَ","he washed","সে ধুইল","🧼"],["كَسَرَ","he broke","সে ভাঙল",""],["قَتَلَ","he killed","সে হত্যা করল",""],["خُبْزٌ","bread","রুটি","🍞"],["مَوْزٌ","banana","কলা","🍌"],["عِنَبٌ","grapes","আঙ্গুর","🍇"],["تِينٌ","figs","ডুমুর",""],["حَيَّةٌ","snake","সাপ","🐍"],["عَصًا","stick","লাঠি",""],["جَوَابٌ","answer","উত্তর",""]],
  rule:`<p>A verb sentence usually goes: <b>verb → doer → object</b>.</p>
<p>{{أَكَلَ}} {{الْوَلَدُ|g}} {{التُّفَّاحَةَ|b}} = The boy ate the apple.</p>
<ul><li>The <b>doer</b> (faa‘il) gets <b>damma</b>: {{الْوَلَدُ}}</li>
<li>The <b>object</b> (maf‘ool bihi) gets <b>fatha</b>: {{التُّفَّاحَةَ}}</li></ul>
<p>The object can be a glued ending: {{فَهِمْتُهُ}} = I understood it. {{سَمِعْتُكَ}} = I heard you.</p>`,
  ex:[["أَكَلَ الْوَلَدُ التُّفَّاحَةَ.","The boy ate the apple."],["شَرِبَتْ فَاطِمَةُ اللَّبَنَ.","Fatima drank the milk."],["قَتَلَ الرَّجُلُ الْحَيَّةَ بِالْعَصَا.","The man killed the snake with the stick."],["حَفِظَ حَامِدٌ سُورَةَ الْفَاتِحَةِ.","Hamid memorised Surat al-Fatiha."],["هَلْ فَهِمْتَ الدَّرْسَ؟ نَعَمْ، فَهِمْتُهُ.","Did you understand the lesson? Yes, I understood it."]],
  build:[["أَكَلَ الْوَلَدُ التُّفَّاحَةَ","The boy ate the apple."],["شَرِبَتْ فَاطِمَةُ اللَّبَنَ","Fatima drank the milk."]],
  qs:[
    {q:"{{شَرِبَ الطِّفْلُ ___}} (the milk)", o:["اللَّبَنَ","اللَّبَنُ","اللَّبَنِ"], a:0, x:"The object takes fatha."},
    {q:"{{كَتَبَ ___ الدَّرْسَ}} (the student)", o:["الطَّالِبُ","الطَّالِبَ","الطَّالِبِ"], a:0, x:"The doer takes damma."}
  ]
},
{
  id:"b2-6", ar:"الَّذِي", title:"Who, which (الَّذِي, الَّتِي)", goal:"Join two ideas: the boy who…, the car which…",
  words:[["الَّذِي","who / which (boy-word)","যে (পুরুষ)",""],["الَّتِي","who / which (girl-word)","যে (নারী)",""],["الَّذِينَ","who (men, plural)","যারা (পুরুষ)",""],["اللَّاتِي","who (women, plural)","যারা (নারী)",""],["هَاتِ","give me","দাও",""],["خُذْ","take","নাও",""],["جَائِعٌ","hungry","ক্ষুধার্ত","😋"],["فَرْحَانُ","happy","খুশি","😄"],["عِمَارَةٌ","building","ভবন","🏢"],["سُورَةٌ","surah","সূরা",""],["مَا شَاءَ اللهُ","what Allah willed!","মা শা আল্লাহ",""]],
  rule:`<p>{{الَّذِي|g}} and its family join a noun with more information about it.</p>
<table class="mini"><tr><td>{{الَّذِي}}</td><td>one boy / boy-word</td></tr><tr><td>{{الَّتِي}}</td><td>one girl / girl-word</td></tr><tr><td>{{الَّذِينَ}}</td><td>men</td></tr><tr><td>{{اللَّاتِي}}</td><td>women</td></tr></table>
<p>{{الطَّالِبُ الَّذِي نَجَحَ}} = the student <b>who</b> passed.</p>`,
  ex:[["الطَّالِبُ الَّذِي نَجَحَ فِي الِامْتِحَانِ أَخِي.","The student who passed the exam is my brother."],["الْمَرْأَةُ الَّتِي فِي السَّيَّارَةِ أُمِّي.","The woman who is in the car is my mother."],["هَاتِ الْكِتَابَ الَّذِي عَلَى الْمَكْتَبِ.","Give me the book that is on the desk."],["الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ.","Those who believed and did good deeds."]],
  build:[["الْمَرْأَةُ الَّتِي فِي السَّيَّارَةِ أُمِّي","The woman who is in the car is my mother."]],
  qs:[
    {q:"{{السَّيَّارَةُ ___ فِي الشَّارِعِ جَدِيدَةٌ}}", o:["الَّتِي","الَّذِي","الَّذِينَ"], a:0},
    {q:"{{الرِّجَالُ ___ فِي الْمَسْجِدِ}}", o:["الَّذِينَ","الَّتِي","الَّذِي"], a:0}
  ]
},
{
  id:"b2-7", ar:"كَانَ", title:"Kaana: “was”", goal:"Talk about the past with كَانَ.",
  words:[["كَانَ","he/it was","ছিল",""],["كَانَتْ","she/it was","ছিল (মেয়ে)",""],["الْبَارِحَةَ","last night","গত রাতে","🌃"],["صُورَةٌ","picture","ছবি","🖼️"],["نَظَّارَةٌ","glasses","চশমা","👓"],["عَصِيرٌ","juice","রস","🧃"],["بُرْتُقَالٌ","oranges","কমলা","🍊"],["صَبَاحٌ","morning","সকাল","🌅"],["مِكْنَسَةٌ","broom","ঝাড়ু","🧹"],["كُرَةُ الْقَدَمِ","football","ফুটবল","⚽"]],
  rule:`<p>{{كَانَ|g}} means <b>was</b>. It is the opposite of {{إِنَّ}}:</p>
<ul><li>its noun keeps <b>damma</b></li><li>its news changes to <b>fatha</b></li></ul>
<p>{{الْجَوُّ حَارٌّ}} → {{كَانَ الْجَوُّ حَارًّا}} = The weather was hot.</p>
<p>It changes like a verb: {{كُنْتُ}} (I was), {{كُنْتَ}} (you were), {{كَانُوا}} (they were), {{كَانَتْ}} (she was).</p>`,
  ex:[["كَانَ الْجَوُّ حَارًّا.","The weather was hot."],["كَانَ أَبِي مَرِيضًا أَمْسِ.","My father was ill yesterday."],["كُنْتُ فِي الْمَسْجِدِ.","I was in the mosque."],["كَانَتِ السَّيَّارَةُ جَدِيدَةً.","The car was new."],["وَكَانَ اللهُ غَفُورًا رَحِيمًا.","And Allah is ever Forgiving, Merciful. (4:96)"]],
  build:[["كَانَ الْجَوُّ حَارًّا","The weather was hot."]],
  qs:[
    {q:"{{كَانَ الْوَلَدُ ___}} (sick)", o:["مَرِيضًا","مَرِيضٌ","مَرِيضٍ"], a:0, x:"The news of كَانَ takes fatha."},
    {q:"“I was”", o:["كُنْتُ","كَانَ","كُنَّا"], a:0}
  ]
},
{
  id:"b2-8", ar:"أَحَدَ عَشَرَ", title:"Numbers 11–100 and first, second…", goal:"Count big numbers and put things in order.",
  words:[["أَحَدَ عَشَرَ","eleven","এগারো",""],["اثْنَا عَشَرَ","twelve","বারো",""],["عِشْرُونَ","twenty","বিশ",""],["ثَلَاثُونَ","thirty","ত্রিশ",""],["الْأَوَّلُ","the first","প্রথম","🥇"],["الثَّانِي","the second","দ্বিতীয়","🥈"],["الثَّالِثُ","the third","তৃতীয়","🥉"],["الْعَاشِرُ","the tenth","দশম",""],["كَوْكَبٌ","planet / star","গ্রহ / নক্ষত্র","🪐"]],
  rule:`<p>Numbers 11 to 19 are made of <b>two parts</b> and both stay on <b>fatha</b>: {{أَحَدَ عَشَرَ}}, {{ثَلَاثَةَ عَشَرَ}}.</p>
<p>From 11 to 99, the counted word is <b>one thing with fatha</b>: {{أَحَدَ عَشَرَ طَالِبًا}}, {{عِشْرُونَ كِتَابًا}}.</p>
<p>Order words (first, second…) are describing words, so they come after the noun and match it: {{الدَّرْسُ الْأَوَّلُ}}, {{الدَّرْسُ الثَّانِي}}.</p>`,
  ex:[["إِنِّي رَأَيْتُ أَحَدَ عَشَرَ كَوْكَبًا.","I saw eleven stars. (12:4)"],["فِي الْفَصْلِ عِشْرُونَ طَالِبًا.","There are twenty students in the class."],["هَذَا الدَّرْسُ الْأَوَّلُ.","This is the first lesson."],["فِي السَّنَةِ اثْنَا عَشَرَ شَهْرًا.","There are twelve months in a year."]],
  build:[["هَذَا الدَّرْسُ الْأَوَّلُ","This is the first lesson."]],
  qs:[
    {q:"{{عِشْرُونَ ___}} (twenty books)", o:["كِتَابًا","كُتُبٍ","كِتَابٌ"], a:0},
    {q:"“the second lesson”", o:["الدَّرْسُ الثَّانِي","الثَّانِي الدَّرْسُ"], a:0}
  ]
},
{
  id:"b2-9", ar:"يَكْتُبُ", title:"Doing now (present tense)", goal:"Say what someone does or is doing now.",
  words:[["يَكْتُبُ","he writes","সে লেখে","✍️"],["يَذْهَبُ","he goes","সে যায়",""],["يَقْرَأُ","he reads","সে পড়ে","📖"],["يَجْلِسُ","he sits","সে বসে",""],["يَفْتَحُ","he opens","সে খোলে",""],["يَعْمَلُ","he works","সে কাজ করে",""],["يَرْكَبُ","he rides","সে আরোহণ করে","🚲"],["يَفْعَلُ","he does","সে করে",""],["دَائِمًا","always","সবসময়",""],["أَحْيَانًا","sometimes","মাঝে মাঝে",""],["بَيْنَ","between","মাঝখানে",""]],
  rule:`<p>The present verb has a <b>letter in front</b> that tells you who:</p>
<table class="mini"><tr><td>{{يَـ}}</td><td>he</td><td>{{يَكْتُبُ}}</td></tr>
<tr><td>{{تَـ}}</td><td>she / you</td><td>{{تَكْتُبُ}}</td></tr>
<tr><td>{{أَ}}</td><td>I</td><td>{{أَكْتُبُ}}</td></tr>
<tr><td>{{نَـ}}</td><td>we</td><td>{{نَكْتُبُ}}</td></tr></table>
<p>Remember these four with the word <b>أَنَيْتُ</b> (alif, noon, yaa, taa). Plurals add an ending: {{يَكْتُبُونَ}} (they write), {{تَكْتُبِينَ}} (you, a girl, write).</p>
<p>{{مَاذَا تَفْعَلُ؟}} = What are you doing?</p>`,
  ex:[["مَاذَا تَفْعَلُ؟ أَكْتُبُ الدَّرْسَ.","What are you doing? I am writing the lesson."],["نَذْهَبُ إِلَى الْمَدْرَسَةِ كُلَّ يَوْمٍ.","We go to school every day."],["الْمُسْلِمُ يَرْكَعُ وَيَسْجُدُ.","The Muslim bows and prostrates."],["أَيْنَ يَعْمَلُ أَبُوكَ؟ يَعْمَلُ فِي الْمُسْتَشْفَى.","Where does your father work? He works at the hospital."]],
  build:[["مَاذَا تَفْعَلُ؟","What are you doing?"],["أَكْتُبُ الدَّرْسَ","I am writing the lesson."]],
  qs:[
    {q:"“we write”", o:["نَكْتُبُ","يَكْتُبُ","أَكْتُبُ"], a:0},
    {q:"“I read”", o:["أَقْرَأُ","يَقْرَأُ","تَقْرَأُ"], a:0},
    {q:"{{تَكْتُبِينَ}} is said to…", o:["one girl","one boy","a group"], a:0}
  ]
},
{
  id:"b2-10", ar:"اُكْتُبْ", title:"Do it! Don’t do it!", goal:"Give orders and tell someone not to do something.",
  words:[["اُكْتُبْ","write!","লেখ!",""],["اِجْلِسْ","sit!","বসো!",""],["اِذْهَبْ","go!","যাও!",""],["اِفْتَحْ","open!","খোলো!",""],["لَا تَضْحَكْ","don’t laugh!","হেসো না!",""],["وَاجِبٌ","homework","বাড়ির কাজ","📝"],["دَوَاءٌ","medicine","ওষুধ","💊"],["هَاتِفٌ","telephone","টেলিফোন","☎️"],["جَارٌ","neighbour","প্রতিবেশী",""],["وَقْتٌ","time","সময়","⏰"]],
  rule:`<p>To make an order, start from the present verb {{تَكْتُبُ}}:</p>
<ol><li>drop the {{تَـ}}: {{كْتُبُ}}</li><li>stop the end with sukun: {{كْتُبْ}}</li><li>add a helper alif in front: {{اُكْتُبْ}}</li></ol>
<p>The helper alif takes <b>damma</b> if the middle letter has damma ({{اُكْتُبْ}}), otherwise <b>kasra</b> ({{اِجْلِسْ}}, {{اِفْتَحْ}}).</p>
<p>To a girl: {{اُكْتُبِي}}. To a group: {{اُكْتُبُوا}}.</p>
<p><b>Don’t!</b> {{لَا|p}} + present verb with sukun: {{لَا تَكْتُبْ}}.</p>`,
  ex:[["اِجْلِسْ يَا مُحَمَّدُ.","Sit down, Muhammad."],["اُكْتُبِي يَا فَاطِمَةُ.","Write, Fatima."],["اِفْتَحُوا كُتُبَكُمْ.","Open your books (all of you)."],["لَا تَضْحَكْ فِي الْفَصْلِ.","Don’t laugh in class."],["لَا تَحْزَنْ إِنَّ اللهَ مَعَنَا.","Do not be sad, Allah is with us. (9:40)"]],
  build:[["اِجْلِسْ يَا مُحَمَّدُ","Sit down, Muhammad."],["لَا تَضْحَكْ","Don’t laugh."]],
  qs:[
    {q:"“Write!” (to a boy)", o:["اُكْتُبْ","يَكْتُبُ","كَتَبَ"], a:0},
    {q:"“Don’t go!”", o:["لَا تَذْهَبْ","لَا تَذْهَبُ","مَا ذَهَبْتَ"], a:0, x:"After the “don’t” لَا, the verb ends with sukun."},
    {q:"“Sit!” (to a girl)", o:["اِجْلِسِي","اِجْلِسْ","اِجْلِسُوا"], a:0}
  ]
},
{
  id:"b2-11", ar:"لَنْ وَلَمْ", title:"Never, didn’t, so that (moods)", goal:"See how small words change the end of a present verb.",
  words:[["أَنْ","to (+ verb)","যে / করতে",""],["لَنْ","will never","কখনো করবে না",""],["كَيْ","so that","যাতে",""],["لَمْ","did not","করেনি",""],["أُرِيدُ","I want","আমি চাই",""],["أَسْتَطِيعُ","I can","আমি পারি",""]],
  rule:`<p>The present verb wears <b>three outfits</b>:</p>
<table class="mini"><tr><td><b>normal</b> (u)</td><td>{{أَذْهَبُ}}</td><td>I go</td></tr>
<tr><td><b>after</b> {{أَنْ}} {{لَنْ}} {{كَيْ}} {{لِـ}} (a)</td><td>{{لَنْ أَذْهَبَ}}</td><td>I will never go</td></tr>
<tr><td><b>after</b> {{لَمْ}} and “don’t” {{لَا}} (sukun)</td><td>{{لَمْ أَذْهَبْ}}</td><td>I did not go</td></tr></table>
<p>Grammar names: <i>marfoo‘</i>, <i>mansoob</i>, <i>majzoom</i>.</p>
<p>Note: {{لَمْ}} + present verb talks about the <b>past</b>.</p>`,
  ex:[["أُرِيدُ أَنْ أَذْهَبَ إِلَى مَكَّةَ.","I want to go to Makkah."],["لَنْ أَذْهَبَ.","I will never go."],["لَمْ أَذْهَبْ.","I did not go."],["جِئْتُ لِأَتَعَلَّمَ الْعَرَبِيَّةَ.","I came to learn Arabic."],["لَمْ يَلِدْ وَلَمْ يُولَدْ.","He neither begets nor is born. (112:3)"]],
  build:[["أُرِيدُ أَنْ أَذْهَبَ","I want to go."]],
  qs:[
    {q:"{{أُرِيدُ أَنْ ___}} (to write)", o:["أَكْتُبَ","أَكْتُبُ","أَكْتُبْ"], a:0},
    {q:"{{لَمْ ___ الدَّرْسَ}} (I did not write)", o:["أَكْتُبْ","أَكْتُبُ","أَكْتُبَ"], a:0}
  ]
},
{
  id:"b2-12", ar:"يَكْتُبُونَ", title:"The five verbs", goal:"Learn the verbs that end in ن and how they lose it.",
  words:[["يَكْتُبَانِ","they two write","তারা দুজন লেখে",""],["يَكْتُبُونَ","they write","তারা লেখে",""],["تَكْتُبُونَ","you all write","তোমরা লেখ",""],["تَكْتُبِينَ","you (girl) write","তুমি (মেয়ে) লেখ",""],["تَكْتُبَانِ","you two write","তোমরা দুজন লেখ",""]],
  rule:`<p>Five present forms end with {{ن}}: {{يَكْتُبَانِ}}, {{تَكْتُبَانِ}}, {{يَكْتُبُونَ}}, {{تَكْتُبُونَ}}, {{تَكْتُبِينَ}}.</p>
<p>After {{أَنْ}} {{لَنْ}} {{لَمْ}} and “don’t” {{لَا}}, they simply <b>drop the ن</b>:</p>
<ul><li>{{يَكْتُبُونَ}} → {{لَنْ يَكْتُبُوا}}</li><li>{{تَكْتُبِينَ}} → {{لَا تَكْتُبِي}}</li><li>{{تَذْهَبُونَ}} → {{لَمْ تَذْهَبُوا}}</li></ul>`,
  ex:[["الطُّلَّابُ يَكْتُبُونَ الدَّرْسَ.","The students are writing the lesson."],["لِمَاذَا لَمْ تَذْهَبُوا؟","Why didn’t you all go?"],["لَا تَحْزَنِي يَا أُخْتِي.","Don’t be sad, my sister."],["فَإِنْ لَمْ تَفْعَلُوا وَلَنْ تَفْعَلُوا…","But if you do not, and you never will… (2:24)"]],
  build:[["الطُّلَّابُ يَكْتُبُونَ الدَّرْسَ","The students are writing the lesson."]],
  qs:[
    {q:"{{لَنْ ___}} (they will never go)", o:["يَذْهَبُوا","يَذْهَبُونَ","يَذْهَبُ"], a:0}
  ]
},
{
  id:"b2-13", ar:"مَمْنُوعٌ مِنَ الصَّرْفِ", title:"Words that never take “un”", goal:"Spot the special words that never take tanween.",
  words:[["مَكَّةُ","Makkah","মক্কা","🕋"],["فَاطِمَةُ","Fatima","ফাতিমা",""],["أَحْمَدُ","Ahmad","আহমাদ",""],["مَسَاجِدُ","mosques","মসজিদগুলো",""],["آخَرُ","another (boy-word)","অন্য",""],["أُخْرَى","another (girl-word)","অন্য (মেয়ে)",""],["زَهْرَةٌ","flower","ফুল","🌸"],["اشْتَرَى","he bought","সে কিনল","🛍️"],["شَيْءٌ","thing","জিনিস",""]],
  rule:`<p>Some words are <b>stopped from tanween</b> (<i>mamnoo‘ min as-sarf</i>):</p>
<ul><li>girl names: {{فَاطِمَةُ}}, {{زَيْنَبُ}}</li><li>names of places: {{مَكَّةُ}}</li><li>names on the أَفْعَل pattern, colours and comparisons: {{أَحْمَدُ}}, {{أَحْمَرُ}}, {{أَكْبَرُ}}</li><li>some plurals: {{مَسَاجِدُ}}, {{مَفَاتِيحُ}}, {{عُلَمَاءُ}}</li></ul>
<p>Two rules: they never take “un”, and after in/on/from they take <b>fatha</b> instead of kasra: {{ذَهَبْتُ إِلَى مَكَّةَ}}.</p>
<p>With {{الْ}} or as the first word of an idaafa they behave normally again: {{فِي الْمَسَاجِدِ}}.</p>`,
  ex:[["ذَهَبْتُ إِلَى مَكَّةَ.","I went to Makkah."],["صَلَّيْتُ فِي مَسَاجِدَ كَثِيرَةٍ.","I prayed in many mosques."],["هَذَا كِتَابُ فَاطِمَةَ.","This is Fatima’s book."],["أُرِيدُ قَلَمًا آخَرَ.","I want another pen."]],
  build:[["ذَهَبْتُ إِلَى مَكَّةَ","I went to Makkah."]],
  qs:[
    {q:"{{هَذَا بَيْتُ ___}} (Ahmad)", o:["أَحْمَدَ","أَحْمَدٍ","أَحْمَدِ"], a:0, x:"أَحْمَدُ is stopped from tanween, so after an idaafa it takes fatha."},
    {q:"Which word never takes “un”?", o:["مَسَاجِدُ","مَسْجِدٌ","كِتَابٌ"], a:0}
  ]
},
{
  id:"b2-14", ar:"أَكْبَرُ", title:"Bigger, biggest, how beautiful!", goal:"Compare things and show amazement.",
  words:[["أَكْبَرُ","bigger","বড়তর",""],["أَصْغَرُ","smaller","ছোটতর",""],["أَطْوَلُ","taller","লম্বাতর",""],["أَحْسَنُ","better","উত্তম",""],["أَكْثَرُ","more","বেশি",""],["أَقَلُّ","less","কম",""],["مِنْ","than","চেয়ে",""]],
  rule:`<p>To compare, use the shape {{أَفْعَلُ|g}} + {{مِنْ}}:</p>
<p>{{طَوِيلٌ}} → {{أَطْوَلُ مِنْ}} = taller than.</p>
<p>The same shape works for boys and girls: {{زَيْنَبُ أَصْغَرُ مِنْ آمِنَةَ}}.</p>
<p>To say “the biggest”, use it in an idaafa: {{أَكْبَرُ طَالِبٍ}} (the biggest student).</p>
<p>To show amazement: {{مَا أَفْعَلَ!|p}} {{مَا أَجْمَلَ السَّمَاءَ!}} = How beautiful the sky is!</p>`,
  ex:[["هَاشِمٌ طَوِيلٌ وَحَامِدٌ أَطْوَلُ مِنْهُ.","Hashim is tall and Hamid is taller than him."],["آمِنَةُ صَغِيرَةٌ وَزَيْنَبُ أَصْغَرُ مِنْهَا.","Amina is small and Zaynab is smaller than her."],["اللهُ أَكْبَرُ.","Allah is the Greatest."],["مَا أَجْمَلَ السَّمَاءَ!","How beautiful the sky is!"],["وَالْآخِرَةُ خَيْرٌ وَأَبْقَى.","And the Hereafter is better and more lasting. (87:17)"]],
  build:[["مَا أَجْمَلَ السَّمَاءَ!","How beautiful the sky is!"]],
  qs:[
    {q:"“bigger than”", o:["أَكْبَرُ مِنْ","كَبِيرٌ مِنْ","الْكَبِيرُ"], a:0},
    {q:"“How beautiful the flower is!”", o:["مَا أَجْمَلَ الزَّهْرَةَ!","مَا الزَّهْرَةُ جَمِيلَةٌ","الزَّهْرَةُ أَجْمَلُ"], a:0}
  ]
},
{
  id:"b2-15", ar:"قَالَ يَقُولُ", title:"Shy letters I (و and ا in verbs)", goal:"Learn verbs that start with و or have ا in the middle.",
  words:[["وَصَلَ يَصِلُ","to arrive","পৌঁছানো",""],["وَجَدَ يَجِدُ","to find","পাওয়া",""],["وَضَعَ يَضَعُ","to put","রাখা",""],["وَقَفَ يَقِفُ","to stand, stop","দাঁড়ানো",""],["قَالَ يَقُولُ","to say","বলা","💬"],["كَانَ يَكُونُ","to be","হওয়া",""],["قَامَ يَقُومُ","to stand up","ওঠা",""],["صَامَ يَصُومُ","to fast","রোজা রাখা","🌙"],["بَاعَ يَبِيعُ","to sell","বিক্রি করা",""],["نَامَ يَنَامُ","to sleep","ঘুমানো","😴"],["خَافَ يَخَافُ","to fear","ভয় পাওয়া",""]],
  rule:`<p>The letters {{و}}, {{ا}} and {{ي}} are <b>shy letters</b> (weak letters). They hide or change shape.</p>
<p><b>First letter و</b> (<i>mithaal</i>): the و hides in the present: {{وَصَلَ}} → {{يَصِلُ}}, order {{صِلْ}}.</p>
<p><b>Middle letter ا</b> (<i>ajwaf</i>): the alif turns into و or ي in the present: {{قَالَ}} → {{يَقُولُ}}, {{بَاعَ}} → {{يَبِيعُ}}.</p>
<p>When the end has sukun, the long vowel shrinks: {{قُلْ}} (say!), {{قُلْتُ}} (I said), {{بِعْتُ}} (I sold), {{نِمْتُ}} (I slept).</p>`,
  ex:[["قَالَ: إِنِّي عَبْدُ اللهِ.","He said: I am the servant of Allah. (19:30)"],["قُلْ هُوَ اللهُ أَحَدٌ.","Say: He is Allah, the One. (112:1)"],["وَصَلْتُ إِلَى الْمَدِينَةِ أَمْسِ.","I arrived in Madinah yesterday."],["نَصُومُ رَمَضَانَ.","We fast in Ramadan."],["أَيْنَ وَضَعْتَ الْكِتَابَ؟","Where did you put the book?"]],
  build:[["قُلْ هُوَ اللهُ أَحَدٌ","Say: He is Allah, the One."]],
  qs:[
    {q:"Present of {{وَجَدَ}}", o:["يَجِدُ","يَوْجِدُ","يَوْجُدُ"], a:0},
    {q:"“I said”", o:["قُلْتُ","قَالْتُ","قَوَلْتُ"], a:0},
    {q:"Present of {{قَالَ}}", o:["يَقُولُ","يَقَالُ","يَقِيلُ"], a:0}
  ]
},
{
  id:"b2-16", ar:"دَعَا وَمَدَّ", title:"Shy letters II and double letters", goal:"Learn verbs that end in a shy letter, and verbs with a doubled letter.",
  words:[["دَعَا يَدْعُو","to call, pray","ডাকা, দোয়া করা","🤲"],["تَلَا يَتْلُو","to recite","তিলাওয়াত করা",""],["مَشَى يَمْشِي","to walk","হাঁটা","🚶"],["بَنَى يَبْنِي","to build","নির্মাণ করা","🏗️"],["رَمَى يَرْمِي","to throw","নিক্ষেপ করা",""],["نَسِيَ يَنْسَى","to forget","ভুলে যাওয়া",""],["عَدَّ يَعُدُّ","to count","গণনা করা","🔢"],["رَدَّ يَرُدُّ","to reply, return","ফিরিয়ে দেওয়া",""],["حَجَّ يَحُجُّ","to perform Hajj","হজ করা",""],["مَرَّ يَمُرُّ","to pass by","অতিক্রম করা",""]],
  rule:`<p><b>Last letter is shy</b> (<i>naaqis</i>): {{دَعَا}} → {{يَدْعُو}}, {{مَشَى}} → {{يَمْشِي}}, {{نَسِيَ}} → {{يَنْسَى}}.</p>
<p>After {{لَمْ}} or in an order, the shy letter disappears: {{لَمْ يَدْعُ}}, {{اُدْعُ}}, {{اِمْشِ}}.</p>
<p><b>Double letters</b> (<i>mudaa‘af</i>): the 2nd and 3rd letters are the same, so they join with shadda: {{مَدَّ}}, {{عَدَّ يَعُدُّ}}. They come apart when a sukun ending is added: {{عَدَدْتُ}} (I counted).</p>`,
  ex:[["أَدْعُو اللهَ كُلَّ يَوْمٍ.","I pray to Allah every day."],["يَمْشِي الطِّفْلُ إِلَى الْمَدْرَسَةِ.","The child walks to school."],["حَجَّ أَبِي فِي هَذِهِ السَّنَةِ.","My father did Hajj this year."],["عَدَدْتُ الْكُتُبَ.","I counted the books."],["رَبَّنَا لَا تُؤَاخِذْنَا إِنْ نَسِينَا.","Our Lord, do not blame us if we forget. (2:286)"]],
  build:[["أَدْعُو اللهَ كُلَّ يَوْمٍ","I pray to Allah every day."]],
  qs:[
    {q:"Present of {{مَشَى}}", o:["يَمْشِي","يَمْشُو","يَمْشَى"], a:0},
    {q:"“I counted”", o:["عَدَدْتُ","عَدَّتُ","عَدْتُ"], a:0, x:"With a sukun ending the doubled letters come apart."}
  ]
}
];
