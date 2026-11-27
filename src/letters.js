// Letters, vowel marks and first reading practice.
// Letter: [char, arabic name, english name, sound hint, joins-left?, example word, meaning en, meaning bn, emoji]
window.LETTERS = [
  ["ا","أَلِف","Alif","a long “aa”, or holds a hamza (ʾ)",false,"أَسَدٌ","lion","সিংহ","🦁"],
  ["ب","بَاء","Baa","b as in “ball”",true,"بَطَّةٌ","duck","হাঁস","🦆"],
  ["ت","تَاء","Taa","t as in “tap” (tongue on teeth)",true,"تُفَّاحٌ","apple","আপেল","🍎"],
  ["ث","ثَاء","Thaa","th as in “three”",true,"ثَعْلَبٌ","fox","শিয়াল","🦊"],
  ["ج","جِيم","Jeem","j as in “jam”",true,"جَمَلٌ","camel","উট","🐪"],
  ["ح","حَاء","Haa","a breathy h from the throat, like blowing on glasses",true,"حِصَانٌ","horse","ঘোড়া","🐎"],
  ["خ","خَاء","Khaa","kh, a scratchy sound like clearing the throat",true,"خُبْزٌ","bread","রুটি","🍞"],
  ["د","دَال","Daal","d as in “dog”",false,"دِيكٌ","rooster","মোরগ","🐓"],
  ["ذ","ذَال","Dhaal","th as in “this”",false,"ذُرَةٌ","corn","ভুট্টা","🌽"],
  ["ر","رَاء","Raa","a rolled r",false,"رَجُلٌ","man","পুরুষ","👨"],
  ["ز","زَاي","Zaay","z as in “zoo”",false,"زَرَافَةٌ","giraffe","জিরাফ","🦒"],
  ["س","سِين","Seen","s as in “sun”",true,"سَمَكَةٌ","fish","মাছ","🐟"],
  ["ش","شِين","Sheen","sh as in “ship”",true,"شَمْسٌ","sun","সূর্য","☀️"],
  ["ص","صَاد","Saad","a heavy, deep s",true,"صَقْرٌ","falcon","বাজপাখি","🦅"],
  ["ض","ضَاد","Daad","a heavy, deep d",true,"ضِفْدَعٌ","frog","ব্যাঙ","🐸"],
  ["ط","طَاء","Taa (heavy)","a heavy, deep t",true,"طَائِرَةٌ","airplane","বিমান","✈️"],
  ["ظ","ظَاء","Dhaa (heavy)","a heavy “th” as in “this”",true,"ظَرْفٌ","envelope","খাম","✉️"],
  ["ع","عَيْن","ʿAyn","a squeezed sound from the middle of the throat",true,"عَيْنٌ","eye","চোখ","👁️"],
  ["غ","غَيْن","Ghayn","gh, like a gargle or a soft French r",true,"غَيْمَةٌ","cloud","মেঘ","☁️"],
  ["ف","فَاء","Faa","f as in “fish”",true,"فِيلٌ","elephant","হাতি","🐘"],
  ["ق","قَاف","Qaaf","a deep k from the back of the throat",true,"قَمَرٌ","moon","চাঁদ","🌙"],
  ["ك","كَاف","Kaaf","k as in “kite”",true,"كِتَابٌ","book","বই","📖"],
  ["ل","لَام","Laam","l as in “lamp”",true,"لَيْمُونٌ","lemon","লেবু","🍋"],
  ["م","مِيم","Meem","m as in “moon”",true,"مَوْزٌ","banana","কলা","🍌"],
  ["ن","نُون","Noon","n as in “nest”",true,"نَجْمٌ","star","তারা","⭐"],
  ["ه","هَاء","Haa (soft)","a soft h as in “hat”",true,"هَدِيَّةٌ","gift","উপহার","🎁"],
  ["و","وَاو","Waaw","w as in “water”, or a long “oo”",false,"وَرْدَةٌ","rose","গোলাপ","🌹"],
  ["ي","يَاء","Yaa","y as in “yes”, or a long “ee”",true,"يَدٌ","hand","হাত","✋"]
];

// Vowel marks (harakaat)
window.MARKS = [
  {k:"fatha", m:"َ", ar:"فَتْحَة", en:"Fatha", say:"a", hint:"A little line on top. Open your mouth: “a”.", mouth:"open"},
  {k:"kasra", m:"ِ", ar:"كَسْرَة", en:"Kasra", say:"i", hint:"A little line below. Smile wide: “i”.", mouth:"smile"},
  {k:"damma", m:"ُ", ar:"ضَمَّة", en:"Damma", say:"u", hint:"A tiny waw on top. Make round lips: “u”.", mouth:"round"},
  {k:"sukun", m:"ْ", ar:"سُكُون", en:"Sukun", say:"–", hint:"A small circle. No vowel: the letter stops.", mouth:"stop"},
  {k:"shadda", m:"َّ", ar:"شَدَّة", en:"Shadda", say:"double", hint:"Looks like a little w. Say the letter twice: “bba”.", mouth:"double"},
  {k:"an", m:"ً", ar:"تَنْوِين فَتْح", en:"Tanween an", say:"an", hint:"Two lines on top: “an”.", mouth:"open"},
  {k:"in", m:"ٍ", ar:"تَنْوِين كَسْر", en:"Tanween in", say:"in", hint:"Two lines below: “in”.", mouth:"smile"},
  {k:"un", m:"ٌ", ar:"تَنْوِين ضَمّ", en:"Tanween un", say:"un", hint:"Two dammas on top: “un”.", mouth:"round"},
  {k:"aa", m:"َا", ar:"مَدّ بِالْأَلِف", en:"Long aa", say:"aa", hint:"Fatha + alif makes a long “aa”.", mouth:"open"},
  {k:"ii", m:"ِي", ar:"مَدّ بِالْيَاء", en:"Long ii", say:"ii", hint:"Kasra + yaa makes a long “ee”.", mouth:"smile"},
  {k:"uu", m:"ُو", ar:"مَدّ بِالْوَاو", en:"Long uu", say:"uu", hint:"Damma + waaw makes a long “oo”.", mouth:"round"}
];

// Sun letters: the laam of ال is silent before them
window.SUN = "ت ث د ذ ر ز س ش ص ض ط ظ ل ن".split(" ");

// Reading ladder: each level adds one new skill.
window.READING = [
  {t:"Fatha only", d:"Three letters, all with fatha. Read them like a song: ka-ta-ba.", w:[
    ["كَتَبَ","he wrote","সে লিখল"],["ذَهَبَ","he went","সে গেল"],["جَلَسَ","he sat","সে বসল"],["فَتَحَ","he opened","সে খুলল"],
    ["أَكَلَ","he ate","সে খেল"],["خَرَجَ","he went out","সে বের হলো"],["دَخَلَ","he entered","সে প্রবেশ করল"],["رَجَعَ","he returned","সে ফিরে এল"],
    ["قَمَرٌ","moon","চাঁদ"],["جَمَلٌ","camel","উট"],["وَلَدٌ","boy","ছেলে"],["قَلَمٌ","pen","কলম"]]},
  {t:"Kasra and damma", d:"Now the vowels change. Watch the little marks above and below.", w:[
    ["سَمِعَ","he heard","সে শুনল"],["شَرِبَ","he drank","সে পান করল"],["فَهِمَ","he understood","সে বুঝল"],["حَفِظَ","he memorised","সে মুখস্থ করল"],
    ["رَجُلٌ","man","পুরুষ"],["كُتُبٌ","books","বইগুলো"],["عُنُقٌ","neck","ঘাড়"],["إِبِلٌ","camels","উটের পাল"],
    ["كَبِدٌ","liver","কলিজা"],["حَسَنٌ","good","ভালো"],["مَلِكٌ","king","রাজা"],["أُذُنٌ","ear","কান"]]},
  {t:"Long vowels", d:"ا و ي after a matching vowel make the sound long: baab, fiil, nuur.", w:[
    ["بَابٌ","door","দরজা"],["فِيلٌ","elephant","হাতি"],["نُورٌ","light","আলো"],["كِتَابٌ","book","বই"],
    ["قَمِيصٌ","shirt","জামা"],["سُوقٌ","market","বাজার"],["دِيكٌ","rooster","মোরগ"],["طَالِبٌ","student","ছাত্র"],
    ["تَاجِرٌ","merchant","ব্যবসায়ী"],["كَبِيرٌ","big","বড়"],["صَغِيرٌ","small","ছোট"],["مَاءٌ","water","পানি"]]},
  {t:"Sukun and shadda", d:"Sukun stops the sound. Shadda doubles the letter.", w:[
    ["بَيْتٌ","house","বাড়ি"],["مَسْجِدٌ","mosque","মসজিদ"],["قَلْبٌ","heart","হৃদয়"],["نَجْمٌ","star","তারা"],
    ["مَكْتَبٌ","desk","টেবিল"],["شَمْسٌ","sun","সূর্য"],["قِطٌّ","cat","বিড়াল"],["مُدَرِّسٌ","teacher","শিক্ষক"],
    ["سُكَّرٌ","sugar","চিনি"],["تُفَّاحٌ","apple","আপেল"],["كُرْسِيٌّ","chair","চেয়ার"],["دُكَّانٌ","shop","দোকান"]]},
  {t:"Sun and moon letters", d:"With moon letters you say the l of ال. With sun letters the l is silent and the next letter is doubled.", w:[
    ["الْقَمَرُ","the moon (al-qamar)","চাঁদটি"],["الشَّمْسُ","the sun (ash-shams)","সূর্যটি"],["الْبَيْتُ","the house (al-bayt)","বাড়িটি"],["النَّجْمُ","the star (an-najm)","তারাটি"],
    ["الْكِتَابُ","the book (al-kitaab)","বইটি"],["الدَّرْسُ","the lesson (ad-dars)","পাঠটি"],["الْوَلَدُ","the boy (al-walad)","ছেলেটি"],["الرَّجُلُ","the man (ar-rajul)","লোকটি"],
    ["الْمَسْجِدُ","the mosque (al-masjid)","মসজিদটি"],["السَّمَاءُ","the sky (as-samaa’)","আকাশ"],["الْجَمَلُ","the camel (al-jamal)","উটটি"],["التُّفَّاحُ","the apple (at-tuffaah)","আপেলটি"]]},
  {t:"Short sentences", d:"Put it together. You can now read real Madinah Book 1 sentences.", w:[
    ["هَذَا بَيْتٌ","This is a house.","এটি একটি বাড়ি।"],["مَا هَذَا؟","What is this?","এটি কী?"],["هَذَا كِتَابٌ","This is a book.","এটি একটি বই।"],
    ["الْبَيْتُ كَبِيرٌ","The house is big.","বাড়িটি বড়।"],["الْوَلَدُ جَالِسٌ","The boy is sitting.","ছেলেটি বসে আছে।"],["أَيْنَ الْقَلَمُ؟","Where is the pen?","কলমটি কোথায়?"],
    ["بِسْمِ اللهِ","In the name of Allah","আল্লাহর নামে"],["الْحَمْدُ لِلّٰهِ","All praise is for Allah","সকল প্রশংসা আল্লাহর"],["السَّلَامُ عَلَيْكُمْ","Peace be upon you","আপনার উপর শান্তি বর্ষিত হোক"]]}
];
