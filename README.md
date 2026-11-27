# 🔮 Advice Slip Generator with Favorite List ✨

A whimsical, modern web application that generates random advice slips with interactive 3D card-flipping animations, personal reflection note-taking, and local storage favorite management.

🚀 **Live Demo**: [https://advice-slip-app-orpin.vercel.app](https://advice-slip-app-orpin.vercel.app)

---

## ✨ Features

- 🎲 **Random Advice Generator**: Instant access to random wisdom slips via AdviceSlip API.
- 🔄 **3D Card Flip Interactive UI**: Flip cards seamlessly to write personal notes or copy advice text to clipboard.
- 💖 **Favorites & Local Storage Sync**: Save your favorite advice slips along with personal reflections; persisted automatically.
- 🔍 **Search & Filtering**: Effortlessly search through saved favorite slips and custom notes.
- 🎨 **Whimsical Pastel Theme**: Beautiful pastel styling built with Tailwind CSS v4.
- ⚡ **Zoneless Signal Architecture**: Optimized performance utilizing Angular Signals and Zoneless change detection.

---

## 🛠️ Tech Stack

- **Framework**: Angular (Standalone Components, Signals, Zoneless)
- **Styling**: Tailwind CSS v4 + PostCSS
- **API**: [Advice Slip JSON API](https://api.adviceslip.com/)
- **Deployment**: Vercel

---

## 🏗️ Architecture Overview (Atomic & DDD)

```text
src/app/
├── core/             # Global models & services (AdviceService, FavoritesService)
├── shared/ui/        # Atomic UI primitives (Atoms: Button, Spinner | Molecules: AdviceCard)
└── features/         # Domain-driven features (AdviceGenerator, FavoriteList)
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js `^22.22.3 || ^24.15.0 || >=26.0.0` (required by Angular 22; see `engines` in `package.json` / `.nvmrc`)
- npm

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/mmy-lana/advice-slip-app.git
   cd advice-slip-app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   ng serve
   ```
   Navigate to `http://localhost:4200/`.

---

## 📦 Building for Production

To build the project for deployment:

```bash
ng build
```

Build outputs will be generated in the `dist/advice-slip-app/browser` directory.

---

## 🧪 Running Tests

Unit tests run with Angular's Vitest-based test builder:

```bash
# one-shot run (CI-friendly)
CI=true ng test --watch=false

# watch mode during development
ng test
```

The suite covers the app shell, `FavoritesService` (toggle/notes/corrupt-storage recovery), favorite search filtering, and clipboard feedback behavior.

---

## ⚠️ Known Limitations

- **External API dependency:** advice slips are fetched live from [api.adviceslip.com](https://api.adviceslip.com). The generator needs an internet connection and is subject to that service's availability and rate limits; failures surface as an inline error message.
- **Client-side storage only:** favorites and notes live in your browser's `localStorage`. Clearing site data — or switching browser/device — removes them. Corrupted payloads are preserved under a `whimsical_favorite_advices_v1_corrupt` key and the app falls back to an empty list.
- **Clipboard permissions:** "Copy Text" requires clipboard write permission (secure context). When denied, the card shows a "select text to copy" hint instead of a false success.

---

## 📜 License

This project is open source under the [MIT License](LICENSE) — © 2026 Muhammad Maulana Yusuf.
