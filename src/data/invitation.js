// All invitation content lives here. Edit this file to change names, dates, venues, etc.

export const invitation = {
  groomName: 'Dr. Obaidullah',
  groomSubText: 'Son of Mr. & Mrs. Abdullah Abdul Rauf Shaikh',
  brideName: 'Sana Parveen',
  brideSubText: 'Daughter of Mr. & Mrs. Dr Zahid Husain Khan',

  // Nikah date/time (used by the scratch card and the countdown)
  weddingDate: '2026-12-27',
  weddingTime: '19:00',

  openingLabel: 'THE WEDDING CELEBRATION OF',

  // "In loving memory" card shown right after the opening page. Leave `residence` empty to hide the "Resi:" line.
  family: {
    bismillah: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
    bismillahTranslation: 'In the name of Allah, the Most Gracious, the Most Merciful',
    memoryTitle: 'In Loving Memory Of',
    memoryNames: '(Late) Mr. Abdul Rauf Sahab\n& Mr. & Mrs. Abdullah Shaikh',
    groom: {
      name: 'Dr. Obaidullah',
      relation: 'S/O - Mr. & Mrs. Abdullah Shaikh',
      residence: '',
    },
    bride: {
      name: 'Sana Parveen',
      relation: 'D/O - Mr. & Mrs. Dr. Zahid Husain Khan',
      residence: '',
    },
  },

  welcomeMessage:
    'We cordially invite you to celebrate the wedding ceremony of \nDr. Obaidullah & Sana Parveen. As they begin their journey together in faith and love, your gracious presence and prayers will make this blessed occasion truly memorable.',

  scratchTitle: 'Scratch to Reveal',
  scratchRevealText: 'Our forever begins',

  countdownTitle: 'Nikah Countdown',

  // Shown between the countdown and the program timeline.
  blessing: {
    title: 'A Journey Written in Faith & Love',
    message:
      'By the will of Allah, two hearts are joined in a bond of mercy and tranquility. We humbly seek your duas as Dr. Obaidullah and Sana begin this blessed journey together.',
    arabic: 'رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا',
    translation:
      '"Our Lord, grant us from among our spouses and offspring comfort to our eyes and make us a leader for the righteous."',
    reference: 'Surah Al-Furqan 25:74',
  },

  programTitle: 'Program Timeline',
  dayProgram: [
    {
      name: 'Nikah Ceremony',
      dateTime: '2026-12-27T19:00',
      description:
        '7:00 PM onwards \n(After Namaz - e - Maghrib)\nUttar Bhartiya Sangh Hall, BKC, Behind Asian Heart Hospital Road, Bandra (E), Mumbai-400051',
    },
    {
      name: 'Reception / Walima',
      dateTime: '2026-12-29T19:00',
      description:
        '7:00 PM onwards\nSona Lawn, Plot No. 340, Waman Tukaram Patil Marg, next to Bank of Maharashtra, Shivneri Nagar, Govandi / Chembur, Mumbai, Maharashtra 400088',
    },
  ],

  venue: {
    title: 'Wedding Venue',
    name: 'Uttar Bhartiya Sangh Hall',
    address: 'BKC, Behind Asian Heart Hospital Road, Bandra (E), Mumbai-400051',
    mapsLink:
      'https://www.google.com/maps/search/?api=1&query=Uttar+Bhartiya+Sangh+Hall+BKC+Bandra+East+Mumbai+400051',
    mapsQuery: 'Uttar Bhartiya Sangh Hall BKC Bandra East Mumbai 400051',
  },

  receptionVenue: {
    title: 'Reception Venue',
    name: 'Sona Lawn',
    address:
      'Plot No. 340, Waman Tukaram Patil Marg, next to Bank of Maharashtra, Shivneri Nagar, Govandi / Chembur, Mumbai, Maharashtra 400088',
    mapsLink:
      'https://www.google.com/maps/search/?api=1&query=Sona+Lawn+Plot+340+Waman+Tukaram+Patil+Marg+Govandi+Chembur+Mumbai+400088',
    mapsQuery: 'Sona Lawn Plot 340 Waman Tukaram Patil Marg Govandi Chembur Mumbai 400088',
  },

  viewMapsLabel: 'View on Google Maps',

  // Thank-you block at the very bottom of the page (seal date comes from `weddingDate`).
  closing: {
    title: 'With Love & Gratitude',
    message:
      "Your presence and prayers mean the world to us. Thank you for being part of our story — we can't wait to celebrate with you.",
    monogram: 'OS',
    complimentsTitle: 'With Best Compliments From',
    complimentsFrom: 'All Relatives & Friends',
  },

};

export const media = {
  heroVideo: './media/royal-violet.mp4',
  heroPoster: './media/royal-violet-poster.webp',
  welcomeBg: './media/royal-violet-welcome-bg.webp',
  generalBg: './media/royal-violet-general-bg.webp',
  endBg: './media/royal-violet-end-bg.webp',
  music: './media/track1.mp3',
};
