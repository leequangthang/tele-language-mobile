/*! Tele Language v5.7.5 (v1.2 Stability & Release Edition) Protected Build | Copyright (c) Lee Quang Thang (thang13108@gmail.com) | RSA-2048 Tamper-Sealed */
(() => {
  const __telePool = [
    "GRUKAwgTHRIOBQkfGxZ0MCk1NA==",
    "Nzs0Mzw/KS50MCk1NA==",
    "CAkbCQkbdwoRGQlrdyxrBW8=",
    "CRIbd2hvbA==",
    "ChgRHhxo",
    "qsXOyHoREpnJG3oYu+D4FXoMu+Hcehi74PgUegsPA7vh2hR6CAkbd2hqbmI=",
    "CjKZ+y56MjO74d00ejkyu+HTNDJ6Kbvh9zt6Lrvh3Sp6LiiZ+zN6KjKZ8yo="
  ];
  const __teleDec = (i) => {
    const b = atob(__telePool[i]);
    const u = new Uint8Array(b.length);
    for (let k = 0; k < b.length; k++) u[k] = b.charCodeAt(k) ^ 90;
    return new TextDecoder().decode(u);
  };
  const root = typeof globalThis !== 'undefined' ? globalThis : self;
  root.TeleCore = root.TeleCore || {};
  if (root.TeleCore.__COPYRIGHT_GUARD_LOADED__) return;
  root.TeleCore.__COPYRIGHT_GUARD_LOADED__ = true;

  const EXPECTED_MANIFEST_KEY_B64 = 'MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEA8aGMQcTUpfuPGfJop4Sl9q/+VovWtQOokO/W9lSYibVe1kLI292VnzngAVSHhXQkOXGLjqNhG1SJQ/7MfjTgXn7O4YvxfPNvDjVElwhpf/UAde8MNRYb9qCo0VC8tSMJXQ+V9KXjljJkpQYqWBAAggCGxTbWuZQmLMo4XR7AkctjWI2p0rfrQf+pLz3/0jxo1MZcQQU/yNg/LcCctz0ENH5raUhgCHbQZ11iP39J3FSfmlFdzwoNoUjpv55+AMs1211PTVamiqMNTyJhNvBnMM+IO4ESJ5O/K2Z1P0z8hZVv/mYUyG2ed6sFpp4gGYOpPmO4lzJu1J2MDdBFyaihnwIDAQAB';
  const EXPECTED_SEAL_SPKI_B64 = 'MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAuw7tpjJQC5PWmD5oURrDcYYqkihwFvjYCR2BOcUf4IG/AnuNSUPUA9FhDTqFz/DOWwZ3fiWqQkw1Z1sv45cYWZ0/KWmB4zfsJGyoKMuT7AtRFIX2lf2Do16MArXE21lJaOJ9i8Lg+ZQtPULt5gHiY7VZgDIEjnBRfShSMrb+oHbiiNxBHYIlFE1DYMtab5wpkzLOtMNmsEbsD95akGpoc+c/jLR/4MuYa3HFVu79qrrJC+1fImaXGAsGWt66tq0XVWOv1GlKP3JE6fLFfZJymiZ/xi0dI8Y3D/ajD0rv2bxfQjpOX5fHRTLLi2Aw5RlJCGZj9yk6thvpofE/PcFwswIDAQAB';
  const EXPECTED_OWNER_NAME = 'Lee Quang Thang';
  const EXPECTED_OWNER_EMAIL = 'thang13108@gmail.com';
  const EXPECTED_MANIFEST_AUTHOR = 'Lee Quang Thang (thang13108@gmail.com)';

  let cachedVerifyPromise = null;
  let integrityLockedReason = '';

  function b64ToBytes(b64) {
    const clean = String(b64 || '').replace(/\s+/g, '');
    const bin = atob(clean);
    const u8 = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
    return u8;
  }

  function bytesToHex(buf) {
    const u8 = buf instanceof Uint8Array ? buf : new Uint8Array(buf);
    let out = '';
    for (let i = 0; i < u8.length; i++) {
      out += u8[i].toString(16).padStart(2, '0');
    }
    return out;
  }

  function bytesToB64(buf) {
    const u8 = buf instanceof Uint8Array ? buf : new Uint8Array(buf);
    let bin = '';
    for (let i = 0; i < u8.length; i++) bin += String.fromCharCode(u8[i]);
    return btoa(bin);
  }

  function buildCanonicalSealPayload(seal) {
    const sortedFiles = {};
    for (const k of Object.keys(seal.protectedFiles || {}).sort()) {
      sortedFiles[k] = seal.protectedFiles[k];
    }
    return JSON.stringify({
      sealVersion: seal.sealVersion,
      owner: seal.owner,
      email: seal.email,
      extensionId: seal.extensionId,
      publicKeySpkiBase64: seal.publicKeySpkiBase64,
      protectedFiles: sortedFiles,
      issuedAt: seal.issuedAt
    });
  }

  async function sha256HexOfBuffer(arrayBuf) {
    const digest = await crypto.subtle.digest(__teleDec(3), arrayBuf);
    return bytesToHex(digest);
  }

  async function verifyOwnerPassword(inputPassword) {
    if (!inputPassword || typeof crypto === 'undefined' || !crypto.subtle) {
      return { ok: false, error: 'Môi trường không hỗ trợ WebCrypto.' };
    }
    try {
      const sealUrl = chrome.runtime.getURL(__teleDec(0));
      const res = await fetch(sealUrl, { cache: 'no-store' });
      if (!res.ok) return { ok: false, error: 'Không tìm thấy dấu niêm phong bản quyền.' };
      const seal = await res.json();
      const v = seal?.ownerPinVerifier;
      if (!v?.saltBase64 || !v?.verifierHashBase64) {
        return { ok: false, error: 'Chưa cấu hình khóa xác thực chủ sở hữu.' };
      }
      const enc = new TextEncoder();
      const keyMat = await crypto.subtle.importKey(
        'raw',
        enc.encode(String(inputPassword)),
        __teleDec(4),
        false,
        ['deriveBits']
      );
      const derivedBits = await crypto.subtle.deriveBits(
        {
          name: __teleDec(4),
          salt: b64ToBytes(v.saltBase64),
          iterations: Number(v.iterations) || 210000,
          hash: __teleDec(3)
        },
        keyMat,
        256
      );
      const verifierDigest = await crypto.subtle.digest(__teleDec(3), derivedBits);
      const computedB64 = bytesToB64(verifierDigest);
      if (computedB64 !== v.verifierHashBase64) {
        return { ok: false, error: 'Mật khẩu bản quyền không chính xác.' };
      }
      return {
        ok: true,
        owner: seal.owner,
        email: seal.email,
        extensionId: seal.extensionId,
        issuedAt: seal.issuedAt
      };
    } catch (err) {
      return { ok: false, error: err?.message || 'Lỗi xác thực mật khẩu.' };
    }
  }

  async function verifyExtensionIntegrity() {
    if (cachedVerifyPromise) return cachedVerifyPromise;
    cachedVerifyPromise = (async () => {
      if (EXPECTED_SEAL_SPKI_B64.startsWith('__TELE_')) {
        return { ok: true, mode: 'unsealed_dev', owner: EXPECTED_OWNER_NAME };
      }
      if (typeof chrome === 'undefined' || !chrome.runtime?.getURL || typeof crypto === 'undefined' || !crypto.subtle) {
        return { ok: true, mode: 'non_extension_env' };
      }
      try {
        const [sealRes, manRes] = await Promise.all([
          fetch(chrome.runtime.getURL(__teleDec(0)), { cache: 'no-store' }),
          fetch(chrome.runtime.getURL(__teleDec(1)), { cache: 'no-store' })
        ]);
        if (!sealRes.ok) {
          integrityLockedReason = 'Thiếu tệp chứng thực chữ ký số COPYRIGHT_SEAL.json.';
          return { ok: false, reason: integrityLockedReason };
        }
        if (!manRes.ok) {
          integrityLockedReason = 'Không thể kiểm tra toàn vẹn manifest.json.';
          return { ok: false, reason: integrityLockedReason };
        }
        const seal = await sealRes.json();
        const manBuf = await manRes.arrayBuffer();
        const manifestObj = JSON.parse(new TextDecoder().decode(manBuf));
        if (
          seal.owner !== EXPECTED_OWNER_NAME ||
          seal.email !== EXPECTED_OWNER_EMAIL ||
          seal.publicKeySpkiBase64 !== EXPECTED_SEAL_SPKI_B64
        ) {
          integrityLockedReason = 'Thông tin định danh bản quyền gốc đã bị thay đổi trái phép.';
          return { ok: false, reason: integrityLockedReason };
        }
        if (
          manifestObj.author !== EXPECTED_MANIFEST_AUTHOR ||
          manifestObj.name !== 'Tele Language' ||
          manifestObj.key !== EXPECTED_MANIFEST_KEY_B64
        ) {
          integrityLockedReason = 'Thông tin tác giả hoặc khóa định danh trong manifest.json đã bị sửa đổi.';
          return { ok: false, reason: integrityLockedReason };
        }
        const pubKey = await crypto.subtle.importKey(
          'spki',
          b64ToBytes(EXPECTED_SEAL_SPKI_B64),
          { name: __teleDec(2), hash: __teleDec(3) },
          false,
          ['verify']
        );
        const canonicalBytes = new TextEncoder().encode(buildCanonicalSealPayload(seal));
        const sigBytes = b64ToBytes(seal.signatureBase64 || '');
        const sigValid = await crypto.subtle.verify(
          { name: __teleDec(2) },
          pubKey,
          sigBytes,
          canonicalBytes
        );
        if (!sigValid) {
          integrityLockedReason = 'Chữ ký số RSA-2048 không hợp lệ — tệp chứng thực đã bị giả mạo.';
          return { ok: false, reason: integrityLockedReason };
        }
        const filesMap = seal.protectedFiles || {};
        const entries = Object.entries(filesMap);
        if (entries.length < 8) {
          integrityLockedReason = 'Danh sách tệp bảo vệ không đầy đủ.';
          return { ok: false, reason: integrityLockedReason };
        }
        if (filesMap[__teleDec(1)]) {
          const manHex = await sha256HexOfBuffer(manBuf);
          if (manHex !== filesMap[__teleDec(1)]) {
            integrityLockedReason = 'Tệp manifest.json đã bị chỉnh sửa khi chưa mở khóa mật khẩu.';
            return { ok: false, reason: integrityLockedReason, tamperedFile: __teleDec(1) };
          }
        }
        const otherEntries = entries.filter(([rel]) => rel !== __teleDec(1));
        const checkResults = await Promise.all(
          otherEntries.map(async ([relPath, expectedHex]) => {
            const fRes = await fetch(chrome.runtime.getURL(relPath), { cache: 'no-store' });
            if (!fRes.ok) return { ok: false, file: relPath };
            const buf = await fRes.arrayBuffer();
            const actualHex = await sha256HexOfBuffer(buf);
            return { ok: actualHex === expectedHex, file: relPath };
          })
        );
        const failed = checkResults.find((r) => !r.ok);
        if (failed) {
          integrityLockedReason = `Tệp «${failed.file}» đã bị thay đổi trái phép mà không có chữ ký mật khẩu của tác giả.`;
          return { ok: false, reason: integrityLockedReason, tamperedFile: failed.file };
        }
        if (typeof document !== 'undefined' && document.body) {
          const pageHtml = document.body.textContent || '';
          if (location.pathname.endsWith('flashcards.html') && !pageHtml.includes(EXPECTED_OWNER_NAME)) {
            integrityLockedReason = 'Tên tác giả bản quyền trên giao diện Studio đã bị xóa hoặc sửa đổi.';
            return { ok: false, reason: integrityLockedReason, tamperedFile: 'flashcards.html' };
          }
        }
        return {
          ok: true,
          owner: seal.owner,
          email: seal.email,
          extensionId: seal.extensionId,
          issuedAt: seal.issuedAt,
          protectedCount: entries.length
        };
      } catch (err) {
        integrityLockedReason = err?.message || 'Lỗi kiểm tra chữ ký bản quyền.';
        return { ok: false, reason: integrityLockedReason };
      }
    })();
    return cachedVerifyPromise;
  }

  function renderTamperLockScreen(reasonText) {
    if (typeof document === 'undefined' || !document.body) return;
    document.body.replaceChildren();
    Object.assign(document.body.style, {
      margin: '0',
      padding: '24px',
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: '#0D1021',
      color: '#F1F5FF',
      fontFamily: '"Public Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    });
    const box = document.createElement('div');
    Object.assign(box.style, {
      maxWidth: '520px',
      width: '100%',
      padding: '28px',
      borderRadius: '18px',
      background: '#191F36',
      border: '1.5px solid #EF4444',
      boxShadow: '0 24px 60px rgba(0, 0, 0, 0.65)',
      textAlign: 'center'
    });
    const badge = document.createElement('div');
    badge.textContent = __teleDec(5);
    Object.assign(badge.style, {
      display: 'inline-block',
      padding: '5px 12px',
      borderRadius: '999px',
      background: 'rgba(239, 68, 68, 0.16)',
      color: '#FCA5A5',
      fontSize: '11.5px',
      fontWeight: '800',
      letterSpacing: '0.04em',
      marginBottom: '14px'
    });
    const h2 = document.createElement('h2');
    h2.textContent = __teleDec(6);
    Object.assign(h2.style, { margin: '0 0 10px', fontSize: '20px', color: '#FFFFFF' });
    const p = document.createElement('p');
    p.textContent = reasonText || 'Bộ tệp cài đặt đã bị thay đổi khi không có mật khẩu ký số của chủ sở hữu.';
    Object.assign(p.style, { margin: '0 0 16px', fontSize: '13.5px', lineHeight: '1.6', color: '#C4CEEB' });
    const ownerBox = document.createElement('div');
    ownerBox.textContent = `Bản quyền thuộc về: ${EXPECTED_OWNER_NAME} (${EXPECTED_OWNER_EMAIL})`;
    Object.assign(ownerBox.style, {
      padding: '10px 14px',
      borderRadius: '10px',
      background: '#121629',
      border: '1px solid rgba(99, 116, 255, 0.35)',
      fontSize: '12.5px',
      fontWeight: '700',
      color: '#A5B4FC'
    });
    box.append(badge, h2, p, ownerBox);
    document.body.appendChild(box);
  }

  async function enforceRuntimeSeal() {
    const res = await verifyExtensionIntegrity();
    if (!res.ok) {
      renderTamperLockScreen(res.reason);
      return false;
    }
    return true;
  }

  root.TeleCore.CopyrightGuard = {
    EXPECTED_OWNER_NAME,
    EXPECTED_OWNER_EMAIL,
    verifyExtensionIntegrity,
    enforceRuntimeSeal,
    verifyOwnerPassword,
    isTamperLocked: () => Boolean(integrityLockedReason),
    getTamperReason: () => integrityLockedReason
  };
})();
