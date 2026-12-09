# Model Providers & Realtime Protocol

[简体中文](providers.md) · **English**

Luna Translator's open-source community edition ships the Web client, iOS client, and Go relay backend. Model credentials always stay on the Go backend and are never exposed to browsers or mobile clients.

---

## Option 1: OpenAI Realtime API (Global BYOK — Fastest Start)

Any developer with an OpenAI API key can run real-time speech-to-speech translation locally in under a minute without a GPU.

### 1. Configure `.env`

```dotenv
DEMO_MODE=false
OPENAI_API_KEY=sk-...
# Optional overrides (defaults shown below)
OPENAI_REALTIME_MODEL=gpt-realtime
OPENAI_REALTIME_VOICE=alloy
OPENAI_TRANSCRIBE_MODEL=gpt-4o-mini-transcribe
OPENAI_REALTIME_URL=wss://api.openai.com/v1/realtime
```

### 2. Start the workspace

```sh
./start.sh
# or directly with Docker Compose:
docker compose up --build -d --wait
```

When `DEMO_MODE=false` and `OPENAI_API_KEY` is set:
- The Go backend registers the `openai` provider automatically and advertises it via `GET /api/config`.
- If `LUNA_API_KEY` is empty, `defaultProvider` automatically becomes `openai`.
- If both `LUNA_API_KEY` and `OPENAI_API_KEY` are configured, users can switch providers in the Web/iOS workspace settings.

### How the OpenAI Realtime adapter works (`backend/providers/openai/`)
- **Audio resampling**: Community Web and iOS clients stream `16 kHz` mono PCM16 little-endian audio. The adapter continuously upsamples `16 kHz → 24 kHz` PCM16 (exact `3:2` ratio carrying sample state across chunk boundaries) before sending `input_audio_buffer.append`.
- **Session setup**: Connects to the GA OpenAI Realtime WebSocket endpoint (`wss://api.openai.com/v1/realtime?model=...`) with `Authorization: Bearer <OPENAI_API_KEY>` (respecting `MODEL_HTTPS_PROXY` / `HTTPS_PROXY`) and sends a `session.update` configuring `server_vad`, parallel source transcription (`gpt-4o-mini-transcribe`), and strict simultaneous-interpreter instructions.
- **Output streaming**: Emits `audio_config` at `24000 Hz`, streams `source_update`/`source_done` and `translation_update`/`translation_done` captions, and relays `24 kHz` PCM16 translated speech frames (`audio`) that are also archived as `output-<lang>.wav`.
- **Supported languages**:
  - **Source**: `zh`, `en`, `ja`, `ko`, `de`, `fr`, `ru`, `pt`, `es`, `it`, `ar`, `id`, `vi`, `th`, `tr`, `nl`, `sv`, `da`
  - **Target (text + speech)**: `zh`, `en`, `ja`, `ko`, `de`, `fr`, `ru`, `pt`, `es`, `it`, `ar`, `id`, `vi`, `th`, `ms`, `ur`, `tr`, `sw`
- **Custom gateways / Azure OpenAI**: Override `OPENAI_REALTIME_URL` with any OpenAI Realtime-compatible `wss://` endpoint.

---

## Option 2: Luna Public API (`backend/providers/lunapublic/`)

API docs: https://simultrans.lunalabs.cn/api-docs

```dotenv
DEMO_MODE=false
LUNA_API_KEY=your-luna-api-key
LUNA_WS_URL=wss://simultrans.lunalabs.cn/v1/realtime/translate
LUNA_ENABLE_VAD=false
LUNA_HOTWORDS='[{"source":"West Lake","target":"西湖"}]'
```

- Sends `action=start` (`source_lang`, `target_lang`, `enable_tts=true`, `tts_backend=lunasi-tts-sc`, `voice_mode=preset`, `voice=avery`), then streams `16 kHz` mono PCM16 binary frames (max 1 s per frame), and finishes with `action=finish`.
- Supports `zh` and `en` source languages and 19 target languages (including Cantonese `yue` text + audio).
- `LUNA_HOTWORDS` accepts up to 20 structured `{"source","target"}` pairs (1–50 characters each).

---

## Option 3: Alibaba Cloud Bailian (`backend/providers/aliyun/` & `qwenasr/`)

```dotenv
DEMO_MODE=false
DASHSCOPE_API_KEY=your-dashscope-key
DASHSCOPE_WORKSPACE_ID=your-workspace-id
DASHSCOPE_REGION=cn-beijing
ENABLE_BAILIAN_TRANSLATE=true
```

- Enables `qwen3.5-livetranslate-flash-realtime` for translation (`zh`, `en`, `de`, `es`, `it`, `sv`, `fr`, `nl`, `da` inputs; 18 targets, with `sw` as text-only).
- Also powers optional independent source ASR (`qwen3-asr-flash-realtime`) alongside Luna and cosine-similarity scoring (`text-embedding-v4`).

---

## Browser / iOS to Backend Protocol (`/ws/translate`)

1. `POST /api/community/login` exchanges the workspace password for a 12-hour HMAC-signed Bearer token.
2. `POST /api/consumer/ws/session` with `{"provider": "<id>"}` issues a 30-second one-time ticket and `sessionId`.
3. Connect to `/ws/translate` on the same origin and send the initial JSON frame:
   ```json
   {"type": "start", "sessionId": "...", "ticket": "...", "provider": "openai", "sourceLanguage": "en", "targetLanguages": ["zh"]}
   ```
4. Stream binary `16 kHz` mono PCM16 little-endian audio frames. Send `{"type": "stop"}` to flush the final segment and wait for `{"type": "state", "state": "finished"}`.
5. Each deployment allows up to 4 concurrent sessions, 30 minutes per session, up to 3 simultaneous target languages per session, and 64 MiB audio archive per direction.

For streaming internals, audio resampling details, and latency measurement methodology, see [Streaming Architecture & Latency Guide](engineering-streaming.md).
