'use strict';

const path = require('path');
const express = require('express');

const {
  TranslationServiceError,
  getSupportedProviders,
  translateText
} = require('./translationService');

const MAX_SOURCE_TEXT_LENGTH = 5000;
const DEFAULT_PORT = 5050;

function buildConfigFromEnv(env = process.env) {
  const timeoutCandidate = Number.parseInt(env.TRANSLATION_TIMEOUT_MS, 10);
  const requestTimeoutMs =
    Number.isFinite(timeoutCandidate) && timeoutCandidate > 0
      ? timeoutCandidate
      : 15000;

  return {
    provider: (env.TRANSLATION_PROVIDER || 'libretranslate').toLowerCase(),
    requestTimeoutMs,
    allowMockFallback: String(env.ALLOW_MOCK_FALLBACK || 'true') !== 'false',
    libreTranslateUrl:
      env.LIBRETRANSLATE_URL || 'https://libretranslate.com/translate',
    libreTranslateApiKey: env.LIBRETRANSLATE_API_KEY || '',
    deeplApiUrl: env.DEEPL_API_URL || 'https://api-free.deepl.com/v2/translate',
    deeplApiKey: env.DEEPL_API_KEY || '',
    openAiApiUrl: env.OPENAI_API_URL || 'https://api.openai.com/v1/chat/completions',
    openAiApiKey: env.OPENAI_API_KEY || '',
    openAiModel: env.OPENAI_MODEL || 'gpt-4o-mini'
  };
}

function normalizeLanguageCode(value, allowAuto = false) {
  if (typeof value !== 'string') {
    return allowAuto ? 'auto' : '';
  }

  const normalized = value
    .trim()
    .toLowerCase()
    .replace(/_/g, '-');

  if (!normalized) {
    return allowAuto ? 'auto' : '';
  }

  if (allowAuto && normalized === 'auto') {
    return 'auto';
  }

  return /^[a-z]{2,3}(-[a-z]{2})?$/.test(normalized) ? normalized : '';
}

function createApp(config = buildConfigFromEnv()) {
  const app = express();
  const publicDirectory = path.resolve(__dirname, '..', 'public');

  app.use(express.json({ limit: '1mb' }));
  app.use(express.static(publicDirectory));

  app.get('/api/health', (req, res) => {
    res.json({
      ok: true,
      provider: config.provider,
      allowMockFallback: Boolean(config.allowMockFallback)
    });
  });

  app.get('/api/meta', (req, res) => {
    res.json({
      provider: config.provider,
      providers: getSupportedProviders(),
      maxSourceTextLength: MAX_SOURCE_TEXT_LENGTH,
      allowMockFallback: Boolean(config.allowMockFallback)
    });
  });

  app.post('/api/translate', async (req, res) => {
    const sourceText =
      req.body && typeof req.body.text === 'string' ? req.body.text.trim() : '';
    const sourceLang = normalizeLanguageCode(req.body.sourceLang, true);
    const targetLang = normalizeLanguageCode(req.body.targetLang, false);

    if (!sourceText) {
      return res.status(400).json({
        error: 'INVALID_REQUEST',
        message: 'The "text" field is required.'
      });
    }

    if (!targetLang) {
      return res.status(400).json({
        error: 'INVALID_REQUEST',
        message:
          'The "targetLang" field is required and must look like "es" or "pt-br".'
      });
    }

    if (!sourceLang) {
      return res.status(400).json({
        error: 'INVALID_REQUEST',
        message:
          'The "sourceLang" field must be "auto" or look like "en" / "fr-ca".'
      });
    }

    if (sourceText.length > MAX_SOURCE_TEXT_LENGTH) {
      return res.status(413).json({
        error: 'TOO_LONG',
        message: `Input exceeds max length of ${MAX_SOURCE_TEXT_LENGTH} characters.`
      });
    }

    if (sourceLang !== 'auto' && sourceLang === targetLang) {
      return res.json({
        translatedText: sourceText,
        provider: 'none',
        sourceLang,
        targetLang,
        latencyMs: 0
      });
    }

    const startedAt = Date.now();
    try {
      const result = await translateText({
        text: sourceText,
        sourceLang,
        targetLang,
        config
      });

      return res.json({
        translatedText: result.translatedText,
        provider: result.provider,
        sourceLang,
        targetLang,
        latencyMs: Date.now() - startedAt,
        fallbackNotice: result.fallbackNotice || null
      });
    } catch (error) {
      const statusCode =
        error instanceof TranslationServiceError && error.statusCode
          ? error.statusCode
          : 502;
      const message =
        error instanceof Error ? error.message : 'Unable to translate text.';

      return res.status(statusCode).json({
        error: 'TRANSLATION_FAILED',
        message
      });
    }
  });

  app.get(/.*/, (req, res) => {
    res.sendFile(path.join(publicDirectory, 'index.html'));
  });

  return app;
}

function startServer() {
  const app = createApp();
  const candidatePort = Number.parseInt(process.env.PORT, 10);
  const port =
    Number.isFinite(candidatePort) && candidatePort > 0
      ? candidatePort
      : DEFAULT_PORT;
  const host = process.env.HOST || '0.0.0.0';

  app.listen(port, host, () => {
    // eslint-disable-next-line no-console
    console.log(
      `Sales live translation app running at http://${host}:${port} (provider: ${
        buildConfigFromEnv().provider
      })`
    );
  });
}

if (require.main === module) {
  startServer();
}

module.exports = {
  buildConfigFromEnv,
  createApp,
  normalizeLanguageCode,
  startServer
};
