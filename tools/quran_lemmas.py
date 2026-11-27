import json, sys, re, collections
morph, wbw_path, out = sys.argv[1:4]
wbw = json.load(open(wbw_path))
words = collections.OrderedDict()
for line in open(morph, encoding="utf-8"):
    p = line.rstrip("\n").split("\t")
    if len(p) < 4: continue
    s, v, w, seg = p[0].split(":")
    words.setdefault(f"{s}:{v}:{w}", []).append((p[1], p[2], p[3].split("|")))
lem = {}
for key, segs in words.items():
    stems = [(f, pos, t) for f, pos, t in segs if any(x.startswith("LEM:") for x in t) and "PREF" not in t and "SUFF" not in t]
    if not stems: continue
    f, pos, tags = stems[0]
    L = next(x[4:] for x in tags if x.startswith("LEM:"))
    root = next((x[5:] for x in tags if x.startswith("ROOT:")), "")
    kind = {"V": "V", "P": "P"}.get(pos, "N")
    if "PN" in tags: kind = "PN"
    elif any(t in tags for t in ("PRON", "DEM", "REL")): kind = "P"
    e = lem.setdefault((L, kind), {"lem": L, "root": root, "kind": kind, "n": 0, "g": [collections.Counter() for _ in range(4)], "b": [collections.Counter() for _ in range(4)], "perf": collections.Counter(), "impf": collections.Counter(), "indef": collections.Counter()})
    e["n"] += 1
    W = wbw.get(key, {})
    alone = len(segs) == 1
    if kind == "V":
        is3 = "3MS" in tags and "PASS" not in tags
        pr = 0 if (alone and "PERF" in tags and is3) else 1 if (alone and "IMPF" in tags and is3) else 2 if alone else 3
        if alone and is3 and "PERF" in tags: e["perf"][W.get("i") or f] += 1
        if alone and is3 and "IMPF" in tags and not any(t.startswith("MOOD:") and t != "MOOD:IND" for t in tags): e["impf"][W.get("i") or f] += 1
    else:
        pr = 0 if (alone and "NOM" in tags) else 1 if alone else 2 if len(segs) == 2 else 3
        if alone and "INDEF" in tags and "NOM" in tags: e["indef"][W.get("i") or f] += 1
    if W.get("en"): e["g"][pr][W["en"].strip()] += 1
    if W.get("bn"): e["b"][pr][W["bn"].strip()] += 1
def clean(g):
    g = re.sub(r"\s+", " ", g).strip(" \"'“”.,;:!?")
    h = re.sub(r"\([^)]*\)", "", g).strip(" \"'“”.,;:-")
    return re.sub(r"\s+", " ", h) if len(h) >= 2 else g.replace("(", "").replace(")", "")
LEAD = re.compile(r"^(?:and |so |then |indeed |surely |verily |the |a |an |any |of |your |their |his |her |its |our |my |you |they |we |he |she )+", re.I)
def simplify(g, kind):
    h = LEAD.sub("", g).strip()
    if len(h) < 2: h = g
    if kind != "PN" and not re.search(r"[A-Z]", h[1:]) and not re.match(r"(Allah|Lord|Messenger|Prophet)\b", h): h = h[:1].lower() + h[1:]
    return h
def best(cs, kind="N", bn=False):
    for c in cs:
        if not c: continue
        tot = sum(c.values()); cands = []
        for g, n in c.most_common(6):
            g = clean(g) if bn else simplify(clean(g), kind)
            words = len(g.split())
            cands.append((n / tot / (1 + 0.35 * max(0, words - 2)), g))
        return max(cands)[1] if cands else ""
    return ""
def fix_ending(ar, kind):
    if kind != "V": return ar
    out = []
    for w in ar.split():
        if w.endswith("\u0652"):
            w = w[:-1] + ("\u064F" if w[:1] in "يتنأ" and len(w) > 3 else "\u064E")
        out.append(w)
    return " ".join(out)
res = []
for (L, kind), e in lem.items():
    perf = e["perf"].most_common(1)[0][0] if e["perf"] else ""
    impf = e["impf"].most_common(1)[0][0] if e["impf"] else ""
    if kind == "V":
        ar = " ".join(dict.fromkeys(x for x in (perf or L, impf) if x))
    elif kind == "N" and e["indef"]:
        ar = e["indef"].most_common(1)[0][0]
    else:
        ar = L
    ar = re.sub(r"[\u06D6-\u06ED]", "", ar).strip()
    ar = " ".join(re.sub(r"^(.)\u0651", r"\1", re.sub(r"^[\u064B-\u0652\u0670]+", "", x)) for x in ar.split())
    ar = ar.replace("ٱ", "ا").replace("ۡ", "ْ").replace("ـٰ", "ٰ")
    ar = fix_ending(ar, kind)
    res.append({"ar": ar, "lem": L, "root": e["root"], "kind": kind, "n": e["n"], "en": best(e["g"], kind), "bn": best(e["b"], kind, True)})
res.sort(key=lambda r: -r["n"])
json.dump(res, open(out, "w"), ensure_ascii=False, indent=0)
print("lemmas", len(res), "freq>=2", sum(r["n"] >= 2 for r in res))
for r in res[:15] + res[290:300] + res[1500:1506] + res[2700:2704]: print(r["n"], r["ar"], "|", r["root"], "|", r["en"], "|", r["bn"], "|", r["kind"])
