'use strict';

(() => {
  const STORAGE_KEY = 'cyclelog_state_v1';

  const THEME_COLORS = {
    light: {
      rose: '#c95d75',
      lavender: '#8267b8',
      sage: '#4c8a71',
      peach: '#cf7255'
    },
    dark: {
      rose: '#221b20',
      lavender: '#221b20',
      sage: '#221b20',
      peach: '#221b20'
    }
  };

  const PHASE_INFO = {
    Menstrual: {
      badgeClass: 'phase-menstrual',
      summary: 'Your body is shedding the uterine lining. Energy and hormones start low and gently rebuild.',
      selfCare: 'Prioritize warmth (heating pad or warm shower), slow stretches, and extra rest when fatigue hits.',
      food: 'Iron-rich foods (lentils, spinach, lean protein) paired with vitamin C, plus warm herbal teas.'
    },
    Follicular: {
      badgeClass: 'phase-follicular',
      summary: 'Estrogen rises steadily as follicles mature. Focus, creativity, and stamina often feel lighter.',
      selfCare: 'Great window for brisk walks, strength workouts, social plans, and tackling focused projects.',
      food: 'Fresh greens, fermented foods, complex carbs, flaxseeds, and steady hydration.'
    },
    Ovulation: {
      badgeClass: 'phase-ovulation',
      summary: 'Estrogen peaks and an egg may be released. Cervical fluid often turns clearer and stretchier.',
      selfCare: 'Notice natural energy spikes, stay hydrated, and track cervical signs or BBT if monitoring fertility.',
      food: 'Fiber-rich veggies, berries, avocados, zinc-rich seeds, and light balanced meals.'
    },
    Luteal: {
      badgeClass: 'phase-luteal',
      summary: 'Progesterone rises then tapers before your next period. PMS sensitivities may appear late in this phase.',
      selfCare: 'Ease off high-intensity pressure, protect sleep, and keep a calming wind-down routine.',
      food: 'Magnesium & B6 foods (oats, bananas, walnuts, dark chocolate, chickpeas) and steady balanced snacks.'
    }
  };

  const SELF_CARE_ITEMS = [
    {
      id: 'warmth',
      title: 'Warmth for Cramps & Tension',
      tip: 'Use a warm compress or cozy bath for 15-20 minutes to relax pelvic muscles.'
    },
    {
      id: 'hydration',
      title: 'Steady Hydration',
      tip: 'Sip 6-8 glasses of water or caffeine-free ginger/peppermint tea to ease bloating.'
    },
    {
      id: 'movement',
      title: 'Gentle Movement or Stretch',
      tip: 'A 15-minute walk or child’s pose / hip-opener stretch boosts natural endorphins.'
    },
    {
      id: 'pms_snack',
      title: 'Balanced PMS Fuel',
      tip: 'Pair complex carbs with protein or magnesium-rich nuts to steady mood & cravings.'
    },
    {
      id: 'rest',
      title: 'Early Rest & Wind-Down',
      tip: 'Dim screens 30 minutes before bed to support deeper restorative sleep.'
    }
  ];

  const BABY_SIZES = {
    4: { item: 'Poppy Seed', size: '~2 mm', icon: '🌱', note: 'Early cell clusters are implanting and forming the foundation.' },
    5: { item: 'Sesame Seed', size: '~3 mm', icon: '🌱', note: 'The tiny neural tube and circulatory structures are beginning.' },
    6: { item: 'Lentil', size: '~6 mm', icon: '🫘', note: 'Early heartbeat rhythm and tiny limb buds start emerging.' },
    7: { item: 'Blueberry', size: '~1.3 cm', icon: '🫐', note: 'Brain hemispheres and facial features are taking early shape.' },
    8: { item: 'Kidney Bean', size: '~1.6 cm', icon: '🫘', note: 'Fingers and toes are webbing out as baby begins subtle wiggles.' },
    9: { item: 'Grape', size: '~2.3 cm', icon: '🍇', note: 'Essential organs are formed and beginning to mature.' },
    10: { item: 'Kumquat', size: '~3.1 cm', icon: '🍊', note: 'Tiny nails and buds are appearing; baby is moving gently.' },
    11: { item: 'Fig', size: '~4.1 cm', icon: '🫐', note: 'Baby stretches and kicks softly inside the amniotic sac.' },
    12: { item: 'Lime', size: '~5.4 cm', icon: '🍋', note: 'Reflexes are developing as fingers can curl and open.' },
    13: { item: 'Pea Pod', size: '~7.4 cm', icon: '🫛', note: 'Unique fingerprints are forming as the 2nd trimester nears.' },
    14: { item: 'Lemon', size: '~8.7 cm', icon: '🍋', note: 'Facial muscles practice tiny expressions and sucking motions.' },
    15: { item: 'Apple', size: '~10 cm', icon: '🍎', note: 'Baby senses ambient light changes and bones continue hardening.' },
    16: { item: 'Avocado', size: '~11.6 cm', icon: '🥑', note: 'Ear structures mature—soon baby will hear muffled sounds.' },
    17: { item: 'Turnip', size: '~13 cm', icon: '🥗', note: 'Protective fat layers begin developing to regulate warmth.' },
    18: { item: 'Bell Pepper', size: '~14.2 cm', icon: '🫑', note: 'First gentle flutters may start becoming noticeable.' },
    19: { item: 'Mango', size: '~15.3 cm', icon: '🥭', note: 'Sensory areas of the brain are rapidly connecting.' },
    20: { item: 'Banana', size: '~25.6 cm', icon: '🍌', note: 'Halfway milestone! Mid-pregnancy ultrasound window.' },
    21: { item: 'Carrot', size: '~26.7 cm', icon: '🥕', note: 'Taste buds form and sleep-wake cycles become clearer.' },
    22: { item: 'Papaya', size: '~27.8 cm', icon: '🍈', note: 'Eyebrows and eyelashes are defined as grip strength builds.' },
    23: { item: 'Grapefruit', size: '~28.9 cm', icon: '🍊', note: 'Lungs practice gentle breathing motions with fluid.' },
    24: { item: 'Ear of Corn', size: '~30 cm', icon: '🌽', note: 'Inner ear balance develops as baby responds to voice and touch.' },
    25: { item: 'Rutabaga', size: '~34.6 cm', icon: '🥬', note: 'Skin smooths out and baby gains steady weight each week.' },
    26: { item: 'Scallion Bunch', size: '~35.6 cm', icon: '🥬', note: 'Eyes begin opening and blinking softly.' },
    27: { item: 'Cauliflower', size: '~36.6 cm', icon: '🥦', note: 'Brain waves show active dreaming sleep patterns.' },
    28: { item: 'Eggplant', size: '~37.6 cm', icon: '🍆', note: 'Welcome to the 3rd trimester! Movements feel stronger.' },
    29: { item: 'Butternut Squash', size: '~38.6 cm', icon: '🎃', note: 'Muscles and lungs continue maturing rapidly.' },
    30: { item: 'Large Cabbage', size: '~39.9 cm', icon: '🥬', note: 'Baby practices temperature regulation and steady breathing.' },
    31: { item: 'Coconut', size: '~41 cm', icon: '🥥', note: 'All five senses are active and processing signals.' },
    32: { item: 'Jicama', size: '~42.4 cm', icon: '🥔', note: 'Baby often settles into a head-down position soon.' },
    33: { item: 'Pineapple', size: '~43.7 cm', icon: '🍍', note: 'Bones harden while skull plates stay flexible for birth.' },
    34: { item: 'Cantaloupe', size: '~45 cm', icon: '🍈', note: 'Central nervous system and lungs mature steadily.' },
    35: { item: 'Honeydew Melon', size: '~46.2 cm', icon: '🍈', note: 'Space gets cozier, so rolls and stretches replace big flips.' },
    36: { item: 'Romaine Head', size: '~47.4 cm', icon: '🥬', note: 'Baby puts on final protective padding—full term is close.' },
    37: { item: 'Swiss Chard', size: '~48.6 cm', icon: '🥬', note: 'Early term! Baby practices grasping and sucking reflexes.' },
    38: { item: 'Leek', size: '~49.8 cm', icon: '🧅', note: 'Organ systems are ready for life outside the womb.' },
    39: { item: 'Mini Watermelon', size: '~50.7 cm', icon: '🍉', note: 'Full term! Brain and lungs keep fine-tuning every day.' },
    40: { item: 'Watermelon', size: '~51.2 cm', icon: '🍉', note: 'Estimated due week—baby is ready to meet you soon.' }
  };

  /* -------------------- Date Utilities -------------------- */
  function pad2(n) {
    return String(n).padStart(2, '0');
  }

  function formatDateStr(date) {
    return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
  }

  function getTodayStr() {
    return formatDateStr(new Date());
  }

  function isValidDateStr(str) {
    if (typeof str !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(str)) return false;
    const [y, m, d] = str.split('-').map(Number);
    const dt = new Date(y, m - 1, d);
    return dt.getFullYear() === y && dt.getMonth() === m - 1 && dt.getDate() === d;
  }

  function parseLocalDate(str) {
    const [y, m, d] = str.split('-').map(Number);
    return new Date(y, m - 1, d);
  }

  function addDays(dateStr, delta) {
    const [y, m, d] = dateStr.split('-').map(Number);
    const utc = new Date(Date.UTC(y, m - 1, d + delta));
    return `${utc.getUTCFullYear()}-${pad2(utc.getUTCMonth() + 1)}-${pad2(utc.getUTCDate())}`;
  }

  function diffDays(fromStr, toStr) {
    const [y1, m1, d1] = fromStr.split('-').map(Number);
    const [y2, m2, d2] = toStr.split('-').map(Number);
    return Math.round((Date.UTC(y2, m2 - 1, d2) - Date.UTC(y1, m1 - 1, d1)) / 86400000);
  }

  function formatPrettyDate(dateStr, includeYear = true) {
    if (!isValidDateStr(dateStr)) return '—';
    const dt = parseLocalDate(dateStr);
    const opts = includeYear
      ? { month: 'short', day: 'numeric', year: 'numeric' }
      : { month: 'short', day: 'numeric' };
    return dt.toLocaleDateString(undefined, opts);
  }

  function formatFullDayLabel(dateStr) {
    if (!isValidDateStr(dateStr)) return '';
    return parseLocalDate(dateStr).toLocaleDateString(undefined, {
      weekday: 'long',
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  }

  /* -------------------- Security & Safety Helpers -------------------- */
  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function sanitizeCsvCell(val) {
    let s = String(val ?? '');
    if (/^[=+\-@\t\r]/.test(s)) {
      s = `'${s}`;
    }
    return `"${s.replace(/"/g, '""')}"`;
  }

  function uid(prefix = 'id') {
    return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
  }

  function fallbackHash(input) {
    let h1 = 0x811c9dc5;
    let h2 = 0x9e3779b9;
    for (let i = 0; i < input.length; i += 1) {
      const c = input.charCodeAt(i);
      h1 ^= c;
      h1 = Math.imul(h1, 0x01000193);
      h2 ^= c + i;
      h2 = Math.imul(h2, 0x85ebca6b);
    }
    return `${(h1 >>> 0).toString(16).padStart(8, '0')}${(h2 >>> 0).toString(16).padStart(8, '0')}`;
  }

  async function sha256Hex(text) {
    const bytes = new TextEncoder().encode(text);
    const digest = await crypto.subtle.digest('SHA-256', bytes);
    return Array.from(new Uint8Array(digest))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }

  async function createPinHash(pin) {
    const salt = Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
    if (window.crypto && window.crypto.subtle && window.isSecureContext) {
      const hex = await sha256Hex(`${salt}:${pin}`);
      return `sha256:${salt}:${hex}`;
    }
    return `fnv:${salt}:${fallbackHash(`${salt}:${pin}`)}`;
  }

  async function verifyPinHash(pin, storedHash) {
    if (typeof storedHash !== 'string') return false;
    const parts = storedHash.split(':');
    if (parts.length !== 3) return false;
    const [algo, salt, expected] = parts;
    if (algo === 'sha256' && window.crypto && window.crypto.subtle) {
      const actual = await sha256Hex(`${salt}:${pin}`);
      return actual === expected;
    }
    if (algo === 'fnv') {
      return fallbackHash(`${salt}:${pin}`) === expected;
    }
    return false;
  }

  /* -------------------- Default State & Persistence -------------------- */
  function createDefaultState() {
    return {
      version: 1,
      settings: {
        mode: 'cycle',
        defaultCycleLength: 28,
        defaultPeriodLength: 5,
        theme: 'light',
        accent: 'rose',
        discreetMode: false,
        pinHash: null,
        reminders: {
          periodDue: true,
          pms: true,
          ovulation: true,
          dailyPill: true,
          browserNotif: false
        },
        pregnancy: {
          lmpDate: '',
          dueDate: ''
        }
      },
      cycles: [],
      dailyLogs: {},
      meds: [],
      medLogs: {},
      selfCareLogs: {},
      pregnancyData: {
        kickSessions: [],
        appointments: []
      },
      dismissedBanners: {}
    };
  }

  function sanitizeLogEntry(raw) {
    if (!raw || typeof raw !== 'object') return null;
    const validFlows = ['spotting', 'light', 'medium', 'heavy'];
    const flow = validFlows.includes(raw.flow) ? raw.flow : '';
    const moods = Array.isArray(raw.moods) ? raw.moods.filter((m) => typeof m === 'string').slice(0, 12) : [];
    const symptoms = Array.isArray(raw.symptoms) ? raw.symptoms.filter((s) => typeof s === 'string').slice(0, 15) : [];
    const water = Number.isFinite(Number(raw.water)) ? Math.max(0, Math.min(30, Math.round(Number(raw.water)))) : 0;
    const sleepNum = Number(raw.sleep);
    const sleep = raw.sleep !== '' && raw.sleep !== null && Number.isFinite(sleepNum) && sleepNum > 0
      ? Math.max(0, Math.min(24, Math.round(sleepNum * 2) / 2))
      : '';
    const energy = ['Low', 'Mid', 'High'].includes(raw.energy) ? raw.energy : '';
    const activity = ['Exercise', 'Rest'].includes(raw.activity) ? raw.activity : '';
    const mucus = ['Dry', 'Sticky', 'Creamy', 'Watery', 'Egg-white'].includes(raw.mucus) ? raw.mucus : '';
    const intimacy = Boolean(raw.intimacy);
    const bbtNum = Number(raw.bbt);
    const bbt = raw.bbt !== '' && raw.bbt !== null && Number.isFinite(bbtNum) && bbtNum >= 34 && bbtNum <= 42
      ? Number(bbtNum.toFixed(2))
      : '';
    const note = typeof raw.note === 'string' ? raw.note.slice(0, 800) : '';

    const hasContent = Boolean(
      flow || moods.length || symptoms.length || water > 0 || sleep !== '' ||
      energy || activity || mucus || intimacy || bbt !== '' || note.trim()
    );
    if (!hasContent) return null;

    return { flow, moods, symptoms, water, sleep, energy, activity, mucus, intimacy, bbt, note };
  }

  function sanitizeImportedState(raw, keepPinHash = null) {
    if (!raw || typeof raw !== 'object') {
      throw new Error('Backup file is not a valid JSON object.');
    }
    const payload = raw.data && typeof raw.data === 'object' ? raw.data : raw;
    if (!payload.settings && !Array.isArray(payload.cycles) && !payload.dailyLogs) {
      throw new Error('This JSON file does not look like a CycleLog backup.');
    }

    const base = createDefaultState();
    const s = payload.settings || {};
    base.settings.mode = s.mode === 'pregnancy' ? 'pregnancy' : 'cycle';
    const dCycle = Number(s.defaultCycleLength);
    base.settings.defaultCycleLength = Number.isFinite(dCycle) ? Math.max(18, Math.min(60, Math.round(dCycle))) : 28;
    const dPeriod = Number(s.defaultPeriodLength);
    base.settings.defaultPeriodLength = Number.isFinite(dPeriod) ? Math.max(1, Math.min(15, Math.round(dPeriod))) : 5;
    base.settings.theme = s.theme === 'dark' ? 'dark' : 'light';
    base.settings.accent = ['rose', 'lavender', 'sage', 'peach'].includes(s.accent) ? s.accent : 'rose';
    base.settings.discreetMode = Boolean(s.discreetMode);
    base.settings.pinHash = keepPinHash;

    if (s.reminders && typeof s.reminders === 'object') {
      base.settings.reminders.periodDue = s.reminders.periodDue !== false;
      base.settings.reminders.pms = s.reminders.pms !== false;
      base.settings.reminders.ovulation = s.reminders.ovulation !== false;
      base.settings.reminders.dailyPill = s.reminders.dailyPill !== false;
      base.settings.reminders.browserNotif = Boolean(s.reminders.browserNotif);
    }

    if (s.pregnancy && typeof s.pregnancy === 'object') {
      base.settings.pregnancy.lmpDate = isValidDateStr(s.pregnancy.lmpDate) ? s.pregnancy.lmpDate : '';
      base.settings.pregnancy.dueDate = isValidDateStr(s.pregnancy.dueDate) ? s.pregnancy.dueDate : '';
    }

    if (Array.isArray(payload.cycles)) {
      const seenStarts = new Set();
      payload.cycles.forEach((c) => {
        if (!c || !isValidDateStr(c.startDate) || seenStarts.has(c.startDate)) return;
        let endDate = isValidDateStr(c.endDate) ? c.endDate : null;
        if (endDate && endDate < c.startDate) endDate = c.startDate;
        seenStarts.add(c.startDate);
        base.cycles.push({
          id: typeof c.id === 'string' ? c.id : uid('cyc'),
          startDate: c.startDate,
          endDate
        });
      });
      base.cycles.sort((a, b) => a.startDate.localeCompare(b.startDate));
    }

    if (payload.dailyLogs && typeof payload.dailyLogs === 'object') {
      Object.entries(payload.dailyLogs).forEach(([dateStr, entry]) => {
        if (!isValidDateStr(dateStr)) return;
        const clean = sanitizeLogEntry(entry);
        if (clean) base.dailyLogs[dateStr] = clean;
      });
    }

    if (Array.isArray(payload.meds)) {
      payload.meds.forEach((m) => {
        if (!m || typeof m.name !== 'string' || !m.name.trim()) return;
        const time = typeof m.time === 'string' && /^\d{2}:\d{2}$/.test(m.time) ? m.time : '09:00';
        base.meds.push({
          id: typeof m.id === 'string' ? m.id : uid('med'),
          name: m.name.trim().slice(0, 50),
          time,
          createdAt: isValidDateStr(m.createdAt) ? m.createdAt : getTodayStr()
        });
      });
    }

    if (payload.medLogs && typeof payload.medLogs === 'object') {
      Object.entries(payload.medLogs).forEach(([dateStr, ids]) => {
        if (!isValidDateStr(dateStr) || !Array.isArray(ids)) return;
        const cleanIds = [...new Set(ids.filter((id) => typeof id === 'string'))];
        if (cleanIds.length) base.medLogs[dateStr] = cleanIds;
      });
    }

    if (payload.selfCareLogs && typeof payload.selfCareLogs === 'object') {
      Object.entries(payload.selfCareLogs).forEach(([dateStr, ids]) => {
        if (!isValidDateStr(dateStr) || !Array.isArray(ids)) return;
        const cleanIds = [...new Set(ids.filter((id) => typeof id === 'string'))];
        if (cleanIds.length) base.selfCareLogs[dateStr] = cleanIds;
      });
    }

    if (payload.pregnancyData && typeof payload.pregnancyData === 'object') {
      if (Array.isArray(payload.pregnancyData.kickSessions)) {
        payload.pregnancyData.kickSessions.forEach((k) => {
          if (!k || !isValidDateStr(k.date)) return;
          base.pregnancyData.kickSessions.push({
            id: typeof k.id === 'string' ? k.id : uid('kick'),
            date: k.date,
            startTime: typeof k.startTime === 'string' ? k.startTime.slice(0, 10) : '',
            durationSec: Math.max(0, Math.round(Number(k.durationSec) || 0)),
            count: Math.max(1, Math.round(Number(k.count) || 1))
          });
        });
      }
      if (Array.isArray(payload.pregnancyData.appointments)) {
        payload.pregnancyData.appointments.forEach((a) => {
          if (!a || !isValidDateStr(a.date) || typeof a.title !== 'string' || !a.title.trim()) return;
          base.pregnancyData.appointments.push({
            id: typeof a.id === 'string' ? a.id : uid('appt'),
            date: a.date,
            title: a.title.trim().slice(0, 80),
            notes: typeof a.notes === 'string' ? a.notes.slice(0, 200) : '',
            done: Boolean(a.done)
          });
        });
      }
    }

    return base;
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultState();
      const parsed = JSON.parse(raw);
      const pinHash = parsed && parsed.settings && typeof parsed.settings.pinHash === 'string'
        ? parsed.settings.pinHash
        : null;
      return sanitizeImportedState(parsed, pinHash);
    } catch {
      return createDefaultState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      showToast('Could not save locally — storage may be full.');
    }
  }

  /* -------------------- App Runtime State -------------------- */
  let state = loadState();
  let activeTab = 'home';
  const todayInit = parseLocalDate(getTodayStr());
  let calYear = todayInit.getFullYear();
  let calMonth = todayInit.getMonth();
  let selectedCalDate = getTodayStr();

  let pinEntryBuffer = '';
  let pinSetupMode = 'enable'; // 'enable' | 'change' | 'disable'
  let confirmCallback = null;

  let draftLogDate = getTodayStr();
  let draftLog = null;

  let kickTimer = {
    active: false,
    startMs: 0,
    startTimeLabel: '',
    elapsedSec: 0,
    count: 0,
    intervalId: null
  };

  /* -------------------- Cycle Prediction Engine -------------------- */
  function sortCyclesAsc() {
    state.cycles.sort((a, b) => a.startDate.localeCompare(b.startDate));
  }

  function getEffectivePeriodEnd(cycle, fallbackPeriodLen) {
    if (cycle.endDate) return cycle.endDate;
    const todayStr = getTodayStr();
    const expectedEnd = addDays(cycle.startDate, fallbackPeriodLen - 1);
    if (cycle.startDate <= todayStr && diffDays(cycle.startDate, todayStr) <= 14) {
      return todayStr > expectedEnd ? todayStr : expectedEnd;
    }
    return expectedEnd;
  }

  function computeCycleModel() {
    sortCyclesAsc();
    const todayStr = getTodayStr();
    const cycles = state.cycles;
    const defaultCycle = state.settings.defaultCycleLength;
    const defaultPeriod = state.settings.defaultPeriodLength;

    // Collect valid cycle lengths from consecutive period starts
    const cycleIntervals = [];
    for (let i = 0; i < cycles.length - 1; i += 1) {
      const len = diffDays(cycles[i].startDate, cycles[i + 1].startDate);
      if (len >= 15 && len <= 90) {
        cycleIntervals.push({ index: i, length: len });
      }
    }

    const recentIntervals = cycleIntervals.slice(-6);
    const avgCycleLength = recentIntervals.length > 0
      ? Math.round(recentIntervals.reduce((acc, item) => acc + item.length, 0) / recentIntervals.length)
      : defaultCycle;

    // Collect period durations from completed cycles
    const periodDurations = [];
    cycles.forEach((c) => {
      if (c.endDate) {
        const dur = diffDays(c.startDate, c.endDate) + 1;
        if (dur >= 1 && dur <= 15) periodDurations.push(dur);
      }
    });
    const recentDurations = periodDurations.slice(-6);
    const avgPeriodLength = recentDurations.length > 0
      ? Math.round(recentDurations.reduce((acc, d) => acc + d, 0) / recentDurations.length)
      : defaultPeriod;

    // History rows with lengths & regularity
    const historyRows = cycles.map((c, idx) => {
      const next = cycles[idx + 1];
      const cycleLength = next ? diffDays(c.startDate, next.startDate) : null;
      const duration = c.endDate ? diffDays(c.startDate, c.endDate) + 1 : null;
      let regularity = null;
      if (cycleLength !== null) {
        const baseline = recentIntervals.length > 0 ? avgCycleLength : defaultCycle;
        const diff = Math.abs(cycleLength - baseline);
        regularity = diff <= 3 && cycleLength >= 21 && cycleLength <= 38 ? 'Regular' : 'Varied';
      }
      return {
        ...c,
        cycleLength,
        duration,
        regularity
      };
    });

    // Find latest cycle that has started <= todayStr
    const startedCycles = cycles.filter((c) => c.startDate <= todayStr);
    const currentCycle = startedCycles.length > 0 ? startedCycles[startedCycles.length - 1] : null;

    let currentDay = null;
    let predictedNextStart = null;
    let daysUntilNext = null;
    let lateDays = 0;
    let ovulationDate = null;
    let fertileStart = null;
    let fertileEnd = null;
    let pmsStart = null;
    let pmsEnd = null;
    let currentPhase = null;
    let hasOngoingOpenPeriod = false;
    let isInsideLoggedPeriod = false;

    if (currentCycle) {
      currentDay = diffDays(currentCycle.startDate, todayStr) + 1;
      hasOngoingOpenPeriod = currentCycle.endDate === null && currentDay <= 14;
      const loggedEnd = currentCycle.endDate || (hasOngoingOpenPeriod ? todayStr : addDays(currentCycle.startDate, avgPeriodLength - 1));
      isInsideLoggedPeriod = todayStr >= currentCycle.startDate && todayStr <= loggedEnd;

      predictedNextStart = addDays(currentCycle.startDate, avgCycleLength);
      daysUntilNext = diffDays(todayStr, predictedNextStart);
      if (daysUntilNext < 0) lateDays = Math.abs(daysUntilNext);

      ovulationDate = addDays(predictedNextStart, -14);
      const minOvDate = addDays(currentCycle.startDate, 7);
      if (ovulationDate < minOvDate) ovulationDate = minOvDate;

      fertileStart = addDays(ovulationDate, -5);
      fertileEnd = addDays(ovulationDate, 1);
      pmsStart = addDays(predictedNextStart, -5);
      pmsEnd = addDays(predictedNextStart, -1);

      const effectivePeriodEnd = currentCycle.endDate
        ? currentCycle.endDate
        : addDays(currentCycle.startDate, avgPeriodLength - 1);

      if (todayStr >= currentCycle.startDate && (hasOngoingOpenPeriod || todayStr <= effectivePeriodEnd)) {
        currentPhase = 'Menstrual';
      } else if (todayStr >= addDays(ovulationDate, -1) && todayStr <= addDays(ovulationDate, 1)) {
        currentPhase = 'Ovulation';
      } else if (todayStr < ovulationDate) {
        currentPhase = 'Follicular';
      } else {
        currentPhase = 'Luteal';
      }
    }

    // Build date classification map for Calendar (covering past logged + next 6 projected cycles)
    const periodDays = new Set();
    const predictedPeriodDays = new Set();
    const fertileDays = new Set();
    const ovulationDays = new Set();
    const pmsDays = new Set();

    // Logged periods
    cycles.forEach((c) => {
      const end = c.endDate
        ? c.endDate
        : (c.startDate <= todayStr && diffDays(c.startDate, todayStr) <= 14
          ? todayStr
          : addDays(c.startDate, avgPeriodLength - 1));

      const span = Math.min(20, Math.max(0, diffDays(c.startDate, end)));
      for (let d = 0; d <= span; d += 1) {
        periodDays.add(addDays(c.startDate, d));
      }

      // If open ongoing period started recently, show remaining default days as predicted
      if (c.endDate === null && c.startDate <= todayStr && diffDays(c.startDate, todayStr) <= 14) {
        const expectedEnd = addDays(c.startDate, avgPeriodLength - 1);
        if (expectedEnd > todayStr) {
          const rem = diffDays(todayStr, expectedEnd);
          for (let d = 1; d <= rem; d += 1) {
            predictedPeriodDays.add(addDays(todayStr, d));
          }
        }
      }
    });

    // Flow logs with Light/Medium/Heavy also count visually as logged period days
    Object.entries(state.dailyLogs).forEach(([dateStr, log]) => {
      if (log && ['light', 'medium', 'heavy'].includes(log.flow)) {
        periodDays.add(dateStr);
      }
    });

    // Current cycle fertile / ovulation / PMS windows
    if (currentCycle && ovulationDate) {
      for (let d = 0; d <= 6; d += 1) {
        const fDay = addDays(fertileStart, d);
        if (!periodDays.has(fDay)) fertileDays.add(fDay);
      }
      if (!periodDays.has(ovulationDate)) ovulationDays.add(ovulationDate);

      for (let d = 0; d < 5; d += 1) {
        const pDay = addDays(pmsStart, d);
        if (!periodDays.has(pDay) && !fertileDays.has(pDay)) pmsDays.add(pDay);
      }

      // Project future cycles (up to 6 upcoming cycles)
      const baseAnchor = predictedNextStart >= todayStr ? predictedNextStart : todayStr;
      for (let n = 0; n < 6; n += 1) {
        const pStart = addDays(baseAnchor, n * avgCycleLength);
        for (let d = 0; d < avgPeriodLength; d += 1) {
          const pDay = addDays(pStart, d);
          if (!periodDays.has(pDay)) predictedPeriodDays.add(pDay);
        }

        const nextCycleStart = addDays(pStart, avgCycleLength);
        const futOv = addDays(nextCycleStart, -14);
        const futFertStart = addDays(futOv, -5);
        for (let d = 0; d <= 6; d += 1) {
          const fDay = addDays(futFertStart, d);
          if (!periodDays.has(fDay) && !predictedPeriodDays.has(fDay)) fertileDays.add(fDay);
        }
        if (!periodDays.has(futOv) && !predictedPeriodDays.has(futOv)) {
          ovulationDays.add(futOv);
        }

        const futPmsStart = addDays(nextCycleStart, -5);
        for (let d = 0; d < 5; d += 1) {
          const pmsDay = addDays(futPmsStart, d);
          if (!periodDays.has(pmsDay) && !predictedPeriodDays.has(pmsDay) && !fertileDays.has(pmsDay)) {
            pmsDays.add(pmsDay);
          }
        }
      }
    }

    return {
      todayStr,
      cyclesCount: cycles.length,
      completedIntervalsCount: recentIntervals.length,
      predictionSource: recentIntervals.length > 0 ? 'cycles' : 'default',
      avgCycleLength,
      avgPeriodLength,
      historyRows,
      currentCycle,
      currentDay,
      hasOngoingOpenPeriod,
      isInsideLoggedPeriod,
      predictedNextStart,
      daysUntilNext,
      lateDays,
      ovulationDate,
      fertileStart,
      fertileEnd,
      pmsStart,
      pmsEnd,
      currentPhase,
      calendarSets: {
        periodDays,
        predictedPeriodDays,
        fertileDays,
        ovulationDays,
        pmsDays
      }
    };
  }

  /* -------------------- Period Quick Toggle & Sync -------------------- */
  function syncCycleWithFlow(dateStr, flow) {
    sortCyclesAsc();
    const isPeriodFlow = ['light', 'medium', 'heavy'].includes(flow);
    if (isPeriodFlow) {
      // Check if dateStr already falls inside a cycle or within 2 days of one
      for (let i = 0; i < state.cycles.length; i += 1) {
        const c = state.cycles[i];
        const effEnd = c.endDate || addDays(c.startDate, state.settings.defaultPeriodLength - 1);
        if (dateStr >= c.startDate && dateStr <= effEnd) {
          if (c.endDate && dateStr > c.endDate) c.endDate = dateStr;
          return;
        }
        const diffBeforeStart = diffDays(dateStr, c.startDate);
        if (diffBeforeStart >= 1 && diffBeforeStart <= 2) {
          c.startDate = dateStr;
          sortCyclesAsc();
          return;
        }
        const anchorEnd = c.endDate || c.startDate;
        const diffAfterEnd = diffDays(anchorEnd, dateStr);
        if (diffAfterEnd >= 1 && diffAfterEnd <= 2) {
          c.endDate = dateStr;
          return;
        }
      }
      // Otherwise create a new cycle entry
      const todayStr = getTodayStr();
      state.cycles.push({
        id: uid('cyc'),
        startDate: dateStr,
        endDate: dateStr === todayStr ? null : dateStr
      });
      sortCyclesAsc();
    } else {
      // If flow removed on single-day cycle matching dateStr, remove only if no nearby flow days
      const idx = state.cycles.findIndex((c) => c.startDate === dateStr && c.endDate === dateStr);
      if (idx !== -1) {
        state.cycles.splice(idx, 1);
      }
    }
  }

  function handlePeriodQuickToggle() {
    const model = computeCycleModel();
    const todayStr = model.todayStr;

    if (model.hasOngoingOpenPeriod && model.currentCycle) {
      model.currentCycle.endDate = todayStr;
      saveState();
      renderAll();
      showToast(`Period marked ended (${formatPrettyDate(todayStr, false)}).`);
      return;
    }

    // Prevent accidental duplicate cycle on exact same startDate
    const existingToday = state.cycles.find((c) => c.startDate === todayStr);
    if (existingToday) {
      existingToday.endDate = null;
      saveState();
      renderAll();
      showToast('Period marked ongoing for today.');
      return;
    }

    // Auto-close any older unclosed cycle gracefully
    state.cycles.forEach((c) => {
      if (c.endDate === null && c.startDate < todayStr) {
        const defaultEnd = addDays(c.startDate, model.avgPeriodLength - 1);
        const dayBeforeNew = addDays(todayStr, -1);
        c.endDate = defaultEnd <= dayBeforeNew ? defaultEnd : dayBeforeNew;
      }
    });

    state.cycles.push({
      id: uid('cyc'),
      startDate: todayStr,
      endDate: null
    });
    sortCyclesAsc();

    // Ensure today's log notes period flow if empty
    const currentLog = state.dailyLogs[todayStr] || {
      flow: '', moods: [], symptoms: [], water: 0, sleep: '', energy: '', activity: '', mucus: '', intimacy: false, bbt: '', note: ''
    };
    if (!currentLog.flow) {
      currentLog.flow = 'medium';
      state.dailyLogs[todayStr] = currentLog;
    }

    saveState();
    renderAll();
    showToast(`Period started today (${formatPrettyDate(todayStr, false)}).`);
  }

  /* -------------------- Pregnancy Mode Engine -------------------- */
  function computePregnancyModel() {
    const todayStr = getTodayStr();
    let lmp = state.settings.pregnancy.lmpDate;
    let due = state.settings.pregnancy.dueDate;

    if (!lmp && due) {
      lmp = addDays(due, -280);
    } else if (lmp && !due) {
      due = addDays(lmp, 280);
    }

    if (!lmp && !due) {
      return { configured: false, todayStr };
    }

    const totalDays = Math.max(0, diffDays(lmp, todayStr));
    const clampedDays = Math.min(294, totalDays);
    const weeks = Math.floor(clampedDays / 7);
    const days = clampedDays % 7;
    const daysRemaining = diffDays(todayStr, due);
    const progressPct = Math.max(0, Math.min(100, Math.round((clampedDays / 280) * 100)));

    let trimester = '1st Trimester';
    if (weeks >= 28) trimester = '3rd Trimester';
    else if (weeks >= 13) trimester = '2nd Trimester';

    const lookupWeek = Math.max(4, Math.min(40, weeks));
    const baby = BABY_SIZES[lookupWeek] || BABY_SIZES[4];

    return {
      configured: true,
      todayStr,
      lmpDate: lmp,
      dueDate: due,
      weeks,
      days,
      daysRemaining,
      progressPct,
      trimester,
      baby
    };
  }

  /* -------------------- Theme, Discreet Mode & Headers -------------------- */
  function applyAppearance() {
    const { theme, accent, discreetMode, mode, pinHash } = state.settings;
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.setAttribute('data-accent', accent);

    const metaTheme = document.getElementById('metaThemeColor');
    if (metaTheme) {
      metaTheme.setAttribute('content', (THEME_COLORS[theme] && THEME_COLORS[theme][accent]) || '#c95d75');
    }

    const headerTitle = document.getElementById('headerTitle');
    const headerSubtitle = document.getElementById('headerSubtitle');
    const pinLockTitle = document.getElementById('pinLockTitle');
    const modeChip = document.getElementById('headerModeChip');
    const todayPill = document.getElementById('headerTodayPill');
    const quickLockBtn = document.getElementById('quickLockBtn');

    if (discreetMode) {
      headerTitle.textContent = 'CycleLog';
      headerSubtitle.textContent = 'Personal Wellness Log';
      pinLockTitle.textContent = 'Wellness Log';
      document.title = 'Personal Wellness Log';
      modeChip.hidden = true;
    } else {
      headerTitle.textContent = 'CycleLog';
      headerSubtitle.textContent = mode === 'pregnancy'
        ? 'Pregnancy & Wellness Tracker'
        : 'Period, Fertility & Care';
      pinLockTitle.textContent = 'CycleLog';
      document.title = 'CycleLog — Period, Fertility & Care';
      modeChip.hidden = mode !== 'pregnancy';
    }

    todayPill.textContent = formatPrettyDate(getTodayStr(), false);
    quickLockBtn.hidden = !pinHash;
  }

  /* -------------------- In-App Smart Banners & Medication Checks -------------------- */
  function getMissedAndPendingMeds() {
    const todayStr = getTodayStr();
    const takenToday = new Set(state.medLogs[todayStr] || []);
    const now = new Date();
    const nowHHMM = `${pad2(now.getHours())}:${pad2(now.getMinutes())}`;

    const pendingToday = [];
    const missedPastTime = [];
    state.meds.forEach((med) => {
      if (!takenToday.has(med.id)) {
        pendingToday.push(med);
        if (med.time && med.time <= nowHHMM) {
          missedPastTime.push(med);
        }
      }
    });
    return { pendingToday, missedPastTime, takenToday };
  }

  function getActiveBanners(model) {
    const todayStr = getTodayStr();
    const rem = state.settings.reminders;
    const discreet = state.settings.discreetMode;
    const dismissed = new Set(state.dismissedBanners[todayStr] || []);
    const banners = [];

    if (state.settings.mode === 'cycle' && model.currentCycle) {
      if (rem.periodDue && !model.isInsideLoggedPeriod && model.daysUntilNext !== null) {
        if (model.daysUntilNext >= 0 && model.daysUntilNext <= 2 && !dismissed.has('periodDue')) {
          const when = model.daysUntilNext === 0 ? 'today' : `in ${model.daysUntilNext} day${model.daysUntilNext > 1 ? 's' : ''}`;
          banners.push({
            id: 'periodDue',
            tone: 'accent',
            text: discreet ? `Upcoming cycle check-in expected ${when}.` : `Predicted period due ${when}.`,
            actionLabel: 'Log Period',
            actionType: 'start_period'
          });
        }
      }

      if (rem.pms && !model.isInsideLoggedPeriod && model.pmsStart && model.pmsEnd &&
          todayStr >= model.pmsStart && todayStr <= model.pmsEnd && !dismissed.has('pms')) {
        banners.push({
          id: 'pms',
          tone: 'pms',
          text: discreet ? 'Comfort window: prioritize rest, hydration, and steady snacks.' : 'PMS heads-up: you are in your pre-period comfort window.',
          actionLabel: 'Comfort Tips',
          actionType: 'go_care'
        });
      }

      if (rem.ovulation && model.fertileStart && model.fertileEnd &&
          todayStr >= model.fertileStart && todayStr <= model.fertileEnd && !dismissed.has('ovulation')) {
        const isOv = todayStr === model.ovulationDate;
        banners.push({
          id: 'ovulation',
          tone: 'fertile',
          text: discreet
            ? (isOv ? 'Mid-cycle peak day.' : 'Mid-cycle window active.')
            : (isOv ? 'Estimated ovulation day today.' : 'You are in your estimated fertile window.'),
          actionLabel: 'View Calendar',
          actionType: 'go_calendar'
        });
      }
    }

    if (rem.dailyPill && state.meds.length > 0 && !dismissed.has('dailyPill')) {
      const { missedPastTime, pendingToday } = getMissedAndPendingMeds();
      if (missedPastTime.length > 0) {
        const names = missedPastTime.map((m) => m.name).join(', ');
        banners.push({
          id: 'dailyPill',
          tone: 'warn',
          text: discreet
            ? `Daily check pending: ${names}`
            : `Missed pill/supplement check: ${names} scheduled earlier today.`,
          actionLabel: 'Mark Taken',
          actionType: 'mark_meds_taken'
        });
      } else if (pendingToday.length > 0) {
        banners.push({
          id: 'dailyPill',
          tone: 'accent',
          text: `${pendingToday.length} daily pill/supplement item${pendingToday.length > 1 ? 's' : ''} remaining today.`,
          actionLabel: 'Care Tab',
          actionType: 'go_care'
        });
      }
    }

    return banners;
  }

  function renderBanners(container, banners) {
    if (!banners.length) {
      container.innerHTML = '';
      return;
    }

    container.innerHTML = banners.map((b) => `
      <div class="alert-banner tone-${b.tone}">
        <div class="alert-banner-main">
          <svg class="icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
            <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
          </svg>
          <span>${escapeHtml(b.text)}</span>
        </div>
        <div class="alert-banner-actions">
          ${b.actionLabel ? `<button type="button" class="btn btn-xs btn-soft" data-banner-action="${b.actionType}">${escapeHtml(b.actionLabel)}</button>` : ''}
          <button type="button" class="icon-btn icon-btn-xs" data-dismiss-banner="${b.id}" aria-label="Dismiss reminder">
            <svg class="icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>
      </div>
    `).join('');
  }

  /* -------------------- SVG Cycle Ring & Pregnancy Ring -------------------- */
  function polarToCartesian(cx, cy, r, angleDeg) {
    const rad = ((angleDeg - 90) * Math.PI) / 180;
    return {
      x: cx + r * Math.cos(rad),
      y: cy + r * Math.sin(rad)
    };
  }

  function describeArc(cx, cy, r, startAngle, endAngle) {
    const start = polarToCartesian(cx, cy, r, endAngle);
    const end = polarToCartesian(cx, cy, r, startAngle);
    const largeArc = endAngle - startAngle <= 180 ? '0' : '1';
    return `M ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${r} ${r} 0 ${largeArc} 0 ${end.x.toFixed(2)} ${end.y.toFixed(2)}`;
  }

  function renderCycleRing(model) {
    const container = document.getElementById('cycleRingContainer');
    const cx = 110;
    const cy = 110;
    const r = 90;
    const len = model.avgCycleLength || 28;

    if (!model.currentCycle) {
      container.innerHTML = `
        <svg class="cycle-ring-svg" viewBox="0 0 220 220" aria-hidden="true">
          <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="var(--bg-muted)" stroke-width="16" />
          <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="var(--accent-soft-2)" stroke-width="16" stroke-dasharray="10 8" />
        </svg>
        <div class="ring-center">
          <span class="ring-kicker">Welcome</span>
          <div class="ring-day">Day —</div>
          <p class="ring-sub">Tap Period Started to begin tracking</p>
        </div>
      `;
      return;
    }

    const day = model.currentDay;
    const ratio = Math.min(1, Math.max(0.02, day / len));
    const progressDeg = Math.min(356, Math.max(12, ratio * 360));
    const dotPos = polarToCartesian(cx, cy, r, progressDeg);

    // Highlight zones along the cycle circle
    const periodDegEnd = Math.min(160, (model.avgPeriodLength / len) * 360);
    const ovStartDay = Math.max(6, len - 19);
    const ovEndDay = Math.min(len - 2, len - 13);
    const fertDegStart = (ovStartDay / len) * 360;
    const fertDegEnd = (ovEndDay / len) * 360;

    let subText = '';
    if (model.hasOngoingOpenPeriod) {
      subText = `Period day ${day}`;
    } else if (model.lateDays > 0) {
      subText = `${model.lateDays}d past estimate`;
    } else if (model.daysUntilNext === 0) {
      subText = 'Period expected today';
    } else if (model.ovulationDate && model.todayStr <= model.ovulationDate) {
      const ovDays = diffDays(model.todayStr, model.ovulationDate);
      subText = ovDays === 0
        ? 'Ovulation est. today'
        : `Ovulation in ${ovDays} day${ovDays > 1 ? 's' : ''}`;
    } else {
      subText = `Period in ${model.daysUntilNext} day${model.daysUntilNext > 1 ? 's' : ''}`;
    }

    container.innerHTML = `
      <svg class="cycle-ring-svg" viewBox="0 0 220 220" aria-hidden="true">
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="var(--bg-muted)" stroke-width="16" />
        <path d="${describeArc(cx, cy, r, 0, periodDegEnd)}" fill="none" stroke="var(--accent-soft-2)" stroke-width="16" stroke-linecap="round" />
        ${fertDegEnd > fertDegStart ? `<path d="${describeArc(cx, cy, r, fertDegStart, fertDegEnd)}" fill="none" stroke="var(--fertile-bg)" stroke-width="16" stroke-linecap="round" />` : ''}
        <path d="${describeArc(cx, cy, r, 0, progressDeg)}" fill="none" stroke="var(--accent)" stroke-width="16" stroke-linecap="round" />
        <circle cx="${dotPos.x.toFixed(2)}" cy="${dotPos.y.toFixed(2)}" r="8" fill="var(--bg-card)" stroke="var(--accent-strong)" stroke-width="4" />
      </svg>
      <div class="ring-center">
        <span class="ring-kicker">${escapeHtml(model.currentPhase || 'Cycle')}</span>
        <div class="ring-day">Day ${day}</div>
        <p class="ring-sub">${escapeHtml(subText)}</p>
      </div>
    `;
  }

  function renderPregnancyRing(preg) {
    const container = document.getElementById('pregnancyRingContainer');
    const cx = 110;
    const cy = 110;
    const r = 90;

    if (!preg.configured) {
      container.innerHTML = `
        <svg class="cycle-ring-svg" viewBox="0 0 220 220" aria-hidden="true">
          <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="var(--bg-muted)" stroke-width="16" />
        </svg>
        <div class="ring-center">
          <span class="ring-kicker">Pregnancy Mode</span>
          <div class="ring-day ring-day-preg">Set Dates</div>
          <p class="ring-sub">Add LMP or Due Date in Settings</p>
        </div>
      `;
      return;
    }

    const deg = Math.min(358, Math.max(8, (preg.progressPct / 100) * 360));
    const dotPos = polarToCartesian(cx, cy, r, deg);

    container.innerHTML = `
      <svg class="cycle-ring-svg" viewBox="0 0 220 220" aria-hidden="true">
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="var(--bg-muted)" stroke-width="16" />
        <path d="${describeArc(cx, cy, r, 0, deg)}" fill="none" stroke="var(--accent)" stroke-width="16" stroke-linecap="round" />
        <circle cx="${dotPos.x.toFixed(2)}" cy="${dotPos.y.toFixed(2)}" r="8" fill="var(--bg-card)" stroke="var(--accent-strong)" stroke-width="4" />
      </svg>
      <div class="ring-center">
        <span class="ring-kicker">${escapeHtml(preg.trimester)}</span>
        <div class="ring-day ring-day-preg">Week ${preg.weeks}, Day ${preg.days}</div>
        <p class="ring-sub">${preg.progressPct}% of 40 weeks</p>
      </div>
    `;
  }

  /* -------------------- Render Home Tab -------------------- */
  function renderHome(model) {
    const banners = getActiveBanners(model);
    renderBanners(document.getElementById('homeBanners'), banners);

    const isPreg = state.settings.mode === 'pregnancy';
    document.getElementById('homeCycleMode').hidden = isPreg;
    document.getElementById('homePregnancyMode').hidden = !isPreg;

    if (isPreg) {
      renderPregnancyHome();
      return;
    }

    renderCycleRing(model);

    const toggleLabel = document.getElementById('periodToggleLabel');
    const toggleBtn = document.getElementById('periodToggleBtn');
    if (model.hasOngoingOpenPeriod) {
      toggleLabel.textContent = 'Period Ended';
      toggleBtn.classList.remove('btn-primary');
      toggleBtn.classList.add('btn-soft');
    } else {
      toggleLabel.textContent = 'Period Started';
      toggleBtn.classList.add('btn-primary');
      toggleBtn.classList.remove('btn-soft');
    }

    // Quick stats pills
    const statsEl = document.getElementById('homeStatsPills');
    const avgLabel = model.predictionSource === 'cycles' ? 'Avg Cycle' : 'Default Cycle';
    let pillsHtml = `
      <span class="stat-pill">${avgLabel}: <strong>${model.avgCycleLength}d</strong></span>
      <span class="stat-pill">Avg Period: <strong>${model.avgPeriodLength}d</strong></span>
    `;
    if (model.lateDays > 0 && !model.hasOngoingOpenPeriod) {
      pillsHtml += `<span class="stat-pill late-pill">${model.lateDays}d late · cycles vary naturally</span>`;
    } else if (model.predictedNextStart && !model.hasOngoingOpenPeriod) {
      pillsHtml += `<span class="stat-pill">Next Est.: <strong>${escapeHtml(formatPrettyDate(model.predictedNextStart, false))}</strong></span>`;
    }
    statsEl.innerHTML = pillsHtml;

    // Phase card
    const phaseCard = document.getElementById('homePhaseCard');
    if (!model.currentPhase) {
      phaseCard.innerHTML = `
        <div class="card-header">
          <div>
            <h2 class="card-title">Personalized Phase Guidance</h2>
            <p class="card-subtitle">Log your latest period start date on Home or Calendar to see your current phase, fertile window, and daily tips.</p>
          </div>
        </div>
      `;
    } else {
      const info = PHASE_INFO[model.currentPhase];
      phaseCard.innerHTML = `
        <div class="card-header">
          <div>
            <span class="phase-badge ${info.badgeClass}">${escapeHtml(model.currentPhase)} Phase</span>
            <p class="card-subtitle">${escapeHtml(info.summary)}</p>
          </div>
        </div>
        <div class="phase-tips-grid">
          <div class="tip-box">
            <span class="tip-box-label">Self-Care Tip</span>
            <p>${escapeHtml(info.selfCare)}</p>
          </div>
          <div class="tip-box">
            <span class="tip-box-label">Food &amp; Hydration</span>
            <p>${escapeHtml(info.food)}</p>
          </div>
        </div>
      `;
    }

    // Today's snapshot card
    const todayStr = model.todayStr;
    const todayLog = state.dailyLogs[todayStr];
    const takenCount = (state.medLogs[todayStr] || []).length;
    const snapshotEl = document.getElementById('homeTodaySnapshot');

    const tags = [];
    if (todayLog) {
      if (todayLog.flow) tags.push(`<span class="mini-pill">Flow: ${escapeHtml(todayLog.flow)}</span>`);
      todayLog.moods.forEach((m) => tags.push(`<span class="mini-pill neutral">${escapeHtml(m)}</span>`));
      todayLog.symptoms.forEach((s) => tags.push(`<span class="mini-pill neutral">${escapeHtml(s)}</span>`));
      if (todayLog.water > 0) tags.push(`<span class="mini-pill fertile">Water: ${todayLog.water} glasses</span>`);
      if (todayLog.sleep) tags.push(`<span class="mini-pill neutral">Sleep: ${todayLog.sleep}h</span>`);
      if (todayLog.energy) tags.push(`<span class="mini-pill neutral">Energy: ${escapeHtml(todayLog.energy)}</span>`);
    }
    if (state.meds.length > 0) {
      tags.push(`<span class="mini-pill fertile">Pills: ${takenCount}/${state.meds.length} taken</span>`);
    }

    snapshotEl.innerHTML = `
      <div class="card-header">
        <div>
          <h2 class="card-title">Today’s Wellness Log</h2>
          <p class="card-subtitle">${escapeHtml(formatPrettyDate(todayStr))}</p>
        </div>
        <button type="button" class="btn btn-soft btn-xs" id="snapshotEditTodayBtn">${todayLog ? 'Edit' : '+ Log'}</button>
      </div>
      ${tags.length ? `<div class="snapshot-tags">${tags.join('')}</div>` : '<p class="muted-note">No symptoms, flow, or wellness items logged yet today.</p>'}
      ${todayLog && todayLog.note ? `<p class="muted-note">“${escapeHtml(todayLog.note)}”</p>` : ''}
    `;

    const editBtn = document.getElementById('snapshotEditTodayBtn');
    if (editBtn) editBtn.addEventListener('click', () => openDailyLog(todayStr));
  }

  function renderPregnancyHome() {
    const preg = computePregnancyModel();
    renderPregnancyRing(preg);

    const metaGrid = document.getElementById('pregnancyStatsGrid');
    const babyCard = document.getElementById('babySizeCard');

    if (!preg.configured) {
      metaGrid.innerHTML = `
        <div class="preg-meta-box"><span class="preg-meta-label">Due Date</span><span class="preg-meta-val">Not set</span></div>
        <div class="preg-meta-box"><span class="preg-meta-label">Trimester</span><span class="preg-meta-val">—</span></div>
        <div class="preg-meta-box"><span class="preg-meta-label">Days Left</span><span class="preg-meta-val">—</span></div>
      `;
      babyCard.innerHTML = `
        <div class="card-header">
          <div>
            <h2 class="card-title">Set Your Pregnancy Dates</h2>
            <p class="card-subtitle">Go to Settings to enter your Last Period Date (LMP) or Estimated Due Date.</p>
          </div>
          <button type="button" class="btn btn-soft btn-sm" id="pregGoSettingsBtn">Open Settings</button>
        </div>
      `;
      const goBtn = document.getElementById('pregGoSettingsBtn');
      if (goBtn) goBtn.addEventListener('click', () => switchTab('settings'));
    } else {
      const remLabel = preg.daysRemaining >= 0
        ? `${preg.daysRemaining} days`
        : `${Math.abs(preg.daysRemaining)}d past`;
      metaGrid.innerHTML = `
        <div class="preg-meta-box"><span class="preg-meta-label">Est. Due Date</span><span class="preg-meta-val">${escapeHtml(formatPrettyDate(preg.dueDate, false))}</span></div>
        <div class="preg-meta-box"><span class="preg-meta-label">Trimester</span><span class="preg-meta-val">${escapeHtml(preg.trimester.replace(' Trimester', ''))}</span></div>
        <div class="preg-meta-box"><span class="preg-meta-label">Countdown</span><span class="preg-meta-val">${escapeHtml(remLabel)}</span></div>
      `;
      babyCard.innerHTML = `
        <div class="baby-size-row">
          <div class="baby-size-badge" aria-hidden="true">${preg.baby.icon}</div>
          <div>
            <h2 class="card-title">Baby Size: ${escapeHtml(preg.baby.item)}</h2>
            <p class="card-subtitle">Week ${preg.weeks} · Est. length ${escapeHtml(preg.baby.size)}</p>
            <p class="muted-note">${escapeHtml(preg.baby.note)}</p>
          </div>
        </div>
      `;
    }

    renderKickHistory();
    renderAppointments();
  }

  function formatDurationMMSS(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${pad2(m)}:${pad2(s)}`;
  }

  function renderKickHistory() {
    document.getElementById('kickCountValue').textContent = String(kickTimer.count);
    document.getElementById('kickTimerDisplay').textContent = formatDurationMMSS(kickTimer.elapsedSec);
    document.getElementById('saveKickSessionBtn').disabled = kickTimer.count === 0;
    document.getElementById('resetKickSessionBtn').disabled = kickTimer.count === 0 && !kickTimer.active;

    const listEl = document.getElementById('kickHistoryList');
    const sessions = state.pregnancyData.kickSessions;
    if (!sessions.length) {
      listEl.innerHTML = '<p class="empty-state">No kick sessions saved yet.</p>';
      return;
    }

    listEl.innerHTML = sessions.slice(0, 8).map((s) => `
      <div class="list-item-row">
        <div>
          <strong>${s.count} kick${s.count === 1 ? '' : 's'}</strong> in ${formatDurationMMSS(s.durationSec)}
          <div class="card-subtitle">${escapeHtml(formatPrettyDate(s.date, false))}${s.startTime ? ` · ${escapeHtml(s.startTime)}` : ''}</div>
        </div>
        <button type="button" class="icon-btn icon-btn-xs" data-del-kick="${escapeHtml(s.id)}" aria-label="Delete kick session">
          <svg class="icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>
      </div>
    `).join('');
  }

  function renderAppointments() {
    const listEl = document.getElementById('appointmentsList');
    const appts = [...state.pregnancyData.appointments].sort((a, b) => a.date.localeCompare(b.date));
    if (!appts.length) {
      listEl.innerHTML = '<p class="empty-state">No appointments added yet.</p>';
      return;
    }

    listEl.innerHTML = appts.map((a) => `
      <div class="list-item-row">
        <label class="appt-item-left ${a.done ? 'done' : ''}">
          <input type="checkbox" data-toggle-appt="${escapeHtml(a.id)}" ${a.done ? 'checked' : ''}>
          <span class="appt-item-text">
            <strong>${escapeHtml(a.title)}</strong>
            <small>${escapeHtml(formatPrettyDate(a.date))}${a.notes ? ` · ${escapeHtml(a.notes)}` : ''}</small>
          </span>
        </label>
        <button type="button" class="icon-btn icon-btn-xs" data-del-appt="${escapeHtml(a.id)}" aria-label="Delete appointment">
          <svg class="icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>
      </div>
    `).join('');
  }

  /* -------------------- Render Calendar Tab -------------------- */
  function renderCalendar(model) {
    const titleEl = document.getElementById('calMonthTitle');
    const gridEl = document.getElementById('calendarGrid');
    const monthDate = new Date(calYear, calMonth, 1);
    titleEl.textContent = monthDate.toLocaleDateString(undefined, { month: 'long', year: 'numeric' });

    const firstWeekday = monthDate.getDay();
    const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
    const totalCells = Math.ceil((firstWeekday + daysInMonth) / 7) * 7;
    const gridStartDate = new Date(calYear, calMonth, 1 - firstWeekday);

    const { periodDays, predictedPeriodDays, fertileDays, ovulationDays, pmsDays } = model.calendarSets;
    const todayStr = model.todayStr;
    const preg = state.settings.mode === 'pregnancy' ? computePregnancyModel() : null;

    let cellsHtml = '';
    for (let i = 0; i < totalCells; i += 1) {
      const cellDate = new Date(gridStartDate.getFullYear(), gridStartDate.getMonth(), gridStartDate.getDate() + i);
      const dateStr = formatDateStr(cellDate);
      const isOutside = cellDate.getMonth() !== calMonth;
      const isToday = dateStr === todayStr;
      const isSelected = dateStr === selectedCalDate;

      let stateClass = '';
      if (state.settings.mode === 'cycle') {
        if (periodDays.has(dateStr)) stateClass = 'state-period';
        else if (predictedPeriodDays.has(dateStr)) stateClass = 'state-predicted';
        else if (fertileDays.has(dateStr) || ovulationDays.has(dateStr)) stateClass = 'state-fertile';
        else if (pmsDays.has(dateStr)) stateClass = 'state-pms';
      } else if (preg && preg.configured && (dateStr === preg.dueDate || dateStr === preg.lmpDate)) {
        stateClass = 'state-fertile';
      }

      const hasLog = Boolean(state.dailyLogs[dateStr]);
      const hasMed = Boolean((state.medLogs[dateStr] || []).length);
      const isOvulation = state.settings.mode === 'cycle' && ovulationDays.has(dateStr);

      let markers = '';
      if (isOvulation) markers += '<span class="cal-star" title="Estimated ovulation">★</span>';
      if (hasLog) markers += '<span class="cal-dot dot-log" title="Daily entry logged"></span>';
      if (hasMed) markers += '<span class="cal-dot dot-pill" title="Pill/supplement taken"></span>';

      cellsHtml += `
        <button type="button"
          class="cal-cell ${isOutside ? 'outside' : ''} ${isToday ? 'is-today' : ''} ${isSelected ? 'is-selected' : ''} ${stateClass}"
          data-cal-date="${dateStr}"
          aria-label="${escapeHtml(formatFullDayLabel(dateStr))}">
          <span class="cal-day-num">${cellDate.getDate()}</span>
          <span class="cal-marker-row">${markers}</span>
        </button>
      `;
    }

    gridEl.innerHTML = cellsHtml;
    renderCalendarDaySummary(model);
  }

  function renderCalendarDaySummary(model) {
    const card = document.getElementById('calendarQuickDayCard');
    const dateStr = selectedCalDate;
    const log = state.dailyLogs[dateStr];
    const medIds = state.medLogs[dateStr] || [];
    const { periodDays, predictedPeriodDays, fertileDays, ovulationDays, pmsDays } = model.calendarSets;

    const statusTags = [];
    if (periodDays.has(dateStr)) statusTags.push('<span class="mini-pill">Logged Period</span>');
    else if (predictedPeriodDays.has(dateStr)) statusTags.push('<span class="mini-pill">Predicted Period</span>');
    if (ovulationDays.has(dateStr)) statusTags.push('<span class="mini-pill fertile">★ Est. Ovulation</span>');
    else if (fertileDays.has(dateStr)) statusTags.push('<span class="mini-pill fertile">Fertile Window</span>');
    if (pmsDays.has(dateStr)) statusTags.push('<span class="mini-pill pms">PMS Window</span>');

    if (log) {
      if (log.flow) statusTags.push(`<span class="mini-pill">Flow: ${escapeHtml(log.flow)}</span>`);
      log.moods.forEach((m) => statusTags.push(`<span class="mini-pill neutral">${escapeHtml(m)}</span>`));
      log.symptoms.forEach((s) => statusTags.push(`<span class="mini-pill neutral">${escapeHtml(s)}</span>`));
    }
    if (medIds.length) {
      statusTags.push(`<span class="mini-pill fertile">${medIds.length} Pill/Supplement logged</span>`);
    }

    card.innerHTML = `
      <div class="card-header">
        <div>
          <h3 class="card-title">${escapeHtml(formatFullDayLabel(dateStr))}</h3>
          <p class="card-subtitle">Tap any calendar date to log flow, moods, symptoms, or notes</p>
        </div>
        <button type="button" class="btn btn-primary btn-sm" id="calOpenLogBtn">${log ? 'Edit Log' : '+ Log Day'}</button>
      </div>
      ${statusTags.length ? `<div class="snapshot-tags">${statusTags.join('')}</div>` : '<p class="muted-note">Nothing logged for this date.</p>'}
    `;

    const btn = document.getElementById('calOpenLogBtn');
    if (btn) btn.addEventListener('click', () => openDailyLog(dateStr));
  }

  /* -------------------- Render Insights Tab -------------------- */
  function renderInsights(model) {
    // Prediction summary
    const predEl = document.getElementById('insightsPredictionSummary');
    const sourceLabel = model.predictionSource === 'cycles'
      ? `Rolling average of your last ${model.completedIntervalsCount} cycle${model.completedIntervalsCount > 1 ? 's' : ''}`
      : `Your configured ${model.avgCycleLength}-day default (auto-refines after 2+ period starts)`;

    predEl.innerHTML = `
      <div class="card-header">
        <div>
          <h2 class="card-title">Smart Cycle Forecast</h2>
          <p class="card-subtitle">${escapeHtml(sourceLabel)}</p>
        </div>
      </div>
      <div class="doctor-kpi-grid">
        <div class="doctor-kpi"><span>Avg Cycle</span><strong>${model.avgCycleLength} days</strong></div>
        <div class="doctor-kpi"><span>Avg Period</span><strong>${model.avgPeriodLength} days</strong></div>
        <div class="doctor-kpi"><span>Next Period</span><strong>${model.predictedNextStart ? escapeHtml(formatPrettyDate(model.predictedNextStart, false)) : '—'}</strong></div>
      </div>
    `;

    renderCycleTrendChart(model);
    renderTopPatternsCharts();
    renderCycleHistoryList(model);
    renderDoctorSummary(model);
  }

  function renderCycleTrendChart(model) {
    const container = document.getElementById('cycleTrendChart');
    const completed = model.historyRows.filter((r) => r.cycleLength !== null && r.cycleLength >= 15 && r.cycleLength <= 90).slice(-8);

    if (completed.length === 0) {
      container.innerHTML = '<p class="empty-state">Log at least 2 period start dates to view your cycle length trend chart.</p>';
      return;
    }

    const w = 420;
    const h = 190;
    const padL = 34;
    const padR = 14;
    const padT = 22;
    const padB = 34;
    const plotW = w - padL - padR;
    const plotH = h - padT - padB;

    const maxLen = Math.max(36, model.avgCycleLength + 6, ...completed.map((c) => c.cycleLength + 4));
    const minLen = Math.max(10, Math.min(18, ...completed.map((c) => c.cycleLength - 4)));
    const span = Math.max(10, maxLen - minLen);

    const yForVal = (val) => padT + plotH - ((val - minLen) / span) * plotH;
    const avgY = yForVal(model.avgCycleLength);
    const slotW = plotW / completed.length;
    const barW = Math.min(34, Math.max(16, slotW * 0.56));

    let barsSvg = '';
    let linePts = [];

    completed.forEach((c, idx) => {
      const cx = padL + slotW * idx + slotW / 2;
      const barTop = yForVal(c.cycleLength);
      const barH = Math.max(6, padT + plotH - barTop);
      linePts.push(`${cx.toFixed(1)},${barTop.toFixed(1)}`);

      const labelDate = formatPrettyDate(c.startDate, false);
      barsSvg += `
        <rect x="${(cx - barW / 2).toFixed(1)}" y="${barTop.toFixed(1)}" width="${barW.toFixed(1)}" height="${barH.toFixed(1)}" rx="6" fill="var(--accent-soft-2)" />
        <text x="${cx.toFixed(1)}" y="${(barTop - 6).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text-primary)">${c.cycleLength}d</text>
        <text x="${cx.toFixed(1)}" y="${h - 10}" text-anchor="middle" font-size="10" fill="var(--text-muted)">${escapeHtml(labelDate)}</text>
      `;
    });

    const polyLine = completed.length > 1
      ? `<polyline points="${linePts.join(' ')}" fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />`
      : '';

    const dots = linePts.map((pt) => {
      const [px, py] = pt.split(',');
      return `<circle cx="${px}" cy="${py}" r="4" fill="var(--accent)" stroke="var(--bg-card)" stroke-width="2" />`;
    }).join('');

    container.innerHTML = `
      <svg class="chart-svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="Cycle length trend chart">
        <line x1="${padL}" y1="${padT + plotH}" x2="${w - padR}" y2="${padT + plotH}" stroke="var(--border-strong)" stroke-width="1" />
        <line x1="${padL}" y1="${avgY.toFixed(1)}" x2="${w - padR}" y2="${avgY.toFixed(1)}" stroke="var(--fertile-ring)" stroke-width="1.5" stroke-dasharray="5 4" />
        <text x="2" y="${(avgY + 4).toFixed(1)}" font-size="10" font-weight="700" fill="var(--fertile-fg)">${model.avgCycleLength}d</text>
        ${barsSvg}
        ${polyLine}
        ${dots}
      </svg>
    `;
  }

  function renderHorizontalBarSvg(items, emptyText, colorVar) {
    if (!items.length) return `<p class="empty-state">${escapeHtml(emptyText)}</p>`;

    const rowH = 30;
    const h = items.length * rowH + 8;
    const w = 260;
    const maxCount = Math.max(...items.map((i) => i.count), 1);

    const rowsSvg = items.map((item, idx) => {
      const y = idx * rowH + 4;
      const barMaxW = 128;
      const barW = Math.max(10, (item.count / maxCount) * barMaxW);
      return `
        <text x="0" y="${y + 15}" font-size="11.5" font-weight="600" fill="var(--text-primary)">${escapeHtml(item.name.slice(0, 16))}</text>
        <rect x="108" y="${y + 5}" width="${barMaxW}" height="12" rx="6" fill="var(--bg-muted)" />
        <rect x="108" y="${y + 5}" width="${barW.toFixed(1)}" height="12" rx="6" fill="${colorVar}" />
        <text x="${108 + barMaxW + 8}" y="${y + 15}" font-size="11" font-weight="700" fill="var(--text-secondary)">${item.count}</text>
      `;
    }).join('');

    return `<svg class="chart-svg" viewBox="0 0 ${w} ${h}" role="img">${rowsSvg}</svg>`;
  }

  function getTopFrequencies(field, limit = 5) {
    const counts = new Map();
    Object.values(state.dailyLogs).forEach((log) => {
      if (!log || !Array.isArray(log[field])) return;
      log[field].forEach((val) => {
        counts.set(val, (counts.get(val) || 0) + 1);
      });
    });
    return Array.from(counts.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name))
      .slice(0, limit);
  }

  function renderTopPatternsCharts() {
    const topSymptoms = getTopFrequencies('symptoms', 5);
    const topMoods = getTopFrequencies('moods', 5);

    document.getElementById('topPatternsCharts').innerHTML = `
      <div class="chart-subblock">
        <h3>Top Symptoms</h3>
        ${renderHorizontalBarSvg(topSymptoms, 'No symptoms logged yet.', 'var(--accent)')}
      </div>
      <div class="chart-subblock">
        <h3>Top Moods</h3>
        ${renderHorizontalBarSvg(topMoods, 'No moods logged yet.', 'var(--fertile-ring)')}
      </div>
    `;
  }

  function renderCycleHistoryList(model) {
    const listEl = document.getElementById('cycleHistoryList');
    if (!model.historyRows.length) {
      listEl.innerHTML = '<p class="empty-state">No cycles logged yet. Tap Period Started on Home or + Add Cycle above.</p>';
      return;
    }

    const rowsDesc = [...model.historyRows].reverse();
    listEl.innerHTML = rowsDesc.map((row) => {
      const endText = row.endDate ? formatPrettyDate(row.endDate) : 'Ongoing';
      const durText = row.duration ? `${row.duration}d period` : 'Period ongoing';
      const lenText = row.cycleLength !== null ? `${row.cycleLength}d cycle` : 'Current cycle';
      const regBadge = row.regularity
        ? `<span class="reg-badge reg-${row.regularity.toLowerCase()}">${row.regularity}</span>`
        : '';

      return `
        <div class="cycle-row">
          <div class="cycle-row-main">
            <div class="cycle-row-dates">${escapeHtml(formatPrettyDate(row.startDate))} – ${escapeHtml(endText)}</div>
            <div class="cycle-row-meta">
              <span>${escapeHtml(durText)}</span>
              <span>·</span>
              <span>${escapeHtml(lenText)}</span>
              ${regBadge}
            </div>
          </div>
          <div class="cycle-row-actions">
            <button type="button" class="btn btn-xs btn-ghost" data-edit-cycle="${escapeHtml(row.id)}">Edit</button>
            <button type="button" class="btn btn-xs btn-danger" data-del-cycle="${escapeHtml(row.id)}">Delete</button>
          </div>
        </div>
      `;
    }).join('');
  }

  function renderDoctorSummary(model) {
    const el = document.getElementById('doctorSummaryContent');
    const recentCycles = [...model.historyRows].slice(-6).reverse();

    const flowCounts = { spotting: 0, light: 0, medium: 0, heavy: 0 };
    Object.values(state.dailyLogs).forEach((log) => {
      if (log && log.flow && Object.prototype.hasOwnProperty.call(flowCounts, log.flow)) {
        flowCounts[log.flow] += 1;
      }
    });
    const flowEntries = Object.entries(flowCounts).filter(([, v]) => v > 0);
    const flowPattern = flowEntries.length
      ? flowEntries.map(([k, v]) => `${k[0].toUpperCase() + k.slice(1)}: ${v}d`).join(' · ')
      : 'No flow intensity logged yet';

    const topSym = getTopFrequencies('symptoms', 5).map((s) => `${s.name} (${s.count})`).join(', ') || 'None logged';
    const topMood = getTopFrequencies('moods', 5).map((m) => `${m.name} (${m.count})`).join(', ') || 'None logged';

    const tableRows = recentCycles.length
      ? recentCycles.map((r) => `
          <tr>
            <td>${escapeHtml(formatPrettyDate(r.startDate))}</td>
            <td>${r.endDate ? escapeHtml(formatPrettyDate(r.endDate)) : 'Ongoing'}</td>
            <td>${r.duration ? `${r.duration}d` : '—'}</td>
            <td>${r.cycleLength ? `${r.cycleLength}d` : 'Current'}</td>
          </tr>
        `).join('')
      : '<tr><td colspan="4">No logged cycles available yet.</td></tr>';

    el.innerHTML = `
      <div class="doctor-kpi-grid">
        <div class="doctor-kpi"><span>Avg Cycle Length</span><strong>${model.avgCycleLength} days</strong></div>
        <div class="doctor-kpi"><span>Avg Period Length</span><strong>${model.avgPeriodLength} days</strong></div>
        <div class="doctor-kpi"><span>Cycles Recorded</span><strong>${model.cyclesCount}</strong></div>
      </div>
      <div>
        <strong>Recent Cycles (Last 6)</strong>
        <table class="summary-table">
          <thead>
            <tr><th>Start</th><th>End</th><th>Duration</th><th>Cycle</th></tr>
          </thead>
          <tbody>${tableRows}</tbody>
        </table>
      </div>
      <div>
        <strong>Flow Pattern:</strong> <span class="card-subtitle">${escapeHtml(flowPattern)}</span>
      </div>
      <div>
        <strong>Most Frequent Symptoms:</strong> <span class="card-subtitle">${escapeHtml(topSym)}</span>
      </div>
      <div>
        <strong>Most Frequent Moods:</strong> <span class="card-subtitle">${escapeHtml(topMood)}</span>
      </div>
      <div class="muted-note">Generated locally on ${escapeHtml(formatPrettyDate(model.todayStr))} from CycleLog on-device storage.</div>
    `;
  }

  /* -------------------- Render Care Tab -------------------- */
  function computeMedStreak(medId) {
    const todayStr = getTodayStr();
    const todayTaken = (state.medLogs[todayStr] || []).includes(medId);
    let cursor = todayTaken ? todayStr : addDays(todayStr, -1);
    let streak = 0;

    for (let i = 0; i < 365; i += 1) {
      const ids = state.medLogs[cursor] || [];
      if (ids.includes(medId)) {
        streak += 1;
        cursor = addDays(cursor, -1);
      } else {
        break;
      }
    }
    return streak;
  }

  function renderCare(model) {
    const { missedPastTime, pendingToday, takenToday } = getMissedAndPendingMeds();
    const alertBannerEl = document.getElementById('careAlertBanner');
    const careBanners = [];

    if (missedPastTime.length > 0 && state.settings.reminders.dailyPill) {
      careBanners.push({
        id: 'careMissed',
        tone: 'warn',
        text: `Missed-dose reminder: ${missedPastTime.map((m) => `${m.name} (${m.time})`).join(', ')} pending today.`,
        actionLabel: 'Mark Taken',
        actionType: 'mark_meds_taken'
      });
    } else if (state.meds.length > 0 && pendingToday.length === 0) {
      careBanners.push({
        id: 'careAllDone',
        tone: 'fertile',
        text: 'All scheduled pills & supplements taken for today.',
        actionLabel: '',
        actionType: ''
      });
    }
    renderBanners(alertBannerEl, careBanners);

    // Meds today list
    const listEl = document.getElementById('medsTodayList');
    if (!state.meds.length) {
      listEl.innerHTML = '<p class="empty-state">No pills or supplements added yet. Use the form or quick chips above.</p>';
    } else {
      listEl.innerHTML = state.meds.map((med) => {
        const isTaken = takenToday.has(med.id);
        const streak = computeMedStreak(med.id);
        return `
          <div class="med-row ${isTaken ? 'taken' : ''}">
            <button type="button" class="med-check-btn" data-toggle-med="${escapeHtml(med.id)}" aria-pressed="${isTaken}">
              <span class="med-circle" aria-hidden="true">
                ${isTaken ? '<svg class="icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>' : ''}
              </span>
              <span class="med-info">
                <strong>${escapeHtml(med.name)}</strong>
                <small>Preferred: ${escapeHtml(med.time)} · ${isTaken ? 'Taken today' : 'Tap to mark taken'}</small>
              </span>
            </button>
            <div class="med-right">
              <span class="streak-badge">${streak}d streak</span>
              <button type="button" class="icon-btn icon-btn-xs" data-del-med="${escapeHtml(med.id)}" aria-label="Remove item">
                <svg class="icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
            </div>
          </div>
        `;
      }).join('');
    }

    renderMonthlyAdherence();
    renderReminderToggles();
    renderSelfCareChecklist();
  }

  function renderMonthlyAdherence() {
    const panel = document.getElementById('medsAdherencePanel');
    if (!state.meds.length) {
      panel.innerHTML = '';
      return;
    }

    const now = parseLocalDate(getTodayStr());
    const year = now.getFullYear();
    const month = now.getMonth();
    const todayDay = now.getDate();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const monthName = now.toLocaleDateString(undefined, { month: 'long' });

    const earliestCreated = state.meds.reduce((min, m) => (m.createdAt && m.createdAt < min ? m.createdAt : min), getTodayStr());

    let trackedDays = 0;
    let totalExpected = 0;
    let totalTaken = 0;
    let dotsHtml = '';

    for (let d = 1; d <= daysInMonth; d += 1) {
      const dateStr = `${year}-${pad2(month + 1)}-${pad2(d)}`;
      const takenIds = state.medLogs[dateStr] || [];
      const activeMedsCount = state.meds.filter((m) => !m.createdAt || m.createdAt <= dateStr).length;

      let dotClass = '';
      if (d > todayDay) {
        dotClass = 'future';
      } else if (dateStr < earliestCreated && takenIds.length === 0) {
        dotClass = '';
      } else if (activeMedsCount > 0) {
        trackedDays += 1;
        totalExpected += activeMedsCount;
        const count = Math.min(activeMedsCount, takenIds.length);
        totalTaken += count;
        if (count >= activeMedsCount) dotClass = 'full';
        else if (count > 0) dotClass = 'partial';
        else dotClass = 'missed';
      }

      dotsHtml += `<span class="adh-dot ${dotClass}" title="${escapeHtml(formatPrettyDate(dateStr, false))}">${d}</span>`;
    }

    const pct = totalExpected > 0 ? Math.round((totalTaken / totalExpected) * 100) : 0;

    panel.innerHTML = `
      <div class="adherence-head">
        <strong>${escapeHtml(monthName)} Adherence</strong>
        <span class="mini-pill fertile">${trackedDays > 0 ? `${pct}%` : 'Starting today'}</span>
      </div>
      <div class="adherence-dots">${dotsHtml}</div>
    `;
  }

  function renderReminderToggles() {
    const rem = state.settings.reminders;
    document.getElementById('remPeriodToggle').checked = rem.periodDue;
    document.getElementById('remPmsToggle').checked = rem.pms;
    document.getElementById('remOvulationToggle').checked = rem.ovulation;
    document.getElementById('remPillToggle').checked = rem.dailyPill;
    document.getElementById('remBrowserNotifToggle').checked = rem.browserNotif;

    const statusEl = document.getElementById('browserNotifStatus');
    if (!('Notification' in window)) {
      statusEl.textContent = 'Browser Notifications unavailable in this view — use .ics below';
    } else if (Notification.permission === 'denied') {
      statusEl.textContent = 'Permission blocked in browser settings — use .ics below';
    } else if (rem.browserNotif && Notification.permission === 'granted') {
      statusEl.textContent = 'Active while app is open (plus use .ics for offline OS alerts)';
    } else {
      statusEl.textContent = 'Optional alerts while app is active';
    }
  }

  function renderSelfCareChecklist() {
    const todayStr = getTodayStr();
    const doneSet = new Set(state.selfCareLogs[todayStr] || []);
    document.getElementById('selfCareChecklist').innerHTML = SELF_CARE_ITEMS.map((item) => `
      <label class="selfcare-item">
        <input type="checkbox" data-selfcare-id="${item.id}" ${doneSet.has(item.id) ? 'checked' : ''}>
        <span class="selfcare-text">
          <strong>${escapeHtml(item.title)}</strong>
          <small>${escapeHtml(item.tip)}</small>
        </span>
      </label>
    `).join('');
  }

  /* -------------------- Render Settings Tab -------------------- */
  function renderSettings() {
    const s = state.settings;
    document.getElementById('modeCycleBtn').classList.toggle('active', s.mode === 'cycle');
    document.getElementById('modePregnancyBtn').classList.toggle('active', s.mode === 'pregnancy');
    document.getElementById('pregnancyConfigFields').hidden = s.mode !== 'pregnancy';

    document.getElementById('pregLmpInput').value = s.pregnancy.lmpDate || '';
    document.getElementById('pregDueInput').value = s.pregnancy.dueDate || '';
    document.getElementById('defaultCycleLenInput').value = String(s.defaultCycleLength);
    document.getElementById('defaultPeriodLenInput').value = String(s.defaultPeriodLength);
    document.getElementById('discreetModeToggle').checked = s.discreetMode;

    document.querySelectorAll('[data-theme-choice]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.themeChoice === s.theme);
    });
    document.querySelectorAll('[data-accent-choice]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.accentChoice === s.accent);
    });

    const hasPin = Boolean(s.pinHash);
    document.getElementById('pinStatusText').textContent = hasPin
      ? 'Enabled — 4-digit PIN required on launch'
      : 'Disabled — app opens immediately';
    document.getElementById('setupPinBtn').hidden = hasPin;
    document.getElementById('changePinBtn').hidden = !hasPin;
    document.getElementById('disablePinBtn').hidden = !hasPin;
  }

  /* -------------------- Master Render -------------------- */
  function renderAll() {
    applyAppearance();
    const model = computeCycleModel();
    renderHome(model);
    renderCalendar(model);
    renderInsights(model);
    renderCare(model);
    renderSettings();
  }

  function switchTab(tabName) {
    activeTab = tabName;
    document.querySelectorAll('.tab-view').forEach((sec) => {
      const match = sec.id === `view-${tabName}`;
      sec.hidden = !match;
      sec.classList.toggle('active', match);
    });
    document.querySelectorAll('.nav-tab').forEach((btn) => {
      const match = btn.dataset.tab === tabName;
      btn.classList.toggle('active', match);
      btn.setAttribute('aria-selected', match ? 'true' : 'false');
    });
    document.getElementById('appMain').scrollTop = 0;
  }

  /* -------------------- Daily Log Bottom Sheet -------------------- */
  function openDailyLog(dateStr) {
    draftLogDate = dateStr;
    const existing = state.dailyLogs[dateStr];
    draftLog = existing
      ? {
          flow: existing.flow || '',
          moods: [...existing.moods],
          symptoms: [...existing.symptoms],
          water: existing.water || 0,
          sleep: existing.sleep === '' ? '' : existing.sleep,
          energy: existing.energy || '',
          activity: existing.activity || '',
          mucus: existing.mucus || '',
          intimacy: Boolean(existing.intimacy),
          bbt: existing.bbt === '' ? '' : existing.bbt,
          note: existing.note || ''
        }
      : {
          flow: '',
          moods: [],
          symptoms: [],
          water: 0,
          sleep: '',
          energy: '',
          activity: '',
          mucus: '',
          intimacy: false,
          bbt: '',
          note: ''
        };

    syncDailyLogSheetUI();
    document.getElementById('toastContainer').innerHTML = '';
    document.getElementById('dailyLogModal').hidden = false;
  }

  function syncDailyLogSheetUI() {
    const model = computeCycleModel();
    document.getElementById('dailyLogDateSubtitle').textContent = formatFullDayLabel(draftLogDate);
    const isPeriodDay = model.calendarSets.periodDays.has(draftLogDate);
    document.getElementById('logPeriodStatusBadge').hidden = !isPeriodDay;

    document.querySelectorAll('#flowOptionsGroup [data-flow]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.flow === draftLog.flow);
    });
    document.querySelectorAll('#moodOptionsGroup [data-mood]').forEach((btn) => {
      btn.classList.toggle('active', draftLog.moods.includes(btn.dataset.mood));
    });
    document.querySelectorAll('#symptomOptionsGroup [data-symptom]').forEach((btn) => {
      btn.classList.toggle('active', draftLog.symptoms.includes(btn.dataset.symptom));
    });
    document.getElementById('waterValueDisplay').textContent = String(draftLog.water);
    document.getElementById('sleepHoursInput').value = draftLog.sleep === '' ? '' : String(draftLog.sleep);
    document.querySelectorAll('#energyOptionsGroup [data-energy]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.energy === draftLog.energy);
    });
    document.querySelectorAll('#activityOptionsGroup [data-activity]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.activity === draftLog.activity);
    });
    document.querySelectorAll('#mucusOptionsGroup [data-mucus]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.mucus === draftLog.mucus);
    });
    document.getElementById('intimacyToggle').checked = draftLog.intimacy;
    document.getElementById('bbtInput').value = draftLog.bbt === '' ? '' : String(draftLog.bbt);
    document.getElementById('personalNoteInput').value = draftLog.note;
  }

  function closeDailyLog() {
    document.getElementById('dailyLogModal').hidden = true;
  }

  function saveDailyLogFromDraft() {
    const sleepRaw = document.getElementById('sleepHoursInput').value.trim();
    draftLog.sleep = sleepRaw === '' ? '' : sleepRaw;
    draftLog.intimacy = document.getElementById('intimacyToggle').checked;
    const bbtRaw = document.getElementById('bbtInput').value.trim();
    draftLog.bbt = bbtRaw === '' ? '' : bbtRaw;
    draftLog.note = document.getElementById('personalNoteInput').value;

    const clean = sanitizeLogEntry(draftLog);
    if (clean) {
      state.dailyLogs[draftLogDate] = clean;
      syncCycleWithFlow(draftLogDate, clean.flow);
    } else {
      delete state.dailyLogs[draftLogDate];
      syncCycleWithFlow(draftLogDate, '');
    }

    selectedCalDate = draftLogDate;
    saveState();
    closeDailyLog();
    renderAll();
    showToast(`Saved log for ${formatPrettyDate(draftLogDate, false)}.`);
  }

  /* -------------------- .ics Calendar Export -------------------- */
  function escapeIcsText(str) {
    return String(str ?? '')
      .replace(/\\/g, '\\\\')
      .replace(/;/g, '\\;')
      .replace(/,/g, '\\,')
      .replace(/\n/g, '\\n');
  }

  function toIcsDate(dateStr) {
    return dateStr.replace(/-/g, '');
  }

  function toIcsUtcStamp() {
    const d = new Date();
    return `${d.getUTCFullYear()}${pad2(d.getUTCMonth() + 1)}${pad2(d.getUTCDate())}T${pad2(d.getUTCHours())}${pad2(d.getUTCMinutes())}${pad2(d.getUTCSeconds())}Z`;
  }

  function downloadFile(filename, content, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function exportNextPeriodIcs() {
    const model = computeCycleModel();
    const targetStart = model.predictedNextStart || addDays(getTodayStr(), model.avgCycleLength);
    const targetEnd = addDays(targetStart, 1);
    const discreet = state.settings.discreetMode;
    const summary = discreet ? 'Wellness Cycle Check-In' : 'CycleLog: Predicted Period Start';
    const desc = discreet
      ? 'Estimated cycle date reminder from Personal Wellness Log.'
      : 'Estimated period start date from CycleLog (not medical advice).';

    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//CycleLog//Offline PWA//EN',
      'CALSCALE:GREGORIAN',
      'BEGIN:VEVENT',
      `UID:${uid('period')}@cyclelog.local`,
      `DTSTAMP:${toIcsUtcStamp()}`,
      `DTSTART;VALUE=DATE:${toIcsDate(targetStart)}`,
      `DTEND;VALUE=DATE:${toIcsDate(targetEnd)}`,
      `SUMMARY:${escapeIcsText(summary)}`,
      `DESCRIPTION:${escapeIcsText(desc)}`,
      'BEGIN:VALARM',
      'ACTION:DISPLAY',
      `DESCRIPTION:${escapeIcsText(summary)}`,
      'TRIGGER:-P2D',
      'END:VALARM',
      'BEGIN:VALARM',
      'ACTION:DISPLAY',
      `DESCRIPTION:${escapeIcsText(summary)}`,
      'TRIGGER:-PT0M',
      'END:VALARM',
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');

    downloadFile(`cyclelog-next-period-${targetStart}.ics`, ics, 'text/calendar;charset=utf-8');
    showToast(`Downloaded calendar reminder for ${formatPrettyDate(targetStart, false)}.`);
  }

  function exportDailyPillIcs() {
    const firstMed = state.meds[0];
    const timeStr = (firstMed && firstMed.time) ? firstMed.time : '09:00';
    const [hh, mm] = timeStr.split(':');
    const todayStr = getTodayStr();
    const discreet = state.settings.discreetMode;
    const namesList = state.meds.length ? state.meds.map((m) => m.name).join(', ') : 'Daily Pill / Supplement';
    const summary = discreet ? 'Daily Wellness Check' : `CycleLog: ${namesList}`;

    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//CycleLog//Offline PWA//EN',
      'CALSCALE:GREGORIAN',
      'BEGIN:VEVENT',
      `UID:${uid('pill')}@cyclelog.local`,
      `DTSTAMP:${toIcsUtcStamp()}`,
      `DTSTART:${toIcsDate(todayStr)}T${hh}${mm}00`,
      'DURATION:PT15M',
      'RRULE:FREQ=DAILY',
      `SUMMARY:${escapeIcsText(summary)}`,
      `DESCRIPTION:${escapeIcsText(discreet ? 'Scheduled daily wellness item.' : `Reminder to log: ${namesList}`)}`,
      'BEGIN:VALARM',
      'ACTION:DISPLAY',
      `DESCRIPTION:${escapeIcsText(summary)}`,
      'TRIGGER:-PT0M',
      'END:VALARM',
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');

    downloadFile('cyclelog-daily-pill-reminder.ics', ics, 'text/calendar;charset=utf-8');
    showToast(`Downloaded daily .ics reminder for ${timeStr}.`);
  }

  /* -------------------- JSON & CSV Export / Import -------------------- */
  function exportJsonBackup() {
    const exportSettings = { ...state.settings, pinHash: null };
    const payload = {
      app: 'CycleLog',
      version: 1,
      exportedAt: new Date().toISOString(),
      data: {
        settings: exportSettings,
        cycles: state.cycles,
        dailyLogs: state.dailyLogs,
        meds: state.meds,
        medLogs: state.medLogs,
        selfCareLogs: state.selfCareLogs,
        pregnancyData: state.pregnancyData
      }
    };
    downloadFile(
      `cyclelog-backup-${getTodayStr()}.json`,
      JSON.stringify(payload, null, 2),
      'application/json;charset=utf-8'
    );
    showToast('JSON backup downloaded.');
  }

  function exportCsvReport() {
    const medMap = new Map(state.meds.map((m) => [m.id, m.name]));
    const allDates = new Set([
      ...Object.keys(state.dailyLogs),
      ...Object.keys(state.medLogs),
      ...state.cycles.map((c) => c.startDate)
    ]);
    const sortedDates = Array.from(allDates).sort();
    const model = computeCycleModel();

    const rows = [
      ['Date', 'Logged Period', 'Flow', 'Moods', 'Symptoms', 'Water (glasses)', 'Sleep (hrs)', 'Energy', 'Movement', 'Discharge', 'Intimacy', 'BBT (C)', 'Pills Taken', 'Note']
    ];

    sortedDates.forEach((dateStr) => {
      const log = state.dailyLogs[dateStr] || {};
      const pills = (state.medLogs[dateStr] || []).map((id) => medMap.get(id) || id).join('; ');
      rows.push([
        dateStr,
        model.calendarSets.periodDays.has(dateStr) ? 'Yes' : 'No',
        log.flow || '',
        (log.moods || []).join('; '),
        (log.symptoms || []).join('; '),
        log.water || '',
        log.sleep || '',
        log.energy || '',
        log.activity || '',
        log.mucus || '',
        log.intimacy ? 'Yes' : '',
        log.bbt || '',
        pills,
        log.note || ''
      ]);
    });

    const csvString = '\uFEFF' + rows.map((row) => row.map(sanitizeCsvCell).join(',')).join('\r\n');
    downloadFile(`cyclelog-report-${getTodayStr()}.csv`, csvString, 'text/csv;charset=utf-8');
    showToast('CSV report exported.');
  }

  function loadSampleData() {
    const todayStr = getTodayStr();
    const sampleCycles = [
      { id: uid('cyc'), startDate: addDays(todayStr, -124), endDate: addDays(todayStr, -120) },
      { id: uid('cyc'), startDate: addDays(todayStr, -96), endDate: addDays(todayStr, -92) },
      { id: uid('cyc'), startDate: addDays(todayStr, -67), endDate: addDays(todayStr, -62) },
      { id: uid('cyc'), startDate: addDays(todayStr, -39), endDate: addDays(todayStr, -35) },
      { id: uid('cyc'), startDate: addDays(todayStr, -11), endDate: addDays(todayStr, -7) }
    ];

    const sampleLogs = {};
    sampleLogs[addDays(todayStr, -11)] = sanitizeLogEntry({
      flow: 'medium', moods: ['Tired', 'Calm'], symptoms: ['Cramps', 'Back Pain'],
      water: 6, sleep: 7.5, energy: 'Low', activity: 'Rest', note: 'Started warm tea and early rest.'
    });
    sampleLogs[addDays(todayStr, -10)] = sanitizeLogEntry({
      flow: 'heavy', moods: ['Sensitive'], symptoms: ['Cramps', 'Bloating', 'Fatigue'],
      water: 7, sleep: 8, energy: 'Low', activity: 'Rest'
    });
    sampleLogs[addDays(todayStr, -9)] = sanitizeLogEntry({
      flow: 'medium', moods: ['Calm'], symptoms: ['Headache'],
      water: 8, sleep: 7.5, energy: 'Mid', activity: 'Exercise'
    });
    sampleLogs[addDays(todayStr, -3)] = sanitizeLogEntry({
      flow: '', moods: ['Happy'], symptoms: [], water: 8, sleep: 8, energy: 'High', activity: 'Exercise', mucus: 'Watery'
    });
    sampleLogs[todayStr] = sanitizeLogEntry({
      flow: '', moods: ['Happy', 'Calm'], symptoms: ['Cravings'],
      water: 6, sleep: 7.5, energy: 'High', activity: 'Exercise', mucus: 'Egg-white', bbt: 36.55, note: 'Feeling energized.'
    });

    const med1 = { id: uid('med'), name: 'Vitamin D', time: '09:00', createdAt: addDays(todayStr, -10) };
    const med2 = { id: uid('med'), name: 'Iron Tablet', time: '08:30', createdAt: addDays(todayStr, -10) };

    state.cycles = sampleCycles;
    state.dailyLogs = sampleLogs;
    state.meds = [med1, med2];
    state.medLogs = {};
    for (let d = 1; d <= 10; d += 1) {
      state.medLogs[addDays(todayStr, -d)] = [med1.id, med2.id];
    }
    state.medLogs[todayStr] = [med1.id];

    saveState();
    renderAll();
    showToast('Sample 5-cycle wellness data loaded.');
  }

  /* -------------------- Confirmation Dialog & Toast -------------------- */
  let toastTimeout = null;
  function showToast(message) {
    const container = document.getElementById('toastContainer');
    container.innerHTML = `<div class="toast">${escapeHtml(message)}</div>`;
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      container.innerHTML = '';
    }, 2400);
  }

  function openConfirmDialog(title, message, onConfirm) {
    document.getElementById('confirmTitle').textContent = title;
    document.getElementById('confirmMessage').textContent = message;
    confirmCallback = onConfirm;
    document.getElementById('confirmModal').hidden = false;
  }

  function closeConfirmDialog() {
    document.getElementById('confirmModal').hidden = true;
    confirmCallback = null;
  }

  /* -------------------- PIN Lock & PIN Setup -------------------- */
  function showPinLockScreen() {
    pinEntryBuffer = '';
    updatePinDots();
    document.getElementById('pinErrorMsg').textContent = '';
    document.getElementById('pinLockOverlay').hidden = false;
    document.getElementById('appShell').hidden = true;
  }

  function unlockAppShell() {
    document.getElementById('pinLockOverlay').hidden = true;
    document.getElementById('appShell').hidden = false;
    renderAll();
  }

  function updatePinDots() {
    document.querySelectorAll('#pinDots .pin-dot').forEach((dot, idx) => {
      dot.classList.toggle('filled', idx < pinEntryBuffer.length);
    });
  }

  async function handlePinDigitInput(digit) {
    if (pinEntryBuffer.length >= 4) return;
    pinEntryBuffer += digit;
    updatePinDots();
    document.getElementById('pinErrorMsg').textContent = '';

    if (pinEntryBuffer.length === 4) {
      const ok = await verifyPinHash(pinEntryBuffer, state.settings.pinHash);
      if (ok) {
        pinEntryBuffer = '';
        unlockAppShell();
      } else {
        pinEntryBuffer = '';
        updatePinDots();
        document.getElementById('pinErrorMsg').textContent = 'Incorrect PIN. Please try again.';
      }
    }
  }

  function openPinSetupModal(mode) {
    pinSetupMode = mode;
    const titleEl = document.getElementById('pinSetupTitle');
    const curWrap = document.getElementById('currentPinFieldWrap');
    const newWrap = document.getElementById('newPinFieldWrap');
    const confWrap = document.getElementById('confirmPinFieldWrap');
    const saveBtn = document.getElementById('savePinSetupBtn');

    document.getElementById('currentPinInput').value = '';
    document.getElementById('newPinInput').value = '';
    document.getElementById('confirmPinInput').value = '';
    document.getElementById('pinSetupError').textContent = '';

    if (mode === 'enable') {
      titleEl.textContent = 'Enable 4-Digit PIN';
      curWrap.hidden = true;
      newWrap.hidden = false;
      confWrap.hidden = false;
      saveBtn.textContent = 'Enable PIN';
    } else if (mode === 'change') {
      titleEl.textContent = 'Change 4-Digit PIN';
      curWrap.hidden = false;
      newWrap.hidden = false;
      confWrap.hidden = false;
      saveBtn.textContent = 'Update PIN';
    } else {
      titleEl.textContent = 'Disable PIN Lock';
      curWrap.hidden = false;
      newWrap.hidden = true;
      confWrap.hidden = true;
      saveBtn.textContent = 'Disable PIN';
    }

    document.getElementById('pinSetupModal').hidden = false;
  }

  function closePinSetupModal() {
    document.getElementById('pinSetupModal').hidden = true;
  }

  /* -------------------- Edit / Add Cycle Modal -------------------- */
  function openCycleModal(cycle = null) {
    document.getElementById('cycleModalTitle').textContent = cycle ? 'Edit Cycle' : 'Add Past Cycle';
    document.getElementById('editCycleId').value = cycle ? cycle.id : '';
    document.getElementById('editCycleStart').value = cycle ? cycle.startDate : getTodayStr();
    document.getElementById('editCycleEnd').value = cycle && cycle.endDate ? cycle.endDate : '';
    document.getElementById('cycleEditModal').hidden = false;
  }

  function closeCycleModal() {
    document.getElementById('cycleEditModal').hidden = true;
  }

  /* -------------------- Browser Notifications (Optional) -------------------- */
  function checkActiveBrowserNotification() {
    if (!state.settings.reminders.browserNotif) return;
    if (!('Notification' in window) || Notification.permission !== 'granted') return;
    const model = computeCycleModel();
    const banners = getActiveBanners(model);
    if (banners.length > 0 && !sessionStorage.getItem('cyclelog_notified_session')) {
      sessionStorage.setItem('cyclelog_notified_session', '1');
      const title = state.settings.discreetMode ? 'Wellness Log' : 'CycleLog';
      try {
        new Notification(title, { body: banners[0].text, icon: './icon.png' });
      } catch {
        // Notification constructor may be restricted in some mobile WebViews; safe fallback
      }
    }
  }

  /* -------------------- Event Wiring -------------------- */
  function bindEvents() {
    // Bottom tab navigation
    document.querySelectorAll('.nav-tab').forEach((tab) => {
      tab.addEventListener('click', () => switchTab(tab.dataset.tab));
    });

    // Quick Log FAB & Home quick log
    document.getElementById('quickLogFab').addEventListener('click', () => {
      const target = activeTab === 'calendar' ? selectedCalDate : getTodayStr();
      openDailyLog(target);
    });
    document.getElementById('homeQuickLogBtn').addEventListener('click', () => openDailyLog(getTodayStr()));
    document.getElementById('periodToggleBtn').addEventListener('click', handlePeriodQuickToggle);
    document.getElementById('quickLockBtn').addEventListener('click', showPinLockScreen);

    // Banner actions (Home & Care)
    const handleBannerContainerClick = (e) => {
      const dismissBtn = e.target.closest('[data-dismiss-banner]');
      if (dismissBtn) {
        const key = dismissBtn.dataset.dismissBanner;
        const todayStr = getTodayStr();
        const list = state.dismissedBanners[todayStr] || [];
        if (!list.includes(key)) list.push(key);
        state.dismissedBanners[todayStr] = list;
        saveState();
        renderAll();
        return;
      }

      const actionBtn = e.target.closest('[data-banner-action]');
      if (!actionBtn) return;
      const action = actionBtn.dataset.bannerAction;
      if (action === 'start_period') handlePeriodQuickToggle();
      else if (action === 'go_care') switchTab('care');
      else if (action === 'go_calendar') switchTab('calendar');
      else if (action === 'mark_meds_taken') {
        const todayStr = getTodayStr();
        state.medLogs[todayStr] = state.meds.map((m) => m.id);
        saveState();
        renderAll();
        showToast('All pills/supplements marked taken today.');
      }
    };
    document.getElementById('homeBanners').addEventListener('click', handleBannerContainerClick);
    document.getElementById('careAlertBanner').addEventListener('click', handleBannerContainerClick);

    // Pregnancy Kick Counter
    document.getElementById('tapKickBtn').addEventListener('click', () => {
      if (!kickTimer.active) {
        kickTimer.active = true;
        kickTimer.startMs = Date.now();
        const now = new Date();
        kickTimer.startTimeLabel = `${pad2(now.getHours())}:${pad2(now.getMinutes())}`;
        kickTimer.intervalId = setInterval(() => {
          kickTimer.elapsedSec = Math.floor((Date.now() - kickTimer.startMs) / 1000);
          document.getElementById('kickTimerDisplay').textContent = formatDurationMMSS(kickTimer.elapsedSec);
        }, 1000);
      }
      kickTimer.count += 1;
      renderKickHistory();
    });

    document.getElementById('saveKickSessionBtn').addEventListener('click', () => {
      if (kickTimer.count === 0) return;
      clearInterval(kickTimer.intervalId);
      state.pregnancyData.kickSessions.unshift({
        id: uid('kick'),
        date: getTodayStr(),
        startTime: kickTimer.startTimeLabel,
        durationSec: kickTimer.elapsedSec,
        count: kickTimer.count
      });
      kickTimer = { active: false, startMs: 0, startTimeLabel: '', elapsedSec: 0, count: 0, intervalId: null };
      saveState();
      renderKickHistory();
      showToast('Kick session saved.');
    });

    document.getElementById('resetKickSessionBtn').addEventListener('click', () => {
      clearInterval(kickTimer.intervalId);
      kickTimer = { active: false, startMs: 0, startTimeLabel: '', elapsedSec: 0, count: 0, intervalId: null };
      renderKickHistory();
    });

    document.getElementById('kickHistoryList').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-del-kick]');
      if (!btn) return;
      state.pregnancyData.kickSessions = state.pregnancyData.kickSessions.filter((s) => s.id !== btn.dataset.delKick);
      saveState();
      renderKickHistory();
    });

    // Pregnancy Appointments
    document.getElementById('appointmentForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const date = document.getElementById('apptDateInput').value;
      const title = document.getElementById('apptTitleInput').value.trim();
      const notes = document.getElementById('apptNotesInput').value.trim();
      if (!isValidDateStr(date) || !title) return;
      state.pregnancyData.appointments.push({ id: uid('appt'), date, title, notes, done: false });
      document.getElementById('apptTitleInput').value = '';
      document.getElementById('apptNotesInput').value = '';
      saveState();
      renderAppointments();
      showToast('Appointment added.');
    });

    document.getElementById('appointmentsList').addEventListener('change', (e) => {
      const chk = e.target.closest('[data-toggle-appt]');
      if (!chk) return;
      const item = state.pregnancyData.appointments.find((a) => a.id === chk.dataset.toggleAppt);
      if (item) {
        item.done = chk.checked;
        saveState();
        renderAppointments();
      }
    });

    document.getElementById('appointmentsList').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-del-appt]');
      if (!btn) return;
      state.pregnancyData.appointments = state.pregnancyData.appointments.filter((a) => a.id !== btn.dataset.delAppt);
      saveState();
      renderAppointments();
    });

    // Calendar navigation & cell click
    document.getElementById('calPrevBtn').addEventListener('click', () => {
      calMonth -= 1;
      if (calMonth < 0) {
        calMonth = 11;
        calYear -= 1;
      }
      renderCalendar(computeCycleModel());
    });

    document.getElementById('calNextBtn').addEventListener('click', () => {
      calMonth += 1;
      if (calMonth > 11) {
        calMonth = 0;
        calYear += 1;
      }
      renderCalendar(computeCycleModel());
    });

    document.getElementById('calTodayBtn').addEventListener('click', () => {
      const now = parseLocalDate(getTodayStr());
      calYear = now.getFullYear();
      calMonth = now.getMonth();
      selectedCalDate = getTodayStr();
      renderCalendar(computeCycleModel());
    });

    document.getElementById('calendarGrid').addEventListener('click', (e) => {
      const cell = e.target.closest('[data-cal-date]');
      if (!cell) return;
      selectedCalDate = cell.dataset.calDate;
      const clickedDate = parseLocalDate(selectedCalDate);
      calYear = clickedDate.getFullYear();
      calMonth = clickedDate.getMonth();
      renderCalendar(computeCycleModel());
      openDailyLog(selectedCalDate);
    });

    // Insights & Cycle History
    document.getElementById('addPastCycleBtn').addEventListener('click', () => openCycleModal(null));
    document.getElementById('printDoctorBtn').addEventListener('click', () => window.print());

    document.getElementById('cycleHistoryList').addEventListener('click', (e) => {
      const editBtn = e.target.closest('[data-edit-cycle]');
      if (editBtn) {
        const cyc = state.cycles.find((c) => c.id === editBtn.dataset.editCycle);
        if (cyc) openCycleModal(cyc);
        return;
      }
      const delBtn = e.target.closest('[data-del-cycle]');
      if (delBtn) {
        const cycId = delBtn.dataset.delCycle;
        openConfirmDialog('Delete Cycle Entry', 'Remove this cycle record from history?', () => {
          state.cycles = state.cycles.filter((c) => c.id !== cycId);
          saveState();
          renderAll();
          showToast('Cycle entry removed.');
        });
      }
    });

    // Cycle Edit Modal
    document.getElementById('closeCycleModalBtn').addEventListener('click', closeCycleModal);
    document.getElementById('cancelCycleModalBtn').addEventListener('click', closeCycleModal);
    document.getElementById('cycleEditForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const id = document.getElementById('editCycleId').value;
      const startDate = document.getElementById('editCycleStart').value;
      const endVal = document.getElementById('editCycleEnd').value;
      const endDate = endVal || null;

      if (!isValidDateStr(startDate)) return;
      if (endDate && endDate < startDate) {
        showToast('End date cannot be earlier than start date.');
        return;
      }

      if (id) {
        const existing = state.cycles.find((c) => c.id === id);
        if (existing) {
          existing.startDate = startDate;
          existing.endDate = endDate;
        }
      } else {
        const dup = state.cycles.find((c) => c.startDate === startDate);
        if (dup) {
          dup.endDate = endDate;
        } else {
          state.cycles.push({ id: uid('cyc'), startDate, endDate });
        }
      }
      sortCyclesAsc();
      saveState();
      closeCycleModal();
      renderAll();
      showToast('Cycle saved.');
    });

    // Care: Pills & Supplements
    document.getElementById('addMedForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('medNameInput').value.trim();
      const time = document.getElementById('medTimeInput').value || '09:00';
      if (!name) return;
      state.meds.push({ id: uid('med'), name: name.slice(0, 50), time, createdAt: getTodayStr() });
      document.getElementById('medNameInput').value = '';
      saveState();
      renderAll();
      showToast(`Added "${name}".`);
    });

    document.querySelectorAll('[data-med-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const name = btn.dataset.medPreset;
        const time = btn.dataset.medTime || '09:00';
        if (state.meds.some((m) => m.name.toLowerCase() === name.toLowerCase())) {
          showToast(`${name} is already in your tracker.`);
          return;
        }
        state.meds.push({ id: uid('med'), name, time, createdAt: getTodayStr() });
        saveState();
        renderAll();
        showToast(`Added "${name}".`);
      });
    });

    document.getElementById('medsTodayList').addEventListener('click', (e) => {
      const toggleBtn = e.target.closest('[data-toggle-med]');
      if (toggleBtn) {
        const medId = toggleBtn.dataset.toggleMed;
        const todayStr = getTodayStr();
        const list = state.medLogs[todayStr] || [];
        if (list.includes(medId)) {
          state.medLogs[todayStr] = list.filter((id) => id !== medId);
        } else {
          state.medLogs[todayStr] = [...list, medId];
        }
        saveState();
        renderAll();
        return;
      }

      const delBtn = e.target.closest('[data-del-med]');
      if (delBtn) {
        const medId = delBtn.dataset.delMed;
        state.meds = state.meds.filter((m) => m.id !== medId);
        saveState();
        renderAll();
        showToast('Removed tracker item.');
      }
    });

    // Care: Reminders & ICS & Self-care
    const bindReminderToggle = (id, key) => {
      document.getElementById(id).addEventListener('change', (e) => {
        state.settings.reminders[key] = e.target.checked;
        saveState();
        renderAll();
      });
    };
    bindReminderToggle('remPeriodToggle', 'periodDue');
    bindReminderToggle('remPmsToggle', 'pms');
    bindReminderToggle('remOvulationToggle', 'ovulation');
    bindReminderToggle('remPillToggle', 'dailyPill');

    document.getElementById('remBrowserNotifToggle').addEventListener('change', async (e) => {
      if (!e.target.checked) {
        state.settings.reminders.browserNotif = false;
        saveState();
        renderReminderToggles();
        return;
      }

      if (!('Notification' in window)) {
        e.target.checked = false;
        showToast('Browser notifications are unavailable here. Use .ics export.');
        renderReminderToggles();
        return;
      }

      try {
        const perm = Notification.permission === 'granted'
          ? 'granted'
          : await Notification.requestPermission();
        if (perm === 'granted') {
          state.settings.reminders.browserNotif = true;
          saveState();
          renderReminderToggles();
          showToast('Browser alerts enabled while CycleLog is open.');
        } else {
          e.target.checked = false;
          state.settings.reminders.browserNotif = false;
          saveState();
          renderReminderToggles();
          showToast('Notification permission denied. Try .ics calendar alerts.');
        }
      } catch {
        e.target.checked = false;
        renderReminderToggles();
      }
    });

    document.getElementById('exportPeriodIcsBtn').addEventListener('click', exportNextPeriodIcs);
    document.getElementById('exportPillIcsBtn').addEventListener('click', exportDailyPillIcs);

    document.getElementById('selfCareChecklist').addEventListener('change', (e) => {
      const chk = e.target.closest('[data-selfcare-id]');
      if (!chk) return;
      const todayStr = getTodayStr();
      const current = new Set(state.selfCareLogs[todayStr] || []);
      if (chk.checked) current.add(chk.dataset.selfcareId);
      else current.delete(chk.dataset.selfcareId);
      state.selfCareLogs[todayStr] = Array.from(current);
      saveState();
    });

    // Settings: Mode & Pregnancy Dates
    document.querySelectorAll('[data-tracking-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.dataset.trackingMode;
        state.settings.mode = mode;
        if (mode === 'pregnancy' && !state.settings.pregnancy.lmpDate && !state.settings.pregnancy.dueDate) {
          const model = computeCycleModel();
          if (model.currentCycle) {
            state.settings.pregnancy.lmpDate = model.currentCycle.startDate;
            state.settings.pregnancy.dueDate = addDays(model.currentCycle.startDate, 280);
          }
        }
        saveState();
        renderAll();
      });
    });

    document.getElementById('pregLmpInput').addEventListener('change', (e) => {
      const val = e.target.value;
      if (!isValidDateStr(val)) return;
      state.settings.pregnancy.lmpDate = val;
      state.settings.pregnancy.dueDate = addDays(val, 280);
      saveState();
      renderAll();
    });

    document.getElementById('pregDueInput').addEventListener('change', (e) => {
      const val = e.target.value;
      if (!isValidDateStr(val)) return;
      state.settings.pregnancy.dueDate = val;
      state.settings.pregnancy.lmpDate = addDays(val, -280);
      saveState();
      renderAll();
    });

    document.getElementById('defaultCycleLenInput').addEventListener('change', (e) => {
      const val = Math.max(18, Math.min(60, Math.round(Number(e.target.value) || 28)));
      state.settings.defaultCycleLength = val;
      e.target.value = String(val);
      saveState();
      renderAll();
    });

    document.getElementById('defaultPeriodLenInput').addEventListener('change', (e) => {
      const val = Math.max(1, Math.min(15, Math.round(Number(e.target.value) || 5)));
      state.settings.defaultPeriodLength = val;
      e.target.value = String(val);
      saveState();
      renderAll();
    });

    document.querySelectorAll('[data-theme-choice]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.settings.theme = btn.dataset.themeChoice;
        saveState();
        renderAll();
      });
    });

    document.querySelectorAll('[data-accent-choice]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.settings.accent = btn.dataset.accentChoice;
        saveState();
        renderAll();
      });
    });

    document.getElementById('discreetModeToggle').addEventListener('change', (e) => {
      state.settings.discreetMode = e.target.checked;
      saveState();
      renderAll();
    });

    // PIN setup & lock keypad
    document.getElementById('setupPinBtn').addEventListener('click', () => openPinSetupModal('enable'));
    document.getElementById('changePinBtn').addEventListener('click', () => openPinSetupModal('change'));
    document.getElementById('disablePinBtn').addEventListener('click', () => openPinSetupModal('disable'));
    document.getElementById('closePinSetupBtn').addEventListener('click', closePinSetupModal);
    document.getElementById('cancelPinSetupBtn').addEventListener('click', closePinSetupModal);

    document.getElementById('pinSetupForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const errEl = document.getElementById('pinSetupError');
      errEl.textContent = '';

      const cur = document.getElementById('currentPinInput').value.trim();
      const next = document.getElementById('newPinInput').value.trim();
      const conf = document.getElementById('confirmPinInput').value.trim();

      if (pinSetupMode === 'change' || pinSetupMode === 'disable') {
        const ok = await verifyPinHash(cur, state.settings.pinHash);
        if (!ok) {
          errEl.textContent = 'Current PIN is incorrect.';
          return;
        }
      }

      if (pinSetupMode === 'disable') {
        state.settings.pinHash = null;
        saveState();
        closePinSetupModal();
        renderAll();
        showToast('PIN lock disabled.');
        return;
      }

      if (!/^\d{4}$/.test(next)) {
        errEl.textContent = 'Please enter a 4-digit numeric PIN.';
        return;
      }
      if (next !== conf) {
        errEl.textContent = 'PINs do not match.';
        return;
      }

      state.settings.pinHash = await createPinHash(next);
      saveState();
      closePinSetupModal();
      renderAll();
      showToast('4-digit PIN lock saved.');
    });

    document.querySelectorAll('[data-pin-digit]').forEach((btn) => {
      btn.addEventListener('click', () => handlePinDigitInput(btn.dataset.pinDigit));
    });
    document.querySelectorAll('[data-pin-action]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.dataset.pinAction === 'clear') pinEntryBuffer = '';
        else if (btn.dataset.pinAction === 'backspace') pinEntryBuffer = pinEntryBuffer.slice(0, -1);
        updatePinDots();
        document.getElementById('pinErrorMsg').textContent = '';
      });
    });

    // Keyboard support for PIN screen & Escape key for modals
    document.addEventListener('keydown', (e) => {
      if (!document.getElementById('pinLockOverlay').hidden) {
        if (/^\d$/.test(e.key)) handlePinDigitInput(e.key);
        else if (e.key === 'Backspace') {
          pinEntryBuffer = pinEntryBuffer.slice(0, -1);
          updatePinDots();
        }
        return;
      }
      if (e.key === 'Escape') {
        closeDailyLog();
        closeCycleModal();
        closePinSetupModal();
        closeConfirmDialog();
      }
    });

    // Settings: JSON & CSV Export / Import / Reset
    document.getElementById('exportJsonBtn').addEventListener('click', exportJsonBackup);
    document.getElementById('exportCsvBtn').addEventListener('click', exportCsvReport);
    document.getElementById('importJsonBtn').addEventListener('click', () => {
      document.getElementById('importJsonFileInput').click();
    });

    document.getElementById('importJsonFileInput').addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      e.target.value = '';
      if (!file) return;

      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          const validated = sanitizeImportedState(parsed, state.settings.pinHash);
          openConfirmDialog(
            'Import Backup?',
            `Replace current CycleLog data with backup (${validated.cycles.length} cycles, ${Object.keys(validated.dailyLogs).length} daily logs)?`,
            () => {
              state = validated;
              saveState();
              renderAll();
              showToast('Backup imported successfully.');
            }
          );
        } catch (err) {
          showToast(err.message || 'Invalid JSON backup file.');
        }
      };
      reader.readAsText(file);
    });

    document.getElementById('loadSampleDataBtn').addEventListener('click', () => {
      openConfirmDialog(
        'Load Sample Data?',
        'This adds 5 realistic sample cycles, logs, and supplements so you can preview charts and calendar highlights.',
        loadSampleData
      );
    });

    document.getElementById('clearAllDataBtn').addEventListener('click', () => {
      openConfirmDialog(
        'Clear All Local Data?',
        'This permanently deletes all logged cycles, symptoms, pills, pregnancy notes, and PIN settings from this device.',
        () => {
          localStorage.removeItem(STORAGE_KEY);
          state = createDefaultState();
          saveState();
          renderAll();
          showToast('All local data cleared.');
        }
      );
    });

    // Confirmation dialog controls
    document.getElementById('confirmCancelBtn').addEventListener('click', closeConfirmDialog);
    document.getElementById('confirmOkBtn').addEventListener('click', () => {
      const cb = confirmCallback;
      closeConfirmDialog();
      if (cb) cb();
    });

    // Daily Log Sheet Events
    document.getElementById('closeDailyLogBtn').addEventListener('click', closeDailyLog);
    document.getElementById('dailyLogModal').addEventListener('click', (e) => {
      if (e.target.id === 'dailyLogModal') closeDailyLog();
    });
    document.getElementById('logPrevDayBtn').addEventListener('click', () => openDailyLog(addDays(draftLogDate, -1)));
    document.getElementById('logNextDayBtn').addEventListener('click', () => openDailyLog(addDays(draftLogDate, 1)));
    document.getElementById('saveDayLogBtn').addEventListener('click', saveDailyLogFromDraft);
    document.getElementById('clearDayLogBtn').addEventListener('click', () => {
      delete state.dailyLogs[draftLogDate];
      syncCycleWithFlow(draftLogDate, '');
      saveState();
      closeDailyLog();
      renderAll();
      showToast(`Cleared log for ${formatPrettyDate(draftLogDate, false)}.`);
    });

    document.getElementById('flowOptionsGroup').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-flow]');
      if (!btn) return;
      draftLog.flow = draftLog.flow === btn.dataset.flow ? '' : btn.dataset.flow;
      syncDailyLogSheetUI();
    });

    document.getElementById('moodOptionsGroup').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-mood]');
      if (!btn) return;
      const val = btn.dataset.mood;
      if (draftLog.moods.includes(val)) draftLog.moods = draftLog.moods.filter((m) => m !== val);
      else draftLog.moods.push(val);
      syncDailyLogSheetUI();
    });

    document.getElementById('symptomOptionsGroup').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-symptom]');
      if (!btn) return;
      const val = btn.dataset.symptom;
      if (draftLog.symptoms.includes(val)) draftLog.symptoms = draftLog.symptoms.filter((s) => s !== val);
      else draftLog.symptoms.push(val);
      syncDailyLogSheetUI();
    });

    document.getElementById('waterMinusBtn').addEventListener('click', () => {
      draftLog.water = Math.max(0, draftLog.water - 1);
      syncDailyLogSheetUI();
    });
    document.getElementById('waterPlusBtn').addEventListener('click', () => {
      draftLog.water = Math.min(30, draftLog.water + 1);
      syncDailyLogSheetUI();
    });

    document.getElementById('sleepMinusBtn').addEventListener('click', () => {
      const cur = Number(document.getElementById('sleepHoursInput').value || 0);
      draftLog.sleep = Math.max(0, Math.round((cur - 0.5) * 2) / 2);
      document.getElementById('sleepHoursInput').value = String(draftLog.sleep);
    });
    document.getElementById('sleepPlusBtn').addEventListener('click', () => {
      const cur = Number(document.getElementById('sleepHoursInput').value || 0);
      draftLog.sleep = Math.min(24, Math.round((cur + 0.5) * 2) / 2);
      document.getElementById('sleepHoursInput').value = String(draftLog.sleep);
    });

    document.getElementById('energyOptionsGroup').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-energy]');
      if (!btn) return;
      draftLog.energy = draftLog.energy === btn.dataset.energy ? '' : btn.dataset.energy;
      syncDailyLogSheetUI();
    });

    document.getElementById('activityOptionsGroup').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-activity]');
      if (!btn) return;
      draftLog.activity = draftLog.activity === btn.dataset.activity ? '' : btn.dataset.activity;
      syncDailyLogSheetUI();
    });

    document.getElementById('mucusOptionsGroup').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-mucus]');
      if (!btn) return;
      draftLog.mucus = draftLog.mucus === btn.dataset.mucus ? '' : btn.dataset.mucus;
      syncDailyLogSheetUI();
    });
  }

  /* -------------------- Initialization & SW Registration -------------------- */
  function registerServiceWorker() {
    if ('serviceWorker' in navigator && window.location.protocol.startsWith('http')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {
        // Silent failure if SW registration unavailable
      });
    }
  }

  function init() {
    applyAppearance();
    bindEvents();
    document.getElementById('apptDateInput').value = getTodayStr();

    if (state.settings.pinHash) {
      showPinLockScreen();
    } else {
      unlockAppShell();
      checkActiveBrowserNotification();
    }

    registerServiceWorker();
  }

  init();
})();
