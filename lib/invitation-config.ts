export interface WeddingEvent {
  id: string;
  enabled: boolean;
  title: string;
  subtitle?: string;
  date: string;
  time: string;
  venue: string;
  address: string;
  mapsUrl: string;
  attire?: string;
  description?: string;
}

export interface InvitationConfig {
  couple: {
    bride: string;
    brideParents?: string;
    groom: string;
    groomParents?: string;
    monogram: string;
    shortStory?: string;
  };
  weddingDate: {
    iso: string; // Used for countdown, e.g. "2026-12-12T17:00:00"
    dayName: string; // e.g. "Saturday"
    day: string; // e.g. "12"
    month: string; // e.g. "December"
    year: string; // e.g. "2026"
    displayTime: string; // e.g. "Five o'clock in the evening"
  };
  hero: {
    welcomeNote: string;
    invitationNote: string;
  };
  formalInvitation: {
    bismillahArabic?: string;
    bismillahText?: string;
    quranAyahArabic?: string;
    quranAyahTranslation?: string;
    quranAyahCitation?: string;
    gratitudeNote?: string;
    hosts: string;
    invitationNote: string;
    groomName: string;
    brideName: string;
    brideRelation?: string;
    closingBlessing: string;
  };
  venue: {
    name: string;
    address: string;
    cityState: string;
    mapsUrl: string;
    mapbox?: {
      coordinates: {
        lat: number;
        lng: number;
      };
      zoom: number;
    };
  };
  venueDetails?: {
    valetParking?: string;
    accommodation?: string;
  };
  events: WeddingEvent[];
  rsvp: {
    enabled: boolean;
    deadline: string;
    rsvpUrl: string;
    whatsappNumber?: string;
    contactPhone?: string;
    contactEmail?: string;
  };
  closing: {
    farewell: string;
    gratitude: string;
    complimentsFrom?: string;
  };
  assets: {
    envelopeVideo: string;
    envelopeCloseVideo?: string;
    envelopePoster: string;
    envelopeClosePoster?: string;
    invitationBackground: string;
    pageBackground?: string;
    firstPageBackgroundVideo?: string;
    firstPageIntroVideo?: string;
    firstPageLoopVideo?: string;
    firstPageOutroVideo?: string;
    firstPagePoster?: string;
    audioTrack?: string;
  };
}

export const invitationConfig: InvitationConfig = {
  couple: {
    bride: "Iqra Shaikh",
    brideParents: "D/o. Late Mr. Asad Shaikh",
    groom: "Ashar Mirza Beg",
    groomParents: "Son of Mr. Mirza Abdullah Beg",
    monogram: "I & A",
    shortStory:
      "Two paths converged on a beautiful journey of shared dreams, boundless laughter, and a love blessed by our families. With full hearts, we step forward together into our forever.",
  },

  weddingDate: {
    iso: "2026-11-09T17:00:00",
    dayName: "Monday",
    day: "09",
    month: "November",
    year: "2026",
    displayTime: "Five o'clock in the evening",
  },

  hero: {
    welcomeNote: "Together with their families",
    invitationNote:
      "request the honour of your presence as they exchange vows and celebrate the sacred beginning of their lifelong union",
  },

  formalInvitation: {
    bismillahArabic: "بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ",
    bismillahText: "In the Name of Allah, the Most Beneficent, the Most Merciful",
    quranAyahArabic:
      "وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنْفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً",
    quranAyahTranslation:
      "“And among His signs is that He created for you spouses from among yourselves so that you may find tranquility in them; and He placed between you affection and mercy.”",
    quranAyahCitation: "— Qur’an 30:21",
    gratitudeNote: "With hearts full of gratitude to Allah ﷻ,",
    hosts: "Ms. Farhana Farooqui & Family",
    invitationNote:
      "invite you to share in the joy and blessings of the Nikah of their beloved daughter",
    brideName: "Shaikh Iqra",
    groomName: "Mirza Ashhar Beg",
    closingBlessing:
      "May Allah unite their hearts in faith, love and mercy, and bless their journey together.",
  },

  venue: {
    name: "Diamond Banquet Hall",
    address: "Khadi Machine Rd, Tetavli, Kausa, Mumbra",
    cityState: "Thane, Maharashtra 400612",
    mapsUrl:
      "https://maps.google.com/?q=Diamond+Banquet+Hall,+Khadi+Machine+Rd,+Tetavli,+Kausa,+Mumbra,+Thane,+Maharashtra+400612",
    // Mapbox custom map settings (used when MAPBOX_TOKEN is set)
    mapbox: {
      coordinates: {
        // Khadi Machine Rd, Kausa, Mumbra, Thane 400612 (Mapbox geocoded)
        lat: 19.17157,
        lng: 73.02289,
      },
      zoom: 15.5,
    },
  },

  events: [
    {
      id: "nikah",
      enabled: true,
      title: "Nikah Ceremony",
      subtitle: "In the presence of family and loved ones",
      date: "Monday, November 09, 2026",
      time: "5:00 PM Sharp",
      venue: "Diamond Banquet Hall",
      address: "Khadi Machine Rd, Tetavli, Kausa, Mumbra, Thane, Maharashtra 400612",
      mapsUrl:
        "https://maps.google.com/?q=Diamond+Banquet+Hall,+Khadi+Machine+Rd,+Tetavli,+Kausa,+Mumbra,+Thane,+Maharashtra+400612",
      description:
        "In the presence of family and loved ones, Iqra and Ashar unite their lives in sacred matrimony.",
    },
    {
      id: "mehendi-sangeet",
      enabled: true,
      title: "Mehendi & Sangeet",
      subtitle: "Music, Henna & Merriment",
      date: "Saturday, December 12, 2026",
      time: "11:00 AM",
      venue: "Sunlit Courtyard & Veranda",
      address: "The Grand Rosewood Estate",
      mapsUrl: "https://maps.google.com/?q=Napa+Valley+California",
      attire: "Vibrant Traditional / Pastel Florals",
      description:
        "Delicate henna artistry, delightful melodies, and dancing beneath open skies.",
    },
    {
      id: "wedding-ceremony",
      enabled: true,
      title: "The Wedding Ceremony",
      subtitle: "Exchange of Sacred Vows",
      date: "Saturday, December 12, 2026",
      time: "5:00 PM Sharp",
      venue: "The Arch Conservatory",
      address: "The Grand Rosewood Estate",
      mapsUrl: "https://maps.google.com/?q=Napa+Valley+California",
      attire: "Formal Wedding Attire / Black Tie Optional",
      description:
        "Witness our eternal promise under the floral archways followed by a champagne toast.",
    },
    {
      id: "reception",
      enabled: true,
      title: "The Grand Reception",
      subtitle: "Dinner, Dancing & Celebrations",
      date: "Saturday, December 12, 2026",
      time: "7:30 PM Until Late",
      venue: "The Grand Ballroom",
      address: "The Grand Rosewood Estate",
      mapsUrl: "https://maps.google.com/?q=Napa+Valley+California",
      attire: "Black Tie / Formal Evening",
      description:
        "A banquet of culinary delights, heartfelt speeches, and unforgettable music into the night.",
    },
  ],

  venueDetails: {
    valetParking: "Complimentary valet parking provided at the main estate entrance.",
    accommodation: "A block of rooms has been reserved for our cherished guests under 'Sterling-Montgomery Wedding'.",
  },

  rsvp: {
    enabled: true,
    deadline: "November 09, 2026",
    rsvpUrl: "https://forms.gle/sample-wedding-rsvp",
    whatsappNumber: process.env.WHATSAPP_NUMBER || process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "",
    contactPhone: process.env.WHATSAPP_NUMBER || process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "",
    contactEmail: "celebrate@iqra-ashar.wedding",
  },

  closing: {
    farewell: "With all our love & gratitude",
    gratitude: "Thank you for being part of our story and blessing our new beginning.",
    complimentsFrom: "Farhana Farooqui & Family",
  },

  assets: {
    envelopeVideo: "/assets/envelope_fast.mp4",
    envelopeCloseVideo: "/assets/envelope_close.mp4",
    envelopePoster: "/assets/envelope.webp",
    envelopeClosePoster: "/assets/envelope_close_first.jpg",
    invitationBackground: "/assets/background.png",
    pageBackground: "/assets/page.png",
    firstPageBackgroundVideo: "/assets/firstpage_bg.mp4",
    firstPageIntroVideo: "/assets/firstpage_intro.mp4",
    firstPageLoopVideo: "/assets/firstpage_loop.mp4",
    firstPageOutroVideo: "/assets/firstpage_outro.mp4",
    firstPagePoster: "/assets/firstpage-frames/frame-001.jpg",
  },
} as const;
