/*! Tele Language v5.5.0 Protected Build | Copyright (c) Lee Quang Thang (thang13108@gmail.com) | RSA-2048 Tamper-Sealed */
(() => {
  const root = typeof globalThis !== 'undefined' ? globalThis : window;
  root.TeleCore = root.TeleCore || {};
  if (root.TeleCore.__DESK_CUSTOMIZER_LOADED__) return;
  root.TeleCore.__DESK_CUSTOMIZER_LOADED__ = true;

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

  let cachedPolaroidObjUrl = '';
  let cachedPolaroidKey = '';

  async function resolvePolaroidImageSrc(polaroidData) {
    if (!polaroidData) return '';
    if (polaroidData.idbKey) {
      if (polaroidData.idbKey === cachedPolaroidKey && cachedPolaroidObjUrl) return cachedPolaroidObjUrl;
      const rec = await root.TeleCore?.IDB?.idbGet?.('polaroids', polaroidData.idbKey);
      if (rec?.blob instanceof Blob) {
        if (cachedPolaroidObjUrl) URL.revokeObjectURL(cachedPolaroidObjUrl);
        cachedPolaroidObjUrl = URL.createObjectURL(rec.blob);
        cachedPolaroidKey = polaroidData.idbKey;
        return cachedPolaroidObjUrl;
      }
      if (typeof rec?.dataUrl === 'string') return rec.dataUrl;
    }
    return root.TeleCore?.Schema?.sanitizeHttpsUrl?.(polaroidData.imageUrl || '') || '';
  }

  async function renderDeskWidgetsStrip(mountNode, deskConfig, onDeskMutate, onJumpMySpace = null) {
    if (!mountNode) return;
    const Schema = root.TeleCore?.Schema;
    const desk = Schema?.ensureValidDesk ? Schema.ensureValidDesk(deskConfig) : deskConfig;
    const visibleKeys = (desk.widgetOrder || ['polaroid', 'stickyNote', 'countdown']).filter(
      (k) => desk.widgetsVisible?.[k] !== false
    );
    if (visibleKeys.length === 0) {
      mountNode.replaceChildren();
      mountNode.classList.add('hidden');
      return;
    }
    mountNode.classList.remove('hidden');
    const polSrc = await resolvePolaroidImageSrc(desk.polaroidData);
    const cards = [];

    for (const key of visibleKeys) {
      if (key === 'polaroid') {
        const POLAROID_PRESET_SPOTS = [
          { id: 'hallstatt', label: 'Hallstatt · Áo', caption: 'Bình minh soi bóng hồ núi Hallstatt', url: 'assets/wallpapers/alpine-hallstatt-glow.jpg' },
          { id: 'vn_islands', label: 'Hoàng Sa – Trường Sa · Việt Nam', caption: 'Bình minh biển đảo thiêng liêng Tổ quốc', url: 'assets/wallpapers/vn-archipelago-sunrise.jpg' },
          { id: 'halong', label: 'Vịnh Hạ Long · Việt Nam', caption: 'Sương sớm ngọc bích trên Vịnh Hạ Long', url: 'assets/wallpapers/vn-halong-dawn.jpg' },
          { id: 'kyoto', label: 'Kyoto · Nhật Bản', caption: 'Lá phong mùa thu nơi góc phố cổ Kyoto', url: 'assets/wallpapers/kyoto-autumn-mist.jpg' },
          { id: 'rainy', label: 'Cozy Rainy Sanctuary', caption: 'Tiếng mưa dịu êm bên bàn học tối', url: 'assets/wallpapers/cozy-rainy-sanctuary.jpg' },
          { id: 'aurora', label: 'Indigo Aurora · Bắc Âu', caption: 'Dải cực quang xanh thẳm trên bầu trời đêm', url: 'assets/wallpapers/studio-indigo-aurora.jpg' }
        ];

        const openPolaroidQuickEditor = () => {
          const modalBackdrop = document.getElementById('actionModal');
          const modalTitle = document.getElementById('modalTitle');
          const modalBody = document.getElementById('modalBody');
          if (!modalBackdrop || !modalBody) return;
          if (modalTitle) modalTitle.textContent = '📸 Tùy Chỉnh Khung Ảnh Polaroid & Địa Điểm Bàn Học';

          const curLoc = desk.polaroidData?.locationTag || 'Hallstatt · Áo';
          const curCap = desk.polaroidData?.caption || 'Kỷ niệm hành trình';
          const locInp = el('input', { type: 'text', className: 'form-control', value: curLoc, placeholder: 'Nhập địa điểm yêu thích (VD: Hải Phòng · Việt Nam, Kyoto...)...' });
          const capInp = el('input', { type: 'text', className: 'form-control', value: curCap, placeholder: 'Lời nhắn / Châm ngôn dưới khung ảnh Polaroid...' });
          const statusMsg = el('div', { className: 'feedback-line' });
          const fileInp = el('input', { type: 'file', accept: 'image/*', className: 'hidden' });

          let pendingPresetUrl = '';
          let pendingIdbKey = '';

          const presetGrid = el('div', { style: 'display:grid;grid-template-columns:repeat(auto-fill,minmax(165px,1fr));gap:8px;margin:6px 0;' },
            POLAROID_PRESET_SPOTS.map((sp) =>
              el('button', {
                type: 'button',
                className: 'outline-action-btn',
                style: 'display:flex;flex-direction:column;align-items:flex-start;gap:5px;padding:7px;height:auto;text-align:left;',
                onClick: () => {
                  pendingPresetUrl = sp.url;
                  pendingIdbKey = '';
                  locInp.value = sp.label;
                  capInp.value = sp.caption;
                  statusMsg.style.color = 'var(--emerald)';
                  statusMsg.textContent = `✓ Đã chọn danh thắng: ${sp.label}`;
                }
              }, [
                el('img', { src: sp.url, alt: sp.label, style: 'width:100%;height:74px;object-fit:cover;border-radius:7px;' }),
                el('strong', { style: 'font-size:11.8px;line-height:1.3;', text: `📍 ${sp.label}` })
              ])
            )
          );

          fileInp.addEventListener('change', async () => {
            const f = fileInp.files?.[0];
            if (!f) return;
            const idbKey = `polaroid_user_${Date.now()}`;
            await root.TeleCore?.IDB?.idbPut?.('polaroids', { id: idbKey, blob: f, mime: f.type, createdAt: Date.now() }, idbKey);
            pendingIdbKey = idbKey;
            pendingPresetUrl = '';
            statusMsg.style.color = 'var(--emerald)';
            statusMsg.textContent = `✓ Đã nạp ảnh cá nhân "${f.name}" (${(f.size / 1024 / 1024).toFixed(2)} MB) vào IndexedDB!`;
          });

          const saveBtn = el('button', {
            type: 'button',
            className: 'emerald-action-btn',
            text: '💾 Lưu Khung Ảnh Polaroid',
            onClick: async () => {
              desk.polaroidData = {
                ...(desk.polaroidData || {}),
                locationTag: locInp.value.trim() || 'Hallstatt · Áo',
                caption: capInp.value.trim() || 'Kỷ niệm hành trình',
                pinnedDate: new Date().toLocaleDateString('vi-VN')
              };
              if (pendingIdbKey) {
                desk.polaroidData.idbKey = pendingIdbKey;
                desk.polaroidData.imageUrl = '';
              } else if (pendingPresetUrl) {
                desk.polaroidData.imageUrl = pendingPresetUrl;
                desk.polaroidData.idbKey = '';
              }
              await onDeskMutate?.(desk, false);
              if (root.TeleCore?.StudioMotion?.gracefulHide) root.TeleCore.StudioMotion.gracefulHide(modalBackdrop); else modalBackdrop.classList.add('hidden');
              renderDeskWidgetsStrip(mountNode, desk, onDeskMutate, onJumpMySpace);
            }
          });

          modalBody.replaceChildren(
            el('div', { className: 'form-label', style: 'margin-top:0;', text: '1. Chọn nhanh danh thắng sắc nét có sẵn hoặc tải ảnh cá nhân (IndexedDB không giới hạn):' }),
            presetGrid,
            el('div', { style: 'display:flex;gap:8px;align-items:center;margin:4px 0;' }, [
              el('button', { type: 'button', className: 'outline-action-btn', text: '📂 Tải ảnh cá nhân từ máy tính (2K/4K)', onClick: () => fileInp.click() }),
              fileInp
            ]),
            el('label', { className: 'form-label', text: '2. Nhãn địa điểm (📍 Địa điểm):' }),
            locInp,
            el('label', { className: 'form-label', text: '3. Lời đề tặng / Châm ngôn dưới khung ảnh:' }),
            capInp,
            statusMsg,
            saveBtn
          );
          if (root.TeleCore?.StudioMotion?.gracefulShow) root.TeleCore.StudioMotion.gracefulShow(modalBackdrop); else modalBackdrop.classList.remove('hidden');
        };

        const fallbackSvg = Schema?.HALLSTATT_SCENIC_FALLBACK_SVG || '';
        const rawPolUrl = polSrc || desk.polaroidData?.imageUrl || 'assets/wallpapers/alpine-hallstatt-glow.jpg';
        const polImg = el('img', {
          className: 'tele-polaroid-img',
          src: rawPolUrl || Schema?.DEFAULT_HALLSTATT_POLAROID_URL || fallbackSvg,
          alt: desk.polaroidData?.caption || 'Kỷ niệm hành trình',
          style: 'cursor:pointer;',
          title: 'Bấm để đổi ảnh kỷ niệm hoặc chọn địa điểm mới',
          onClick: openPolaroidQuickEditor
        });
        polImg.addEventListener('error', () => {
          if (polImg.src && !polImg.src.includes('alpine-hallstatt-glow.jpg')) {
            polImg.src = 'assets/wallpapers/alpine-hallstatt-glow.jpg';
          } else if (fallbackSvg && polImg.src !== fallbackSvg) {
            polImg.src = fallbackSvg;
          }
        });
        cards.push(
          el('div', { className: 'tele-desk-widget widget-polaroid' }, [
            el('div', { className: 'tele-polaroid-frame' }, [
              el('span', { className: 'tele-washi-tape' }),
              el('div', { className: 'tele-polaroid-photo-box', style: 'position:relative;' }, [
                polImg,
                el('button', {
                  type: 'button',
                  className: 'tele-polaroid-edit-chip',
                  title: 'Đổi ảnh & địa điểm Polaroid',
                  text: '📸 Đổi ảnh',
                  onClick: (ev) => { ev.stopPropagation(); openPolaroidQuickEditor(); }
                })
              ]),
              el('div', {
                className: 'tele-polaroid-caption',
                style: 'cursor:pointer;',
                title: 'Bấm để sửa lời nhắn dưới khung ảnh',
                text: desk.polaroidData?.caption || 'Kỷ niệm hành trình',
                onClick: openPolaroidQuickEditor
              }),
              el('div', { className: 'tele-polaroid-meta' }, [
                el('button', {
                  type: 'button',
                  className: 'tele-polaroid-loc-btn',
                  title: 'Bấm để chọn danh thắng hoặc đổi địa điểm Polaroid',
                  text: `📍 ${desk.polaroidData?.locationTag || 'Hallstatt · Áo'} ▾`,
                  onClick: openPolaroidQuickEditor
                }),
                el('span', { text: desk.polaroidData?.pinnedDate || '' })
              ])
            ])
          ])
        );
      } else if (key === 'stickyNote') {
        const area = el('textarea', {
          className: 'tele-sticky-textarea',
          rows: '4',
          placeholder: 'Viết ghi chú nhanh, từ vựng cần nhớ hoặc lời nhắn cho bản thân...'
        });
        area.value = desk.stickyNoteText || '';
        let debounceT = null;
        area.addEventListener('input', () => {
          clearTimeout(debounceT);
          debounceT = setTimeout(() => {
            desk.stickyNoteText = area.value;
            onDeskMutate?.(desk, false);
          }, 350);
        });
        cards.push(
          el('div', { className: 'tele-desk-widget widget-sticky' }, [
            el('div', { className: 'tele-widget-head' }, [
              el('strong', { text: '📝 Giấy Ghi Chú Bàn Học' }),
              el('span', { className: 'tele-widget-sub', text: 'Tự lưu' })
            ]),
            area
          ])
        );
      } else if (key === 'countdown') {
        const targetStr = desk.goalCountdown?.targetDate || '2027-03-01';
        const targetMs = new Date(`${targetStr}T00:00:00`).getTime();
        const diffDays = Number.isNaN(targetMs)
          ? 30
          : Math.max(0, Math.ceil((targetMs - Date.now()) / (24 * 60 * 60 * 1000)));
        cards.push(
          el('div', { className: 'tele-desk-widget widget-countdown' }, [
            el('div', { className: 'tele-widget-head' }, [
              el('strong', { text: '⏳ Đếm Ngược Mục Tiêu' }),
              onJumpMySpace
                ? el('button', { type: 'button', className: 'tele-tiny-link-btn', text: 'Sửa', onClick: onJumpMySpace })
                : null
            ]),
            el('div', { className: 'tele-countdown-big' }, [
              el('strong', { text: String(diffDays) }),
              el('span', { text: ' ngày còn lại' })
            ]),
            el('div', { className: 'tele-countdown-goal-title', text: desk.goalCountdown?.title || 'Mục tiêu ngoại ngữ' }),
            el('div', { className: 'tele-countdown-date', text: `📅 Mốc đích: ${targetStr}` })
          ])
        );
      }
    }
    mountNode.replaceChildren(...cards.filter(Boolean));
  }

  function buildSubtitleStylerStudioCard({ getSubConfig, getDeskConfig, onSubConfigChange }) {
    const Styler = root.TeleCore?.SubtitleStyler;
    const cfg = { ...(getSubConfig() || {}) };
    const previewBox = el('div', { className: 'tele-cinema-preview-stage scene-dark' });
    const previewSubCard = el('div', { className: 'tele-cinema-sub-mock' });
    const previewEn = el('div', { className: 'tele-mock-en' }, [
      'We can ',
      el('span', { className: 'tele-mock-hl', text: 'figure out' }),
      ' what matters ',
      el('span', { className: 'tele-mock-dict', text: 'm___t' }),
      ' in life.'
    ]);
    const previewVi = el('div', { className: 'tele-mock-vi', text: 'Chúng ta có thể tìm ra điều gì thực sự quan trọng nhất trong cuộc sống.' });
    previewSubCard.append(previewEn, previewVi);

    const refreshPreview = () => {
      const worldId = getDeskConfig?.()?.worldTheme || 'deep-ocean';
      Styler?.applyVarsToElement?.(previewBox, cfg, worldId);
      previewBox.classList.toggle('scene-bright', cfg.previewScene === 'bright');
      previewBox.classList.toggle('scene-dark', cfg.previewScene !== 'bright');
    };

    const sceneSwitchBtn = el('button', {
      type: 'button',
      className: 'outline-action-btn',
      style: 'padding:4px 10px;font-size:11.5px;',
      text: cfg.previewScene === 'bright' ? '☀️ Cảnh Sáng Ngoài Trời' : '🌙 Cảnh Tối Rạp Phim',
      onClick: () => {
        cfg.previewScene = cfg.previewScene === 'bright' ? 'dark' : 'bright';
        sceneSwitchBtn.textContent = cfg.previewScene === 'bright' ? '☀️ Cảnh Sáng Ngoài Trời' : '🌙 Cảnh Tối Rạp Phim';
        refreshPreview();
        onSubConfigChange(cfg);
      }
    });

    previewBox.append(
      el('div', { className: 'tele-cinema-preview-top' }, [
        el('span', { text: '🎬 XEM TRƯỚC PHỤ ĐỀ YOUTUBE / NETFLIX / TED / COURSERA' }),
        sceneSwitchBtn
      ]),
      previewSubCard
    );

    const presetsWrap = el('div', { className: 'tele-pill-group' });
    (Styler?.CINEMA_PRESETS || []).forEach((pr) => {
      const btn = el('button', {
        type: 'button',
        className: `tele-filter-pill ${cfg.presetId === pr.id ? 'active' : ''}`,
        text: pr.label,
        onClick: () => {
          Object.assign(cfg, pr.config, { presetId: pr.id });
          presetsWrap.querySelectorAll('button').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          syncInputsFromCfg();
          refreshPreview();
          onSubConfigChange(cfg);
        }
      });
      presetsWrap.appendChild(btn);
    });

    const enColorInp = el('input', { type: 'color', value: cfg.enColor || '#FFFFFF', className: 'tele-color-swatch-inp' });
    const enOpInp = el('input', { type: 'range', min: '40', max: '100', value: String(cfg.enOpacity ?? 100), className: 'emerald-range' });
    const viColorInp = el('input', { type: 'color', value: cfg.viColor || '#99F6E4', className: 'tele-color-swatch-inp' });
    const viOpInp = el('input', { type: 'range', min: '40', max: '100', value: String(cfg.viOpacity ?? 95), className: 'emerald-range' });
    const hlColorInp = el('input', { type: 'color', value: cfg.highlightColor || '#6EE7B7', className: 'tele-color-swatch-inp' });
    const dictColorInp = el('input', { type: 'color', value: cfg.dictationBlankColor || '#FBBF24', className: 'tele-color-swatch-inp' });
    const boxColorInp = el('input', { type: 'color', value: cfg.boxBgColor || '#0B1310', className: 'tele-color-swatch-inp' });
    const boxOpInp = el('input', { type: 'range', min: '0', max: '95', value: String(cfg.boxBgOpacity ?? 82), className: 'emerald-range' });
    const boxOpLbl = el('strong', { text: `${cfg.boxBgOpacity ?? 82}%` });
    const sizeInp = el('input', { type: 'range', min: '14', max: '38', value: String(cfg.enFontSize ?? 22), className: 'emerald-range' });
    const sizeLbl = el('strong', { text: `${cfg.enFontSize ?? 22}px` });
    const offsetInp = el('input', { type: 'range', min: '24', max: '170', value: String(cfg.verticalOffsetPx ?? 66), className: 'emerald-range' });
    const offsetLbl = el('strong', { text: `${cfg.verticalOffsetPx ?? 66}px` });

    const edgeSel = el('select', { className: 'form-control' });
    (Styler?.EDGE_MODES || []).forEach((em) => {
      const opt = el('option', { value: em.id, text: em.label });
      if (cfg.edgeMode === em.id) opt.selected = true;
      edgeSel.appendChild(opt);
    });

    const fontSel = el('select', { className: 'form-control' }, [
      el('option', { value: 'humanist', text: 'Plus Jakarta / Sans Hiện Đại' }),
      el('option', { value: 'serif', text: 'Cinema Editorial Serif' }),
      el('option', { value: 'rounded', text: 'Rounded Mềm Mại' }),
      el('option', { value: 'mono', text: 'Studio Monospace' })
    ]);
    fontSel.value = cfg.fontFamily || 'humanist';

    function syncInputsFromCfg() {
      enColorInp.value = cfg.enColor || '#FFFFFF';
      enOpInp.value = String(cfg.enOpacity ?? 100);
      viColorInp.value = cfg.viColor || '#99F6E4';
      viOpInp.value = String(cfg.viOpacity ?? 95);
      hlColorInp.value = cfg.highlightColor || '#6EE7B7';
      dictColorInp.value = cfg.dictationBlankColor || '#FBBF24';
      boxColorInp.value = cfg.boxBgColor || '#0B1310';
      boxOpInp.value = String(cfg.boxBgOpacity ?? 82);
      boxOpLbl.textContent = `${cfg.boxBgOpacity ?? 82}%`;
      sizeInp.value = String(cfg.enFontSize ?? 22);
      sizeLbl.textContent = `${cfg.enFontSize ?? 22}px`;
      offsetInp.value = String(cfg.verticalOffsetPx ?? 66);
      offsetLbl.textContent = `${cfg.verticalOffsetPx ?? 66}px`;
      edgeSel.value = cfg.edgeMode || 'shadow';
      fontSel.value = cfg.fontFamily || 'humanist';
    }

    const bindUpdate = (fn) => () => {
      cfg.presetId = 'custom';
      fn();
      refreshPreview();
      onSubConfigChange(cfg);
    };

    enColorInp.addEventListener('input', bindUpdate(() => { cfg.enColor = enColorInp.value; }));
    enOpInp.addEventListener('input', bindUpdate(() => { cfg.enOpacity = Number(enOpInp.value); }));
    viColorInp.addEventListener('input', bindUpdate(() => { cfg.viColor = viColorInp.value; }));
    viOpInp.addEventListener('input', bindUpdate(() => { cfg.viOpacity = Number(viOpInp.value); }));
    hlColorInp.addEventListener('input', bindUpdate(() => { cfg.highlightColor = hlColorInp.value; }));
    dictColorInp.addEventListener('input', bindUpdate(() => { cfg.dictationBlankColor = dictColorInp.value; }));
    boxColorInp.addEventListener('input', bindUpdate(() => { cfg.boxBgColor = boxColorInp.value; }));
    boxOpInp.addEventListener('input', bindUpdate(() => {
      cfg.boxBgOpacity = Number(boxOpInp.value);
      boxOpLbl.textContent = `${cfg.boxBgOpacity}%`;
    }));
    sizeInp.addEventListener('input', bindUpdate(() => {
      cfg.enFontSize = Number(sizeInp.value);
      sizeLbl.textContent = `${cfg.enFontSize}px`;
    }));
    offsetInp.addEventListener('input', bindUpdate(() => {
      cfg.verticalOffsetPx = Number(offsetInp.value);
      offsetLbl.textContent = `${cfg.verticalOffsetPx}px`;
    }));
    edgeSel.addEventListener('change', bindUpdate(() => { cfg.edgeMode = edgeSel.value; }));
    fontSel.addEventListener('change', bindUpdate(() => { cfg.fontFamily = fontSel.value; }));

    refreshPreview();

    return el('div', { className: 'tele-panel-card' }, [
      el('div', { className: 'tele-card-kicker', text: '🎬 XƯỞNG PHỐI MÀU PHỤ ĐỀ SONG NGỮ ĐIỆN ẢNH' }),
      el('h3', { text: 'Phối Màu Phụ Đề Song Ngữ (Đồng Bộ Trực Tiếp Lên Video)' }),
      el('p', { className: 'section-sub', style: 'margin-bottom:12px;', text: 'Tinh chỉnh độc lập màu Tiếng Anh, Tiếng Việt, từ khóa Alt+Shift+S, ô khuyết Dictation và viền chữ rạp chiếu phim.' }),
      previewBox,
      el('div', { style: 'margin:12px 0;' }, [presetsWrap]),
      el('div', { className: 'tele-desk-grid-4' }, [
        el('div', { className: 'tele-color-ctrl-box' }, [
          el('label', { className: 'form-label', text: '🎬 Màu Sub Gốc' }),
          el('div', { style: 'display:flex;align-items:center;gap:8px;' }, [enColorInp, enOpInp])
        ]),
        el('div', { className: 'tele-color-ctrl-box' }, [
          el('label', { className: 'form-label', text: '🇻🇳 Màu Dịch Tiếng Việt' }),
          el('div', { style: 'display:flex;align-items:center;gap:8px;' }, [viColorInp, viOpInp])
        ]),
        el('div', { className: 'tele-color-ctrl-box' }, [
          el('label', { className: 'form-label', text: '🧩 Màu Cụm Từ (Alt+Shift+S)' }),
          hlColorInp
        ]),
        el('div', { className: 'tele-color-ctrl-box' }, [
          el('label', { className: 'form-label', text: '✍ Ô Trống Dictation' }),
          dictColorInp
        ])
      ]),
      (() => {
        const apChk = el('input', { type: 'checkbox', checked: Boolean(cfg.autoPauseSuggestEnabled) });
        const apSel = el('select', { className: 'form-control', style: 'max-width:210px;' }, [
          el('option', { value: '25', text: 'Giãn cách: 25 giây / lần' }),
          el('option', { value: '45', text: 'Giãn cách: 45 giây / lần (Mặc định)' }),
          el('option', { value: '90', text: 'Giãn cách: 90 giây / lần' })
        ]);
        apSel.value = String([25, 45, 90].includes(Number(cfg.autoPauseCooldownSec)) ? cfg.autoPauseCooldownSec : 45);
        apChk.addEventListener('change', () => {
          cfg.autoPauseSuggestEnabled = Boolean(apChk.checked);
          onSubConfigChange(cfg);
        });
        apSel.addEventListener('change', () => {
          cfg.autoPauseCooldownSec = Number(apSel.value) || 45;
          onSubConfigChange(cfg);
        });
        return el('div', {
          style: 'margin-top:12px;padding:11px 14px;border-radius:12px;border:1px solid var(--border);background:var(--bg-elevated);display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;'
        }, [
          el('label', { style: 'display:inline-flex;align-items:center;gap:9px;font-weight:700;font-size:13px;cursor:pointer;' }, [
            apChk,
            el('span', { text: '⏸ Tự dừng cuối câu thoại gợi ý từ/cụm mới vừa sức (i + 1)' })
          ]),
          apSel
        ]);
      })(),
      el('div', { className: 'tele-desk-grid-3', style: 'margin-top:12px;' }, [
        el('div', {}, [
          el('div', { style: 'display:flex;justify-content:space-between;' }, [
            el('label', { className: 'form-label', text: 'Nền Hộp Phụ Đề (0–95%)' }),
            boxOpLbl
          ]),
          el('div', { style: 'display:flex;align-items:center;gap:8px;' }, [boxColorInp, boxOpInp])
        ]),
        el('div', {}, [
          el('div', { style: 'display:flex;justify-content:space-between;' }, [
            el('label', { className: 'form-label', text: 'Cỡ Chữ Chính (14–38px)' }),
            sizeLbl
          ]),
          sizeInp
        ]),
        el('div', {}, [
          el('div', { style: 'display:flex;justify-content:space-between;' }, [
            el('label', { className: 'form-label', text: 'Độ Cao Phụ Đề (Offset)' }),
            offsetLbl
          ]),
          offsetInp
        ])
      ]),
      el('div', { className: 'settings-two-col', style: 'margin-top:12px;' }, [
        el('div', {}, [el('label', { className: 'form-label', text: 'Chế Độ Viền Chữ Điện Ảnh (Edge Mode)' }), edgeSel]),
        el('div', {}, [el('label', { className: 'form-label', text: 'Phông Chữ Phụ Đề' }), fontSel])
      ])
    ]);
  }

  function createMySpaceStudioController({
    getDeskConfig,
    getSubConfig,
    getUserProfile,
    onUpdateDesk,
    onUpdateSubConfig
  }) {
    let container = null;
    let activeThemeCat = 'all';
    let wpProvider = 'offline';
    let lastWpQuery = '';
    let lastWpItems = null;
    let lastWallStatus = '';
    let lastFeedStatus = '';
    let wardrobeExprPreview = 'idle';

    function render() {
      if (!container) return;
      const Schema = root.TeleCore?.Schema;
      const Worlds = root.TeleCore?.ThemeWorlds;
      const Mascot = root.TeleCore?.Mascot;
      const desk = Schema?.ensureValidDesk ? Schema.ensureValidDesk(getDeskConfig()) : getDeskConfig();
      const profile = Schema?.ensureValidProfile ? Schema.ensureValidProfile(getUserProfile()) : getUserProfile();

      const plaqueInp = el('input', { type: 'text', className: 'form-control', value: desk.plaqueTitle || 'Tele Language' });
      const nickInp = el('input', { type: 'text', className: 'form-control', value: desk.nickname || '' });
      const mottoInp = el('input', { type: 'text', className: 'form-control', value: desk.dailyMotto || '' });

      const goalPills = el('div', { className: 'tele-pill-group' });
      [5, 12, 20, 30].forEach((mins) => {
        const b = el('button', {
          type: 'button',
          className: `tele-filter-pill ${Number(desk.sessionGoalMins) === mins ? 'active' : ''}`,
          text: `⏱ ${mins} phút / ngày`,
          onClick: () => {
            desk.sessionGoalMins = mins;
            onUpdateDesk(desk, false);
            render();
          }
        });
        goalPills.appendChild(b);
      });

      const saveIdentityBtn = el('button', {
        type: 'button',
        className: 'emerald-action-btn',
        text: '✓ Lưu Bảng Tên & Châm Ngôn',
        onClick: () => {
          desk.plaqueTitle = plaqueInp.value.trim() || 'Tele Language';
          desk.nickname = nickInp.value.trim() || 'Bạn học chăm chỉ';
          desk.dailyMotto = mottoInp.value.trim() || 'Mỗi ngày tiến một bước nhỏ.';
          onUpdateDesk(desk, true);
          saveIdentityBtn.textContent = '✓ Đã cập nhật Bảng Tên!';
          setTimeout(() => { saveIdentityBtn.textContent = '✓ Lưu Bảng Tên & Châm Ngôn'; }, 1600);
        }
      });

      const identityCard = el('div', { className: 'tele-panel-card' }, [
        el('div', { className: 'tele-card-kicker', text: '🪧 1. BẢNG TÊN & MỤC TIÊU HÀNG NGÀY' }),
        el('h3', { text: 'Bảng Tên Cá Nhân & Mục Tiêu Phiên Học Hàng Ngày' }),
        el('div', { className: 'tele-desk-grid-3', style: 'margin-top:10px;' }, [
          el('div', {}, [el('label', { className: 'form-label', text: 'Nhãn Phụ Dưới Thương Hiệu "Tele Language"' }), plaqueInp]),
          el('div', {}, [el('label', { className: 'form-label', text: 'Biệt Danh Thân Mật Của Bạn' }), nickInp]),
          el('div', {}, [el('label', { className: 'form-label', text: 'Châm Ngôn Trên Banner Chào Mừng' }), mottoInp])
        ]),
        el('div', { style: 'margin-top:12px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;' }, [
          goalPills,
          saveIdentityBtn
        ])
      ]);

      // Category Filter Bar for 5 Theme Groups
      const themeCatPills = el('div', { className: 'tele-pill-group', style: 'margin-bottom:10px;' });
      (Worlds?.THEME_CATEGORIES || [{ id: 'all', labelVi: 'Tất cả chủ đề' }]).forEach((cat) => {
        themeCatPills.appendChild(
          el('button', {
            type: 'button',
            className: `tele-filter-pill ${activeThemeCat === cat.id ? 'active' : ''}`,
            text: cat.labelVi,
            onClick: () => {
              activeThemeCat = cat.id;
              render();
            }
          })
        );
      });

      const effectiveWorldIdNow = Worlds?.resolveEffectiveWorldThemeId
        ? Worlds.resolveEffectiveWorldThemeId(desk)
        : (desk.worldTheme || 'studio-indigo');

      const buildMascotThemeSyncBar = () => {
        const follows = desk.themeFollowsMascot !== false;
        const curMascotId = Mascot?.resolveActiveMascotVariant
          ? Mascot.resolveActiveMascotVariant(desk, false)
          : (desk.mascotOverride && desk.mascotOverride !== 'auto' ? desk.mascotOverride : 'puff');
        const mInfo = Mascot?.getMascotThemeInfo ? Mascot.getMascotThemeInfo(curMascotId) : null;
        return el('div', {
          style: `display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;padding:10px 13px;margin:10px 0 12px;border-radius:13px;background:var(--bg-elevated);border:1.5px solid ${follows ? 'var(--emerald)' : 'var(--border)'};`
        }, [
          el('div', { style: 'min-width:0;flex:1;' }, [
            el('strong', {
              style: 'display:block;font-size:12.6px;color:var(--text);',
              text: follows
                ? `🎨 Đang tự đổi màu giao diện theo Linh thú (${mInfo?.labelVi || curMascotId})`
                : '🔒 Đang khóa Chủ đề thủ công (giữ nguyên màu bạn tự chọn khi đổi phụ kiện)'
            }),
            el('small', {
              style: 'display:block;font-size:11.4px;color:var(--muted);margin-top:2px;',
              text: follows
                ? 'Khi đổi sang bất kỳ linh thú nào trong 6 nhân vật, giao diện tự chuyển sang tông màu đặc trưng của linh thú đó. Bạn vẫn có thể tự chọn Chủ đề bên dưới bất cứ lúc nào.'
                : 'Bấm nút bên phải hoặc chọn lại 1 trong 6 Linh thú để quay về chế độ tự đồng bộ màu theo Linh thú.'
            })
          ]),
          el('button', {
            type: 'button',
            className: follows ? 'emerald-action-btn' : 'outline-action-btn',
            style: 'height:34px;padding:0 13px;font-size:12px;white-space:nowrap;',
            text: follows ? '🎨 Tự đổi màu theo Linh thú: BẬT' : '🎨 Tự đổi màu theo Linh thú',
            onClick: async () => {
              if (!follows) {
                const synced = Mascot?.applyMascotSelectionToDesk
                  ? Mascot.applyMascotSelectionToDesk(desk, desk.mascotOverride || 'auto', { forceThemeSync: true })
                  : { ...desk, themeFollowsMascot: true, customWallpaperSource: 'none', bgPresetId: '', customAccentHex: '' };
                Object.assign(desk, synced);
              } else {
                desk.themeFollowsMascot = false;
                desk.worldTheme = effectiveWorldIdNow;
              }
              await onUpdateDesk(desk, true);
              render();
            }
          })
        ]);
      };

      const worldGrid = el('div', { className: 'tele-worlds-selector-grid' });
      const allWorlds = Object.values(Worlds?.WORLD_THEMES || {}).filter((w) => {
        if (activeThemeCat === 'all') return true;
        if (activeThemeCat === 'mascot') return Boolean(w.mascotId || w.alsoInMascot);
        return w.category === activeThemeCat;
      });
      allWorlds.forEach((w) => {
        const isCurrent = effectiveWorldIdNow === w.id && desk.customWallpaperSource === 'none';
        const swatch = el('button', {
          type: 'button',
          className: `tele-world-card-btn ${isCurrent ? 'active' : ''}`,
          onClick: () => {
            desk.worldTheme = w.id;
            desk.themeFollowsMascot = false;
            desk.customWallpaperSource = 'none';
            desk.bgPresetId = '';
            onUpdateDesk(desk, true);
            render();
          }
        }, [
          el('div', { className: 'tele-world-swatch-bar', style: `background:${w.light?.heroGrad || w.outerBg};` }, [
            el('span', { className: 'tele-world-mini-chip', style: `background:${w.light.shellBg};color:${w.light.text};`, text: w.badge }),
            el('span', { className: 'tele-world-palette-dots' }, [
              el('i', { style: `background:${w.light.sidebarBg};` }),
              el('i', { style: `background:${w.light.accent};` }),
              el('i', { style: `background:${w.light.accentSecondary};` })
            ])
          ]),
          el('strong', { text: w.nameVi }),
          el('small', { text: w.tagline })
        ]);
        worldGrid.appendChild(swatch);
      });

      // Instant GPU-Light Solid Colors & CSS Mesh Gradients
      const presetsList = (Worlds?.BACKGROUND_PRESETS || []).filter(
        (p) => activeThemeCat === 'all' || p.category === activeThemeCat
      );
      const meshAndSolidGrid = el('div', {
        style: 'display:grid;grid-template-columns:repeat(auto-fill,minmax(148px,1fr));gap:8px;margin-top:8px;'
      });
      presetsList.forEach((pr) => {
        const isPresetActive =
          (desk.customWallpaperSource === 'solid' || desk.customWallpaperSource === 'mesh') &&
          desk.bgPresetId === pr.id;
        meshAndSolidGrid.appendChild(
          el('button', {
            type: 'button',
            style: `display:flex;align-items:center;gap:8px;padding:7px 10px;border-radius:11px;border:1.5px solid ${isPresetActive ? 'var(--emerald)' : 'var(--border)'};background:var(--bg-surface);color:var(--text);cursor:pointer;text-align:left;font-size:12px;font-weight:700;`,
            onClick: async () => {
              desk.themeFollowsMascot = false;
              desk.customWallpaperSource = pr.kind;
              desk.bgPresetId = pr.id;
              await onUpdateDesk(desk, true);
              render();
            }
          }, [
            el('span', {
              style: `width:26px;height:26px;border-radius:7px;background:${pr.swatch};border:1px solid rgba(0,0,0,0.14);flex-shrink:0;`
            }),
            el('span', {
              style: 'overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1;',
              text: pr.labelVi
            })
          ])
        );
      });

      const customSolidInp = el('input', {
        type: 'color',
        value: /^#[0-9a-fA-F]{6}$/.test(desk.customSolidHex || '') ? desk.customSolidHex : '#EAE6DC',
        className: 'tele-color-swatch-inp',
        title: 'Chọn màu nền thuần bất kỳ (0ms GPU)'
      });
      customSolidInp.addEventListener('input', () => {
        desk.themeFollowsMascot = false;
        desk.customWallpaperSource = 'solid';
        desk.bgPresetId = 'custom-solid';
        desk.customSolidHex = customSolidInp.value;
        onUpdateDesk(desk, false);
      });

      const instantBgSection = el('div', {
        style: 'margin-top:14px;padding:12px 14px;border-radius:14px;background:var(--bg-elevated);border:1px solid var(--border);'
      }, [
        el('div', { style: 'display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;' }, [
          el('div', {}, [
            el('strong', { style: 'font-size:13px;color:var(--text);', text: '⚡ Màu Nền Thuần & CSS Mesh Gradient Nhẹ GPU (Tải Tức Thì 0ms)' }),
            el('p', { style: 'font-size:11.6px;color:var(--muted);margin-top:2px;', text: 'Đồng bộ mượt mà sang cả Dashboard, Popup và Side Panel không tốn băng thông.' })
          ]),
          el('label', { style: 'display:inline-flex;align-items:center;gap:6px;font-size:12px;font-weight:700;cursor:pointer;' }, [
            el('span', { text: '🎨 Tự chọn màu thuần:' }),
            customSolidInp
          ])
        ]),
        meshAndSolidGrid
      ]);

      const wallStatusMsg = el('div', {
        style: 'font-size:12.2px;font-weight:700;color:var(--emerald);min-height:18px;margin-top:6px;'
      });
      const readFileAsDataUrl = (fileObj) =>
        new Promise((resolve) => {
          const reader = new FileReader();
          reader.onload = () => resolve(typeof reader.result === 'string' ? reader.result : '');
          reader.onerror = () => resolve('');
          reader.readAsDataURL(fileObj);
        });

      const fileInp = el('input', { type: 'file', accept: 'image/*,.gif,.webp,.png,.jpg,.jpeg', className: 'hidden' });
      fileInp.addEventListener('change', async () => {
        const file = fileInp.files?.[0];
        if (!file) return;
        wallStatusMsg.style.color = 'var(--emerald)';
        wallStatusMsg.textContent = `⏳ Đang lưu «${file.name}» vào bộ nhớ IndexedDB...`;
        const dataUrl = await readFileAsDataUrl(file);
        const idbKey = `wall_${Date.now()}`;
        await root.TeleCore?.IDB?.idbPut?.('wallpapers', {
          id: idbKey,
          blob: file,
          dataUrl,
          name: file.name,
          createdAt: new Date().toISOString()
        });
        desk.themeFollowsMascot = false;
        desk.customWallpaperSource = 'idb';
        desk.customWallpaperIdbKey = idbKey;
        await onUpdateDesk(desk, true);
        render();
      });

      const wallUrlInp = el('input', {
        type: 'url',
        className: 'form-control',
        placeholder: 'Dán link ảnh nền / GIF trực tiếp (https://... hoặc data:image/...)...',
        value: desk.customWallpaperUrl || ''
      });

      const applyDirectUrlNow = async () => {
        const rawVal = wallUrlInp.value.trim();
        if (!rawVal) {
          wallStatusMsg.style.color = '#EF4444';
          wallStatusMsg.textContent = '⚠ Hãy dán đường dẫn ảnh (https://...) trước khi bấm Áp dụng URL.';
          wallUrlInp.focus();
          return;
        }
        let clean = '';
        if (rawVal.startsWith('data:image/') || rawVal.startsWith('chrome-extension://') || rawVal.startsWith('assets/')) {
          clean = Schema?.sanitizeHttpsUrl?.(rawVal) || rawVal;
        } else if (/^https?:\/\//i.test(rawVal)) {
          clean = Schema?.sanitizeHttpsUrl?.(rawVal.replace(/^http:\/\//i, 'https://')) || rawVal;
        }
        if (!clean) {
          wallStatusMsg.style.color = '#EF4444';
          wallStatusMsg.textContent = '⚠ Đường dẫn không hợp lệ — hãy dùng link bắt đầu bằng https://';
          return;
        }
        desk.themeFollowsMascot = false;
        desk.customWallpaperSource = 'url';
        desk.customWallpaperUrl = clean;
        await onUpdateDesk(desk, true);
        render();
      };

      wallUrlInp.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          applyDirectUrlNow();
        }
      });

      const applyWallUrlBtn = el('button', {
        type: 'button',
        className: 'outline-action-btn',
        text: 'Áp dụng URL',
        onClick: applyDirectUrlNow
      });

      const activeWallBanner = el('div', {
        className: desk.customWallpaperSource !== 'none' ? '' : 'hidden',
        style: 'margin-top:10px;padding:10px 12px;border-radius:12px;background:var(--bg-elevated);border:1.5px solid var(--emerald);display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;'
      });

      if (desk.customWallpaperSource !== 'none') {
        const thumbBox = el('div', {
          style: 'width:76px;height:44px;border-radius:8px;background:var(--bg-surface) center/cover no-repeat;border:1px solid var(--border);flex-shrink:0;'
        });
        let sourceDesc = '';
        if (desk.customWallpaperSource === 'url' && desk.customWallpaperUrl) {
          thumbBox.style.backgroundImage = `url("${desk.customWallpaperUrl.replace(/"/g, '%22')}")`;
          sourceDesc = `URL ảnh: ${desk.customWallpaperUrl}`;
        } else if (desk.customWallpaperSource === 'idb' && desk.customWallpaperIdbKey) {
          root.TeleCore?.ThemeWorlds?.resolveIdbWallpaperUrl?.(desk.customWallpaperIdbKey).then((u) => {
            if (u) thumbBox.style.backgroundImage = `url("${u.replace(/"/g, '%22')}")`;
          });
          sourceDesc = 'Nguồn: Ảnh / GIF tải từ máy (IndexedDB)';
        } else if (desk.customWallpaperSource === 'solid' || desk.customWallpaperSource === 'mesh') {
          const pr = Worlds?.getPresetById?.(desk.bgPresetId);
          thumbBox.style.background = pr?.swatch || desk.customSolidHex || 'var(--shell-bg)';
          sourceDesc = pr ? `Chế độ nhẹ GPU: ${pr.labelVi}` : `Màu nền thuần: ${desk.customSolidHex || ''}`;
        }

        activeWallBanner.append(
          el('div', { style: 'display:flex;align-items:center;gap:10px;min-width:0;' }, [
            thumbBox,
            el('div', { style: 'min-width:0;' }, [
              el('strong', { style: 'display:block;font-size:12.8px;color:var(--emerald);', text: '✓ Đang kích hoạt Nền Tùy Chỉnh (Đồng bộ Dashboard • Popup • Side Panel)' }),
              el('small', {
                style: 'display:block;color:var(--muted);font-size:11.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:440px;',
                text: sourceDesc
              })
            ])
          ]),
          el('button', {
            type: 'button',
            className: 'outline-action-btn',
            style: 'height:32px;padding:0 12px;font-size:12px;',
            text: '✕ Về mặc định Theme',
            onClick: async () => {
              desk.customWallpaperSource = 'none';
              desk.bgPresetId = '';
              await onUpdateDesk(desk, true);
              render();
            }
          })
        );
      }

      if (!Array.isArray(lastWpItems)) {
        lastWpItems = (root.TeleCore?.Schema?.BUNDLED_STUDIO_WALLPAPERS || []).map((it) => ({
          ...it,
          imageUrl: root.TeleCore?.Schema?.sanitizeHttpsUrl?.(it.imageUrl) || it.imageUrl,
          thumbUrl: root.TeleCore?.Schema?.sanitizeHttpsUrl?.(it.thumbUrl || it.imageUrl) || it.thumbUrl
        }));
      }
      if (lastWallStatus) {
        wallStatusMsg.textContent = lastWallStatus;
      }

      const wpSearchInp = el('input', {
        type: 'text',
        className: 'form-control',
        placeholder: '🔎 Tìm hình nền HD trực tiếp (VD: Cozy rainy cafe, Pastel minimalist, Cyberpunk, Kyoto)...',
        value: lastWpQuery
      });
      wpSearchInp.addEventListener('input', () => {
        lastWpQuery = wpSearchInp.value;
      });

      const wpResultsGrid = el('div', { className: 'tele-wp-search-grid', style: 'margin-top:10px;' });
      const populateWallpaperThumbnails = (items, sourceLabel = '', silentHeader = false) => {
        wpResultsGrid.replaceChildren();
        const list = Array.isArray(items) ? items.slice(0, 12) : [];
        lastWpItems = list;
        if (!list.length) {
          wallStatusMsg.style.color = '#F59E0B';
          lastWallStatus = 'Không tìm thấy ảnh khớp từ khóa — hãy thử từ khóa tiếng Anh khác (VD: Kyoto autumn, Swiss Alps, Ocean sunset).';
          wallStatusMsg.textContent = lastWallStatus;
          return;
        }
        if (!silentHeader) {
          wallStatusMsg.style.color = 'var(--emerald)';
          lastWallStatus = `✓ Đã tải ${list.length} hình nền HD${sourceLabel ? ` (${sourceLabel})` : ''} — bấm vào ảnh bất kỳ bên dưới để áp dụng ngay!`;
          wallStatusMsg.textContent = lastWallStatus;
        }
        list.forEach((it) => {
          const isSelected = desk.customWallpaperSource === 'url' && desk.customWallpaperUrl === it.imageUrl;
          const thumbImg = el('img', { src: it.thumbUrl || it.imageUrl, alt: it.title || 'Wallpaper', loading: 'lazy' });
          const thumbTile = el('div', {
            className: 'tele-wp-thumb-item',
            style: isSelected ? 'border-color:var(--emerald);box-shadow:0 0 0 2px var(--emerald);' : 'cursor:pointer;',
            title: `Bấm để đặt «${it.title}» làm hình nền`,
            onClick: async () => {
              desk.themeFollowsMascot = false;
              desk.customWallpaperSource = 'url';
              desk.customWallpaperUrl = it.imageUrl;
              wallUrlInp.value = it.imageUrl;
              await onUpdateDesk(desk, true);
              render();
            }
          }, [
            thumbImg,
            el('span', { className: 'tele-wp-src-tag', text: isSelected ? '✓ Đang dùng' : (it.sourceBadge || '📷 HD') })
          ]);
          thumbImg.addEventListener('error', () => thumbTile.remove());
          wpResultsGrid.appendChild(thumbTile);
        });
      };

      const executeWallpaperSearch = async (overrideProvider = '', customQuery = '') => {
        const activeProv = overrideProvider || wpProvider || 'mix';
        const q = customQuery || wpSearchInp.value.trim() || 'Cozy scenic landscape mountains';
        wpSearchBtn.disabled = true;
        wpSearchBtn.textContent = '⏳ Đang tìm...';
        wallStatusMsg.style.color = 'var(--muted)';
        wallStatusMsg.textContent = `⏳ Đang tìm hình nền HD cho «${q}»...`;
        lastWpQuery = wpSearchInp.value;
        let resp = await root.TeleCore?.Storage?.safeSendMessage?.({
          type: 'FETCH_SCENIC_IMAGES',
          query: q,
          provider: activeProv,
          vibe: 'all',
          forceRefresh: true
        });
        if (!resp?.items?.length && root.TeleCore?.ScenicEngine?.fetchScenicImages) {
          try {
            resp = await root.TeleCore.ScenicEngine.fetchScenicImages({
              query: q,
              provider: activeProv,
              vibe: 'all',
              forceRefresh: true
            });
          } catch {}
        }
        if (!resp?.items?.length && root.TeleCore?.ScenicEngine?.selectCuratedFallbacks) {
          resp = { ok: true, items: root.TeleCore.ScenicEngine.selectCuratedFallbacks(q, 12) };
        }
        wpSearchBtn.disabled = false;
        wpSearchBtn.textContent = 'Tìm Hình Nền';
        populateWallpaperThumbnails(resp?.items || [], activeProv.toUpperCase());
      };

      if (Array.isArray(lastWpItems) && lastWpItems.length > 0) {
        populateWallpaperThumbnails(lastWpItems, '', true);
      }

      wpSearchInp.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          executeWallpaperSearch();
        }
      });

      const wpSearchBtn = el('button', {
        type: 'button',
        className: 'emerald-action-btn',
        text: 'Tìm Hình Nền',
        onClick: () => executeWallpaperSearch()
      });

      const wpSourcePills = el('div', { className: 'tele-pill-group' });
      [
        ['offline', '⚡ 2K Offline'],
        ['curated_pastel', '🌸 Pastel HD'],
        ['curated_cyber', '🌌 Cyber AMOLED'],
        ['curated_lofi', '🌲 Cozy Lo-fi'],
        ['curated_paper', '📜 Editorial'],
        ['mix', '✨ Mix Online'],
        ['unsplash', '📷 Open HD'],
        ['wikimedia', '🏛 Commons'],
        ['custom', '🔗 Nguồn riêng']
      ].forEach(([k, lbl]) => {
        const b = el('button', {
          type: 'button',
          className: `tele-filter-pill ${wpProvider === k ? 'active' : ''}`,
          text: lbl,
          onClick: () => {
            wpProvider = k;
            wpSourcePills.querySelectorAll('button').forEach((x) => x.classList.remove('active'));
            b.classList.add('active');
            if (k.startsWith('curated_')) {
              const catKey = k.replace('curated_', '');
              const mapQuery = {
                pastel: 'pastel minimalist sky clouds aesthetic',
                cyber: 'cyberamoled dark neon aurora night',
                lofi: 'cozy lofi cafe rain forest cabin',
                paper: 'editorial library warm paper architecture'
              }[catKey] || 'scenic';
              if (root.TeleCore?.ScenicEngine?.selectCuratedFallbacks) {
                populateWallpaperThumbnails(root.TeleCore.ScenicEngine.selectCuratedFallbacks(mapQuery, 12), lbl);
                return;
              }
            }
            executeWallpaperSearch(k);
          }
        });
        wpSourcePills.appendChild(b);
      });

      // Blur (0-28px) & Overlay Opacity (0-80%) Sliders
      const blurLbl = el('strong', { text: `${desk.backdropBlurPx ?? 0}px` });
      const blurRange = el('input', {
        type: 'range',
        min: '0',
        max: '28',
        value: String(desk.backdropBlurPx ?? 0),
        className: 'emerald-range'
      });
      blurRange.addEventListener('input', () => {
        desk.backdropBlurPx = Number(blurRange.value);
        blurLbl.textContent = `${desk.backdropBlurPx}px`;
        onUpdateDesk(desk, false);
      });

      const dimLbl = el('strong', { text: `${desk.backdropDimPct ?? 14}%` });
      const dimRange = el('input', {
        type: 'range',
        min: '0',
        max: '80',
        value: String(desk.backdropDimPct ?? 14),
        className: 'emerald-range'
      });
      dimRange.addEventListener('input', () => {
        desk.backdropDimPct = Number(dimRange.value);
        dimLbl.textContent = `${desk.backdropDimPct}%`;
        onUpdateDesk(desk, false);
      });

      const framedChk = el('input', { type: 'checkbox', checked: desk.framedShell === true });
      framedChk.addEventListener('change', () => {
        desk.framedShell = framedChk.checked;
        desk.framedShellUserSet = true;
        onUpdateDesk(desk, false);
      });

      const accentInp = el('input', { type: 'color', value: desk.customAccentHex || '#4B6BFB', className: 'tele-color-swatch-inp' });
      accentInp.addEventListener('input', () => {
        desk.themeFollowsMascot = false;
        desk.customAccentHex = accentInp.value;
        onUpdateDesk(desk, false);
      });

      const paperStatusTxt = el('small', {
        style: 'display:block;margin-top:4px;font-size:11.2px;color:var(--emerald);font-weight:700;',
        text: `Đang dùng: ${
          desk.paperTexture === 'warm-grain' ? 'Vân Giấy Mỹ Thuật' :
          desk.paperTexture === 'dot-grid' ? 'Sổ Tay Chấm Bi' :
          desk.paperTexture === 'lined' ? 'Vở Kẻ Ngang' : 'Matte Mịn Tinh Tế'
        }`
      });

      const paperSel = el('select', { className: 'form-control' }, [
        el('option', { value: 'matte', text: 'Matte Mịn Tinh Tế' }),
        el('option', { value: 'warm-grain', text: 'Warm Grain (Vân Giấy Mỹ Thuật)' }),
        el('option', { value: 'dot-grid', text: 'Dot-Grid (Sổ Tay Chấm Bi)' }),
        el('option', { value: 'lined', text: 'Lined Notebook (Vở Kẻ Ngang)' })
      ]);
      paperSel.value = desk.paperTexture || 'matte';
      paperSel.addEventListener('change', async () => {
        desk.paperTexture = paperSel.value;
        await onUpdateDesk(desk, false);
        paperStatusTxt.textContent = `✓ Đã áp dụng: ${paperSel.options[paperSel.selectedIndex]?.text || paperSel.value}`;
      });

      const typoSel = el('select', { className: 'form-control' }, [
        el('option', { value: 'public-sans', text: 'Public Sans (Chuẩn v3.6)' }),
        el('option', { value: 'rounded', text: 'Plus Jakarta Sans Mềm Mại' }),
        el('option', { value: 'studio', text: 'Inter Studio Clean Sans' })
      ]);
      typoSel.value = desk.typographyPair || 'public-sans';
      typoSel.addEventListener('change', () => {
        desk.typographyPair = typoSel.value;
        onUpdateDesk(desk, false);
      });

      const radiusPills = el('div', { className: 'tele-pill-group' });
      [[12, '12px Gọn'], [16, '16px Studio'], [20, '20px Bo Mềm']].forEach(([px, lbl]) => {
        const b = el('button', {
          type: 'button',
          className: `tele-filter-pill ${Number(desk.cornerRadiusPx) === px ? 'active' : ''}`,
          text: lbl,
          onClick: async () => {
            desk.cornerRadiusPx = px;
            await onUpdateDesk(desk, false);
            render();
          }
        });
        radiusPills.appendChild(b);
      });

      const weatherPills = el('div', { className: 'tele-pill-group' });
      [
        ['none', '🌤 Tắt hiệu ứng'],
        ['rain', '🌧 Mưa Rơi Dịu'],
        ['leaves', '🍂 Lá Thu Bay'],
        ['fireflies', '✨ Đom Đóm Đêm'],
        ['sunbeams', '☀️ Nắng Xuyên Thấu']
      ].forEach(([key, lbl]) => {
        const b = el('button', {
          type: 'button',
          className: `tele-filter-pill ${(desk.weatherOverlay || 'none') === key ? 'active' : ''}`,
          text: lbl,
          onClick: async () => {
            desk.weatherOverlay = key;
            await onUpdateDesk(desk, false);
            render();
          }
        });
        weatherPills.appendChild(b);
      });

      const customFeedInp = el('input', {
        type: 'url',
        className: 'form-control',
        placeholder: 'URL nguồn ảnh RSS/JSON hoặc link ảnh trực tiếp (https://...)',
        value: desk.customImageFeedUrl || ''
      });
      const unsplashKeyInp = el('input', {
        type: 'password',
        className: 'form-control',
        placeholder: 'Unsplash Access Key (tùy chọn)',
        value: desk.unsplashApiKey || ''
      });
      const feedSaveStatus = el('div', {
        style: 'font-size:12px;font-weight:700;color:var(--emerald);margin-top:6px;min-height:16px;',
        text: lastFeedStatus
      });

      const handleSaveCustomFeedAndTest = async () => {
        const rawFeed = customFeedInp.value.trim();
        const rawKey = unsplashKeyInp.value.trim();
        if (rawFeed && !/^https?:\/\//i.test(rawFeed)) {
          feedSaveStatus.style.color = '#EF4444';
          feedSaveStatus.textContent = '⚠ URL nguồn ảnh phải bắt đầu bằng https://';
          return;
        }
        desk.customImageFeedUrl = rawFeed ? (Schema?.sanitizeHttpsUrl?.(rawFeed.replace(/^http:\/\//i, 'https://')) || '') : '';
        desk.unsplashApiKey = rawKey;
        await onUpdateDesk(desk, false);
        try {
          await TeleCore.StorageManager.removeLocal(['teleScenicCacheV3']);
        } catch {}
        saveFeedSlotBtn.textContent = '✓ Đã lưu nguồn!';
        feedSaveStatus.style.color = 'var(--emerald)';
        if (desk.customImageFeedUrl) {
          wpProvider = 'custom';
          feedSaveStatus.textContent = '⏳ Đã lưu URL nguồn — đang tải thử ảnh từ nguồn riêng của bạn...';
          const testRes = await root.TeleCore?.Storage?.safeSendMessage?.({
            type: 'FETCH_SCENIC_IMAGES',
            query: wpSearchInp.value.trim() || 'Scenic landscape',
            provider: 'custom',
            vibe: 'all',
            forceRefresh: true
          });
          const items = testRes?.items || [];
          if (items.length === 1 && /\.(?:jpg|jpeg|png|webp|gif)/i.test(desk.customImageFeedUrl)) {
            desk.themeFollowsMascot = false;
            desk.customWallpaperSource = 'url';
            desk.customWallpaperUrl = items[0].imageUrl;
            await onUpdateDesk(desk, true);
            lastFeedStatus = '✓ Đã lưu và áp dụng trực tiếp ảnh từ URL nguồn của bạn!';
            feedSaveStatus.textContent = lastFeedStatus;
            render();
            return;
          } else if (items.length > 0) {
            populateWallpaperThumbnails(items, 'Nguồn riêng');
            lastFeedStatus = `✓ Đã lưu & tải thành công ${items.length} ảnh từ nguồn riêng! Bấm vào ảnh phía trên để áp dụng.`;
            feedSaveStatus.textContent = lastFeedStatus;
          } else {
            feedSaveStatus.style.color = '#F59E0B';
            feedSaveStatus.textContent = '✓ Đã lưu cấu hình, nhưng URL này chưa trả về danh sách ảnh RSS/JSON hợp lệ.';
          }
        } else if (desk.unsplashApiKey) {
          wpProvider = 'unsplash';
          feedSaveStatus.textContent = '⏳ Đã lưu Unsplash Key — đang kiểm tra tải ảnh HD...';
          await executeWallpaperSearch('unsplash');
          lastFeedStatus = '✓ Đã lưu Unsplash Key & làm mới kho ảnh Open HD!';
          feedSaveStatus.textContent = lastFeedStatus;
        } else {
          feedSaveStatus.textContent = '✓ Đã xóa nguồn tùy chỉnh và khôi phục mặc định.';
        }
      };

      const saveFeedSlotBtn = el('button', {
        type: 'button',
        className: 'emerald-action-btn',
        text: 'Lưu nguồn',
        onClick: handleSaveCustomFeedAndTest
      });

      const themeCrafterCard = el('div', { className: 'tele-panel-card' }, [
        el('div', { className: 'tele-card-kicker', text: '🌍 2. BỘ CHỦ ĐỀ HÌNH NỀN • MESH GRADIENT • ĐỘ MỜ & LỚP PHỦ' }),
        el('h3', { text: 'Chọn Chủ Đề Theo Nhóm Phong Cách Hoặc Nền Nhẹ GPU Đồng Bộ Toàn Diện' }),
        buildMascotThemeSyncBar(),
        themeCatPills,
        worldGrid,
        instantBgSection,
        activeWallBanner,
        el('div', { className: 'tele-diy-wall-box', style: 'margin-top:16px;' }, [
          el('div', { style: 'display:flex;gap:8px;flex-wrap:wrap;align-items:center;' }, [
            el('button', { type: 'button', className: 'emerald-action-btn', text: '📁 Tải Ảnh / GIF Từ Máy (IndexedDB)', onClick: () => fileInp.click() }),
            fileInp,
            el('div', { style: 'display:flex;gap:6px;flex:1;min-width:240px;' }, [wallUrlInp, applyWallUrlBtn])
          ]),
          el('div', { style: 'margin-top:10px;display:flex;gap:8px;flex-wrap:wrap;align-items:center;' }, [
            wpSourcePills,
            el('div', { style: 'display:flex;gap:6px;flex:1;min-width:240px;' }, [wpSearchInp, wpSearchBtn])
          ]),
          wallStatusMsg,
          wpResultsGrid
        ]),
        el('div', { className: 'tele-desk-grid-4', style: 'margin-top:14px;' }, [
          el('div', {}, [
            el('div', { style: 'display:flex;justify-content:space-between;' }, [
              el('label', { className: 'form-label', text: 'Độ Mờ Nền (Blur 0–28px)' }),
              blurLbl
            ]),
            blurRange
          ]),
          el('div', {}, [
            el('div', { style: 'display:flex;justify-content:space-between;' }, [
              el('label', { className: 'form-label', text: 'Độ Tối Lớp Phủ (0–80%)' }),
              dimLbl
            ]),
            dimRange
          ]),
          el('div', {}, [
            el('label', { className: 'form-label', text: 'Chất Liệu Giấy Thẻ' }),
            paperSel,
            paperStatusTxt
          ]),
          el('div', {}, [el('label', { className: 'form-label', text: 'Cặp Phông Chữ (Typography)' }), typoSel])
        ]),
        el('div', { style: 'margin-top:14px;display:flex;gap:14px;flex-wrap:wrap;align-items:center;justify-content:space-between;' }, [
          el('label', { style: 'display:inline-flex;align-items:center;gap:7px;font-weight:700;cursor:pointer;' }, [
            framedChk,
            el('span', { text: '🖼 Khung Nổi Viền Kính (Elevated Framed Shell)' })
          ]),
          el('div', { style: 'display:flex;align-items:center;gap:8px;' }, [
            el('span', { className: 'form-label', text: 'Màu Nhấn Riêng:' }),
            accentInp,
            desk.customAccentHex
              ? el('button', {
                  type: 'button',
                  className: 'outline-action-btn',
                  style: 'padding:4px 9px;font-size:11px;',
                  text: 'Theo Theme',
                  onClick: async () => {
                    desk.customAccentHex = '';
                    await onUpdateDesk(desk, false);
                    render();
                  }
                })
              : null
          ]),
          radiusPills
        ]),
        el('div', { style: 'margin-top:12px;' }, [
          el('div', { className: 'form-label', style: 'margin-bottom:6px;', text: '✨ Hiệu Ứng Thời Tiết GPU Nhẹ Nhàng:' }),
          weatherPills
        ]),
        el('div', { style: 'margin-top:14px;padding-top:14px;border-top:1px solid var(--border);' }, [
          el('div', { className: 'tele-desk-triple-grid' }, [
            customFeedInp,
            unsplashKeyInp,
            saveFeedSlotBtn
          ]),
          feedSaveStatus
        ])
      ]);

      const mascotCatalog = Mascot?.MASCOT_CATALOG || [
        { id: 'puff', nameVi: 'Puff (Mây Mơ Màng)', shortVi: 'Puff', icon: '☁️' },
        { id: 'blaze', nameVi: 'Blaze (Lửa Phong Độ)', shortVi: 'Blaze', icon: '🔥' },
        { id: 'lumi', nameVi: 'Lumi (Sao Vàng Tỏa Sáng)', shortVi: 'Lumi', icon: '⭐' },
        { id: 'tako', nameVi: 'Tako (Bạch Tuộc Hồng)', shortVi: 'Tako', icon: '🐙' },
        { id: 'pomo', nameVi: 'Pomo (Đậu Đỏ Năng Lượng)', shortVi: 'Pomo', icon: '❤️‍🔥' },
        { id: 'boo', nameVi: 'Boo (Tinh Linh Tím Mộng Mơ)', shortVi: 'Boo', icon: '👻' }
      ];

      const exprPreviewPills = el('div', { className: 'tele-pill-group' });
      [
        ['idle', '😊 Đáng yêu (Idle)'],
        ['wave', '👋 Vẫy chào / Reo vui'],
        ['thinking', '🤔 Đang suy ngẫm'],
        ['sleeping', '😴 Ngủ nghỉ ngơi']
      ].forEach(([ek, elbl]) => {
        exprPreviewPills.appendChild(
          el('button', {
            type: 'button',
            className: `tele-filter-pill ${wardrobeExprPreview === ek ? 'active' : ''}`,
            text: elbl,
            onClick: () => {
              wardrobeExprPreview = ek;
              render();
            }
          })
        );
      });

      const persistLoginMascotMirror = (mId) => {
        if (!mId || mId === 'auto') return;
        try {
          if (typeof localStorage !== 'undefined') localStorage.setItem('teleLoginMascotChoiceV1', mId);
        } catch {}
        root.TeleCore?.Storage?.safeStorageSet?.({ teleLoginMascotChoiceV1: mId });
      };

      const mascotShowcaseGrid = el('div', {
        className: 'tele-mascot-six-grid',
        style: 'display:grid;grid-template-columns:repeat(auto-fill,minmax(144px,1fr));gap:10px;margin-top:12px;'
      });
      mascotCatalog.forEach((mc) => {
        const isSelected = desk.mascotOverride === mc.id;
        const mTheme = Mascot?.getMascotThemeInfo ? Mascot.getMascotThemeInfo(mc.id) : null;
        const stage = el('div', {
          className: 'tele-wardrobe-mascot-stage',
          style: 'width:82px;height:82px;margin:0 auto;display:flex;align-items:center;justify-content:center;'
        });
        Mascot?.mountMascot?.(stage, {
          variant: mc.id,
          expression: wardrobeExprPreview,
          outfit: desk.mascotOutfit || 'none',
          size: 76,
          eyeFollow: true,
          bounceOnClick: false,
          cycleExpressionOnClick: false
        });
        mascotShowcaseGrid.appendChild(
          el('button', {
            type: 'button',
            className: `tele-outfit-card ${isSelected ? 'active' : ''}`,
            style: 'padding:10px 8px;display:flex;flex-direction:column;align-items:center;gap:4px;cursor:pointer;',
            onClick: () => {
              const synced = Mascot?.applyMascotSelectionToDesk
                ? Mascot.applyMascotSelectionToDesk(desk, mc.id, { forceThemeSync: true })
                : { ...desk, mascotOverride: mc.id, themeFollowsMascot: true };
              Object.assign(desk, synced);
              persistLoginMascotMirror(mc.id);
              onUpdateDesk(desk, true);
              Mascot?.playClayBounceSound?.(mc.id);
              root.TeleCore?.Storage?.safeSendMessage?.({
                type: 'SET_TOOLBAR_MASCOT',
                variant: mc.id
              });
              render();
            }
          }, [
            stage,
            el('strong', { style: 'font-size:12.4px;', text: `${mc.icon} ${mc.shortVi}` }),
            mTheme
              ? el('span', {
                  style: `display:inline-flex;align-items:center;gap:4px;font-size:10.6px;font-weight:700;padding:1.5px 7px;border-radius:999px;background:${mTheme.accentLight}18;color:${mTheme.accentLight};border:1px solid ${mTheme.accentLight}40;`,
                  text: mTheme.shortThemeVi
                })
              : null,
            el('small', { text: isSelected ? '✓ Đang đồng hành' : 'Chọn & đổi màu UI' })
          ])
        );
      });

      const outfitsGrid = el('div', { className: 'tele-outfits-grid', style: 'margin-top:14px;' });
      const unlockedList = Mascot?.getUnlockedOutfits ? Mascot.getUnlockedOutfits(profile) : [];
      unlockedList.forEach((item) => {
        const isEquipped = (desk.mascotOutfit || 'none') === item.id;
        outfitsGrid.appendChild(
          el('button', {
            type: 'button',
            className: `tele-outfit-card ${isEquipped ? 'active' : ''}`,
            onClick: () => {
              desk.mascotOutfit = item.id;
              onUpdateDesk(desk, false);
              render();
            }
          }, [
            el('span', { className: 'tele-outfit-ico', text: item.icon }),
            el('strong', { text: item.nameVi }),
            el('small', { text: isEquipped ? '✓ Đang mặc' : 'Mở khóa miễn phí' })
          ])
        );
      });

      const mascotModePills = el('div', { className: 'tele-pill-group' });
      [
        ['auto', '✨ Tự động (Puff → Blaze khi đạt mục tiêu)'],
        ...mascotCatalog.map((m) => [m.id, `${m.icon} ${m.nameVi}`])
      ].forEach(([modeKey, lbl]) => {
        mascotModePills.appendChild(
          el('button', {
            type: 'button',
            className: `tele-filter-pill ${(desk.mascotOverride || 'auto') === modeKey ? 'active' : ''}`,
            text: lbl,
            onClick: () => {
              const forceSync = modeKey !== 'auto' ? true : (desk.themeFollowsMascot !== false);
              const synced = Mascot?.applyMascotSelectionToDesk
                ? Mascot.applyMascotSelectionToDesk(desk, modeKey, { forceThemeSync: forceSync })
                : { ...desk, mascotOverride: modeKey };
              Object.assign(desk, synced);
              if (modeKey !== 'auto') persistLoginMascotMirror(modeKey);
              onUpdateDesk(desk, true);
              root.TeleCore?.Storage?.safeSendMessage?.({
                type: 'SET_TOOLBAR_MASCOT',
                variant: modeKey === 'auto' ? null : modeKey
              });
              render();
            }
          })
        );
      });

      const buildLivingCompanionControlBar = () => {
        const curCompMode = ['full', 'docked', 'minimal'].includes(desk.companionMode) ? desk.companionMode : 'full';
        const curPetOn = desk.cursorPetEnabled !== false;
        const curSfxOn = desk.uiSfxEnabled !== false;
        const isStorybookNow = effectiveWorldIdNow === 'studychill-storybook' && desk.customWallpaperSource === 'none';

        return el('div', {
          style: 'display:flex;flex-direction:column;gap:10px;padding:12px 14px;margin:10px 0 4px;border-radius:14px;background:var(--bg-elevated);border:1.5px solid var(--border);'
        }, [
          el('div', { style: 'display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;' }, [
            el('div', {}, [
              el('strong', { style: 'font-size:12.8px;color:var(--text);display:block;', text: '🐾 Hệ Sinh Thái Linh Vật Sống 24/24 (Living Companion 2.0) & Âm Thanh Phím Cơ' }),
              el('small', { style: 'font-size:11.4px;color:var(--muted);', text: 'Thú cưng mini bám chuột LERP 60fps, pháo hoa click viền mực, bệ đứng đi dạo 24/24 phản ứng theo Pomodoro / Giọng đọc AI / Chuỗi đúng.' })
            ]),
            el('button', {
              type: 'button',
              className: isStorybookNow ? 'emerald-action-btn' : 'outline-action-btn',
              style: 'height:32px;padding:0 12px;font-size:11.8px;',
              text: isStorybookNow ? '📖 Sách Truyện StudyChill: ĐANG BẬT' : '📖 Bật Chủ Đề Sách Truyện StudyChill',
              onClick: async () => {
                desk.worldTheme = 'studychill-storybook';
                desk.themeFollowsMascot = false;
                desk.customWallpaperSource = 'none';
                desk.bgPresetId = '';
                await onUpdateDesk(desk, true);
                render();
              }
            })
          ]),
          el('div', { style: 'display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;' }, [
            el('div', { className: 'tele-pill-group' },
              [
                ['full', '✨ Đầy đủ 24/24 (Bám chuột + Góc bàn)'],
                ['docked', '🐾 Chỉ thú cưng góc bàn'],
                ['minimal', '🌙 Tối giản']
              ].map(([mKey, mLbl]) =>
                el('button', {
                  type: 'button',
                  className: `tele-filter-pill ${curCompMode === mKey ? 'active' : ''}`,
                  text: mLbl,
                  onClick: async () => {
                    desk.companionMode = mKey;
                    root.TeleCore?.StudioSfx?.playWoodTick?.();
                    await onUpdateDesk(desk, false);
                    render();
                  }
                })
              )
            ),
            el('div', { style: 'display:flex;gap:8px;flex-wrap:wrap;' }, [
              el('button', {
                type: 'button',
                className: curPetOn ? 'emerald-action-btn' : 'outline-action-btn',
                style: 'height:30px;padding:0 11px;font-size:11.5px;',
                text: curPetOn ? '🖱️ Cursor Pet: Bật' : '🖱️ Cursor Pet: Tắt',
                onClick: async () => {
                  desk.cursorPetEnabled = !curPetOn;
                  root.TeleCore?.StudioSfx?.playWoodTick?.();
                  await onUpdateDesk(desk, false);
                  render();
                }
              }),
              el('button', {
                type: 'button',
                className: curSfxOn ? 'emerald-action-btn' : 'outline-action-btn',
                style: 'height:30px;padding:0 11px;font-size:11.5px;',
                text: curSfxOn ? '🔊 Âm phím gỗ: Bật' : '🔇 Âm phím gỗ: Tắt',
                onClick: async () => {
                  desk.uiSfxEnabled = !curSfxOn;
                  root.TeleCore?.StudioSfx?.setPrefs?.({ enabled: desk.uiSfxEnabled });
                  if (desk.uiSfxEnabled) root.TeleCore?.StudioSfx?.playWoodTick?.();
                  await onUpdateDesk(desk, false);
                  render();
                }
              })
            ])
          ])
        ]);
      };

      const wardrobeCard = el('div', { className: 'tele-panel-card' }, [
        el('div', { className: 'tele-card-kicker', text: '✨ 3. BỘ SƯU TẬP 6 LINH THÚ 3D, 21 PHỤ KIỆN & LIVING COMPANION 24/24' }),
        el('div', { style: 'display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;' }, [
          el('h3', { text: 'Chọn Nhân Vật Linh Thú 3D & Phối Đồ Tự Do' }),
          exprPreviewPills
        ]),
        el('p', { className: 'section-sub', style: 'margin-top:4px;', text: 'Cả 6 nhân vật (Puff, Blaze, Lumi, Tako, Pomo, Boo) và toàn bộ 21 phụ kiện đều mở khóa miễn phí 100%. Khi chọn linh thú, tông màu giao diện sẽ tự động biến hóa đồng bộ (vẫn giữ nguyên chế độ Sáng/Tối và quyền chọn Chủ đề thủ công)!' }),
        buildLivingCompanionControlBar(),
        buildMascotThemeSyncBar(),
        mascotShowcaseGrid,
        el('div', { style: 'margin-top:12px;' }, [mascotModePills]),
        outfitsGrid
      ]);

      const widgetLabels = {
        polaroid: '📸 Khung Ảnh Kỷ Niệm Polaroid',
        stickyNote: '📝 Sổ Ghi Chú Dán Bàn (Sticky Notes)',
        countdown: '⏳ Thẻ Đếm Ngược Ngày Mục Tiêu'
      };
      const orderListEl = el('div', { className: 'tele-widget-order-list' });
      (desk.widgetOrder || ['polaroid', 'stickyNote', 'countdown']).forEach((wKey, idx, arr) => {
        const chk = el('input', { type: 'checkbox', checked: desk.widgetsVisible?.[wKey] !== false });
        chk.addEventListener('change', () => {
          desk.widgetsVisible[wKey] = chk.checked;
          onUpdateDesk(desk, false);
        });
        const moveWidget = (dir) => {
          const targetIdx = idx + dir;
          if (targetIdx < 0 || targetIdx >= arr.length) return;
          const nextOrder = [...arr];
          const [removed] = nextOrder.splice(idx, 1);
          nextOrder.splice(targetIdx, 0, removed);
          desk.widgetOrder = nextOrder;
          onUpdateDesk(desk, false);
          render();
        };
        orderListEl.appendChild(
          el('div', { className: 'tele-widget-order-row' }, [
            el('label', { style: 'display:flex;align-items:center;gap:8px;font-weight:700;cursor:pointer;' }, [
              chk,
              el('span', { text: widgetLabels[wKey] || wKey })
            ]),
            el('div', { style: 'display:flex;gap:5px;' }, [
              el('button', { type: 'button', className: 'outline-action-btn', style: 'padding:3px 9px;', text: '↑', onClick: () => moveWidget(-1) }),
              el('button', { type: 'button', className: 'outline-action-btn', style: 'padding:3px 9px;', text: '↓', onClick: () => moveWidget(1) })
            ])
          ])
        );
      });

      const polFileInp = el('input', { type: 'file', accept: 'image/*', className: 'hidden' });
      polFileInp.addEventListener('change', async () => {
        const f = polFileInp.files?.[0];
        if (!f) return;
        const pKey = `pol_${Date.now()}`;
        await root.TeleCore?.IDB?.idbPut?.('polaroids', { id: pKey, blob: f, createdAt: new Date().toISOString() });
        desk.polaroidData.idbKey = pKey;
        onUpdateDesk(desk, false);
        render();
      });

      const polCapInp = el('input', { type: 'text', className: 'form-control', value: desk.polaroidData?.caption || '', placeholder: 'Lời tựa dưới khung ảnh Polaroid...' });
      const goalTitleInp = el('input', { type: 'text', className: 'form-control', value: desk.goalCountdown?.title || '', placeholder: 'Tên mục tiêu (VD: IELTS 7.5 / Chuyến đi Kyoto)...' });
      const goalDateInp = el('input', { type: 'date', className: 'form-control', value: desk.goalCountdown?.targetDate || '2027-03-01' });

      const saveWidgetsMetaBtn = el('button', {
        type: 'button',
        className: 'emerald-action-btn',
        text: 'Lưu Nội Dung Tiện Ích Bàn Học',
        onClick: () => {
          desk.polaroidData.caption = polCapInp.value.trim() || 'Khoảnh khắc đáng nhớ';
          desk.goalCountdown = {
            title: goalTitleInp.value.trim() || 'Mục tiêu chinh phục',
            targetDate: goalDateInp.value || '2027-03-01'
          };
          onUpdateDesk(desk, false);
          render();
        }
      });

      const setupImportInp = el('input', { type: 'file', accept: '.json', className: 'hidden' });
      setupImportInp.addEventListener('change', async () => {
        const f = setupImportInp.files?.[0];
        if (!f) return;
        try {
          const parsed = JSON.parse(await f.text());
          if (parsed.deskCustomization) {
            onUpdateDesk(Schema.ensureValidDesk(parsed.deskCustomization), true);
          }
          if (parsed.subtitleStyleConfig) {
            onUpdateSubConfig(Schema.ensureValidSubtitleConfig(parsed.subtitleStyleConfig));
          }
          render();
        } catch {}
        setupImportInp.value = '';
      });

      const exportSetupBtn = el('button', {
        type: 'button',
        className: 'outline-action-btn',
        text: '⬇ Xuất Gói Giao Diện (.JSON)',
        onClick: () => {
          const blob = new Blob(
            [
              JSON.stringify(
                {
                  app: 'Tele Language Sanctuary Setup',
                  exportedAt: new Date().toISOString(),
                  deskCustomization: desk,
                  subtitleStyleConfig: getSubConfig()
                },
                null,
                2
              )
            ],
            { type: 'application/json;charset=utf-8' }
          );
          const u = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = u;
          a.download = `tele-cozy-desk-${Schema.getTodayIsoKey()}.json`;
          a.click();
          URL.revokeObjectURL(u);
        }
      });

      const livePreviewStrip = el('div', { className: 'tele-desk-widgets-grid', style: 'margin-top:14px;' });
      renderDeskWidgetsStrip(livePreviewStrip, desk, onUpdateDesk);

      const widgetsCard = el('div', { className: 'tele-panel-card' }, [
        el('div', { className: 'tele-card-kicker', text: '📌 4. TIỆN ÍCH BÀN HỌC CÁ NHÂN & CHIA SẺ GÓI GIAO DIỆN' }),
        el('h3', { text: 'Tiện Ích Bàn Học Cá Nhân (Polaroid, Ghi Chú Dán & Đếm Ngược)' }),
        orderListEl,
        el('div', { className: 'tele-desk-grid-3', style: 'margin-top:12px;' }, [
          el('div', {}, [
            el('label', { className: 'form-label', text: 'Ảnh & Chú Thích Polaroid' }),
            el('div', { style: 'display:flex;gap:6px;flex-wrap:wrap;' }, [
              polCapInp,
              el('button', { type: 'button', className: 'outline-action-btn', text: '📷 Đổi ảnh', onClick: () => polFileInp.click() }),
              polFileInp
            ])
          ]),
          el('div', {}, [el('label', { className: 'form-label', text: 'Mục Tiêu Đếm Ngược' }), goalTitleInp]),
          el('div', {}, [el('label', { className: 'form-label', text: 'Ngày Đích' }), goalDateInp])
        ]),
        el('div', { style: 'margin-top:12px;display:flex;gap:10px;flex-wrap:wrap;justify-content:space-between;' }, [
          saveWidgetsMetaBtn,
          el('div', { style: 'display:flex;gap:8px;flex-wrap:wrap;' }, [
            exportSetupBtn,
            el('button', { type: 'button', className: 'outline-action-btn', text: '⬆ Nhập Gói Giao Diện', onClick: () => setupImportInp.click() }),
            setupImportInp
          ])
        ]),
        livePreviewStrip
      ]);

      const subStylerCard = buildSubtitleStylerStudioCard({
        getSubConfig,
        getDeskConfig,
        onSubConfigChange: onUpdateSubConfig
      });

      container.replaceChildren(
        identityCard,
        themeCrafterCard,
        wardrobeCard,
        widgetsCard,
        subStylerCard
      );
    }

    function mount(targetNode) {
      container = targetNode;
      render();
    }

    return { mount, render };
  }

  root.TeleCore.DeskCustomizer = {
    renderDeskWidgetsStrip,
    createMySpaceStudioController
  };
})();
