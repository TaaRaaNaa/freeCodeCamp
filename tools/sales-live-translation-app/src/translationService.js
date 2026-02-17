'use strict';

const DEFAULT_TIMEOUT_MS = 15000;

class TranslationServiceError extends Error {
  constructor(message, statusCode = 502) {
    super(message);
    this.name = 'TranslationServiceError';
    this.statusCode = statusCode;
  }
}

function getSupportedProviders() {
  return ['libretranslate', 'deepl', 'openai', 'mock'];
}

function sanitizeProvider(provider) {
  const candidate = String(provider || '')
    .trim()
    .toLowerCase();
  return getSupportedProviders().includes(candidate)
    ? candidate
    : 'libretranslate';
}

function normalizeTimeoutMs(value) {
  const parsed = Number.parseInt(value, 10);
  if (!Number.isFinite(parsed) || parsed <= 0) {
    return DEFAULT_TIMEOUT_MS;
  }
  return parsed;
}

async function translateText({ text, sourceLang, targetLang, config = {} }) {
  const provider = sanitizeProvider(config.provider);
  const timeoutMs = normalizeTimeoutMs(config.requestTimeoutMs);
  const payload = {
    text,
    sourceLang,
    targetLang,
    config,
    timeoutMs
  };

  try {
    switch (provider) {
      case 'deepl':
        return {
          translatedText: await translateWithDeepL(payload),
          provider
        };
      case 'openai':
        return {
          translatedText: await translateWithOpenAI(payload),
          provider
        };
      case 'mock':
        return {
          translatedText: translateWithMock(payload),
          provider
        };
      case 'libretranslate':
      default:
        return {
          translatedText: await translateWithLibreTranslate(payload),
          provider: 'libretranslate'
        };
    }
  } catch (error) {
    if (config.allowMockFallback && provider !== 'mock') {
      return {
        translatedText: translateWithMock(payload),
        provider: 'mock',
        fallbackNotice:
          'Primary provider failed, so a mock translation was returned.'
      };
    }

    if (error instanceof TranslationServiceError) {
      throw error;
    }

    throw new TranslationServiceError(error.message || 'Translation failed.');
  }
}

async function translateWithLibreTranslate({
  text,
  sourceLang,
  targetLang,
  config,
  timeoutMs
}) {
  const endpoint = config.libreTranslateUrl || 'https://libretranslate.com/translate';
  const requestBody = {
    q: text,
    source: sourceLang || 'auto',
    target: targetLang,
    format: 'text'
  };

  if (config.libreTranslateApiKey) {
    requestBody.api_key = config.libreTranslateApiKey;
  }

  const response = await fetchWithTimeout(
    endpoint,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(requestBody)
    },
    timeoutMs
  );

  if (!response.ok) {
    const bodySnippet = await safeReadText(response);
    throw new TranslationServiceError(
      `LibreTranslate request failed with ${response.status}. ${bodySnippet}`.trim()
    );
  }

  const data = await response.json();
  const translatedText = data && data.translatedText;

  if (typeof translatedText !== 'string' || !translatedText.trim()) {
    throw new TranslationServiceError(
      'LibreTranslate returned an invalid response payload.'
    );
  }

  return translatedText.trim();
}

async function translateWithDeepL({
  text,
  sourceLang,
  targetLang,
  config,
  timeoutMs
}) {
  if (!config.deeplApiKey) {
    throw new TranslationServiceError(
      'Missing DEEPL_API_KEY for DeepL translation provider.',
      500
    );
  }

  const endpoint = config.deeplApiUrl || 'https://api-free.deepl.com/v2/translate';
  const body = new URLSearchParams();
  body.set('text', text);
  body.set('target_lang', targetLang.toUpperCase());

  if (sourceLang && sourceLang !== 'auto') {
    body.set('source_lang', sourceLang.toUpperCase());
  }

  const response = await fetchWithTimeout(
    endpoint,
    {
      method: 'POST',
      headers: {
        Authorization: `DeepL-Auth-Key ${config.deeplApiKey}`,
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      body: body.toString()
    },
    timeoutMs
  );

  if (!response.ok) {
    const bodySnippet = await safeReadText(response);
    throw new TranslationServiceError(
      `DeepL request failed with ${response.status}. ${bodySnippet}`.trim()
    );
  }

  const data = await response.json();
  const translatedText = data && data.translations && data.translations[0]
    ? data.translations[0].text
    : '';

  if (typeof translatedText !== 'string' || !translatedText.trim()) {
    throw new TranslationServiceError('DeepL returned an invalid response payload.');
  }

  return translatedText.trim();
}

async function translateWithOpenAI({
  text,
  sourceLang,
  targetLang,
  config,
  timeoutMs
}) {
  if (!config.openAiApiKey) {
    throw new TranslationServiceError(
      'Missing OPENAI_API_KEY for OpenAI translation provider.',
      500
    );
  }

  const endpoint =
    config.openAiApiUrl || 'https://api.openai.com/v1/chat/completions';
  const model = config.openAiModel || 'gpt-4o-mini';
  const fromLanguage =
    sourceLang && sourceLang !== 'auto' ? sourceLang : 'the detected source language';

  const userPrompt = [
    `Translate the text from ${fromLanguage} to ${targetLang}.`,
    'Keep intent, tone, and punctuation.',
    'Return only the translated text.',
    '',
    text
  ].join('\n');

  const response = await fetchWithTimeout(
    endpoint,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${config.openAiApiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model,
        temperature: 0,
        messages: [
          {
            role: 'system',
            content:
              'You are a translation assistant that replies with only translated text.'
          },
          {
            role: 'user',
            content: userPrompt
          }
        ]
      })
    },
    timeoutMs
  );

  if (!response.ok) {
    const bodySnippet = await safeReadText(response);
    throw new TranslationServiceError(
      `OpenAI request failed with ${response.status}. ${bodySnippet}`.trim()
    );
  }

  const data = await response.json();
  const translatedText =
    data &&
    data.choices &&
    data.choices[0] &&
    data.choices[0].message &&
    data.choices[0].message.content
      ? String(data.choices[0].message.content)
      : '';

  if (!translatedText.trim()) {
    throw new TranslationServiceError('OpenAI returned an invalid response payload.');
  }

  return translatedText.trim();
}

function translateWithMock({ text, targetLang }) {
  return `[${targetLang}] ${text}`;
}

async function fetchWithTimeout(url, options, timeoutMs) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    return await fetch(url, {
      ...options,
      signal: controller.signal
    });
  } catch (error) {
    if (error && error.name === 'AbortError') {
      throw new TranslationServiceError(
        `Translation request timed out after ${timeoutMs}ms.`,
        504
      );
    }
    throw error;
  } finally {
    clearTimeout(timer);
  }
}

async function safeReadText(response) {
  try {
    const text = await response.text();
    return text.trim().slice(0, 180);
  } catch {
    return '';
  }
}

module.exports = {
  TranslationServiceError,
  getSupportedProviders,
  translateText
};
