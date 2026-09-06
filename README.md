<div align="center">

# 💍 Iqra & Ashar — Digital Wedding & Nikah Invitation

<p align="center">
  <em>An ultra-luxurious, bilingual digital wedding invitation experience featuring cinematic video transitions, smooth card-deck scrolling, traditional Urdu calligraphy, dynamic questions, and a PostgreSQL backend RSVP.</em>
</p>

[![Live Preview](https://img.shields.io/badge/Live_Demo-iqraasharnikah.vercel.app-gold?style=for-the-badge&logo=vercel)](https://iqraasharnikah.vercel.app/)
[![Next.js 15](https://img.shields.io/badge/Next.js-15.2-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![React 19](https://img.shields.io/badge/React-19.0-61dafb?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178c6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38b2ac?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Motion](https://img.shields.io/badge/Motion-12.4-ff4154?style=for-the-badge&logo=framer&logoColor=white)](https://motion.dev/)

---

[✨ Live Preview](https://iqraasharnikah.vercel.app/) • [🌟 Features](#-real-application-features) • [📜 The 7 Invitation Slides](#-the-7-invitation-slides) • [🚀 Quick Start](#-getting-started) • [⚙️ Configuration](#%EF%B8%8F-configuration) • [📁 Directory Structure](#-project-structure)

</div>

<br />

## 🌟 Real Application Features

| Feature | How It Works in the App |
| :--- | :--- |
| 🪟 **Split-Shutter Preloader** | Gold-accented luxury shutter animation (`SplitReveal`) that preloads heavy video and texture assets before revealing the invitation. |
| ✉️ **Interactive Envelope** | Cinematic video opening (`envelope_fast.mp4`) with a custom wax seal "Tap to Open" trigger. Tapping starts the ambient wedding nasheed. |
| 🔄 **Replay & Envelope Close** | Dedicated top-left replay button that smoothly auto-scrolls to the top, plays the couple outro animation, and triggers the envelope closing video (`envelope_close.mp4`). |
| 🎬 **3-Stage Animated Hero Video** | First slide features an orchestrated 3-stage video sequence: couple rising up (`intro`), seamless gentle loop with fluttering butterflies (`loop`), and graceful downward exit on reset (`outro`). |
| 🌐 **Bilingual Mode (English & Urdu RTL)** | Instant language switcher (top-right) toggling between English (LTR) and Nastaliq Urdu (RTL) with proper Arabic script orientation. |
| 🎵 **Ambient Nasheed Player** | Unobtrusive floating audio toggle with automatic fade-ins, user-gesture unlock, and automatic pause on reset. |
| 📜 **Sacred Calligraphy & Ayah** | Embedded Bismillah and Qur'an Surah Ar-Rum (30:21) with traditional Urdu Nastaliq and Arabic calligraphy fonts. |
| ⏳ **Live Countdown Timer** | Dynamic real-time countdown calculating days, hours, minutes, and seconds until the Nikah ceremony. |
| 📅 **1-Tap Calendar Integration** | Generates instant "Add to Calendar" links for Google Calendar, Apple iCal, and Microsoft Outlook (`.ics`). |
| 📍 **Venue & Directions** | Embedded Mapbox visual map with GPS coordinates and direct 1-tap Google Maps directions to Diamond Banquet Hall in Mumbra, Thane. |
| 💬 **PostgreSQL Backend RSVP** | Multi-step RSVP modal with dynamic questions fetched from PostgreSQL, instant validation, celebration confetti, and automatic database persistence. |
| 📱 **Responsive Presentation** | Full-screen on mobile devices; elegant 9:16 framed card with blurred ambient backdrop and soft shadows on desktop screens. |

---

## 📜 The 7 Invitation Slides

```mermaid
graph TD
    A[🪟 Split Shutter Preloader] --> B[✉️ Wax-Sealed Envelope Intro]
    B -->|Tap to Open / Music Starts| C[Slide 0: Hero & Animated Motion Video]
    C -->|Glide Over / Scroll Down| D[Slide 1: Bismillah, Quran Ayah & Formal Invitation]
    D --> E[Slide 2: Save the Date & Calendar Sync]
    E --> F[Slide 3: Nikah Ceremony & Dress Code]
    F --> G[Slide 4: Diamond Banquet Hall Venue & Maps]
    G --> H[Slide 5: Interactive PostgreSQL RSVP]
    H --> I[Slide 6: Live Countdown & Family Duas]
```

### 1. Slide 0: Hero Page (The Sacred Beginning)
- **Background:** Orchestrated video loop of the illustrated couple amidst blooming flowers and butterflies.
- **Content:** Monogram ("I & A"), bride and groom names (*Iqra Shaikh & Ashar Mirza Beg*), welcome note, and animated scroll indicator.

### 2. Slide 1: Formal Invitation & Parents
- **Content:** Arabic *Bismillah* calligraphy, Qur'anic Ayah (Surah Ar-Rum 30:21) with English/Urdu translation.
- **Hosts:** *Ms. Farhana Farooqui & Family* warmly requesting the presence of guests.
- **Backdrop:** Textured gold-foil handmade stationery (`background.webp`).

### 3. Slide 2: Save the Date
- **Date:** Monday, November 09, 2026.
- **Interactivity:** One-tap calendar buttons for Google Calendar, Apple Calendar, and Outlook.

### 4. Slide 3: The Nikah Ceremony
- **Event:** Nikah schedule, ceremony timings, and traditional dress code recommendations.

### 5. Slide 4: Venue & Location
- **Venue:** Diamond Banquet Hall, Khadi Machine Rd, Tetavli, Kausa, Mumbra, Thane, Maharashtra 400612.
- **Details:** Valet parking availability, interactive Mapbox view, and 1-tap Google Maps directions.

### 6. Slide 5: PostgreSQL RSVP Modal
- **Modal Controls:** Multi-step questionnaire dynamically loaded from PostgreSQL (Family side, attendance confirmation, guest name).
- **Action:** Validates responses and persists submissions directly to PostgreSQL database with live stats.

### 7. Slide 6: Countdown & Closing Duas
- **Countdown:** Real-time ticking counter (Days, Hours, Minutes, Seconds).
- **Blessings:** Warm family compliments, heartfelt closing prayers, and farewell gratitude.

---

## 🛠️ Tech Stack

- **Framework:** [Next.js 15 (App Router)](https://nextjs.org/)
- **Library:** [React 19](https://react.dev/) & [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS 3.4](https://tailwindcss.com/)
- **Animations:** [Motion](https://motion.dev/) (Framer Motion 12)
- **Smooth Scroll:** [Lenis](https://lenis.darkroom.engineering/) (orchestrated with wheel and touch snapping)
- **Maps:** [Mapbox GL](https://www.mapbox.com/)
- **Fonts:** Cormorant Garamond, Montserrat, Noto Nastaliq Urdu, custom Arabic and Orange Avenue calligraphy

---

## 🚀 Getting Started

### 1. Clone the repository:
```bash
git clone https://github.com/HumayunK01/NikahInvitation.git
cd NikahInvitation
```

### 2. Install dependencies:
```bash
npm install
```

### 3. Setup Environment Variables:
Copy `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```

```env
# Mapbox token (optional for interactive map canvas)
MAPBOX_TOKEN=pk.your_mapbox_token_here
MAPBOX_STYLE=mapbox/outdoors-v12

# Backend API URL (for local dev: http://localhost:5000, for Render: https://your-backend.onrender.com)
NEXT_PUBLIC_BACKEND_URL=http://localhost:5000

# Production URL for OpenGraph metadata (optional, falls back automatically)
NEXT_PUBLIC_SITE_URL=https://iqraasharnikah.vercel.app
```

### 4. Run Development Server:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view the application.

---

## ⚙️ Configuration

All wedding dates, couple names, parent information, venue coordinates, and media paths are managed in a single central file:

📂 **[`lib/invitation-config.ts`](./lib/invitation-config.ts)**

```typescript
export const invitationConfig: InvitationConfig = {
  couple: {
    bride: "Iqra Shaikh",
    brideParents: "D/o. Late Mr. Asad Shaikh",
    groom: "Ashar Mirza Beg",
    groomParents: "Son of Mr. Mirza Abdullah Beg",
    monogram: "I & A",
  },
  weddingDate: {
    iso: "2026-11-09T17:00:00",
    dayName: "Monday",
    day: "09",
    month: "November",
    year: "2026",
    displayTime: "Five o'clock in the evening",
  },
  venue: {
    name: "Diamond Banquet Hall",
    address: "Khadi Machine Rd, Tetavli, Kausa, Mumbra",
    cityState: "Thane, Maharashtra 400612",
    mapsUrl: "https://maps.google.com/?q=Diamond+Banquet+Hall...",
  },
  // ...
};
```

---

## 📁 Project Structure

```
├── app/
│   ├── globals.css              # Custom design tokens, luxury fonts & animations
│   ├── layout.tsx               # Root layout, dynamic metadataBase & OpenGraph
│   └── page.tsx                 # Main page mounting InvitationShell
├── components/
│   ├── invitation/
│   │   ├── EnvelopeIntro.tsx    # Envelope video scene & wax seal button
│   │   ├── InvitationShell.tsx  # Master container, scroll engine & replay logic
│   │   ├── HeroSection.tsx      # Slide 0 couple banner & scroll trigger
│   │   ├── FormalInvitationSection.tsx # Slide 1 Bismillah & Quranic Ayah
│   │   ├── DateSection.tsx      # Slide 2 Save the Date & Calendar sync
│   │   ├── EventsSection.tsx    # Slide 3 Nikah ceremony schedule
│   │   ├── VenueSection.tsx     # Slide 4 Mapbox & Diamond Banquet Hall
│   │   ├── RSVPSection.tsx      # Slide 5 RSVP landing section
│   │   ├── RSVPModal.tsx        # Multi-step guest RSVP modal connected to PostgreSQL
│   │   └── ClosingSection.tsx   # Slide 6 Countdown timer & family duas
│   ├── ui/
│   │   ├── AudioToggle.tsx      # Floating audio mute/unmute button
│   │   ├── LanguageToggle.tsx   # English / Urdu RTL switch
│   │   ├── ScrollIndicator.tsx  # Floating arrow scroll prompt
│   │   └── StationeryBackdrop.tsx # High-res royal paper texture
│   └── animata/preloader/
│       └── split-reveal.tsx     # Gold shutter split intro preloader
├── hooks/
│   ├── use-audio.ts             # Audio controller hook
│   └── use-window-size.ts       # Viewport aspect ratio calculations
├── lib/
│   ├── invitation-config.ts     # Master data configuration
│   ├── language-context.tsx     # Bilingual translation provider
│   └── utils.ts                 # Classname merge utilities
└── public/
    ├── assets/                  # Videos, textures, optimized JPEGs, and favicons
    ├── audio/                   # Background wedding nasheed track
    ├── fonts/                   # Arabic calligraphy and custom fonts
    └── site.webmanifest         # Mobile PWA manifest & Android icons
```

---

<div align="center">
  <sub>Crafted with elegance and love for <strong>Iqra & Ashar</strong>.</sub>
</div>
