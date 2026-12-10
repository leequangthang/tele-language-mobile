#!/usr/bin/env node
/**
 * Tele Language v1.2 (Build 6.0.5) — RSA-2048 + SHA-256 Tamper Seal Utility
 * Author: Lee Quang Thang (thang13108@gmail.com)
 *
 * Usage:
 *   node tools/reseal_copyright.mjs                         # Re-hash 53 protected files & sign with fresh RSA-2048 seal key
 *   node tools/reseal_copyright.mjs --private-key key.pem   # Re-hash & sign using owner's existing RSA-2048 private key PEM
 *   node tools/reseal_copyright.mjs --unsealed-dev          # Enable local unsealed_dev mode for rapid hot-reload testing
 *   node tools/reseal_copyright.mjs --verify                # Cryptographically verify COPYRIGHT_SEAL.json & all 53 files
 */

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

const SEAL_PATH = path.join(ROOT_DIR, 'COPYRIGHT_SEAL.json');
const GUARD_PATH = path.join(ROOT_DIR, 'core', 'copyright_guard.js');
const MANIFEST_PATH = path.join(ROOT_DIR, 'manifest.json');

function sha256HexFile(absPath) {
  const buf = fs.readFileSync(absPath);
  return crypto.createHash('sha256').update(buf).digest('hex');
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

function updateGuardPublicKey(spkiB64) {
  let src = fs.readFileSync(GUARD_PATH, 'utf8');
  const re = /const EXPECTED_SEAL_SPKI_B64\s*=\s*'[^']+';/;
  if (!re.test(src)) {
    throw new Error('Could not locate EXPECTED_SEAL_SPKI_B64 in core/copyright_guard.js');
  }
  src = src.replace(re, `const EXPECTED_SEAL_SPKI_B64 = '${spkiB64}';`);
  fs.writeFileSync(GUARD_PATH, src, 'utf8');
}

async function verifyCurrentSeal() {
  const seal = JSON.parse(fs.readFileSync(SEAL_PATH, 'utf8'));
  const guardSrc = fs.readFileSync(GUARD_PATH, 'utf8');
  const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));

  const spkiMatch = guardSrc.match(/const EXPECTED_SEAL_SPKI_B64\s*=\s*'([^']+)';/);
  if (!spkiMatch) throw new Error('Missing EXPECTED_SEAL_SPKI_B64 in copyright_guard.js');
  const guardSpki = spkiMatch[1];

  if (guardSpki.startsWith('__TELE_')) {
    console.log('[Tele Seal] Mode: unsealed_dev (Local Dev Bypass Active)');
    return true;
  }

  if (seal.owner !== 'Lee Quang Thang' || seal.email !== 'thang13108@gmail.com') {
    throw new Error('Owner identity mismatch in COPYRIGHT_SEAL.json');
  }
  if (manifest.author !== 'Lee Quang Thang (thang13108@gmail.com)' || manifest.name !== 'Tele Language') {
    throw new Error('Manifest author/name mismatch');
  }
  if (seal.publicKeySpkiBase64 !== guardSpki) {
    throw new Error('SPKI public key mismatch between COPYRIGHT_SEAL.json and core/copyright_guard.js');
  }

  const pubDer = Buffer.from(guardSpki, 'base64');
  const pubKeyObj = crypto.createPublicKey({ key: pubDer, format: 'der', type: 'spki' });
  const canonical = Buffer.from(buildCanonicalSealPayload(seal), 'utf8');
  const sig = Buffer.from(seal.signatureBase64, 'base64');

  const sigOk = crypto.verify('RSA-SHA256', canonical, pubKeyObj, sig);
  if (!sigOk) {
    throw new Error('RSA-2048 signature verification FAILED!');
  }

  const entries = Object.entries(seal.protectedFiles || {});
  for (const [relPath, expectedHex] of entries) {
    const abs = path.join(ROOT_DIR, relPath);
    if (!fs.existsSync(abs)) {
      throw new Error(`Protected file missing: ${relPath}`);
    }
    const actualHex = sha256HexFile(abs);
    if (actualHex !== expectedHex) {
      throw new Error(`SHA-256 mismatch on ${relPath}: expected ${expectedHex}, got ${actualHex}`);
    }
  }

  // Also test WebCrypto subtle.verify compatibility (exact browser path)
  const webPubKey = await crypto.webcrypto.subtle.importKey(
    'spki',
    pubDer,
    { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' },
    false,
    ['verify']
  );
  const webOk = await crypto.webcrypto.subtle.verify(
    { name: 'RSASSA-PKCS1-v1_5' },
    webPubKey,
    sig,
    canonical
  );
  if (!webOk) {
    throw new Error('WebCrypto RSASSA-PKCS1-v1_5 verification FAILED!');
  }

  console.log(`[Tele Seal] VERIFIED OK — ${entries.length}/${entries.length} protected files & RSA-2048 WebCrypto signature valid.`);
  return true;
}

async function main() {
  const args = process.argv.slice(2);
  if (args.includes('--verify')) {
    await verifyCurrentSeal();
    return;
  }

  if (args.includes('--unsealed-dev')) {
    updateGuardPublicKey('__TELE_UNSEALED_DEV_MODE__');
    console.log('[Tele Seal] Switched core/copyright_guard.js to unsealed_dev mode for local testing.');
    return;
  }

  const seal = JSON.parse(fs.readFileSync(SEAL_PATH, 'utf8'));
  let privateKeyObj;
  let publicKeyObj;

  const keyIdx = args.indexOf('--private-key');
  if (keyIdx !== -1 && args[keyIdx + 1]) {
    const pem = fs.readFileSync(path.resolve(args[keyIdx + 1]), 'utf8');
    privateKeyObj = crypto.createPrivateKey(pem);
    publicKeyObj = crypto.createPublicKey(privateKeyObj);
  } else {
    const pair = crypto.generateKeyPairSync('rsa', { modulusLength: 2048 });
    privateKeyObj = pair.privateKey;
    publicKeyObj = pair.publicKey;
  }

  const spkiDer = publicKeyObj.export({ type: 'spki', format: 'der' });
  const spkiB64 = Buffer.from(spkiDer).toString('base64');

  // Step 1: Update EXPECTED_SEAL_SPKI_B64 in core/copyright_guard.js BEFORE hashing protectedFiles
  updateGuardPublicKey(spkiB64);

  // Step 2: Recompute SHA-256 hashes for all 53 protected files
  const protectedKeys = Object.keys(seal.protectedFiles || {}).sort();
  const nextProtected = {};
  for (const relPath of protectedKeys) {
    const abs = path.join(ROOT_DIR, relPath);
    if (!fs.existsSync(abs)) {
      throw new Error(`Missing protected file during seal: ${relPath}`);
    }
    nextProtected[relPath] = sha256HexFile(abs);
  }

  // Step 3: Build & sign COPYRIGHT_SEAL.json preserving owner identity & ownerPinVerifier
  const updatedSeal = {
    sealVersion: seal.sealVersion || '6.0.5',
    owner: 'Lee Quang Thang',
    email: 'thang13108@gmail.com',
    extensionId: seal.extensionId || 'fojkkfgjpiemiaidacgiagdpcjhhdnpg',
    publicKeySpkiBase64: spkiB64,
    ownerPinVerifier: seal.ownerPinVerifier,
    protectedFiles: nextProtected,
    issuedAt: new Date().toISOString(),
    signatureBase64: '',
    protectedCount: protectedKeys.length
  };

  const canonical = Buffer.from(buildCanonicalSealPayload(updatedSeal), 'utf8');
  const signature = crypto.sign('RSA-SHA256', canonical, privateKeyObj);
  updatedSeal.signatureBase64 = signature.toString('base64');

  fs.writeFileSync(SEAL_PATH, JSON.stringify(updatedSeal, null, 2) + '\n', 'utf8');
  console.log(`[Tele Seal] Re-sealed ${protectedKeys.length} protected files in COPYRIGHT_SEAL.json.`);

  await verifyCurrentSeal();
}

main().catch((err) => {
  console.error('[Tele Seal Error]', err.message || err);
  process.exit(1);
});
