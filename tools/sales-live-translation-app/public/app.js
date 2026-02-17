'use strict';

const LANGUAGES = [
  { code: 'en', label: 'English' },
  { code: 'es', label: 'Spanish' },
  { code: 'fr', label: 'French' },
  { code: 'de', label: 'German' },
  { code: 'it', label: 'Italian' },
  { code: 'pt', label: 'Portuguese' },
  { code: 'nl', label: 'Dutch' },
  { code: 'sv', label: 'Swedish' },
  { code: 'no', label: 'Norwegian' },
  { code: 'da', label: 'Danish' },
  { code: 'pl', label: 'Polish' },
  { code: 'tr', label: 'Turkish' },
  { code: 'ar', label: 'Arabic' },
  { code: 'he', label: 'Hebrew' },
  { code: 'hi', label: 'Hindi' },
  { code: 'ja', label: 'Japanese' },
  { code: 'ko', label: 'Korean' },
  { code: 'zh-cn', label: 'Chinese (Simplified)' }
];

const QUICK_PHRASES = [
  'Thank you for taking the call today.',
  'Would you like a quick walkthrough of the pricing options?',
  'We can customize this plan for your team size and timeline.',
  'If you approve today, onboarding can begin this week.',
  'I will send a recap email with next steps right after this call.'
];

const SPEECH_LOCALE_BY_CODE = {
  ar: 'ar-SA',
  de: 'de-DE',
  en: 'en-US',
  es: 'es-ES',
  fr: 'fr-FR',
  he: 'he-IL',
  hi: 'hi-IN',
  it: 'it-IT',
  ja: 'ja-JP',
  ko: 'ko-KR',
  nl: 'nl-NL',
  no: 'no-NO',
  pl: 'pl-PL',
  pt: 'pt-PT',
  sv: 'sv-SE',
  tr: 'tr-TR',
  'zh-cn': 'zh-CN'
};

const HISTORY_STORAGE_KEY = 'sales-live-translation-history-v1';
const MAX_HISTORY_ITEMS = 20;

const elements = {};
let translateTimer = null;
let activeRequestController = null;
let requestSequence = 0;
let speechRecognition = null;
let dictationActive = false;
let historyEntries = [];

document.addEventListener('DOMContentLoaded', () => {
  cacheElements();
  initializeLanguageSelects();
  initializeQuickPhrases();
  initializeHistory();
  initializeEvents();
  initializeDictation();
  loadServerMeta();
  updateCharCount();
  setStatus('Type a message to start live translation.');
});

function cacheElements() {
  elements.providerBadge = document.getElementById('providerBadge');
  elements.statusMessage = document.getElementById('statusMessage');
  elements.sourceLanguage = document.getElementById('sourceLanguage');
  elements.targetLanguage = document.getElementById('targetLanguage');
  elements.swapLanguagesButton = document.getElementById('swapLanguagesButton');
  elements.dictationButton = document.getElementById('dictationButton');
  elements.voiceSupportHint = document.getElementById('voiceSupportHint');
  elements.sourceText = document.getElementById('sourceText');
  elements.charCount = document.getElementById('charCount');
  elements.liveTranscript = document.getElementById('liveTranscript');
  elements.translatedText = document.getElementById('translatedText');
  elements.copyButton = document.getElementById('copyButton');
  elements.speakButton = document.getElementById('speakButton');
  elements.clearButton = document.getElementById('clearButton');
  elements.quickPhraseList = document.getElementById('quickPhraseList');
  elements.historyList = document.getElementById('historyList');
}

function initializeLanguageSelects() {
  const sourceOptions = [{ code: 'auto', label: 'Auto Detect' }].concat(
    LANGUAGES
  );

  renderLanguageOptions(elements.sourceLanguage, sourceOptions);
  renderLanguageOptions(elements.targetLanguage, LANGUAGES);

  elements.sourceLanguage.value = 'auto';
  elements.targetLanguage.value = 'es';
}

function renderLanguageOptions(selectElement, options) {
  for (const option of options) {
    const node = document.createElement('option');
    node.value = option.code;
    node.textContent = `${option.label} (${option.code})`;
    selectElement.appendChild(node);
  }
}

function initializeQuickPhrases() {
  for (const phrase of QUICK_PHRASES) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'pill';
    button.textContent = phrase;
    button.addEventListener('click', () => {
      insertSourceText(phrase);
      scheduleTranslation();
    });
    elements.quickPhraseList.appendChild(button);
  }
}

function initializeEvents() {
  elements.sourceText.addEventListener('input', () => {
    updateCharCount();
    scheduleTranslation();
  });

  elements.sourceLanguage.addEventListener('change', () => {
    if (speechRecognition) {
      speechRecognition.lang = mapSpeechLocale(elements.sourceLanguage.value);
    }
    scheduleTranslation();
  });

  elements.targetLanguage.addEventListener('change', scheduleTranslation);
  elements.swapLanguagesButton.addEventListener('click', onSwapLanguages);
  elements.copyButton.addEventListener('click', onCopyTranslation);
  elements.clearButton.addEventListener('click', onClearAll);
  elements.speakButton.addEventListener('click', onSpeakTranslation);
  elements.dictationButton.addEventListener('click', onToggleDictation);
}

function initializeDictation() {
  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

  if (!SpeechRecognition) {
    elements.dictationButton.disabled = true;
    elements.voiceSupportHint.textContent =
      'Speech dictation is not supported in this browser.';
    return;
  }

  speechRecognition = new SpeechRecognition();
  speechRecognition.continuous = true;
  speechRecognition.interimResults = true;
  speechRecognition.lang = mapSpeechLocale(elements.sourceLanguage.value);

  speechRecognition.onresult = event => {
    let finalText = '';
    let interimText = '';

    for (let i = event.resultIndex; i < event.results.length; i += 1) {
      const transcript = event.results[i][0].transcript;
      if (event.results[i].isFinal) {
        finalText += `${transcript} `;
      } else {
        interimText += transcript;
      }
    }

    if (finalText.trim()) {
      insertSourceText(finalText.trim());
      scheduleTranslation();
    }

    elements.liveTranscript.textContent = interimText
      ? `Listening: ${interimText}`
      : '';
  };

  speechRecognition.onerror = event => {
    setStatus(`Dictation error: ${event.error}`, 'warning');
  };

  speechRecognition.onend = () => {
    dictationActive = false;
    elements.liveTranscript.textContent = '';
    elements.dictationButton.textContent = 'Start Dictation';
  };
}

function onToggleDictation() {
  if (!speechRecognition) {
    return;
  }

  if (dictationActive) {
    speechRecognition.stop();
    dictationActive = false;
    elements.dictationButton.textContent = 'Start Dictation';
    return;
  }

  speechRecognition.lang = mapSpeechLocale(elements.sourceLanguage.value);
  speechRecognition.start();
  dictationActive = true;
  elements.dictationButton.textContent = 'Stop Dictation';
  setStatus('Dictation started. Speak clearly and pause between phrases.');
}

function mapSpeechLocale(languageCode) {
  if (languageCode === 'auto') {
    return 'en-US';
  }
  return SPEECH_LOCALE_BY_CODE[languageCode] || 'en-US';
}

function onSwapLanguages() {
  const currentSource = elements.sourceLanguage.value;
  const currentTarget = elements.targetLanguage.value;
  const nextSource = currentSource === 'auto' ? currentTarget : currentTarget;
  const nextTarget = currentSource === 'auto' ? 'en' : currentSource;

  elements.sourceLanguage.value = nextSource;
  elements.targetLanguage.value = nextTarget;

  const sourceText = elements.sourceText.value;
  const translatedText = elements.translatedText.textContent;
  if (translatedText) {
    elements.sourceText.value = translatedText;
    elements.translatedText.textContent = sourceText;
  }

  updateCharCount();
  scheduleTranslation();
}

function onClearAll() {
  elements.sourceText.value = '';
  elements.translatedText.textContent = '';
  elements.liveTranscript.textContent = '';
  updateCharCount();
  setStatus('Cleared source and translated text.');
}

async function onCopyTranslation() {
  const text = elements.translatedText.textContent.trim();
  if (!text) {
    setStatus('No translated text to copy yet.', 'warning');
    return;
  }

  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
    } else {
      fallbackCopy(text);
    }
    setStatus('Translation copied to clipboard.', 'success');
  } catch (error) {
    setStatus('Unable to copy translation from this browser.', 'error');
  }
}

function fallbackCopy(text) {
  const helper = document.createElement('textarea');
  helper.value = text;
  helper.style.position = 'fixed';
  helper.style.opacity = '0';
  document.body.appendChild(helper);
  helper.select();
  document.execCommand('copy');
  document.body.removeChild(helper);
}

function onSpeakTranslation() {
  const text = elements.translatedText.textContent.trim();
  if (!text) {
    setStatus('No translated text to speak.', 'warning');
    return;
  }

  if (!window.speechSynthesis) {
    setStatus('Speech playback is not supported in this browser.', 'warning');
    return;
  }

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = mapSpeechLocale(elements.targetLanguage.value);
  const voice = selectVoiceForLanguage(utterance.lang);
  if (voice) {
    utterance.voice = voice;
  }
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utterance);
  setStatus('Speaking translated message...');
}

function selectVoiceForLanguage(locale) {
  const voices = window.speechSynthesis.getVoices();
  if (!voices || voices.length === 0) {
    return null;
  }
  const localePrefix = locale.slice(0, 2).toLowerCase();
  return (
    voices.find(voice => voice.lang.toLowerCase() === locale.toLowerCase()) ||
    voices.find(voice => voice.lang.toLowerCase().startsWith(localePrefix)) ||
    null
  );
}

function scheduleTranslation() {
  if (translateTimer) {
    clearTimeout(translateTimer);
  }

  translateTimer = setTimeout(() => {
    void translateNow();
  }, 350);
}

async function translateNow() {
  const text = elements.sourceText.value.trim();
  const sourceLang = elements.sourceLanguage.value;
  const targetLang = elements.targetLanguage.value;

  if (!text) {
    elements.translatedText.textContent = '';
    setStatus('Type a message to start live translation.');
    return;
  }

  if (sourceLang !== 'auto' && sourceLang === targetLang) {
    elements.translatedText.textContent = text;
    setStatus('Source and target are the same, so no translation was needed.');
    return;
  }

  if (activeRequestController) {
    activeRequestController.abort();
  }

  activeRequestController = new AbortController();
  const mySequence = requestSequence + 1;
  requestSequence = mySequence;
  setStatus('Translating...', 'warning');

  try {
    const response = await fetch('/api/translate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        text,
        sourceLang,
        targetLang
      }),
      signal: activeRequestController.signal
    });

    if (mySequence !== requestSequence) {
      return;
    }

    const body = await response.json().catch(() => ({}));
    if (!response.ok) {
      throw new Error(body.message || 'Translation request failed.');
    }

    const translatedText =
      body && typeof body.translatedText === 'string' ? body.translatedText : '';

    elements.translatedText.textContent = translatedText;
    const fallbackMessage = body.fallbackNotice ? ` ${body.fallbackNotice}` : '';
    setStatus(
      `Translated in ${body.latencyMs}ms via ${body.provider}.${fallbackMessage}`,
      body.fallbackNotice ? 'warning' : 'success'
    );

    pushHistory({
      sourceText: text,
      translatedText,
      sourceLang,
      targetLang,
      provider: body.provider,
      createdAt: new Date().toISOString()
    });
  } catch (error) {
    if (error && error.name === 'AbortError') {
      return;
    }
    setStatus(error.message || 'Translation failed.', 'error');
  }
}

function setStatus(message, tone) {
  elements.statusMessage.textContent = message;
  elements.statusMessage.className = '';
  if (tone === 'success' || tone === 'warning' || tone === 'error') {
    elements.statusMessage.classList.add(tone);
  }
}

function updateCharCount() {
  const value = elements.sourceText.value || '';
  elements.charCount.textContent = `${value.length} / 5000`;
}

function initializeHistory() {
  const raw = localStorage.getItem(HISTORY_STORAGE_KEY);
  if (!raw) {
    historyEntries = [];
    renderHistory();
    return;
  }

  try {
    const parsed = JSON.parse(raw);
    historyEntries = Array.isArray(parsed) ? parsed : [];
  } catch {
    historyEntries = [];
  }

  renderHistory();
}

function pushHistory(entry) {
  if (!entry.translatedText) {
    return;
  }

  const deduped = historyEntries.filter(item => {
    return !(
      item.sourceText === entry.sourceText &&
      item.translatedText === entry.translatedText &&
      item.targetLang === entry.targetLang
    );
  });

  historyEntries = [entry].concat(deduped).slice(0, MAX_HISTORY_ITEMS);
  localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(historyEntries));
  renderHistory();
}

function renderHistory() {
  elements.historyList.innerHTML = '';

  if (historyEntries.length === 0) {
    const item = document.createElement('li');
    item.textContent = 'No translations yet.';
    elements.historyList.appendChild(item);
    return;
  }

  for (const entry of historyEntries) {
    const item = document.createElement('li');
    const button = document.createElement('button');
    const meta = document.createElement('span');
    const preview = document.createElement('span');

    meta.className = 'history-meta';
    meta.textContent = `${formatTimestamp(entry.createdAt)} | ${entry.sourceLang} -> ${
      entry.targetLang
    }`;
    preview.textContent = entry.translatedText;

    button.type = 'button';
    button.appendChild(meta);
    button.appendChild(preview);
    button.addEventListener('click', () => {
      elements.sourceLanguage.value = entry.sourceLang;
      elements.targetLanguage.value = entry.targetLang;
      elements.sourceText.value = entry.sourceText;
      elements.translatedText.textContent = entry.translatedText;
      updateCharCount();
      setStatus('Loaded translation from history.');
    });

    item.appendChild(button);
    elements.historyList.appendChild(item);
  }
}

function formatTimestamp(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return 'Unknown time';
  }
  return date.toLocaleString();
}

function insertSourceText(text) {
  const current = elements.sourceText.value.trim();
  if (!current) {
    elements.sourceText.value = text;
  } else {
    elements.sourceText.value = `${current} ${text}`.trim();
  }
  updateCharCount();
}

async function loadServerMeta() {
  try {
    const response = await fetch('/api/meta');
    const body = await response.json();
    elements.providerBadge.textContent = `Provider: ${body.provider}`;
  } catch {
    elements.providerBadge.textContent = 'Provider: unavailable';
  }
}
