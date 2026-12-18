export const SITE_META = {
  speakerName: 'Mark Zinder',
  initials: 'MZ',
  tagline: 'Keynote entertainment for cruise ships',
  location: 'Nashville, TN',
  email: 'booking@markzinder.com',
};

export const HEADER_NAV = [
  { label: 'Talks', href: '#talks', num: '01' },
  { label: 'Reel', href: '#reel', num: '02' },
];

export const HERO_DATA = {
  eyebrow: 'Keynote entertainment for cruise ships',
  line1: 'Standing room',
  line2Prefix: 'only. ',
  line2Italic: 'At sea.',
  sub: '32 Years. Global Stages. Unforgettable Sea Days. From NASA and IBM to audiences of 10,000+ in major venues, Mark has spent 32 years captivating audiences around the world. From fascinating insights on tomorrow’s big ideas to a laugh-out-loud delivery, his presentations make every sea day a great day.',
  primaryCta: 'Contact Mark',
  secondaryCta: 'See the six talks',
  roles: ['Historian', 'Futurist', 'Humorist'],
  card: {
    label: 'Watch Mark in Action',
    value: 'Watch the cruise reel',
    tag: 'View video →',
  },
};

export const CRED_DATA = {
  label: 'Has spoken for organisations including',
  orgs: ['IBM', 'NASA’s Jet Propulsion Laboratory'],
  marqueeItems: [
    { text: 'Playing by the Numbers', italic: false },
    { text: 'You Can’t Make This Stuff Up', italic: true },
    { text: 'It’s Déjà Vu All Over Again', italic: false },
    { text: 'How We Got To Now', italic: true },
    { text: 'From History to Hysteria to What Happens Next?', italic: false },
    { text: 'Don’t Leave Things To Chance', italic: true },
  ],
};

export const TALKS_DATA = {
  eyebrow: '',
  titleStart: 'Six speeches that are designed to educate ',
  titleItalic: 'and enlighten.',
  sub: 'Six distinct 45-minute speeches keynotes built for curious, well-travelled guests. Zero sales pitches.',
  talks: [
    {
      id: 'talk-1',
      meta: 'Speech 01 · 45 Min',
      title: 'Playing by the Numbers',
      dek: 'The surprising stories behind numbers, from their shapes and the secrets of playing cards to everyday odd and extraordinary large numbers.',
      fullParagraphs: [
        'Explore the hidden patterns behind the numbers we encounter every day, blending fascinating history with sharp humor and audience interaction.',
      ],
      theme: 'odds',
    },
    {
      id: 'talk-2',
      meta: 'Speech 02 · 45 Min',
      title: 'You Can’t Make This Stuff Up',
      dek: 'From a 1939 Academy Award-winning film to Roman Coins, outrageous wine measurements, and the curious origins of everyday expressions, explore astonishing stories where the truth is stronger than fiction.',
      fullParagraphs: [
        'A fast-paced, laugh-out-loud tour through true historical oddities that keep cruise guests talking over dinner all evening.',
      ],
      theme: 'compass',
    },
    {
      id: 'talk-3',
      meta: 'Speech 03 · 45 Min',
      title: 'It’s Déjà Vu All Over Again',
      dek: 'Explore curious presidential coincidences, medieval plagues, and technological transformations to discover how history keeps repeating itself.',
      fullParagraphs: [
        'By connecting surprising echoes across centuries, Mark shows why turbulent moments repeatedly give way to remarkable eras of ingenuity.',
      ],
      theme: 'compass',
    },
    {
      id: 'talk-4',
      meta: 'Speech 04 · 45 Min',
      title: 'How We Got To Now',
      dek: 'From automated disasters to driverless AI cars, explore the breakthroughs, twists, and downright funny possibilities of a world increasingly run by machines.',
      fullParagraphs: [
        'A warm, jargon-free look at how modern automation and AI evolved, told with comedy-club timing.',
      ],
      theme: 'solar',
    },
    {
      id: 'talk-5',
      meta: 'Speech 05 · 45 Min',
      title: 'From History to Hysteria to What Happens Next?',
      dek: 'From the wheel to Artificial Intelligence, explore humanity’s history of breakthroughs, panic, and progress—and why today’s technological changes may be unlike anything we’ve experienced before.',
      fullParagraphs: [
        'Separating passing headlines from genuine transformation so guests leave informed, optimistic, and entertained.',
      ],
      theme: 'solar',
    },
    {
      id: 'talk-6',
      meta: 'Speech 06 · 45 Min',
      title: 'Don’t Leave Things To Chance',
      dek: 'Overlooked documents can create enormous headlines and change the course of history. Get your affairs in order save my life and learn from famous people whose mistakes offer lessons we can’t afford to ignore.',
      fullParagraphs: [
        'Compelling true stories of historic figures whose overlooked paperwork reshaped legacies—delivered with wit and practical insight.',
      ],
      theme: 'odds',
    },
  ],
};

export const LETTER_DATA = {
  eyebrow: 'From Cunard',
  quote:
    'Mark Zinder is one of those rare speakers who can walk into a 500-seat theater, have the entire room laughing within two minutes, and leave them talking about history and future events for the rest of the cruise.',
  attribution: 'Sharon Havers, Entertainment Booking Consultant, Cunard (Queen Mary 2)',
};

export const REEL_DATA = {
  eyebrow: 'The reel',
  titleStart: 'See Mark ',
  titleItalic: 'hold the room.',
  videoSrc: 'https://bjsoshva83pw78zw.public.blob.vercel-storage.com/mark-zinder-cruise-reel.mp4',
};

export const QUOTES_DATA = {
  eyebrow: 'Testimonials',
  title: 'What cruise lines, agents and guests say',
  items: [
    {
      quote:
        'Mark packs the theatre every single sea day. Guests queue early and talk about his sessions all week.',
      name: 'Gary Skillcorn',
      role: 'PEEL Entertainment',
    },
    {
      quote:
        'There are only two people I could listen to all day; one is Frank Sinatra and the other is Mark Zinder.',
      name: 'Drew Mateer',
      role: 'Executive Audience Review',
    },
    {
      quote:
        'Dynamic, hilarious, and laced with insights that kept the entire room waiting for the next talk.',
      name: 'Gary Velie',
      role: 'Conference & Voyage Director',
    },
    {
      quote:
        'Zero jargon, zero sales pitch — just pure intellectual entertainment that our 60+ guests adored.',
      name: 'Michael Kahn',
      role: 'Special Interest Programming',
    },
    {
      quote:
        'We wanted a speaker who would entertain and give real reasons for optimism. The comment cards were off the charts.',
      name: 'David Schwab',
      role: 'National Forum Chair',
    },
    {
      quote:
        'Witty, warm, and effortlessly commanding. One of the highest-rated enrichment speakers on our roster.',
      name: 'Michele Goebel',
      role: 'Guest Enrichment Coordinator',
    },
  ],
};

export const BOOK_DATA = {
  eyebrow: 'Contact Mark',
  titleStart: 'Contact Mark for ',
  titleItalic: 'your sailing.',
  sub: 'Available for ocean, expedition, and luxury river itineraries worldwide, plus headline corporate and cultural stages.',
};

export const CRUISE_SERIES_DAYS = [
  {
    day: 'Sea Day 1',
    title: 'Playing by the Numbers',
    tag: 'Numbers & Patterns',
    summary:
      'The surprising stories behind numbers, from their shapes and the secrets of playing cards to everyday odd and extraordinary large numbers.',
    highlights: [
      'Sets an energetic, joyful tone for the enrichment program',
      'Sparks lively conversation across dinner tables and lounges',
    ],
    duration: '45-Min Main Theater Talk',
  },
  {
    day: 'Sea Day 2',
    title: 'How We Got To Now',
    tag: 'AI & Automation',
    summary:
      'From automated disasters to driverless AI cars, explore the breakthroughs, twists, and downright funny possibilities of a world increasingly run by machines.',
    highlights: [
      'Zero intimidating tech jargon or bleak sci-fi alarmism',
      'Drives repeat attendance that packs 1,000-seat theaters',
    ],
    duration: '45-Min Main Theater Talk',
  },
  {
    day: 'Sea Day 3',
    title: 'From History to Hysteria to What Happens Next?',
    tag: 'Breakthroughs & Progress',
    summary:
      'From the wheel to Artificial Intelligence, explore humanity’s history of breakthroughs, panic, and progress—and why today’s technological changes may be unlike anything we’ve experienced before.',
    highlights: [
      'Stand-up comedy pacing fused with practical optimism',
      'Leaves guests laughing and inspired for the rest of the voyage',
    ],
    duration: '45-Min Main Theater Talk',
  },
];
