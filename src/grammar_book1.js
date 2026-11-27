// Grammar book, part 1: Book 1 level.
// Chapter: id, lvl, fam (true = a "family" chapter), t, ar, sum, body (HTML, {{arabic}}; <h3> = section), ex, warn, qs.
// Sentence breakdowns use <table class="parse"> with columns: word | job | ending | why.
window.GBOOK = (window.GBOOK || []).concat([
{
 id:"g-kalima", lvl:1, t:"The three kinds of words", ar:"أَقْسَامُ الْكَلِمَةِ",
 sum:"Every Arabic word is a noun, a verb or a particle. Learn the signs that tell them apart.",
 body:`<h3>One language, three boxes</h3>
<p>English grammar has eight parts of speech. Arabic grammarians put every word into just <b>three</b> boxes. Once you can sort a word into its box, you know which rules apply to it.</p>
<table><tr><th>Box</th><th>What it is</th><th>What it covers in English</th><th>Examples</th></tr>
<tr><td>{{اسْمٌ}} ism</td><td>a word with a meaning in itself and <b>no time</b> attached</td><td>nouns, pronouns, adjectives, many adverbs, names</td><td>{{بَيْتٌ}} {{هُوَ}} {{كَبِيرٌ}} {{مُحَمَّدٌ}} {{الْيَوْمَ}}</td></tr>
<tr><td>{{فِعْلٌ}} fi‘l</td><td>a word with a meaning <b>and a time</b> (past, present, command)</td><td>verbs</td><td>{{ذَهَبَ}} {{يَكْتُبُ}} {{اُكْتُبْ}}</td></tr>
<tr><td>{{حَرْفٌ}} harf</td><td>a word whose meaning only appears together with other words</td><td>prepositions, conjunctions, question and answer particles</td><td>{{فِي}} {{وَ}} {{هَلْ}} {{لَمْ}}</td></tr></table>
<h3>The four signs of a noun</h3>
<p>If a word can take <b>any one</b> of these, it is a noun:</p>
<ol><li><b>Tanween</b> (un / an / in): {{كِتَابٌ}}, {{رَجُلًا}}, {{بَيْتٍ}}.</li>
<li><b>Al-</b> at the front: {{الْكِتَابُ}}.</li>
<li><b>A preposition</b> before it: {{فِي الْبَيْتِ}}, {{مِنْ مَكَّةَ}}.</li>
<li><b>Being majroor</b> (kasra ending), for example as the owner in an idaafa: {{بَابُ الْبَيْتِ}}.</li></ol>
<p>Other signs: you can call it with {{يَا}} ({{يَا مُحَمَّدُ}}), and it can be the subject you talk about ({{الْبَيْتُ كَبِيرٌ}}).</p>
<h3>The signs of a verb</h3>
<table><tr><th>Verb</th><th>Signs</th><th>Examples</th></tr>
<tr><td>past</td><td>takes {{ـتُ}} / {{ـتَ}} / {{ـتِ}} (I, you) and the girl sign {{ـتْ}}</td><td>{{ذَهَبْتُ}}, {{ذَهَبَتْ}}</td></tr>
<tr><td>present</td><td>starts with {{أ ن ي ت}}; takes {{لَمْ}}, {{لَنْ}}, {{سَـ}}, {{سَوْفَ}}</td><td>{{لَمْ يَذْهَبْ}}, {{سَيَذْهَبُ}}</td></tr>
<tr><td>command</td><td>gives an order and takes the ending {{ـِي}} for a girl</td><td>{{اِجْلِسْ}}, {{اِجْلِسِي}}</td></tr></table>
<p>{{قَدْ}} can come before past and present verbs, but never before a noun.</p>
<h3>The particle</h3>
<p>A particle takes <b>none</b> of these signs. It never changes its ending (it is {{مَبْنِيٌّ}}), but many particles change the words <i>after</i> them. That is why they are so important: {{فِي}} makes the next noun majroor, {{لَمْ}} makes the next verb majzoom, {{إِنَّ}} makes the next noun mansoob.</p>
<h3>Sorting a real sentence</h3>
<table class="parse"><tr><th>Word</th><th>Box</th><th>How we know</th></tr>
<tr><td>{{ذَهَبَ}}</td><td>verb</td><td>past time; we can say {{ذَهَبْتُ}}</td></tr>
<tr><td>{{الطَّالِبُ}}</td><td>noun</td><td>it has al-</td></tr>
<tr><td>{{إِلَى}}</td><td>particle</td><td>it takes no signs and needs a noun after it</td></tr>
<tr><td>{{الْمَسْجِدِ}}</td><td>noun</td><td>al- and a preposition before it</td></tr></table>`,
 ex:[["ذَهَبَ الطَّالِبُ إِلَى الْمَسْجِدِ.","The student went to the mosque: verb, noun, particle, noun."],["بِسْمِ اللهِ الرَّحْمَنِ الرَّحِيمِ","In the name of Allah, the Most Merciful, the Very Merciful: particle + four nouns."],["هَلْ فَهِمْتَ الدَّرْسَ؟","Did you understand the lesson? particle, verb (+ pronoun), noun."]],
 warn:"Adjectives (big, new), pronouns (he, I) and words like الْيَوْمَ (today) are all nouns in Arabic, not separate kinds.",
 qs:[{q:"What kind of word is {{فِي}}?",o:["particle (harf)","noun (ism)","verb (fi‘l)"],a:0},{q:"Which word is a noun?",o:["كِتَابٌ","كَتَبَ","عَلَى"],a:0,x:"It has tanween, a sign of nouns."},{q:"Which word is a verb?",o:["يَلْعَبُ","مَلْعَبٌ","لَاعِبٌ"],a:0,x:"It starts with يَـ, a present-tense prefix."},{q:"{{كَبِيرٌ}} (big) is a…",o:["noun","verb","particle"],a:0,x:"Adjectives are nouns in Arabic."},{q:"Which can NOT come before a noun?",o:["قَدْ","الْ","فِي"],a:0},{q:"{{هُوَ}} (he) is a…",o:["noun","particle","verb"],a:0}]
},
{
 id:"g-gender", lvl:1, t:"Masculine and feminine", ar:"الْمُذَكَّرُ وَالْمُؤَنَّثُ",
 sum:"Every noun is masculine or feminine, and the words around it must match.",
 body:`<h3>Why gender matters</h3>
<p>In Arabic, gender is not only for people. A table, a car and the sun all have a gender, and pointing words, adjectives, verbs and pronouns must match it. If you know a noun’s gender you get four other words right.</p>
<p>{{هَذِهِ سَيَّارَةٌ جَدِيدَةٌ، هِيَ سَرِيعَةٌ}}: one feminine noun changes four words.</p>
<h3>The three written signs of the feminine</h3>
<table><tr><th>Sign</th><th>Examples</th></tr>
<tr><td>{{ة}} taa marbuta (the most common)</td><td>{{سَيَّارَةٌ}} {{مَدْرَسَةٌ}} {{طَالِبَةٌ}} {{شَجَرَةٌ}}</td></tr>
<tr><td>{{ى}} short alif (alif maqsura)</td><td>{{كُبْرَى}} the biggest (f.), {{ذِكْرَى}} memory, {{حُبْلَى}} pregnant</td></tr>
<tr><td>{{اءُ}} long alif + hamza</td><td>{{حَمْرَاءُ}} red (f.), {{صَحْرَاءُ}} desert, {{سَمْرَاءُ}} brown (f.)</td></tr></table>
<h3>Feminine with no sign</h3>
<ul><li><b>Females by meaning</b>: {{أُمٌّ}} mother, {{بِنْتٌ}} girl, {{أُخْتٌ}} sister, {{عَرُوسٌ}} bride, and girls’ names: {{مَرْيَمُ}}, {{زَيْنَبُ}}.</li>
<li><b>Body parts in pairs</b>: {{يَدٌ}}, {{رِجْلٌ}}, {{عَيْنٌ}}, {{أُذُنٌ}}, {{سَاقٌ}} (shin). Single body parts are masculine: {{رَأْسٌ}}, {{أَنْفٌ}}, {{فَمٌ}}.</li>
<li><b>Words to memorise</b>: {{أَرْضٌ}} earth, {{شَمْسٌ}} sun, {{نَارٌ}} fire, {{دَارٌ}} house, {{رِيحٌ}} wind, {{نَفْسٌ}} soul, {{حَرْبٌ}} war, {{بِئْرٌ}} well, {{سَمَاءٌ}} sky, {{طَرِيقٌ}} road (both), {{سُوقٌ}} market (both).</li>
<li><b>Countries and cities</b>: {{مِصْرُ}}, {{مَكَّةُ}}, {{الْمَدِينَةُ}}.</li>
<li><b>Plurals of things</b> act as feminine singular: {{الْكُتُبُ جَدِيدَةٌ}}.</li></ul>
<h3>Masculine words that end in ة</h3>
<p>Men’s names and a few titles: {{حَمْزَةُ}}, {{أُسَامَةُ}}, {{طَلْحَةُ}}, {{مُعَاوِيَةُ}}, {{خَلِيفَةٌ}} (caliph). They take masculine verbs: {{جَاءَ حَمْزَةُ}}.</p>
<h3>Making the feminine</h3>
<table><tr><th>Masculine</th><th>Feminine</th><th>Rule</th></tr>
<tr><td>{{مُدَرِّسٌ}}</td><td>{{مُدَرِّسَةٌ}}</td><td>add {{ة}} (most adjectives and jobs)</td></tr>
<tr><td>{{كَبِيرٌ}}</td><td>{{كَبِيرَةٌ}}</td><td>add {{ة}}</td></tr>
<tr><td>{{أَحْمَرُ}}</td><td>{{حَمْرَاءُ}}</td><td>colours: {{أَفْعَلُ}} → {{فَعْلَاءُ}}</td></tr>
<tr><td>{{أَكْبَرُ}}</td><td>{{كُبْرَى}}</td><td>“the -est” with al-: {{أَفْعَلُ}} → {{فُعْلَى}}</td></tr>
<tr><td>{{عَطْشَانُ}}</td><td>{{عَطْشَى}}</td><td>{{فَعْلَانُ}} → {{فَعْلَى}}</td></tr></table>
<p>Some words never take {{ة}} because they only describe women: {{حَامِلٌ}} (pregnant), {{مُرْضِعٌ}} (nursing mother).</p>
<h3>Matching in a sentence</h3>
<table class="parse"><tr><th>Word</th><th>Job</th><th>Gender</th><th>Why</th></tr>
<tr><td>{{هَذِهِ}}</td><td>pointing word</td><td>feminine</td><td>it points to {{الشَّمْسُ}}</td></tr>
<tr><td>{{الشَّمْسُ}}</td><td>the thing pointed to</td><td>feminine</td><td>a word to memorise</td></tr>
<tr><td>{{طَالِعَةٌ}}</td><td>news (khabar)</td><td>feminine</td><td>the news matches the topic</td></tr></table>`,
 ex:[["الشَّمْسُ طَالِعَةٌ.","The sun is rising."],["هَذِهِ يَدِي وَهَذِهِ عَيْنِي.","This is my hand and this is my eye."],["جَاءَ حَمْزَةُ.","Hamza came (a man’s name with ة)."],["وَالشَّمْسُ تَجْرِي لِمُسْتَقَرٍّ لَهَا","And the sun runs to its resting place (36:38): تَجْرِي is feminine."]],
 warn:"Don’t use هَذَا with أَرْضٌ, شَمْسٌ, نَارٌ or دَارٌ. They are feminine: هَذِهِ أَرْضٌ.",
 qs:[{q:"Which word is feminine?",o:["شَمْسٌ","قَمَرٌ","كِتَابٌ"],a:0},{q:"{{___ نَارٌ}}",o:["هَذِهِ","هَذَا"],a:0},{q:"Feminine of {{أَزْرَقُ}} (blue)",o:["زَرْقَاءُ","أَزْرَقَةٌ","زُرْقَى"],a:0},{q:"Which is masculine?",o:["رَأْسٌ","عَيْنٌ","يَدٌ"],a:0,x:"Only paired body parts are feminine."},{q:"{{جَاءَ ___}} (Usama came)",o:["أُسَامَةُ","أُسَامَةَ"],a:0},{q:"{{الْأَرْضُ ___}} (wide)",o:["وَاسِعَةٌ","وَاسِعٌ"],a:0}]
},
{
 id:"g-number", lvl:1, t:"Singular, dual and plural", ar:"الْمُفْرَدُ وَالْمُثَنَّى وَالْجَمْعُ",
 sum:"One, two, and three-or-more each have their own forms and endings.",
 body:`<h3>Three numbers</h3>
<p>English has singular and plural. Arabic has <b>three</b>: singular ({{مُفْرَدٌ}}), dual for exactly two ({{مُثَنًّى}}), and plural for three or more ({{جَمْعٌ}}).</p>
<h3>The dual: add ـَانِ / ـَيْنِ</h3>
<table><tr><th></th><th>raf‘ (subject)</th><th>nasb / jarr</th></tr>
<tr><td>{{طَالِبٌ}}</td><td>{{طَالِبَانِ}}</td><td>{{طَالِبَيْنِ}}</td></tr>
<tr><td>{{سَيَّارَةٌ}}</td><td>{{سَيَّارَتَانِ}}</td><td>{{سَيَّارَتَيْنِ}}</td></tr></table>
<p>{{ة}} opens into {{ت}}. In idaafa the {{ن}} drops: {{يَدَا الطِّفْلِ}} (the child’s two hands).</p>
<p>{{جَاءَ طَالِبَانِ}} (subject) · {{رَأَيْتُ طَالِبَيْنِ}} (object) · {{سَلَّمْتُ عَلَى طَالِبَيْنِ}} (after a preposition).</p>
<h3>The sound masculine plural: ـُونَ / ـِينَ</h3>
<p>Only for <b>rational males</b> (people), usually adjectives and job words: {{مُسْلِمٌ}} → {{مُسْلِمُونَ}}, {{مُدَرِّسٌ}} → {{مُدَرِّسُونَ}}.</p>
<p>raf‘: {{الْمُسْلِمُونَ}} · nasb and jarr: {{الْمُسْلِمِينَ}}. In idaafa the {{ن}} drops: {{مُسْلِمُو الْهِنْدِ}}, {{مُعَلِّمِي الْمَدْرَسَةِ}}.</p>
<h3>The sound feminine plural: ـَاتٌ</h3>
<p>{{طَالِبَةٌ}} → {{طَالِبَاتٌ}}, {{سَيَّارَةٌ}} → {{سَيَّارَاتٌ}}. Also many masculine things: {{حَيَوَانٌ}} → {{حَيَوَانَاتٌ}}, {{امْتِحَانٌ}} → {{امْتِحَانَاتٌ}}.</p>
<p>Special rule: in nasb it takes <b>kasra</b>, not fatha: {{خَلَقَ اللهُ السَّمَاوَاتِ}}.</p>
<h3>Broken plurals</h3>
<p>Most nouns use a <b>broken plural</b>: the word is rebuilt in a new pattern. You must learn each plural with its singular, but the patterns repeat:</p>
<table><tr><th>Pattern</th><th>Examples</th></tr>
<tr><td>{{أَفْعَالٌ}}</td><td>{{قَلَمٌ}} → {{أَقْلَامٌ}}, {{وَلَدٌ}} → {{أَوْلَادٌ}}, {{بَابٌ}} → {{أَبْوَابٌ}}, {{يَوْمٌ}} → {{أَيَّامٌ}}</td></tr>
<tr><td>{{فُعُولٌ}}</td><td>{{دَرْسٌ}} → {{دُرُوسٌ}}, {{بَيْتٌ}} → {{بُيُوتٌ}}, {{قَلْبٌ}} → {{قُلُوبٌ}}</td></tr>
<tr><td>{{فِعَالٌ}}</td><td>{{رَجُلٌ}} → {{رِجَالٌ}}, {{جَبَلٌ}} → {{جِبَالٌ}}, {{كَبِيرٌ}} → {{كِبَارٌ}}</td></tr>
<tr><td>{{فُعُلٌ}}</td><td>{{كِتَابٌ}} → {{كُتُبٌ}}, {{مَدِينَةٌ}} → {{مُدُنٌ}}, {{طَرِيقٌ}} → {{طُرُقٌ}}</td></tr>
<tr><td>{{فُعَلٌ}}</td><td>{{غُرْفَةٌ}} → {{غُرَفٌ}}, {{صُورَةٌ}} → {{صُوَرٌ}}</td></tr>
<tr><td>{{فُعَلَاءُ}}</td><td>{{عَالِمٌ}} → {{عُلَمَاءُ}}, {{وَزِيرٌ}} → {{وُزَرَاءُ}}</td></tr>
<tr><td>{{أَفْعِلَاءُ}}</td><td>{{صَدِيقٌ}} → {{أَصْدِقَاءُ}}, {{غَنِيٌّ}} → {{أَغْنِيَاءُ}}</td></tr>
<tr><td>{{فُعَّالٌ}}</td><td>{{طَالِبٌ}} → {{طُلَّابٌ}}, {{كَاتِبٌ}} → {{كُتَّابٌ}}</td></tr>
<tr><td>{{مَفَاعِلُ}}</td><td>{{مَسْجِدٌ}} → {{مَسَاجِدُ}}, {{مَكْتَبٌ}} → {{مَكَاتِبُ}}, {{مَدْرَسَةٌ}} → {{مَدَارِسُ}}</td></tr>
<tr><td>{{مَفَاعِيلُ}}</td><td>{{مِفْتَاحٌ}} → {{مَفَاتِيحُ}}, {{فِنْجَانٌ}} → {{فَنَاجِينُ}}</td></tr>
<tr><td>{{فَعَائِلُ}}</td><td>{{حَقِيبَةٌ}} → {{حَقَائِبُ}}, {{حَدِيقَةٌ}} → {{حَدَائِقُ}}</td></tr></table>
<p>The last four kinds ({{فُعَلَاءُ}}, {{أَفْعِلَاءُ}}, {{مَفَاعِلُ}}, {{مَفَاعِيلُ}}) never take tanween (see the chapter on diptotes).</p>
<h3>The golden rule for things</h3>
<p>A plural of <b>non-human</b> things behaves like one feminine word:</p>
<ul><li>pointing word: {{هَذِهِ كُتُبٌ}} (not {{هَؤُلَاءِ}})</li><li>adjective: {{كُتُبٌ جَدِيدَةٌ}}</li><li>pronoun: {{الْكُتُبُ… هِيَ لِي}}</li><li>verb: {{الْأَبْوَابُ فُتِحَتْ}}</li></ul>
<p>Human plurals keep plural agreement: {{هَؤُلَاءِ طُلَّابٌ جُدُدٌ، هُمْ مُجْتَهِدُونَ}}.</p>`,
 ex:[["فِي الْفَصْلِ طَالِبَانِ.","There are two students in the class."],["رَأَيْتُ الْمُسْلِمِينَ فِي الْمَسْجِدِ.","I saw the Muslims in the mosque."],["هَذِهِ أَقْلَامٌ جَدِيدَةٌ.","These are new pens."],["إِنَّ الْمُسْلِمِينَ وَالْمُسْلِمَاتِ","Truly the Muslim men and Muslim women (33:35)."]],
 warn:"Do not say هَؤُلَاءِ كُتُبٌ. Books are things: هَذِهِ كُتُبٌ.",
 qs:[{q:"Plural of {{دَرْسٌ}}",o:["دُرُوسٌ","أَدْرَاسٌ","دَرْسُونَ"],a:0},{q:"{{رَأَيْتُ ___}} (two teachers)",o:["مُدَرِّسَيْنِ","مُدَرِّسَانِ","مُدَرِّسُونَ"],a:0},{q:"{{شَكَرْتُ ___}} (the engineers)",o:["الْمُهَنْدِسِينَ","الْمُهَنْدِسُونَ"],a:0},{q:"{{هَذِهِ ___ كَبِيرَةٌ}}",o:["بُيُوتٌ","رِجَالٌ"],a:0,x:"Houses are things, so هَذِهِ and a feminine adjective fit."},{q:"Plural of {{مِفْتَاحٌ}}",o:["مَفَاتِيحُ","مِفْتَاحَاتٌ","مَفَاتِحُ"],a:0},{q:"{{رَأَيْتُ الطَّالِبَاتِ}}: why kasra after a verb?",o:["Feminine sound plurals take kasra in nasb","It is majroor","It is a mistake"],a:0}]
},
{
 id:"g-definite", lvl:1, t:"Indefinite and definite", ar:"النَّكِرَةُ وَالْمَعْرِفَةُ",
 sum:"Tanween means “a”. Six kinds of words are definite. Sun and moon letters.",
 body:`<h3>Nakira and ma‘rifa</h3>
<p>{{نَكِرَةٌ}} (indefinite) means any one of its kind: {{كِتَابٌ}} <i>a</i> book. {{مَعْرِفَةٌ}} (definite) means a known one: {{الْكِتَابُ}} <i>the</i> book.</p>
<p>Tanween is the sign of an indefinite noun. There is no word for “a” in Arabic.</p>
<h3>The six kinds of definite words</h3>
<table><tr><th>Kind</th><th>Examples</th></tr>
<tr><td>1. pronouns (the most definite)</td><td>{{أَنَا}}, {{هُوَ}}, {{ـكَ}}</td></tr>
<tr><td>2. proper names</td><td>{{مُحَمَّدٌ}}, {{مَكَّةُ}} (names keep tanween but are definite)</td></tr>
<tr><td>3. pointing words</td><td>{{هَذَا}}, {{تِلْكَ}}</td></tr>
<tr><td>4. relative pronouns</td><td>{{الَّذِي}}, {{الَّتِي}}</td></tr>
<tr><td>5. nouns with al-</td><td>{{الْبَيْتُ}}</td></tr>
<tr><td>6. nouns in idaafa with any of the above</td><td>{{كِتَابُ الطَّالِبِ}}, {{كِتَابِي}}, {{بَيْتُ مُحَمَّدٍ}}</td></tr></table>
<h3>Al- and tanween never meet</h3>
<p>{{كِتَابٌ}} → {{الْكِتَابُ}}. Adding al- removes tanween. {{الْكِتَابٌ}} is always wrong.</p>
<h3>Sun letters and moon letters</h3>
<p>The 14 <b>sun letters</b> are made with the tip of the tongue: {{ت ث د ذ ر ز س ش ص ض ط ظ ل ن}}. Before them the l of al- is silent and the next letter doubles (shadda): {{الشَّمْسُ}} ash-shams, {{الدَّرْسُ}} ad-dars, {{النُّورُ}} an-nur, {{الرَّجُلُ}} ar-rajul.</p>
<p>The 14 <b>moon letters</b> are all the others. The l is pronounced: {{الْقَمَرُ}} al-qamar, {{الْبَيْتُ}}, {{الْكِتَابُ}}, {{الْهِلَالُ}}.</p>
<p>A trick: {{ابْغِ حَجَّكَ وَخَفْ عَقِيمَهُ}} contains all 14 moon letters.</p>
<h3>The joining hamza</h3>
<p>The alif of al- is a <b>joining hamza</b> ({{هَمْزَةُ الْوَصْلِ}}). It is only heard at the very start. In the middle of speech it disappears: {{وَالْبَيْتُ}} = wal-baytu, {{فِي الْبَيْتِ}} = fil-bayti.</p>
<p>Other words with a joining hamza: {{اسْمٌ}}, {{ابْنٌ}}, {{ابْنَةٌ}}, {{امْرَأَةٌ}}, {{اثْنَانِ}}, and commands like {{اُكْتُبْ}}, {{اِجْلِسْ}}. Note {{بِسْمِ اللهِ}}: the alif of {{اسْم}} is not even written.</p>`,
 ex:[["الْكِتَابُ جَدِيدٌ.","The book is new."],["هَذَا كِتَابُ الْمُدَرِّسِ.","This is the teacher’s book (definite by idaafa)."],["وَالشَّمْسِ وَضُحَاهَا وَالْقَمَرِ إِذَا تَلَاهَا","By the sun and its brightness, and the moon when it follows it (91:1–2)."]],
 warn:"Never put الْ and tanween together: الْكِتَابٌ is wrong.",
 qs:[{q:"In {{النُّورُ}} we say…",o:["an-nuur","al-nuur"],a:0},{q:"Which is definite?",o:["كِتَابِي","كِتَابٌ"],a:0},{q:"Which is a moon letter?",o:["ق","ش","ن"],a:0},{q:"{{مُحَمَّدٌ}} has tanween. Is it definite?",o:["Yes, it is a name","No, tanween means indefinite"],a:0},{q:"Which is correct?",o:["الْبَابُ","الْبَابٌ","بَابُ"],a:0},{q:"In {{وَالْقَمَرِ}} the alif of al- is…",o:["silent","pronounced"],a:0}]
},
{
 id:"g-irab", lvl:1, t:"Changing endings (i‘raab)", ar:"الْإِعْرَابُ وَالْبِنَاءُ",
 sum:"The last vowel shows a word’s job. Learn the four states, their signs, and words that never change.",
 body:`<h3>What i‘raab is</h3>
<p><b>I‘raab</b> is the change at the end of a word, caused by the word that “works” on it (the {{عَامِلٌ}}). Like a uniform, the ending shows the word’s job in the sentence.</p>
<p>{{جَاءَ زَيْدٌ}} · {{رَأَيْتُ زَيْدًا}} · {{مَرَرْتُ بِزَيْدٍ}}: same word, three jobs, three endings.</p>
<h3>The four states</h3>
<table><tr><th>State</th><th>For</th><th>Main sign</th><th>Typical jobs</th></tr>
<tr><td>{{رَفْعٌ}} raf‘ → {{مَرْفُوعٌ}}</td><td>nouns and present verbs</td><td>damma</td><td>topic, news, doer</td></tr>
<tr><td>{{نَصْبٌ}} nasb → {{مَنْصُوبٌ}}</td><td>nouns and present verbs</td><td>fatha</td><td>object, after {{إِنَّ}}, news of {{كَانَ}}, after {{أَنْ}}/{{لَنْ}}</td></tr>
<tr><td>{{جَرٌّ}} jarr → {{مَجْرُورٌ}}</td><td>nouns only</td><td>kasra</td><td>after prepositions, the owner in idaafa</td></tr>
<tr><td>{{جَزْمٌ}} jazm → {{مَجْزُومٌ}}</td><td>present verbs only</td><td>sukun</td><td>after {{لَمْ}}, “don’t” {{لَا}}, in if-sentences</td></tr></table>
<h3>Substitute signs</h3>
<table><tr><th>Word type</th><th>raf‘</th><th>nasb</th><th>jarr</th></tr>
<tr><td>dual</td><td>{{ـَانِ}}</td><td>{{ـَيْنِ}}</td><td>{{ـَيْنِ}}</td></tr>
<tr><td>sound masc. plural</td><td>{{ـُونَ}}</td><td>{{ـِينَ}}</td><td>{{ـِينَ}}</td></tr>
<tr><td>sound fem. plural</td><td>damma</td><td><b>kasra</b></td><td>kasra</td></tr>
<tr><td>five nouns ({{أَبٌ}}, {{أَخٌ}}, {{ذُو}}…)</td><td>{{و}}</td><td>{{ا}}</td><td>{{ي}}</td></tr>
<tr><td>diptotes ({{أَحْمَدُ}}, {{مَسَاجِدُ}})</td><td>damma</td><td>fatha</td><td><b>fatha</b></td></tr>
<tr><td>five verbs ({{يَفْعَلُونَ}}…)</td><td>keeps {{ن}}</td><td>drops {{ن}}</td><td>—</td></tr></table>
<h3>Mu‘rab and mabni</h3>
<p>{{مُعْرَبٌ}} words change their ending: almost all nouns and the present verb.</p>
<p>{{مَبْنِيٌّ}} words are “built” on one fixed ending: all particles, the past verb, the command, pronouns, pointing words (except the duals), relative pronouns (except the duals), question words like {{مَنْ}} {{أَيْنَ}} {{كَيْفَ}}, and numbers 11–19. They still sit in a grammatical position; we just can’t see it. We say for example: {{مَنْ}} is “mabni on sukun, in the place of raf‘”.</p>
<h3>Hidden endings</h3>
<ul><li>{{الِاسْمُ الْمَقْصُورُ}}: ends in {{ى}} / {{ا}}. No ending ever shows: {{مُوسَى}}, {{الْمُسْتَشْفَى}}, {{عَصًا}}, {{هُدًى}}.</li>
<li>{{الِاسْمُ الْمَنْقُوصُ}}: ends in {{ي}}. Damma and kasra don’t show; fatha does: {{جَاءَ الْقَاضِي}}, {{رَأَيْتُ الْقَاضِيَ}}. Without al- the {{ي}} drops: {{قَاضٍ}}.</li>
<li>Words with “my”: {{كِتَابِي}}: the ending is hidden under the kasra.</li></ul>
<h3>Full breakdown</h3>
<table class="parse"><tr><th>Word</th><th>Job</th><th>Ending</th><th>Why</th></tr>
<tr><td>{{ذَبَحَ}}</td><td>past verb</td><td>fixed fatha</td><td>past verbs are mabni</td></tr>
<tr><td>{{زَيْدٌ}}</td><td>doer (faa‘il)</td><td>damma</td><td>the doer is marfoo‘</td></tr>
<tr><td>{{الدَّجَاجَةَ}}</td><td>object</td><td>fatha</td><td>the object is mansoob</td></tr>
<tr><td>{{بِـ}}</td><td>preposition</td><td>fixed kasra</td><td>particles are mabni</td></tr>
<tr><td>{{السِّكِّينِ}}</td><td>majroor</td><td>kasra</td><td>after the preposition {{بِـ}}</td></tr></table>`,
 ex:[["ذَبَحَ زَيْدٌ الدَّجَاجَةَ بِالسِّكِّينِ.","Zayd slaughtered the chicken with the knife."],["جَاءَ مُوسَى.","Musa came (the damma is hidden)."],["وَعَصَى آدَمُ رَبَّهُ","And Adam disobeyed his Lord (20:121): Adam is the doer, Rabb the object."]],
 warn:"Pronouns and question words never change. مَنْ stays مَنْ in every position.",
 qs:[{q:"Which word is mabni (never changes)?",o:["هَذَا","كِتَابٌ","رَجُلٌ"],a:0},{q:"The sign of jazm is…",o:["sukun","fatha","kasra"],a:0},{q:"Jarr is found on…",o:["nouns only","verbs only","both"],a:0},{q:"{{مَرَرْتُ بِأَحْمَدَ}}: why fatha after a preposition?",o:["Ahmad is a diptote","It is mansoob","It is a mistake"],a:0},{q:"In {{رَأَيْتُ الْقَاضِيَ}}, the ending…",o:["shows fatha","is hidden"],a:0},{q:"Raf‘ sign of the dual",o:["ـَانِ","ـَيْنِ","ـُونَ"],a:0}]
},
{
 id:"g-nominal", lvl:1, t:"The noun sentence", ar:"الْجُمْلَةُ الاسْمِيَّةُ: الْمُبْتَدَأُ وَالْخَبَرُ",
 sum:"Topic + news, both marfoo‘. The four kinds of news and when the news comes first.",
 body:`<h3>Two parts, no “is”</h3>
<p>A noun sentence starts with a noun. It has a <b>topic</b> ({{الْمُبْتَدَأُ}}) and <b>news</b> about it ({{الْخَبَرُ}}). Both are <b>marfoo‘</b>. There is no word for “is”; you add it in English.</p>
<p>{{الْبَيْتُ|g}} {{كَبِيرٌ|b}} = The house is big.</p>
<h3>Rules of the topic</h3>
<ul><li>It is usually <b>definite</b>: {{الْبَيْتُ}}, {{مُحَمَّدٌ}}, {{هَذَا}}, {{أَنَا}}.</li><li>It is marfoo‘.</li><li>It normally comes first.</li></ul>
<h3>Rules of the news</h3>
<ul><li>It is usually <b>indefinite</b>: {{كَبِيرٌ}}.</li><li>It is marfoo‘.</li><li>A one-word news matches the topic in gender and number: {{الْبِنْتُ صَغِيرَةٌ}}, {{الطُّلَّابُ مُجْتَهِدُونَ}}, {{الْبَيْتَانِ كَبِيرَانِ}}.</li></ul>
<h3>Four kinds of news</h3>
<table><tr><th>Kind</th><th>Example</th><th>Meaning</th></tr>
<tr><td>1. one word</td><td>{{الْمَسْجِدُ قَرِيبٌ}}</td><td>The mosque is near.</td></tr>
<tr><td>2. a verb sentence</td><td>{{الطَّالِبُ ذَهَبَ إِلَى الْمَكْتَبَةِ}}</td><td>The student went to the library.</td></tr>
<tr><td>3. a noun sentence</td><td>{{مُحَمَّدٌ أَبُوهُ طَبِيبٌ}}</td><td>Muhammad, his father is a doctor.</td></tr>
<tr><td>4. a phrase: preposition</td><td>{{الْكِتَابُ عَلَى الْمَكْتَبِ}}</td><td>The book is on the desk.</td></tr>
<tr><td>4. a phrase: place/time word</td><td>{{الْقِطُّ تَحْتَ السَّرِيرِ}}</td><td>The cat is under the bed.</td></tr></table>
<p>When the news is a sentence it must contain a pronoun that points back to the topic: {{أَبُوهُ}} (his father) points back to {{مُحَمَّدٌ}}.</p>
<h3>When the news comes first</h3>
<p>If the topic is <b>indefinite</b> and the news is a phrase, the news must come first. This is how Arabic says “there is / there are”:</p>
<ul><li>{{فِي الْبَيْتِ رَجُلٌ}} = There is a man in the house.</li><li>{{عِنْدِي سُؤَالٌ}} = I have a question.</li><li>{{لِكُلِّ شَيْءٍ سَبَبٌ}} = Everything has a reason.</li></ul>
<p>The news also comes first after a question word: {{أَيْنَ الْكِتَابُ؟}}, {{كَيْفَ حَالُكَ؟}}</p>
<h3>Sentence or phrase?</h3>
<table><tr><td>{{الْبَيْتُ كَبِيرٌ}}</td><td>full sentence: The house is big.</td></tr><tr><td>{{الْبَيْتُ الْكَبِيرُ}}</td><td>only a phrase: the big house (adjective)</td></tr><tr><td>{{الْبَيْتُ الْكَبِيرُ جَمِيلٌ}}</td><td>sentence: The big house is beautiful.</td></tr></table>
<h3>Breakdown</h3>
<table class="parse"><tr><th>Word</th><th>Job</th><th>Ending</th><th>Why</th></tr>
<tr><td>{{الطُّلَّابُ}}</td><td>topic (mubtada’)</td><td>damma</td><td>the topic is marfoo‘</td></tr>
<tr><td>{{فِي}}</td><td>preposition</td><td>fixed</td><td>a particle</td></tr>
<tr><td>{{الْفَصْلِ}}</td><td>majroor</td><td>kasra</td><td>after {{فِي}}; the phrase is the news</td></tr></table>`,
 ex:[["اللهُ أَكْبَرُ.","Allah is the Greatest."],["الْحَمْدُ لِلّٰهِ.","Praise is for Allah: the news is a phrase."],["مُحَمَّدٌ رَسُولُ اللهِ.","Muhammad is the Messenger of Allah (48:29)."],["عِنْدِي سُؤَالٌ.","I have a question: the news comes first."]],
 warn:"Both parts take damma. The news only becomes mansoob when إِنَّ, كَانَ or لَيْسَ comes in.",
 qs:[{q:"“The water is cold”",o:["الْمَاءُ بَارِدٌ","الْمَاءُ الْبَارِدُ","مَاءٌ بَارِدٌ"],a:0},{q:"{{فِي الْفَصْلِ ___}} (a student)",o:["طَالِبٌ","الطَّالِبُ","طَالِبًا"],a:0},{q:"{{الْبَنَاتُ ___}} (hard-working)",o:["مُجْتَهِدَاتٌ","مُجْتَهِدٌ","مُجْتَهِدَاتٍ"],a:0},{q:"In {{الطِّفْلُ يَلْعَبُ}}, the news is…",o:["a verb sentence","one word","a phrase"],a:0},{q:"Which is only a phrase, not a sentence?",o:["الْوَلَدُ الصَّغِيرُ","الْوَلَدُ صَغِيرٌ"],a:0},{q:"{{أَيْنَ ___؟}} (the bag)",o:["الْحَقِيبَةُ","الْحَقِيبَةَ","الْحَقِيبَةِ"],a:0}]
},
{
 id:"g-pronouns", lvl:1, fam:true, t:"Pronouns: the whole family", ar:"الضَّمَائِرُ",
 sum:"Detached, attached and hidden pronouns: every form and where it goes.",
 body:`<h3>Three kinds of pronoun</h3>
<p>A pronoun ({{ضَمِيرٌ}}) stands in for a noun. Arabic has three kinds: <b>detached</b> (a word on its own), <b>attached</b> (glued to another word), and <b>hidden</b> (understood but not written). All pronouns are mabni.</p>
<h3>1. Detached pronouns ({{الضَّمَائِرُ الْمُنْفَصِلَةُ}})</h3>
<table><tr><th></th><th>singular</th><th>dual</th><th>plural</th></tr>
<tr><td>3rd masc.</td><td>{{هُوَ}} he</td><td>{{هُمَا}} they two</td><td>{{هُمْ}} they</td></tr>
<tr><td>3rd fem.</td><td>{{هِيَ}} she</td><td>{{هُمَا}} they two</td><td>{{هُنَّ}} they</td></tr>
<tr><td>2nd masc.</td><td>{{أَنْتَ}} you</td><td>{{أَنْتُمَا}} you two</td><td>{{أَنْتُمْ}} you all</td></tr>
<tr><td>2nd fem.</td><td>{{أَنْتِ}} you</td><td>{{أَنْتُمَا}} you two</td><td>{{أَنْتُنَّ}} you all</td></tr>
<tr><td>1st</td><td>{{أَنَا}} I</td><td colspan="2">{{نَحْنُ}} we</td></tr></table>
<p>They are used as the topic: {{أَنَا طَالِبٌ}}, {{هُمْ فِي الْمَسْجِدِ}}. For things, {{هُوَ}} and {{هِيَ}} mean “it”: {{أَيْنَ الْكِتَابُ؟ هُوَ عَلَى الْمَكْتَبِ}}.</p>
<p>The detached <b>object</b> pronouns use {{إِيَّا}}: {{إِيَّايَ}}, {{إِيَّاكَ}}, {{إِيَّاهُ}}, {{إِيَّانَا}}… Putting the object first gives the meaning “only”: {{إِيَّاكَ نَعْبُدُ}} = You alone we worship.</p>
<h3>2. Attached pronouns ({{الضَّمَائِرُ الْمُتَّصِلَةُ}})</h3>
<table><tr><th>Person</th><th>Ending</th><th>On a noun (my, your…)</th><th>On a verb (me, you…)</th><th>On a preposition</th></tr>
<tr><td>I / me</td><td>{{ـي}} / {{ـنِي}}</td><td>{{كِتَابِي}}</td><td>{{نَصَرَنِي}}</td><td>{{لِي}}, {{مِنِّي}}</td></tr>
<tr><td>you (m)</td><td>{{ـكَ}}</td><td>{{كِتَابُكَ}}</td><td>{{نَصَرَكَ}}</td><td>{{لَكَ}}</td></tr>
<tr><td>you (f)</td><td>{{ـكِ}}</td><td>{{كِتَابُكِ}}</td><td>{{نَصَرَكِ}}</td><td>{{لَكِ}}</td></tr>
<tr><td>he / him</td><td>{{ـهُ}}</td><td>{{كِتَابُهُ}}</td><td>{{نَصَرَهُ}}</td><td>{{لَهُ}}, {{فِيهِ}}</td></tr>
<tr><td>she / her</td><td>{{ـهَا}}</td><td>{{كِتَابُهَا}}</td><td>{{نَصَرَهَا}}</td><td>{{لَهَا}}</td></tr>
<tr><td>you two / they two</td><td>{{ـكُمَا}} / {{ـهُمَا}}</td><td>{{كِتَابُكُمَا}}</td><td>{{نَصَرَهُمَا}}</td><td>{{لَهُمَا}}</td></tr>
<tr><td>we / us</td><td>{{ـنَا}}</td><td>{{كِتَابُنَا}}</td><td>{{نَصَرَنَا}}</td><td>{{لَنَا}}</td></tr>
<tr><td>you all (m / f)</td><td>{{ـكُمْ}} / {{ـكُنَّ}}</td><td>{{كِتَابُكُمْ}}</td><td>{{نَصَرَكُمْ}}</td><td>{{لَكُمْ}}</td></tr>
<tr><td>they (m / f)</td><td>{{ـهُمْ}} / {{ـهُنَّ}}</td><td>{{كِتَابُهُمْ}}</td><td>{{نَصَرَهُمْ}}</td><td>{{لَهُمْ}}</td></tr></table>
<p>On a noun the pronoun is <b>majroor</b> (it is the owner in an idaafa). On a verb it is <b>mansoob</b> (the object). After a preposition it is <b>majroor</b>.</p>
<h3>Spelling and sound rules</h3>
<ul><li><b>“Me” on a verb</b> needs an extra {{ن}} to protect the verb (nun al-wiqaya): {{عَلَّمَنِي}}, not {{عَلَّمِي}}. Also {{مِنِّي}}, {{عَنِّي}}, {{إِنِّي}}/{{إِنَّنِي}}.</li>
<li>{{ـهُ}} {{ـهُمْ}} {{ـهُمَا}} {{ـهُنَّ}} become {{ـهِ}} {{ـهِمْ}} {{ـهِمَا}} {{ـهِنَّ}} after kasra or {{ي}}: {{بِهِ}}, {{فِيهِمْ}}, {{عَلَيْهِ}}, {{كِتَابِهِ}}.</li>
<li>{{عَلَى}}, {{إِلَى}}, {{لَدَى}} turn their alif into {{ي}}: {{عَلَيْكَ}}, {{إِلَيْهِ}}, {{لَدَيْنَا}}.</li>
<li>A word ending in {{ة}} opens it: {{سَيَّارَةٌ}} → {{سَيَّارَتُهُ}}.</li>
<li>Before a joining hamza, {{ـهُمْ}} and {{ـكُمْ}} take damma: {{عَلَيْكُمُ السَّلَامُ}}, {{لَهُمُ الْجَنَّةُ}}.</li></ul>
<h3>3. Pronouns inside verbs (subject pronouns)</h3>
<p>In past verbs the doer is part of the ending: {{ذَهَبْتُ}} (I), {{ذَهَبْتَ}} (you), {{ذَهَبْنَا}} (we), {{ذَهَبُوا}} (they). In present verbs the prefix and ending show it: {{نَذْهَبُ}} (we), {{تَذْهَبِينَ}} (you, girl).</p>
<h3>4. The hidden pronoun ({{الضَّمِيرُ الْمُسْتَتِرُ}})</h3>
<p>In {{ذَهَبَ}} and {{يَذْهَبُ}} the doer {{هُوَ}} is hidden. In {{أَذْهَبُ}} it is {{أَنَا}}, in {{نَذْهَبُ}} {{نَحْنُ}}, in {{اِذْهَبْ}} {{أَنْتَ}}. You don’t see it, but it is the doer: {{مُحَمَّدٌ ذَهَبَ}} = Muhammad, he went.</p>
<h3>Two pronouns together</h3>
<p>A verb can carry a subject and an object pronoun: {{رَأَيْتُهُ}} (I saw him), {{عَلَّمْتُكُمْ}}. After {{ـتُمْ}} add a {{و}}: {{رَأَيْتُمُوهُ}} (you all saw him).</p>`,
 ex:[["إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ.","You alone we worship and You alone we ask for help (1:5)."],["أَعْطَانِي أَبِي قَلَمًا.","My father gave me a pen."],["هُوَ الَّذِي خَلَقَكُمْ.","He is the One who created you (6:2)."],["رَبِّي وَرَبُّكُمْ","my Lord and your Lord (3:51)."]],
 warn:"“He hit me” is ضَرَبَنِي, never ضَرَبَي. On a verb, “me” is always ـنِي.",
 qs:[{q:"“He helped me”",o:["نَصَرَنِي","نَصَرِي","نَصَرْتُ"],a:0},{q:"“in it” (masc.)",o:["فِيهِ","فِيهُ","فِيهَا"],a:0},{q:"“to you all” (m)",o:["إِلَيْكُمْ","إِلَاكُمْ","إِلَيْكُنَّ"],a:0},{q:"“her car”",o:["سَيَّارَتُهَا","سَيَّارَةُهَا","سَيَّارَتُهُ"],a:0},{q:"In {{يَكْتُبُ}}, the doer is…",o:["a hidden هُوَ","يَـ","not there"],a:0},{q:"“you all saw him”",o:["رَأَيْتُمُوهُ","رَأَيْتُمْهُ","رَأَوْهُ"],a:0},{q:"{{إِيَّاكَ نَعْبُدُ}}: why does the object come first?",o:["to mean “You alone”","it is a mistake","because it is a question"],a:0}]
},
{
 id:"g-demonstratives", lvl:1, fam:true, t:"Pointing words: the whole family", ar:"أَسْمَاءُ الْإِشَارَةِ",
 sum:"هَذَا, ذَلِكَ and every member of the family, with the three sentence patterns.",
 body:`<h3>The family</h3>
<table><tr><th></th><th>near (this / these)</th><th>far (that / those)</th></tr>
<tr><td>masc. singular</td><td>{{هَذَا}}</td><td>{{ذَلِكَ}}</td></tr>
<tr><td>fem. singular</td><td>{{هَذِهِ}}</td><td>{{تِلْكَ}}</td></tr>
<tr><td>masc. dual</td><td>{{هَذَانِ}} / {{هَذَيْنِ}}</td><td>{{ذَانِكَ}} / {{ذَيْنِكَ}}</td></tr>
<tr><td>fem. dual</td><td>{{هَاتَانِ}} / {{هَاتَيْنِ}}</td><td>{{تَانِكَ}} / {{تَيْنِكَ}}</td></tr>
<tr><td>plural (people)</td><td>{{هَؤُلَاءِ}}</td><td>{{أُولَئِكَ}}</td></tr></table>
<p>All are definite and mabni, except the duals, which change like any dual: {{هَذَانِ}} in raf‘, {{هَذَيْنِ}} in nasb and jarr.</p>
<p>Spelling: {{هَذَا}}, {{هَذِهِ}}, {{ذَلِكَ}}, {{هَؤُلَاءِ}}, {{أُولَئِكَ}} are pronounced with a long aa / uu that is not written.</p>
<h3>How {{ذَلِكَ}} is built</h3>
<p>{{ذَا}} (pointer) + {{لِ}} (shows distance) + {{كَ}} (to the person you are talking to). The {{كَ}} can change with the listener, as in the Qur’an: {{ذَلِكُمْ}} (that, to you all), {{ذَلِكُمَا}}. A shorter middle-distance form is {{ذَاكَ}}.</p>
<p>The {{هَا}} at the start of {{هَذَا}} just says “look!” ({{هَا}} of alerting). It never joins with the far {{لِ}}: {{هَذَلِكَ}} does not exist.</p>
<h3>Plurals of things</h3>
<p>For a plural of non-human things use the feminine singular: {{هَذِهِ كُتُبٌ}}, {{تِلْكَ أَيَّامٌ}}. {{هَؤُلَاءِ}} and {{أُولَئِكَ}} are for people.</p>
<h3>The three patterns</h3>
<table><tr><th>Pattern</th><th>Example</th><th>Meaning</th></tr>
<tr><td>pointer + indefinite noun</td><td>{{هَذَا كِتَابٌ}}</td><td>This <b>is</b> a book. (sentence)</td></tr>
<tr><td>pointer + noun with al-</td><td>{{هَذَا الْكِتَابُ}}</td><td>this book… (needs news)</td></tr>
<tr><td>pointer + al-noun + news</td><td>{{هَذَا الْكِتَابُ جَدِيدٌ}}</td><td>This book is new.</td></tr>
<tr><td>pointer + pronoun + al-noun</td><td>{{هَذَا هُوَ الْكِتَابُ}}</td><td>This is <b>the</b> book.</td></tr>
<tr><td>idaafa + pointer</td><td>{{كِتَابُ الطَّالِبِ هَذَا}}</td><td>this book of the student’s</td></tr></table>
<p>In the third pattern the al-noun is called {{بَدَلٌ}} (or {{نَعْتٌ}}): it follows the pointer and takes its ending: {{رَأَيْتُ هَذَا الرَّجُلَ}}, {{مَرَرْتُ بِهَذَا الرَّجُلِ}}.</p>
<h3>Breakdown</h3>
<table class="parse"><tr><th>Word</th><th>Job</th><th>Ending</th><th>Why</th></tr>
<tr><td>{{هَذَا}}</td><td>topic</td><td>mabni, in the place of raf‘</td><td>pointing words never change</td></tr>
<tr><td>{{الرَّجُلُ}}</td><td>badal (follows the pointer)</td><td>damma</td><td>it follows {{هَذَا}}, which is in raf‘</td></tr>
<tr><td>{{تَاجِرٌ}}</td><td>news</td><td>damma</td><td>the news is marfoo‘</td></tr></table>`,
 ex:[["ذَلِكَ الْكِتَابُ لَا رَيْبَ فِيهِ.","That is the Book, there is no doubt in it (2:2)."],["أُولَئِكَ هُمُ الْمُفْلِحُونَ.","Those are the successful ones (2:5)."],["إِنَّ هَذَا الْقُرْآنَ يَهْدِي لِلَّتِي هِيَ أَقْوَمُ","Truly this Qur’an guides to what is most upright (17:9)."],["هَاتَانِ بِنْتَانِ وَهَذَانِ وَلَدَانِ.","These are two girls and these are two boys."]],
 warn:"To say “This is the teacher”, add هُوَ: هَذَا هُوَ الْمُدَرِّسُ. Otherwise it means “this teacher…”.",
 qs:[{q:"“This is the book”",o:["هَذَا هُوَ الْكِتَابُ","هَذَا الْكِتَابُ"],a:0},{q:"“Those (men) are scholars”",o:["أُولَئِكَ عُلَمَاءُ","تِلْكَ عُلَمَاءُ","ذَلِكَ عُلَمَاءُ"],a:0},{q:"{{رَأَيْتُ ___ الرَّجُلَيْنِ}}",o:["هَذَيْنِ","هَذَانِ"],a:0},{q:"{{___ أَيَّامٌ جَمِيلَةٌ}} (these)",o:["هَذِهِ","هَؤُلَاءِ"],a:0},{q:"“this book of Muhammad’s”",o:["كِتَابُ مُحَمَّدٍ هَذَا","هَذَا كِتَابُ مُحَمَّدٍ"],a:0},{q:"Pointing to a far girl",o:["تِلْكَ","ذَلِكَ","هَذِهِ"],a:0}]
},
{
 id:"g-idafa", lvl:1, t:"Idaafa: possession", ar:"الْإِضَافَةُ",
 sum:"Two nouns joined into one: the thing + the owner. Rules, chains, adjectives and hidden meanings.",
 body:`<h3>What idaafa is</h3>
<p>Idaafa joins two nouns so the second describes or owns the first: {{كِتَابُ|g}} {{مُحَمَّدٍ|b}} = Muhammad’s book / the book of Muhammad.</p>
<p>The first noun is {{الْمُضَافُ}} (the thing); the second is {{الْمُضَافُ إِلَيْهِ}} (the owner).</p>
<h3>The five rules</h3>
<ol><li><b>The mudaaf never takes al- or tanween.</b> {{كِتَابُ}}, not {{الْكِتَابُ}} or {{كِتَابٌ}}.</li>
<li><b>The mudaaf takes whatever ending its job needs.</b> {{هَذَا كِتَابُ مُحَمَّدٍ}} (news), {{قَرَأْتُ كِتَابَ مُحَمَّدٍ}} (object), {{نَظَرْتُ فِي كِتَابِ مُحَمَّدٍ}} (after a preposition).</li>
<li><b>The mudaaf ilayhi is always majroor.</b></li>
<li><b>Duals and sound masculine plurals drop their {{ن}}.</b> {{مُدَرِّسَانِ}} → {{مُدَرِّسَا الْمَدْرَسَةِ}}; {{مُسْلِمُونَ}} → {{مُسْلِمُو الْهِنْدِ}}; {{مُعَلِّمِينَ}} → {{مُعَلِّمِي الْمَدْرَسَةِ}}.</li>
<li><b>Nothing comes between the two.</b> Adjectives and pointing words go after the whole idaafa.</li></ol>
<h3>Definite or not?</h3>
<p>The idaafa takes its definiteness from the owner: {{كِتَابُ الطَّالِبِ}} = the book of the student (definite). {{كِتَابُ طَالِبٍ}} = a student’s book (indefinite, but more specific than just “a book”).</p>
<h3>Chains</h3>
<p>Idaafas can be chained. Only the last word may have al-, and every word after the first is majroor: {{بَابُ بَيْتِ الْإِمَامِ}} (the door of the imam’s house), {{مِفْتَاحُ بَابِ بَيْتِ الْمُدِيرِ}}.</p>
<h3>Adding an adjective</h3>
<p>An adjective comes after the whole idaafa. Its ending tells you which noun it describes:</p>
<table><tr><td>{{بَيْتُ الْمُدِيرِ الْجَدِيدُ}}</td><td>the headmaster’s new house (damma, so it describes {{بَيْتُ}})</td></tr>
<tr><td>{{بَيْتُ الْمُدِيرِ الْجَدِيدِ}}</td><td>the new headmaster’s house (kasra, so it describes {{الْمُدِيرِ}})</td></tr></table>
<h3>The hidden preposition</h3>
<table><tr><th>Hidden</th><th>Meaning</th><th>Example</th></tr>
<tr><td>{{لِـ}}</td><td>belonging to</td><td>{{كِتَابُ زَيْدٍ}} = a book belonging to Zayd</td></tr>
<tr><td>{{مِنْ}}</td><td>made of, kind of</td><td>{{خَاتَمُ ذَهَبٍ}} = a ring of gold; {{ثَوْبُ قُطْنٍ}}</td></tr>
<tr><td>{{فِي}}</td><td>in (time or place)</td><td>{{صَلَاةُ اللَّيْلِ}} = prayer at night; {{مَكْرُ اللَّيْلِ}}</td></tr></table>
<h3>With pronouns</h3>
<p>An attached pronoun is the owner of an idaafa: {{كِتَابُهُ}} = his book. The noun is then definite, so its adjective takes al-: {{كِتَابُهُ الْجَدِيدُ}}.</p>
<h3>The five nouns</h3>
<p>{{أَبٌ}} father, {{أَخٌ}} brother, {{حَمٌ}} father-in-law, {{فُو}} mouth and {{ذُو}} owner show their ending with a long vowel when they are mudaaf (except before “my”):</p>
<table><tr><th></th><th>raf‘</th><th>nasb</th><th>jarr</th></tr>
<tr><td>father</td><td>{{أَبُو بَكْرٍ}}</td><td>{{أَبَا بَكْرٍ}}</td><td>{{أَبِي بَكْرٍ}}</td></tr>
<tr><td>brother</td><td>{{أَخُوهُ}}</td><td>{{أَخَاهُ}}</td><td>{{أَخِيهِ}}</td></tr>
<tr><td>owner of</td><td>{{ذُو عِلْمٍ}}</td><td>{{ذَا عِلْمٍ}}</td><td>{{ذِي عِلْمٍ}}</td></tr></table>
<p>With “my” they are normal: {{أَبِي}}, {{أَخِي}}. Without idaafa they are normal too: {{أَبٌ}}, {{أَخًا}}.</p>
<h3>Breakdown</h3>
<table class="parse"><tr><th>Word</th><th>Job</th><th>Ending</th><th>Why</th></tr>
<tr><td>{{قَرَأْتُ}}</td><td>verb + doer</td><td>fixed</td><td>past verb; {{ـتُ}} is the doer</td></tr>
<tr><td>{{كِتَابَ}}</td><td>object, mudaaf</td><td>fatha, no tanween</td><td>the object is mansoob; a mudaaf has no tanween</td></tr>
<tr><td>{{الْأُسْتَاذِ}}</td><td>mudaaf ilayhi</td><td>kasra</td><td>the owner is always majroor</td></tr></table>`,
 ex:[["رَسُولُ اللهِ ﷺ","the Messenger of Allah"],["قُلْ أَعُوذُ بِرَبِّ النَّاسِ","Say: I seek refuge in the Lord of mankind (114:1)."],["تَبَّتْ يَدَا أَبِي لَهَبٍ","Perish the two hands of Abu Lahab (111:1): a dual losing its ن, and a five-noun in jarr."],["مُدَرِّسُو الْمَدْرَسَةِ فِي الْفَصْلِ.","The school’s teachers are in the classroom."]],
 warn:"الْكِتَابُ مُحَمَّدٍ is wrong. The first noun of an idaafa never has al- or tanween.",
 qs:[{q:"“the doors of the mosque”",o:["أَبْوَابُ الْمَسْجِدِ","الْأَبْوَابُ الْمَسْجِدِ","أَبْوَابٌ الْمَسْجِدِ"],a:0},{q:"“the two teachers of the school”",o:["مُدَرِّسَا الْمَدْرَسَةِ","مُدَرِّسَانِ الْمَدْرَسَةِ"],a:0},{q:"{{ذَهَبْتُ مَعَ ___}} (Abu Bakr)",o:["أَبِي بَكْرٍ","أَبُو بَكْرٍ","أَبَا بَكْرٍ"],a:0},{q:"“the imam’s new car”",o:["سَيَّارَةُ الْإِمَامِ الْجَدِيدَةُ","سَيَّارَةُ الْإِمَامِ الْجَدِيدِ","السَّيَّارَةُ الْإِمَامِ الْجَدِيدَةُ"],a:0},{q:"{{رَأَيْتُ ___}} (his brother)",o:["أَخَاهُ","أَخُوهُ","أَخِيهِ"],a:0},{q:"{{خَاتَمُ ذَهَبٍ}} hides which preposition?",o:["مِنْ (made of)","لِـ (belongs to)","فِي (in)"],a:0},{q:"“the Muslims of India” (subject)",o:["مُسْلِمُو الْهِنْدِ","مُسْلِمُونَ الْهِنْدِ","مُسْلِمِي الْهِنْدِ"],a:0}]
},
{
 id:"g-naat", lvl:1, t:"Adjectives", ar:"النَّعْتُ (الصِّفَةُ)",
 sum:"The adjective follows its noun and copies it in four things.",
 body:`<h3>Position</h3>
<p>The adjective ({{النَّعْتُ}}) always comes <b>after</b> the noun it describes ({{الْمَنْعُوتُ}}): {{بَيْتٌ كَبِيرٌ}} = a big house.</p>
<h3>The four agreements</h3>
<table><tr><th>Agreement</th><th>Examples</th></tr>
<tr><td>1. case (ending)</td><td>{{رَجُلٌ كَرِيمٌ}} · {{رَأَيْتُ رَجُلًا كَرِيمًا}} · {{مَرَرْتُ بِرَجُلٍ كَرِيمٍ}}</td></tr>
<tr><td>2. definiteness</td><td>{{رَجُلٌ كَرِيمٌ}} · {{الرَّجُلُ الْكَرِيمُ}}</td></tr>
<tr><td>3. gender</td><td>{{رَجُلٌ كَرِيمٌ}} · {{امْرَأَةٌ كَرِيمَةٌ}}</td></tr>
<tr><td>4. number</td><td>{{رَجُلَانِ كَرِيمَانِ}} · {{رِجَالٌ كِرَامٌ}}</td></tr></table>
<h3>The exception: plurals of things</h3>
<p>A plural of non-human things takes a <b>feminine singular</b> adjective: {{كُتُبٌ جَدِيدَةٌ}}, {{أَيَّامٌ جَمِيلَةٌ}}, {{الْأَبْوَابُ الْمَفْتُوحَةُ}}.</p>
<h3>Adjective or news?</h3>
<table><tr><td>{{الْوَلَدُ الصَّغِيرُ}}</td><td>the small boy (adjective: both have al-)</td></tr>
<tr><td>{{الْوَلَدُ صَغِيرٌ}}</td><td>The boy is small. (news: al- + no al-)</td></tr>
<tr><td>{{وَلَدٌ صَغِيرٌ}}</td><td>a small boy (adjective)</td></tr></table>
<h3>Several adjectives</h3>
<p>You can stack them, each agreeing: {{بَيْتٌ كَبِيرٌ جَمِيلٌ}}, {{الْمَدِينَةُ الْمُنَوَّرَةُ الْجَمِيلَةُ}}.</p>
<h3>Describing a word with a pronoun</h3>
<p>A noun with a pronoun ending is definite, so its adjective needs al-: {{بَيْتِي الْجَدِيدُ}} (my new house), {{أُمُّهُ الْكَرِيمَةُ}}.</p>
<h3>Sentence adjectives</h3>
<p>After an <b>indefinite</b> noun, a whole sentence can be the adjective: {{رَأَيْتُ رَجُلًا يَقْرَأُ}} (I saw a man reading), {{هَذَا كِتَابٌ أَنْزَلْنَاهُ}} (this is a Book which We sent down).</p>
<h3>Breakdown</h3>
<table class="parse"><tr><th>Word</th><th>Job</th><th>Ending</th><th>Why</th></tr>
<tr><td>{{سَكَنْتُ}}</td><td>verb + doer</td><td>fixed</td><td>past verb</td></tr>
<tr><td>{{فِي}}</td><td>preposition</td><td>fixed</td><td>particle</td></tr>
<tr><td>{{بَيْتٍ}}</td><td>majroor</td><td>kasra + tanween</td><td>after {{فِي}}</td></tr>
<tr><td>{{وَاسِعٍ}}</td><td>adjective</td><td>kasra + tanween</td><td>copies {{بَيْتٍ}}: jarr, indefinite, masc., singular</td></tr></table>`,
 ex:[["اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ.","Guide us to the straight path (1:6)."],["هَذِهِ سَيَّارَةٌ جَدِيدَةٌ.","This is a new car."],["وَهَذَا كِتَابٌ أَنْزَلْنَاهُ مُبَارَكٌ","And this is a blessed Book which We sent down (6:92)."]],
 warn:"Arabic adjectives come after the noun: بَيْتٌ كَبِيرٌ, never كَبِيرٌ بَيْتٌ.",
 qs:[{q:"“in a big city”",o:["فِي مَدِينَةٍ كَبِيرَةٍ","فِي مَدِينَةٍ كَبِيرٍ","فِي الْمَدِينَةِ كَبِيرَةٍ"],a:0},{q:"“my new pen”",o:["قَلَمِي الْجَدِيدُ","قَلَمِي جَدِيدٌ"],a:0,x:"قَلَمِي جَدِيدٌ is a sentence: My pen is new."},{q:"“new books”",o:["كُتُبٌ جَدِيدَةٌ","كُتُبٌ جُدُدٌ","كُتُبٌ جَدِيدٌ"],a:0},{q:"{{رَأَيْتُ طَالِبَيْنِ ___}} (hard-working)",o:["مُجْتَهِدَيْنِ","مُجْتَهِدَانِ","مُجْتَهِدِينَ"],a:0},{q:"“the noble women”",o:["النِّسَاءُ الْكَرِيمَاتُ","النِّسَاءُ الْكَرِيمُ","النِّسَاءُ كَرِيمَاتٌ"],a:0},{q:"{{الْبَابُ مَفْتُوحٌ}} is…",o:["a sentence","a phrase"],a:0}]
},
{
 id:"g-prepositions", lvl:1, fam:true, t:"Prepositions: the whole family", ar:"حُرُوفُ الْجَرِّ وَالظُّرُوفُ",
 sum:"Every preposition with its meanings, and the place and time words that act like them.",
 body:`<h3>What they do</h3>
<p>A preposition ({{حَرْفُ جَرٍّ}}) comes before a noun and makes it <b>majroor</b>. Together they make a phrase ({{جَارٌّ وَمَجْرُورٌ}}) that can be news, or can tell where, when or how.</p>
<h3>The family, one by one</h3>
<table><tr><th>Preposition</th><th>Main meanings</th><th>Examples</th></tr>
<tr><td>{{مِنْ}}</td><td>from; some of; made of; than</td><td>{{خَرَجْتُ مِنَ الْبَيْتِ}} · {{أَكَلْتُ مِنَ التَّمْرِ}} (some of) · {{خَاتَمٌ مِنْ ذَهَبٍ}} · {{أَكْبَرُ مِنْهُ}}</td></tr>
<tr><td>{{إِلَى}}</td><td>to; until</td><td>{{ذَهَبْتُ إِلَى الْمَدْرَسَةِ}} · {{إِلَى اللِّقَاءِ}} (until we meet)</td></tr>
<tr><td>{{عَنْ}}</td><td>about; away from; on behalf of</td><td>{{سَأَلْتُ عَنِ الدَّرْسِ}} · {{رَضِيَ اللهُ عَنْهُ}}</td></tr>
<tr><td>{{عَلَى}}</td><td>on; over; against; must (duty)</td><td>{{الْكِتَابُ عَلَى الْمَكْتَبِ}} · {{عَلَيْكَ أَنْ تُصَلِّيَ}} (you must pray)</td></tr>
<tr><td>{{فِي}}</td><td>in; about; during</td><td>{{فِي الْفَصْلِ}} · {{فِي رَمَضَانَ}}</td></tr>
<tr><td>{{بِـ}}</td><td>with (a tool); by; in; at</td><td>{{كَتَبْتُ بِالْقَلَمِ}} · {{بِسْمِ اللهِ}} · {{مَرَرْتُ بِهِ}}</td></tr>
<tr><td>{{لِـ}}</td><td>for; belongs to; in order to</td><td>{{الْحَمْدُ لِلّٰهِ}} · {{هَذَا لِي}}</td></tr>
<tr><td>{{كَـ}}</td><td>like</td><td>{{وَجْهُهُ كَالْقَمَرِ}}</td></tr>
<tr><td>{{حَتَّى}}</td><td>until</td><td>{{سَلَامٌ هِيَ حَتَّى مَطْلَعِ الْفَجْرِ}} (97:5)</td></tr>
<tr><td>{{مُنْذُ}} / {{مُذْ}}</td><td>since; for (time)</td><td>{{مُنْذُ يَوْمِ الْجُمُعَةِ}}</td></tr>
<tr><td>{{رُبَّ}}</td><td>many a…</td><td>{{رُبَّ أَخٍ لَكَ لَمْ تَلِدْهُ أُمُّكَ}}</td></tr>
<tr><td>{{وَ}} {{تَ}} {{بِ}} (oath)</td><td>by…! (swearing)</td><td>{{وَاللهِ}} · {{تَاللهِ}} · {{بِاللهِ}}</td></tr>
<tr><td>{{خَلَا}} {{عَدَا}} {{حَاشَا}}</td><td>except</td><td>{{جَاءَ الْقَوْمُ خَلَا زَيْدٍ}}</td></tr></table>
<h3>Sound changes</h3>
<ul><li>{{مِنْ}} takes <b>fatha</b> before al-: {{مِنَ الْمَسْجِدِ}}. {{عَنْ}} takes <b>kasra</b>: {{عَنِ الْبَيْتِ}}.</li>
<li>{{لِـ}} + al- joins: {{لِلْبَيْتِ}}, {{لِلّٰهِ}}. With a pronoun it takes fatha: {{لَهُ}}, {{لَكَ}} (but {{لِي}}).</li>
<li>{{مِنْ}} / {{عَنْ}} + {{مَا}} / {{مَنْ}} merge: {{مِمَّا}}, {{مِمَّنْ}}, {{عَمَّا}}, {{عَمَّنْ}}.</li></ul>
<h3>Place and time words ({{ظُرُوفٌ}})</h3>
<p>These are nouns, not particles. They take <b>fatha</b> themselves (they are the {{مَفْعُولٌ فِيهِ}}) and make the following noun majroor as mudaaf ilayhi:</p>
<table><tr><th>Place</th><th></th><th>Time</th><th></th></tr>
<tr><td>{{فَوْقَ}} above</td><td>{{تَحْتَ}} under</td><td>{{قَبْلَ}} before</td><td>{{بَعْدَ}} after</td></tr>
<tr><td>{{أَمَامَ}} in front</td><td>{{خَلْفَ}} / {{وَرَاءَ}} behind</td><td>{{عِنْدَ}} at (time)</td><td>{{حِينَ}} when</td></tr>
<tr><td>{{بَيْنَ}} between</td><td>{{حَوْلَ}} around</td><td>{{يَوْمَ}} on the day of</td><td>{{لَيْلَةَ}} on the night of</td></tr>
<tr><td>{{عِنْدَ}} at, with</td><td>{{مَعَ}} with</td><td>{{صَبَاحَ}} in the morning of</td><td>{{مَسَاءَ}} in the evening of</td></tr>
<tr><td>{{دُونَ}} below, without</td><td>{{لَدَى}} at, with</td><td></td><td></td></tr></table>
<p>{{جَلَسْتُ أَمَامَ الْمُدَرِّسِ}} · {{صَلَّيْتُ قَبْلَ الْفَجْرِ}} · {{الْقِطُّ تَحْتَ السَّرِيرِ}}.</p>
<p>A preposition can come before a place word, which then becomes majroor: {{مِنْ تَحْتِهَا}} (from beneath it), {{مِنْ قَبْلُ}} (before), {{مِنْ عِنْدِ اللهِ}}.</p>
<h3>Verbs that need a preposition</h3>
<p>Many verbs connect to their object through a fixed preposition. Learn them as pairs: {{ذَهَبَ إِلَى}}, {{نَظَرَ إِلَى}}, {{سَأَلَ عَنْ}}, {{رَغِبَ فِي}} (want), {{رَغِبَ عَنْ}} (avoid), {{آمَنَ بِـ}}, {{اسْتَعَانَ بِـ}}, {{تَوَكَّلَ عَلَى}}, {{حَصَلَ عَلَى}}, {{بَحَثَ عَنْ}}, {{خَافَ مِنْ}}.</p>
<h3>Breakdown</h3>
<table class="parse"><tr><th>Word</th><th>Job</th><th>Ending</th><th>Why</th></tr>
<tr><td>{{جَلَسَ}}</td><td>verb</td><td>fixed</td><td>past verb</td></tr>
<tr><td>{{الطِّفْلُ}}</td><td>doer</td><td>damma</td><td>the doer is marfoo‘</td></tr>
<tr><td>{{بَيْنَ}}</td><td>place word (maf‘ool fihi)</td><td>fatha</td><td>zarf of place</td></tr>
<tr><td>{{أَبِيهِ}}</td><td>mudaaf ilayhi</td><td>{{ي}} (five nouns)</td><td>after a zarf</td></tr>
<tr><td>{{وَأُمِّهِ}}</td><td>joined by {{وَ}}</td><td>kasra</td><td>follows {{أَبِيهِ}}</td></tr></table>`,
 ex:[["سُبْحَانَ الَّذِي أَسْرَى بِعَبْدِهِ لَيْلًا مِنَ الْمَسْجِدِ الْحَرَامِ إِلَى الْمَسْجِدِ الْأَقْصَى","Glory be to Him who took His servant by night from al-Masjid al-Haram to al-Masjid al-Aqsa (17:1)."],["جَنَّاتٍ تَجْرِي مِنْ تَحْتِهَا الْأَنْهَارُ","gardens beneath which rivers flow (2:25)."],["وَعَلَى اللهِ فَلْيَتَوَكَّلِ الْمُؤْمِنُونَ","And upon Allah let the believers rely (3:122)."]],
 warn:"A place word itself takes fatha: قَبْلَ الصَّلَاةِ, not قَبْلُ الصَّلَاةِ.",
 qs:[{q:"{{سَأَلْتُ ___ الدَّرْسِ}} (about)",o:["عَنِ","عَنْ","مِنَ"],a:0},{q:"{{جَلَسْتُ أَمَامَ ___}}",o:["الْمُدَرِّسِ","الْمُدَرِّسُ","الْمُدَرِّسَ"],a:0},{q:"“I ate some of the dates”",o:["أَكَلْتُ مِنَ التَّمْرِ","أَكَلْتُ إِلَى التَّمْرِ","أَكَلْتُ عَنِ التَّمْرِ"],a:0},{q:"{{مِنْ}} + {{مَا}} =",o:["مِمَّا","مِنْمَا","مِمَّنْ"],a:0},{q:"“I rely on Allah”",o:["أَتَوَكَّلُ عَلَى اللهِ","أَتَوَكَّلُ إِلَى اللهِ","أَتَوَكَّلُ فِي اللهِ"],a:0},{q:"{{بَعْدَ}} is a…",o:["time word (noun)","particle","verb"],a:0},{q:"“for you” (m)",o:["لَكَ","لِكَ","لَكِ"],a:0}]
},
{
 id:"g-li-inda", lvl:1, t:"Saying “I have”", ar:"لِـ وَعِنْدَ وَمَعَ وَلَدَى",
 sum:"Arabic has no verb “to have”. Four small words share the job.",
 body:`<h3>The idea</h3>
<p>To say “I have”, Arabic says “<i>for me</i> is…” or “<i>with me</i> is…”. The owned thing is the topic (usually indefinite), so the phrase comes first: {{لِي أَخٌ}} = I have a brother.</p>
<h3>The four words</h3>
<table><tr><th>Word</th><th>Use</th><th>Examples</th></tr>
<tr><td>{{لِـ}}</td><td>lasting ties that can’t be given away: relatives, body parts, parts of a thing</td><td>{{لِي أَخٌ}} · {{لَهُ عَيْنَانِ}} · {{لِلْبَيْتِ بَابَانِ}} (the house has two doors)</td></tr>
<tr><td>{{عِنْدَ}}</td><td>things you own; also “at someone’s place”</td><td>{{عِنْدِي سَيَّارَةٌ}} · {{الْمُدَرِّسُ عِنْدَ الْمُدِيرِ}} (with the headmaster)</td></tr>
<tr><td>{{مَعَ}}</td><td>with you right now, on you</td><td>{{مَعِي قَلَمٌ}} (I have a pen on me) · {{هَلْ مَعَكَ مَالٌ؟}}</td></tr>
<tr><td>{{لَدَى}}</td><td>formal “at, with”</td><td>{{لَدَيْنَا ضُيُوفٌ}} (we have guests)</td></tr></table>
<h3>Past, future and negative</h3>
<ul><li>Past: add {{كَانَ}}: {{كَانَ عِنْدِي قَلَمٌ}} (I had a pen). The owned thing is still marfoo‘ (it is the noun of {{كَانَ}}).</li>
<li>Future: {{سَيَكُونُ لَكَ}}.</li>
<li>Negative: {{لَيْسَ عِنْدِي}} / {{مَا عِنْدِي}} (I don’t have), {{لَيْسَ لِي أَخٌ}}.</li></ul>
<h3>Same word, different meaning</h3>
<table><tr><td>{{لِي أَخٌ}}</td><td>I have a brother (he exists).</td></tr>
<tr><td>{{أَخِي عِنْدِي}}</td><td>My brother is staying with me.</td></tr>
<tr><td>{{أَخِي مَعِي}}</td><td>My brother is with me (here, now).</td></tr></table>
<h3>Breakdown</h3>
<table class="parse"><tr><th>Word</th><th>Job</th><th>Ending</th><th>Why</th></tr>
<tr><td>{{عِنْدَ}}</td><td>place word, early news</td><td>fatha</td><td>zarf; the phrase is the news, placed first</td></tr>
<tr><td>{{ـي}}</td><td>mudaaf ilayhi</td><td>hidden</td><td>pronoun</td></tr>
<tr><td>{{سُؤَالٌ}}</td><td>late topic</td><td>damma</td><td>an indefinite topic comes after the news</td></tr></table>`,
 ex:[["لِي ثَلَاثَةُ إِخْوَةٍ.","I have three brothers."],["هَلْ عِنْدَكَ سُؤَالٌ؟","Do you have a question?"],["لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ","To Him belongs what is in the heavens and the earth (2:255)."],["وَعِنْدَهُ مَفَاتِحُ الْغَيْبِ","And with Him are the keys of the unseen (6:59)."]],
 warn:"For a brother or sister, say لِي أَخٌ, not عِنْدِي أَخٌ.",
 qs:[{q:"“I have a sister”",o:["لِي أُخْتٌ","مَعِي أُخْتٌ"],a:0},{q:"“Do you have a pen (on you)?”",o:["هَلْ مَعَكَ قَلَمٌ؟","هَلْ لَكَ قَلَمٌ؟"],a:0},{q:"“I had a car”",o:["كَانَ عِنْدِي سَيَّارَةٌ","كَانَ عِنْدِي سَيَّارَةً"],a:0,x:"The owned thing is the noun of كَانَ, so it stays marfoo‘."},{q:"“The car has four doors”",o:["لِلسَّيَّارَةِ أَرْبَعَةُ أَبْوَابٍ","مَعَ السَّيَّارَةِ أَرْبَعَةُ أَبْوَابٍ"],a:0},{q:"“I don’t have money”",o:["لَيْسَ عِنْدِي مَالٌ","لَا عِنْدِي مَالٌ"],a:0}]
},
{
 id:"g-numbers", lvl:1, fam:true, t:"Numbers", ar:"الْعَدَدُ وَالْمَعْدُودُ",
 sum:"1–2 agree, 3–10 do the opposite, 11–99 take one noun in fatha, 100s take one noun in kasra.",
 body:`<h3>The big picture</h3>
<table><tr><th>Number</th><th>Gender of the number</th><th>The counted noun</th><th>Example</th></tr>
<tr><td>1, 2</td><td>same as the noun (they follow it as adjectives)</td><td>—</td><td>{{كِتَابٌ وَاحِدٌ}}, {{بِنْتَانِ اثْنَتَانِ}}</td></tr>
<tr><td>3–10</td><td><b>opposite</b> to the singular noun</td><td>plural, majroor</td><td>{{ثَلَاثَةُ رِجَالٍ}}, {{ثَلَاثُ نِسَاءٍ}}</td></tr>
<tr><td>11, 12</td><td>both parts the same as the noun</td><td>singular, mansoob</td><td>{{أَحَدَ عَشَرَ كَوْكَبًا}}, {{اثْنَتَا عَشْرَةَ عَيْنًا}}</td></tr>
<tr><td>13–19</td><td>units opposite, {{عَشَرَ}}/{{عَشْرَةَ}} the same</td><td>singular, mansoob</td><td>{{ثَلَاثَةَ عَشَرَ طَالِبًا}}, {{ثَلَاثَ عَشْرَةَ طَالِبَةً}}</td></tr>
<tr><td>20, 30 … 90</td><td>one form for both</td><td>singular, mansoob</td><td>{{عِشْرُونَ رَجُلًا}}, {{تِسْعُونَ امْرَأَةً}}</td></tr>
<tr><td>21–99</td><td>unit as above + {{وَ}} + tens</td><td>singular, mansoob</td><td>{{خَمْسَةٌ وَعِشْرُونَ طَالِبًا}}</td></tr>
<tr><td>100, 1000</td><td>one form for both</td><td>singular, majroor</td><td>{{مِائَةُ رَجُلٍ}}, {{أَلْفُ سَنَةٍ}}</td></tr></table>
<h3>Why “opposite” for 3–10?</h3>
<p>Look at the <b>singular</b> of the counted noun. {{رَجُلٌ}} is masculine, so the number takes {{ة}}: {{ثَلَاثَةُ رِجَالٍ}}. {{امْرَأَةٌ}} is feminine, so the number has no {{ة}}: {{ثَلَاثُ نِسَاءٍ}}. Even {{أَيَّامٌ}} (from {{يَوْمٌ}}, masculine) → {{سَبْعَةُ أَيَّامٍ}}; {{لَيَالٍ}} (from {{لَيْلَةٌ}}) → {{سَبْعُ لَيَالٍ}}.</p>
<h3>The endings of numbers</h3>
<ul><li>3–10 change like normal nouns: {{جَاءَ ثَلَاثَةُ رِجَالٍ}}, {{رَأَيْتُ ثَلَاثَةَ رِجَالٍ}}.</li>
<li>11–19 are fixed on fatha (mabni), except the {{اثْنَا}}/{{اثْنَتَا}} of 12, which becomes {{اثْنَيْ}}/{{اثْنَتَيْ}} in nasb and jarr.</li>
<li>Tens act like sound plurals: {{عِشْرُونَ}} / {{عِشْرِينَ}}.</li>
<li>{{مِائَتَانِ}} = 200, {{ثَلَاثُمِائَةٍ}} = 300, {{أَلْفَانِ}} = 2000, {{ثَلَاثَةُ آلَافٍ}} = 3000.</li></ul>
<h3>Order words (first, second…)</h3>
<table><tr><th>m.</th><th>f.</th><th>m.</th><th>f.</th></tr>
<tr><td>{{الْأَوَّلُ}}</td><td>{{الْأُولَى}}</td><td>{{السَّادِسُ}}</td><td>{{السَّادِسَةُ}}</td></tr>
<tr><td>{{الثَّانِي}}</td><td>{{الثَّانِيَةُ}}</td><td>{{السَّابِعُ}}</td><td>{{السَّابِعَةُ}}</td></tr>
<tr><td>{{الثَّالِثُ}}</td><td>{{الثَّالِثَةُ}}</td><td>{{الثَّامِنُ}}</td><td>{{الثَّامِنَةُ}}</td></tr>
<tr><td>{{الرَّابِعُ}}</td><td>{{الرَّابِعَةُ}}</td><td>{{التَّاسِعُ}}</td><td>{{التَّاسِعَةُ}}</td></tr>
<tr><td>{{الْخَامِسُ}}</td><td>{{الْخَامِسَةُ}}</td><td>{{الْعَاشِرُ}}</td><td>{{الْعَاشِرَةُ}}</td></tr></table>
<p>They are adjectives and agree normally: {{الدَّرْسُ الثَّالِثُ}}, {{السَّاعَةُ الْعَاشِرَةُ}}, {{الْيَوْمُ الْحَادِيَ عَشَرَ}}.</p>
<h3>Asking with كَمْ</h3>
<p>{{كَمْ}} (how many) + singular noun in fatha: {{كَمْ كِتَابًا قَرَأْتَ؟}} With a preposition, the noun is majroor: {{بِكَمْ رِيَالٍ؟}}</p>
<h3>Breakdown</h3>
<table class="parse"><tr><th>Word</th><th>Job</th><th>Ending</th><th>Why</th></tr>
<tr><td>{{قَرَأْتُ}}</td><td>verb + doer</td><td>fixed</td><td>past verb</td></tr>
<tr><td>{{خَمْسَةَ}}</td><td>object, mudaaf</td><td>fatha</td><td>object; {{ة}} because {{كِتَابٌ}} is masculine</td></tr>
<tr><td>{{كُتُبٍ}}</td><td>counted noun</td><td>kasra</td><td>3–10 take a majroor plural</td></tr></table>`,
 ex:[["إِنِّي رَأَيْتُ أَحَدَ عَشَرَ كَوْكَبًا","I saw eleven stars (12:4)."],["سَخَّرَهَا عَلَيْهِمْ سَبْعَ لَيَالٍ وَثَمَانِيَةَ أَيَّامٍ","He set it upon them for seven nights and eight days (69:7)."],["فَلَبِثَ فِيهِمْ أَلْفَ سَنَةٍ إِلَّا خَمْسِينَ عَامًا","He stayed among them a thousand years less fifty (29:14)."]],
 warn:"ثَلَاثَةُ بَنَاتٍ is wrong. بِنْتٌ is feminine, so the number has no ة: ثَلَاثُ بَنَاتٍ.",
 qs:[{q:"“five books”",o:["خَمْسَةُ كُتُبٍ","خَمْسُ كُتُبٍ","خَمْسَةُ كِتَابًا"],a:0},{q:"“thirty students”",o:["ثَلَاثُونَ طَالِبًا","ثَلَاثُونَ طُلَّابٍ","ثَلَاثُونَ طَالِبٍ"],a:0},{q:"“seven nights”",o:["سَبْعُ لَيَالٍ","سَبْعَةُ لَيَالٍ"],a:0},{q:"“fourteen girls”",o:["أَرْبَعَ عَشْرَةَ بِنْتًا","أَرْبَعَةَ عَشَرَ بِنْتًا","أَرْبَعَ عَشْرَةَ بَنَاتٍ"],a:0},{q:"“a hundred men”",o:["مِائَةُ رَجُلٍ","مِائَةُ رِجَالٍ","مِائَةُ رَجُلًا"],a:0},{q:"“the third lesson”",o:["الدَّرْسُ الثَّالِثُ","الثَّالِثُ الدَّرْسُ","الدَّرْسُ ثَلَاثَةٌ"],a:0},{q:"{{كَمْ ___ فِي الْفَصْلِ؟}}",o:["طَالِبًا","طُلَّابٌ","طَالِبٍ"],a:0}]
},
{
 id:"g-questions", lvl:1, fam:true, t:"Question words: the whole family", ar:"أَدَوَاتُ الِاسْتِفْهَامِ",
 sum:"Every way to ask a question, and what comes after each word.",
 body:`<h3>Two kinds of question tool</h3>
<p>Two are <b>particles</b> for yes/no questions: {{هَلْ}} and {{أَ}}. All the others are <b>nouns</b> asking for information. All come at the start of the sentence, and all are mabni except {{أَيُّ}}.</p>
<h3>Yes/no questions: هَلْ and أَ</h3>
<p>{{هَلْ فَهِمْتَ؟}} = {{أَفَهِمْتَ؟}} Did you understand?</p>
<ul><li>{{أَ}} can come before a negative ({{أَلَمْ}}, {{أَلَيْسَ}}); {{هَلْ}} cannot.</li>
<li>{{أَ}} can ask “this or that?” with {{أَمْ}}: {{أَشَايٌ تُرِيدُ أَمْ قَهْوَةٌ؟}}</li>
<li>When {{أَ}} meets al-, they join into {{آ}}: {{آلْمُدِيرُ جَاءَ؟}}</li>
<li>Answers: {{نَعَمْ}} (yes), {{لَا}} (no), {{بَلَى}} (yes! to a negative question).</li></ul>
<h3>The information words</h3>
<table><tr><th>Word</th><th>Asks about</th><th>Example</th></tr>
<tr><td>{{مَا}}</td><td>what? (things, before a noun)</td><td>{{مَا هَذَا؟}} · {{مَا اسْمُكَ؟}}</td></tr>
<tr><td>{{مَاذَا}}</td><td>what? (before a verb)</td><td>{{مَاذَا تَقْرَأُ؟}}</td></tr>
<tr><td>{{مَنْ}}</td><td>who?</td><td>{{مَنْ هَذَا؟}} · {{مَنْ جَاءَ؟}}</td></tr>
<tr><td>{{لِمَنْ}}</td><td>whose?</td><td>{{لِمَنْ هَذَا الْقَلَمُ؟}}</td></tr>
<tr><td>{{أَيْنَ}}</td><td>where?</td><td>{{أَيْنَ الْكِتَابُ؟}}</td></tr>
<tr><td>{{مِنْ أَيْنَ}}</td><td>from where?</td><td>{{مِنْ أَيْنَ أَنْتَ؟}}</td></tr>
<tr><td>{{إِلَى أَيْنَ}}</td><td>where to?</td><td>{{إِلَى أَيْنَ تَذْهَبُ؟}}</td></tr>
<tr><td>{{مَتَى}}</td><td>when?</td><td>{{مَتَى رَجَعْتَ؟}}</td></tr>
<tr><td>{{كَيْفَ}}</td><td>how?</td><td>{{كَيْفَ حَالُكَ؟}}</td></tr>
<tr><td>{{كَمْ}}</td><td>how many? (+ singular in fatha)</td><td>{{كَمْ أَخًا لَكَ؟}}</td></tr>
<tr><td>{{بِكَمْ}}</td><td>how much (price)?</td><td>{{بِكَمْ هَذَا؟}}</td></tr>
<tr><td>{{لِمَاذَا}} / {{لِمَ}}</td><td>why?</td><td>{{لِمَاذَا تَأَخَّرْتَ؟}} · {{لِمَ تَقُولُونَ مَا لَا تَفْعَلُونَ}}</td></tr>
<tr><td>{{أَيُّ}} / {{أَيَّةُ}}</td><td>which? (changes its ending; is mudaaf)</td><td>{{أَيُّ كِتَابٍ هَذَا؟}} · {{فِي أَيِّ يَوْمٍ؟}}</td></tr>
<tr><td>{{أَيَّانَ}}</td><td>when? (formal, about the future)</td><td>{{أَيَّانَ يَوْمُ الدِّينِ}} (51:12)</td></tr>
<tr><td>{{أَنَّى}}</td><td>how? from where?</td><td>{{أَنَّى لَكِ هَذَا}} (3:37)</td></tr></table>
<h3>Word order after a question word</h3>
<p>The question word comes first, then the rest of the sentence in normal order: {{أَيْنَ تَسْكُنُ؟}}, {{مَتَى يَبْدَأُ الدَّرْسُ؟}}. After {{مَا}}/{{مَنْ}} + a noun, the noun is the topic: {{مَنْ أَنْتَ؟}}</p>
<h3>Breakdown</h3>
<table class="parse"><tr><th>Word</th><th>Job</th><th>Ending</th><th>Why</th></tr>
<tr><td>{{كَمْ}}</td><td>question word, object</td><td>mabni, in the place of nasb</td><td>it asks about what was read</td></tr>
<tr><td>{{كِتَابًا}}</td><td>tamyeez (what kind)</td><td>fatha + tanween</td><td>after {{كَمْ}} the noun is singular and mansoob</td></tr>
<tr><td>{{قَرَأْتَ}}</td><td>verb + doer</td><td>fixed</td><td>past verb, {{ـتَ}} = you</td></tr></table>`,
 ex:[["مَنْ رَبُّكَ؟ وَمَا دِينُكَ؟ وَمَنْ نَبِيُّكَ؟","Who is your Lord? What is your religion? Who is your prophet?"],["أَلَمْ نَشْرَحْ لَكَ صَدْرَكَ","Did We not open your heart for you? (94:1)"],["فَبِأَيِّ آلَاءِ رَبِّكُمَا تُكَذِّبَانِ","So which of the favours of your Lord will you deny? (55:13)"]],
 warn:"Use مَاذَا before a verb (مَاذَا تَقْرَأُ؟) and مَا before a noun (مَا اسْمُكَ؟).",
 qs:[{q:"{{___ تَأْكُلُ؟}} (what)",o:["مَاذَا","مَنْ","كَمْ"],a:0},{q:"{{___ أَخًا لَكَ؟}}",o:["كَمْ","كَيْفَ","مَتَى"],a:0},{q:"“Whose is this pen?”",o:["لِمَنْ هَذَا الْقَلَمُ؟","مَنْ هَذَا الْقَلَمُ؟","لِمَاذَا هَذَا الْقَلَمُ؟"],a:0},{q:"{{فِي ___ سَاعَةٍ؟}} (which)",o:["أَيِّ","أَيُّ","أَيَّ"],a:0,x:"After فِي, أَيّ is majroor."},{q:"Which can come before a negative?",o:["أَ","هَلْ"],a:0},{q:"“Where are you going?”",o:["إِلَى أَيْنَ تَذْهَبُ؟","مِنْ أَيْنَ تَذْهَبُ؟"],a:0}]
},
{
 id:"g-past", lvl:1, t:"The past verb", ar:"الْفِعْلُ الْمَاضِي",
 sum:"The base form of every verb, its 14 persons, and how it agrees with its doer.",
 body:`<h3>The base form</h3>
<p>Dictionaries list verbs by their past “he” form: {{كَتَبَ}} (he wrote). Most verbs have <b>three root letters</b> ({{ك ت ب}}). The middle vowel can be a, i or u: {{كَتَبَ}}, {{شَرِبَ}}, {{كَبُرَ}}. The past verb is mabni.</p>
<h3>All 14 persons</h3>
<table><tr><th>Person</th><th>Form</th><th>Person</th><th>Form</th></tr>
<tr><td>he</td><td>{{كَتَبَ}}</td><td>they (m)</td><td>{{كَتَبُوا}}</td></tr>
<tr><td>she</td><td>{{كَتَبَتْ}}</td><td>they (f)</td><td>{{كَتَبْنَ}}</td></tr>
<tr><td>they two (m)</td><td>{{كَتَبَا}}</td><td>they two (f)</td><td>{{كَتَبَتَا}}</td></tr>
<tr><td>you (m)</td><td>{{كَتَبْتَ}}</td><td>you all (m)</td><td>{{كَتَبْتُمْ}}</td></tr>
<tr><td>you (f)</td><td>{{كَتَبْتِ}}</td><td>you all (f)</td><td>{{كَتَبْتُنَّ}}</td></tr>
<tr><td>you two</td><td>{{كَتَبْتُمَا}}</td><td></td><td></td></tr>
<tr><td>I</td><td>{{كَتَبْتُ}}</td><td>we</td><td>{{كَتَبْنَا}}</td></tr></table>
<p>The alif after {{وا}} is written but not pronounced. Notice that the last root letter takes <b>sukun</b> before every ending that begins with a consonant ({{ـتُ ـتَ ـنَا ـنَ}}).</p>
<h3>Verb and doer agreement</h3>
<table><tr><th>Order</th><th>Rule</th><th>Example</th></tr>
<tr><td>verb first</td><td>verb stays <b>singular</b>; feminine if the doer is feminine</td><td>{{ذَهَبَ الطُّلَّابُ}} · {{ذَهَبَتِ الطَّالِبَاتُ}}</td></tr>
<tr><td>doer first</td><td>verb agrees fully</td><td>{{الطُّلَّابُ ذَهَبُوا}} · {{الطَّالِبَاتُ ذَهَبْنَ}}</td></tr></table>
<p>A plural of things takes {{ـتْ}}: {{فُتِحَتِ الْأَبْوَابُ}}. A broken plural of people may take either: {{قَالَ نِسْوَةٌ}} / {{قَالَتِ الْأَعْرَابُ}}.</p>
<h3>Meanings of the past</h3>
<ul><li>Something done: {{ذَهَبْتُ}} I went.</li><li>With {{قَدْ}}: already, indeed: {{قَدْ أَفْلَحَ}} (has succeeded).</li><li>With {{مَا}}: did not: {{مَا ذَهَبْتُ}}.</li><li>In prayers it means a wish: {{رَحِمَهُ اللهُ}} (may Allah have mercy on him).</li><li>After {{إِذَا}} or {{إِنْ}} it can mean future: {{إِذَا جَاءَ نَصْرُ اللهِ}} (when the help of Allah comes).</li></ul>
<h3>Breakdown</h3>
<table class="parse"><tr><th>Word</th><th>Job</th><th>Ending</th><th>Why</th></tr>
<tr><td>{{دَخَلَ}}</td><td>past verb</td><td>fixed fatha</td><td>verb comes first, so it is singular</td></tr>
<tr><td>{{الطُّلَّابُ}}</td><td>doer</td><td>damma</td><td>the doer is marfoo‘</td></tr>
<tr><td>{{الْفَصْلَ}}</td><td>object</td><td>fatha</td><td>the object is mansoob</td></tr></table>`,
 ex:[["خَلَقَ اللهُ السَّمَاوَاتِ وَالْأَرْضَ.","Allah created the heavens and the earth."],["دَخَلَ الطُّلَّابُ الْفَصْلَ.","The students entered the classroom."],["قَدْ أَفْلَحَ الْمُؤْمِنُونَ","The believers have indeed succeeded (23:1)."]],
 warn:"ذَهَبُوا الطُّلَّابُ is wrong. A verb before its doer stays singular: ذَهَبَ الطُّلَّابُ.",
 qs:[{q:"“The (girl) students went out”",o:["خَرَجَتِ الطَّالِبَاتُ","خَرَجْنَ الطَّالِبَاتُ","خَرَجُوا الطَّالِبَاتُ"],a:0},{q:"“you all (m) wrote”",o:["كَتَبْتُمْ","كَتَبُوا","كَتَبْنَا"],a:0},{q:"“they two (f) sat”",o:["جَلَسَتَا","جَلَسَا","جَلَسْنَ"],a:0},{q:"“The men, they went”",o:["الرِّجَالُ ذَهَبُوا","الرِّجَالُ ذَهَبَ"],a:0},{q:"{{رَحِمَهُ اللهُ}} means…",o:["May Allah have mercy on him","Allah had mercy on him yesterday"],a:0},{q:"“The doors were opened”",o:["فُتِحَتِ الْأَبْوَابُ","فُتِحُوا الْأَبْوَابُ"],a:0}]
}
]);
