// Reference tables, verb list for the Verb Machine, glossary.

// Sound verbs: [root letters, past middle vowel, present middle vowel, meaning en, meaning bn]
window.VERBS = [
  ["كتب","َ","ُ","to write","লেখা"],["ذهب","َ","َ","to go","যাওয়া"],["جلس","َ","ِ","to sit","বসা"],["فتح","َ","َ","to open","খোলা"],
  ["دخل","َ","ُ","to enter","প্রবেশ করা"],["خرج","َ","ُ","to go out","বের হওয়া"],["رجع","َ","ِ","to return","ফিরে আসা"],["شرب","ِ","َ","to drink","পান করা"],
  ["سمع","ِ","َ","to hear","শোনা"],["فهم","ِ","َ","to understand","বোঝা"],["عمل","ِ","َ","to work, do","কাজ করা"],["حفظ","ِ","َ","to memorise","মুখস্থ করা"],
  ["درس","َ","ُ","to study","পড়াশোনা করা"],["نصر","َ","ُ","to help","সাহায্য করা"],["ضرب","َ","ِ","to hit","মারা"],["غسل","َ","ِ","to wash","ধোয়া"],
  ["لعب","ِ","َ","to play","খেলা"],["عرف","َ","ِ","to know","চেনা, জানা"],["شكر","َ","ُ","to thank","ধন্যবাদ দেওয়া"],["سجد","َ","ُ","to prostrate","সিজদা করা"]
];

// Persons: [arabic pronoun, english, bangla, key]
window.PERSONS = [
  ["هُوَ","he","সে (ছেলে)","h"],["هُمَا","they two (m)","তারা দুজন (ছেলে)","hma"],["هُمْ","they (m)","তারা (ছেলেরা)","hm"],
  ["هِيَ","she","সে (মেয়ে)","hi"],["هُمَا","they two (f)","তারা দুজন (মেয়ে)","hmaf"],["هُنَّ","they (f)","তারা (মেয়েরা)","hn"],
  ["أَنْتَ","you (m)","তুমি (ছেলে)","a"],["أَنْتُمَا","you two","তোমরা দুজন","atma"],["أَنْتُمْ","you all (m)","তোমরা (ছেলেরা)","atm"],
  ["أَنْتِ","you (f)","তুমি (মেয়ে)","ai"],["أَنْتُمَا","you two (f)","তোমরা দুজন (মেয়ে)","atmaf"],["أَنْتُنَّ","you all (f)","তোমরা (মেয়েরা)","atn"],
  ["أَنَا","I","আমি","ana"],["نَحْنُ","we","আমরা","nhn"]
];

window.GRAMMAR = [
{ id:"cases", t:"The three endings", ar:"الْإِعْرَابُ",
  html:`<p>The last vowel of a noun shows its job in the sentence.</p>
<table><tr><th>Name</th><th>Sign</th><th>When</th><th>Example</th></tr>
<tr><td>{{مَرْفُوعٌ}} marfoo‘</td><td>damma ـُ / ـٌ</td><td>the topic, the news, the doer</td><td>{{الْبَيْتُ كَبِيرٌ}}</td></tr>
<tr><td>{{مَنْصُوبٌ}} mansoob</td><td>fatha ـَ / ـً</td><td>the object, after إِنَّ, news of كَانَ</td><td>{{رَأَيْتُ الْبَيْتَ}}</td></tr>
<tr><td>{{مَجْرُورٌ}} majroor</td><td>kasra ـِ / ـٍ</td><td>after in/on/from, the owner in idaafa</td><td>{{فِي الْبَيْتِ}}</td></tr></table>
<p>Sound plurals and duals show the ending with letters instead:</p>
<table><tr><th></th><th>marfoo‘</th><th>mansoob / majroor</th></tr>
<tr><td>dual</td><td>{{مُسْلِمَانِ}}</td><td>{{مُسْلِمَيْنِ}}</td></tr>
<tr><td>men’s plural</td><td>{{مُسْلِمُونَ}}</td><td>{{مُسْلِمِينَ}}</td></tr>
<tr><td>women’s plural</td><td>{{مُسْلِمَاتٌ}}</td><td>{{مُسْلِمَاتٍ}} (kasra even for mansoob)</td></tr></table>`},
{ id:"pronouns", t:"Pronouns", ar:"الضَّمَائِرُ",
  html:`<table><tr><th>Alone</th><th>Glued to a noun</th><th>Meaning</th></tr>
<tr><td>{{أَنَا}}</td><td>{{كِتَابِي}}</td><td>I / my</td></tr>
<tr><td>{{نَحْنُ}}</td><td>{{كِتَابُنَا}}</td><td>we / our</td></tr>
<tr><td>{{أَنْتَ}}</td><td>{{كِتَابُكَ}}</td><td>you / your (m)</td></tr>
<tr><td>{{أَنْتِ}}</td><td>{{كِتَابُكِ}}</td><td>you / your (f)</td></tr>
<tr><td>{{أَنْتُمَا}}</td><td>{{كِتَابُكُمَا}}</td><td>you two / your</td></tr>
<tr><td>{{أَنْتُمْ}}</td><td>{{كِتَابُكُمْ}}</td><td>you all / your (m)</td></tr>
<tr><td>{{أَنْتُنَّ}}</td><td>{{كِتَابُكُنَّ}}</td><td>you all / your (f)</td></tr>
<tr><td>{{هُوَ}}</td><td>{{كِتَابُهُ}}</td><td>he / his</td></tr>
<tr><td>{{هِيَ}}</td><td>{{كِتَابُهَا}}</td><td>she / her</td></tr>
<tr><td>{{هُمَا}}</td><td>{{كِتَابُهُمَا}}</td><td>they two / their</td></tr>
<tr><td>{{هُمْ}}</td><td>{{كِتَابُهُمْ}}</td><td>they / their (m)</td></tr>
<tr><td>{{هُنَّ}}</td><td>{{كِتَابُهُنَّ}}</td><td>they / their (f)</td></tr></table>
<p>On a verb, “me” is {{ـنِي}}: {{عَلَّمَنِي}} (he taught me).</p>`},
{ id:"pointing", t:"Pointing words", ar:"أَسْمَاءُ الْإِشَارَةِ",
  html:`<table><tr><th></th><th>near (this)</th><th>far (that)</th></tr>
<tr><td>one boy-word</td><td>{{هَذَا}}</td><td>{{ذَلِكَ}}</td></tr>
<tr><td>one girl-word</td><td>{{هَذِهِ}}</td><td>{{تِلْكَ}}</td></tr>
<tr><td>two (m)</td><td>{{هَذَانِ}}</td><td>{{ذَانِكَ}}</td></tr>
<tr><td>two (f)</td><td>{{هَاتَانِ}}</td><td>{{تَانِكَ}}</td></tr>
<tr><td>people (plural)</td><td>{{هَؤُلَاءِ}}</td><td>{{أُولَئِكَ}}</td></tr></table>
<p>Plurals of <b>things</b> use {{هَذِهِ}} and {{تِلْكَ}}.</p>`},
{ id:"questions", t:"Question words", ar:"أَدَوَاتُ الِاسْتِفْهَامِ",
  html:`<table><tr><td>{{مَا}} / {{مَاذَا}}</td><td>what?</td><td>{{مَا هَذَا؟}}</td></tr>
<tr><td>{{مَنْ}}</td><td>who?</td><td>{{مَنْ هَذَا؟}}</td></tr>
<tr><td>{{أَ}} / {{هَلْ}}</td><td>is it…? / did…?</td><td>{{هَلْ فَهِمْتَ؟}}</td></tr>
<tr><td>{{أَيْنَ}}</td><td>where?</td><td>{{أَيْنَ الْكِتَابُ؟}}</td></tr>
<tr><td>{{مَتَى}}</td><td>when?</td><td>{{مَتَى رَجَعْتَ؟}}</td></tr>
<tr><td>{{كَيْفَ}}</td><td>how?</td><td>{{كَيْفَ حَالُكَ؟}}</td></tr>
<tr><td>{{كَمْ}}</td><td>how many?</td><td>{{كَمْ كِتَابًا؟}}</td></tr>
<tr><td>{{بِكَمْ}}</td><td>for how much?</td><td>{{بِكَمْ هَذَا؟}}</td></tr>
<tr><td>{{لِمَاذَا}}</td><td>why?</td><td>{{لِمَاذَا تَأَخَّرْتَ؟}}</td></tr>
<tr><td>{{لِمَنْ}}</td><td>whose?</td><td>{{لِمَنْ هَذَا؟}}</td></tr>
<tr><td>{{أَيُّ}}</td><td>which?</td><td>{{أَيُّ كِتَابٍ؟}}</td></tr></table>`},
{ id:"prepositions", t:"Little words that pull down (prepositions)", ar:"حُرُوفُ الْجَرِّ",
  html:`<p>All of these make the next noun <b>majroor</b> (kasra).</p>
<table><tr><td>{{فِي}}</td><td>in</td><td>{{فِي الْبَيْتِ}}</td></tr>
<tr><td>{{عَلَى}}</td><td>on</td><td>{{عَلَى الْمَكْتَبِ}}</td></tr>
<tr><td>{{مِنْ}}</td><td>from</td><td>{{مِنَ الْمَسْجِدِ}}</td></tr>
<tr><td>{{إِلَى}}</td><td>to</td><td>{{إِلَى الْمَدْرَسَةِ}}</td></tr>
<tr><td>{{عَنْ}}</td><td>about, from</td><td>{{عَنِ الدَّرْسِ}}</td></tr>
<tr><td>{{بِـ}}</td><td>with, by</td><td>{{بِالْقَلَمِ}}</td></tr>
<tr><td>{{لِـ}}</td><td>for, belongs to</td><td>{{لِلّٰهِ}}</td></tr>
<tr><td>{{كَـ}}</td><td>like</td><td>{{كَالْقَمَرِ}}</td></tr></table>
<p>Place words like {{تَحْتَ}} (under), {{فَوْقَ}} (above), {{أَمَامَ}} (in front), {{خَلْفَ}} (behind), {{عِنْدَ}} (at, with), {{مَعَ}} (with) do the same.</p>`},
{ id:"inna", t:"Inna and Kaana families", ar:"إِنَّ وَكَانَ",
  html:`<table><tr><th>Family</th><th>Noun</th><th>News</th><th>Members</th></tr>
<tr><td>{{إِنَّ}}</td><td>fatha</td><td>damma</td><td>{{إِنَّ}} {{أَنَّ}} {{لَكِنَّ}} {{كَأَنَّ}} {{لَيْتَ}} {{لَعَلَّ}}</td></tr>
<tr><td>{{كَانَ}}</td><td>damma</td><td>fatha</td><td>{{كَانَ}} {{صَارَ}} {{أَصْبَحَ}} {{أَمْسَى}} {{لَيْسَ}} {{مَا زَالَ}}</td></tr></table>
<p>{{إِنَّ اللهَ غَفُورٌ}} &nbsp;·&nbsp; {{كَانَ اللهُ غَفُورًا}}</p>`},
{ id:"moods", t:"Moods of the present verb", ar:"إِعْرَابُ الْمُضَارِعِ",
  html:`<table><tr><th>Mood</th><th>Sign</th><th>After</th><th>Example</th></tr>
<tr><td>{{مَرْفُوعٌ}}</td><td>damma, or keeps ن</td><td>normal</td><td>{{يَكْتُبُ}} {{يَكْتُبُونَ}}</td></tr>
<tr><td>{{مَنْصُوبٌ}}</td><td>fatha, or drops ن</td><td>{{أَنْ}} {{لَنْ}} {{كَيْ}} {{لِـ}}</td><td>{{لَنْ يَكْتُبَ}} {{لَنْ يَكْتُبُوا}}</td></tr>
<tr><td>{{مَجْزُومٌ}}</td><td>sukun, or drops ن</td><td>{{لَمْ}} {{لَا}} (don’t) {{لِـ}} (let…) {{إِنْ}}</td><td>{{لَمْ يَكْتُبْ}} {{لَمْ يَكْتُبُوا}}</td></tr></table>
<p>Try them all in the <b>Verb Machine</b>.</p>`},
{ id:"forms", t:"The ten verb forms", ar:"أَوْزَانُ الْفِعْلِ",
  html:`<div class="scroll"><table><tr><th>#</th><th>Past</th><th>Present</th><th>Verbal noun</th><th>Doer</th><th>Idea</th><th>Example</th></tr>
<tr><td>I</td><td>{{فَعَلَ}}</td><td>{{يَفْعَلُ}}</td><td>various</td><td>{{فَاعِلٌ}}</td><td>basic meaning</td><td>{{كَتَبَ}} write</td></tr>
<tr><td>II</td><td>{{فَعَّلَ}}</td><td>{{يُفَعِّلُ}}</td><td>{{تَفْعِيلٌ}}</td><td>{{مُفَعِّلٌ}}</td><td>make do, do a lot</td><td>{{عَلَّمَ}} teach</td></tr>
<tr><td>III</td><td>{{فَاعَلَ}}</td><td>{{يُفَاعِلُ}}</td><td>{{مُفَاعَلَةٌ}}</td><td>{{مُفَاعِلٌ}}</td><td>do with someone</td><td>{{سَاعَدَ}} help</td></tr>
<tr><td>IV</td><td>{{أَفْعَلَ}}</td><td>{{يُفْعِلُ}}</td><td>{{إِفْعَالٌ}}</td><td>{{مُفْعِلٌ}}</td><td>cause</td><td>{{أَخْرَجَ}} take out</td></tr>
<tr><td>V</td><td>{{تَفَعَّلَ}}</td><td>{{يَتَفَعَّلُ}}</td><td>{{تَفَعُّلٌ}}</td><td>{{مُتَفَعِّلٌ}}</td><td>do to yourself</td><td>{{تَعَلَّمَ}} learn</td></tr>
<tr><td>VI</td><td>{{تَفَاعَلَ}}</td><td>{{يَتَفَاعَلُ}}</td><td>{{تَفَاعُلٌ}}</td><td>{{مُتَفَاعِلٌ}}</td><td>do to each other</td><td>{{تَعَاوَنَ}} cooperate</td></tr>
<tr><td>VII</td><td>{{انْفَعَلَ}}</td><td>{{يَنْفَعِلُ}}</td><td>{{انْفِعَالٌ}}</td><td>{{مُنْفَعِلٌ}}</td><td>happens by itself</td><td>{{انْكَسَرَ}} get broken</td></tr>
<tr><td>VIII</td><td>{{افْتَعَلَ}}</td><td>{{يَفْتَعِلُ}}</td><td>{{افْتِعَالٌ}}</td><td>{{مُفْتَعِلٌ}}</td><td>effort, for yourself</td><td>{{اجْتَهَدَ}} work hard</td></tr>
<tr><td>IX</td><td>{{افْعَلَّ}}</td><td>{{يَفْعَلُّ}}</td><td>{{افْعِلَالٌ}}</td><td>{{مُفْعَلٌّ}}</td><td>become a colour</td><td>{{احْمَرَّ}} turn red</td></tr>
<tr><td>X</td><td>{{اسْتَفْعَلَ}}</td><td>{{يَسْتَفْعِلُ}}</td><td>{{اسْتِفْعَالٌ}}</td><td>{{مُسْتَفْعِلٌ}}</td><td>ask for</td><td>{{اسْتَغْفَرَ}} ask forgiveness</td></tr></table></div>`},
{ id:"weak", t:"Verbs with shy letters", ar:"الْفِعْلُ الْمُعْتَلُّ",
  html:`<table><tr><th>Type</th><th>Where</th><th>Past</th><th>Present</th><th>Order</th><th>I did</th></tr>
<tr><td>{{مِثَالٌ}}</td><td>first letter</td><td>{{وَصَلَ}}</td><td>{{يَصِلُ}}</td><td>{{صِلْ}}</td><td>{{وَصَلْتُ}}</td></tr>
<tr><td>{{أَجْوَفُ}}</td><td>middle letter</td><td>{{قَالَ}}</td><td>{{يَقُولُ}}</td><td>{{قُلْ}}</td><td>{{قُلْتُ}}</td></tr>
<tr><td>{{أَجْوَفُ}}</td><td>middle letter</td><td>{{بَاعَ}}</td><td>{{يَبِيعُ}}</td><td>{{بِعْ}}</td><td>{{بِعْتُ}}</td></tr>
<tr><td>{{نَاقِصٌ}}</td><td>last letter</td><td>{{دَعَا}}</td><td>{{يَدْعُو}}</td><td>{{اُدْعُ}}</td><td>{{دَعَوْتُ}}</td></tr>
<tr><td>{{نَاقِصٌ}}</td><td>last letter</td><td>{{مَشَى}}</td><td>{{يَمْشِي}}</td><td>{{اِمْشِ}}</td><td>{{مَشَيْتُ}}</td></tr>
<tr><td>{{مُضَعَّفٌ}}</td><td>doubled</td><td>{{عَدَّ}}</td><td>{{يَعُدُّ}}</td><td>{{عُدَّ}}</td><td>{{عَدَدْتُ}}</td></tr></table>`},
{ id:"glossary", t:"Grammar words glossary", ar:"الْمُصْطَلَحَاتُ",
  html:`<table class="gloss">
<tr><td>{{اسْمٌ}}</td><td>ism</td><td>noun (also pronouns, adjectives)</td><td>বিশেষ্য</td></tr>
<tr><td>{{فِعْلٌ}}</td><td>fi‘l</td><td>verb</td><td>ক্রিয়া</td></tr>
<tr><td>{{حَرْفٌ}}</td><td>harf</td><td>particle, letter</td><td>অব্যয়</td></tr>
<tr><td>{{مُبْتَدَأٌ}}</td><td>mubtada’</td><td>topic: the start of a noun sentence</td><td>উদ্দেশ্য</td></tr>
<tr><td>{{خَبَرٌ}}</td><td>khabar</td><td>news about the topic</td><td>বিধেয়</td></tr>
<tr><td>{{فَاعِلٌ}}</td><td>faa‘il</td><td>doer of the verb</td><td>কর্তা</td></tr>
<tr><td>{{مَفْعُولٌ بِهِ}}</td><td>maf‘ool bihi</td><td>object</td><td>কর্ম</td></tr>
<tr><td>{{مُضَافٌ}}</td><td>mudaaf</td><td>first word of an idaafa (the thing)</td><td>সম্বন্ধযুক্ত</td></tr>
<tr><td>{{مُضَافٌ إِلَيْهِ}}</td><td>mudaaf ilayhi</td><td>second word of an idaafa (the owner)</td><td>যার সাথে সম্বন্ধ</td></tr>
<tr><td>{{صِفَةٌ}} / {{نَعْتٌ}}</td><td>sifa / na‘t</td><td>describing word, adjective</td><td>বিশেষণ</td></tr>
<tr><td>{{مُذَكَّرٌ}}</td><td>mudhakkar</td><td>masculine (boy-word)</td><td>পুংলিঙ্গ</td></tr>
<tr><td>{{مُؤَنَّثٌ}}</td><td>mu’annath</td><td>feminine (girl-word)</td><td>স্ত্রীলিঙ্গ</td></tr>
<tr><td>{{مُفْرَدٌ}}</td><td>mufrad</td><td>singular</td><td>একবচন</td></tr>
<tr><td>{{مُثَنًّى}}</td><td>muthanna</td><td>dual (two)</td><td>দ্বিবচন</td></tr>
<tr><td>{{جَمْعٌ}}</td><td>jam‘</td><td>plural</td><td>বহুবচন</td></tr>
<tr><td>{{نَكِرَةٌ}}</td><td>nakira</td><td>indefinite (a…)</td><td>অনির্দিষ্ট</td></tr>
<tr><td>{{مَعْرِفَةٌ}}</td><td>ma‘rifa</td><td>definite (the…)</td><td>নির্দিষ্ট</td></tr>
<tr><td>{{مَاضٍ}}</td><td>maadi</td><td>past tense</td><td>অতীত কাল</td></tr>
<tr><td>{{مُضَارِعٌ}}</td><td>mudaari‘</td><td>present tense</td><td>বর্তমান কাল</td></tr>
<tr><td>{{أَمْرٌ}}</td><td>amr</td><td>command</td><td>আদেশ</td></tr>
<tr><td>{{تَنْوِينٌ}}</td><td>tanween</td><td>the “un/an/in” ending</td><td>তানভীন</td></tr>
<tr><td>{{مَمْنُوعٌ مِنَ الصَّرْفِ}}</td><td>mamnoo‘ min as-sarf</td><td>word that never takes tanween</td><td>তানভীন গ্রহণ করে না এমন শব্দ</td></tr>
<tr><td>{{مَبْنِيٌّ}}</td><td>mabni</td><td>word whose ending never changes</td><td>অপরিবর্তনীয় শব্দ</td></tr>
<tr><td>{{مُعْرَبٌ}}</td><td>mu‘rab</td><td>word whose ending changes</td><td>পরিবর্তনশীল শব্দ</td></tr></table>`}
];
