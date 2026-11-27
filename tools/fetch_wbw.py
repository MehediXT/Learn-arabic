# Download Quran.com word-by-word (en + bn) for all chapters into one JSON file.
import json, sys, time, urllib.request
from concurrent.futures import ThreadPoolExecutor
OUT = sys.argv[1]
def get(url):
    for i in range(5):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (study tool)"})
            return json.load(urllib.request.urlopen(req, timeout=30))
        except Exception as e:
            time.sleep(2 + i * 3)
    raise RuntimeError(url)
def chapter(ch):
    res = {}
    for lang in ("en", "bn"):
        page = 1
        while True:
            d = get(f"https://api.quran.com/api/v4/verses/by_chapter/{ch}?words=true&language={lang}&word_fields=text_imlaei,text_uthmani&per_page=50&page={page}")
            for v in d["verses"]:
                for w in v["words"]:
                    if w["char_type_name"] != "word": continue
                    k = f'{v["verse_key"]}:{w["position"]}'
                    r = res.setdefault(k, {"u": w["text_uthmani"], "i": w.get("text_imlaei")})
                    r[lang] = (w.get("translation") or {}).get("text")
            nxt = d["pagination"].get("next_page")
            if not nxt: break
            page = nxt
    return res
allw = {}
with ThreadPoolExecutor(4) as ex:
    for i, r in enumerate(ex.map(chapter, range(1, 115))):
        allw.update(r)
        print(i + 1, len(allw), flush=True, file=sys.stderr)
json.dump(allw, open(OUT, "w"), ensure_ascii=False)
print("words", len(allw))
