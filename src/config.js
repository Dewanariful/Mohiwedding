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
    { title: 'Nikah', name: 'Own residence ', city: 'Vill/- Bonpura, kaplabari chowk , Nalbari(Assam)', time: '22 January 2027',},
    { title: 'Walima (Reception)', name: 'Own residence ', city: 'Vill/- Bonpura, kaplabari chowk , Nalbari(Assam)', time: '23 January 2027, 1:00 pm onwards',},
  ],
  // start/end are local times. Used for the schedule and "Add to calendar".
  events: [
    { name: 'Juroon', note: 'The engagement, with gifts and blessings exchanged', start: '2027-01-21T10:00:00', end: '2027-01-21T18:00:00', place: 'Groom’s Residence , Vill/- Bonpura, kaplabari chowk , Nalbari(Assam)' },
    { name: 'Haldi & Gaa Dhuwa', note: 'Oil anointing and the turmeric bath', start: '2027-01-21T19:30:00', end: '2027-01-21T23:30:00', place: 'Groom’s Residence , Vill/- Bonpura, kaplabari chowk , Nalbari(Assam)' },
    { name: 'Nikah', note: 'The wedding ceremony, followed by dinner', start: '2027-01-22T18:00:00', end: '2027-01-22T23:00:00', place: 'Groom’s Residence , Vill/- Bonpura, kaplabari chowk , Nalbari(Assam)' },
    { name: 'Walima (Reception)', note: 'The reception and the bride’s first meal with her new family', start: '2027-01-23T13:00:00', end: '2027-01-23T20:30:00', place: 'Groom’s Residence , Vill/- Bonpura, kaplabari chowk , Nalbari(Assam)' },
  ],
}
