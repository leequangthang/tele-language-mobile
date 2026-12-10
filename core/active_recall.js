/*! Tele Language v5.6.0 Protected Build | Copyright (c) Lee Quang Thang (thang13108@gmail.com) | RSA-2048 Tamper-Sealed */
(() => {
  const root = typeof globalThis !== 'undefined' ? globalThis : window;
  root.TeleCore = root.TeleCore || {};
  if (root.TeleCore.__ACTIVE_RECALL_LOADED__) return;
  root.TeleCore.__ACTIVE_RECALL_LOADED__ = true;
  const DAY_MS = 24 * 60 * 60 * 1000;

  function cleanCompare(str) {
    return String(str || '')
      .toLowerCase()
      .replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function levenshteinDistance(a, b) {
    const s = cleanCompare(a);
    const t = cleanCompare(b);
    if (s === t) return 0;
    const m = s.length;
    const n = t.length;
    if (!m) return n;
    if (!n) return m;
    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = 0; i <= m; i++) dp[i][0] = i;
    for (let j = 0; j <= n; j++) dp[0][j] = j;
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        const cost = s[i - 1] === t[j - 1] ? 0 : 1;
        dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
      }
    }
    return dp[m][n];
  }

  function extractAcceptedForms(expectedWord) {
    const raw = String(expectedWord || '').normalize('NFC').trim();
    const forms = new Set();
    if (raw) forms.add(cleanCompare(raw));
    // Japanese "習慣 (しゅうかん)" -> accept "習慣" or "しゅうかん"
    const parenMatch = raw.match(/^(.+?)\s*\(([^)]+)\)$/);
    if (parenMatch) {
      forms.add(cleanCompare(parenMatch[1]));
      parenMatch[2].split(/[\/／,]/).forEach((sub) => {
        if (cleanCompare(sub)) forms.add(cleanCompare(sub));
      });
    }
    // German "die Gewohnheit" -> accept "die gewohnheit" and bare "gewohnheit"
    const deArtMatch = raw.match(/^(der|die|das)\s+(.+)$/i);
    if (deArtMatch) {
      forms.add(cleanCompare(deArtMatch[2]));
    }
    return Array.from(forms).filter(Boolean);
  }

  function maskTargetInContext(context, word) {
    const ctx = String(context || '').trim();
    const wRaw = String(word || '').trim();
    const wHead = wRaw.replace(/\s*\([^)]*\)/g, '').replace(/^(?:der|die|das)\s+/i, '').trim();
    if (!ctx || !wHead || cleanCompare(ctx) === cleanCompare(wRaw) || cleanCompare(ctx) === cleanCompare(wHead)) {
      return '';
    }
    for (const cand of [wRaw, wHead]) {
      if (!cand) continue;
      const escaped = cand.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const pattern = new RegExp(escaped, 'gi');
      if (pattern.test(ctx)) {
        return ctx.replace(pattern, (match) => {
          if (/[\u3040-\u9fff\uac00-\ud7af]/.test(match)) return '［＿＿＿］';
          return match.split(/\s+/).map((tok) => `${tok[0]}_____`).join(' ');
        });
      }
    }
    return ctx;
  }

  function checkRecallAnswer(expectedWord, userTyped) {
    const accepted = extractAcceptedForms(expectedWord);
    const exp = accepted[0] || cleanCompare(expectedWord);
    const got = cleanCompare(String(userTyped || '').normalize('NFC'));
    if (!got) return { status: 'empty', exact: false, close: false, distance: exp.length };
    if (accepted.includes(got)) return { status: 'exact', exact: true, close: true, distance: 0 };
    const dist = Math.min(...accepted.map((f) => levenshteinDistance(f, got)));
    const close = exp.length >= 5 && dist === 1;
    return {
      status: close ? 'almost' : 'wrong',
      exact: false,
      close,
      distance: dist
    };
  }

  function buildRecallQueueFromVocab(vocabList, maxItems = 6) {
    const now = Date.now();
    const list = Array.isArray(vocabList) ? [...vocabList] : [];
    const sorted = list.sort((a, b) => {
      const aDue = !a.nextReviewAt || now >= a.nextReviewAt ? 1 : 0;
      const bDue = !b.nextReviewAt || now >= b.nextReviewAt ? 1 : 0;
      if (bDue !== aDue) return bDue - aDue;
      return (a.easeFactor || 2.5) - (b.easeFactor || 2.5);
    });
    return sorted.slice(0, maxItems).map((v) => ({
      vocabId: v.id,
      lang: v.lang || 'en',
      word: v.word,
      translation: v.translation,
      phonetic: v.phonetic || '',
      grammarTag: v.grammarTag || 'Vocabulary',
      cefrLevel: v.cefrLevel || 'B1',
      context: v.context || '',
      maskedContext: maskTargetInContext(v.context, v.word),
      videoUrl: v.url || '',
      videoTimestamp: v.videoTimestamp ?? null,
      stage: 'audio',
      audioPassed: false,
      reversePassed: false,
      sentencePassed: false,
      mistakes: 0,
      userSentence: '',
      aiFeedback: null
    }));
  }

  function computeSm2RatingFromRecall(queueItem) {
    const m = Number(queueItem?.mistakes) || 0;
    const sentScore = Number(queueItem?.aiFeedback?.naturalnessScore) || 80;
    if (m >= 3) return 'again';
    if (m === 2 || sentScore < 60) return 'hard';
    if (m === 0 && sentScore >= 86) return 'easy';
    return 'good';
  }

  function applySm2Schedule(vocabItem, rating, now = Date.now()) {
    const prevInt = Math.max(0, Number(vocabItem.interval) || 0);
    const prevEf = Math.max(1.3, Number(vocabItem.easeFactor) || 2.5);
    vocabItem.reviewCount = (Number(vocabItem.reviewCount) || 0) + 1;
    vocabItem.lastReviewedAt = new Date(now).toISOString();
    vocabItem.updatedAt = now;
    if (rating === 'hide') {
      vocabItem.mastered = true;
      vocabItem.interval = 365;
      vocabItem.nextReviewAt = now + 365 * DAY_MS;
      return vocabItem;
    }
    if (rating === 'again') {
      vocabItem.easeFactor = Math.max(1.3, Number((prevEf - 0.2).toFixed(2)));
      vocabItem.repetitions = 0;
      vocabItem.interval = 0;
      vocabItem.nextReviewAt = now + 10 * 60 * 1000;
      vocabItem.mastered = false;
      return vocabItem;
    }
    if (rating === 'hard') {
      vocabItem.easeFactor = Math.max(1.3, Number((prevEf - 0.15).toFixed(2)));
      vocabItem.repetitions = (Number(vocabItem.repetitions) || 0) + 1;
      vocabItem.interval = 1;
      vocabItem.nextReviewAt = now + DAY_MS;
      vocabItem.mastered = false;
      return vocabItem;
    }
    if (rating === 'good') {
      const nextDays = prevInt === 0 ? 2 : Math.max(2, Math.round(prevInt * prevEf));
      vocabItem.easeFactor = prevEf;
      vocabItem.repetitions = (Number(vocabItem.repetitions) || 0) + 1;
      vocabItem.interval = nextDays;
      vocabItem.nextReviewAt = now + nextDays * DAY_MS;
      vocabItem.mastered = true;
      return vocabItem;
    }
    const nextEf = Number((prevEf + 0.15).toFixed(2));
    const nextDays = prevInt === 0 ? 5 : Math.max(5, Math.round(prevInt * nextEf * 1.3));
    vocabItem.easeFactor = nextEf;
    vocabItem.repetitions = (Number(vocabItem.repetitions) || 0) + 1;
    vocabItem.interval = nextDays;
    vocabItem.nextReviewAt = now + nextDays * DAY_MS;
    vocabItem.mastered = true;
    return vocabItem;
  }

  root.TeleCore.ActiveRecall = {
    cleanCompare,
    maskTargetInContext,
    checkRecallAnswer,
    buildRecallQueueFromVocab,
    computeSm2RatingFromRecall,
    applySm2Schedule
  };
})();
