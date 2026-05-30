/**
 * dictionary.js — Loads dictionary from data/dictionary.json
 * Supports audio playback and future community contributions
 */

let DICTIONARY = [];     // populated by loadDictionary()
let WOTD_LIST  = [];     // filtered from DICTIONARY where wotd === true
let currentAudio = null; // tracks currently playing HTMLAudioElement

// ── Load dictionary from external JSON ────────────────────────────────────────

async function loadDictionary() {
  try {
    const res  = await fetch('data/dictionary.json');
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = await res.json();

    DICTIONARY = json.words || [];
    WOTD_LIST  = DICTIONARY.filter(w => w.wotd === true);

    // Update stats counter
    const el = document.getElementById('stat-words');
    if (el) el.textContent = DICTIONARY.length + '+';

    // Update dictionary subtitle
    const sub = document.getElementById('dict-subtitle');
    if (sub) sub.textContent = `${DICTIONARY.length} words in Latin and Tifinagh`;

    // Now that data is loaded, initialize WOTD
    initWotd();

    return true;
  } catch (err) {
    console.warn('Dictionary load failed, falling back to empty set.', err);
    DICTIONARY = [];
    WOTD_LIST  = [];
    return false;
  }
}

// ── Audio playback ─────────────────────────────────────────────────────────────

/**
 * Play audio for a dictionary word by its element ID context or audio path
 * @param {string} audioSrc  - path to audio file (e.g. "audio/azul.mp3")
 * @param {HTMLElement} btn  - the button element to animate
 */
function playAudio(audioSrc, btn) {
  // Stop any currently playing audio
  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
    document.querySelectorAll('.audio-btn, .dict-audio-btn').forEach(b => b.classList.remove('playing'));
    if (currentAudio._src === audioSrc) {
      currentAudio = null;
      return; // toggle off
    }
  }

  const audio = new Audio(audioSrc);
  audio._src  = audioSrc;
  currentAudio = audio;

  if (btn) btn.classList.add('playing');

  audio.play().catch(err => {
    console.warn('Audio play failed:', err);
    showToast('Audio not available yet');
    if (btn) btn.classList.remove('playing');
    currentAudio = null;
  });

  audio.addEventListener('ended', () => {
    if (btn) btn.classList.remove('playing');
    currentAudio = null;
  });
}

/**
 * Play the WOTD audio (called from inline HTML)
 */
function playWordAudio(context) {
  if (context === 'wotd') {
    const dayIdx = new Date().getDay() % (WOTD_LIST.length || 1);
    const w = WOTD_LIST[dayIdx];
    if (!w || !w.audio) return;
    const btn = document.getElementById('wotd-audio-btn');
    playAudio(w.audio, btn);
  }
}

// ── WOTD ───────────────────────────────────────────────────────────────────────

function initWotd() {
  if (!WOTD_LIST.length) return;
  const w = WOTD_LIST[new Date().getDay() % WOTD_LIST.length];

  document.getElementById('wotd-word').textContent = w.latin;
  document.getElementById('wotd-tifi').textContent = w.tifi;
  document.getElementById('wotd-def').textContent  = w.def;

  const audioBtn = document.getElementById('wotd-audio-btn');
  if (audioBtn) {
    audioBtn.style.display = w.audio ? 'inline-flex' : 'none';
  }
}

function saveWotd() {
  if (!WOTD_LIST.length) return;
  const w    = WOTD_LIST[new Date().getDay() % WOTD_LIST.length];
  const favs = JSON.parse(localStorage.getItem('tamazight_favs') || '[]');
  if (!favs.find(f => f.latin === w.latin)) {
    favs.push(w);
    localStorage.setItem('tamazight_favs', JSON.stringify(favs));
  }
  showToast('Saved to favorites! ⭐');
}

// ── Search ─────────────────────────────────────────────────────────────────────

function doSearch() {
  const q  = document.getElementById('dict-input').value.toLowerCase().trim();
  const el = document.getElementById('dict-results');

  if (!q) {
    el.innerHTML = '<div style="color:var(--text3);font-size:15px;text-align:center;padding:40px">Start typing to search the dictionary…</div>';
    return;
  }

  const latinQ = toLatin(q);
  const results = DICTIONARY.filter(w =>
    w.latin.toLowerCase().includes(q) ||
    w.tifi.includes(q) ||
    w.def.toLowerCase().includes(q) ||
    (w.def_fr && w.def_fr.toLowerCase().includes(q)) ||
    (latinQ && w.latin.toLowerCase().includes(latinQ.toLowerCase()))
  );

  if (!results.length) {
    el.innerHTML = `<div style="color:var(--text3);font-size:15px;text-align:center;padding:40px">No results for "<em>${q}</em>"</div>`;
    return;
  }

  el.innerHTML = results.map(w => renderDictCard(w)).join('');
}

/**
 * Render a single dictionary card as HTML string
 */
function renderDictCard(w) {
  const audioHtml = w.audio
    ? `<button class="dict-audio-btn" onclick="playAudio('${w.audio}', this)" title="Play pronunciation">▶ Listen</button>`
    : `<span class="dict-contribute-tip">No audio yet — <a href="https://github.com/tamazight-hub/dictionary" target="_blank" rel="noopener">contribute one</a></span>`;

  return `
    <div class="dict-card">
      <div class="dict-card-top">
        <div>
          <span class="dict-word">${w.latin}</span>
          <span class="dict-tifinagh">${w.tifi}</span>
        </div>
        ${audioHtml}
      </div>
      <span class="dict-pos">${w.pos}</span>
      <div class="dict-def">${w.def}${w.def_fr ? ` · <span style="color:var(--text3)">${w.def_fr}</span>` : ''}</div>
      ${w.example ? `<div class="dict-example">${w.example}</div>` : ''}
    </div>
  `;
}
