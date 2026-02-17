# Sales Live Translation App

Internal live-translation web app for sales conversations.  
It supports typed and voice input, instant translation, copy-to-clipboard, and local history.

## Features

- Live translation while typing (debounced requests)
- Language pair selector with quick swap
- Speech dictation support (browser-dependent)
- Speech playback of translated output
- Quick sales phrase shortcuts
- Translation history stored in browser local storage
- Provider support: `libretranslate`, `deepl`, `openai`, `mock`
- Optional mock fallback if your primary provider is unavailable

## Run locally

```bash
cd /workspace/tools/sales-live-translation-app
npm install
cp .env.example .env
npm run dev
```

Open:

```text
http://localhost:5050
```

## Environment variables

Copy `.env.example` and update values:

- `TRANSLATION_PROVIDER`: `libretranslate`, `deepl`, `openai`, or `mock`
- `ALLOW_MOCK_FALLBACK`: `true` or `false`
- `TRANSLATION_TIMEOUT_MS`: provider timeout in ms
- `LIBRETRANSLATE_*`: LibreTranslate endpoint and optional key
- `DEEPL_*`: DeepL endpoint and key
- `OPENAI_*`: OpenAI endpoint, key, and model

## API

### `POST /api/translate`

Request body:

```json
{
  "text": "Hello, can we schedule a demo this week?",
  "sourceLang": "en",
  "targetLang": "es"
}
```

Response body:

```json
{
  "translatedText": "Hola, podemos programar una demostracion esta semana?",
  "provider": "libretranslate",
  "sourceLang": "en",
  "targetLang": "es",
  "latencyMs": 287,
  "fallbackNotice": null
}
```

## Test

```bash
npm test
```
