export const SITE_META = {
  speakerName: 'Mark Zinder',
  initials: 'MZ',
  tagline: 'Keynote entertainment for cruise ships',
  location: 'Nashville, TN',
  email: 'booking@markzinder.com',
};

export const HEADER_NAV = [
  { label: 'Talks', href: '#talks', num: '01' },
  { label: 'Story', href: '#story', num: '02' },
  { label: 'Reel', href: '#reel', num: '03' },
  { label: 'Sailing', href: '#sailing', num: '04' },
];

export const HERO_DATA = {
  eyebrow: 'Keynote entertainment for cruise ships',
  line1: 'Standing room',
  line2Prefix: 'only. ',
  line2Italic: 'At sea.',
  sub: 'Forty years on global stages, from NASA and IBM to 1,000-seat ocean-liner theatres. History, AI, and sharp stand-up timing built for sea days.',
  primaryCta: 'Book Mark',
  secondaryCta: 'See the three talks',
  roles: ['Historian', 'Futurist', 'Former New York magician'],
  card: {
    label: 'Next sailing',
    value: 'Queen Victoria · 5 Feb',
    tag: 'To confirm',
  },
};

export const CRED_DATA = {
  label: 'Has spoken for organisations including',
  orgs: ['IBM', 'NASA’s Jet Propulsion Laboratory'],
  marqueeItems: [
    { text: 'After lunch, the futurist', italic: false },
    { text: 'How We Got to Now', italic: false },
    { text: 'Beyond AI', italic: true },
    { text: 'What Are the Odds?', italic: false },
    { text: 'Before lunch, the historian', italic: true },
  ],
};

export const STORY_DATA = {
  eyebrow: 'The story',
  titleStart: 'If you can make it in New York… ',
  titleItalic: 'you can hold a theatre at sea.',
  lead: 'Long before advising global executives or keynoting for NASA’s Jet Propulsion Laboratory, Mark Zinder ran New York comedy clubs and performed sleight-of-hand magic. He learned early that an audience retains seven times more when it is laughing while it learns.',
  timeline: [
    {
      year: '1979',
      title: 'Comedy clubs & sleight of hand',
      text: 'Cut his teeth in New York rooms where you earn attention in the first ninety seconds or lose the crowd.',
    },
    {
      year: 'Early ’80s',
      title: 'Beside Sir John Templeton',
      text: 'Spent years as National Spokesman alongside legendary global thinker Sir John Templeton, studying multi-century patterns.',
    },
    {
      year: 'On stage',
      title: 'Zero jargon, 1,000 seats',
      text: 'Replaced dry charts with vivid storytelling about history, AI, solar breakthroughs, and human resilience.',
    },
    {
      year: 'The rule',
      title: 'Be so good they have to like you',
      text: 'Every talk is crafted so guests keep debating it across dinner tables and lounges all evening.',
    },
  ],
};

export const TALKS_DATA = {
  eyebrow: 'Three talks · One sea day',
  titleStart: 'The history before lunch. ',
  titleItalic: 'The future after.',
  sub: 'Three distinct 45-to-60 minute keynotes built for curious, well-travelled guests. Zero sales pitches.',
  talks: [
    {
      id: 'talk-1',
      meta: 'Talk 01 · Morning / History',
      title: 'How We Got to Now',
      dek: 'The historical revolutions and patterns that predict the future.',
      excerpt:
        '“Every breakthrough of our era has an echo five hundred years back — once you see the rhythm, tomorrow makes sense.”',
      fullParagraphs: [
        'From Gutenberg’s printing press and the age of sail to modern global shifts, Mark traces how turbulent chapters consistently precede bursts of human ingenuity.',
        'Delivered with crisp historical wit and zero textbook dryness, this talk sets an electric tone for the entire enrichment programme.',
      ],
      theme: 'compass',
    },
    {
      id: 'talk-2',
      meta: 'Talk 02 · Afternoon / Futurism',
      title: 'Beyond AI: What in the World Happens Next?',
      dek: 'Extraordinary breakthroughs in solar energy, vertical farming, and supercomputing.',
      excerpt:
        '“Bad news travels at fibre-optic speed. Real breakthroughs grow quietly — until suddenly, they reshape daily life.”',
      fullParagraphs: [
        'Stripping away sci-fi alarmism and technical jargon, Mark walks guests through the real-world inventions transforming clean energy, abundant food, and longevity.',
        'Audiences leave optimistic, informed, and armed with clear dinner-table insights.',
      ],
      theme: 'solar',
    },
    {
      id: 'talk-3',
      meta: 'Talk 03 · Gala / Comedy & Odds',
      title: 'What Are the Odds?',
      dek: 'A humorous, inspiring journey about overcoming obstacles and changing your life.',
      excerpt:
        '“Nobody has ever successfully predicted the future while taking themselves too seriously.”',
      fullParagraphs: [
        'Drawing on his comedy-club and magic roots alongside improbable turns in world history, Mark delivers a hilarious finale on timing, luck, and adaptability.',
        'Equally at home as a standalone headline show or the joyful capstone to a multi-day sea series.',
      ],
      theme: 'odds',
    },
  ],
  doubleBanner: {
    kicker: 'The double bill',
    titleStart: 'Historian before lunch, ',
    titleItalic: 'futurist after.',
    cta: 'Book the double bill →',
  },
};

export const LETTER_DATA = {
  eyebrow: 'From Cunard',
  quote:
    'Mark Zinder is one of those rare speakers who can walk onto a 1,000-seat cruise theatre stage, have the entire room laughing within two minutes, and leave them talking about history and AI for the rest of the crossing.',
  attribution: 'Sharon Havers, Entertainment Booking Consultant, Cunard (Queen Mary 2)',
};

export const REEL_DATA = {
  eyebrow: 'The reel',
  titleStart: 'See Mark ',
  titleItalic: 'hold the room.',
  sub: 'Stand-up comedy meets intellectual discovery. Watch Mark live on a cruise ship theatre stage.',
  videoSrc: 'https://bjsoshva83pw78zw.public.blob.vercel-storage.com/mark-zinder-cruise-reel.mp4',
  vimeoEmbedUrl:
    'https://player.vimeo.com/video/1255230708?title=0&byline=0&portrait=0&badge=0&autopause=0&player_id=0&app_id=58479',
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

export const SAILING_DATA = {
  eyebrow: 'Upcoming sailing',
  title: 'Next on board.',
  passKicker: 'Boarding pass · Guest speaker',
  shipName: 'Queen Victoria',
  details: [
    { label: 'Date', value: '5 February' },
    { label: 'Speaker', value: 'Mark Zinder' },
    { label: 'Talks', value: 'To be announced' },
  ],
  stamp: 'Date to confirm',
  stubKicker: 'Your ship next?',
  stubTitleStart: 'Bring the double bill ',
  stubTitleItalic: 'on board.',
  stubCta: 'Ask about dates →',
};

export const BOOK_DATA = {
  eyebrow: 'Book Mark',
  titleStart: 'Book Mark for ',
  titleItalic: 'your sailing.',
  sub: 'Available for ocean, expedition, and luxury river itineraries worldwide, plus headline corporate and cultural stages.',
  slots: [
    '2 to 6-part Special Interest sea-day series',
    'Morning history & afternoon AI double bills',
    'Plug-and-play AV: wireless mic + 16:9 HDMI',
  ],
  talkChips: [
    { id: 'chip-how', label: 'How We Got to Now' },
    { id: 'chip-ai', label: 'Beyond AI' },
    { id: 'chip-odds', label: 'What Are the Odds?' },
    { id: 'chip-double', label: 'Double bill' },
  ],
};

export const CRUISE_SERIES_DAYS = [
  {
    day: 'Sea Day 1',
    title: 'How We Got to Now: The Hidden Blueprint of History',
    tag: 'Historical Storytelling',
    summary:
      'Mark opens the voyage by connecting maritime exploration, Renaissance breakthroughs, and human inventions into a gripping story of how our modern world was built.',
    highlights: [
      'Sets an energetic, joyful tone for the enrichment program',
      'Sparks lively conversation across dinner tables and lounges',
      'Witty, accessible storytelling tailored for well-travelled 60+ guests',
    ],
    duration: '45-Min Main Theater Talk + 15-Min Live Q&A',
  },
  {
    day: 'Sea Day 2',
    title: 'Beyond AI: What in the World Happens Next?',
    tag: 'Optimistic Futurism',
    summary:
      'Guests discover what lies beyond AI buzzwords: solar power, vertical farming, longevity science, and supercomputing explained with warmth and humor.',
    highlights: [
      'Zero intimidating tech jargon or bleak sci-fi alarmism',
      'Real-world breakthroughs already unfolding globally',
      'Drives repeat attendance that packs 1,000-seat theaters',
    ],
    duration: '45-Min Main Theater Talk + 15-Min Live Q&A',
  },
  {
    day: 'Sea Day 3',
    title: 'What Are the Odds? Laughing Through Life’s Great Turns',
    tag: 'Comedy & Inspiration',
    summary:
      'Blending comedy-club timing, magic roots, and true stories of improbable odds, Mark delivers a joyful finale that brings the theater to its feet.',
    highlights: [
      'Stand-up comedy pacing fused with practical optimism',
      '7× higher retention because guests laugh from start to finish',
      'Optional evening "Ask the Futurist" salon in the lounge',
    ],
    duration: '50-Min Signature Finale',
  },
];
