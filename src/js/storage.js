window.CPNS = window.CPNS || {};

(function () {
  const STORAGE_KEY = 'cpns_master_offline_v2';
  let memoryFallback = null;

  function todayKey(dateObj) {
    const d = dateObj || new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function createProfile(name, target, color) {
    const id = 'prof_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6);
    return {
      id,
      name: (name || 'Pejuang NIP').trim(),
      target: (target || 'CPNS 2026 Umum').trim(),
      groupCode: 'UMUM',
      color: color || '#b692f6',
      createdAt: new Date().toISOString(),
      tryouts: [],
      practiceStats: { totalAnswered: 0, totalCorrect: 0, totalTkpPoints: 0, totalTkpMax: 0, totalMinutes: 0 },
      subtopicStats: {}, // { subtopic: { category, attempts, earned, max } }
      bookmarks: [],
      missedIds: [],
      readMaterials: [],
      masteredCards: [],
      notes: {}, // { materialId: text }
      dailyActivity: {}, // { 'YYYY-MM-DD': { sessions: n, questions: n, mood: 'green'|'pink'|'orange'|'blue' } }
      highScores: { math: 0, trap: 0, matrix: 0, typo: 0, tkp5: 0, memory: 0, boss: 0, logic: 0, fishing: 0 },
      bossBadges: [],
      fishDex: {},
      coins: 60,
      xp: 0,
      ownedRods: ['bamboo'],
      ownedOutfits: [],
      ownedPets: [],
      activePet: 'none',
      fishBag: {},
      baits: { gold: 0, mythic: 0 },
      duelWins: 0,
      examDate: '2026-10-15',
      equippedRod: 'bamboo',
      unlockedIslands: ['teluk'],
      activeIsland: 'teluk',
      minionsDefeated: 0,
      mythicCaught: false,
      avatar: window.CPNS && window.CPNS.Avatar ? { ...window.CPNS.Avatar.DEFAULT_AVATAR } : null,
      webTheme: 'obsidian',
      activeTryout: null
    };
  }

  function defaultState() {
    const p = createProfile('Pejuang NIP', 'CPNS 2026 • SKD Umum', '#b692f6');
    return {
      version: 2,
      activeProfileId: p.id,
      profiles: [p]
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        if (memoryFallback) return memoryFallback;
        const init = defaultState();
        saveState(init);
        return init;
      }
      const parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.profiles) || parsed.profiles.length === 0) {
        const init = defaultState();
        saveState(init);
        return init;
      }
      if (!parsed.profiles.some(p => p.id === parsed.activeProfileId)) {
        parsed.activeProfileId = parsed.profiles[0].id;
      }
      memoryFallback = parsed;
      return parsed;
    } catch (e) {
      if (!memoryFallback) memoryFallback = defaultState();
      return memoryFallback;
    }
  }

  function saveState(state) {
    memoryFallback = state;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      return true;
    } catch (e) {
      return false;
    }
  }

  function getActiveProfile(state) {
    const s = state || loadState();
    return s.profiles.find(p => p.id === s.activeProfileId) || s.profiles[0];
  }

  function mutateActiveProfile(mutator) {
    const state = loadState();
    const prof = getActiveProfile(state);
    mutator(prof, state);
    saveState(state);
    if (window.CPNS && window.CPNS.Cloud && window.CPNS.Cloud.scheduleAutoSync) {
      window.CPNS.Cloud.scheduleAutoSync(prof);
    }
    return { state, profile: prof };
  }

  function recordActivity(prof, { sessions = 0, questions = 0, minutes = 0, mood = null }) {
    const key = todayKey();
    if (!prof.dailyActivity) prof.dailyActivity = {};
    if (!prof.dailyActivity[key]) {
      prof.dailyActivity[key] = { sessions: 0, questions: 0, minutes: 0, mood: 'blue' };
    }
    const day = prof.dailyActivity[key];
    day.sessions += sessions;
    day.questions += questions;
    day.minutes = (day.minutes || 0) + minutes;
    if (mood) {
      // Priority upgrade: green > pink > orange > blue
      const rank = { blue: 1, orange: 2, pink: 3, green: 4 };
      if (!day.mood || (rank[mood] || 0) >= (rank[day.mood] || 0)) {
        day.mood = mood;
      }
    }
  }

  function recordQuestionOutcome(prof, q, chosenIdx) {
    if (!prof.subtopicStats) prof.subtopicStats = {};
    const st = q.subtopic;
    if (!prof.subtopicStats[st]) {
      prof.subtopicStats[st] = { category: q.category, attempts: 0, earned: 0, max: 0 };
    }
    const bucket = prof.subtopicStats[st];
    bucket.attempts += 1;
    bucket.max += 5;

    let earned = 0;
    let isGood = false;
    if (q.category === 'TKP') {
      earned = (chosenIdx !== null && chosenIdx !== undefined && q.scores) ? (q.scores[chosenIdx] || 0) : 0;
      isGood = earned >= 4;
      prof.practiceStats.totalTkpPoints = (prof.practiceStats.totalTkpPoints || 0) + earned;
      prof.practiceStats.totalTkpMax = (prof.practiceStats.totalTkpMax || 0) + 5;
    } else {
      isGood = chosenIdx === q.answer;
      earned = isGood ? 5 : 0;
      if (isGood) prof.practiceStats.totalCorrect = (prof.practiceStats.totalCorrect || 0) + 1;
    }
    bucket.earned += earned;
    prof.practiceStats.totalAnswered = (prof.practiceStats.totalAnswered || 0) + 1;

    if (!prof.missedIds) prof.missedIds = [];
    if (!isGood) {
      if (!prof.missedIds.includes(q.id)) prof.missedIds.push(q.id);
    } else {
      prof.missedIds = prof.missedIds.filter(id => id !== q.id);
    }
    return { earned, isGood };
  }

  function getStreakDays(prof) {
    const act = prof.dailyActivity || {};
    let streak = 0;
    const d = new Date();
    // Check today; if no activity today yet, allow streak up to yesterday
    if (!act[todayKey(d)]) {
      d.setDate(d.getDate() - 1);
    }
    while (true) {
      const k = todayKey(d);
      if (act[k] && (act[k].questions > 0 || act[k].sessions > 0)) {
        streak++;
        d.setDate(d.getDate() - 1);
      } else {
        break;
      }
    }
    return streak;
  }

  function exportAllJSON() {
    const state = loadState();
    return JSON.stringify(state, null, 2);
  }

  function importAllJSON(jsonText) {
    const parsed = JSON.parse(jsonText);
    if (!parsed || !Array.isArray(parsed.profiles) || parsed.profiles.length === 0) {
      throw new Error('Format file backup tidak valid.');
    }
    saveState(parsed);
    return parsed;
  }

  window.CPNS.Storage = {
    todayKey,
    createProfile,
    loadState,
    saveState,
    getActiveProfile,
    mutateActiveProfile,
    recordActivity,
    recordQuestionOutcome,
    getStreakDays,
    exportAllJSON,
    importAllJSON
  };
})();
