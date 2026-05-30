/**
 * app.js — Main controller: navigation, theme toggling, toast, initialization
 * Entry point that wires everything together after all modules have loaded
 */

let scriptMode = 'latin'; // 'latin' | 'tifinagh'
let darkMode   = true;

// ── Navigation ───────────────────────────────────────────────────────────────

const SECTION_IDS = ['home','keyboard','learn','converter','dictionary','culture'];

function showSection(name, arg) {
  // Hide all sections (including lesson view)
  [...SECTION_IDS, 'lesson'].forEach(s => {
    const el = document.getElementById('sec-' + s);
    if (el) el.style.display = 'none';
  });

  // Show target
  const target = document.getElementById('sec-' + name);
  if (target) target.style.display = 'block';

  // Update nav active state
  document.querySelectorAll('.nav-link').forEach((btn, i) => {
    btn.classList.toggle('active', SECTION_IDS[i] === name);
  });

  // Section-specific hooks
  if (name === 'learn') {
    if (arg) {
      const tabMap = { alphabet:'alphabet', flashcards:'flashcards', beginner:'beginner', intermediate:'intermediate', advanced:'advanced' };
      const mode   = tabMap[arg] || 'beginner';
      const tabEl  = [...document.querySelectorAll('.level-tab')].find(t => t.textContent.toLowerCase().includes(mode));
      setLevel(mode, tabEl);
    } else {
      renderLearnContent();
    }
  }

  if (name === 'culture') renderCulture();

  if (name === 'dictionary') {
    const r = document.getElementById('dict-results');
    if (!r.innerHTML) {
      r.innerHTML = '<div style="color:var(--text3);font-size:15px;text-align:center;padding:40px">Start typing to search the dictionary…</div>';
    }
  }

  window.scrollTo(0, 0);
}

// ── Script toggle ─────────────────────────────────────────────────────────────

function toggleScript() {
  scriptMode = scriptMode === 'latin' ? 'tifinagh' : 'latin';
  document.getElementById('script-label').textContent =
    scriptMode === 'latin' ? 'Latin → ⵜⵉⴼⵉⵏⴰⵖ' : 'ⵜⵉⴼⵉⵏⴰⵖ → Latin';
  showToast(scriptMode === 'latin' ? 'Latin mode active' : 'Tifinagh mode active');
}

// ── Theme ─────────────────────────────────────────────────────────────────────

function toggleTheme() {
  darkMode = !darkMode;
  document.body.className = darkMode ? '' : 'light';
  localStorage.setItem('tamazight_theme', darkMode ? 'dark' : 'light');
}

// ── Toast ─────────────────────────────────────────────────────────────────────

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2500);
}

// ── Initialization ────────────────────────────────────────────────────────────

(async function init() {
  // Restore theme
  const savedTheme = localStorage.getItem('tamazight_theme');
  if (savedTheme === 'light') { darkMode = false; document.body.className = 'light'; }

  // Restore saved keyboard text
  const savedKb = localStorage.getItem('tamazight_kb_save');
  if (savedKb) {
    const ta = document.getElementById('kb-input');
    if (ta) ta.value = savedKb;
  }

  // Load dictionary asynchronously (also initializes WOTD when ready)
  await loadDictionary();

  // Setup virtual keyboard & converter
  buildVirtualKb();
  setupConverter();
})();
