# Tools

How the generated parts of the site are made. Run from the `website/` folder.

## Word bank (`src/vocab.js`)

1. `python3 tools/fetch_wbw.py wbw.json` downloads Quran.com word-by-word English and Bangla for every verse.
2. Download `quran-morphology.txt` (Quranic Arabic Corpus, from github.com/mustafa0x/quran-morphology).
3. `python3 tools/quran_lemmas.py quran-morphology.txt wbw.json quran_lemmas.json` groups every word by dictionary form, counts it and picks the plainest meaning.
4. Stream Wiktionary's Arabic data through the filter:
   `curl -s https://kaikki.org/dictionary/Arabic/kaikki.org-dictionary-Arabic.jsonl | python3 tools/kaikki_filter.py ar_words.jsonl cats.json`
5. Download `ar_50k.txt` from github.com/hermitdave/FrequencyWords (content/2018/ar).
6. `python3 tools/everyday.py ar_words.jsonl ar_50k.txt quran_lemmas.json everyday.json 1700 lesson_words.json` ranks everyday words by frequency.
7. `everyday_reviewed.txt` is the hand review of that list: `index|english|bangla[|corrected arabic]`. Words not listed were dropped.
8. `python3 tools/make_vocab.py quran_lemmas.json everyday.json tools/everyday_reviewed.txt src/vocab.js`

## Audio (`audio/*.mp3`, `src/audio_index.js`)

```
pip install edge-tts           # also needs ffmpeg
node tools/collect_audio.js > texts.json
python3 tools/make_audio.py texts.json ~/.cache/madinah-audio
python3 build.py
```

Run this again after changing any Arabic text in `src/`. Clips already recorded are reused from the cache.

## Hadith words (`src/hadith.js`, `src/hadith_counts.js`)

`src/hadith.js` is written by hand. To refresh the counts, download `bukhari.json`, `muslim.json`,
`riyad_assalihin.json` and `nawawi40.json` from github.com/AhmedBaset/hadith-json (folder `db/by_book`) and run
`python3 tools/hadith_counts.py FOLDER`.

## Qur'an core words (`src/qcore.js`)

```
curl -o sahih.json https://api.quran.com/api/v4/quran/translations/20
python3 tools/quran_core.py quran-morphology.txt wbw.json sahih.json quran_lemmas.json src/qcore.js
```
