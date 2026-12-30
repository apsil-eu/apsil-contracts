#!/usr/bin/env node
'use strict';

/**
 * Draft 2020-12 JSON Schema validator for apsil-contracts.
 * Uses ajv/dist/2020 + ajv-formats when available (via local install or NODE_PATH in CI).
 * Zero network calls and zero references to private repositories.
 *
 * Usage:
 *   node scripts/validate-schemas.mjs [--require-ajv]
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const contractsRoot = path.resolve(__dirname, '..');
const require = createRequire(import.meta.url);
const requireAjv = process.argv.includes('--require-ajv');
const DRAFT_2020_12 = 'https://json-schema.org/draft/2020-12/schema';

function tryLoadAjv() {
  try {
    const Ajv2020 = require('ajv/dist/2020');
    const addFormats = require('ajv-formats');
    const ajv = new Ajv2020({ allErrors: true, strict: false });
    addFormats(ajv);
    return ajv;
  } catch (err) {
    if (requireAjv) {
      throw new Error(`ajv/dist/2020 + ajv-formats required (--require-ajv) but unavailable: ${err.message}`);
    }
    return null;
  }
}

function listSchemas(relDir) {
  const full = path.join(contractsRoot, relDir);
  if (!fs.existsSync(full)) return [];
  return fs.readdirSync(full)
    .filter((n) => n.endsWith('.schema.json'))
    .sort()
    .map((n) => path.join(full, n));
}

function buildFixtures() {
  const validManifest = {
    schema: 'apsil_share_manifest/1',
    purpose: 'post_session_debrief',
    sender_display_name: 'Pilot-Alpha',
    recording: {
      start_utc: '2026-12-20T21:20:11Z',
      end_utc: '2026-12-20T21:41:56Z',
      frames: 1200,
      sha256: '0'.repeat(64)
    },
    recipients_scope: 'participants_of_engagement',
    field_profile: 'debrief_v1',
    includes_telemetry: true,
    created_utc: '2026-12-20T21:45:03Z',
    expires_utc: '2027-01-19T21:45:03Z',
    tool: { name: 'Apsil', version: '0.7.21', sdk: '5.0.0 (sc-5.0.4)' },
    signature: {
      alg: 'ES256',
      key_id: '0123456789abcdef',
      public_key: { kty: 'EC', crv: 'P-256', x: 'A'.repeat(43), y: 'B'.repeat(43) },
      install_cert: 'eyJhbGciOiJFUzI1NiJ9.eyJzY2hlbWEiOiJhcHNpbF9pbnN0YWxsX2NlcnQvMSJ9.U0lH',
      value: 'U1lOVEhFVElDX1NJRw=='
    }
  };

  return {
    validSession: {
      schema: 'apsil_session/1',
      exportedAtUtc: '2026-12-29T12:00:00Z',
      viewerVersion: '0.8.25',
      sessionName: 'Schema Check Session',
      players: [{
        id: 'p1',
        name: 'Pilot-Alpha',
        filename: 'alpha.apreplay',
        visible: true,
        timeOffsetMs: 0,
        videoClips: [{
          id: 'vc_1',
          filename: '2026-12-29 12-00-00.mp4',
          sizeBytes: 1048576,
          durationSec: 120.5,
          offsetMs: -500,
          sourceRatio: '16:9',
          cropMode: 'fit',
          syncStatus: 'presynced',
          matchSource: 'container_meta'
        }]
      }],
      settings: {
        viewMode: '3d',
        videoLayout: 'split',
        videoSplitRatio: '50-50'
      }
    },
    invalidSessionAbsPath: {
      schema: 'apsil_session/1',
      exportedAtUtc: '2026-12-29T12:00:00Z',
      viewerVersion: '0.8.25',
      sessionName: 'Bad Video Path',
      players: [{
        id: 'p1',
        name: 'Pilot-Alpha',
        videoClips: [{ filename: 'C:\\Users\\pilot\\Videos\\clip.mp4', offsetMs: 0 }]
      }]
    },
    invalidSessionBadSyncStatus: {
      schema: 'apsil_session/1',
      exportedAtUtc: '2026-12-29T12:00:00Z',
      viewerVersion: '0.8.25',
      sessionName: 'Bad Sync Status',
      players: [{
        id: 'p1',
        name: 'Pilot-Alpha',
        videoClips: [{ filename: 'clip.mp4', offsetMs: 0, syncStatus: 'auto_magic' }]
      }]
    },
    validPackHiddenCheckpoint: {
      meta: {
        schema: 'apsil_unified_pack/1',
        pack_format: '2.1',
        profile: 'public-archetypes',
        track_schema: 'apsil_track_3d/1',
        track_count: 1
      },
      ships: [],
      tracks_3d: {
        'track:demo': {
          schema: 'apsil_track_3d/1',
          name: 'Demo Track',
          checkpoints: [
            { id: 'cp_0', index: 0, type: 'start', pos_m: [0, 0, 0], hidden: false },
            { id: 'cp_1', index: 1, type: 'sector', pos_m: [100, 0, 0], hidden: true }
          ]
        }
      }
    },
    invalidPackWithUvs: {
      meta: { schema: 'apsil_unified_pack/1', pack_format: '2.1' },
      ships: [],
      models_3d: { s1: { verts: [0, 0, 0], tris: [0, 0, 0], uvs: [0, 0] } }
    },
    validShareManifest: validManifest,
    invalidShareManifestBadKid: {
      ...validManifest,
      signature: { ...validManifest.signature, key_id: 'NOT-HEX' }
    },
    validInstallCert: {
      schema: 'apsil_install_cert/1',
      iss: 'api.apsil.eu',
      aud: 'apsil-debrief-verify',
      sub: 'install:0123456789abcdef',
      kid: '0123456789abcdef',
      iat: 1798368000,
      exp: 1800960000,
      jwk: { kty: 'EC', crv: 'P-256', x: 'A'.repeat(43), y: 'B'.repeat(43) }
    },
    validDebriefPackage: {
      schema: 'apsil_debrief_package/1',
      manifest: validManifest,
      payload: {
        format: 'apreplay',
        filename: 'session_demo.apreplay',
        encoding: 'base64',
        data_b64: 'QVBSRVBMQVk='
      }
    },
    invalidDebriefPackageBadFormat: {
      schema: 'apsil_debrief_package/1',
      manifest: validManifest,
      payload: {
        format: 'legacy',
        filename: 'session_demo.legacy',
        encoding: 'base64',
        data_b64: 'TEVHQUNZ'
      }
    }
  };
}

function main() {
  const schemas = [...listSchemas('telemetry'), ...listSchemas('debrief')];
  if (schemas.length < 6) {
    throw new Error(`Expected >= 6 schemas, found ${schemas.length}`);
  }

  const ajv = tryLoadAjv();
  const byId = new Map();
  const errors = [];

  for (const abs of schemas) {
    const raw = JSON.parse(fs.readFileSync(abs, 'utf8'));
    if (raw.$schema !== DRAFT_2020_12) {
      errors.push(`${path.basename(abs)}: expected $schema '${DRAFT_2020_12}', got '${String(raw.$schema)}'`);
    }
    if (typeof raw.$id !== 'string' || !raw.$id.startsWith('https://apsil.eu/schemas/')) {
      errors.push(`${path.basename(abs)}: invalid or missing $id`);
    }
    byId.set(path.basename(abs), raw);
    if (ajv) {
      ajv.addSchema(raw, raw.$id);
      if (!ajv.validateSchema(raw)) {
        errors.push(`${path.basename(abs)}: invalid Draft 2020-12 schema: ${JSON.stringify(ajv.errors)}`);
      }
    }
  }

  const pv = JSON.parse(fs.readFileSync(path.join(contractsRoot, 'telemetry', 'parity-vectors.json'), 'utf8'));
  if (!pv.binary_header || pv.binary_header.magic_ascii !== 'APREPLAY' || pv.binary_header.current_format_version !== 6) {
    errors.push('parity-vectors.json: expected magic APREPLAY and current_format_version 6');
  }

  if (!ajv) {
    if (errors.length > 0) {
      console.error('[validate-schemas] FAIL:', errors);
      process.exit(1);
    }
    console.warn(`[validate-schemas] WARN: ajv not installed locally; verified JSON + $schema/$id metadata only (schemas=${schemas.length}, parity_vectors=${pv.vectors.length}). Pass NODE_PATH with ajv/dist/2020 + ajv-formats for full Draft 2020-12 validation.`);
    return;
  }

  let checks = 0;
  function check(label, schemaName, instance, expectValid) {
    const schema = byId.get(schemaName);
    const validate = schema ? ajv.getSchema(schema.$id) : null;
    if (!validate) {
      errors.push(`${label}: compiled schema not found (${schemaName})`);
      return;
    }
    const ok = Boolean(validate(instance));
    if (ok !== expectValid) {
      errors.push(`${label}: expected valid=${expectValid}, got ${ok} (${JSON.stringify(validate.errors)})`);
    }
    checks++;
  }

  for (const vec of pv.vectors) {
    check(`parity:${vec.id}`, 'unified-telemetry-frame-0.4.schema.json', vec.frame, true);
  }
  const syncedFrame = structuredClone(pv.vectors[0].frame);
  syncedFrame.source_status.clock_sync_source = 'synced';
  check('frame:clock_sync_source=synced', 'unified-telemetry-frame-0.4.schema.json', syncedFrame, true);

  const localUtcFrame = structuredClone(pv.vectors[0].frame);
  localUtcFrame.source_status.clock_sync_source = 'local_utc';
  check('frame:clock_sync_source=local_utc', 'unified-telemetry-frame-0.4.schema.json', localUtcFrame, true);

  const badClockFrame = structuredClone(pv.vectors[0].frame);
  badClockFrame.source_status.clock_sync_source = 'ntp_guess';
  check('frame:reject-bad-clock_sync_source', 'unified-telemetry-frame-0.4.schema.json', badClockFrame, false);

  const fx = buildFixtures();
  check('session:valid-video-sync', 'apsil-session-1.schema.json', fx.validSession, true);
  check('session:reject-abs-path', 'apsil-session-1.schema.json', fx.invalidSessionAbsPath, false);
  check('session:reject-bad-syncStatus', 'apsil-session-1.schema.json', fx.invalidSessionBadSyncStatus, false);
  check('pack:valid-hidden-checkpoint', 'apsil-unified-pack-1.schema.json', fx.validPackHiddenCheckpoint, true);
  check('pack:reject-uvs', 'apsil-unified-pack-1.schema.json', fx.invalidPackWithUvs, false);
  check('debrief-manifest:valid', 'apsil_share_manifest.schema.json', fx.validShareManifest, true);
  check('debrief-manifest:reject-bad-kid', 'apsil_share_manifest.schema.json', fx.invalidShareManifestBadKid, false);
  check('install-cert:valid', 'apsil_install_cert.schema.json', fx.validInstallCert, true);
  check('debrief-package:valid-xref', 'apsil_debrief_package.schema.json', fx.validDebriefPackage, true);
  check('debrief-package:reject-bad-format', 'apsil_debrief_package.schema.json', fx.invalidDebriefPackageBadFormat, false);

  if (errors.length > 0) {
    console.error(`[validate-schemas] FAIL (${errors.length} error(s)):`);
    for (const e of errors) console.error(`  - ${e}`);
    process.exit(1);
  }

  console.log(`[validate-schemas] PASS (engine=ajv-2020, schemas=${schemas.length}, checks=${checks}, parity_vectors=${pv.vectors.length})`);
}

main();
