import sys, json, collections
out = open(sys.argv[1], "w")
catc = collections.Counter(); n = 0
for line in sys.stdin:
    try: e = json.loads(line)
    except Exception: continue
    if e.get("lang_code") not in (None, "ar") or e.get("pos") not in ("noun", "adj", "verb"): continue
    forms = e.get("forms", [])
    canon = next((f["form"] for f in forms if "canonical" in f.get("tags", [])), None)
    if not canon: continue
    plural = next((f["form"] for f in forms if f.get("source") is None and "plural" in f.get("tags", []) and "canonical" not in f.get("tags", [])), None)
    nonpast = next((f["form"] for f in forms if "non-past" in f.get("tags", [])), None)
    fem = next((f["form"] for f in forms if f.get("source") is None and "feminine" in f.get("tags", []) and "plural" not in f.get("tags", [])), None)
    senses = []; cats = set()
    for s in e.get("senses", []):
        if "form-of" in s.get("tags", []) or "alt-of" in s.get("tags", []): continue
        g = s.get("glosses") or []
        if g: senses.append({"g": g[-1], "t": s.get("tags", [])})
        for c in s.get("categories", []):
            c = c if isinstance(c, str) else c.get("name", "")
            if c and not c.startswith(("Pages", "Requests", "Entries", "Terms")): cats.add(c)
    if not senses: continue
    for c in cats: catc[c] += 1
    out.write(json.dumps({"w": e["word"], "c": canon, "pos": e["pos"], "pl": plural, "np": nonpast, "f": fem, "g": senses[:4], "et": e.get("tags", []), "cats": sorted(cats)}, ensure_ascii=False) + "\n")
    n += 1
json.dump(catc.most_common(), open(sys.argv[2], "w"), ensure_ascii=False)
print("kept", n, file=sys.stderr)
