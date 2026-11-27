// Madinah Book 3: the main grammar topics.
window.BOOK3 = [
{
  id:"b3-1", ar:"إِلَّا", title:"Except (إِلَّا, غَيْرُ)", goal:"Say “everyone except…”.",
  words:[["إِلَّا","except","ছাড়া",""],["غَيْرُ","other than, except","ব্যতীত",""],["سِوَى","except","ছাড়া",""],["نَجَحَ","he passed, succeeded","সে সফল হলো","🏆"],["مُحَامٍ","lawyer","আইনজীবী","⚖️"],["تَقِيٌّ","pious","পরহেজগার",""],["جَرِيحٌ","wounded","আহত","🩹"]],
  rule:`<p>{{إِلَّا|g}} means <b>except</b>.</p>
<ul><li>In a normal sentence, the word after {{إِلَّا}} takes <b>fatha</b>: {{نَجَحَ الطُّلَّابُ إِلَّا حَامِدًا}}.</li>
<li>In a “not” sentence with nothing left out, it takes whatever ending it needs: {{مَا جَاءَ إِلَّا عَلِيٌّ}} = Only Ali came.</li></ul>
<p>With {{غَيْرُ}} or {{سِوَى}}, the next word is <b>majroor</b>: {{جَاءَ الطُّلَّابُ غَيْرَ حَامِدٍ}}.</p>`,
  ex:[["لَا إِلَهَ إِلَّا اللهُ.","There is no god except Allah."],["نَجَحَ الطُّلَّابُ إِلَّا حَامِدًا.","The students passed except Hamid."],["مَا جَاءَ إِلَّا عَلِيٌّ.","No one came except Ali."],["جَاءَ الطُّلَّابُ غَيْرَ حَامِدٍ.","The students came, apart from Hamid."],["فَسَجَدُوا إِلَّا إِبْلِيسَ.","So they prostrated, except Iblis. (2:34)"]],
  build:[["لَا إِلَهَ إِلَّا اللهُ","There is no god except Allah."]],
  qs:[
    {q:"{{حَضَرَ الطُّلَّابُ إِلَّا ___}} (except Khalid)", o:["خَالِدًا","خَالِدٌ","خَالِدٍ"], a:0},
    {q:"{{جَاءَ الضُّيُوفُ غَيْرَ ___}} (one guest)", o:["ضَيْفٍ","ضَيْفًا","ضَيْفٌ"], a:0}
  ]
},
{
  id:"b3-2", ar:"كُتِبَ", title:"It was done (passive verbs)", goal:"Say “the door was broken” when you don’t say who did it.",
  words:[["كُتِبَ","it was written","লেখা হলো",""],["كُسِرَ","it was broken","ভাঙা হলো",""],["سُرِقَ","it was stolen","চুরি হলো",""],["خُلِقَ","he/it was created","সৃষ্টি করা হলো",""],["وُلِدَ","he was born","জন্ম নিল","👶"],["فُتِحَ","it was opened","খোলা হলো",""],["سَارِقٌ","thief","চোর",""]],
  rule:`<p>When we don’t know (or don’t say) who did it, change the vowels of the verb:</p>
<ul><li>past: {{كَتَبَ}} → {{كُتِبَ|g}} (u – i – a)</li><li>present: {{يَكْتُبُ}} → {{يُكْتَبُ|g}} (u – a – u)</li></ul>
<p>The object now takes the doer’s place and takes <b>damma</b> (<i>naa’ib al-faa‘il</i>):</p>
<p>{{كَسَرَ الْوَلَدُ الْبَابَ}} → {{كُسِرَ الْبَابُ}} = The door was broken.</p>`,
  ex:[["كُسِرَ الْبَابُ.","The door was broken."],["سُرِقَ الْكِتَابُ.","The book was stolen."],["وُلِدَ النَّبِيُّ ﷺ فِي مَكَّةَ.","The Prophet ﷺ was born in Makkah."],["وَخُلِقَ الْإِنْسَانُ ضَعِيفًا.","And man was created weak. (4:28)"],["كُتِبَ عَلَيْكُمُ الصِّيَامُ.","Fasting has been prescribed for you. (2:183)"]],
  build:[["كُسِرَ الْبَابُ","The door was broken."]],
  qs:[
    {q:"Passive of {{فَتَحَ}}", o:["فُتِحَ","فَتِحَ","يَفْتَحُ"], a:0},
    {q:"{{سُرِقَ ___}} (the car)", o:["السَّيَّارَةُ","السَّيَّارَةَ","السَّيَّارَةِ"], a:0, x:"It takes the doer’s place, so it takes damma."}
  ]
},
{
  id:"b3-3", ar:"اسْمُ الْآلَةِ", title:"Tool words (مِفْعَال)", goal:"Make the name of a tool from its verb.",
  words:[["مِفْتَاحٌ","key (opener)","চাবি","🔑"],["مِقَصٌّ","scissors","কাঁচি","✂️"],["مِنْشَارٌ","saw","করাত","🪚"],["مِبْرَاةٌ","pencil sharpener","শার্পনার",""],["مِمْحَاةٌ","eraser","রাবার",""],["مِقْلَاةٌ","frying pan","কড়াই","🍳"],["مِكْوَاةٌ","iron","ইস্ত্রি",""],["مِصْعَدٌ","lift, elevator","লিফট","🛗"],["مِلْعَقَةٌ","spoon","চামচ","🥄"],["مِرْوَحَةٌ","fan","পাখা",""],["مِحْرَاثٌ","plough","লাঙ্গল",""],["مِصْفَاةٌ","strainer","ছাঁকনি",""]],
  rule:`<p>The name of a <b>tool</b> starts with {{مِـ|g}}. It has three shapes:</p>
<table class="mini"><tr><td>{{مِفْعَالٌ}}</td><td>{{فَتَحَ}} (open) → {{مِفْتَاحٌ}} (key)</td></tr>
<tr><td>{{مِفْعَلٌ}}</td><td>{{صَعِدَ}} (go up) → {{مِصْعَدٌ}} (lift)</td></tr>
<tr><td>{{مِفْعَلَةٌ}}</td><td>{{رَوَّحَ}} (fan) → {{مِرْوَحَةٌ}} (fan)</td></tr></table>
<p>Now you know why a key is called {{مِفْتَاحٌ}}: it is the “opener”!</p>`,
  ex:[["فَتَحْتُ الْبَابَ بِالْمِفْتَاحِ.","I opened the door with the key."],["قَصَّ الْوَلَدُ الْوَرَقَةَ بِالْمِقَصِّ.","The boy cut the paper with the scissors."],["صَعِدْنَا بِالْمِصْعَدِ.","We went up in the lift."],["أَيْنَ الْمِمْحَاةُ؟","Where is the eraser?"]],
  build:[["فَتَحْتُ الْبَابَ بِالْمِفْتَاحِ","I opened the door with the key."]],
  qs:[
    {q:"The tool to “open” ({{فَتَحَ}}) is…", o:["مِفْتَاحٌ","فَاتِحٌ","مَفْتُوحٌ"], a:0},
    {q:"The tool to “saw” ({{نَشَرَ}}) is…", o:["مِنْشَارٌ","نَاشِرٌ","مَنْشُورٌ"], a:0}
  ]
},
{
  id:"b3-4", ar:"كَاتِبٌ وَمَكْتُوبٌ", title:"The doer and the done (participles)", goal:"Make “writer” and “written” from one verb.",
  words:[["كَاتِبٌ","writer","লেখক","✍️"],["مَكْتُوبٌ","written","লিখিত",""],["فَاتِحٌ","opener, conqueror","বিজয়ী",""],["مَفْتُوحٌ","open (opened)","খোলা",""],["حَافِظٌ","one who memorises","হাফেজ",""],["مَحْفُوظٌ","memorised, protected","সংরক্ষিত",""],["سَامِعٌ","listener","শ্রোতা",""],["مَسْمُوعٌ","heard","শোনা",""]],
  rule:`<p>From a 3-letter verb:</p>
<ul><li>The <b>doer</b>: {{فَاعِلٌ|g}} shape. {{كَتَبَ}} → {{كَاتِبٌ}} (writer).</li>
<li>The thing it was <b>done to</b>: {{مَفْعُولٌ|b}} shape. {{كَتَبَ}} → {{مَكْتُوبٌ}} (written).</li></ul>
<p>For longer verbs, start with {{مُـ}}. The doer has <b>kasra</b> before the last letter, the done-to has <b>fatha</b>: {{مُدَرِّسٌ}} (teacher), {{مُدَرَّسٌ}} (taught).</p>
<p>Many words you know are participles: {{طَالِبٌ}}, {{جَالِسٌ}}, {{مُسْلِمٌ}}, {{مُغْلَقٌ}}!</p>`,
  ex:[["الْبَابُ مَفْتُوحٌ.","The door is open."],["هَذَا كَاتِبٌ شَهِيرٌ.","This is a famous writer."],["الْقُرْآنُ مَحْفُوظٌ.","The Qur’an is protected."],["أَخِي حَافِظٌ لِلْقُرْآنِ.","My brother has memorised the Qur’an."]],
  build:[["الْبَابُ مَفْتُوحٌ","The door is open."]],
  qs:[
    {q:"The one who “opens” ({{فَتَحَ}})", o:["فَاتِحٌ","مَفْتُوحٌ","مِفْتَاحٌ"], a:0},
    {q:"A letter that was “written”", o:["مَكْتُوبٌ","كَاتِبٌ","كِتَابٌ"], a:0}
  ]
},
{
  id:"b3-5", ar:"إِنْ تَدْرُسْ تَنْجَحْ", title:"If… then… (conditions)", goal:"Make “if” sentences with إِنْ and مَنْ.",
  words:[["إِنْ","if","যদি",""],["مَنْ","whoever","যে কেউ",""],["مَا","whatever","যা কিছু",""],["يَجْتَهِدُ","he works hard","সে পরিশ্রম করে",""],["يَنْجَحُ","he succeeds","সে সফল হয়",""],["تَوَكَّلَ","he relied (on Allah)","ভরসা করল",""]],
  rule:`<p>{{إِنْ|g}} (if) and {{مَنْ|g}} (whoever) take <b>two</b> present verbs and give <b>both</b> a sukun:</p>
<p>{{إِنْ تَدْرُسْ تَنْجَحْ}} = If you study, you will succeed.</p>
<p>The answer takes {{فَـ|p}} when it cannot be a simple verb, for example:</p>
<ul><li>an order: {{إِنْ كُنْتَ مَرِيضًا فَاذْهَبْ إِلَى الطَّبِيبِ}}</li>
<li>a noun sentence: {{مَنْ يَتَوَكَّلْ عَلَى اللهِ فَهُوَ حَسْبُهُ}}</li>
<li>a sentence with {{لَنْ}}, {{سَـ}}, {{قَدْ}} or {{مَا}}</li></ul>`,
  ex:[["إِنْ تَدْرُسْ تَنْجَحْ.","If you study, you will succeed."],["مَنْ يَجْتَهِدْ يَنْجَحْ.","Whoever works hard succeeds."],["إِنْ كُنْتَ مَرِيضًا فَاذْهَبْ إِلَى الطَّبِيبِ.","If you are ill, go to the doctor."],["وَمَنْ يَتَوَكَّلْ عَلَى اللهِ فَهُوَ حَسْبُهُ.","Whoever relies on Allah, He is enough for him. (65:3)"]],
  build:[["مَنْ يَجْتَهِدْ يَنْجَحْ","Whoever works hard succeeds."]],
  qs:[
    {q:"{{إِنْ تَذْهَبْ ___}} (I will go)", o:["أَذْهَبْ","أَذْهَبُ","أَذْهَبَ"], a:0, x:"Both verbs take sukun."},
    {q:"{{إِنْ جَاءَ أَحْمَدُ ___ مَعَهُ}} (then go with him!)", o:["فَاذْهَبْ","اذْهَبْ","تَذْهَبْ"], a:0, x:"An order in the answer takes فَـ."}
  ]
},
{
  id:"b3-6", ar:"لَوْ وَلَوْلَا", title:"If only… (لَوْ) and if not for… (لَوْلَا)", goal:"Talk about things that did not happen.",
  words:[["لَوْ","if (it had)","যদি (হতো)",""],["لَوْلَا","if it were not for","যদি না থাকত",""],["مَطَرٌ","rain","বৃষ্টি","🌧️"],["لَنَجَحْتَ","you would have passed","তুমি সফল হতে",""]],
  rule:`<p>{{لَوْ|g}} talks about something that did <b>not</b> happen. The answer usually takes {{لَـ}}:</p>
<p>{{لَوْ دَرَسْتَ لَنَجَحْتَ}} = If you had studied, you would have passed.</p>
<p>{{لَوْلَا|b}} = if it were not for… It is followed by a noun with damma:</p>
<p>{{لَوْلَا الْمَطَرُ لَخَرَجْنَا}} = If it were not for the rain, we would have gone out.</p>`,
  ex:[["لَوْ دَرَسْتَ لَنَجَحْتَ.","If you had studied, you would have passed."],["لَوْلَا الْمَطَرُ لَخَرَجْنَا.","If it were not for the rain, we would have gone out."],["لَوْ كَانَ فِيهِمَا آلِهَةٌ إِلَّا اللهُ لَفَسَدَتَا.","If there were gods in them besides Allah, they would have been ruined. (21:22)"]],
  build:[["لَوْ دَرَسْتَ لَنَجَحْتَ","If you had studied, you would have passed."]],
  qs:[
    {q:"{{لَوْلَا ___ لَذَهَبْتُ}} (the rain)", o:["الْمَطَرُ","الْمَطَرَ","الْمَطَرِ"], a:0}
  ]
},
{
  id:"b3-7", ar:"فَعَّلَ فَاعَلَ أَفْعَلَ", title:"Verb families I: forms II, III, IV", goal:"Grow new verbs from one root.",
  words:[["عَلَّمَ يُعَلِّمُ","to teach","শিক্ষা দেওয়া",""],["دَرَّسَ يُدَرِّسُ","to teach (a subject)","পড়ানো",""],["سَاعَدَ يُسَاعِدُ","to help","সাহায্য করা","🤝"],["سَافَرَ يُسَافِرُ","to travel","ভ্রমণ করা","🧳"],["شَاهَدَ يُشَاهِدُ","to watch","দেখা",""],["أَكْرَمَ يُكْرِمُ","to honour","সম্মান করা",""],["أَخْرَجَ يُخْرِجُ","to take out","বের করা",""],["أَسْلَمَ يُسْلِمُ","to accept Islam","ইসলাম গ্রহণ করা",""]],
  rule:`<p>Arabic verbs grow from a <b>3-letter root</b>, like branches from a tree. Each pattern adds a meaning:</p>
<table class="mini"><tr><th>form</th><th>pattern</th><th>idea</th><th>example</th></tr>
<tr><td>II</td><td>{{فَعَّلَ}}</td><td>make someone do / do a lot</td><td>{{عَلِمَ}} know → {{عَلَّمَ}} teach</td></tr>
<tr><td>III</td><td>{{فَاعَلَ}}</td><td>do with someone</td><td>{{سَاعَدَ}} help</td></tr>
<tr><td>IV</td><td>{{أَفْعَلَ}}</td><td>cause to happen</td><td>{{خَرَجَ}} go out → {{أَخْرَجَ}} take out</td></tr></table>
<p>All three start their present with {{يُـ}} (damma): {{يُعَلِّمُ}}, {{يُسَاعِدُ}}, {{يُخْرِجُ}}.</p>`,
  ex:[["عَلَّمَنِي أَبِي الْقُرْآنَ.","My father taught me the Qur’an."],["سَاعَدْتُ أُمِّي فِي الْمَطْبَخِ.","I helped my mother in the kitchen."],["أَخْرَجَ الطَّالِبُ الْكِتَابَ مِنَ الْحَقِيبَةِ.","The student took the book out of the bag."],["سَافَرْنَا إِلَى مَكَّةَ.","We travelled to Makkah."]],
  build:[["سَاعَدْتُ أُمِّي فِي الْمَطْبَخِ","I helped my mother in the kitchen."]],
  qs:[
    {q:"{{خَرَجَ}} = go out. {{أَخْرَجَ}} =", o:["take out","go out together","be taken out"], a:0},
    {q:"Present of {{عَلَّمَ}}", o:["يُعَلِّمُ","يَعْلَمُ","يُعْلِمُ"], a:0}
  ]
},
{
  id:"b3-8", ar:"تَفَعَّلَ تَفَاعَلَ انْفَعَلَ", title:"Verb families II: forms V, VI, VII", goal:"Verbs that act on yourself or each other.",
  words:[["تَعَلَّمَ يَتَعَلَّمُ","to learn","শেখা","📚"],["تَكَلَّمَ يَتَكَلَّمُ","to speak","কথা বলা","🗣️"],["تَعَاوَنَ يَتَعَاوَنُ","to cooperate","সহযোগিতা করা",""],["تَسَاءَلَ يَتَسَاءَلُ","to ask each other","পরস্পর জিজ্ঞেস করা",""],["انْكَسَرَ يَنْكَسِرُ","to get broken","ভেঙে যাওয়া",""],["انْقَلَبَ يَنْقَلِبُ","to turn over","উল্টে যাওয়া",""],["انْطَلَقَ يَنْطَلِقُ","to set off","রওনা দেওয়া",""]],
  rule:`<table class="mini"><tr><th>form</th><th>pattern</th><th>idea</th><th>example</th></tr>
<tr><td>V</td><td>{{تَفَعَّلَ}}</td><td>do it to yourself (from form II)</td><td>{{عَلَّمَ}} teach → {{تَعَلَّمَ}} learn</td></tr>
<tr><td>VI</td><td>{{تَفَاعَلَ}}</td><td>do it to each other</td><td>{{تَعَاوَنَ}} cooperate</td></tr>
<tr><td>VII</td><td>{{انْفَعَلَ}}</td><td>it happens by itself</td><td>{{كَسَرَ}} break → {{انْكَسَرَ}} got broken</td></tr></table>`,
  ex:[["أَتَعَلَّمُ اللُّغَةَ الْعَرَبِيَّةَ.","I am learning the Arabic language."],["هَلْ تَتَكَلَّمُ الْعَرَبِيَّةَ؟","Do you speak Arabic?"],["تَعَاوَنُوا عَلَى الْبِرِّ وَالتَّقْوَى.","Cooperate in goodness and piety. (5:2)"],["انْكَسَرَ الْكُوبُ.","The cup broke."]],
  build:[["أَتَعَلَّمُ اللُّغَةَ الْعَرَبِيَّةَ","I am learning the Arabic language."]],
  qs:[
    {q:"“I am learning”", o:["أَتَعَلَّمُ","أُعَلِّمُ","أَعْلَمُ"], a:0},
    {q:"{{انْكَسَرَ الْبَابُ}} means…", o:["the door got broken","he broke the door","they broke the doors"], a:0}
  ]
},
{
  id:"b3-9", ar:"افْتَعَلَ اسْتَفْعَلَ", title:"Verb families III: forms VIII, IX, X", goal:"Meet the last verb families, including “to ask for”.",
  words:[["اجْتَهَدَ يَجْتَهِدُ","to work hard","পরিশ্রম করা",""],["اسْتَمَعَ يَسْتَمِعُ","to listen","মনোযোগ দিয়ে শোনা","🎧"],["اجْتَمَعَ يَجْتَمِعُ","to gather","একত্র হওয়া",""],["احْمَرَّ يَحْمَرُّ","to turn red","লাল হওয়া",""],["اسْتَغْفَرَ يَسْتَغْفِرُ","to ask forgiveness","ক্ষমা চাওয়া","🤲"],["اسْتَقْبَلَ يَسْتَقْبِلُ","to welcome","স্বাগত জানানো",""],["اسْتَأْذَنَ يَسْتَأْذِنُ","to ask permission","অনুমতি চাওয়া",""]],
  rule:`<table class="mini"><tr><th>form</th><th>pattern</th><th>idea</th><th>example</th></tr>
<tr><td>VIII</td><td>{{افْتَعَلَ}}</td><td>effort, doing for yourself</td><td>{{جَمَعَ}} collect → {{اجْتَمَعَ}} gather</td></tr>
<tr><td>IX</td><td>{{افْعَلَّ}}</td><td>become a colour</td><td>{{احْمَرَّ}} turn red</td></tr>
<tr><td>X</td><td>{{اسْتَفْعَلَ}}</td><td>ask for</td><td>{{غَفَرَ}} forgive → {{اسْتَغْفَرَ}} ask forgiveness</td></tr></table>
<p>See all ten families together in <b>Grammar → The ten verb forms</b>.</p>`,
  ex:[["أَسْتَغْفِرُ اللهَ.","I ask Allah’s forgiveness."],["اسْتَمِعْ إِلَى الْمُدَرِّسِ.","Listen to the teacher."],["اجْتَمَعَ الطُّلَّابُ فِي الْقَاعَةِ.","The students gathered in the hall."],["اسْتَأْذَنْتُ الْمُدِيرَ.","I asked the headmaster for permission."]],
  build:[["أَسْتَغْفِرُ اللهَ","I ask Allah’s forgiveness."]],
  qs:[
    {q:"Which form means “ask for”?", o:["اسْتَفْعَلَ","افْتَعَلَ","فَاعَلَ"], a:0},
    {q:"{{غَفَرَ}} = forgive. “ask forgiveness” =", o:["اسْتَغْفَرَ","غَفَّرَ","انْغَفَرَ"], a:0}
  ]
},
{
  id:"b3-10", ar:"أَصْبَحَ وَصَارَ", title:"Kaana’s sisters: became, still", goal:"Use أَصْبَحَ, أَمْسَى, صَارَ and مَا زَالَ.",
  words:[["أَصْبَحَ","became (in the morning)","সকালে হলো",""],["أَمْسَى","became (in the evening)","সন্ধ্যায় হলো",""],["صَارَ","became","হয়ে গেল",""],["مَا زَالَ","still","এখনও",""],["ثَلْجٌ","ice, snow","বরফ","❄️"]],
  rule:`<p>These work just like {{كَانَ}}: the noun keeps damma, the news takes <b>fatha</b>.</p>
<ul><li>{{صَارَ}} = became: {{صَارَ الْمَاءُ ثَلْجًا}}</li>
<li>{{أَصْبَحَ}} = became (in the morning): {{أَصْبَحَ الْجَوُّ بَارِدًا}}</li>
<li>{{أَمْسَى}} = became (in the evening)</li>
<li>{{مَا زَالَ}} = still: {{مَا زَالَ أَخِي مَرِيضًا}}</li>
<li>{{لَيْسَ}} = is not (you met it in Book 2)</li></ul>`,
  ex:[["صَارَ الْمَاءُ ثَلْجًا.","The water became ice."],["أَصْبَحَ الْجَوُّ بَارِدًا.","The weather turned cold in the morning."],["مَا زَالَ أَخِي يَدْرُسُ.","My brother is still studying."],["فَأَصْبَحْتُمْ بِنِعْمَتِهِ إِخْوَانًا.","And by His favour you became brothers. (3:103)"]],
  build:[["صَارَ الْمَاءُ ثَلْجًا","The water became ice."]],
  qs:[
    {q:"{{أَصْبَحَ الْجَوُّ ___}}", o:["بَارِدًا","بَارِدٌ","بَارِدٍ"], a:0}
  ]
},
{
  id:"b3-11", ar:"لَا رَيْبَ", title:"There is no… at all", goal:"Use لَا to say “there is no … at all”.",
  words:[["لَا رَيْبَ","no doubt at all","কোনো সন্দেহ নেই",""],["لَا بَأْسَ","no harm, it’s fine","কোনো অসুবিধা নেই",""],["لَا شَكَّ","no doubt","নিঃসন্দেহে",""],["لَا دَاعِيَ","there is no need","প্রয়োজন নেই",""]],
  rule:`<p>This {{لَا|g}} says “there is <b>no</b> … <b>at all</b>”. It is called <i>laa of the whole kind</i>.</p>
<p>Its noun takes <b>one fatha</b>, with no “an”: {{لَا رَيْبَ فِيهِ}} = there is no doubt in it.</p>
<p>The most important sentence: {{لَا إِلَهَ إِلَّا اللهُ}} = there is no god at all except Allah.</p>`,
  ex:[["ذَلِكَ الْكِتَابُ لَا رَيْبَ فِيهِ.","That is the Book, there is no doubt in it. (2:2)"],["لَا إِلَهَ إِلَّا اللهُ.","There is no god except Allah."],["لَا طَالِبَ فِي الْفَصْلِ.","There is no student in the class."],["لَا بَأْسَ، طَهُورٌ إِنْ شَاءَ اللهُ.","No harm, it is a purification, if Allah wills."]],
  build:[["لَا طَالِبَ فِي الْفَصْلِ","There is no student in the class."]],
  qs:[
    {q:"{{لَا ___ فِي الْبَيْتِ}} (no man)", o:["رَجُلَ","رَجُلٌ","رَجُلًا"], a:0, x:"One fatha, no tanween."}
  ]
},
{
  id:"b3-12", ar:"جَاءَ مُبْتَسِمًا", title:"How? (the state) and which kind?", goal:"Say how someone did something, and what kind or how many.",
  words:[["مُبْتَسِمًا","smiling","হাসিমুখে","😊"],["ضَاحِكًا","laughing","হাসতে হাসতে","😂"],["مَاشِيًا","walking","হেঁটে","🚶"],["رَاكِبًا","riding","চড়ে",""],["مَالًا","in wealth","সম্পদে",""]],
  rule:`<p><b>The state</b> (<i>haal</i>) answers <b>how?</b> It takes <b>fatha</b> with “an”:</p>
<p>{{جَاءَ الطَّالِبُ مُبْتَسِمًا|g}} = The student came smiling.</p>
<p><b>The specifier</b> (<i>tamyeez</i>) answers <b>in what?</b> or <b>of what?</b> It also takes fatha:</p>
<ul><li>{{أَنَا أَكْثَرُ مِنْكَ مَالًا}} = I have more than you in wealth.</li>
<li>{{عِنْدِي عِشْرُونَ كِتَابًا}} = I have twenty books.</li></ul>`,
  ex:[["جَاءَ الطَّالِبُ مُبْتَسِمًا.","The student came smiling."],["رَجَعَ الْوَلَدُ ضَاحِكًا.","The boy came back laughing."],["ذَهَبْتُ إِلَى الْمَسْجِدِ مَاشِيًا.","I went to the mosque on foot."],["أَنَا أَكْثَرُ مِنْكَ مَالًا.","I have more wealth than you. (18:34)"]],
  build:[["جَاءَ الطَّالِبُ مُبْتَسِمًا","The student came smiling."]],
  qs:[
    {q:"{{دَخَلَ الْوَلَدُ الْفَصْلَ ___}} (laughing)", o:["ضَاحِكًا","ضَاحِكٌ","الضَّاحِكُ"], a:0}
  ]
},
{
  id:"b3-13", ar:"فَرِحْتُ فَرَحًا", title:"Very much, and because of", goal:"Make a verb stronger and give a reason.",
  words:[["فَرَحٌ","joy","আনন্দ","🎉"],["شَدِيدٌ","strong, intense","তীব্র",""],["احْتِرَامٌ","respect","সম্মান",""],["تَكْلِيمٌ","speaking","কথা বলা",""],["رَغْبَةٌ","desire","আগ্রহ",""]],
  rule:`<p><b>The absolute object</b> (<i>maf‘ool mutlaq</i>) repeats the verb as a noun to make it stronger:</p>
<p>{{فَرِحْتُ فَرَحًا شَدِيدًا|g}} = I was very, very happy.</p>
<p><b>The object of reason</b> (<i>maf‘ool li-ajlihi</i>) tells <b>why</b>, in fatha:</p>
<p>{{قُمْتُ احْتِرَامًا لِلْمُدَرِّسِ|b}} = I stood up out of respect for the teacher.</p>`,
  ex:[["فَرِحْتُ فَرَحًا شَدِيدًا.","I was extremely happy."],["وَكَلَّمَ اللهُ مُوسَى تَكْلِيمًا.","And Allah spoke to Musa directly. (4:164)"],["قُمْتُ احْتِرَامًا لِلْمُدَرِّسِ.","I stood up out of respect for the teacher."],["جِئْتُ رَغْبَةً فِي الْعِلْمِ.","I came out of a love of knowledge."]],
  build:[["فَرِحْتُ فَرَحًا شَدِيدًا","I was extremely happy."]],
  qs:[
    {q:"{{قُمْتُ ___ لِلْمُدَرِّسِ}} (out of respect)", o:["احْتِرَامًا","احْتِرَامٌ","احْتِرَامٍ"], a:0}
  ]
},
{
  id:"b3-14", ar:"مَسْجِدٌ وَمَلْعَبٌ", title:"Place words (مَفْعَل)", goal:"Make the name of a place from its verb. Finish the whole course!",
  words:[["مَسْجِدٌ","place of prostration (mosque)","সিজদার স্থান","🕌"],["مَلْعَبٌ","place of playing","খেলার মাঠ","⚽"],["مَطْبَخٌ","place of cooking","রান্নাঘর","🍳"],["مَكْتَبٌ","place of writing (office/desk)","লেখার জায়গা",""],["مَدْخَلٌ","entrance","প্রবেশপথ",""],["مَخْرَجٌ","exit","বাহিরপথ","🚪"],["مَطْعَمٌ","place of eating","রেস্তোরাঁ","🍽️"],["مَنْزِلٌ","place of staying (home)","বাসস্থান","🏠"],["مَشْرِقٌ","place of sunrise (east)","পূর্ব","🌅"],["مَغْرِبٌ","place of sunset (west)","পশ্চিম","🌇"]],
  rule:`<p>The name of a <b>place</b> (or time) starts with {{مَـ|g}} (fatha, unlike tools):</p>
<table class="mini"><tr><td>{{مَفْعَلٌ}}</td><td>{{لَعِبَ}} play → {{مَلْعَبٌ}} playground</td></tr>
<tr><td>{{مَفْعِلٌ}}</td><td>{{سَجَدَ}} prostrate → {{مَسْجِدٌ}} mosque</td></tr></table>
<p>Look back at Book 1: {{مَطْبَخٌ}}, {{مَكْتَبٌ}}, {{مَطْعَمٌ}}. You knew place words all along!</p>
<p class="win">Allahu akbar! You have reached the end of the course. Keep reviewing every day. 🌟</p>`,
  ex:[["صَلَّيْنَا فِي الْمَسْجِدِ.","We prayed in the mosque."],["الْأَوْلَادُ فِي الْمَلْعَبِ.","The children are in the playground."],["أَيْنَ الْمَخْرَجُ؟","Where is the exit?"],["رَبُّ الْمَشْرِقِ وَالْمَغْرِبِ.","Lord of the East and the West. (73:9)"]],
  build:[["أَيْنَ الْمَخْرَجُ؟","Where is the exit?"]],
  qs:[
    {q:"The place where you “play” ({{لَعِبَ}})", o:["مَلْعَبٌ","لَاعِبٌ","مِلْعَبٌ"], a:0},
    {q:"Place words start with…", o:["مَـ (fatha)","مِـ (kasra)","مُـ (damma)"], a:0, x:"Tools start with مِـ, place words with مَـ."}
  ]
}
];
