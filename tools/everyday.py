import json, re, sys, collections
words_p, freq_p, quran_p, out_p, N = sys.argv[1], sys.argv[2], sys.argv[3], sys.argv[4], int(sys.argv[5])
DIAC = re.compile(r"[ً-ْٰـۡ]")
def bare(s): return DIAC.sub("", s).replace("ٱ", "ا")
def norm(s): return bare(s).replace("أ","ا").replace("إ","ا").replace("آ","ا").replace("ى","ي").replace("ة","ه")
freq = {}
for line in open(freq_p, encoding="utf-8"):
    p = line.split()
    if len(p) == 2: freq[p[0]] = int(p[1])
BAD_TAGS = {"vulgar","slang","colloquial","dialectal","obsolete","archaic","rare","offensive","derogatory","Egyptian-Arabic","Gulf-Arabic","Levantine-Arabic","Moroccan-Arabic","Classical","poetic","informal","pejorative","ethnic","slur","Hijazi-Arabic","Iraqi-Arabic","Tunisian-Arabic","Algerian-Arabic","Sudanese-Arabic"}
BAD_CAT = re.compile(r"vulgar|slang|offensive|Sex|LGBTQ|Feces|Transgender|Sexual|Prostitution|Alcoholic|Wine|Beer|Drugs|Swear|ethnic slur|Christianity|Paganism|Judaism|Gender|Death|Violence|Crime", re.I)
BAD_GLOSS = re.compile(r"japanese|syllab|letter of the|name of the letter|^(alternative|plural of|verbal noun of|feminine of|misspelling|obsolete|form of|elative|active participle|passive participle|abbreviation|initialism|singulative|collective|diminutive|dual of|nisba)|semen|ejacul|\bsex|penis|vagin|anus|fuck|whore|prostitut|wine|alcohol|drunk|pig|pork|homosex|testic|breast|naked|rape|kill|murder|suicide", re.I)
TOPIC = [
 ("Animals", "Mammals Birds Insects Fish Cats Canids Equids Camelids Rodents Reptiles Lizards Snakes Baby_animals Male_animals Fowls Sheep Goats Panthers Ratites Beetles Zoology Animal_body_parts Animal_sounds Entomology"),
 ("Food and drink", "Foods Fruits Vegetables Beverages Breads Meats Sweets Spices Grains Condiments Cakes_and_pastries Herbs Legumes Cooking Pome_fruits Dairy_products Nuts"),
 ("Body and health", "Anatomy Body_parts Organs Bones Eye Hair Bodily_fluids Medicine Diseases Medical_signs_and_symptoms Pain Physiology Sleep Pathology Pharmaceutical_drugs"),
 ("Family and people", "Family Female_people People Marriage Occupations Nationalities Demonyms Monarchy Nobility Heads_of_state Nautical_occupations"),
 ("Home and things", "Furniture Rooms Buildings Home_appliances Kitchenware Cookware_and_bakeware Containers Food_and_drink_containers Tools Cleaning Light_sources Locks Bags Fasteners Toys Knives Building_materials Architectural_elements Simple_machines"),
 ("Clothes", "Clothing Headwear Footwear Jewelry Fabrics Textiles Neckwear Gems"),
 ("Nature and weather", "Landforms Bodies_of_water Rain Wind Clouds Water Botany Flowers Palm_trees Woods Astronomy Geography Rocks Minerals Deserts Metals Weather Seasons Trees Plants"),
 ("Time", "Time Times_of_day Days_of_the_week Units_of_time Months Calendar"),
 ("Colours and shapes", "Colors Shapes Geometry Pigments"),
 ("Feelings", "Emotions Love Fear Hatred Happiness Sadness Anger"),
 ("School and knowledge", "Education Mathematics Arithmetic Linguistics Grammar Phonetics Sciences Physics Chemistry Biology Computing Internet Punctuation_marks Textual_division Music Sports Football_(soccer) Chess"),
 ("Islam", "Islam Islamic_law Islamic_jurisprudence Theology Religion Prayer"),
 ("Travel and town", "Vehicles Rail_transportation Watercraft Shops Automotive_parts Administrative_divisions Currencies Finance Business Economics Politics Law Military Units_of_measure"),
]
TOPIC = [(t, set(x.replace("_"," ") for x in c.split())) for t, c in TOPIC]
quran = json.load(open(quran_p))
AMB = set("لك له لها لهم لكم لنا قبل فقط سوف أليس اليس حقا هنا هناك لكن إذا اذا عند بعد مع كل ثم كما لما إلى الى على عن من في هل لم لن قد بل حتى أو او أن ان إن كان كانت كانا يكون ليس لست هذا هذه ذلك تلك أنت انت أنا انا نحن هو هي هم ماذا لماذا كيف أين اين متى وقت مثل غير بين حول فوق تحت أمام خلف دون منذ نعم كلا شكرا آسف اسف حسنا ربما جدا أيضا ايضا الآن الان يا لدي لديك عليك عليه".split())
import pathlib
WORDS = collections.defaultdict(list)
for line in open(pathlib.Path(quran_p).with_name("dl_morph") / "quran-morphology.txt", encoding="utf-8"):
    pp = line.split("\t")
    if len(pp) > 2:
        k = pp[0].rsplit(":", 1)[0]; WORDS[k].append((pp[1], pp[2]))
for segs in WORDS.values():
    if any(pos in ("P", "V") for _, pos in segs) or len(segs) > 1: AMB.add(bare("".join(f for f, _ in segs)))
QV = set()
for q in quran:
    if q["kind"] == "V":
        for x in (q["perf"], q["impf"], q["lem"]):
            if x: QV.add(norm(x))
NOUNBARE = set()
for line in open(words_p, encoding="utf-8"):
    e = json.loads(line)
    if e["pos"] != "verb": NOUNBARE.add(bare(e["w"]))
PATTERNS = set("فعل افعل أفعل تفعل مفعول فاعل مفعل انفعل استفعل افتعل تفاعل فعال فعيل".split())
seen = set((norm(q["lem"]), "v" if q["kind"]=="V" else "n") for q in quran if q["n"] >= 2)
seen |= set((norm(q["perf"]), "v") for q in quran if q["perf"])
for extra in sys.argv[6:]:
    for w in json.load(open(extra)): seen.add((norm(w), "n")); seen.add((norm(w), "v"))
cands = {}
for line in open(words_p, encoding="utf-8"):
    e = json.loads(line)
    if set(e["et"]) & BAD_TAGS: continue
    if any(BAD_CAT.search(c) for c in e["cats"]): continue
    if not re.search(r"[ً-ْ]", e["c"]): continue
    if " " in e["c"] or len(bare(e["c"])) < 2: continue
    gl = [s["g"] for s in e["g"] if not (set(s["t"]) & BAD_TAGS) and not BAD_GLOSS.search(s["g"])]
    if not gl or BAD_GLOSS.search(" ".join(s["g"] for s in e["g"])): continue
    b = bare(e["w"])
    if e["pos"] == "verb":
        if not e["np"]: continue
        n = bare(e["np"]); stem = n[1:]
        pres = sum(freq.get(x + stem, 0) for x in "يتنأ")
        past = freq.get(b, 0) + freq.get(b + "ت", 0) + freq.get(b + "وا", 0) + freq.get(b + "نا", 0)
        score = min(pres, past)
    elif b in AMB:
        score = 2 * freq.get("ال" + b, 0)
    else:
        score = freq.get(b, 0) + freq.get("ال" + b, 0) + 0.3 * (freq.get("و" + b, 0) + freq.get("ب" + b, 0))
    if score < 25: continue
    pos = "v" if e["pos"] == "verb" else "n"
    if bare(e["c"]) in PATTERNS: continue
    if pos == "v" and (norm(e["c"]) in QV or norm(e["np"] or "") in QV or bare(e["c"]) in NOUNBARE): continue
    key = (norm(e["c"]), pos)
    if key in seen: continue
    g = re.split(r";|\. ", gl[0])[0].strip().rstrip(".")
    if len(g) > 48: g = g[:48].rsplit(",", 1)[0]
    topic = next((t for t, cs in TOPIC if set(e["cats"]) & cs), None)
    if not topic: topic = {"verb": "Doing words (verbs)", "adj": "Describing words", "noun": "Naming words"}[e["pos"]]
    rich = len(e["g"]) + len(e["cats"])
    rec = {"ar": e["c"], "pos": e["pos"], "en": g, "pl": e["pl"], "np": e["np"], "topic": topic, "score": int(score), "rich": rich}
    gk = (bare(e["np"]) if pos == "v" else b, pos)
    if gk not in cands or cands[gk]["rich"] < rich: cands[gk] = rec
res = sorted(cands.values(), key=lambda r: -r["score"])[:N]
json.dump(res, open(out_p, "w"), ensure_ascii=False, indent=0)
print(len(cands), "candidates; kept", len(res))
print(collections.Counter(r["topic"] for r in res).most_common())
for r in res[:25] + res[700:715] + res[-15:]: print(r["ar"], r["np"] or "", "|", r["en"], "|", r["topic"], r["score"])
