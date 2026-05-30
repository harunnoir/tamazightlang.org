/**
 * keyboard.js — Virtual keyboard, input handling, word suggestions, auto-replacement
 */

let kbMode = 'latin'; // 'latin' | 'tifinagh' | 'latinkb'

// Auto-replacement map: type these sequences to get special Amazigh letters
const AUTO_REPLACE_MAP = {
  'gh': '\u0263',
  'kh': 'x',
  'ch': 'c',
  'dh': 'd',
  'h`': '\u1e25',
  't`': '\u1e6d',
  'd`': '\u1e0d',
  's`': '\u1e63',
  'z`': '\u1e93',
  'g`': '\u0263',
  'e`': '\u025b',
  'r`': '\u1e5b',
};

// Reverse map for display purposes
const AUTO_REPLACE_DISPLAY = {
  'gh': '\u0263 (gamma)',
  'kh': 'x (kh)',
  'ch': 'c (ch)',
  'dh': 'd (dh)',
  'h`': '\u1e25 (ha with dot)',
  't`': '\u1e6d (ta with dot)',
  'd`': '\u1e0d (da with dot)',
  's`': '\u1e63 (sa with dot)',
  'z`': '\u1e93 (za with dot)',
  'g`': '\u0263 (gamma)',
  'e`': '\u025b (ayin)',
  'r`': '\u1e5b (ra with dot)',
};

let autoReplaceEnabled = true;

function buildVirtualKb() {
  const el = document.getElementById('virtual-kb');
  let rows;
  if (kbMode === 'tifinagh')    rows = KB_TIFI_ROWS;
  else if (kbMode === 'latinkb') rows = KB_LATINKB_ROWS;
  else                           rows = KB_LATIN_ROWS;

  // Build keyboard rows
  let html = rows.map(row =>
    `<div class="kb-row">${
      row.map(k => `<button class="kb-key" onclick="insertChar('${k}')">${k}</button>`).join('')
    }</div>`
  ).join('');

  // Add special auto-replace keys row for latin/latinkb modes
  if (kbMode !== 'tifinagh') {
    html += `<div class="kb-row kb-special-row">${
      ['\u0263','\u1e25','\u1e6d','\u1e0d','\u1e63','\u1e93','\u025b','\u1e5b'].map(k => 
        `<button class="kb-key kb-special" onclick="insertChar('${k}')">${k}</button>`
      ).join('')
    }</div>`;
  }

  html += `<div class="kb-row">
         <button class="kb-key back" onclick="backspaceKb()">⌫ Del</button>
         <button class="kb-key space" onclick="insertChar(' ')">Space</button>
       </div>`;

  el.innerHTML = html;
}

function insertChar(c) {
  const ta = document.getElementById('kb-input');
  const s  = ta.selectionStart;
  const e  = ta.selectionEnd;
  ta.value = ta.value.slice(0, s) + c + ta.value.slice(e);
  ta.selectionStart = ta.selectionEnd = s + c.length;
  ta.focus();
  onKbInput();
}

function backspaceKb() {
  const ta = document.getElementById('kb-input');
  const s  = ta.selectionStart;
  if (s > 0) {
    ta.value = ta.value.slice(0, s - 1) + ta.value.slice(s);
    ta.selectionStart = ta.selectionEnd = s - 1;
  }
  ta.focus();
  onKbInput();
}

/**
 * Auto-replace special sequences in text
 * e.g., "h`" → "ḥ", "gh" → "ɣ"
 */
function autoReplaceText(text) {
  if (!autoReplaceEnabled) return text;

  let result = text;
  // Sort keys by length (longest first) to avoid partial replacements
  const keys = Object.keys(AUTO_REPLACE_MAP).sort((a, b) => b.length - a.length);

  for (const key of keys) {
    const regex = new RegExp(key, 'g');
    result = result.replace(regex, AUTO_REPLACE_MAP[key]);
  }

  return result;
}

function onKbInput() {
  let val = document.getElementById('kb-input').value;

  // Apply auto-replacement
  val = autoReplaceText(val);
  document.getElementById('kb-input').value = val;

  const converted = (kbMode === 'tifinagh') ? toLatin(val) : toTifinagh(val);
  document.getElementById('kb-converted').textContent = converted || '\u2d5f\u2d49\u2d3c\u2d49\u2d4f\u2d30\u2d56 \u2d37\u2d49\u2d59\u2d4e\u2d4d\u2d30\u2d61';

  // Word suggestions
  const words = val.split(' ');
  const last  = (words[words.length - 1] || '').toLowerCase();
  let sugs    = [];
  if (last.length >= 2) {
    for (const [prefix, list] of Object.entries(SUGGESTIONS_MAP)) {
      if (last.startsWith(prefix.toLowerCase()) || prefix.toLowerCase().startsWith(last)) {
        sugs = [...sugs, ...list.filter(w => !sugs.includes(w))];
      }
    }
  }
  const sugEl = document.getElementById('kb-suggestions');
  sugEl.innerHTML = sugs.slice(0, 6).map(s =>
    `<button class="suggestion" onclick="insertSuggestion('${s}')">
      ${s} <span style="color:var(--text3);font-size:11px">${toTifinagh(s)}</span>
    </button>`
  ).join('');
}

function insertSuggestion(word) {
  const ta    = document.getElementById('kb-input');
  const words = ta.value.split(' ');
  words[words.length - 1] = word + ' ';
  ta.value = words.join(' ');
  onKbInput();
  ta.focus();
}

function setKbMode(mode) {
  kbMode = mode;
  document.getElementById('kb-latin-btn').className   = 'kb-mode-btn' + (mode === 'latin'   ? ' active' : '');
  document.getElementById('kb-tifi-btn').className    = 'kb-mode-btn' + (mode === 'tifinagh' ? ' active' : '');
  document.getElementById('kb-latinkb-btn').className = 'kb-mode-btn' + (mode === 'latinkb' ? ' active' : '');

  const subtitles = {
    latin:    'Type in Latin Amazigh — see Tifinagh instantly',
    tifinagh: 'Type in Tifinagh — see Latin instantly',
    latinkb:  'Type in Latin (QWERTY layout) — special Amazigh letters included',
  };
  const directions = {
    latin:    'Tifinagh Output',
    tifinagh: 'Latin Output',
    latinkb:  'Tifinagh Output',
  };
  document.getElementById('kb-sub').textContent        = subtitles[mode];
  document.getElementById('conv-direction').textContent = directions[mode];
  buildVirtualKb();
}

function toggleAutoReplace() {
  autoReplaceEnabled = !autoReplaceEnabled;
  const btn = document.getElementById('kb-autoreplace-btn');
  if (btn) {
    btn.classList.toggle('active', autoReplaceEnabled);
    btn.textContent = autoReplaceEnabled ? '✓ Auto-replace ON' : 'Auto-replace OFF';
  }
  showToast(autoReplaceEnabled ? 'Auto-replace enabled' : 'Auto-replace disabled');
}

function copyKbText()  { const t = document.getElementById('kb-input').value; if (t) { navigator.clipboard?.writeText(t); showToast('Text copied!'); } }
function clearKb()     { document.getElementById('kb-input').value = ''; document.getElementById('kb-converted').textContent = '\u2d5f\u2d49\u2d3c\u2d49\u2d4f\u2d30\u2d56 \u2d37\u2d49\u2d59\u2d4e\u2d4d\u2d30\u2d61'; document.getElementById('kb-suggestions').innerHTML = ''; }
function saveKbLocal() { const t = document.getElementById('kb-input').value; localStorage.setItem('tamazight_kb_save', t); showToast('Saved locally!'); }
function exportTxt()   {
  const t = document.getElementById('kb-input').value;
  if (!t) return;
  const b = new Blob([t], {type:'text/plain'});
  const a = document.createElement('a');
  a.href = URL.createObjectURL(b);
  a.download = 'tamazight.txt';
  a.click();
  showToast('Exported as TXT');
}

// Converter
function setupConverter() {
  const el = document.getElementById('conv-examples');
  el.innerHTML = CONV_EXAMPLES.map(e =>
    `<button class="suggestion" onclick="setConvExample('${e}')">${e}</button>`
  ).join('');
}
function setConvExample(text) { document.getElementById('conv-input').value = text; doConvert(); }
function doConvert() {
  const inp    = document.getElementById('conv-input').value;
  const script = detectScript(inp);
  const out    = convert(inp, script);
  document.getElementById('conv-output').textContent = out || 'Tifinagh output appears here...';
  document.getElementById('conv-in-label').textContent  = script === 'latin' ? 'Latin Amazigh' : 'Tifinagh';
  document.getElementById('conv-out-label').textContent = script === 'latin' ? 'Tifinagh' : 'Latin Amazigh';
}
function copyConvInput()  { const t = document.getElementById('conv-input').value;                    if (t) { navigator.clipboard?.writeText(t); showToast('Copied!'); } }
function copyConvOutput() { const t = document.getElementById('conv-output').textContent;             if (t) { navigator.clipboard?.writeText(t); showToast('Tifinagh copied!'); } }
