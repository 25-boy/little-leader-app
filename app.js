/* 小領袖 Little Leader — Main Interactive Application */
(function () {
  'use strict';

  const STORAGE_KEY = 'little_leader_hk_v1';

  const DEFAULT_STATE = {
    childName: '小領袖學員',
    grade: 'K3 升小一',
    lang: 'zh', // 'zh' | 'en'
    difficulty: 'medium', // 'easy' | 'medium' | 'hard'
    soundOn: true,
    speechSlow: true,
    coins: 27,
    stars: 12,
    dailyClaimedDate: '',
    equippedBadge: 'grad',
    ownedBadges: ['grad'],
    completedLevels: {}, // levelId -> bestStars
    subjectProgress: { zh: 0, en: 0, math: 0, gk: 0, pth: 0 }, // best correct count total
    subjectDiffBest: {}, // 'zh:easy' -> count
    abilityScores: {
      interview: 68,
      story: 72,
      observe: 70,
      math: 65,
      english: 64,
      gk: 74
    },
    dailyTasks: { login: false, story: false, subject: false },
    history: [
      {
        id: 'seed-1',
        type: 'story',
        title: '快樂生日派對（示範紀錄）',
        scoreText: '⭐⭐⭐⭐ 4/5 星',
        time: '今日',
        note: '能夠按四格順序講出派對經過，表達清晰有禮貌。'
      }
    ]
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(DEFAULT_STATE);
      const parsed = JSON.parse(raw);
      return {
        ...structuredClone(DEFAULT_STATE),
        ...parsed,
        subjectProgress: { ...DEFAULT_STATE.subjectProgress, ...(parsed.subjectProgress || {}) },
        subjectDiffBest: { ...(parsed.subjectDiffBest || {}) },
        abilityScores: { ...DEFAULT_STATE.abilityScores, ...(parsed.abilityScores || {}) },
        dailyTasks: { ...DEFAULT_STATE.dailyTasks, ...(parsed.dailyTasks || {}) }
      };
    } catch {
      return structuredClone(DEFAULT_STATE);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage errors in restricted iframes
    }
  }

  let state = loadState();

  // Ephemeral UI State
  const ui = {
    tab: 'home', // 'home' | 'story' | 'interview' | 'subjects' | 'report'
    storyFilter: 'all', // 'all' | 'story' | 'diff' | 'describe'
    storyRange: 'all', // 'all' | '1-5' | '6-10'
    activeStoryId: null,
    activePanelIdx: 0,
    storyDraft: '',
    storyFeedback: null,
    describeChecks: {},
    diffFound: [],
    diffHintId: null,

    interviewCategory: 'schools', // 'schools' | 'dss' | 'private' | 'general' | 'all'
    activeInterviewModeId: null,
    interviewIdx: 0,
    interviewDraft: '',
    interviewFeedback: null,
    interviewSpeaking: false,

    activeSubjectId: null,
    quizIdx: 0,
    quizSelected: null,
    quizCorrectCount: 0,
    quizFinished: false,

    showHardHints: false,
    isRecording: false,
    recognition: null
  };

  /* ---------------- Cute Sparkle Celebration Burst ---------------- */
  function burstSparkles() {
    const layer = document.createElement('div');
    layer.className = 'confetti-layer';
    const icons = ['⭐', '✨', '🌟', '🎉', '💛', '🎈', '🪙', '💫'];
    for (let i = 0; i < 14; i++) {
      const span = document.createElement('span');
      span.className = 'confetti-piece';
      span.textContent = icons[i % icons.length];
      const angle = (Math.PI * 2 * i) / 14 + (Math.random() * 0.3);
      const dist = 85 + Math.random() * 95;
      span.style.setProperty('--tx', `${Math.round(Math.cos(angle) * dist)}px`);
      span.style.setProperty('--ty', `${Math.round(Math.sin(angle) * dist - 40)}px`);
      span.style.setProperty('--rot', `${Math.round((Math.random() - 0.5) * 320)}deg`);
      layer.appendChild(span);
    }
    document.body.appendChild(layer);
    setTimeout(() => layer.remove(), 1000);
  }

  /* ---------------- Audio SFX (Web Audio API) ---------------- */
  let audioCtx = null;
  function getAudioCtx() {
    if (!audioCtx && (window.AudioContext || window.webkitAudioContext)) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    return audioCtx;
  }

  function playSfx(kind) {
    if (!state.soundOn) return;
    const ctx = getAudioCtx();
    if (!ctx) return;
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});

    const now = ctx.currentTime;
    const playTone = (freq, start, dur, type = 'sine', gainVal = 0.12) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(gainVal, start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + dur);
    };

    if (kind === 'correct') {
      playTone(523.25, now, 0.14, 'triangle', 0.15);
      playTone(659.25, now + 0.1, 0.16, 'triangle', 0.15);
      playTone(783.99, now + 0.2, 0.24, 'triangle', 0.16);
    } else if (kind === 'wrong') {
      playTone(280, now, 0.16, 'sawtooth', 0.08);
      playTone(220, now + 0.14, 0.22, 'sawtooth', 0.08);
    } else if (kind === 'coin') {
      playTone(987.77, now, 0.09, 'sine', 0.14);
      playTone(1318.5, now + 0.08, 0.22, 'sine', 0.15);
    } else if (kind === 'fanfare') {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
        playTone(f, now + i * 0.11, 0.25, 'triangle', 0.15);
      });
    } else {
      playTone(640, now, 0.06, 'sine', 0.08);
    }
  }

  /* ---------------- Speech Synthesis (TTS) ---------------- */
  function speak(text, langOverride) {
    if (!text) return;
    if (!('speechSynthesis' in window)) {
      showToast('瀏覽器暫不支援語音朗讀，請直接閱讀文字提示');
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      const targetLang = langOverride || (state.lang === 'en' ? 'en-GB' : 'zh-HK');
      utter.lang = targetLang;
      utter.rate = state.speechSlow ? 0.88 : 1.02;
      utter.pitch = 1.06;

      const voices = window.speechSynthesis.getVoices();
      if (voices && voices.length) {
        const prefix = targetLang.toLowerCase();
        const short = prefix.split('-')[0];
        const match =
          voices.find(v => v.lang.toLowerCase() === prefix) ||
          voices.find(v => v.lang.toLowerCase().startsWith(prefix)) ||
          voices.find(v => v.lang.toLowerCase().startsWith(short));
        if (match) utter.voice = match;
      }

      utter.onstart = () => {
        ui.interviewSpeaking = true;
        const avatar = document.getElementById('examiner-avatar');
        if (avatar) avatar.classList.add('speaking');
      };
      utter.onend = utter.onerror = () => {
        ui.interviewSpeaking = false;
        const avatar = document.getElementById('examiner-avatar');
        if (avatar) avatar.classList.remove('speaking');
      };

      window.speechSynthesis.speak(utter);
    } catch {
      showToast('未能啟動語音朗讀');
    }
  }

  /* ---------------- Speech Recognition (Mic) ---------------- */
  function toggleVoiceRecording(langCode, onTextUpdate) {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (ui.isRecording && ui.recognition) {
      ui.recognition.stop();
      ui.isRecording = false;
      render();
      return;
    }
    if (!SpeechRec) {
      showToast('此瀏覽器未支援語音辨識，可直接點選下方提示詞或輸入文字！');
      return;
    }
    try {
      const rec = new SpeechRec();
      rec.lang = langCode || (state.lang === 'en' ? 'en-US' : 'zh-HK');
      rec.continuous = true;
      rec.interimResults = true;
      ui.recognition = rec;
      ui.isRecording = true;
      render();

      let finalChunk = '';
      rec.onresult = (event) => {
        let interim = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            finalChunk += transcript + (rec.lang.startsWith('en') ? ' ' : '，');
          } else {
            interim += transcript;
          }
        }
        onTextUpdate((finalChunk + interim).trim());
      };
      rec.onerror = () => {
        ui.isRecording = false;
        showToast('未能存取咪高峰，請改用下方「快速提示詞」或鍵盤輸入回答！');
        render();
      };
      rec.onend = () => {
        ui.isRecording = false;
        render();
      };
      rec.start();
    } catch {
      ui.isRecording = false;
      showToast('咪高峰啟動失敗，可直接點選提示詞或打字練習！');
      render();
    }
  }

  /* ---------------- Toast ---------------- */
  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
  }

  /* ---------------- Helpers ---------------- */
  function todayStr() {
    return new Date().toISOString().slice(0, 10);
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getEquippedBadgeEmoji() {
    const found = window.PENGUIN_SHOP.find(x => x.id === state.equippedBadge);
    return found ? found.emoji : '🎓';
  }

  function addHistory(type, title, scoreText, note) {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    state.history.unshift({
      id: 'h-' + Date.now(),
      type,
      title,
      scoreText,
      time: `今日 ${hh}:${mm}`,
      note
    });
    if (state.history.length > 20) state.history.length = 20;
  }

  function bumpAbility(key, delta) {
    const cur = state.abilityScores[key] ?? 65;
    state.abilityScores[key] = Math.max(40, Math.min(100, Math.round(cur + delta)));
  }

  function getAllPictureLevels() {
    return [...window.STORY_LEVELS, ...window.SPOT_DIFF_LEVELS, ...window.DESCRIBE_LEVELS]
      .sort((a, b) => a.levelNum - b.levelNum);
  }

  function getDiffMeta(diffId) {
    const key = diffId || state.difficulty || 'medium';
    return window.DIFFICULTY_META[key] || window.DIFFICULTY_META.medium;
  }

  function getSubjectQuestions(sub, diffId) {
    const d = diffId || state.difficulty || 'medium';
    const list = sub.questions.filter(q => q.diff === d);
    return list.length ? list : sub.questions;
  }

  function getSubjectTotalBest(sub) {
    const b = state.subjectDiffBest || {};
    const sum = (b[`${sub.id}:easy`] || 0) + (b[`${sub.id}:medium`] || 0) + (b[`${sub.id}:hard`] || 0);
    return Math.max(sum, state.subjectProgress[sub.id] || 0);
  }

  function renderDifficultyBar(showDesc = true) {
    const isEn = state.lang === 'en';
    const meta = getDiffMeta();
    return `
      <div class="diff-bar" role="region" aria-label="題目難度選擇">
        <div class="diff-bar-top">
          <div class="diff-bar-label">🎚️ ${isEn ? 'Difficulty Level' : '題目難度選擇'}</div>
          <div class="diff-pills" role="group" aria-label="選擇易中高難度">
            ${['easy', 'medium', 'hard'].map(id => {
              const m = window.DIFFICULTY_META[id];
              const act = state.difficulty === id;
              return `
                <button type="button" class="diff-pill ${id} ${act ? 'active' : ''}" data-set-diff="${id}" aria-pressed="${act}">
                  <span>${m.icon}</span>
                  <span>${isEn ? m.fullEn : m.fullZh}</span>
                </button>
              `;
            }).join('')}
          </div>
        </div>
        ${showDesc ? `<div class="diff-bar-desc">${meta.icon} <strong>目前模式（${meta.labelZh}）：</strong>${meta.descZh} · 過關獎賞 <strong>+${meta.coinBonus} 🪙</strong></div>` : ''}
      </div>
    `;
  }

  /* ---------------- Intelligent Rubric Evaluator ---------------- */
  function evaluateResponse(text, keywords, isEnglish) {
    const cleaned = (text || '').trim();
    const lower = cleaned.toLowerCase();
    const len = isEnglish ? cleaned.split(/\s+/).filter(Boolean).length : cleaned.replace(/\s+/g, '').length;
    const diffMeta = getDiffMeta();

    let hitCount = 0;
    const matched = [];
    (keywords || []).forEach(kw => {
      if (lower.includes(kw.toLowerCase())) {
        hitCount++;
        matched.push(kw);
      }
    });

    const keywordRatio = keywords.length ? Math.min(1, hitCount / Math.min(5, keywords.length)) : 0.7;
    const lengthScore = isEnglish
      ? Math.min(100, Math.max(35, len * 4.5))
      : Math.min(100, Math.max(35, len * 2.4));
    const keyScore = Math.round(45 + keywordRatio * 55);
    const politeWords = isEnglish
      ? ['please', 'thank', 'sorry', 'good morning', 'teacher', 'share', 'help', 'kind', 'happy']
      : ['老師', '早晨', '多謝', '對唔住', '禮貌', '分享', '幫', '開心', '一齊', '因為', '最後'];
    const politeHits = politeWords.filter(w => lower.includes(w)).length;
    const warmthScore = Math.min(100, 58 + politeHits * 14);
    const structureScore = Math.min(100, Math.round((lengthScore * 0.55) + (keyScore * 0.45)));

    const rawAvg = Math.round((lengthScore + keyScore + warmthScore + structureScore) / 4);
    const avg = Math.max(50, Math.min(100, rawAvg + (diffMeta.scoreBoost || 0)));
    const stars = avg >= 90 ? 5 : avg >= 78 ? 4 : avg >= 64 ? 3 : 2;

    let praise, tip;
    if (isEnglish) {
      praise = stars >= 4
        ? 'Awesome job! Your English answer is clear, polite, and full of great details!'
        : 'Good try! You expressed your idea nicely — let’s add a few more details!';
      tip = hitCount < 3
        ? `Try including more key words like: ${keywords.slice(0, 4).join(', ')}.`
        : 'Tip: Speak loudly, smile at the teacher, and explain "because..." for bonus marks!';
    } else {
      praise = stars >= 4
        ? '太叻喇！你嘅表達好清晰有條理，而且充滿禮貌同正能量！'
        : '做得唔錯呀！已經講到故事／問題嘅核心，再加多啲細節同感受就滿分喇！';
      tip = hitCount < 3
        ? `小貼士：下次可以試試加入「${keywords.slice(0, 4).join('、')}」等重點詞彙，內容會更豐富！`
        : '小貼士：面試時記得望住老師微笑，講完可以加一句感受（例如「我覺得好開心／以後會更小心」），考官一定大讚！';
    }

    return {
      stars,
      avg,
      matched,
      rubric: [
        { label: isEnglish ? 'Content & Key Points' : '重點覆蓋', score: keyScore },
        { label: isEnglish ? 'Completeness' : '句子完整度', score: Math.round(lengthScore) },
        { label: isEnglish ? 'Politeness & Empathy' : '禮貌與同理心', score: warmthScore },
        { label: isEnglish ? 'Logical Flow' : '條理與表達', score: structureScore }
      ],
      praise,
      tip
    };
  }

  /* ---------------- Top Bar Sync ---------------- */
  function syncChrome() {
    document.getElementById('stat-coins').textContent = state.coins;
    document.getElementById('stat-stars').textContent = state.stars;
    document.getElementById('brand-sub-text').textContent = `${state.childName} · ${state.grade}`;
    document.getElementById('sound-toggle').textContent = state.soundOn ? '🔊' : '🔇';
    document.getElementById('sound-toggle').setAttribute('aria-label', state.soundOn ? '關閉音效' : '開啟音效');

    document.querySelectorAll('.lang-opt').forEach(btn => {
      const isAct = btn.dataset.lang === state.lang;
      btn.classList.toggle('active', isAct);
      btn.setAttribute('aria-pressed', String(isAct));
    });

    document.querySelectorAll('[data-nav]').forEach(btn => {
      const isAct = btn.dataset.nav === ui.tab;
      btn.classList.toggle('active', isAct);
      if (isAct) btn.setAttribute('aria-current', 'page');
      else btn.removeAttribute('aria-current');
    });

    const sideBadge = document.getElementById('side-mascot-title');
    if (sideBadge) {
      sideBadge.textContent = `${getEquippedBadgeEmoji()} ${state.childName}`;
    }
  }

  /* ---------------- Render Views ---------------- */
  function render() {
    syncChrome();
    const main = document.getElementById('main-view');
    if (!main) return;

    if (ui.tab === 'home') {
      main.innerHTML = renderHome();
    } else if (ui.tab === 'story') {
      main.innerHTML = ui.activeStoryId ? renderPicturePractice() : renderPictureGallery();
    } else if (ui.tab === 'interview') {
      main.innerHTML = ui.activeInterviewModeId ? renderInterviewStage() : renderInterviewLobby();
    } else if (ui.tab === 'subjects') {
      main.innerHTML = ui.activeSubjectId ? renderSubjectQuiz() : renderSubjectsHub();
    } else if (ui.tab === 'report') {
      main.innerHTML = renderParentReport();
    }

    bindViewEvents();
  }

  /* ---- 1. HOME VIEW ---- */
  function renderHome() {
    const isEn = state.lang === 'en';
    const claimedToday = state.dailyClaimedDate === todayStr();
    const allLevels = getAllPictureLevels();
    const donePics = allLevels.filter(l => state.completedLevels[l.id]).length;
    const allSchools = window.INTERVIEW_MODES.filter(m => m.category === 'dss' || m.category === 'private');

    return `
      <section class="ocean-hero" aria-label="歡迎區塊">
        <div class="hero-top">
          <div class="hero-greeting">
            <div class="hero-penguin-wrap">
              <img class="hero-penguin" src="${window.APP_ASSETS.lion_mascot}" alt="小領袖吉祥物" />
              <span class="equipped-badge" title="已配戴徽章">${getEquippedBadgeEmoji()}</span>
            </div>
            <div>
              <h1 class="hero-title">${isEn ? `Hello, ${escapeHtml(state.childName)}!` : `哈囉，${escapeHtml(state.childName)}！`}</h1>
              <p class="hero-sub">${isEn ? 'HK DSS & Private P1 Interview + 5-Subject Trainer' : '直資私小面試 ＋ 中英數普常，一個 App 搞掂'}</p>
              <div class="hero-bubble">🎈 ${isEn ? 'Let’s practice for 10 fun minutes today!' : '⛵ 小獅子船長陪你揚帆練面試、儲星星！'}</div>
            </div>
          </div>
          <button type="button" class="btn-soft" data-open-shop>
            ${getEquippedBadgeEmoji()} <span>${isEn ? 'Leader Shop' : '領袖小屋'}</span>
          </button>
        </div>

        <div class="daily-card">
          <div class="daily-left">
            <div class="daily-icon">🎁</div>
            <div>
              <div class="daily-title">${isEn ? 'Daily Check-in Mission' : '每日任務 · 學習簽到'}</div>
              <div class="daily-desc">${claimedToday ? (isEn ? 'Today’s coins collected! Keep practicing!' : '今日登入獎勵已領取，繼續闖關儲星星！') : (isEn ? 'Check in daily to get +3 Learning Coins!' : '每日登入即送學習幣 +3 🪙')}</div>
            </div>
          </div>
          <button type="button" class="btn-coral" id="btn-claim-daily" ${claimedToday ? 'disabled' : ''}>
            ${claimedToday ? (isEn ? 'Claimed ✓' : '已領取 ✓') : (isEn ? 'Claim +3 🪙' : '領取 +3')}
          </button>
          <div class="daily-progress-pills">
            <span class="quest-chip ${claimedToday ? 'done' : ''}">${claimedToday ? '✅' : '⬜'} ${isEn ? 'Daily Login' : '每日簽到'}</span>
            <span class="quest-chip ${state.dailyTasks.story ? 'done' : ''}">${state.dailyTasks.story ? '✅' : '⬜'} ${isEn ? '1 Picture Story' : '完成 1 關看圖'}</span>
            <span class="quest-chip ${state.dailyTasks.subject ? 'done' : ''}">${state.dailyTasks.subject ? '✅' : '⬜'} ${isEn ? '1 Subject Drill' : '完成 1 科練習'}</span>
          </div>
        </div>
      </section>

      ${renderDifficultyBar(true)}

      <div class="section-head">
        <h2 class="section-title">🏫 ${isEn ? '12 HK P1 Interview Style Tracks' : '12 大升小面試風格・一鍵專訓'}</h2>
        <button type="button" class="btn-soft" data-goto="interview" style="min-height:34px; padding:5px 12px; font-size:0.84rem;">分類瀏覽 →</button>
      </div>

      <div class="dss-strip">
        ${allSchools.map(s => `
          <button type="button" class="dss-chip ${s.category === 'private' ? 'priv' : ''}" data-quick-dss="${s.id}">
            <span style="font-size:1.3rem;">${s.icon}</span>
            <span>${s.shortName}</span>
            <span class="dss-tag">${s.category === 'private' ? '私小' : '直資'}</span>
          </button>
        `).join('')}
      </div>

      <div class="section-head">
        <h2 class="section-title">🎯 ${isEn ? 'Interview Core Modules' : '直資私小皇牌面試'}</h2>
        <span class="section-meta">${isEn ? 'Cantonese / English' : '支援粵／普／英互動'}</span>
      </div>

      <div class="feature-banners">
        <button type="button" class="banner-card interview" data-goto="interview">
          <img class="banner-thumb" src="${window.APP_ASSETS.lion_mascot}" alt="模擬面試" />
          <div class="banner-content">
            <div class="banner-tags">
              <span class="banner-tag">12 大面試風格</span>
              <span class="banner-tag">粵 / 普 / EN</span>
            </div>
            <h3 class="banner-title">${isEn ? 'AI Mock Interview' : '模擬面試'}</h3>
            <p class="banner-desc">${isEn ? '12 HK DSS & Private interview styles with instant AI feedback!' : '涵蓋 12 大直資／私小熱門面試風格專訓與即時評分'}</p>
          </div>
          <span class="banner-arrow" aria-hidden="true">→</span>
        </button>

        <button type="button" class="banner-card story" data-goto="story">
          <img class="banner-thumb" src="${window.APP_ASSETS.story_birthday}" alt="看圖講故事" />
          <div class="banner-content">
            <div class="banner-tags">
              <span class="banner-tag">4 格故事</span>
              <span class="banner-tag">找不同 · 形容圖</span>
            </div>
            <h3 class="banner-title">${isEn ? 'Picture Storytelling' : '看圖講故事'}</h3>
            <p class="banner-desc">${isEn ? `Completed ${donePics}/${allLevels.length} levels · Instant voice & text scoring` : `已完成 ${donePics}/${allLevels.length} 關 · 中文 / English 即時評分`}</p>
          </div>
          <span class="banner-arrow" aria-hidden="true">→</span>
        </button>
      </div>

      <div class="section-head">
        <h2 class="section-title">📚 ${isEn ? '5 Core Subjects' : '中英數普常 · 五科練習'}</h2>
        <span class="section-meta">${getDiffMeta().icon} 目前難度：${getDiffMeta().fullZh}</span>
      </div>

      <div class="subjects-grid">
        ${window.SUBJECTS.map(sub => {
          const best = getSubjectTotalBest(sub);
          const pct = Math.min(100, Math.round((best / sub.questions.length) * 100));
          return `
            <button type="button" class="subject-card ${sub.cls}" data-start-subject="${sub.id}">
              <div class="subject-top">
                <span class="subject-icon" aria-hidden="true">${sub.icon}</span>
                <span class="subject-badge">${best}/${sub.questions.length}</span>
              </div>
              <div>
                <div class="subject-name">${sub.nameZh}</div>
                <div class="subject-en">${sub.nameEn}</div>
                <div class="subject-bar"><div class="subject-bar-fill" style="width:${pct}%"></div></div>
              </div>
            </button>
          `;
        }).join('')}
      </div>

      <div class="panel" style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:12px;">
        <div>
          <div style="font-weight:900; font-size:0.98rem; color:#0c4a6e;">📊 ${isEn ? 'Parent Progress Report' : '家長進度報告與能力雷達圖'}</div>
          <div style="font-size:0.84rem; color:var(--ink-muted); margin-top:2px;">${isEn ? 'Track your child’s strengths across 6 HK P1 admission dimensions.' : '一覽小朋友六大升小能力分佈、練習紀錄與個人化溫習建議'}</div>
        </div>
        <button type="button" class="btn-ocean" data-goto="report">${isEn ? 'View Report →' : '查看家長報告 →'}</button>
      </div>
    `;
  }

  /* ---- 2. PICTURE STORYTELLING GALLERY (Matches iPad Screenshot!) ---- */
  function renderPictureGallery() {
    const isEn = state.lang === 'en';
    const diffMeta = getDiffMeta();
    const allLevels = getAllPictureLevels();
    const filtered = allLevels.filter(item => {
      if (ui.storyFilter !== 'all' && item.type !== ui.storyFilter) return false;
      if (ui.storyRange === '1-5' && item.levelNum > 5) return false;
      if (ui.storyRange === '6-10' && item.levelNum < 6) return false;
      return true;
    });

    const typeLabels = {
      story: { zh: '故事', en: 'Story', cls: '' },
      diff: { zh: '找不同', en: 'Spot Diff', cls: 'diff' },
      describe: { zh: '形容圖片', en: 'Describe', cls: 'describe' }
    };

    return `
      <div class="sub-header">
        <div class="sub-header-left">
          <button type="button" class="back-btn" data-goto="home" aria-label="返回首頁">←</button>
          <div>
            <h1 class="page-title">${isEn ? 'Picture Storytelling' : '看圖講故事'}</h1>
            <p class="page-sub">${isEn ? 'Look at the pictures and tell the story in Cantonese or English!' : '看圖畫，用廣東話／英文描述故事、找不同與形容圖片'}</p>
          </div>
        </div>
        <span class="stat-chip stars">🎮 共 ${allLevels.length} 關</span>
      </div>

      ${renderDifficultyBar(true)}

      <div class="filter-row" role="tablist" aria-label="題型篩選">
        ${[
          { id: 'all', zh: '全部', en: 'All' },
          { id: 'story', zh: '講故事', en: 'Storytelling' },
          { id: 'diff', zh: '找不同', en: 'Spot Diff' },
          { id: 'describe', zh: '形容圖片', en: 'Describe Pic' }
        ].map(f => `
          <button type="button" class="pill-btn ${ui.storyFilter === f.id ? 'active' : ''}" data-story-filter="${f.id}">
            ${isEn ? f.en : f.zh}
          </button>
        `).join('')}
      </div>

      <div class="filter-row" aria-label="關卡範圍">
        ${[
          { id: 'all', zh: '全部關卡', en: 'All Levels' },
          { id: '1-5', zh: '第 1-5 關（四格故事）', en: 'Lv 1-5' },
          { id: '6-10', zh: '第 6-10 關（找不同與形容）', en: 'Lv 6-10' }
        ].map(r => `
          <button type="button" class="pill-btn range ${ui.storyRange === r.id ? 'active' : ''}" data-story-range="${r.id}">
            ${isEn ? r.en : r.zh}
          </button>
        `).join('')}
      </div>

      <div class="level-grid">
        ${filtered.map(item => {
          const stars = state.completedLevels[item.id] || 0;
          const tag = typeLabels[item.type];
          const mediaHtml = item.type === 'diff'
            ? item.renderSvg(false)
            : `<img src="${window.APP_ASSETS[item.assetKey]}" alt="${escapeHtml(item.titleZh)}" loading="lazy" />`;

          return `
            <button type="button" class="level-card" data-open-level="${item.id}">
              <div class="level-media ${item.type === 'story' ? 'square' : ''}">
                ${mediaHtml}
                ${item.type === 'story' ? `
                  <div class="comic-overlay" aria-hidden="true">
                    <div class="comic-cell"><span class="comic-num">1</span></div>
                    <div class="comic-cell"><span class="comic-num">2</span></div>
                    <div class="comic-cell"><span class="comic-num">3</span></div>
                    <div class="comic-cell"><span class="comic-num">4</span></div>
                  </div>` : ''}
                ${stars ? `<span class="level-done-badge">${'★'.repeat(stars)}</span>` : ''}
              </div>
              <div class="level-body">
                <div class="flex-row" style="justify-content:space-between;">
                  <span class="level-type-tag ${tag.cls}">${isEn ? tag.en : tag.zh}</span>
                  <span style="font-size:0.75rem; font-weight:800; color:var(--ink-light);">第 ${item.levelNum} 關</span>
                </div>
                <h2 class="level-title">${isEn ? item.titleEn : item.titleZh}</h2>
                <div class="level-cta">
                  <span>🚀 ${isEn ? 'Tap to Start' : '點擊開始'}</span>
                  <span style="color:var(--ink-light); font-weight:700;">${stars ? '再玩一次' : `+${diffMeta.coinBonus} 🪙`}</span>
                </div>
              </div>
            </button>
          `;
        }).join('')}
      </div>
    `;
  }

  /* ---- 2B. PICTURE PRACTICE (Story / Spot Diff / Describe) ---- */
  function renderPicturePractice() {
    const isEn = state.lang === 'en';
    const diffMeta = getDiffMeta();
    const item = getAllPictureLevels().find(l => l.id === ui.activeStoryId);
    if (!item) return renderPictureGallery();

    if (item.type === 'diff') return renderSpotDiffPractice(item);

    const isStory = item.type === 'story';
    const chips = isEn ? item.chipsEn : item.chipsZh;
    const hideHints = diffMeta.hideChips && !ui.showHardHints;
    const modelText = isEn ? item.modelEn : item.modelZh;
    const tipText = isStory
      ? (isEn ? item.panelsEn[ui.activePanelIdx] : item.panelsZh[ui.activePanelIdx])
      : (isEn ? item.promptEn : item.promptZh);

    return `
      <div class="sub-header">
        <div class="sub-header-left">
          <button type="button" class="back-btn" id="btn-back-gallery" aria-label="返回關卡列表">←</button>
          <div>
            <h1 class="page-title">第 ${item.levelNum} 關 · ${isEn ? item.titleEn : item.titleZh}</h1>
            <p class="page-sub">${isStory ? (isEn ? 'Tap panels 1–4 for step-by-step clues!' : '點擊四格圖畫 ①②③④ 可查看每一格講故事小提示') : (isEn ? 'Use 5W clues to describe everything you see!' : '運用 5W 觀察法：邊個、喺邊度、做緊咩、幾多個！')}</p>
          </div>
        </div>
        <div class="flex-row">
          <span class="diff-badge ${diffMeta.id}">${diffMeta.icon} ${diffMeta.fullZh}</span>
          <button type="button" class="btn-soft" id="btn-speak-model-top">🔊 ${isEn ? 'Hear Sample' : '聽示範答案'}</button>
        </div>
      </div>

      <div class="practice-split">
        <div>
          <div class="comic-stage ${isStory ? '' : 'wide'}">
            <img src="${window.APP_ASSETS[item.assetKey]}" alt="${escapeHtml(item.titleZh)}" />
            ${isStory ? `
              <div class="comic-interactive-grid">
                ${[0, 1, 2, 3].map(idx => `
                  <button type="button" class="comic-hotspot ${ui.activePanelIdx === idx ? 'active' : ''}" data-panel-idx="${idx}" aria-label="第 ${idx + 1} 格">
                    <span class="comic-num">${idx + 1}</span>
                  </button>
                `).join('')}
              </div>` : ''}
          </div>

          <div class="panel-tip-box">
            <div class="panel-tip-label">💡 ${isStory ? `第 ${ui.activePanelIdx + 1} 格構思提示` : '觀察任務提示'}</div>
            <div style="font-weight:700; color:#78350f;">${escapeHtml(tipText)}</div>
          </div>

          ${!isStory && item.checklist ? `
            <div class="panel mt-12">
              <div style="font-weight:900; font-size:0.9rem; margin-bottom:8px;">🔍 5W 細節尋寶清單（見到就剔一剔！）</div>
              <div style="display:flex; flex-direction:column; gap:7px;">
                ${item.checklist.map(c => {
                  const checked = !!ui.describeChecks[c.id];
                  return `
                    <label style="display:flex; align-items:center; gap:9px; font-size:0.86rem; font-weight:700; cursor:pointer; padding:6px 8px; border-radius:10px; background:${checked ? '#ecfdf5' : '#f8fafc'};">
                      <input type="checkbox" data-desc-check="${c.id}" ${checked ? 'checked' : ''} style="width:18px; height:18px; accent-color:#10b981;" />
                      <span>${isEn ? c.labelEn : c.labelZh}</span>
                    </label>
                  `;
                }).join('')}
              </div>
            </div>
          ` : ''}
        </div>

        <div class="voice-box">
          <div style="font-weight:900; font-size:1rem; margin-bottom:10px;">🎙️ ${isEn ? 'Tell Your Story / Description' : '開始講故事 / 形容圖片'}</div>
          <div class="mic-row">
            <button type="button" class="mic-btn ${ui.isRecording ? 'recording' : ''}" id="btn-story-mic">
              ${ui.isRecording ? '⏹️ 停止錄音' : (isEn ? '🎙️ Start Speaking' : '🎙️ 按此語音講故事')}
            </button>
            <button type="button" class="btn-soft" id="btn-story-clear">🗑️ 清空</button>
          </div>

          <label for="story-textarea" class="sr-only">故事內容輸入框</label>
          <textarea id="story-textarea" class="speech-textarea" placeholder="${isEn ? 'Speak with the mic, tap phrase chips below, or type your story here...' : '按下錄音用廣東話／英文講故事，或者點擊下方「靈感詞語卡」砌出完整句子！'}">${escapeHtml(ui.storyDraft)}</textarea>

          ${hideHints ? `
            <div style="margin:10px 0 14px;">
              <button type="button" class="btn-soft" id="btn-toggle-hard-hints" style="width:100%;">🔥 高難度挑戰：先自己嘗試講！需要時按此睇靈感詞語卡 👀</button>
            </div>
          ` : `
            <div style="font-size:0.82rem; font-weight:800; color:var(--ink-light); margin-top:8px;">✨ 點擊加入靈感提示詞：</div>
            <div class="hint-chips">
              ${chips.map(ch => `<button type="button" class="hint-chip" data-append-story="${escapeHtml(ch)}">＋ ${escapeHtml(ch)}</button>`).join('')}
            </div>
          `}

          <div class="flex-row">
            <button type="button" class="btn-coral" id="btn-story-submit" style="flex:1;">🌟 ${isEn ? 'Get AI Score & Feedback' : `提交並獲取 AI 評分（+${diffMeta.coinBonus} 🪙）`}</button>
          </div>

          ${ui.storyFeedback ? `
            <div class="feedback-card" aria-live="polite">
              <div class="stars-row">${'⭐'.repeat(ui.storyFeedback.stars)} <span style="font-size:0.95rem; font-weight:900; color:#15803d; margin-left:6px;">${ui.storyFeedback.avg} 分！獲得 +${diffMeta.coinBonus} 🪙</span></div>
              <div style="font-weight:800; color:#14532d; font-size:0.92rem;">${escapeHtml(ui.storyFeedback.praise)}</div>
              <div style="font-size:0.84rem; color:#334155; margin-top:4px;">${escapeHtml(ui.storyFeedback.tip)}</div>

              <div class="rubric-bars">
                ${ui.storyFeedback.rubric.map(r => `
                  <div class="rubric-item">
                    <div style="display:flex; justify-content:space-between;"><span>${r.label}</span><span>${r.score}%</span></div>
                    <div class="rubric-track"><div class="rubric-fill" style="width:${r.score}%"></div></div>
                  </div>
                `).join('')}
              </div>

              <div class="model-answer-box">
                <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:5px;">
                  <strong style="color:#0369a1;">🏆 小領袖高分示範</strong>
                  <button type="button" class="btn-soft" id="btn-speak-model-box" style="min-height:30px; padding:4px 10px; font-size:0.78rem;">🔊 朗讀示範</button>
                </div>
                <div style="color:#334155; line-height:1.55;">${escapeHtml(modelText)}</div>
              </div>
            </div>
          ` : ''}
        </div>
      </div>
    `;
  }

  /* ---- 2C. SPOT THE DIFFERENCE PRACTICE ---- */
  function renderSpotDiffPractice(item) {
    const isEn = state.lang === 'en';
    const foundCount = ui.diffFound.length;
    const total = item.diffs.length;
    const allFound = foundCount === total;

    const overlays = (isRight) => `
      <svg viewBox="0 0 400 280" style="position:absolute; inset:0; width:100%; height:100%; pointer-events:none;">
        ${item.diffs.filter(d => ui.diffFound.includes(d.id)).map((d, idx) => `
          <g>
            <circle cx="${d.x}" cy="${d.y}" r="${d.r}" class="diff-ring"/>
            <circle cx="${d.x + d.r - 4}" cy="${d.y - d.r + 4}" r="11" fill="#16a34a"/>
            <text x="${d.x + d.r - 4}" y="${d.y - d.r + 8}" text-anchor="middle" fill="#fff" font-size="12" font-weight="900">${idx + 1}</text>
          </g>
        `).join('')}
        ${ui.diffHintId ? (() => {
          const h = item.diffs.find(d => d.id === ui.diffHintId);
          return h ? `<circle cx="${h.x}" cy="${h.y}" r="${h.r + 4}" class="diff-hint-ring"/>` : '';
        })() : ''}
      </svg>
    `;

    return `
      <div class="sub-header">
        <div class="sub-header-left">
          <button type="button" class="back-btn" id="btn-back-gallery" aria-label="返回關卡列表">←</button>
          <div>
            <h1 class="page-title">🔍 第 ${item.levelNum} 關 · ${isEn ? item.titleEn : item.titleZh}</h1>
            <p class="page-sub">${isEn ? item.descEn : item.descZh}</p>
          </div>
        </div>
        <div class="flex-row">
          <span class="stat-chip stars">已搵到 ${foundCount} / ${total}</span>
          <button type="button" class="btn-soft" id="btn-diff-hint" ${allFound ? 'disabled' : ''}>💡 小提示</button>
        </div>
      </div>

      <div class="diff-stage">
        <div class="diff-frame">
          <div class="diff-frame-label"><span>🖼️ 圖畫 A（左圖）</span><span>點擊唔同嘅位置</span></div>
          <div class="diff-svg-wrap" data-diff-board="left">
            ${item.renderSvg(false)}
            ${overlays(false)}
          </div>
        </div>
        <div class="diff-frame">
          <div class="diff-frame-label"><span>🖼️ 圖畫 B（右圖）</span><span>點擊唔同嘅位置</span></div>
          <div class="diff-svg-wrap" data-diff-board="right">
            ${item.renderSvg(true)}
            ${overlays(true)}
          </div>
        </div>
      </div>

      ${allFound ? `
        <div class="feedback-card mt-16">
          <div style="font-size:1.15rem; font-weight:900; color:#15803d;">🎉 恭喜過關！全部 ${total} 個唔同都搵晒出嚟！獲得 +5 🪙 ＋ ⭐⭐⭐⭐⭐</div>
          <div style="font-size:0.88rem; color:#334155; margin-top:4px;">小貼士：面試考「找不同」時，可以練習用「左邊係……，右邊係……」嘅完整句式講俾考官聽！</div>
          <div class="flex-row mt-12">
            <button type="button" class="btn-coral" id="btn-back-gallery-2">挑選下一關 →</button>
          </div>
        </div>
      ` : ''}

      <div class="panel mt-16">
        <div style="font-weight:900; font-size:0.95rem;">🗣️ 口語描述練習（搵到之後大聲跟讀一次！）</div>
        <div class="diff-found-list">
          ${foundCount === 0
            ? `<div style="font-size:0.86rem; color:var(--ink-light); padding:8px 0;">喺上面兩幅圖畫點擊唔同嘅地方，就會顯示標準廣東話／英文描述句子！</div>`
            : ui.diffFound.map((id, i) => {
                const d = item.diffs.find(x => x.id === id);
                const txt = isEn ? d.en : d.zh;
                return `
                  <div class="diff-found-item">
                    <span>✅ ${i + 1}. ${escapeHtml(txt)}</span>
                    <button type="button" class="btn-soft" data-speak-diff="${escapeHtml(txt)}" style="min-height:30px; padding:3px 10px; font-size:0.78rem;">🔊 讀一次</button>
                  </div>
                `;
              }).join('')}
        </div>
      </div>
    `;
  }

  /* ---- 3. AI MOCK INTERVIEW ---- */
  function detectQuestionLang(mode, q) {
    if (mode.lang === 'en' || /^English\b/i.test(q.qZh)) return 'en';
    if (/^Putonghua\b/i.test(q.qZh)) return 'pth';
    return 'zh';
  }

  function renderInterviewLobby() {
    const isEn = state.lang === 'en';
    const dssCount = window.INTERVIEW_MODES.filter(m => m.category === 'dss').length;
    const privCount = window.INTERVIEW_MODES.filter(m => m.category === 'private').length;
    const genCount = window.INTERVIEW_MODES.filter(m => m.category === 'general').length;
    const modes = window.INTERVIEW_MODES.filter(m => {
      if (ui.interviewCategory === 'schools') return m.category === 'dss' || m.category === 'private';
      if (ui.interviewCategory === 'dss') return m.category === 'dss';
      if (ui.interviewCategory === 'private') return m.category === 'private';
      if (ui.interviewCategory === 'general') return m.category === 'general';
      return true;
    });

    return `
      <div class="sub-header">
        <div class="sub-header-left">
          <button type="button" class="back-btn" data-goto="home" aria-label="返回首頁">←</button>
          <div>
            <h1 class="page-title">🎙️ ${isEn ? 'AI Mock Interview · 12 Top Schools' : 'AI 模擬面試 · 12 大升小風格專區'}</h1>
            <p class="page-sub">${isEn ? 'Practice 12 popular HK DSS & Private primary school styles with voice Q&A!' : '涵蓋 8 大熱門直資風格 ＋ 4 大熱門私小風格，由小獅子考官語音發問與即時評分'}</p>
          </div>
        </div>
      </div>

      ${renderDifficultyBar(true)}

      <div class="filter-row" role="tablist" aria-label="面試分類">
        <button type="button" class="pill-btn ${ui.interviewCategory === 'schools' ? 'active' : ''}" data-interview-cat="schools">🏫 全部風格 (${dssCount + privCount})</button>
        <button type="button" class="pill-btn ${ui.interviewCategory === 'dss' ? 'active' : ''}" data-interview-cat="dss">📘 直資風格 (${dssCount})</button>
        <button type="button" class="pill-btn ${ui.interviewCategory === 'private' ? 'active' : ''}" data-interview-cat="private">🎀 私小風格 (${privCount})</button>
        <button type="button" class="pill-btn ${ui.interviewCategory === 'general' ? 'active' : ''}" data-interview-cat="general">✨ 通用題型 (${genCount})</button>
        <button type="button" class="pill-btn ${ui.interviewCategory === 'all' ? 'active' : ''}" data-interview-cat="all">📚 全部 (${dssCount + privCount + genCount})</button>
      </div>

      <div class="interview-modes">
        ${modes.map(m => {
          const cardCls = m.category === 'private' ? 'priv-card' : m.category === 'dss' ? 'dss-card' : '';
          const badgeText = m.category === 'private' ? '熱門私小' : m.category === 'dss' ? '熱門直資' : '通用必考';
          return `
            <button type="button" class="mode-card ${cardCls}" data-start-interview="${m.id}">
              <div class="mode-icon">${m.icon}</div>
              <div style="flex:1; min-width:0;">
                <div style="font-size:1.12rem; font-weight:900; color:#1e1b4b; line-height:1.3;">${m.titleZh}</div>
                <div style="font-size:0.84rem; font-weight:800; color:#6366f1; margin-top:3px;">${badgeText} · ${m.titleEn} · 共 ${m.questions.length} 題</div>
                ${m.tags ? `
                  <div style="margin-top:5px;">
                    ${m.tags.map((t, i) => `<span class="school-pill ${m.lang === 'en' && i === 0 ? 'emi' : i === 0 ? 'hot' : ''}">${t}</span>`).join('')}
                  </div>` : ''}
                <div style="font-size:0.9rem; color:var(--ink-muted); margin-top:8px; line-height:1.45;">${m.descZh}</div>
              </div>
            </button>
          `;
        }).join('')}
      </div>

      <div class="panel mt-16">
        <div style="font-weight:900; font-size:1.05rem; color:#0c4a6e;">💡 香港直資私小面試 3 大加分秘訣</div>
        <ul style="margin:8px 0 0; padding-left:22px; font-size:0.94rem; color:var(--ink-muted); line-height:1.75;">
          <li><strong>禮貌先開口</strong>：答題前先講「老師早晨／Good morning, teacher!」，結束後加句「多謝老師」。</li>
          <li><strong>完整句子加原因</strong>：唔好淨係答「係／唔係」，嘗試用「因為……所以我會……」補充想法。</li>
          <li><strong>自然真誠最搶分</strong>：直資及私小校長特別欣賞有好奇心、唔背標準答案、識得主動思考嘅小朋友！</li>
        </ul>
        <p style="margin:10px 0 0; font-size:0.82rem; color:var(--ink-light);">*本應用程式為獨立升小口語與思維練習工具，所有模擬風格均為通用教學設計，與任何學校無關聯。</p>
      </div>
    `;
  }

  function renderInterviewStage() {
    const mode = window.INTERVIEW_MODES.find(m => m.id === ui.activeInterviewModeId);
    if (!mode) return renderInterviewLobby();
    const diffMeta = getDiffMeta();
    const hideHints = diffMeta.hideChips && !ui.showHardHints;
    const q = mode.questions[ui.interviewIdx];
    const qLang = detectQuestionLang(mode, q);
    const isEnglishMode = qLang === 'en';
    const isLast = ui.interviewIdx >= mode.questions.length - 1;

    return `
      <div class="sub-header">
        <div class="sub-header-left">
          <button type="button" class="back-btn" id="btn-exit-interview" aria-label="返回面試選擇">←</button>
          <div>
            <h1 class="page-title">${mode.icon} ${mode.titleZh}</h1>
            <p class="page-sub">第 ${ui.interviewIdx + 1} / ${mode.questions.length} 題 · ${isEnglishMode ? 'English Interview' : qLang === 'pth' ? '粵普三語挑戰' : '廣東話面試'}</p>
          </div>
        </div>
        <div class="flex-row">
          <span class="diff-badge ${diffMeta.id}">${diffMeta.icon} ${diffMeta.fullZh}</span>
          <button type="button" class="btn-ocean" id="btn-speak-question">🔊 重聽考官發問</button>
        </div>
      </div>

      ${mode.examFocus ? `
        <div class="panel-tip-box" style="margin-top:0; margin-bottom:14px; background:${mode.category === 'private' ? '#fdf2f8' : '#f5f3ff'}; border-color:${mode.category === 'private' ? '#f9a8d4' : '#c4b5fd'};">
          <div class="panel-tip-label" style="color:${mode.category === 'private' ? '#be185d' : '#5b21b6'};">🏫 本校面試模擬重點</div>
          <div style="font-weight:800; color:#312e81;">${escapeHtml(mode.examFocus)}</div>
        </div>` : ''}

      <div class="examiner-stage">
        <div class="examiner-row">
          <img id="examiner-avatar" class="examiner-avatar ${ui.interviewSpeaking ? 'speaking' : ''}" src="${window.APP_ASSETS.lion_mascot}" alt="小領袖考官" />
          <div class="speech-bubble">
            <div style="font-size:0.84rem; font-weight:900; color:#6366f1; margin-bottom:5px;">🦁 小獅子考官提問：</div>
            <p class="question-zh">${escapeHtml(q.qZh)}</p>
            <p class="question-sub">${escapeHtml(q.qEn)}</p>
          </div>
        </div>
      </div>

      <div class="voice-box">
        <div class="mic-row">
          <button type="button" class="mic-btn ${ui.isRecording ? 'recording' : ''}" id="btn-interview-mic">
            ${ui.isRecording ? '⏹️ 停止錄音' : (isEnglishMode ? '🎙️ Speak in English' : '🎙️ 按此語音回答考官')}
          </button>
          <button type="button" class="btn-soft" id="btn-interview-clear">🗑️ 重寫</button>
        </div>

        <label for="interview-textarea" class="sr-only">面試回答輸入框</label>
        <textarea id="interview-textarea" class="speech-textarea" placeholder="${isEnglishMode ? 'Tap the mic to speak, or tap the helpful English sentences below...' : '按錄音鍵用廣東話回答，或者點擊下方「禮貌句式卡」組合你嘅答案！'}">${escapeHtml(ui.interviewDraft)}</textarea>

        ${hideHints ? `
          <div style="margin:10px 0 14px;">
            <button type="button" class="btn-soft" id="btn-toggle-hard-hints" style="width:100%;">🔥 高難度實戰：先獨立作答！需要時按此展開句式提示 👀</button>
          </div>
        ` : `
          <div style="font-size:0.82rem; font-weight:800; color:var(--ink-light); margin-top:8px;">💬 快速句式卡（點擊加入回答）：</div>
          <div class="hint-chips">
            ${q.chips.map(c => `<button type="button" class="hint-chip" data-append-interview="${escapeHtml(c)}">＋ ${escapeHtml(c)}</button>`).join('')}
          </div>
        `}

        <div class="flex-row">
          <button type="button" class="btn-coral" id="btn-interview-submit" style="flex:1;">✨ 提交回答，聽考官評語（+${diffMeta.coinBonus} 🪙）</button>
        </div>

        ${ui.interviewFeedback ? `
          <div class="feedback-card" aria-live="polite">
            <div class="stars-row">${'⭐'.repeat(ui.interviewFeedback.stars)} <span style="font-size:0.95rem; font-weight:900; color:#15803d; margin-left:6px;">${ui.interviewFeedback.avg} 分！獲得 +${diffMeta.coinBonus} 🪙</span></div>
            <div style="font-weight:800; color:#14532d; font-size:0.92rem;">${escapeHtml(ui.interviewFeedback.praise)}</div>
            <div style="font-size:0.84rem; color:#334155; margin-top:4px;">${escapeHtml(ui.interviewFeedback.tip)}</div>

            <div class="rubric-bars">
              ${ui.interviewFeedback.rubric.map(r => `
                <div class="rubric-item">
                  <div style="display:flex; justify-content:space-between;"><span>${r.label}</span><span>${r.score}%</span></div>
                  <div class="rubric-track"><div class="rubric-fill" style="width:${r.score}%"></div></div>
                </div>
              `).join('')}
            </div>

            <div style="background:#eef2ff; border:1px solid #c7d2fe; border-radius:14px; padding:11px 13px; margin-top:10px;">
              <div style="font-size:0.78rem; font-weight:900; color:#4338ca;">🦁 考官延伸追問（家長可與小朋友即場口頭對答）：</div>
              <div style="font-size:0.9rem; font-weight:800; color:#1e1b4b; margin-top:3px;">「${escapeHtml(q.followUpZh)}」</div>
            </div>

            <div class="model-answer-box">
              <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:5px;">
                <strong style="color:#0369a1;">🌟 高分參考答法</strong>
                <button type="button" class="btn-soft" id="btn-speak-interview-model" style="min-height:30px; padding:4px 10px; font-size:0.78rem;">🔊 聽示範</button>
              </div>
              <div style="color:#334155; line-height:1.55;">${escapeHtml(q.modelZh)}</div>
            </div>

            <div class="flex-row mt-12">
              <button type="button" class="btn-ocean" id="btn-next-interview" style="flex:1;">
                ${isLast ? '🏆 完成本輪面試！返回大廳' : '下一題 →'}
              </button>
            </div>
          </div>
        ` : ''}
      </div>
    `;
  }

  /* ---- 4. 5 SUBJECTS HUB & QUIZ ---- */
  function renderSubjectsHub() {
    const isEn = state.lang === 'en';
    const diffMeta = getDiffMeta();
    return `
      <div class="sub-header">
        <div class="sub-header-left">
          <button type="button" class="back-btn" data-goto="home" aria-label="返回首頁">←</button>
          <div>
            <h1 class="page-title">📚 ${isEn ? '5 Core Subjects' : '中英數普常 · 五科練習'}</h1>
            <p class="page-sub">${isEn ? 'Choose Easy, Medium, or Hard — 45 graded HK P1 audio questions!' : '每科設「易・中・高」三個難度（共 45 題），配語音讀題同小領袖解析'}</p>
          </div>
        </div>
      </div>

      ${renderDifficultyBar(true)}

      <div class="interview-modes">
        ${window.SUBJECTS.map(sub => {
          const totalBest = getSubjectTotalBest(sub);
          const diffBest = (state.subjectDiffBest && state.subjectDiffBest[`${sub.id}:${state.difficulty}`]) || 0;
          const diffQs = getSubjectQuestions(sub);
          const pct = Math.min(100, Math.round((totalBest / sub.questions.length) * 100));
          return `
            <button type="button" class="mode-card" data-start-subject="${sub.id}">
              <div class="subject-card ${sub.cls}" style="min-height:auto; width:58px; height:58px; padding:0; align-items:center; justify-content:center; font-size:1.75rem; flex-shrink:0; border-radius:18px;">
                ${sub.icon}
              </div>
              <div style="flex:1; min-width:0;">
                <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap;">
                  <span style="font-size:1.12rem; font-weight:900;">${sub.nameZh} <span style="font-size:0.82rem; color:var(--ink-light); font-weight:700;">${sub.nameEn}</span></span>
                  <span class="diff-badge ${diffMeta.id}">${diffMeta.icon} ${diffMeta.labelZh} ${diffBest}/${diffQs.length}</span>
                </div>
                <div style="font-size:0.88rem; color:var(--ink-muted); margin-top:4px;">${sub.descZh}</div>
                <div style="display:flex; align-items:center; gap:8px; margin-top:8px;">
                  <div class="rubric-track" style="flex:1; margin-top:0;"><div class="rubric-fill" style="width:${pct}%"></div></div>
                  <span style="font-size:0.78rem; font-weight:800; color:var(--ink-light);">總進度 ${totalBest}/${sub.questions.length}</span>
                </div>
              </div>
            </button>
          `;
        }).join('')}
      </div>
    `;
  }

  function renderSubjectQuiz() {
    const sub = window.SUBJECTS.find(s => s.id === ui.activeSubjectId);
    if (!sub) return renderSubjectsHub();
    const diffMeta = getDiffMeta();
    const qs = getSubjectQuestions(sub);

    if (ui.quizFinished) {
      const total = qs.length;
      const pct = Math.round((ui.quizCorrectCount / total) * 100);
      const earnedStars = pct >= 90 ? 5 : pct >= 65 ? 4 : 3;
      const nextDiff = state.difficulty === 'easy' ? 'medium' : state.difficulty === 'medium' ? 'hard' : null;
      return `
        <div class="quiz-card" style="text-align:center; padding:28px 20px;">
          <img src="${window.APP_ASSETS.lion_mascot}" alt="小領袖祝賀" style="width:110px; height:110px; border-radius:50%; margin:0 auto 12px; border:4px solid #bae6fd;" />
          <div style="margin-bottom:6px;"><span class="diff-badge ${diffMeta.id}">${diffMeta.icon} ${diffMeta.fullZh}</span></div>
          <div style="font-size:1.6rem; margin-bottom:6px;">${'⭐'.repeat(earnedStars)}</div>
          <h1 class="page-title">${sub.nameZh}（${diffMeta.labelZh}難度）完成！</h1>
          <p class="page-sub" style="font-size:1rem; margin-top:6px;">答對 <strong>${ui.quizCorrectCount} / ${total}</strong> 題（準確率 ${pct}%）· 獲得 +${diffMeta.coinBonus} 🪙</p>
          <div class="flex-row" style="justify-content:center; margin-top:20px;">
            <button type="button" class="btn-soft" id="btn-retry-quiz">🔄 再練一次</button>
            ${nextDiff ? `<button type="button" class="btn-coral" id="btn-next-diff-quiz" data-next-diff="${nextDiff}">${window.DIFFICULTY_META[nextDiff].icon} 挑戰「${window.DIFFICULTY_META[nextDiff].labelZh}」難度 →</button>` : ''}
            <button type="button" class="btn-ocean" id="btn-exit-quiz">選擇其他科目 →</button>
          </div>
        </div>
      `;
    }

    const q = qs[ui.quizIdx] || qs[0];
    const pct = Math.round((ui.quizIdx / qs.length) * 100);
    const answered = ui.quizSelected !== null;
    const letters = ['A', 'B', 'C', 'D'];

    return `
      <div class="sub-header">
        <div class="sub-header-left">
          <button type="button" class="back-btn" id="btn-exit-quiz" aria-label="返回學科列表">←</button>
          <div>
            <h1 class="page-title">${sub.icon} ${sub.nameZh}練習</h1>
            <p class="page-sub">第 ${ui.quizIdx + 1} / ${qs.length} 題 · 已答對 ${ui.quizCorrectCount} 題</p>
          </div>
        </div>
        <div class="flex-row">
          <span class="diff-badge ${diffMeta.id}">${diffMeta.icon} ${diffMeta.fullZh}</span>
          <button type="button" class="btn-ocean" id="btn-speak-quiz">🔊 聽題目</button>
        </div>
      </div>

      <div class="quiz-card">
        <div class="quiz-progress" aria-label="答題進度">
          <div class="quiz-progress-fill" style="width:${pct}%"></div>
        </div>

        <h2 style="margin:0; font-size:1.22rem; font-weight:900; color:#0f172a; line-height:1.45;">${escapeHtml(q.prompt)}</h2>

        <div class="quiz-visual">${escapeHtml(q.visual)}</div>

        <div class="quiz-options">
          ${q.options.map((opt, idx) => {
            let cls = '';
            if (answered) {
              if (idx === q.answer) cls = 'correct';
              else if (idx === ui.quizSelected) cls = 'wrong';
            }
            return `
              <button type="button" class="quiz-opt ${cls}" data-quiz-opt="${idx}" ${answered ? 'disabled' : ''}>
                <span class="opt-letter">${letters[idx]}</span>
                <span>${escapeHtml(opt)}</span>
              </button>
            `;
          }).join('')}
        </div>

        ${answered ? `
          <div class="feedback-card" style="margin-top:16px; background:${ui.quizSelected === q.answer ? '#f0fdf4' : '#fff7ed'}; border-color:${ui.quizSelected === q.answer ? '#86efac' : '#fdba74'};">
            <div style="font-weight:900; font-size:1.02rem; color:${ui.quizSelected === q.answer ? '#15803d' : '#c2410c'};">
              ${ui.quizSelected === q.answer ? '🎉 答啱喇！好叻呀！' : '💡 唔緊要，一齊睇下小領袖解析：'}
            </div>
            <div style="font-size:0.96rem; color:#334155; margin-top:4px;">${escapeHtml(q.explain)}</div>
            <div class="flex-row mt-12">
              <button type="button" class="btn-coral" id="btn-next-quiz" style="flex:1;">
                ${ui.quizIdx + 1 >= qs.length ? '查看成績表 🏆' : '下一題 →'}
              </button>
            </div>
          </div>
        ` : ''}
      </div>
    `;
  }

  /* ---- 5. PARENT REPORT ---- */
  function renderRadarSvg(scores) {
    const axes = [
      { key: 'interview', label: '面試表達' },
      { key: 'story', label: '看圖敘事' },
      { key: 'observe', label: '觀察專注' },
      { key: 'math', label: '數理思維' },
      { key: 'english', label: '英文聽說' },
      { key: 'gk', label: '常識普通話' }
    ];
    const cx = 140, cy = 126, maxR = 82;
    const pt = (idx, ratio) => {
      const ang = (Math.PI * 2 * idx) / axes.length - Math.PI / 2;
      return [cx + Math.cos(ang) * maxR * ratio, cy + Math.sin(ang) * maxR * ratio];
    };
    const poly = (ratio) => axes.map((_, i) => pt(i, ratio).map(v => v.toFixed(1)).join(',')).join(' ');
    const dataPoly = axes.map((a, i) => pt(i, (scores[a.key] || 60) / 100).map(v => v.toFixed(1)).join(',')).join(' ');

    return `
      <svg viewBox="0 0 280 255" style="width:100%; max-width:300px; margin:0 auto; display:block;" role="img" aria-label="六大升小能力雷達圖">
        ${[0.25, 0.5, 0.75, 1].map(r => `<polygon points="${poly(r)}" fill="${r === 1 ? '#f8fafc' : 'none'}" stroke="#cbd5e1" stroke-width="1"/>`).join('')}
        ${axes.map((_, i) => {
          const [x, y] = pt(i, 1);
          return `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="#e2e8f0" stroke-width="1"/>`;
        }).join('')}
        <polygon points="${dataPoly}" fill="rgba(56, 189, 248, 0.28)" stroke="#0284c7" stroke-width="2.5"/>
        ${axes.map((a, i) => {
          const [dx, dy] = pt(i, (scores[a.key] || 60) / 100);
          const [lx, ly] = pt(i, 1.24);
          return `
            <circle cx="${dx.toFixed(1)}" cy="${dy.toFixed(1)}" r="4.5" fill="#f97316" stroke="#fff" stroke-width="1.5"/>
            <text x="${lx.toFixed(1)}" y="${(ly + 4).toFixed(1)}" text-anchor="middle" font-size="11.5" font-weight="800" fill="#334155">${a.label}</text>
          `;
        }).join('')}
      </svg>
    `;
  }

  function renderParentReport() {
    const scores = state.abilityScores;
    const entries = [
      { key: 'interview', name: '面試表達', val: scores.interview },
      { key: 'story', name: '看圖敘事', val: scores.story },
      { key: 'observe', name: '觀察專注', val: scores.observe },
      { key: 'math', name: '數理思維', val: scores.math },
      { key: 'english', name: '英文聽說', val: scores.english },
      { key: 'gk', name: '常識普通話', val: scores.gk }
    ];
    const sorted = [...entries].sort((a, b) => b.val - a.val);
    const strongest = sorted[0];
    const weakest = sorted[sorted.length - 1];
    const avgScore = Math.round(entries.reduce((s, e) => s + e.val, 0) / entries.length);
    const completedTotal = Object.keys(state.completedLevels).length + Object.values(state.subjectProgress).filter(v => v > 0).length;

    return `
      <div class="sub-header">
        <div class="sub-header-left">
          <button type="button" class="back-btn" data-goto="home" aria-label="返回首頁">←</button>
          <div>
            <h1 class="page-title">📊 家長進度報告</h1>
            <p class="page-sub">${escapeHtml(state.childName)}（${escapeHtml(state.grade)}）的專屬升小能力分析</p>
          </div>
        </div>
        <button type="button" class="btn-soft" id="btn-open-settings">⚙️ 家長設定</button>
      </div>

      <div class="kpi-grid">
        <div class="kpi-card"><div class="kpi-label">綜合準備指數</div><div class="kpi-val">${avgScore} 分</div></div>
        <div class="kpi-card"><div class="kpi-label">累積獲得星星</div><div class="kpi-val">⭐ ${state.stars}</div></div>
        <div class="kpi-card"><div class="kpi-label">學習幣結餘</div><div class="kpi-val">🪙 ${state.coins}</div></div>
        <div class="kpi-card"><div class="kpi-label">已完成關卡／學科</div><div class="kpi-val">${completedTotal} 項</div></div>
      </div>

      <div class="report-grid">
        <div class="panel">
          <h2 class="section-title" style="margin-bottom:8px;">🧭 六大升小能力雷達圖</h2>
          ${renderRadarSvg(scores)}
          <div class="rubric-bars">
            ${entries.map(e => `
              <div class="rubric-item" style="background:#f8fafc; border:1px solid var(--border);">
                <div style="display:flex; justify-content:space-between;"><span>${e.name}</span><span>${e.val} 分</span></div>
                <div class="rubric-track"><div class="rubric-fill" style="width:${e.val}%"></div></div>
              </div>
            `).join('')}
          </div>
        </div>

        <div style="display:flex; flex-direction:column; gap:16px;">
          <div class="panel" style="background:linear-gradient(155deg,#eff6ff,#f0fdf4);">
            <h2 class="section-title">👩‍🏫 小領袖家長備試建議</h2>
            <p style="font-size:0.88rem; color:#1e293b; margin:8px 0; line-height:1.6;">
              🌟 <strong>表現最亮眼</strong>：<strong>${strongest.name}（${strongest.val} 分）</strong>，小朋友喺呢方面好有自信，記得多讚賞保持動力！
            </p>
            <p style="font-size:0.88rem; color:#1e293b; margin:8px 0; line-height:1.6;">
              🎯 <strong>本週重點加強</strong>：建議每日花 10 分鐘練習 <strong>${weakest.name}（${weakest.val} 分）</strong>，鼓勵小朋友用完整句子講出想法，並輪流扮演「考官同小考生」。
            </p>
          </div>

          <div class="panel">
            <h2 class="section-title">📝 最近練習紀錄</h2>
            <div class="history-list">
              ${state.history.slice(0, 6).map(h => `
                <div class="history-item">
                  <div style="min-width:0;">
                    <div style="font-weight:800; font-size:0.88rem;">${escapeHtml(h.title)}</div>
                    <div style="font-size:0.78rem; color:var(--ink-light); margin-top:2px;">${escapeHtml(h.note)}</div>
                  </div>
                  <div style="text-align:right; flex-shrink:0;">
                    <div style="font-weight:800; font-size:0.82rem; color:#0284c7;">${escapeHtml(h.scoreText)}</div>
                    <div style="font-size:0.72rem; color:var(--ink-light);">${escapeHtml(h.time)}</div>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  /* ---------------- Dialogs (Shop & Parent Settings) ---------------- */
  function openShopDialog() {
    const dlg = document.getElementById('shop-dialog');
    const body = document.getElementById('shop-dialog-body');
    body.innerHTML = `
      <p style="margin:0 0 12px; font-size:0.88rem; color:var(--ink-muted);">目前擁有 <strong>🪙 ${state.coins} 學習幣</strong>，解鎖可愛徽章幫小領袖徽章升級！</p>
      <div class="shop-grid">
        ${window.PENGUIN_SHOP.map(item => {
          const owned = state.ownedBadges.includes(item.id);
          const equipped = state.equippedBadge === item.id;
          return `
            <div class="shop-item ${equipped ? 'equipped' : ''}">
              <div style="font-size:2rem;">${item.emoji}</div>
              <div style="font-weight:900; font-size:0.9rem;">${item.nameZh}</div>
              <div style="font-size:0.74rem; color:var(--ink-light);">${item.desc}</div>
              <button type="button" class="${equipped ? 'btn-soft' : 'btn-coral'}" data-shop-action="${item.id}" style="min-height:34px; padding:5px 12px; font-size:0.8rem; width:100%; margin-top:4px;">
                ${equipped ? '配戴中 ✓' : owned ? '點擊配戴' : `🪙 ${item.cost} 解鎖`}
              </button>
            </div>
          `;
        }).join('')}
      </div>
    `;
    body.querySelectorAll('[data-shop-action]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.shopAction;
        const item = window.PENGUIN_SHOP.find(x => x.id === id);
        if (!item) return;
        if (state.ownedBadges.includes(id)) {
          state.equippedBadge = id;
          playSfx('click');
          saveState();
          openShopDialog();
          render();
          showToast(`已換上「${item.nameZh}」！`);
        } else if (state.coins >= item.cost) {
          state.coins -= item.cost;
          state.ownedBadges.push(id);
          state.equippedBadge = id;
          playSfx('fanfare');
          saveState();
          openShopDialog();
          render();
          showToast(`🎉 成功解鎖並配戴「${item.nameZh}」！`);
        } else {
          playSfx('wrong');
          showToast(`學習幣仲差 ${item.cost - state.coins} 🪙，快去闖關儲幣啦！`);
        }
      });
    });
    if (!dlg.open) dlg.showModal();
  }

  let pgExpectedAnswer = 56;
  let pgOnSuccess = null;

  function openParentalGate(onPass) {
    const a = 6 + Math.floor(Math.random() * 4); // 6..9
    const b = 4 + Math.floor(Math.random() * 6); // 4..9
    pgExpectedAnswer = a * b;
    pgOnSuccess = onPass;
    const qEl = document.getElementById('pg-question');
    const inp = document.getElementById('pg-answer-input');
    const err = document.getElementById('pg-error');
    if (qEl) qEl.textContent = `${a} × ${b} ＝ ？`;
    if (inp) inp.value = '';
    if (err) err.textContent = '';
    document.getElementById('parental-gate-dialog')?.showModal();
  }

  function openSettingsDialog() {
    const dlg = document.getElementById('settings-dialog');
    document.getElementById('input-child-name').value = state.childName;
    document.getElementById('input-child-grade').value = state.grade;
    document.getElementById('input-speech-slow').checked = state.speechSlow;
    dlg.showModal();
  }

  /* ---------------- View Event Bindings ---------------- */
  function bindViewEvents() {
    // Global Difficulty Selector (易 / 中 / 高)
    document.querySelectorAll('[data-set-diff]').forEach(btn => {
      btn.addEventListener('click', () => {
        const nextDiff = btn.dataset.setDiff;
        if (!window.DIFFICULTY_META[nextDiff]) return;
        state.difficulty = nextDiff;
        ui.showHardHints = false;
        playSfx('click');
        saveState();
        const m = getDiffMeta();
        showToast(`${m.icon} 已切換至「${m.fullZh}」模式！`);
        render();
      });
    });

    document.getElementById('btn-toggle-hard-hints')?.addEventListener('click', () => {
      playSfx('click');
      ui.showHardHints = true;
      render();
    });

    // Navigation buttons inside views
    document.querySelectorAll('[data-goto]').forEach(btn => {
      btn.addEventListener('click', () => {
        playSfx('click');
        ui.tab = btn.dataset.goto;
        ui.activeStoryId = null;
        ui.activeInterviewModeId = null;
        ui.activeSubjectId = null;
        ui.showHardHints = false;
        render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });

    document.querySelectorAll('[data-open-shop]').forEach(btn => {
      btn.addEventListener('click', () => {
        playSfx('click');
        openShopDialog();
      });
    });

    // Daily Check-in
    const claimBtn = document.getElementById('btn-claim-daily');
    if (claimBtn) {
      claimBtn.addEventListener('click', () => {
        state.dailyClaimedDate = todayStr();
        state.dailyTasks.login = true;
        state.coins += 3;
        playSfx('coin');
        burstSparkles();
        saveState();
        showToast('🎉 簽到成功！獲得 3 個學習幣 🪙');
        render();
      });
    }

    // Home quick-launch DSS school mock interviews
    document.querySelectorAll('[data-quick-dss]').forEach(btn => {
      btn.addEventListener('click', () => {
        playSfx('click');
        ui.tab = 'interview';
        ui.interviewCategory = 'schools';
        ui.activeInterviewModeId = btn.dataset.quickDss;
        ui.interviewIdx = 0;
        ui.interviewDraft = '';
        ui.interviewFeedback = null;
        render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        const mode = window.INTERVIEW_MODES.find(m => m.id === ui.activeInterviewModeId);
        if (mode) {
          speak(mode.questions[0].qZh, mode.lang === 'en' ? 'en-GB' : 'zh-HK');
        }
      });
    });

    // Subject cards
    document.querySelectorAll('[data-start-subject]').forEach(btn => {
      btn.addEventListener('click', () => {
        playSfx('click');
        ui.tab = 'subjects';
        ui.activeSubjectId = btn.dataset.startSubject;
        ui.quizIdx = 0;
        ui.quizSelected = null;
        ui.quizCorrectCount = 0;
        ui.quizFinished = false;
        render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });

    // Story filters & gallery
    document.querySelectorAll('[data-story-filter]').forEach(btn => {
      btn.addEventListener('click', () => {
        playSfx('click');
        ui.storyFilter = btn.dataset.storyFilter;
        render();
      });
    });

    document.querySelectorAll('[data-story-range]').forEach(btn => {
      btn.addEventListener('click', () => {
        playSfx('click');
        ui.storyRange = btn.dataset.storyRange;
        render();
      });
    });

    document.querySelectorAll('[data-open-level]').forEach(btn => {
      btn.addEventListener('click', () => {
        playSfx('click');
        ui.activeStoryId = btn.dataset.openLevel;
        ui.activePanelIdx = 0;
        ui.storyDraft = '';
        ui.storyFeedback = null;
        ui.describeChecks = {};
        ui.diffFound = [];
        ui.diffHintId = null;
        render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });

    // Story / Describe Practice bindings
    const backGallery = document.getElementById('btn-back-gallery') || document.getElementById('btn-back-gallery-2');
    document.querySelectorAll('#btn-back-gallery, #btn-back-gallery-2').forEach(el => {
      el.addEventListener('click', () => {
        playSfx('click');
        ui.activeStoryId = null;
        render();
      });
    });

    document.querySelectorAll('[data-panel-idx]').forEach(btn => {
      btn.addEventListener('click', () => {
        playSfx('click');
        ui.activePanelIdx = Number(btn.dataset.panelIdx);
        render();
      });
    });

    document.querySelectorAll('[data-desc-check]').forEach(cb => {
      cb.addEventListener('change', () => {
        ui.describeChecks[cb.dataset.descCheck] = cb.checked;
        if (cb.checked) playSfx('correct');
        render();
      });
    });

    const storyTextarea = document.getElementById('story-textarea');
    if (storyTextarea) {
      storyTextarea.addEventListener('input', () => {
        ui.storyDraft = storyTextarea.value;
      });
    }

    document.querySelectorAll('[data-append-story]').forEach(btn => {
      btn.addEventListener('click', () => {
        playSfx('click');
        const piece = btn.dataset.appendStory;
        const sep = ui.storyDraft ? (state.lang === 'en' ? ', ' : '，') : '';
        ui.storyDraft = (ui.storyDraft + sep + piece).trim();
        render();
      });
    });

    const btnStoryClear = document.getElementById('btn-story-clear');
    if (btnStoryClear) {
      btnStoryClear.addEventListener('click', () => {
        ui.storyDraft = '';
        ui.storyFeedback = null;
        render();
      });
    }

    const btnStoryMic = document.getElementById('btn-story-mic');
    if (btnStoryMic) {
      btnStoryMic.addEventListener('click', () => {
        toggleVoiceRecording(state.lang === 'en' ? 'en-US' : 'zh-HK', (txt) => {
          ui.storyDraft = txt;
          const ta = document.getElementById('story-textarea');
          if (ta) ta.value = txt;
        });
      });
    }

    const activePicItem = getAllPictureLevels().find(l => l.id === ui.activeStoryId);
    const speakModelHandler = () => {
      if (!activePicItem) return;
      const isEn = state.lang === 'en';
      speak(isEn ? activePicItem.modelEn : activePicItem.modelZh, isEn ? 'en-GB' : 'zh-HK');
    };
    document.getElementById('btn-speak-model-top')?.addEventListener('click', speakModelHandler);
    document.getElementById('btn-speak-model-box')?.addEventListener('click', speakModelHandler);

    const btnStorySubmit = document.getElementById('btn-story-submit');
    if (btnStorySubmit && activePicItem) {
      btnStorySubmit.addEventListener('click', () => {
        if (!ui.storyDraft.trim()) {
          showToast('請先錄音、打字，或點選下方靈感提示詞組合句子！');
          return;
        }
        const isEn = state.lang === 'en';
        const diffMeta = getDiffMeta();
        const kws = isEn ? activePicItem.keywordsEn : activePicItem.keywordsZh;
        const result = evaluateResponse(ui.storyDraft, kws, isEn);
        ui.storyFeedback = result;
        state.completedLevels[activePicItem.id] = Math.max(state.completedLevels[activePicItem.id] || 0, result.stars);
        state.coins += diffMeta.coinBonus;
        state.stars += result.stars;
        state.dailyTasks.story = true;
        bumpAbility(activePicItem.type === 'story' ? 'story' : 'observe', 4);
        if (isEn) bumpAbility('english', 3);
        addHistory(
          activePicItem.type,
          `看圖（${diffMeta.labelZh}）：${activePicItem.titleZh}`,
          `${'⭐'.repeat(result.stars)} ${result.avg}分`,
          ui.storyDraft.slice(0, 42) + (ui.storyDraft.length > 42 ? '…' : '')
        );
        playSfx('fanfare');
        burstSparkles();
        saveState();
        render();
      });
    }

    // Spot the Difference click hit-testing
    if (activePicItem && activePicItem.type === 'diff') {
      document.querySelectorAll('[data-diff-board]').forEach(board => {
        board.addEventListener('click', (ev) => {
          const rect = board.getBoundingClientRect();
          const x = ((ev.clientX - rect.left) / rect.width) * 400;
          const y = ((ev.clientY - rect.top) / rect.height) * 280;
          const hit = activePicItem.diffs.find(d => {
            const dist = Math.hypot(x - d.x, y - d.y);
            return dist <= d.r + 8 && !ui.diffFound.includes(d.id);
          });
          if (hit) {
            ui.diffFound.push(hit.id);
            ui.diffHintId = null;
            const isEn = state.lang === 'en';
            const line = isEn ? hit.en : hit.zh;
            speak(line, isEn ? 'en-GB' : 'zh-HK');
            if (ui.diffFound.length === activePicItem.diffs.length) {
              playSfx('fanfare');
              state.completedLevels[activePicItem.id] = 5;
              state.coins += 5;
              state.stars += 5;
              state.dailyTasks.story = true;
              bumpAbility('observe', 6);
              addHistory('diff', `找不同：${activePicItem.titleZh}`, '⭐⭐⭐⭐⭐ 5/5 搵晒', '觀察力敏銳，搵出全部不同之處！');
              saveState();
            } else {
              playSfx('correct');
              showToast(`🎯 搵到第 ${ui.diffFound.length} 個唔同！`);
            }
            render();
          } else {
            playSfx('wrong');
            showToast('呢度一樣喎，再細心望望另一邊！');
          }
        });
      });

      document.getElementById('btn-diff-hint')?.addEventListener('click', () => {
        const remaining = activePicItem.diffs.find(d => !ui.diffFound.includes(d.id));
        if (remaining) {
          ui.diffHintId = remaining.id;
          playSfx('click');
          showToast('💡 睇下橙色虛線圈住嘅地方！');
          render();
        }
      });

      document.querySelectorAll('[data-speak-diff]').forEach(btn => {
        btn.addEventListener('click', () => {
          speak(btn.dataset.speakDiff, state.lang === 'en' ? 'en-GB' : 'zh-HK');
        });
      });
    }

    // Interview Lobby & Stage
    document.querySelectorAll('[data-interview-cat]').forEach(btn => {
      btn.addEventListener('click', () => {
        playSfx('click');
        ui.interviewCategory = btn.dataset.interviewCat;
        render();
      });
    });

    document.querySelectorAll('[data-start-interview]').forEach(btn => {
      btn.addEventListener('click', () => {
        playSfx('click');
        ui.activeInterviewModeId = btn.dataset.startInterview;
        ui.interviewIdx = 0;
        ui.interviewDraft = '';
        ui.interviewFeedback = null;
        render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        const mode = window.INTERVIEW_MODES.find(m => m.id === ui.activeInterviewModeId);
        if (mode) {
          speak(mode.questions[0].qZh, mode.lang === 'en' ? 'en-GB' : 'zh-HK');
        }
      });
    });

    document.getElementById('btn-exit-interview')?.addEventListener('click', () => {
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
      ui.activeInterviewModeId = null;
      render();
    });

    const activeMode = window.INTERVIEW_MODES.find(m => m.id === ui.activeInterviewModeId);
    if (activeMode) {
      const q = activeMode.questions[ui.interviewIdx];
      const qLang = detectQuestionLang(activeMode, q);
      const isEngQ = qLang === 'en';
      const ttsLang = qLang === 'en' ? 'en-GB' : qLang === 'pth' ? 'zh-CN' : 'zh-HK';
      const micLang = qLang === 'en' ? 'en-US' : qLang === 'pth' ? 'zh-CN' : 'zh-HK';

      document.getElementById('btn-speak-question')?.addEventListener('click', () => {
        speak(q.qZh, ttsLang);
      });

      const intTa = document.getElementById('interview-textarea');
      if (intTa) {
        intTa.addEventListener('input', () => { ui.interviewDraft = intTa.value; });
      }

      document.querySelectorAll('[data-append-interview]').forEach(btn => {
        btn.addEventListener('click', () => {
          playSfx('click');
          const sep = ui.interviewDraft ? (isEngQ ? ' ' : '，') : '';
          ui.interviewDraft = (ui.interviewDraft + sep + btn.dataset.appendInterview).trim();
          render();
        });
      });

      document.getElementById('btn-interview-clear')?.addEventListener('click', () => {
        ui.interviewDraft = '';
        ui.interviewFeedback = null;
        render();
      });

      document.getElementById('btn-interview-mic')?.addEventListener('click', () => {
        toggleVoiceRecording(micLang, (txt) => {
          ui.interviewDraft = txt;
          const ta = document.getElementById('interview-textarea');
          if (ta) ta.value = txt;
        });
      });

      document.getElementById('btn-interview-submit')?.addEventListener('click', () => {
        if (!ui.interviewDraft.trim()) {
          showToast('請先語音回答，或者點選下方快速句式卡！');
          return;
        }
        const diffMeta = getDiffMeta();
        const res = evaluateResponse(ui.interviewDraft, q.keywords, isEngQ);
        ui.interviewFeedback = res;
        state.coins += diffMeta.coinBonus;
        state.stars += res.stars;
        bumpAbility(isEngQ ? 'english' : 'interview', 5);
        addHistory(
          'interview',
          `模擬面試（${diffMeta.labelZh}）：${activeMode.shortName || activeMode.titleZh}`,
          `${'⭐'.repeat(res.stars)} ${res.avg}分`,
          ui.interviewDraft.slice(0, 42) + (ui.interviewDraft.length > 42 ? '…' : '')
        );
        playSfx('fanfare');
        burstSparkles();
        saveState();
        render();
      });

      document.getElementById('btn-speak-interview-model')?.addEventListener('click', () => {
        speak(q.modelZh, ttsLang);
      });

      document.getElementById('btn-next-interview')?.addEventListener('click', () => {
        playSfx('click');
        ui.showHardHints = false;
        if (ui.interviewIdx + 1 < activeMode.questions.length) {
          ui.interviewIdx++;
          ui.interviewDraft = '';
          ui.interviewFeedback = null;
          render();
          const nextQ = activeMode.questions[ui.interviewIdx];
          const nextLang = detectQuestionLang(activeMode, nextQ);
          speak(nextQ.qZh, nextLang === 'en' ? 'en-GB' : nextLang === 'pth' ? 'zh-CN' : 'zh-HK');
        } else {
          ui.activeInterviewModeId = null;
          burstSparkles();
          showToast('🏆 完成本輪模擬面試，表現超級棒！');
          render();
        }
      });
    }

    // Subject Quiz Bindings
    const activeSub = window.SUBJECTS.find(s => s.id === ui.activeSubjectId);
    if (activeSub) {
      const qs = getSubjectQuestions(activeSub);
      const diffMeta = getDiffMeta();

      document.getElementById('btn-exit-quiz')?.addEventListener('click', () => {
        ui.activeSubjectId = null;
        render();
      });

      document.getElementById('btn-retry-quiz')?.addEventListener('click', () => {
        ui.quizIdx = 0;
        ui.quizSelected = null;
        ui.quizCorrectCount = 0;
        ui.quizFinished = false;
        render();
      });

      document.getElementById('btn-next-diff-quiz')?.addEventListener('click', (e) => {
        const nextD = e.currentTarget.dataset.nextDiff;
        if (nextD && window.DIFFICULTY_META[nextD]) {
          state.difficulty = nextD;
          saveState();
          ui.quizIdx = 0;
          ui.quizSelected = null;
          ui.quizCorrectCount = 0;
          ui.quizFinished = false;
          playSfx('click');
          showToast(`${window.DIFFICULTY_META[nextD].icon} 升級挑戰「${window.DIFFICULTY_META[nextD].fullZh}」！`);
          render();
        }
      });

      document.getElementById('btn-speak-quiz')?.addEventListener('click', () => {
        const q = qs[ui.quizIdx] || qs[0];
        speak(q.speakText || q.prompt, q.speakLang || 'zh-HK');
      });

      document.querySelectorAll('[data-quiz-opt]').forEach(btn => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.dataset.quizOpt);
          const q = qs[ui.quizIdx] || qs[0];
          ui.quizSelected = idx;
          if (idx === q.answer) {
            ui.quizCorrectCount++;
            playSfx('correct');
            burstSparkles();
          } else {
            playSfx('wrong');
          }
          render();
        });
      });

      document.getElementById('btn-next-quiz')?.addEventListener('click', () => {
        if (ui.quizIdx + 1 < qs.length) {
          ui.quizIdx++;
          ui.quizSelected = null;
          playSfx('click');
          render();
        } else {
          ui.quizFinished = true;
          const total = qs.length;
          const diffKey = `${activeSub.id}:${state.difficulty}`;
          state.subjectDiffBest[diffKey] = Math.max(state.subjectDiffBest[diffKey] || 0, ui.quizCorrectCount);
          state.subjectProgress[activeSub.id] = getSubjectTotalBest(activeSub);
          const pct = Math.round((ui.quizCorrectCount / total) * 100);
          const earnedStars = pct >= 90 ? 5 : pct >= 65 ? 4 : 3;
          state.coins += diffMeta.coinBonus;
          state.stars += earnedStars;
          state.dailyTasks.subject = true;
          const abilityMap = { zh: 'story', en: 'english', math: 'math', gk: 'gk', pth: 'gk' };
          bumpAbility(abilityMap[activeSub.id] || 'gk', state.difficulty === 'hard' ? 7 : 5);
          addHistory(
            'subject',
            `${activeSub.nameZh}科（${diffMeta.labelZh}）`,
            `答對 ${ui.quizCorrectCount}/${total} 題`,
            `獲得 ${earnedStars} 粒星星與 ${diffMeta.coinBonus} 學習幣`
          );
          playSfx('fanfare');
          burstSparkles();
          saveState();
          render();
        }
      });
    }

    // Parent Settings trigger (gated by Apple Kids Category Parental Gate)
    document.getElementById('btn-open-settings')?.addEventListener('click', () => {
      playSfx('click');
      openParentalGate(() => openSettingsDialog());
    });
  }

  /* ---------------- Global Shell Events & Dialog Fallback ---------------- */
  function initGlobalEvents() {
    const verifyPg = () => {
      const inp = document.getElementById('pg-answer-input');
      const err = document.getElementById('pg-error');
      const val = Number(inp ? inp.value.trim() : '');
      if (val === pgExpectedAnswer) {
        playSfx('correct');
        document.getElementById('parental-gate-dialog')?.close();
        if (typeof pgOnSuccess === 'function') pgOnSuccess();
      } else {
        playSfx('wrong');
        if (err) err.textContent = '答案唔正確，請由大人重新計算一次！';
        if (inp) { inp.value = ''; inp.focus(); }
      }
    };
    document.getElementById('btn-pg-verify')?.addEventListener('click', verifyPg);
    document.getElementById('pg-answer-input')?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') { e.preventDefault(); verifyPg(); }
    });
    document.querySelectorAll('[data-nav]').forEach(btn => {
      btn.addEventListener('click', () => {
        playSfx('click');
        ui.tab = btn.dataset.nav;
        ui.activeStoryId = null;
        ui.activeInterviewModeId = null;
        ui.activeSubjectId = null;
        render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });

    document.getElementById('brand-home-btn')?.addEventListener('click', () => {
      playSfx('click');
      ui.tab = 'home';
      ui.activeStoryId = null;
      ui.activeInterviewModeId = null;
      ui.activeSubjectId = null;
      render();
    });

    document.querySelectorAll('.lang-opt').forEach(btn => {
      btn.addEventListener('click', () => {
        playSfx('click');
        state.lang = btn.dataset.lang;
        saveState();
        render();
      });
    });

    document.getElementById('sound-toggle')?.addEventListener('click', () => {
      state.soundOn = !state.soundOn;
      saveState();
      syncChrome();
      showToast(state.soundOn ? '🔊 已開啟音效' : '🔇 已靜音');
    });

    document.getElementById('coin-chip-btn')?.addEventListener('click', () => {
      playSfx('click');
      openShopDialog();
    });

    // Settings Save
    document.getElementById('settings-form')?.addEventListener('submit', (e) => {
      const submitter = e.submitter;
      if (submitter && submitter.value === 'save') {
        state.childName = document.getElementById('input-child-name').value.trim() || '小領袖學員';
        state.grade = document.getElementById('input-child-grade').value;
        state.speechSlow = document.getElementById('input-speech-slow').checked;
        saveState();
        showToast('✅ 已更新小朋友檔案設定');
        render();
      }
    });

    // iPhone <-> iPad Sync Code Export & Import
    const encodeSync = (obj) => {
      const bytes = new TextEncoder().encode(JSON.stringify(obj));
      let bin = '';
      bytes.forEach(b => { bin += String.fromCharCode(b); });
      return 'LL1:' + btoa(bin);
    };
    const decodeSync = (code) => {
      const raw = code.trim().replace(/^LL1:/, '');
      const bin = atob(raw);
      const bytes = Uint8Array.from(bin, c => c.charCodeAt(0));
      return JSON.parse(new TextDecoder().decode(bytes));
    };

    document.getElementById('btn-copy-sync')?.addEventListener('click', async () => {
      try {
        const code = encodeSync(state);
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(code);
          showToast('📋 已複製同步碼！可傳送到另一部 iPhone / iPad 貼上還原');
        } else {
          const inp = document.getElementById('input-sync-code');
          if (inp) { inp.value = code; inp.select(); }
          showToast('已產生同步碼於下方輸入框，請全選複製！');
        }
      } catch {
        showToast('未能複製同步碼，請再試一次');
      }
    });

    document.getElementById('btn-import-sync')?.addEventListener('click', () => {
      const inp = document.getElementById('input-sync-code');
      const val = inp ? inp.value.trim() : '';
      if (!val) {
        showToast('請先貼上另一部裝置複製嘅同步碼！');
        return;
      }
      try {
        const parsed = decodeSync(val);
        if (!parsed || typeof parsed !== 'object' || typeof parsed.coins !== 'number') {
          throw new Error('invalid');
        }
        state = {
          ...structuredClone(DEFAULT_STATE),
          ...parsed,
          subjectProgress: { ...DEFAULT_STATE.subjectProgress, ...(parsed.subjectProgress || {}) },
          subjectDiffBest: { ...(parsed.subjectDiffBest || {}) },
          abilityScores: { ...DEFAULT_STATE.abilityScores, ...(parsed.abilityScores || {}) },
          dailyTasks: { ...DEFAULT_STATE.dailyTasks, ...(parsed.dailyTasks || {}) }
        };
        saveState();
        if (inp) inp.value = '';
        document.getElementById('settings-dialog').close();
        burstSparkles();
        showToast('✅ 已成功同步 iPhone／iPad 學習進度！');
        render();
      } catch {
        showToast('❌ 同步碼格式不正確，請確認有完整複製！');
      }
    });

    document.getElementById('btn-reset-progress')?.addEventListener('click', () => {
      document.getElementById('settings-dialog').close();
      document.getElementById('confirm-reset-dialog').showModal();
    });

    const resetDlg = document.getElementById('confirm-reset-dialog');
    resetDlg?.addEventListener('close', () => {
      if (resetDlg.returnValue === 'confirm-reset') {
        state = structuredClone(DEFAULT_STATE);
        saveState();
        showToast('已重設全部學習進度');
        render();
      }
      resetDlg.returnValue = '';
    });

    // Modern Web Guidance: closedby="any" progressive fallback for browsers without closedBy
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const outside = (e, dialog) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      for (const dialog of document.querySelectorAll('dialog[closedby="any"]')) {
        let pressedOutside = false;
        dialog.addEventListener('pointerdown', (e) => { pressedOutside = outside(e, dialog); });
        dialog.addEventListener('pointerup', (e) => { if (pressedOutside && outside(e, dialog)) dialog.close(); });
      }
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    initGlobalEvents();
    render();
    if ('speechSynthesis' in window) {
      window.speechSynthesis.getVoices();
    }
    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  });
})();
