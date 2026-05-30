/**
 * engine.js — Core transliteration engine
 * Converts between Latin Amazigh and Tifinagh script
 */

const TIFI_TO_LATIN = {
  'ⵖ':'ɣ', 'ⵅ':'kh', 'ⵛ':'ch', 'ⴰ':'a', 'ⴱ':'b', 'ⴷ':'d', 'ⴻ':'e', 'ⴼ':'f', 'ⴳ':'g',
  'ⵀ':'h', 'ⵃ':'ḥ', 'ⵉ':'i', 'ⵊ':'j', 'ⴽ':'k', 'ⵍ':'l', 'ⵎ':'m', 'ⵏ':'n', 'ⵓ':'u',
  'ⵒ':'p', 'ⵇ':'q', 'ⵔ':'r', 'ⵙ':'s', 'ⵚ':'ṣ', 'ⵟ':'ṭ', 'ⵜ':'t', 'ⵡ':'w', 'ⵢ':'y',
  'ⵣ':'z', 'ⵥ':'ẓ', 'ⴹ':'ḍ', 'ⵠ':'v', ' ':' ', '\n':'\n',
};

const DIGRAPHS = { 'gh':'ⵖ', 'kh':'ⵅ', 'ch':'ⵛ', 'dh':'ⴷ', 'ts':'ⵜⵙ' };

const SPECIALS = { 'ɣ':'ⵖ', 'ḥ':'ⵃ', 'ṭ':'ⵟ', 'ḍ':'ⴹ', 'ṣ':'ⵚ', 'ẓ':'ⵥ', 'ɛ':'ⴻ', 'ε':'ⴻ' };

const LATIN_MAP = {
  'a':'ⴰ','b':'ⴱ','c':'ⵛ','d':'ⴷ','e':'ⴻ','f':'ⴼ','g':'ⴳ','h':'ⵀ','i':'ⵉ',
  'j':'ⵊ','k':'ⴽ','l':'ⵍ','m':'ⵎ','n':'ⵏ','o':'ⵓ','p':'ⵒ','q':'ⵇ','r':'ⵔ',
  's':'ⵙ','t':'ⵜ','u':'ⵓ','v':'ⵠ','w':'ⵡ','x':'ⵅ','y':'ⵢ','z':'ⵣ',
};

/**
 * Convert Tifinagh → Latin
 */
function toLatin(text) {
  let out = '';
  for (let i = 0; i < text.length; i++) {
    out += (TIFI_TO_LATIN[text[i]] || text[i]);
  }
  return out;
}

/**
 * Convert Latin → Tifinagh
 * Processes digraphs first, then special chars, then standard map
 */
function toTifinagh(text) {
  let out = '', i = 0;
  while (i < text.length) {
    const two = text.slice(i, i + 2).toLowerCase();
    if (DIGRAPHS[two]) { out += DIGRAPHS[two]; i += 2; continue; }
    const c = text[i];
    const cl = c.toLowerCase();
    if (SPECIALS[c]) { out += SPECIALS[c]; i++; continue; }
    if (SPECIALS[cl]) { out += SPECIALS[cl]; i++; continue; }
    if (LATIN_MAP[cl]) { out += LATIN_MAP[cl]; i++; continue; }
    out += c; i++;
  }
  return out;
}

/**
 * Auto-detect script of input text
 */
function detectScript(text) {
  return /[\u2D30-\u2D7F]/.test(text) ? 'tifinagh' : 'latin';
}

/**
 * Convert text, auto-detecting source script
 */
function convert(text, from) {
  if (!text) return '';
  return from === 'latin' ? toTifinagh(text) : toLatin(text);
}
