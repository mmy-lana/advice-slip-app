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

- Node.js (v18 or higher)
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
