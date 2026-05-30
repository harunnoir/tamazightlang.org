/**
 * app.js — Main controller: navigation, theme toggling, toast, initialization
 * Entry point that wires everything together after all modules have loaded
 */

let scriptMode = 'latin'; // 'latin' | 'tifinagh'
let darkMode   = true;

// ── Navigation ───────────────────────────────────────────────────────────────

const SECTION_IDS = ['home','keyboard','learn','converter','dictionary','culture','about'];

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

  if (name === 'about') renderAbout();

  window.scrollTo(0, 0);
}

// ── Script toggle ─────────────────────────────────────────────────────────────

function toggleScript() {
  scriptMode = scriptMode === 'latin' ? 'tifinagh' : 'latin';
  document.getElementById('script-label').textContent =
    scriptMode === 'latin' ? 'Latin → \u2d5f\u2d49\u2d3c\u2d49\u2d4f\u2d30\u2d56' : '\u2d5f\u2d49\u2d3c\u2d49\u2d4f\u2d30\u2d56 → Latin';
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

// ── About page content ────────────────────────────────────────────────────────

function renderAbout() {
  const el = document.getElementById('about-content');
  if (el && el.innerHTML.trim() === '') {
    el.innerHTML = `
      <div class="about-hero">
        <div class="about-badge">✦ About This Project</div>
        <h1>Why Tamazight <span>Matters</span></h1>
        <p class="about-sub">A personal mission to preserve, teach, and celebrate one of the world's oldest living languages.</p>
      </div>

      <div class="about-sections">
        <div class="about-card">
          <div class="about-icon">📜</div>
          <h2>What is Tamazight?</h2>
          <p>Tamazight (also known as Berber or Amazigh) is a family of languages spoken by the Amazigh people across North Africa — from Morocco's Atlantic coast to Egypt's Siwa Oasis, and from the Mediterranean to the Sahara Desert.</p>
          <p>With over <strong>40 million speakers</strong>, it is one of Africa's most widely spoken indigenous languages. Tamazight encompasses several major dialects including <strong>Tachelhit</strong> (Souss), <strong>Tamazight</strong> (Middle Atlas), <strong>Tarifit</strong> (Rif), and <strong>Tamasheq</strong> (Tuareg).</p>
          <p>The language carries a rich literary tradition spanning millennia — from ancient rock inscriptions in Tifinagh script to contemporary poetry, music, and digital media.</p>
          <div class="about-highlight">
            <span class="tifi-quote">\u2d5f\u2d30\u2d4d\u2d30\u2d63\u2d49\u2d56\u2d5c \u2d43\u2d30\u2d4d \u2d59\u2d49\u2d4f\u2d4d\u2d49\u2d4f\u2d5c</span>
            <span class="tifi-trans">"Tamazight is our identity"</span>
          </div>
        </div>

        <div class="about-card">
          <div class="about-icon">⚡</div>
          <h2>The Point of This Website</h2>
          <p>This platform was built with a simple but urgent purpose: <strong>to make Tamazight accessible in the digital age.</strong></p>
          <p>Most language learning platforms ignore indigenous languages entirely. Amazigh learners often struggle to find:</p>
          <ul class="about-list">
            <li>Reliable Latin-to-Tifinagh transliteration tools</li>
            <li>Structured, progressive lessons from beginner to advanced</li>
            <li>A searchable, growing dictionary with audio pronunciation</li>
            <li>Resources that treat both scripts (Latin and Tifinagh) as equals</li>
          </ul>
          <p>Tamazight Hub fills this gap. It is designed to be <strong>the most complete dual-script platform</strong> for learning, typing, and exploring the Amazigh language — always free, always open-source, and always community-driven.</p>
        </div>

        <div class="about-card warning">
          <div class="about-icon">\u26a0\ufe0f</div>
          <h2>Challenges Facing Tamazight</h2>
          <p>Despite its ancient roots and millions of speakers, Tamazight faces serious threats:</p>

          <div class="challenge-grid">
            <div class="challenge-item">
              <strong>Digital Exclusion</strong>
              <span>Most software, keyboards, and platforms do not support Tifinagh or Amazigh Latin characters natively. Speakers are forced to adapt to dominant languages for basic digital communication.</span>
            </div>
            <div class="challenge-item">
              <strong>Educational Neglect</strong>
              <span>For decades, Tamazight was excluded from formal education in many North African countries. Even where it is now taught, resources remain scarce and curricula underdeveloped.</span>
            </div>
            <div class="challenge-item">
              <strong>Generational Decline</strong>
              <span>Young people in urban areas increasingly grow up speaking only Arabic or French. Without active preservation, dialects are at risk of disappearing within a few generations.</span>
            </div>
            <div class="challenge-item">
              <strong>Fragmentation</strong>
              <span>The lack of a single standardized dialect creates challenges for unified education and media. Resources developed for one region may not serve speakers of another dialect.</span>
            </div>
            <div class="challenge-item">
              <strong>Limited Online Resources</strong>
              <span>Compared to major world languages, Tamazight has very few websites, apps, dictionaries, or learning platforms. This digital void accelerates language decline.</span>
            </div>
            <div class="challenge-item">
              <strong>Political Marginalization</strong>
              <span>Historical policies in several North African states actively suppressed Tamazigh identity and language. The effects of this marginalization are still felt today.</span>
            </div>
          </div>
        </div>

        <div class="about-card personal">
          <div class="about-icon">\u2764\ufe0f</div>
          <h2>Why I Started This</h2>
          <p>I built Tamazight Hub because I saw a problem that needed fixing — and because I believe technology should serve <em>all</em> languages, not just the dominant ones.</p>
          <p>Growing up, I watched family members struggle to write Tamazigh messages on their phones. I saw learners give up because there was no clear path from "hello" to fluency. I watched beautiful Tifinagh calligraphy remain trapped in images because there were no usable digital tools.</p>
          <p>This website is my answer to that frustration. It is:</p>
          <ul class="about-list">
            <li><strong>Open-source</strong> — anyone can contribute words, audio, lessons, or code</li>
            <li><strong>Dual-script by design</strong> — Latin and Tifinagh are treated as equals, not alternatives</li>
            <li><strong>Progressive</strong> — structured lessons that actually build skills</li>
            <li><strong>Community-first</strong> — the dictionary grows with user contributions</li>
          </ul>
          <p>Whether you are reconnecting with your roots, learning for travel, studying linguistics, or simply curious — this platform is for you.</p>
          <div class="about-cta">
            <button class="btn-primary" onclick="showSection('keyboard')">Try the Keyboard</button>
            <button class="btn-secondary" onclick="showSection('learn')">Start Learning</button>
            <button class="btn-secondary" onclick="showSection('dictionary')">Explore Dictionary</button>
          </div>
        </div>

        <div class="about-card">
          <div class="about-icon">\u2728</div>
          <h2>Get Involved</h2>
          <p>Tamazight Hub is a living project. Here is how you can help:</p>
          <ul class="about-list">
            <li><strong>Add words</strong> to the dictionary with definitions and audio</li>
            <li><strong>Record pronunciations</strong> for dictionary entries</li>
            <li><strong>Suggest lessons</strong> or quiz questions for the learning section</li>
            <li><strong>Report bugs</strong> or request features on GitHub</li>
            <li><strong>Share</strong> the platform with Amazigh communities and learners</li>
          </ul>
          <p style="margin-top:16px;color:var(--text3);font-size:13px;">Dictionary data is licensed under CC BY-SA 4.0. Code is MIT licensed. Contributions are always welcome.</p>
        </div>
      </div>
    `;
  }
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
