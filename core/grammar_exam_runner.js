/*! Tele Language v5.7.0 Protected Build | Copyright (c) Lee Quang Thang (thang13108@gmail.com) | RSA-2048 Tamper-Sealed */
(() => {
  const root = typeof globalThis !== 'undefined' ? globalThis : window;
  root.TeleCore = root.TeleCore || {};
  if (root.TeleCore.__GRAMMAR_EXAM_RUNNER_LOADED__) return;
  root.TeleCore.__GRAMMAR_EXAM_RUNNER_LOADED__ = true;

  const EXAM_STORAGE_KEY = 'teleGrammarExamsV1';

  // Contraction & synonym equivalence normalizer so learners are NEVER unfairly penalized!
  const CONTRACTION_PAIRS = [
    [/\bdon['’]t\b/gi, 'do not'],
    [/\bdoesn['’]t\b/gi, 'does not'],
    [/\bdidn['’]t\b/gi, 'did not'],
    [/\bisn['’]t\b/gi, 'is not'],
    [/\baren['’]t\b/gi, 'are not'],
    [/\bwasn['’]t\b/gi, 'was not'],
    [/\bweren['’]t\b/gi, 'were not'],
    [/\bhaven['’]t\b/gi, 'have not'],
    [/\bhasn['’]t\b/gi, 'has not'],
    [/\bhadn['’]t\b/gi, 'had not'],
    [/\bwon['’]t\b/gi, 'will not'],
    [/\bwouldn['’]t\b/gi, 'would not'],
    [/\bcan['’]t\b/gi, 'can not'],
    [/\bcannot\b/gi, 'can not'],
    [/\bcouldn['’]t\b/gi, 'could not'],
    [/\bshouldn['’]t\b/gi, 'should not'],
    [/\bmustn['’]t\b/gi, 'must not'],
    [/\bi['’]m\b/gi, 'i am'],
    [/\byou['’]re\b/gi, 'you are'],
    [/\bwe['’]re\b/gi, 'we are'],
    [/\bthey['’]re\b/gi, 'they are'],
    [/\bhe['’]s\b/gi, 'he is'],
    [/\bshe['’]s\b/gi, 'she is'],
    [/\bit['’]s\b/gi, 'it is'],
    [/\bthat['’]s\b/gi, 'that is'],
    [/\bthere['’]s\b/gi, 'there is'],
    [/\bi['’]ll\b/gi, 'i will'],
    [/\byou['’]ll\b/gi, 'you will'],
    [/\bhe['’]ll\b/gi, 'he will'],
    [/\bshe['’]ll\b/gi, 'she will'],
    [/\bwe['’]ll\b/gi, 'we will'],
    [/\bthey['’]ll\b/gi, 'they will'],
    [/\bi['’]ve\b/gi, 'i have'],
    [/\byou['’]ve\b/gi, 'you have'],
    [/\bwe['’]ve\b/gi, 'we have'],
    [/\bthey['’]ve\b/gi, 'they have'],
    [/\ba\.m\./gi, 'am'],
    [/\bp\.m\./gi, 'pm'],
    [/\bo['’]clock\b/gi, 'oclock']
  ];

  function resolveExamLang(exam, topic) {
    const raw = exam?.lang || topic?.lang || String(exam?.topicId || topic?.id || '').split('_')[0] || 'en';
    const normFn = root.TeleCore?.LearningTracks?.normalizeLanguageId || root.TeleCore?.Schema?.normalizeStudyLang;
    return typeof normFn === 'function' ? normFn(raw) : (['zh', 'ko', 'de', 'ja'].includes(raw) ? raw : 'en');
  }

  function canonicalizeEnglishAnswer(raw, stripEndPunct = true, lang = 'en') {
    let s = String(raw || '')
      .normalize('NFC')
      .replace(/[“”"「」『』„]/g, '')
      .replace(/[’‘`]/g, "'")
      .replace(/[，、；]/g, ',')
      .replace(/\s+/g, ' ')
      .trim()
      .toLowerCase();
    if (lang === 'en') {
      for (const [re, rep] of CONTRACTION_PAIRS) {
        s = s.replace(re, rep);
      }
    }
    s = s.replace(/\s*,\s*/g, ' ').replace(/\s+/g, ' ').trim();
    if (lang === 'zh' || lang === 'ja' || /[\u3040-\u9fff]/.test(s)) {
      // Remove optional whitespace around CJK characters so chip-joined or typed CJK strings always match
      s = s.replace(/([\u3040-\u9fff])\s+([\u3040-\u9fff])/g, '$1$2');
      s = s.replace(/([\u3040-\u9fff])\s+([\u3040-\u9fff])/g, '$1$2');
    }
    if (stripEndPunct) {
      s = s.replace(/[.!?。！？？]+$/g, '').trim();
    }
    return s;
  }

  function gradeItemSmart(section, item, userVal, lang = 'en') {
    const secType = item?.qType || section?.type || 'mcq';
    section = secType !== section?.type ? { ...section, type: secType } : section;
    if (section.type === 'mcq') {
      const picked = typeof userVal === 'number' ? userVal : (userVal !== '' && userVal !== undefined && userVal !== null ? Number(userVal) : -1);
      const isAnswered = picked >= 0;
      const isCorrect = isAnswered && picked === item.answerIndex;
      const expectedDisplay = `${['A', 'B', 'C', 'D'][item.answerIndex]}. ${item.options[item.answerIndex]}`;
      return { isAnswered, isCorrect, expectedDisplay };
    }

    if (section.type === 'verb_fill' || section.type === 'aux_fill' || section.type === 'dialogue') {
      const blanks = Array.isArray(item.blanks) ? item.blanks : [];
      const userArr = Array.isArray(userVal) ? userVal : [userVal || ''];
      const isAnswered = blanks.some((_, bIdx) => String(userArr[bIdx] || '').trim().length > 0);
      const allRight = isAnswered && blanks.every((acceptedList, bIdx) => {
        const uNorm = canonicalizeEnglishAnswer(userArr[bIdx] || '', true, lang);
        if (!uNorm) return false;
        return acceptedList.some((acc) => canonicalizeEnglishAnswer(acc, true, lang) === uNorm);
      });
      const expectedDisplay = blanks.map((accList) => accList[0]).join(' … ');
      return { isAnswered, isCorrect: allRight, expectedDisplay };
    }

    if (section.type === 'error_fix') {
      const rawStr = String(userVal || '').trim();
      const isAnswered = rawStr.length > 0;
      if (!isAnswered) {
        return { isAnswered: false, isCorrect: false, expectedDisplay: `${item.wrongToken} → ${item.rightToken} (${item.answers[0]})` };
      }
      const uFull = canonicalizeEnglishAnswer(rawStr, true, lang);
      const matchesFull = (item.answers || []).some((ans) => canonicalizeEnglishAnswer(ans, true, lang) === uFull);
      if (matchesFull) {
        return { isAnswered: true, isCorrect: true, expectedDisplay: item.answers?.[0] || '' };
      }
      if (item.rightToken && uFull === canonicalizeEnglishAnswer(item.rightToken, true, lang)) {
        return { isAnswered: true, isCorrect: true, expectedDisplay: `${item.wrongToken} → ${item.rightToken} (${item.answers?.[0] || ''})` };
      }
      // Also accept `wrong -> right`, `wrong => right`, `wrong - right`, or just the corrected token if unambiguous
      const arrowMatch = rawStr.match(/^(.+?)\s*(?:->|=>|→|-|:|thành)\s*(.*)$/i);
      if (arrowMatch) {
        const wPart = canonicalizeEnglishAnswer(arrowMatch[1], true, lang);
        const rPart = canonicalizeEnglishAnswer(arrowMatch[2], true, lang);
        const expW = canonicalizeEnglishAnswer(item.wrongToken || '', true, lang);
        const expR = canonicalizeEnglishAnswer(item.rightToken || '', true, lang);
        if (wPart === expW && rPart === expR) {
          return { isAnswered: true, isCorrect: true, expectedDisplay: `${item.wrongToken} → ${item.rightToken}` };
        }
        if (item.altWrong && wPart === canonicalizeEnglishAnswer(item.altWrong) && (rPart === canonicalizeEnglishAnswer(item.altRight || '') || rPart === 'bỏ' || rPart === 'omit')) {
          return { isAnswered: true, isCorrect: true, expectedDisplay: item.answers[0] };
        }
      }
      return {
        isAnswered: true,
        isCorrect: false,
        expectedDisplay: `${item.wrongToken} → ${item.rightToken}  |  Câu đúng: ${item.answers[0]}`
      };
    }

    // reorder, rewrite, cue_build, translate_vi_en
    const rawStr = String(userVal || '').trim();
    const isAnswered = rawStr.length > 0;
    if (!isAnswered) {
      return { isAnswered: false, isCorrect: false, expectedDisplay: item.answers?.[0] || '' };
    }
    const uNorm = canonicalizeEnglishAnswer(rawStr, true, lang);
    const accepted = Array.isArray(item.answers) ? item.answers : [];
    const exactOk = accepted.some((ans) => canonicalizeEnglishAnswer(ans, true, lang) === uNorm);
    return {
      isAnswered: true,
      isCorrect: exactOk,
      expectedDisplay: accepted[0] || ''
    };
  }

  const __TELE_BOOL_PROPS = { disabled: 'disabled', checked: 'checked', selected: 'selected', readonly: 'readOnly', readOnly: 'readOnly', multiple: 'multiple', required: 'required', hidden: 'hidden', autofocus: 'autofocus', open: 'open', novalidate: 'noValidate', noValidate: 'noValidate' };
  function el(tag, attrs = {}, children = []) {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v === undefined || v === null) continue;
      if (k === 'className') { n.className = v; continue; }
      if (k === 'text') { n.textContent = String(v); continue; }
      if (k === 'value') { n.value = String(v); continue; }
      if (k.startsWith('on') && typeof v === 'function') {
        n.addEventListener(k.slice(2).toLowerCase(), v);
        continue;
      }
      const isStrAttr = k.startsWith('aria-') || k.startsWith('data-') || k === 'draggable' || k === 'spellcheck' || k === 'contenteditable';
      if (!isStrAttr && (Object.prototype.hasOwnProperty.call(__TELE_BOOL_PROPS, k) || typeof v === 'boolean')) {
        const bVal = Boolean(v) && v !== 'false';
        const prop = __TELE_BOOL_PROPS[k] || k;
        const attr = k.toLowerCase();
        if (prop in n) { try { n[prop] = bVal; } catch {} }
        if (bVal) n.setAttribute(attr, ''); else n.removeAttribute(attr);
        continue;
      }
      n.setAttribute(k, String(v));
    }
    const appendSafe = (parent, item) => {
      if (item === null || item === undefined || typeof item === 'boolean' || item === '') return;
      if (Array.isArray(item)) { item.forEach((sub) => appendSafe(parent, sub)); return; }
      if (typeof item === 'string' || typeof item === 'number') {
        parent.appendChild(document.createTextNode(String(item)));
      } else if (typeof Node !== 'undefined' && item instanceof Node) {
        parent.appendChild(item);
      } else if (item && typeof item === 'object' && typeof item.nodeType === 'number') {
        parent.appendChild(item);
      }
    };
    const list = Array.isArray(children) ? children : [children];
    for (const c of list) appendSafe(n, c);
    return n;
  }

  function formatMMSS(sec) {
    const s = Math.max(0, Math.floor(Number(sec) || 0));
    return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  }

  /**
   * Opens a clean, printable A4 Exam Paper (PDF via Print Dialog) with dotted write-in lines
   */
  function openPrintableExamPdfWindow(exam, studentName = '', studentClass = '') {
    const examLang = resolveExamLang(exam, null);
    const langMeta = root.TeleCore?.LearningTracks?.getLanguageMeta?.(examLang) || { nameVi: 'Tiếng Anh' };
    const esc = (s) => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const sectionsHtml = exam.sections.map((sec) => {
      const itemsHtml = sec.items.map((it, idx) => {
        const effType = it.qType || sec.type;
        const secEff = { ...sec, type: effType };
        if (secEff.type === 'mcq') {
          const opts = it.options.map((op, oi) => `<span><b>${['A', 'B', 'C', 'D'][oi]}.</b> ${esc(op)}</span>`).join('&nbsp;&nbsp;&nbsp;&nbsp;');
          return `<div class="q-row"><div><b>${idx + 1}.</b> ${esc(it.prompt)}</div><div class="mcq-opts">${opts}</div></div>`;
        }
        if (secEff.type === 'reorder') {
          return `<div class="q-row"><div><b>${idx + 1}.</b> ${esc(it.tokens.join(' / '))}</div><div class="dotted-line">→ ........................................................................................................................</div></div>`;
        }
        if (secEff.type === 'rewrite' || secEff.type === 'error_fix' || secEff.type === 'cue_build' || secEff.type === 'translate_vi_en') {
          return `<div class="q-row"><div><b>${idx + 1}.</b> ${esc(it.prompt)}</div><div class="dotted-line">→ ........................................................................................................................</div></div>`;
        }
        if (secEff.type === 'dialogue') {
          return `<div class="q-row"><b>${esc(it.speaker)}:</b> ${esc(it.prompt)}</div>`;
        }
        return `<div class="q-row"><b>${idx + 1}.</b> ${esc(it.prompt)}</div>`;
      }).join('');
      const choicesHint = sec.choices ? `<div style="font-size:11.5px;margin-bottom:6px;"><i>Từ chọn: ${esc(sec.choices.join('  |  '))}</i></div>` : '';
      return `<section class="sec-block"><h3>${esc(sec.title)}</h3><p class="sec-inst">${esc(sec.instruction)}</p>${choicesHint}${itemsHtml}</section>`;
    }).join('');

    const html = `<!DOCTYPE html><html lang="vi"><head><meta charset="UTF-8"/><title>${esc(exam.title)}</title>
    <style>
      body { font-family: "Noto Sans", "Noto Sans CJK SC", "Noto Sans CJK JP", "Noto Sans CJK KR", "PingFang SC", "Microsoft YaHei", "Hiragino Sans", "Yu Gothic", "Malgun Gothic", "Segoe UI", Arial, sans-serif; color: #111827; max-width: 820px; margin: 0 auto; padding: 24px 32px; line-height: 1.58; font-size: 13.5px; }
      .exam-header { border: 2px solid #111827; border-radius: 8px; padding: 14px 18px; margin-bottom: 18px; }
      .exam-top { display: flex; justify-content: space-between; align-items: flex-start; gap: 16px; border-bottom: 1px solid #9ca3af; padding-bottom: 10px; margin-bottom: 10px; }
      h1 { font-size: 17px; margin: 0 0 4px; text-transform: uppercase; }
      .meta-grid { display: grid; grid-template-columns: 1.4fr 0.8fr 0.8fr; gap: 12px; font-size: 13px; }
      .sec-block { margin-bottom: 16px; page-break-inside: avoid; }
      h3 { font-size: 14.5px; margin: 12px 0 3px; border-bottom: 1px solid #d1d5db; padding-bottom: 2px; }
      .sec-inst { font-size: 12px; color: #374151; margin: 0 0 8px; font-style: italic; }
      .q-row { margin-bottom: 7px; }
      .mcq-opts { margin-top: 2px; padding-left: 18px; font-size: 13px; }
      .dotted-line { color: #4b5563; margin-top: 3px; padding-left: 14px; }
      .no-print { display: flex; justify-content: flex-end; gap: 10px; margin-bottom: 14px; font-family: sans-serif; }
      .print-btn { padding: 8px 16px; border-radius: 8px; border: none; background: #2563eb; color: #fff; font-weight: 700; cursor: pointer; }
      @media print { .no-print { display: none !important; } body { padding: 0; } }
    </style></head><body>
      <div class="no-print"><button class="print-btn" onclick="window.print()">🖨️ In hoặc Lưu thành PDF (A4)</button></div>
      <div class="exam-header">
        <div class="exam-top">
          <div>
            <div style="font-size:11.5px;font-weight:bold;">TELE LANGUAGE v1.0 (MULTILINGUAL EDITION) • BỘ ĐỀ NGỮ PHÁP ${esc(langMeta.nameVi.toUpperCase())} THỰC CHIẾN</div>
            <h1>${esc(exam.title)}</h1>
            <div style="font-size:12px;color:#374151;">${esc(exam.subtitle)}</div>
          </div>
          <div style="text-align:right;font-size:12.5px;white-space:nowrap;">
            <div><b>Thời gian:</b> ${exam.durationMinutes} phút</div>
            <div><b>Tổng số câu:</b> ${exam.totalQuestions} câu</div>
          </div>
        </div>
        <div class="meta-grid">
          <div><b>Họ và tên:</b> ${studentName ? esc(studentName) : '......................................................'}</div>
          <div><b>Lớp:</b> ${studentClass ? esc(studentClass) : '............................'}</div>
          <div><b>Điểm số:</b> .......... / ${exam.totalQuestions}</div>
        </div>
      </div>
      ${sectionsHtml}
    </body></html>`;

    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const win = window.open(url, '_blank', 'noopener');
    if (win) {
      setTimeout(() => {
        try { win.focus(); win.print(); } catch {}
      }, 650);
    }
    setTimeout(() => URL.revokeObjectURL(url), 60000);
  }

  async function readExamStore() {
    if (typeof chrome === 'undefined' || !chrome.storage?.local) {
      return { attempts: {}, drafts: {}, generatedExams: {} };
    }
    try {
      const raw = await chrome.storage.local.get([EXAM_STORAGE_KEY]);
      const validator = root.TeleCore?.Schema?.ensureValidGrammarExamStore;
      return validator ? validator(raw?.[EXAM_STORAGE_KEY]) : (raw?.[EXAM_STORAGE_KEY] || { attempts: {}, drafts: {}, generatedExams: {} });
    } catch {
      return { attempts: {}, drafts: {}, generatedExams: {} };
    }
  }

  async function writeExamStore(nextStore) {
    if (typeof chrome === 'undefined' || !chrome.storage?.local) return;
    try {
      nextStore.updatedAt = Date.now();
      await chrome.storage.local.set({ [EXAM_STORAGE_KEY]: nextStore });
    } catch {}
  }

  /**
   * Renders the 3-Level Exam Shelf inside each Grammar Topic Card
   */
  function renderTopicExamShelf({ topic, examStore, onOpenExam, onGenerateNewExam }) {
    const Bank = root.TeleCore?.GrammarExamBank;
    if (!Bank) return null;

    const customForTopic = examStore?.generatedExams?.[topic.id] || [];
    const grouped = Bank.getTopicExamsByLevel(topic.id, customForTopic);

    const levelMeta = [
      { lvl: 1, icon: '🟢', badgeCls: 'emerald', name: 'Cấp độ 1: Cơ bản', sub: 'Nắm chắc công thức & Nhận biết' },
      { lvl: 2, icon: '🟡', badgeCls: 'amber', name: 'Cấp độ 2: Vận dụng', sub: 'Biến đổi câu & Phản xạ ngữ cảnh' },
      { lvl: 3, icon: '🔴', badgeCls: 'coral', name: 'Cấp độ 3: Nâng cao & Thực chiến', sub: 'Bẫy ngữ pháp, Hội thoại & Viết dịch' }
    ];

    return el('div', { className: 'tele-exam-shelf-box' }, [
      el('div', { className: 'tele-exam-shelf-head' }, [
        el('div', {}, [
          el('div', { className: 'tele-card-kicker', text: '📚 KHO ĐỀ LUYỆN TẬP THEO CẤP ĐỘ (45 PHÚT / 9 DẠNG BÀI)' }),
          el('strong', { style: 'font-size:15px;color:var(--text);', text: `Luyện đề thực chiến chuyên đề: ${topic.title}` })
        ]),
        el('div', { style: 'display:flex;gap:8px;flex-wrap:wrap;' }, [
          el('button', {
            type: 'button',
            className: 'emerald-action-btn',
            style: 'height:34px;padding:0 12px;font-size:12.2px;',
            text: '✨ Tạo Đề Mới 45 Phút (9 dạng bài)',
            onClick: () => onGenerateNewExam?.(topic)
          })
        ])
      ]),
      el('div', { className: 'tele-exam-levels-grid' },
        levelMeta.map((lm) => {
          const exams = grouped[lm.lvl] || [];
          return el('div', { className: `tele-exam-level-col lvl-${lm.lvl}` }, [
            el('div', { className: 'tele-exam-level-title' }, [
              el('strong', { text: `${lm.icon} ${lm.name}` }),
              el('span', { text: lm.sub })
            ]),
            el('div', { className: 'tele-exam-cards-list' },
              exams.map((ex) => {
                const att = examStore?.attempts?.[ex.id];
                const dr = examStore?.drafts?.[ex.id];
                let statusText = 'Chưa làm • 45 phút';
                let statusCls = 'idle';
                if (att && att.completedCount > 0) {
                  const durStr = att.bestDurationSec ? ` • ⏱ ${formatMMSS(att.bestDurationSec)}` : '';
                  statusText = `🏆 Cao nhất: ${att.bestScore}/${ex.totalQuestions} (${att.bestPct}%)${durStr}`;
                  statusCls = 'done';
                } else if (dr && dr.answeredCount > 0) {
                  statusText = `📝 Đang làm dở (${dr.answeredCount}/${ex.totalQuestions} câu • Còn ${formatMMSS(dr.remainingSeconds || 2700)})`;
                  statusCls = 'draft';
                }
                return el('button', {
                  type: 'button',
                  className: `tele-exam-launch-card is-${statusCls}`,
                  onClick: () => onOpenExam?.(ex, topic)
                }, [
                  el('div', { style: 'display:flex;justify-content:space-between;align-items:center;gap:6px;width:100%;' }, [
                    el('strong', { text: `Đề ${ex.examNumber}${ex.isGenerated ? ' (Mới)' : ''} • ${ex.totalQuestions} câu` }),
                    el('span', { className: 'tele-exam-go-tag', text: dr ? 'Tiếp tục →' : 'Làm đề →' })
                  ]),
                  el('span', { className: `tele-exam-status-line is-${statusCls}`, text: statusText })
                ]);
              })
            )
          ]);
        })
      )
    ]);
  }

  /**
   * Full Interactive 45-Minute Worksheet Runner (Supports 95-Question Exam 1 & All A1->C1 Exams)
   */
  function mountExamWorksheetRunner({
    container,
    exam,
    topic,
    onBack,
    onExamGraded,
    onRetakeCommittedExam,
    onContinueAfterPass
  }) {
    const isStrictCommitted = ['placement', 'topic_output', 'tier_final', 'tier_skip', 'discipline'].includes(exam?.committedMode);
    const VS = root.TeleCore?.VoiceStudio;
    const examLang = resolveExamLang(exam, topic);
    const langMeta = root.TeleCore?.LearningTracks?.getLanguageMeta?.(examLang) || { nameVi: 'Tiếng Anh', ttsLang: 'en-US', voiceAccent: 'en-US' };
    let studentName = '';
    let studentClass = '';
    let answers = {}; // itemId -> string | string[] | number
    let remainingSeconds = (exam.durationMinutes || 45) * 60;
    let timerRunning = true;
    let timerInterval = null;
    let checkedSections = new Set(); // section.id or 'ALL'
    let fullSubmitted = false;
    let retryWrongOnly = false;
    let wrongItemIds = new Set();
    let aiAcceptedOverrides = new Set();

    let clockNode = null;
    let pauseTimerBtn = null;
    let progressTextNode = null;
    let progressFillNode = null;
    let summaryBannerNode = null;
    let sectionsMountNode = null;
    let saveDraftTimer = null;

    function speakEn(txt) {
      if (!txt) return;
      if (VS?.speak) {
        VS.speak(txt, { lang: langMeta.ttsLang || examLang, allowHumanDictWord: false });
      }
    }

    function countAnsweredQuestions() {
      let cnt = 0;
      for (const sec of exam.sections) {
        for (const it of sec.items) {
          const g = gradeItemSmart(sec, it, answers[it.id], examLang);
          if (g.isAnswered) cnt += 1;
        }
      }
      return cnt;
    }

    function syncProgressBar() {
      const ansCnt = countAnsweredQuestions();
      const pct = exam.totalQuestions > 0 ? Math.round((ansCnt / exam.totalQuestions) * 100) : 0;
      if (progressTextNode) progressTextNode.textContent = `${ansCnt} / ${exam.totalQuestions} câu đã làm (${pct}%)`;
      if (progressFillNode) progressFillNode.style.width = `${pct}%`;
    }

    function scheduleSaveDraft() {
      syncProgressBar();
      if (fullSubmitted) return;
      clearTimeout(saveDraftTimer);
      saveDraftTimer = setTimeout(async () => {
        const store = await readExamStore();
        const ansCnt = countAnsweredQuestions();
        store.drafts[exam.id] = {
          studentName,
          studentClass,
          answers,
          answeredCount: ansCnt,
          remainingSeconds,
          updatedAt: Date.now()
        };
        await writeExamStore(store);
      }, 450);
    }

    function stopTimerLoop() {
      if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
      }
    }

    function startTimerLoop() {
      stopTimerLoop();
      timerInterval = setInterval(() => {
        if (!timerRunning || fullSubmitted) return;
        remainingSeconds = Math.max(0, remainingSeconds - 1);
        if (clockNode) {
          clockNode.textContent = `⏱ ${formatMMSS(remainingSeconds)}`;
          clockNode.classList.toggle('is-urgent', remainingSeconds <= 300);
        }
        if (remainingSeconds === 0) {
          timerRunning = false;
          submitFullExam(true);
        }
      }, 1000);
    }

    async function tryAiSemanticTranslationCheck() {
      if (typeof chrome === 'undefined' || !chrome.runtime?.sendMessage) return false;
      const candidates = [];
      for (const s of exam.sections) {
        for (const it of s.items) {
          if ((it.qType || s.type) === 'translate_vi_en') {
            const g = gradeItemSmart(s, it, answers[it.id], examLang);
            if (g.isAnswered && !g.isCorrect && !aiAcceptedOverrides.has(it.id)) {
              candidates.push(it);
            }
          }
        }
      }
      if (!candidates.length) return false;

      let changed = false;
      await Promise.all(
        candidates.slice(0, 10).map(async (it) => {
          const res = await new Promise((resolve) => {
            try {
              chrome.runtime.sendMessage({
                type: 'AI_SEMANTIC_GRADE_TRANSLATION',
                topicTitle: topic?.title || exam.title,
                targetLanguage: langMeta.nameVi,
                viPrompt: it.prompt,
                userAnswer: answers[it.id],
                referenceAnswer: it.answers?.[0] || ''
              }, (r) => {
                if (chrome.runtime.lastError) resolve(null);
                else resolve(r);
              });
            } catch {
              resolve(null);
            }
          });
          if (res?.ok && res.isAcceptable) {
            aiAcceptedOverrides.add(it.id);
            changed = true;
          }
        })
      );
      return changed;
    }

    function evaluateExamTotals() {
      let correct = 0;
      const wrongSet = new Set();
      const zoneBreakdown = [];
      for (const sec of exam.sections) {
        let zCorrect = 0;
        let zFillCorrect = 0;
        for (const it of sec.items) {
          const g = gradeItemSmart(sec, it, answers[it.id], examLang);
          const ok = g.isCorrect || aiAcceptedOverrides.has(it.id);
          if (ok) {
            correct += 1;
            zCorrect += 1;
            if ((it.qType || sec.type) === 'verb_fill') zFillCorrect += 1;
          } else {
            wrongSet.add(it.id);
          }
        }
        if (exam.committedMode === 'placement') {
          const zTotal = sec.items.length || 4;
          const zPct = Math.round((zCorrect / zTotal) * 100);
          const zonePassed = zPct >= 75 && zFillCorrect >= 1;
          zoneBreakdown.push({
            zone: sec.zoneIndex || sec.num,
            title: sec.title,
            correct: zCorrect,
            total: zTotal,
            fillCorrect: zFillCorrect,
            pct: zPct,
            passed: zonePassed
          });
        }
      }
      const total = exam.totalQuestions || 20;
      const score10 = Number(((correct / Math.max(1, total)) * 10).toFixed(1));
      let passedZonesSeq = 0;
      if (exam.committedMode === 'placement') {
        for (const zb of zoneBreakdown) {
          if (zb.passed) passedZonesSeq += 1;
          else break;
        }
      }
      return {
        correct,
        total,
        score10,
        passed: exam.committedMode === 'tier_skip' ? score10 >= 8.0 : score10 > 5.0,
        pct: total > 0 ? Math.round((correct / total) * 100) : 0,
        wrongSet,
        zoneBreakdown,
        passedZonesSeq
      };
    }

    async function submitFullExam(autoByTimeout = false) {
      fullSubmitted = true;
      timerRunning = false;
      checkedSections.add('ALL');
      exam.sections.forEach((s) => checkedSections.add(s.id));

      await tryAiSemanticTranslationCheck().catch(() => {});
      const stats = evaluateExamTotals();
      wrongItemIds = stats.wrongSet;
      const durationSpent = Math.max(1, (exam.durationMinutes * 60) - remainingSeconds);

      if (!exam.committedMode) {
        const store = await readExamStore();
        const prevAtt = store.attempts[exam.id] || {};
        const bestScore = Math.max(Number(prevAtt.bestScore) || 0, stats.correct);
        const bestPct = Math.max(Number(prevAtt.bestPct) || 0, stats.pct);
        const bestDurationSec = stats.correct >= (Number(prevAtt.bestScore) || 0)
          ? durationSpent
          : (prevAtt.bestDurationSec || durationSpent);

        store.attempts[exam.id] = {
          bestScore,
          totalQuestions: stats.total,
          bestPct,
          bestDurationSec,
          lastScore: stats.correct,
          completedCount: (Number(prevAtt.completedCount) || 0) + 1,
          lastAttemptAt: Date.now(),
          updatedAt: Date.now()
        };
        delete store.drafts[exam.id];
        await writeExamStore(store);
      }

      const baseXp = (exam.committedMode === 'tier_final' || exam.committedMode === 'tier_skip') ? 100 : exam.committedMode === 'topic_output' ? 50 : Math.max(15, Math.round(stats.correct * 1.5));
      const xpEarned = (isStrictCommitted && exam.committedMode !== 'placement' && !stats.passed) ? 10 : baseXp;
      const hookResult = await onExamGraded?.({
        stats,
        score10: stats.score10,
        passed: stats.passed,
        committedMode: exam.committedMode || '',
        xpEarned,
        durationSpent,
        studentName
      });

      renderSummaryBanner(stats, durationSpent, autoByTimeout, hookResult?.finalXp ?? xpEarned, hookResult);
      renderSections();
      summaryBannerNode?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    function renderSummaryBanner(stats, durationSpent, autoByTimeout, xpEarned, hookResult = null) {
      if (!summaryBannerNode) return;
      summaryBannerNode.classList.remove('hidden');
      const mode = exam.committedMode || '';

      if (mode === 'placement') {
        summaryBannerNode.className = 'tele-exam-result-banner tone-emerald';
        const tierMsg = hookResult?.placementHeadline || `Đã vượt qua ${stats.passedZonesSeq}/5 vùng trình độ theo thang chấm bậc thang!`;
        summaryBannerNode.replaceChildren(
          el('div', { style: 'display:flex;flex-direction:column;gap:10px;' }, [
            el('div', { style: 'display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;' }, [
              el('div', {}, [
                el('strong', { style: 'font-size:17px;', text: `🧭 Kết quả Xếp lớp Đầu vào: ${stats.correct}/${stats.total} câu đúng (${stats.score10}/10) • +${xpEarned} XP` }),
                el('div', { style: 'font-size:13.5px;margin-top:4px;font-weight:700;', text: tierMsg })
              ]),
              el('button', {
                type: 'button',
                className: 'emerald-action-btn',
                text: '🚀 Vào Học Ngay Tại Lộ Trình Đã Mở Khóa →',
                onClick: () => onBack?.()
              })
            ]),
            el('div', { style: 'display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:8px;' },
              (stats.zoneBreakdown || []).map((zb, idx) =>
                el('div', {
                  style: `padding:8px 10px;border-radius:10px;border:1px solid ${idx < stats.passedZonesSeq ? '#10B981' : 'var(--border)'};background:${idx < stats.passedZonesSeq ? 'rgba(16,185,129,0.12)' : 'var(--bg-surface)'};font-size:12px;`
                }, [
                  el('strong', { text: `Vùng ${zb.zone}: ${zb.correct}/${zb.total} câu` }),
                  el('div', { style: 'margin-top:2px;color:var(--muted);', text: idx < stats.passedZonesSeq ? '✅ Đạt chuẩn (≥75% + tự điền)' : '🔒 Cần học củng cố từ đây' })
                ])
              )
            )
          ])
        );
        return;
      }

      if (mode === 'topic_output' || mode === 'tier_final' || mode === 'tier_skip' || mode === 'discipline') {
        const passed = stats.passed;
        summaryBannerNode.className = `tele-exam-result-banner tone-${passed ? 'emerald' : 'coral'}`;
        const titleTxt = passed
          ? `🏆 CHÚC MỪNG ĐẠT CHUẨN ĐẦU RA: ${stats.score10} / 10 điểm (${stats.correct}/${stats.total} câu đúng) • +${xpEarned} XP${hookResult?.onTimeBonus ? ' 🔥 (x2 XP Chiến Binh Kỷ Luật!)' : ''}`
          : `⚠️ CHƯA ĐẠT CHUẨN (${stats.score10} / 10 điểm — ${stats.correct}/${stats.total} câu đúng • Yêu cầu ${mode === 'tier_skip' ? '≥ 8.0 / 10 (16/20 câu)' : '> 5.0 / 10'})`;
        const subTxt = passed
          ? (mode === 'discipline'
              ? 'Bạn đã vượt qua Bài Rèn Kỷ Luật! Đồng hồ cam kết 72 giờ đã được gia hạn và Bài Thi Đầu Ra 20 câu đã mở khóa.'
              : (mode === 'tier_final' || mode === 'tier_skip')
              ? 'Bạn đã hoàn thành xuất sắc Bài Thi Cấp Độ, nhận Chứng Chỉ Vinh Danh 3D và mở khóa Chặng học tiếp theo!'
              : 'Chuyên đề tiếp theo đã chính thức được mở khóa! Hãy xem giải thích các câu bên dưới hoặc chuyển sang bài mới.')
          : 'Bài học tiếp theo vẫn đang khóa. Hãy đọc kỹ lời giải từng câu sai bên dưới, ôn lại 7 khối lý thuyết rồi bấm Tạo Đề Mới để thi lại nhé!';
        summaryBannerNode.replaceChildren(
          el('div', { style: 'display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;' }, [
            el('div', { style: 'flex:1;min-width:240px;' }, [
              el('strong', { style: 'font-size:16.8px;', text: titleTxt }),
              el('div', { style: 'font-size:13px;margin-top:4px;line-height:1.45;', text: subTxt })
            ]),
            el('div', { style: 'display:flex;gap:8px;flex-wrap:wrap;' }, [
              passed
                ? el('button', {
                    type: 'button',
                    className: 'emerald-action-btn',
                    text: mode === 'discipline' ? '🏅 Vào Thi Đầu Ra 20 Câu Ngay →' : (mode === 'tier_final' || mode === 'tier_skip') ? '🎖️ Xem Chứng Chỉ & Sang Chặng Mới →' : '🚀 Tiếp Tục Bài Học Mới Đã Mở Khóa →',
                    onClick: () => (onContinueAfterPass ? onContinueAfterPass(stats, hookResult) : onBack?.())
                  })
                : el('button', {
                    type: 'button',
                    className: 'emerald-action-btn',
                    text: `🔄 Đổi Đề ${stats.total} Câu Mới Để Thi Lại Ngay`,
                    onClick: () => onRetakeCommittedExam?.()
                  }),
              el('button', {
                type: 'button',
                className: 'outline-action-btn',
                text: '📖 Quay về ôn lại Lý thuyết',
                onClick: () => onBack?.()
              })
            ])
          ])
        );
        return;
      }

      if (mode === 'periodic_recall') {
        summaryBannerNode.className = 'tele-exam-result-banner tone-emerald';
        summaryBannerNode.replaceChildren(
          el('div', { style: 'display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;' }, [
            el('div', {}, [
              el('strong', { style: 'font-size:16.8px;', text: `🧠 Hoàn thành Ôn Tập Định Kỳ 3 Ngày: ${stats.score10} / 10 điểm (${stats.correct}/${stats.total} câu) • +${xpEarned} XP` }),
              el('div', { style: 'font-size:13px;margin-top:4px;', text: 'Đã cập nhật chu kỳ gợi nhớ 3 ngày tiếp theo. Tiến độ các bài đã mở khóa của bạn được giữ nguyên 100%!' })
            ]),
            el('button', {
              type: 'button',
              className: 'emerald-action-btn',
              text: '✓ Quay lại Lộ trình Ngữ pháp',
              onClick: () => onBack?.()
            })
          ])
        );
        return;
      }

      const gradeTone = stats.pct >= 80 ? 'emerald' : stats.pct >= 55 ? 'amber' : 'coral';
      summaryBannerNode.className = `tele-exam-result-banner tone-${gradeTone}`;
      summaryBannerNode.replaceChildren(
        el('div', { style: 'display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;' }, [
          el('div', {}, [
            el('strong', {
              style: 'font-size:17px;',
              text: `${autoByTimeout ? '⏰ Hết giờ! ' : '🎉 Đã chấm xong! '}Điểm số: ${stats.correct} / ${stats.total} câu đúng (${stats.pct}%) • +${xpEarned} XP`
            }),
            el('div', {
              style: 'font-size:13px;margin-top:4px;opacity:0.92;',
              text: `Thời gian hoàn thành: ${formatMMSS(durationSpent)}${studentName ? ` • Học viên: ${studentName}` : ''}${studentClass ? ` (${studentClass})` : ''} — Xem giải thích chi tiết và bấm 🔊 Nghe câu đúng bên dưới.`
            })
          ]),
          el('div', { style: 'display:flex;gap:8px;flex-wrap:wrap;' }, [
            stats.wrongSet.size > 0
              ? el('button', {
                  type: 'button',
                  className: 'emerald-action-btn',
                  text: `🔁 Làm lại riêng ${stats.wrongSet.size} câu sai`,
                  onClick: () => {
                    retryWrongOnly = true;
                    fullSubmitted = false;
                    checkedSections.clear();
                    for (const wid of stats.wrongSet) {
                      delete answers[wid];
                    }
                    summaryBannerNode.classList.add('hidden');
                    timerRunning = true;
                    renderSections();
                    syncProgressBar();
                  }
                })
              : null,
            el('button', {
              type: 'button',
              className: 'outline-action-btn',
              text: '↺ Làm mới toàn bộ đề',
              onClick: async () => {
                answers = {};
                aiAcceptedOverrides.clear();
                wrongItemIds.clear();
                retryWrongOnly = false;
                fullSubmitted = false;
                checkedSections.clear();
                remainingSeconds = (exam.durationMinutes || 45) * 60;
                timerRunning = true;
                summaryBannerNode.classList.add('hidden');
                const store = await readExamStore();
                delete store.drafts[exam.id];
                await writeExamStore(store);
                renderSections();
                syncProgressBar();
              }
            })
          ])
        ])
      );
    }

    function renderQuestionControl(sec, item, qIdx) {
      const effSec = item.qType ? { ...sec, type: item.qType } : sec;
      sec = effSec;
      const isSectionChecked = fullSubmitted || checkedSections.has('ALL') || checkedSections.has(sec.id);
      const grade = gradeItemSmart(sec, item, answers[item.id], examLang);
      const isRight = grade.isCorrect || aiAcceptedOverrides.has(item.id);

      let inputArea = null;

      if (sec.type === 'verb_fill' || sec.type === 'dialogue') {
        // Render exact inline <input> boxes right at each blank position in the sentence!
        const parts = item.prompt.split(/_{3,}/g);
        const blankCount = Math.max(1, (item.blanks || []).length);
        const curArr = Array.isArray(answers[item.id])
          ? [...answers[item.id]]
          : new Array(blankCount).fill(typeof answers[item.id] === 'string' ? answers[item.id] : '');

        const inlineLine = el('div', { className: 'tele-exam-inline-sentence' }, [
          sec.type === 'dialogue'
            ? el('span', { className: `tele-dlg-speaker spk-${item.speaker}`, text: `${item.speaker}:` })
            : el('strong', { className: 'tele-q-num', text: `${qIdx + 1}.` })
        ]);

        if (parts.length > 1) {
          for (let b = 0; b < parts.length; b++) {
            if (parts[b]) inlineLine.appendChild(document.createTextNode(parts[b]));
            if (b < parts.length - 1) {
              const bIdx = Math.min(b, blankCount - 1);
              const inp = el('input', {
                type: 'text',
                className: `tele-inline-blank-inp ${isSectionChecked ? (isRight ? 'is-correct' : 'is-wrong') : ''}`,
                placeholder: blankCount > 1 ? `Ô ${bIdx + 1}...` : 'Điền từ...',
                value: curArr[bIdx] || ''
              });
              inp.addEventListener('input', () => {
                curArr[bIdx] = inp.value;
                answers[item.id] = [...curArr];
                scheduleSaveDraft();
              });
              inlineLine.appendChild(inp);
            }
          }
        } else {
          inlineLine.appendChild(document.createTextNode(` ${item.prompt} `));
          const inp = el('input', {
            type: 'text',
            className: `tele-inline-blank-inp ${isSectionChecked ? (isRight ? 'is-correct' : 'is-wrong') : ''}`,
            placeholder: 'Điền đáp án...',
            value: curArr[0] || ''
          });
          inp.addEventListener('input', () => {
            curArr[0] = inp.value;
            answers[item.id] = [...curArr];
            scheduleSaveDraft();
          });
          inlineLine.appendChild(inp);
        }
        inputArea = inlineLine;
      } else if (sec.type === 'mcq') {
        const picked = typeof answers[item.id] === 'number' ? answers[item.id] : -1;
        inputArea = el('div', { className: 'tele-exam-q-stack' }, [
          el('div', { className: 'tele-exam-q-stem' }, [
            el('strong', { className: 'tele-q-num', text: `${qIdx + 1}. ` }),
            el('span', { text: item.prompt })
          ]),
          el('div', { className: 'tele-exam-mcq-grid' },
            item.options.map((optTxt, oIdx) => {
              let cls = 'tele-exam-mcq-btn';
              if (isSectionChecked) {
                if (oIdx === item.answerIndex) cls += ' is-correct';
                else if (oIdx === picked) cls += ' is-wrong';
              } else if (oIdx === picked) {
                cls += ' is-selected';
              }
              return el('button', {
                type: 'button',
                className: cls,
                text: `${['A', 'B', 'C', 'D'][oIdx]}. ${optTxt}`,
                onClick: () => {
                  answers[item.id] = oIdx;
                  scheduleSaveDraft();
                  renderSections();
                }
              });
            })
          )
        ]);
      } else if (sec.type === 'aux_fill') {
        const curVal = Array.isArray(answers[item.id]) ? (answers[item.id][0] || '') : (answers[item.id] || '');
        const inp = el('input', {
          type: 'text',
          className: `tele-inline-blank-inp ${isSectionChecked ? (isRight ? 'is-correct' : 'is-wrong') : ''}`,
          style: 'width:118px;',
          placeholder: 'Điền từ...',
          value: curVal
        });
        inp.addEventListener('input', () => {
          answers[item.id] = [inp.value];
          scheduleSaveDraft();
        });
        const parts = item.prompt.split(/_{3,}/);
        const chipRow = el('div', { className: 'tele-aux-quick-pills' },
          (sec.choices || []).map((ch) =>
            el('button', {
              type: 'button',
              className: `tele-aux-chip ${curVal.toLowerCase() === ch.toLowerCase() ? 'active' : ''}`,
              text: ch,
              onClick: () => {
                answers[item.id] = [ch];
                scheduleSaveDraft();
                renderSections();
              }
            })
          )
        );
        inputArea = el('div', { className: 'tele-exam-q-stack' }, [
          el('div', { className: 'tele-exam-inline-sentence' }, [
            el('strong', { className: 'tele-q-num', text: `${qIdx + 1}. ` }),
            parts[0] ? document.createTextNode(parts[0]) : null,
            inp,
            parts[1] ? document.createTextNode(parts[1]) : null
          ]),
          chipRow
        ]);
      } else if (sec.type === 'reorder') {
        const curStr = String(answers[item.id] || '');
        const textInp = el('input', {
          type: 'text',
          className: `form-control ${isSectionChecked ? (isRight ? 'tele-inp-ok' : 'tele-inp-err') : ''}`,
          placeholder: 'Bấm vào các thẻ từ phía trên để ghép nhanh HOẶC tự gõ câu hoàn chỉnh...',
          value: curStr
        });
        textInp.addEventListener('input', () => {
          answers[item.id] = textInp.value;
          scheduleSaveDraft();
        });

        const chipPool = el('div', { className: 'tele-word-chips-row' }, [
          ...item.tokens.map((tk) =>
            el('button', {
              type: 'button',
              className: 'tele-word-chip',
              text: tk,
              onClick: () => {
                const prev = String(textInp.value || '').trim();
                const isCjk = examLang === 'zh' || examLang === 'ja';
                const firstTok = examLang === 'en' ? `${tk.charAt(0).toUpperCase()}${tk.slice(1)}` : tk;
                const next = prev ? `${prev}${isCjk ? '' : ' '}${tk}` : firstTok;
                textInp.value = next;
                answers[item.id] = next;
                scheduleSaveDraft();
              }
            })
          ),
          el('button', {
            type: 'button',
            className: 'tele-word-chip clear',
            text: '↺ Xóa ghép lại',
            onClick: () => {
              textInp.value = '';
              answers[item.id] = '';
              scheduleSaveDraft();
            }
          })
        ]);

        inputArea = el('div', { className: 'tele-exam-q-stack' }, [
          el('div', { className: 'tele-exam-q-stem' }, [
            el('strong', { className: 'tele-q-num', text: `${qIdx + 1}. ` }),
            el('span', { style: 'color:var(--muted);font-size:13px;', text: item.tokens.join('  /  ') })
          ]),
          chipPool,
          textInp
        ]);
      } else {
        // rewrite, error_fix, cue_build, translate_vi_en
        const curStr = String(answers[item.id] || '');
        const placeholderMap = {
          rewrite: 'Viết lại câu hoàn chỉnh theo yêu cầu...',
          error_fix: 'Viết lại câu đúng HOẶC ghi: từ sai -> từ đúng',
          cue_build: 'Viết câu hoàn chỉnh từ các từ gợi ý...',
          translate_vi_en: `Nhập câu dịch ${langMeta.nameVi} của bạn...`
        };
        const textInp = el('input', {
          type: 'text',
          className: `form-control ${isSectionChecked ? (isRight ? 'tele-inp-ok' : 'tele-inp-err') : ''}`,
          placeholder: placeholderMap[sec.type] || 'Nhập câu trả lời...',
          value: curStr
        });
        textInp.addEventListener('input', () => {
          answers[item.id] = textInp.value;
          scheduleSaveDraft();
        });
        inputArea = el('div', { className: 'tele-exam-q-stack' }, [
          el('div', { className: 'tele-exam-q-stem' }, [
            el('strong', { className: 'tele-q-num', text: `${qIdx + 1}. ` }),
            el('span', { text: item.prompt })
          ]),
          textInp
        ]);
      }

      const explainNode = isSectionChecked
        ? el('div', { className: `tele-exam-q-explain ${isRight ? 'is-ok' : 'is-err'}` }, [
            el('div', { style: 'flex:1;' }, [
              el('strong', { text: isRight ? '✅ Chính xác! ' : `❌ Đáp án chuẩn: «${grade.expectedDisplay}» — ` }),
              el('span', { text: item.explain || '' })
            ]),
            item.fullAudio
              ? el('button', {
                  type: 'button',
                  className: 'tele-tiny-tts-btn',
                  text: '🔊 Nghe câu đúng',
                  onClick: () => speakEn(item.fullAudio)
                })
              : null
          ])
        : null;

      return el('div', {
        className: `tele-exam-question-card ${isSectionChecked ? (isRight ? 'card-ok' : 'card-err') : ''}`
      }, [
        inputArea,
        explainNode
      ]);
    }

    function renderSections() {
      if (!sectionsMountNode) return;
      sectionsMountNode.replaceChildren();

      exam.sections.forEach((sec) => {
        const visibleItems = retryWrongOnly
          ? sec.items.map((it, idx) => ({ it, idx })).filter(({ it }) => wrongItemIds.has(it.id))
          : sec.items.map((it, idx) => ({ it, idx }));

        if (visibleItems.length === 0) return;

        const isChecked = fullSubmitted || checkedSections.has('ALL') || checkedSections.has(sec.id);
        let secRight = 0;
        if (isChecked) {
          visibleItems.forEach(({ it }) => {
            const g = gradeItemSmart(sec, it, answers[it.id], examLang);
            if (g.isCorrect || aiAcceptedOverrides.has(it.id)) secRight += 1;
          });
        }

        const dialoguePlayBtn = sec.type === 'dialogue' && Array.isArray(sec.dialogueAudioTurns)
          ? el('button', {
              type: 'button',
              className: 'emerald-action-btn',
              style: 'height:32px;padding:0 12px;font-size:12px;',
              text: '🎭 Nghe hội thoại phân vai Nam – Nữ',
              onClick: async (ev) => {
                const btn = ev.currentTarget;
                btn.disabled = true;
                btn.textContent = `🔊 Đang phát hội thoại Nam – Nữ (${langMeta.nameVi})...`;
                await VS?.speakDialogue?.(sec.dialogueAudioTurns, { accent: langMeta.voiceAccent || langMeta.ttsLang || 'en-US' });
                btn.disabled = false;
                btn.textContent = '🎭 Nghe hội thoại phân vai Nam – Nữ';
              }
            })
          : null;

        const checkSectionBtn = (isStrictCommitted && !fullSubmitted) ? null : el('button', {
          type: 'button',
          className: isChecked ? 'emerald-action-btn' : 'outline-action-btn',
          style: 'height:32px;padding:0 12px;font-size:12px;',
          text: isChecked ? `✓ Đã chấm Bài ${sec.num} (${secRight}/${visibleItems.length})` : `✓ Kiểm tra Bài ${sec.num}`,
          onClick: async () => {
            checkedSections.add(sec.id);
            if (sec.type === 'translate_vi_en') {
              await tryAiSemanticTranslationCheck().catch(() => {});
            }
            renderSections();
          }
        });

        sectionsMountNode.appendChild(
          el('section', { className: 'tele-panel-card tele-exam-section-card' }, [
            el('div', { className: 'tele-exam-sec-head' }, [
              el('div', {}, [
                el('h4', { style: 'font-size:16px;font-weight:800;color:var(--text);', text: sec.title }),
                el('p', { className: 'section-sub', style: 'margin-top:2px;', text: sec.instruction })
              ]),
              el('div', { style: 'display:flex;gap:8px;flex-wrap:wrap;align-items:center;' }, [
                dialoguePlayBtn,
                checkSectionBtn
              ])
            ]),
            el('div', { className: 'tele-exam-questions-list' },
              visibleItems.map(({ it, idx }) => renderQuestionControl(sec, it, idx))
            )
          ])
        );
      });
    }

    async function initRunner() {
      const store = await readExamStore();
      const savedDraft = store.drafts?.[exam.id];
      if (savedDraft && typeof savedDraft === 'object') {
        studentName = savedDraft.studentName || '';
        studentClass = savedDraft.studentClass || '';
        answers = savedDraft.answers && typeof savedDraft.answers === 'object' ? { ...savedDraft.answers } : {};
        if (typeof savedDraft.remainingSeconds === 'number' && savedDraft.remainingSeconds > 0) {
          remainingSeconds = savedDraft.remainingSeconds;
        }
      }

      const nameInp = el('input', {
        type: 'text',
        className: 'form-control',
        style: 'max-width:210px;height:34px;font-size:12.5px;',
        placeholder: 'Họ và tên học viên...',
        value: studentName
      });
      nameInp.addEventListener('input', () => { studentName = nameInp.value; scheduleSaveDraft(); });

      const classInp = el('input', {
        type: 'text',
        className: 'form-control',
        style: 'max-width:120px;height:34px;font-size:12.5px;',
        placeholder: 'Lớp / Nhóm...',
        value: studentClass
      });
      classInp.addEventListener('input', () => { studentClass = classInp.value; scheduleSaveDraft(); });

      clockNode = el('div', { className: 'tele-exam-timer-pill', text: `⏱ ${formatMMSS(remainingSeconds)}` });
      pauseTimerBtn = el('button', {
        type: 'button',
        className: 'outline-action-btn',
        style: 'height:34px;padding:0 11px;font-size:12px;',
        text: '⏸ Tạm dừng',
        onClick: () => {
          timerRunning = !timerRunning;
          pauseTimerBtn.textContent = timerRunning ? '⏸ Tạm dừng' : '▶ Tiếp tục đếm';
        }
      });

      progressFillNode = el('div', { className: 'sb-xp-fill', style: 'width:0%;' });
      progressTextNode = el('span', { style: 'font-size:12px;font-weight:800;color:var(--emerald);', text: `0 / ${exam.totalQuestions} câu` });
      summaryBannerNode = el('div', { className: 'hidden' });
      sectionsMountNode = el('div', { className: 'tele-exam-sections-stack' });

      const voiceQuickBtn = el('button', {
        type: 'button',
        className: 'outline-action-btn',
        style: 'height:34px;padding:0 11px;font-size:12px;',
        text: '🎙️ Giọng Neural'
      });
      VS?.bindHeaderVoiceControl?.(voiceQuickBtn);

      const headerCard = el('div', { className: 'tele-panel-card tele-exam-sticky-header' }, [
        el('div', { style: 'display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap;' }, [
          el('div', {}, [
            el('div', { style: 'display:flex;gap:8px;align-items:center;margin-bottom:4px;flex-wrap:wrap;' }, [
              el('button', {
                type: 'button',
                className: 'outline-action-btn',
                style: 'height:30px;padding:0 10px;font-size:12px;',
                text: '← Quay lại Chuyên đề',
                onClick: () => {
                  stopTimerLoop();
                  onBack?.();
                }
              }),
              el('span', {
                className: 'pill-badge emerald',
                text: exam.level === 1 ? '🟢 Cấp độ 1 · Cơ bản' : exam.level === 2 ? '🟡 Cấp độ 2 · Vận dụng' : '🔴 Cấp độ 3 · Thực chiến'
              }),
              el('span', { className: 'pill-badge teal', text: exam.committedMode ? `${exam.totalQuestions} câu • Thang điểm 10` : `${exam.totalQuestions} câu • 9 dạng bài` })
            ]),
            el('h3', { style: 'font-size:18px;font-weight:800;color:var(--text);', text: exam.title }),
            el('p', { className: 'section-sub', text: exam.subtitle })
          ]),
          el('div', { style: 'display:flex;gap:8px;align-items:center;flex-wrap:wrap;' }, [
            clockNode,
            isStrictCommitted ? null : pauseTimerBtn,
            voiceQuickBtn,
            el('button', {
              type: 'button',
              className: 'outline-action-btn',
              style: 'height:34px;padding:0 12px;font-size:12px;',
              text: '🖨️ Xuất / In phiếu đề PDF',
              onClick: () => openPrintableExamPdfWindow(exam, studentName, studentClass)
            }),
            el('button', {
              type: 'button',
              className: 'emerald-action-btn',
              style: 'height:34px;padding:0 14px;font-size:12.5px;',
              text: '✅ Nộp & Chấm toàn bộ đề',
              onClick: () => submitFullExam(false)
            })
          ])
        ]),
        el('div', { style: 'display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;padding-top:8px;border-top:1px dashed var(--border);' }, [
          el('div', { style: 'display:flex;gap:8px;align-items:center;flex-wrap:wrap;' }, [
            nameInp,
            classInp
          ]),
          el('div', { style: 'display:flex;align-items:center;gap:10px;flex:1;min-width:220px;' }, [
            el('div', { className: 'sb-xp-track', style: 'flex:1;' }, [progressFillNode]),
            progressTextNode
          ])
        ])
      ]);

      container.replaceChildren(headerCard, summaryBannerNode, sectionsMountNode);
      syncProgressBar();
      renderSections();
      startTimerLoop();
    }

    initRunner();
    return { destroy: stopTimerLoop };
  }

  root.TeleCore.GrammarExamRunner = {
    EXAM_STORAGE_KEY,
    canonicalizeEnglishAnswer,
    gradeItemSmart,
    readExamStore,
    writeExamStore,
    openPrintableExamPdfWindow,
    renderTopicExamShelf,
    mountExamWorksheetRunner
  };
})();
