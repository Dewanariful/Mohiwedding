// ✏️ EDIT YOUR WEDDING DETAILS HERE
export const wedding = {
  groom: 'Mohibul Islam',
  bride: 'Salima Khatun',
  date: '2027-01-15T18:00:00', // main wedding time (local) – used by countdown
  dateLabel: '15 January 2027',
  city: 'Goalpara, Assam',
  // Soft music is generated in the browser. To use your own song, put it in /public and set e.g. '/music.mp3'
  musicUrl: '/music.mp3',
  // Photos: put images in /public/photos and list paths, e.g. '/photos/hero.jpg'. Empty = Assamese motif placeholder.
  photos: { hero: '', story: ['', '', ''], venues: ['', ''] },
  story: 'Two families, one beautiful journey. With the blessings of our elders and the love of all of you, we begin our forever. Join us for days of rituals, songs, laughter and the people who shaped our story.',
  venues: [
    { title: 'Nikah', name: 'Bride’s residence ', city: 'Vill/- Bhalukdubi,Goalpara(Assam)', time: '14 January 2027',},
    { title: 'Walima (Reception)', name: 'Own residence ', city: 'Vill/- Garojan, Simlabari , Goalpara(Assam)', time: '15 January 2027, 2:00 pm onwards',},
  ],
  // start/end are local times. Used for the schedule and "Add to calendar".
  events: [
    { name: 'Haldi & Gaa Dhuwa', note: 'Oil anointing and the turmeric bath', start: '2027-01-13T19:30:00', end: '2027-01-14T23:30:00', place: 'Groom’s Residence , Vill/- Garojan, Simlabari , Goalpara(Assam)' },
    { name: 'Nikah', note: 'The wedding ceremony, followed by dinner', start: '2027-01-14T18:00:00', end: '2027-01-14T23:00:00', place: 'Bride’s Residence , Vill/- Bhalukdubi,Goalpara(Assam)' },
    { name: 'Walima (Reception)', note: 'The reception and the bride’s first meal with her new family', start: '2027-01-15T14:00:00', end: '2027-01-15T20:30:00', place: 'Groom’s Residence , Vill/- Garojan, Simlabari , Goalpara(Assam)' },
  ],
}
