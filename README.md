# Language Translator

A production-ready full-stack web application for translating text between **English** and **Spanish**.

## Architecture

```
language-translator/
├── backend/     # Java 17 + Spring Boot 3 + Maven
└── frontend/    # React 18 + Vite + TypeScript + Tailwind CSS
```

## Features

- Dual-direction translation: English ↔ Spanish
- Language swap toggle with text exchange
- Real-time debounced translation (600ms)
- Character count with visual limit indicator (5,000 max)
- Copy to clipboard and Clear buttons on input/output panels
- Responsive two-column layout (stacked on mobile)
- Global backend error handling with proper HTTP status codes
- React loading states, skeleton overlay, and error boundary

## Translation Engines

The backend supports three engines via `translation.engine` in `application.properties`:

| Engine | Value | Description |
|--------|-------|-------------|
| **Mock (default)** | `mock` | Local phrase dictionary + `[Translated]` suffix for unknown words — no API keys |
| **LibreTranslate** | `libretranslate` | Free public API via WebClient |
| **Google Cloud** | `google` | Requires `TRANSLATION_API_KEY` environment variable |

## Prerequisites

- **Java 17+**
- **Maven 3.9+** (or use the included Maven Wrapper)
- **Node.js 18+** and **npm** (required for Vite 5)

## Quick Start

### 1. Backend

```powershell
cd C:\Users\jyoth\language-translator\backend
.\mvnw.cmd spring-boot:run
```

Backend runs at **http://localhost:8080**

### 2. Frontend

```powershell
cd C:\Users\jyoth\language-translator\frontend
npm install
npm run dev
```

Frontend runs at **http://localhost:5173**

## Bootstrap Commands (First-Time Setup)

```powershell
cd C:\Users\jyoth\language-translator\backend
mvn -N wrapper:wrapper
.\mvnw.cmd clean package -DskipTests

cd C:\Users\jyoth\language-translator\frontend
npm install
```

## Switch Translation Engine

Edit `backend/src/main/resources/application.properties`:

```properties
translation.engine=mock
# translation.engine=libretranslate
# translation.engine=google
```

For Google Cloud:

```powershell
$env:TRANSLATION_API_KEY="your-google-cloud-api-key"
.\mvnw.cmd spring-boot:run
```

## API

### POST /api/translate

Request:
```json
{
  "text": "Hello world",
  "sourceLang": "en",
  "targetLang": "es"
}
```

Response:
```json
{
  "translatedText": "hola mundo",
  "sourceLang": "en",
  "targetLang": "es",
  "engine": "mock"
}
```

## Production Build

```powershell
cd backend
.\mvnw.cmd clean package
java -jar target\language-translator-1.0.0.jar

cd ..\frontend
npm run build
npm run preview
```
