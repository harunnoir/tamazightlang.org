# Tamazight Hub

> The Amazigh Digital Platform — Type, Learn, Explore Tamazight in Latin and Tifinagh.

## Project Structure

```
tamazight-hub/
├── index.html              ← Entry point
│
├── css/
│   ├── base.css            ← Reset, CSS variables, body
│   ├── components.css      ← Nav, buttons, cards, toast, WOTD
│   ├── sections.css        ← Keyboard, dictionary, learning, culture
│   └── theme.css           ← Light mode overrides
│
├── js/
│   ├── engine.js           ← Transliteration core (Latin ↔ Tifinagh)
│   ├── data.js             ← Static data: lessons, flashcards, alphabet, culture
│   ├── dictionary.js       ← Loads dictionary.json, audio playback, search
│   ├── keyboard.js         ← Virtual keyboard, converter
│   ├── learn.js            ← Lessons, flashcards, alphabet, culture rendering
│   └── app.js              ← Navigation, theme, toast, init
│
├── data/
│   └── dictionary.json     ← Dictionary — THE file to contribute to!
│
└── audio/
    └── *.mp3               ← Word pronunciation audio files
```

---

## Contributing to the Dictionary

The dictionary lives in `data/dictionary.json`. **Everyone is welcome to add words.**

### Word Entry Format

```json
{
  "id":      "unique-slug",          // required — stable ID, no spaces
  "latin":   "Aɣrum",                // required — Latin transcription
  "tifi":    "ⴰⵖⵔⵓⵎ",               // required — Tifinagh Unicode
  "pos":     "n.",                   // required — part of speech
  "def":     "Bread",                // required — English definition
  "def_fr":  "Pain",                 // optional — French definition
  "def_ar":  "خبز",                  // optional — Arabic definition
  "example": "Ariɣ aɣrum. (I eat bread.)", // optional — example sentence
  "audio":   "audio/aghrum.mp3",     // optional — relative path to audio
  "tags":    ["food", "daily-life"], // optional — topic tags for filtering
  "dialect": "standard",             // optional — tachelhit | tarifit | tamazight | tuareg | standard
  "source":  "Your Name / Reference", // optional — attribution
  "wotd":    true                    // optional — include in Word of the Day pool
}
```

### Part of Speech Values
- `n.` — noun
- `v.` — verb
- `adj.` — adjective
- `adv.` — adverb
- `pron.` — pronoun
- `num.` — numeral
- `interj.` — interjection
- `prep.` — preposition
- `adj/n.` — adjective or noun

### Transcription Standard
Latin transcriptions follow **IRCAM** (Institut Royal de la Culture Amazighe) standard where possible.

---

## Contributing Audio Files

Audio files go in the `audio/` folder, named `{word-id}.mp3` (e.g. `audio/azul.mp3`).

- Format: **MP3** or **OGG**
- Bitrate: 64–128 kbps is fine
- Length: just the word or short phrase, 1–3 seconds
- Quality: clear, native speaker pronunciation preferred

Then add `"audio": "audio/your-word.mp3"` to the word's entry in `dictionary.json`.

---

## Transliteration Engine

`js/engine.js` handles all Latin ↔ Tifinagh conversion.

Digraph mappings (processed before single chars):
| Latin | Tifinagh |
|-------|----------|
| gh / ɣ | ⵖ |
| kh | ⵅ |
| ch | ⵛ |
| dh | ⴷ |
| ts | ⵜⵙ |

To add new mappings, edit `DIGRAPHS`, `SPECIALS`, or `LATIN_MAP` in `engine.js`.

---

## License

- Dictionary data: [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) 
- Source code is licensed under the GNU General Public License v3.0 (GPL-3.0)
