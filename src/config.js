// ✏️ EDIT YOUR WEDDING DETAILS HERE
export const wedding = {
  groom: 'Ruhul Amin',
  bride: 'Asrifa Zahan',
  date: '2027-01-22T18:00:00', // main wedding time (local) – used by countdown
  dateLabel: '22 January 2027',
  city: 'Guwahati, Assam',
  whatsappNumber: '917086195144', // country code + number, no + or spaces
  // Soft music is generated in the browser. To use your own song, put it in /public and set e.g. '/music.mp3'
  musicUrl: '',
  // Photos: put images in /public/photos and list paths, e.g. '/photos/hero.jpg'. Empty = Assamese motif placeholder.
  photos: { hero: '', story: ['', '', ''], venues: ['', ''] },
  story: 'Two families, one beautiful journey. With the blessings of our elders and the love of all of you, we begin our forever. Join us for days of rituals, songs, laughter and the people who shaped our story.',
  venues: [
    { title: 'Tel Diya & Gaa Dhuwa', name: 'Bride’s Residence, Zoo Road', city: 'Guwahati', time: '10 Dec, 10:00 AM', note: 'A morning of turmeric, oil and blessings from the elders.', maps: 'https://maps.google.com/?q=Zoo+Road+Guwahati' },
    { title: 'Wedding Ceremony', name: 'Sharaighat Lawns', city: 'Guwahati', time: '12 Dec, 6:00 PM', note: 'The biya, followed by a grand Assamese feast.', maps: 'https://maps.google.com/?q=Guwahati+Assam' },
  ],
  // start/end are local times. Used for the schedule and "Add to calendar".
  events: [
    { name: 'Juroon', note: 'The engagement, with gifts and blessings exchanged', start: '2026-12-09T16:00:00', end: '2026-12-09T19:00:00', place: 'Bride’s Residence, Zoo Road, Guwahati' },
    { name: 'Tel Diya & Gaa Dhuwa', note: 'Oil anointing and the turmeric bath', start: '2026-12-10T10:00:00', end: '2026-12-10T14:00:00', place: 'Bride’s Residence, Zoo Road, Guwahati' },
    { name: 'Biya', note: 'The wedding ceremony, followed by dinner', start: '2026-12-12T18:00:00', end: '2026-12-12T23:00:00', place: 'Sharaighat Lawns, Guwahati' },
    { name: 'Bou Bhat', note: 'The reception and the bride’s first meal with her new family', start: '2026-12-14T19:00:00', end: '2026-12-14T22:30:00', place: 'Groom’s Residence, Guwahati' },
  ],
}
