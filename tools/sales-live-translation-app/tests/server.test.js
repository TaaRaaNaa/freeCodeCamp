'use strict';

const { after, before, describe, test } = require('node:test');
const assert = require('node:assert/strict');

const { createApp, normalizeLanguageCode } = require('../src/server');

let server;
let baseUrl;

before(async () => {
  const app = createApp({
    provider: 'mock',
    requestTimeoutMs: 3000,
    allowMockFallback: false
  });

  await new Promise((resolve, reject) => {
    server = app.listen(0, '127.0.0.1', () => {
      const address = server.address();
      baseUrl = `http://127.0.0.1:${address.port}`;
      resolve();
    });
    server.on('error', reject);
  });
});

after(async () => {
  if (!server) {
    return;
  }

  await new Promise((resolve, reject) => {
    server.close(error => {
      if (error) {
        reject(error);
        return;
      }
      resolve();
    });
  });
});

describe('sales live translation API', () => {
  test('returns health metadata', async () => {
    const response = await fetch(`${baseUrl}/api/health`);
    const body = await response.json();

    assert.equal(response.status, 200);
    assert.equal(body.ok, true);
    assert.equal(body.provider, 'mock');
  });

  test('translates text with mock provider', async () => {
    const response = await fetch(`${baseUrl}/api/translate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        text: 'Need enterprise pricing details',
        sourceLang: 'en',
        targetLang: 'es'
      })
    });
    const body = await response.json();

    assert.equal(response.status, 200);
    assert.equal(body.provider, 'mock');
    assert.equal(
      body.translatedText,
      '[es] Need enterprise pricing details'
    );
  });

  test('rejects request without target language', async () => {
    const response = await fetch(`${baseUrl}/api/translate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        text: 'hello',
        sourceLang: 'en'
      })
    });
    const body = await response.json();

    assert.equal(response.status, 400);
    assert.equal(body.error, 'INVALID_REQUEST');
  });
});

describe('normalizeLanguageCode', () => {
  test('normalizes valid language tags', () => {
    assert.equal(normalizeLanguageCode('PT_br'), 'pt-br');
    assert.equal(normalizeLanguageCode('EN'), 'en');
    assert.equal(normalizeLanguageCode('zh-CN'), 'zh-cn');
  });

  test('handles auto and invalid values', () => {
    assert.equal(normalizeLanguageCode('auto', true), 'auto');
    assert.equal(normalizeLanguageCode('', true), 'auto');
    assert.equal(normalizeLanguageCode('invalid-lang-code-xyz'), '');
    assert.equal(normalizeLanguageCode(undefined), '');
  });
});
