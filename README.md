<div align="center">

# 💍 Iqra & Ashar — Wedding Invitation Experience

<p align="center">
  <em>An ultra-luxurious, interactive digital wedding invitation built with Next.js 15, Motion, and Page-Flip.</em>
</p>

[![Next.js 15](https://img.shields.io/badge/Next.js-15.2-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![React 19](https://img.shields.io/badge/React-19.0-61dafb?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178c6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38b2ac?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Motion](https://img.shields.io/badge/Motion-12.4-ff4154?style=for-the-badge&logo=framer&logoColor=white)](https://motion.dev/)

---

[✨ Live Preview](https://iqraasharnikah.vercel.app/) • [🚀 Quick Start](#-getting-started) • [⚙️ Configuration](#%EF%B8%8F-customization--configuration) • [📁 Project Structure](#-project-structure) • [🌐 Deployment](#-deployment)

</div>

<br />

## 🌟 Overview

This application delivers a royal, cinematic digital wedding invitation experience. Guests are welcomed with an interactive wax-sealed envelope opening animation, accompanied by traditional ambient audio, leading into a realistic physical book page-flipping experience.

Every section is crafted with meticulous typography, incorporating traditional Arabic calligraphy (*Bismillah* & *Quranic Ayah*), elegant Urdu Nastaliq script, and warm golden-bronze royal aesthetics.

---

## ✨ Key Features

| Feature | Description |
| :--- | :--- |
| ✉️ **Interactive Envelope** | Cinematic video animation simulating opening a luxury royal envelope with wax seal physics. |
| 📖 **Realistic Page-Flip Book** | Dual-mode page turning experience powered by StPageFlip with realistic shadows and page curvature. |
| 🎵 **Ambient Audio Player** | Seamless floating audio player with mute/unmute toggles and graceful auto-resume triggers. |
| 📜 **Traditional Calligraphy** | Embedded Islamic blessings (Bismillah, Surah Ar-Rum 30:21) with Nastaliq and Arabic typography. |
| ⏳ **Live Countdown Timer** | Real-time countdown to the Nikah ceremony with animated flip cards. |
| 📅 **Calendar Sync** | One-click "Add to Calendar" supporting Google Calendar, Apple iCal, and Outlook (`.ics`). |
| 📍 **Interactive Map & Directions** | Embedded Mapbox visual directions with 1-tap navigation to the venue. |
| 💬 **WhatsApp RSVP Modal** | Seamless guest response system formatting custom WhatsApp messages directly to the hosts. |
| 📱 **PWA & Mobile Ready** | Optimized for mobile touch gestures, complete with web app manifest and apple touch icons. |
| 🎨 **Open Graph & SEO** | High-fidelity rich previews for WhatsApp, iMessage, Instagram, and Twitter cards. |

---

## 📸 Experience Flow

```mermaid
graph TD
    A[✉️ Envelope Intro Screen] -->|Guest Clicks Open| B[🎬 Cinematic Video Sequence]
    B --> C[🎵 Audio Autoplay Starts]
    C --> D[📖 Royal Invitation Book Unfolds]
    D --> E[Page 1: Bismillah & Quranic Ayah]
    D --> F[Page 2: Formal Invitation & Parents]
    D --> G[Page 3: Couple Profile & Story]
    D --> H[Page 4: Event Timeline & Venues]
    D --> I[Page 5: Map & Countdown]
    D --> J[Page 6: WhatsApp RSVP & Family Blessings]
```

---

## 🛠️ Tech Stack

- **Core Framework:** [Next.js 15 (App Router)](https://nextjs.org/)
- **UI Library:** [React 19](https://react.dev/) & [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/) with CSS variables and custom typography
- **Animations:** [Motion](https://motion.dev/) (Framer Motion 12)
- **Smooth Scrolling:** [Lenis](https://lenis.darkroom.engineering/)
- **Book Physics:** [Page-Flip](https://nodegarden.github.io/page-flip/)
- **Mapping:** [Mapbox GL](https://www.mapbox.com/)
- **Fonts:** Cormorant Garamond, Montserrat, Noto Nastaliq Urdu, custom Arabic and Orange Avenue

---

## 🚀 Getting Started

### Prerequisites
- **Node.js**: v18.17.0 or higher
- **Package Manager**: `npm`, `pnpm`, or `yarn`

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/HumayunK01/NikahInvitation.git
   cd NikahInvitation
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   Copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```
   Fill in your parameters:
   ```env
   # Mapbox token (create at https://account.mapbox.com/access-tokens/)
   MAPBOX_TOKEN=pk.your_mapbox_token_here
   MAPBOX_STYLE=mapbox/outdoors-v12

   # WhatsApp Host RSVP Recipient (country code + number without symbols)
   WHATSAPP_NUMBER=919152721689
   ```

4. **Run the Development Server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## ⚙️ Customization & Configuration

All invitation details, dates, couple names, venue coordinates, and events are centrally controlled in:

📂 **[`lib/invitation-config.ts`](./lib/invitation-config.ts)**

```typescript
export const invitationConfig: InvitationConfig = {
  couple: {
    bride: "Iqra Shaikh",
    brideParents: "D/o. Late Mr. Asad Shaikh",
    groom: "Ashar Farooqui",
    groomParents: "S/o. Mr. Tariq Farooqui",
    monogram: "I & A",
  },
  weddingDate: {
    iso: "2026-12-12T17:00:00", // Used for countdown
    dayName: "Saturday",
    day: "12",
    month: "December",
    year: "2026",
    displayTime: "Five o'clock in the evening",
  },
  venue: {
    name: "Grand Palace Ballroom",
    address: "123 Royal Palm Boulevard",
    cityState: "Mumbai, Maharashtra",
    mapsUrl: "https://maps.google.com/?q=...",
  },
  events: [
    {
      id: "nikah",
      enabled: true,
      title: "The Nikah Ceremony",
      date: "December 12, 2026",
      time: "5:00 PM",
      venue: "Grand Ballroom",
      // ...
    },
  ],
  // ...
};
```

---

## 🎨 Media & Asset Structure

All assets are located in [`public/assets`](./public/assets):

```
public/
├── assets/
│   ├── envelope_fast.mp4            # Envelope opening animation
│   ├── envelope_close.mp4           # Envelope closing animation
│   ├── firstpage_intro.mp4          # Page 1 motion loops
│   ├── background.webp              # Royal damask paper texture
│   ├── og-image.png                 # Social share preview (1200x630)
│   ├── og-square.png                # WhatsApp square preview (800x800)
│   ├── apple-touch-icon.png         # iOS Home Screen icon (180x180)
│   ├── favicon-32x32.png            # Retina browser tab icon
│   └── favicon-16x16.png            # Standard browser tab icon
├── audio/
│   └── background.mp3               # Ambient wedding soundtrack
├── fonts/
│   ├── arabic.ttf                   # Custom calligraphy font
│   └── OrangeAvenueRegular.otf      # Luxury title font
└── site.webmanifest                 # PWA metadata & Android icons
```

---

## 📁 Project Structure

```
├── app/
│   ├── globals.css           # Design tokens, typography variables & animations
│   ├── layout.tsx            # Root layout, Open Graph meta, PWA manifests
│   └── page.tsx              # Main entry point & InvitationShell orchestrator
├── components/
│   ├── invitation/
│   │   ├── EnvelopeIntro.tsx # 3D opening animation sequence
│   │   ├── InvitationShell.tsx # Page-flip book container & navigation
│   │   ├── HeroSection.tsx   # Welcome page with couple names
│   │   ├── FormalInvitationSection.tsx # Quranic ayah & parents' invitation
│   │   ├── CoupleSection.tsx # Bride & Groom profiles
│   │   ├── EventsSection.tsx # Nikah, Mehndi & Walima itinerary
│   │   ├── DateSection.tsx   # Add to calendar & date reveal
│   │   ├── CountdownSection.tsx # Real-time countdown timer
│   │   ├── VenueSection.tsx  # Mapbox location & parking details
│   │   ├── RSVPModal.tsx     # WhatsApp RSVP interactive modal
│   │   └── ClosingSection.tsx# Duas & blessings
├── hooks/
│   ├── use-audio.ts          # Audio controller hook with volume fades
│   └── use-window-size.ts    # Responsive viewport calculations
└── lib/
    ├── invitation-config.ts  # Master wedding content configuration
    └── utils.ts              # Styling helpers (clsx, tailwind-merge)
```

---

## 🌐 Deployment

### Deploy with Vercel (Recommended)

1. Push your repository to GitHub / GitLab / Bitbucket.
2. Import your project into [Vercel](https://vercel.com/new).
3. Under **Environment Variables**, add:
   - `MAPBOX_TOKEN`
   - `WHATSAPP_NUMBER`
4. Click **Deploy**.

The project is optimized for static and edge deployment out of the box.

---

## 🤝 Contributing & Customization

Feel free to fork this project to craft digital invitations for weddings, engagements, anniversaries, or gala ceremonies.

If you encounter any issues or have feature requests, please open an issue or submit a pull request.

---

<div align="center">
  <sub>Crafted with elegance and love for <strong>Iqra & Ashar</strong>.</sub>
</div>
