/*! Tele Language v5.6.2 Protected Build | Copyright (c) Lee Quang Thang (thang13108@gmail.com) */
(() => {
  'use strict';

  const root = typeof globalThis !== 'undefined' ? globalThis : self;
  root.TeleCore = root.TeleCore || {};

  // Khóa kết nối đám mây Supabase của dự án tele-language-db
  const SUPABASE_URL = 'https://zcltvpeycwjvkzemovrr.supabase.co';
  const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpjbHR2cGV5Y3dqdmt6ZW1vdnJyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY1ODU0NjMsImV4cCI6MjExMjE2MTQ2M30.xhUNOzGOcyUFuc85mobQxGH_aZ84Yb7THZw_JjvMMDE';

  // Cấu hình hạ tầng lưu trữ ảnh từ vựng WebP tĩnh qua GitHub + jsDelivr CDN (chuẩn EngDailyStreak)
  // Thay baseUrl theo mẫu 'https://cdn.jsdelivr.net/gh/<GITHUB_USER>/<REPO_NAME>@main/uploads/vocab' khi dùng kho ảnh riêng
  const VOCAB_CDN_CONFIG = Object.freeze({
    baseUrl: 'https://cdn.jsdelivr.net/gh/ezreal0407/storage-imgs@main/uploads/vocab',
    repoTemplate: 'https://cdn.jsdelivr.net/gh/<GITHUB_USER>/<REPO_NAME>@main/uploads/vocab',
    visualSubdir: 'visual',
    ext: '.webp',
    enableSemanticFallback: true
  });

  // Cấu hình tên miền ảo & bảng lưu trữ khớp 100% với core/account_sync.js
  const VIRTUAL_EMAIL_DOMAIN = 'telelang.app';
  const STUDY_DATA_TABLE = 'user_study_data';
  const AUTO_SYNC_DEBOUNCE_MS = 3000;

  function getCleanSupabaseUrl() {
    const raw = String(SUPABASE_URL || '').trim().replace(/\/+$/, '');
    if (!raw || raw.includes('YOUR_PROJECT') || raw.includes('REPLACE_ME')) return '';
    return /^https?:\/\/[a-z0-9.-]+(?::\d+)?$/i.test(raw) ? raw : '';
  }

  function getCleanAnonKey() {
    const raw = String(SUPABASE_ANON_KEY || '').trim();
    if (!raw || raw.includes('YOUR_SUPABASE') || raw.includes('REPLACE_ME')) return '';
    return raw.length >= 20 ? raw : '';
  }

  function isCloudConfigured() {
    return Boolean(getCleanSupabaseUrl() && getCleanAnonKey());
  }

  function resolveAccountEmail(identifier) {
    const clean = String(identifier || '').trim().toLowerCase();
    if (!clean) return '';
    if (clean.includes('@')) return clean;
    const safeUser = clean.replace(/[^a-z0-9._-]/g, '');
    return safeUser ? `${safeUser}@${VIRTUAL_EMAIL_DOMAIN}` : '';
  }

  root.TeleCore.CloudConfig = {
    get SUPABASE_URL() {
      return getCleanSupabaseUrl();
    },
    get SUPABASE_ANON_KEY() {
      return getCleanAnonKey();
    },
    VOCAB_CDN_CONFIG,
    VIRTUAL_EMAIL_DOMAIN,
    STUDY_DATA_TABLE,
    AUTO_SYNC_DEBOUNCE_MS,
    getCleanSupabaseUrl,
    getCleanAnonKey,
    isCloudConfigured,
    isConfigured: isCloudConfigured,
    resolveAccountEmail
  };
})();
