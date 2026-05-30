/**
 * learn.js — Lessons, flashcards, alphabet rendering
 */

let currentLevel    = 'beginner';
let currentLesson   = null;
let lessonStep      = 0;
let lessonScore     = 0;
let lessonAnswered  = false;
let fcIndex         = 0;
let fcFlipped       = false;

// ── Level & content rendering ────────────────────────────────────────────────

function setLevel(level, btn) {
  currentLevel = level;
  document.querySelectorAll('.level-tab').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  renderLearnContent();
}

function renderLearnContent() {
  const el = document.getElementById('learn-content');

  if (currentLevel === 'alphabet') {
    el.innerHTML = `
      <div class="alphabet-table">
        ${ALPHABET.map(a => `
          <div class="alpha-cell">
            <div class="alpha-latin">${a.l}</div>
            <div class="alpha-tifi">${a.t}</div>
            <div class="alpha-name">${a.name}</div>
          </div>
        `).join('')}
      </div>`;
    return;
  }

  if (currentLevel === 'flashcards') {
    fcIndex   = 0;
    fcFlipped = false;
    renderFlashcard();
    return;
  }

  const lessons = LESSONS[currentLevel] || [];
  const progress = JSON.parse(localStorage.getItem('tamazight_progress') || '{}');

  el.innerHTML = `
    <div class="lesson-grid">
      ${lessons.map((l, i) => {
        const pct = progress[l.id] || 0;
        return `
          <div class="lesson-card ${pct >= 100 ? 'completed' : ''}" onclick="startLesson('${l.id}')">
            ${pct >= 100 ? '<div class="lesson-check">✓</div>' : ''}
            <div class="lesson-num">${currentLevel.charAt(0).toUpperCase()} · ${String(i+1).padStart(2,'0')}</div>
            <div style="font-size:20px;margin-bottom:8px">${l.icon}</div>
            <div class="lesson-title">${l.title}</div>
            <div style="font-size:12px;color:var(--text3);font-weight:300">${l.subtitle}</div>
            <div class="lesson-prog"><div class="lesson-prog-bar" style="width:${pct}%"></div></div>
          </div>
        `;
      }).join('')}
    </div>`;
}

// ── Lesson view ──────────────────────────────────────────────────────────────

function startLesson(id) {
  // Find lesson across all levels
  let found = null;
  for (const level of Object.values(LESSONS)) {
    found = level.find(l => l.id === id);
    if (found) break;
  }
  if (!found) return;

  currentLesson  = found;
  lessonStep     = 0;
  lessonScore    = 0;
  lessonAnswered = false;

  document.getElementById('lesson-view-title').textContent = found.title;

  // Show lesson section
  const sections = ['home','keyboard','learn','converter','dictionary','culture'];
  sections.forEach(s => {
    const el = document.getElementById('sec-' + s);
    if (el) el.style.display = 'none';
  });
  document.getElementById('sec-lesson').style.display = 'block';

  renderLessonStep();
}

function renderLessonStep() {
  const el    = document.getElementById('lesson-view-content');
  const fill  = document.getElementById('lesson-prog-fill');
  const total = currentLesson.questions.length;

  fill.style.width = ((lessonStep / total) * 100) + '%';

  if (lessonStep >= total) {
    const pct = Math.round((lessonScore / total) * 100);
    saveProgress(currentLesson.id, pct);
    el.innerHTML = `
      <div style="text-align:center;padding:20px">
        <div style="font-size:48px;margin-bottom:16px">${pct >= 80 ? '🎉' : '📖'}</div>
        <div style="font-family:'Cormorant Garamond',serif;font-size:28px;margin-bottom:8px">
          ${pct >= 80 ? 'Excellent!' : 'Keep practicing!'}
        </div>
        <div style="color:var(--text2);margin-bottom:24px">
          ${lessonScore} / ${total} correct — ${pct}%
        </div>
        <button class="btn-primary" onclick="showSection('learn')" style="margin-right:10px">← All Lessons</button>
        <button class="btn-secondary" onclick="startLesson('${currentLesson.id}')">Retry</button>
      </div>`;
    return;
  }

  lessonAnswered = false;
  const q = currentLesson.questions[lessonStep];
  el.innerHTML = `
    <div style="font-size:13px;color:var(--text2);margin-bottom:16px">Question ${lessonStep + 1} of ${total}</div>
    <div class="lesson-q">
      ${q.q}
      ${q.tifi ? `<span class="tifinagh-hint">${q.tifi}</span>` : ''}
    </div>
    <div class="options-grid" id="options-grid">
      ${q.options.map((o, i) =>
        `<button class="option-btn" id="opt-${i}" onclick="answerLesson(${i})">${o}</button>`
      ).join('')}
    </div>
    <div id="lesson-feed" style="display:none"></div>
    <div id="next-btn-wrap" style="display:none;margin-top:16px">
      <button class="btn-primary" onclick="nextLessonStep()">Next →</button>
    </div>`;
}

function answerLesson(idx) {
  if (lessonAnswered) return;
  lessonAnswered = true;
  const q       = currentLesson.questions[lessonStep];
  const correct = idx === q.answer;
  if (correct) lessonScore++;

  document.getElementById(`opt-${idx}`).className = 'option-btn ' + (correct ? 'correct' : 'wrong');
  if (!correct) document.getElementById(`opt-${q.answer}`).className = 'option-btn correct';

  const feed = document.getElementById('lesson-feed');
  feed.style.display = 'block';
  feed.className     = 'lesson-feedback ' + (correct ? 'good' : 'bad');
  feed.textContent   = correct
    ? '✓ Correct! Well done!'
    : '✗ Not quite. The correct answer is: ' + q.options[q.answer];

  document.getElementById('next-btn-wrap').style.display = 'block';
}

function nextLessonStep() { lessonStep++; renderLessonStep(); }

function saveProgress(id, pct) {
  const data = JSON.parse(localStorage.getItem('tamazight_progress') || '{}');
  data[id]   = Math.max(data[id] || 0, pct);
  localStorage.setItem('tamazight_progress', JSON.stringify(data));
}

// ── Flashcards ───────────────────────────────────────────────────────────────

function renderFlashcard() {
  const el   = document.getElementById('learn-content');
  const card = FLASHCARDS[fcIndex];

  el.innerHTML = `
    <div class="flashcard-area">
      <div class="flashcard" onclick="flipFlashcard()">
        ${fcFlipped
          ? `<div class="flashcard-back">
               <div class="meaning">${card.back}</div>
               <div class="example">${card.example}</div>
             </div>`
          : `<div class="flashcard-front">
               ${card.front}
               <div style="font-size:28px;color:var(--text3);margin-top:8px">${card.tifi_front}</div>
             </div>`
        }
      </div>
      <div class="flashcard-hint">${fcFlipped ? 'Back side' : 'Click to flip'}</div>
      ${fcFlipped
        ? `<div class="flashcard-nav">
             <button class="fc-btn review" onclick="fcNext(false)">↺ Review again</button>
             <button class="fc-btn know"   onclick="fcNext(true)">✓ I know this</button>
           </div>`
        : ''
      }
      <div style="font-size:12px;color:var(--text3)">${fcIndex + 1} / ${FLASHCARDS.length}</div>
    </div>`;
}

function flipFlashcard() { fcFlipped = !fcFlipped; renderFlashcard(); }

function fcNext(knew) {
  if (knew) {
    showToast('Great! Moving on…');
    fcIndex = (fcIndex + 1) % FLASHCARDS.length;
  }
  fcFlipped = false;
  renderFlashcard();
}

// ── Culture ──────────────────────────────────────────────────────────────────

function renderCulture() {
  document.getElementById('culture-grid').innerHTML = CULTURE_ITEMS.map(c => `
    <div class="culture-card">
      <div class="culture-img">${c.icon}</div>
      <div class="culture-body">
        <div class="culture-cat">${c.cat}</div>
        <div class="culture-title">${c.title}</div>
        <div class="culture-desc">${c.desc}</div>
      </div>
    </div>
  `).join('');
}
