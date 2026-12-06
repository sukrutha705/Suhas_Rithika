/**
 * Centralized Royal Wedding Invitation Configuration
 * Suhas K & Rithika Borana · 24 January 2027 · Serenity Grove, Mysore
 */

export const RSVP_ENDPOINT: string =
  'https://script.google.com/macros/s/AKfycbyuBBjXT7nnssPefz7Crie5F4VKuex9xCdCU0wG5Tj6Ww8P0FMEx19_1P6OorcD5mK2/exec';

/**
 * Optional licensed instrumental Indian wedding track.
 * Place a file at `public/audio/wedding-prelude.mp3` and set:
 * export const MUSIC_ASSET_PATH = '/audio/wedding-prelude.mp3';
 */
export const MUSIC_ASSET_PATH: string = '';

export const WEDDING_CONFIG = {
  tagline: 'Two hearts, two families, two beautiful traditions — one forever.',
  couple: {
    groomFullName: 'Suhas K',
    brideFullName: 'Rithika Borana',
    groomShort: 'Suhas K',
    brideShort: 'Rithika',
    groomHeritage: 'Maharashtrian Heritage',
    brideHeritage: 'Rajasthani Heritage',
  },
  
  invitation: {
    blessingsIntro: 'With the blessings of our families, we invite you to celebrate our wedding.',
    portrait: {
      src: '',
      alt: '',
      isEditorialPlaceholder: false,
      caption: 'Editorial representation · Royal wedding attire mood',
    },
  },
  story: {
    heading: 'A Story Written in Love, Blessed by Family.',
    body: 'What began with two hearts has grown into a beautiful union of families, traditions, and dreams. With love, laughter, and the blessings of those closest to us, we begin a new chapter together.',
  },
  events: {
    eyebrow: 'The Celebration',
    heading: 'A Day to Remember',
    dateLabel: 'Sunday, 24 January 2027',
    unifiedNote: '',
    muhurtham: {
      title: 'Wedding Muhurtham',
      time: '11:20 AM IST',
      traditionTag: 'Sacred Morning Vows',
      description: 'Auspicious wedding rituals under morning blessings.',
    },
    reception: {
      title: 'Wedding Reception',
      time: '12:00 PM onwards',
      traditionTag: 'Afternoon Celebration',
      description:
        'Warm hospitality, festive lunch, and heartfelt celebrations with family and cherished friends.',
    },
  },
  countdown: {
    eyebrow: 'Counting Moments',
    heading: 'Until Forever Begins',
    targetIsoIst: '2027-01-24T11:20:00+05:30',
    startedHeading: 'The Celebration Has Begun',
    startedMessage:
      'With gratitude and joy, Suhas K & Rithika Borana welcome you to Serenity Grove, Mysore.',
  },
  venue: {
    eyebrow: 'Venue & Directions',
    name: 'Serenity Grove',
    city: 'Mysore',
    fullName: 'Serenity Grove, Mysore',
    locationDescription: 'Mysore, near the base of Chamundi Hill, Karnataka, India.',
    fullLocation: 'Serenity Grove, Mysore, near the base of Chamundi Hill, Karnataka, India.',
    mapsUrl: 'https://www.google.com/maps/place/The+Serenity+Grove,+295,+Maharanapratap+Road,+Nazarbad,+Mysuru,+Karnataka+570010/data=!4m2!3m1!1s0x3baf6f005f346d39:0x2fb727da39fa65e5!18m1!1e1',
    embedUrl:
      import.meta.env.VITE_GOOGLE_MAPS_EMBED_URL ||
      'https://maps.google.com/maps?q=Serenity+Grove,+Mysore&t=&z=15&ie=UTF8&iwloc=&output=embed',
    directionsLabel: 'Get Directions',
  },
  calendar: {
    buttonLabel: 'Add to My Calendar',
    eventTitle: 'Wedding of Suhas K & Rithika Borana',
    startIsoIst: '2027-01-24T11:20:00+05:30',
    endIsoIst: '2027-01-24T15:00:00+05:30',
    timezone: 'Asia/Kolkata',
    location:
      'Serenity Grove, Mysore, near the base of Chamundi Hill, Karnataka, India.',
    description:
      'Join us to celebrate the wedding of Suhas K and Rithika Borana. Muhurtham at 11:20 AM, followed by the reception from 12:00 PM onwards.',
  },
  rsvp: {
    eyebrow: 'Kindly Respond',
    heading: 'Be Part of Our Joy',
    subtitle:
      'Your presence and blessings mean the world to our families. Please share your response below.',
    maxGuests: 5,
  },
  footer: {
    blessing: 'With love and gratitude,',
    closingNote: 'We look forward to celebrating with you.',
  },
} as const;
