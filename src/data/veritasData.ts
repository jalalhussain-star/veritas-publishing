export type ImprintId =
  | 'karrpa-publishing'
  | 'dnp-presents'
  | 'veritas-oceania'
  | 'dragonfly-print'
  | 'velora-press'
  | 'novaverse-press'
  | 'civitas-print'
  | 'veritas-faith';

export type BookCollection =
  | '2026-releases'
  | 'anthologies'
  | 'imprint-featured';

export interface BuyLink {
  label: string;
  url: string;
}

export interface Imprint {
  id: ImprintId;
  code: string;
  name: string;
  focus: string;
  logoImage: string;
  accentHex: string;
}

export interface Book {
  id: string;
  title: string;
  subtitle?: string;
  authorDisplay: string;
  authorIds: string[];
  creditsNote?: string;
  imprintId: ImprintId;
  imprintName: string;
  genre: string;
  collection: BookCollection;
  coverImage: string;
  pages?: number;
  trim?: string;
  isbn?: string;
  overview: string;
  buyLinks: BuyLink[];
  featuredOnStage?: boolean;
}

export interface UpcomingRelease {
  id: string;
  author: string;
  launchWindow: string;
  coverImage: string;
}

export interface AdditionalCatalogItem {
  id: string;
  author: string;
  title?: string;
  coverImage: string;
  buyUrl?: string;
}

export interface Author {
  id: string;
  name: string;
  initials: string;
  headshotImage: string;
  featured: boolean;
  bio: string;
  listedTitles: string[];
  imprintAssociation?: string;
  authorPageUrl?: string;
  websiteUrl?: string;
}

export interface LeadershipMember {
  name: string;
  role: string;
  bio: string;
  portraitImage?: string;
  authorId?: string;
}

export interface JournalGuide {
  id: string;
  date: string;
  title: string;
  excerpt: string;
  featuredImage: string;
  url: string;
}

export interface PartnerLogo {
  name: string;
  logoImage: string;
}

export const BRAND_INFO = {
  name: 'Veritas Publishing House',
  tagline: 'Stories that inspire, educate, and empower.',
  philosophy:
    'At Veritas Publishing House, our authors are more than clients; they are family.',
  aboutLead:
    'Veritas Publishing House was built on a shared vision: to unite the heart of creativity with the strength of strategy. Through this collaboration, we offer authors a complete publishing and marketing experience—guiding each manuscript from concept to global visibility.',
  aboutDetail:
    'With a foundation rooted in truth (Veritas) and driven by purpose, planning, passion, and persistence, we empower authors to turn their ideas into lasting legacies. Our approach combines the creativity of DNP Presents—where dreams come to life in print—with the intentional framework of The 4Ps Group, where every story is shaped for impact.',
  aboutClosing:
    'At Veritas Publishing House, we don’t just publish books; we cultivate movements, elevate messages, and preserve the power of the written word.',
  heroImage:
    '/veritas-assets/2026/05/Nichol_Perricci_A_writer_sitting_at_a_desk_looking_inspired_with_d4c4932e-b025-4246-8482-2cda176f4a5f.png',
  aboutGraphic: '/veritas-assets/2026/05/side-graphic.png',
  seriesBanner: '/veritas-assets/2026/05/Stories-of-Book-Series.png',
  domain: 'https://veritaspublishinghouse.com',
  email: 'trunnis@veritaspublishinghouse.com',
  contactFormUrl: 'https://form.jotform.com/Perricci/VeritasBookChat',
  socials: {
    facebook: 'https://www.facebook.com/profile.php?id=61586190660956',
    instagram: 'https://www.instagram.com/veritaspublishinghouse/',
    youtube: 'https://www.youtube.com/@VeritasPublishingHouse',
  },
} as const;

export const LEADERSHIP: LeadershipMember[] = [
  {
    name: 'Dr. Trunnis Goggins II',
    role: 'Co-Founder · U.S. Navy Veteran · Educator · Founder of The 4P’s Group',
    bio: 'A proud U.S. Navy veteran, author, educator, consultant, and visionary behind the acclaimed “Stories of” book series. Holds a Ph.D. in Public Policy and Administration from Walden University, an MBA from Anderson University, and earned five Navy and Marine Corps Achievement Medals.',
    portraitImage: '/veritas-assets/2026/06/Trunnis.png',
    authorId: 'trunnis-goggins',
  },
  {
    name: 'Nichol "Nikki" Perricci',
    role: 'Co-Founder · Owner of DNP Presents · Graphic Designer & Producer',
    bio: 'Owner of DNP Presents, graphic designer, and TV/Radio/Podcast producer and editor with more than 20 years of creative, anthology production, virtual staging, and publishing expertise. Her philosophy is simple: deliver excellence while honoring the client’s unique vision and brand.',
    portraitImage: '/veritas-assets/2026/06/Nichol.png',
  },
  {
    name: 'Dr. Donato Perricci',
    role: 'Leadership & DNP Presents · Pastor · Coach · Author · Executive',
    bio: 'Pastor, coach, speaker, author, and business leader with over 30 years of ministry experience and 25 years as a technology executive, empowering authors and leaders through faith-driven mentorship and business coaching.',
    portraitImage: '/veritas-assets/2026/06/Author-photos-3.png',
    authorId: 'donato-perricci',
  },
];

export const OFFICIAL_IMPRINTS: Imprint[] = [
  {
    id: 'karrpa-publishing',
    code: 'KRP-01',
    name: 'Karrpa Publishing',
    focus: 'Leadership, purpose, performance mindset, and personal reckonings',
    logoImage: '/veritas-assets/2026/05/Karrpa.jpg',
    accentHex: '#B83B28',
  },
  {
    id: 'dnp-presents',
    code: 'DNP-02',
    name: 'DNP Presents',
    focus: 'Faith, inspirational stories, curriculum, and "Stories of" anthologies',
    logoImage: '/veritas-assets/2026/05/DNP-Presents.png',
    accentHex: '#25507A',
  },
  {
    id: 'veritas-oceania',
    code: 'VOC-03',
    name: 'Veritas Oceania',
    focus: 'Global mindset, combat resilience, and transformation (Australia & New Zealand)',
    logoImage: '/veritas-assets/2026/06/Veritas-Oceania-Logo-1.png',
    accentHex: '#1D635E',
  },
  {
    id: 'dragonfly-print',
    code: 'DFP-04',
    name: 'DragonFly Print',
    focus: "Children's picture books, youth empowerment, and faith-filled stories",
    logoImage: '/veritas-assets/2026/05/DragonFly-Print-logo.png',
    accentHex: '#B5711D',
  },
  {
    id: 'velora-press',
    code: 'VLP-05',
    name: 'Velora Press',
    focus: "Guided healing journals, memoir, and women's resilience",
    logoImage: '/veritas-assets/2026/08/Velora-Press-1.png',
    accentHex: '#7A3E5F',
  },
  {
    id: 'novaverse-press',
    code: 'NVP-06',
    name: 'Novaverse Press',
    focus: 'Contemporary fiction and emotionally driven romance',
    logoImage: '/veritas-assets/2026/06/NovaVerse-Print.png',
    accentHex: '#8E2D45',
  },
  {
    id: 'civitas-print',
    code: 'CVP-07',
    name: 'Civitas Print',
    focus: 'Healthcare advocacy, faith, and personal calling',
    logoImage: '/veritas-assets/2026/07/Civitas-Forum-Press.png',
    accentHex: '#2E6149',
  },
  {
    id: 'veritas-faith',
    code: 'VTF-08',
    name: 'Veritas Faith',
    focus: 'Christian testimonies, Scripture teaching, and spiritual renewal',
    logoImage: '/veritas-assets/2026/05/Veritas-Faith.png',
    accentHex: '#4E5B31',
  },
];

export const IMPRINT_META_MAP: Record<
  ImprintId,
  { name: string; code: string; accentHex: string }
> = {
  'karrpa-publishing': { name: 'Karrpa Publishing', code: 'KRP-01', accentHex: '#B83B28' },
  'dnp-presents': { name: 'DNP Presents', code: 'DNP-02', accentHex: '#25507A' },
  'veritas-oceania': { name: 'Veritas Oceania', code: 'VOC-03', accentHex: '#1D635E' },
  'dragonfly-print': { name: 'DragonFly Print', code: 'DFP-04', accentHex: '#B5711D' },
  'velora-press': { name: 'Velora Press', code: 'VLP-05', accentHex: '#7A3E5F' },
  'novaverse-press': { name: 'Novaverse Press', code: 'NVP-06', accentHex: '#8E2D45' },
  'civitas-print': { name: 'Civitas Print', code: 'CVP-07', accentHex: '#2E6149' },
  'veritas-faith': { name: 'Veritas Faith', code: 'VTF-08', accentHex: '#4E5B31' },
};

export const CATALOG_BOOKS: Book[] = [
  {
    id: 'unscrewed',
    title: 'UNscrewed',
    subtitle: 'Standing Up in a World That Tells You to Stand Down',
    authorDisplay: 'Dr. Trunnis Goggins II & Derek Strokon',
    authorIds: ['trunnis-goggins', 'derek-strokon'],
    imprintId: 'karrpa-publishing',
    imprintName: 'Karrpa Publishing',
    genre: 'Leadership',
    collection: '2026-releases',
    coverImage: '/veritas-assets/2026/06/book.png',
    pages: 302,
    trim: '6×9"',
    isbn: '979-8-9945412-6-5',
    overview:
      'UNSCREWED: Standing Up in a World That Tells You to Stand Down is a practical and thought-provoking guide for anyone feeling stuck, burned out, or disconnected despite following the traditional path to success. Drawing from experiences in leadership, military service, entrepreneurship, and personal reinvention, Trunnis Goggins II and Derek Strokon help readers challenge limiting beliefs, redefine success, strengthen boundaries, and take ownership of their future.',
    buyLinks: [
      {
        label: 'Buy on IngramSpark',
        url: 'https://shop.ingramspark.com/b/084?params=cOJkJ4ser6fC8MEYzMRPLnSKkxjW6dx57gWzYucw9qX',
      },
    ],
    featuredOnStage: true,
  },
  {
    id: 'the-champion-reset',
    title: 'The Champion Reset',
    subtitle: 'Rewriting the Story That Has Been Writing You',
    authorDisplay: 'Anthony Dahya',
    authorIds: ['anthony-dahya'],
    imprintId: 'veritas-oceania',
    imprintName: 'Veritas Oceania',
    genre: 'Mindset & Leadership',
    collection: '2026-releases',
    coverImage: '/veritas-assets/2026/11/Book-Standing-1.png',
    overview:
      'The Champion Reset by Anthony Dahya is a powerful journey of healing, self-discovery, and personal transformation. Drawing from his experiences with abandonment, grief, relationships, fatherhood, and career setbacks, Dahya shows readers how to break free from limiting beliefs, rebuild their identity, and move forward with purpose. Through a practical five-step framework and a 90-day reset, readers are challenged to stop letting their past define them and start creating the future they deserve.',
    buyLinks: [
      {
        label: 'Buy on IngramSpark',
        url: 'https://shop.ingramspark.com/b/084?params=yPOJdCBUydHipOY7HVXqN2MzMAvtOgmVQsjQsX3GEXM',
      },
    ],
    featuredOnStage: true,
  },
  {
    id: 'no-soul-should-suffer-alone',
    title: 'No Soul Should Suffer Alone',
    subtitle: 'The Unbroken Self',
    authorDisplay: 'Michelle S. Fox',
    authorIds: ['michelle-s-fox'],
    imprintId: 'velora-press',
    imprintName: 'Velora Press',
    genre: 'Memoir & Healing',
    collection: '2026-releases',
    coverImage: '/veritas-assets/2026/11/book-standing-2.png',
    overview:
      "No Soul Should Suffer Alone by Michelle S. Fox is a candid memoir exploring trauma, loss, exploitation, and the journey toward healing and self-discovery. Through deeply personal experiences and reflections on survival, identity, and recovery, Fox examines how the roles we adopt to endure hardship can shape our lives. Ultimately, her story offers a message of resilience, connection, self-trust, and the possibility of reclaiming one's life beyond survival.",
    buyLinks: [
      {
        label: 'Buy on IngramSpark',
        url: 'https://shop.ingramspark.com/b/084?params=76mke3EpWw8u4ZdpQ5GoOyEcP1doXr4DpDxkiLrz5Ek',
      },
      {
        label: 'Amazon',
        url: 'https://a.co/d/03J6lVRl',
      },
      {
        label: 'Barnes & Noble',
        url: 'https://www.barnesandnoble.com/w/no-soul-should-suffer-alone-michelle-s-fox/1152049025',
      },
      {
        label: 'Booktopia',
        url: 'https://www.booktopia.com.au/no-soul-should-suffer-alone-michelle-s-fox/book/9798982169846.html',
      },
    ],
    featuredOnStage: true,
  },
  {
    id: 'walking-alone',
    title: 'Walking Alone',
    authorDisplay: 'Mario Bekes',
    authorIds: ['mario-bekes'],
    imprintId: 'veritas-oceania',
    imprintName: 'Veritas Oceania',
    genre: 'Resilience & Memoir',
    collection: '2026-releases',
    coverImage: '/veritas-assets/2026/10/Book-Standing-2.png',
    overview:
      'Walking Alone is Mario Bekeš’s powerful memoir of resilience, faith, fatherhood, and self-discovery. After surviving war, immigration, business challenges, and personal hardship, Mario embarks on a 321-kilometre journey across Spain’s Camino Primitivo. What begins as a physical challenge becomes a profound journey inward, forcing him to confront fear, purpose, faith, and the meaning of success.',
    buyLinks: [
      {
        label: 'Buy on IngramSpark',
        url: 'https://shop.ingramspark.com/b/084?params=uypMCLrhubIiVOyu6Xereix9KaPVITPD155KFtxzKkg',
      },
    ],
  },
  {
    id: 'sabrina-the-shoeperhero',
    title: 'Sabrina, the ShoeperHero',
    authorDisplay: 'Dr. Jokima Hiller-Lewis',
    authorIds: ['jokima-hiller-lewis'],
    imprintId: 'dragonfly-print',
    imprintName: 'DragonFly Print',
    genre: "Children's",
    collection: '2026-releases',
    coverImage: '/veritas-assets/2026/12/1796147139.png',
    pages: 30,
    overview:
      'Sabrina, the ShoeperHero is an inspiring coloring book celebrating kindness, confidence, and the power of helping others. Through 30 pages of colorful adventures, Sabrina delivers the perfect pair of shoes to those in need, bringing comfort, safety, and joy. Created by Jokima Hiller-Lewis, PhD, the story reflects her own experience as an above-the-knee amputee and reminds readers that even a simple act of kindness can make a life-changing difference.',
    buyLinks: [
      {
        label: 'Buy on IngramSpark',
        url: 'https://shop.ingramspark.com/b/084?params=b3KbQjYNGadQMSd6T6zLDn2QC9dk465vrHRiLkhjMW8',
      },
      {
        label: 'Amazon',
        url: 'https://a.co/d/0cmvLGBg',
      },
      {
        label: 'Barnes & Noble',
        url: 'https://www.barnesandnoble.com/w/sabrina-the-shoeperhero-jokima-hiller-lewis/1152166767?ean=9798982169853',
      },
    ],
  },
  {
    id: 'the-unbroken-journal',
    title: 'The Unbroken Journal',
    authorDisplay: 'Kate Lovett',
    authorIds: ['kate-lovett'],
    imprintId: 'velora-press',
    imprintName: 'Velora Press',
    genre: 'Guided Journal',
    collection: '2026-releases',
    coverImage: '/veritas-assets/2026/10/book-standing-6.png',
    overview:
      'The Unbroken Journal by Kate Lovett is a guided journal for women ready to rebuild confidence, release what no longer serves them, and reconnect with their inner strength. Through honest reflections, thoughtful prompts, and affirmations, Kate encourages women to set boundaries, trust themselves, and embrace new beginnings. With seven chapters to explore at their own pace, this journal offers a meaningful space for healing, self-discovery, and moving forward with confidence—because you were never too much; you were always enough.',
    buyLinks: [
      {
        label: 'Buy on IngramSpark',
        url: 'https://shop.ingramspark.com/b/084?params=gFuMtClx0NpHjtcrZQbuxpyMJ4Zk1Q0FfrI2XYqRpW5',
      },
    ],
  },
  {
    id: 'built-for-a-king',
    title: 'Built for a King',
    subtitle: 'The Ripple Effect Series, Book Two',
    authorDisplay: 'Misty Nesbitt',
    authorIds: ['misty-nesbitt'],
    imprintId: 'novaverse-press',
    imprintName: 'Novaverse Press',
    genre: 'Contemporary Fiction',
    collection: '2026-releases',
    coverImage: '/veritas-assets/2026/11/Book-Standing.png',
    overview:
      "In Built for a King, Book Two of The Ripple Effect Series, Nicole finds herself torn between the life she's built, the man who awakened her heart, and Judge Everett Blackwood, a powerful, successful man who sees worth in her that she struggles to recognize in herself. As desire, loyalty, and unfinished love collide, Nicole must decide whether she's willing to risk everything to discover what she truly deserves.",
    buyLinks: [
      {
        label: 'Buy on IngramSpark',
        url: 'https://shop.ingramspark.com/b/084?params=eU6z6b96qmCDM2kY5MSZskV518kzKrEJQ0zkeQw2fri',
      },
    ],
  },
  {
    id: 'teddys-donut-day',
    title: "Teddy's Donut Day",
    authorDisplay: 'Charlotte "Charlie" E. Ray',
    authorIds: ['charlotte-charlie-ray'],
    creditsNote: 'Illustrated by Julianna Ray',
    imprintId: 'dragonfly-print',
    imprintName: 'DragonFly Print',
    genre: "Children's",
    collection: '2026-releases',
    coverImage: '/veritas-assets/2026/10/book-standing-7.png',
    overview:
      "Teddy's Donut Day is a heartwarming children's picture book about making balanced choices and listening to your body. When Teddy learns that even her favorite donut is best enjoyed in moderation, she discovers that healthy eating isn't about giving up treats—it's about finding balance. Written by 12-year-old Charlotte E. Ray and illustrated by Julianna Ray, this delightful story celebrates family, honesty, and making choices that help us grow strong and healthy.",
    buyLinks: [
      {
        label: 'Buy on IngramSpark',
        url: 'https://shop.ingramspark.com/b/084?params=ucZOzr8Jh9XgGADqIFBnoA91EzhEzs2xPQmI7woPY0d',
      },
    ],
  },
  {
    id: 'makeup-for-heaven',
    title: 'Makeup for Heaven',
    subtitle: 'Memoirs of a Mortician',
    authorDisplay: 'Stacy Lynn Price',
    authorIds: ['stacy-lynn-price'],
    imprintId: 'novaverse-press',
    imprintName: 'Novaverse Press',
    genre: 'Contemporary Fiction',
    collection: '2026-releases',
    coverImage: '/veritas-assets/2026/10/book-standing-4.png',
    overview:
      'Makeup for Heaven: Memoirs of a Mortician is a warm, funny, and heartfelt story about Lilly Morgan, a mortician who finds meaning in helping grieving families say their final goodbyes. While she excels at navigating death, love and relationships prove far more complicated, especially when she falls for Kent and faces his formidable mother. Through love, loss, illness, and family challenges, Lilly discovers that her calling is ultimately about honoring life.',
    buyLinks: [
      {
        label: 'Buy on IngramSpark',
        url: 'https://shop.ingramspark.com/b/084?params=3yYpUcyM1xfbZXGVMB9QBLJAL3ktKOKBeVdW9y1C720',
      },
    ],
  },
  {
    id: 'surrender-healthcare-freedom',
    title: 'Surrender',
    subtitle: "One Woman's Fight for Healthcare Freedom",
    authorDisplay: 'Raelynn Torzone',
    authorIds: ['raelynn-torzone'],
    imprintId: 'civitas-print',
    imprintName: 'Civitas Print',
    genre: 'Memoir & Advocacy',
    collection: '2026-releases',
    coverImage: '/veritas-assets/2026/12/book-standing-1.png',
    overview:
      'Surrender: One Woman’s Fight for Healthcare Freedom by Raelynn Torzone is a deeply personal account of conviction, faith, and resilience. After a career dedicated to helping others heal, Torzone’s own wellness journey leads her to build a wellness center and face regulatory investigations that challenge her professional identity, career, and family life.',
    buyLinks: [
      {
        label: 'Buy on IngramSpark',
        url: 'https://shop.ingramspark.com/b/084?params=BVUuLOS4YIybyuCUKqY9xBPLH0jE4j41uUR1kQSYIKy',
      },
    ],
  },
  {
    id: 'i-still-love-you',
    title: 'I Still Love You',
    authorDisplay: 'Debra Trusela',
    authorIds: ['debra-trusela'],
    imprintId: 'veritas-faith',
    imprintName: 'Veritas Faith',
    genre: 'Faith',
    collection: '2026-releases',
    coverImage: '/veritas-assets/2026/07/Book-Standing-4.png',
    overview:
      "I Still Love You is Debra Trusela’s powerful testimony of moving from rejection, addiction, abuse, and shame to forgiveness, healing, and redemption. After a life-changing encounter with Jesus, Debra began a difficult journey toward recovery, restored relationships, and a renewed identity in Christ.",
    buyLinks: [
      {
        label: 'Buy on IngramSpark',
        url: 'https://shop.ingramspark.com/b/084?params=HBnfV2R7mr4Himt2rrtY8QFWCMGIZ1HJqRcQilyazuf',
      },
    ],
  },
  {
    id: 'prodigal-son',
    title: 'Prodigal Son',
    subtitle: "A Journey of Grace, Forgiveness and the Parables' Deeper Story",
    authorDisplay: 'Dr. Donato Perricci',
    authorIds: ['donato-perricci'],
    creditsNote: 'Foreword by Dr. Apostle Glen Allen',
    imprintId: 'dnp-presents',
    imprintName: 'DNP Presents',
    genre: 'Faith',
    collection: '2026-releases',
    coverImage: '/veritas-assets/2026/08/Book-Standing.png',
    pages: 78,
    isbn: '979-8-9934977-9-2',
    overview:
      'Prodigal Son by Dr. Donato Perricci offers a fresh, heartfelt look at the familiar story of Luke 15, exploring the lost sheep, lost coin, both sons, and the loving Father who welcomes His children home. Through biblical insight, personal stories, and practical application, readers are encouraged to embrace God’s grace, experience forgiveness, and find freedom from guilt, bitterness, and shame.',
    buyLinks: [
      {
        label: 'Buy on IngramSpark',
        url: 'https://shop.ingramspark.com/b/084?params=gJnUJ7fE3A2hLOKVBzwmc5FmmZ5cyWHAaRwgXlXZhzg',
      },
    ],
  },
  {
    id: 'the-4ps-of-you',
    title: "The 4P's of You: Expanded Edition",
    authorDisplay: 'Dr. Trunnis Goggins II',
    authorIds: ['trunnis-goggins'],
    imprintId: 'karrpa-publishing',
    imprintName: 'Karrpa Publishing',
    genre: 'Personal Growth',
    collection: '2026-releases',
    coverImage: '/veritas-assets/2026/08/book-standing-1.png',
    pages: 194,
    trim: '6×9"',
    isbn: '979-8-3493-9896-4',
    overview:
      'The 4Ps of You: Expanded Edition is a powerful guide to breaking free from stagnation and stepping into a life of purpose and fulfillment. Through his proven 4Ps framework—Purpose, Plan, Passion, and Persistence—Trunnis Goggins II blends personal stories with practical strategies to help readers rediscover who they are, build resilience, and live with intention.',
    buyLinks: [
      {
        label: 'Buy on IngramSpark',
        url: 'https://shop.ingramspark.com/b/084?params=r0WRyXIuBzf0tn2D8m7ArZjTn7Bt8qWsrcQobqb6TH0',
      },
    ],
  },
  {
    id: 'heaven-said-to-tell-you',
    title: 'Heaven Said to Tell You',
    authorDisplay: 'Tracy Palm',
    authorIds: ['tracy-palm'],
    imprintId: 'veritas-faith',
    imprintName: 'Veritas Faith',
    genre: 'Faith',
    collection: '2026-releases',
    coverImage: '/veritas-assets/2026/07/Book-standing-1.png',
    overview:
      "Heaven Said to Tell You is an inspiring journey of faith, hope, and divine revelation. After a profound spiritual encounter, Tracy Palm shares a powerful message of God's love, healing, and purpose for humanity. Blending biblical insight with personal experience, this book invites readers to deepen their relationship with God and embrace reconciliation and hope.",
    buyLinks: [
      {
        label: 'Buy on IngramSpark',
        url: 'https://shop.ingramspark.com/b/084?params=TRPPWSonfJNoEBH68O8vPunlf4TMVDA97FiR2s1MCj7',
      },
    ],
  },
  {
    id: 'praying-in-the-spirit-praying-in-tongues',
    title: 'Praying in the Spirit, Praying in Tongues',
    authorDisplay: 'Caleb Goh',
    authorIds: ['caleb-goh'],
    imprintId: 'veritas-faith',
    imprintName: 'Veritas Faith',
    genre: 'Faith',
    collection: '2026-releases',
    coverImage: '/veritas-assets/2026/09/Book-Standing.png',
    overview:
      'In Praying in the Spirit, Praying in Tongues, Caleb Goh explores the biblical foundation and spiritual significance of praying in tongues and Spirit-led prayer. Through Scripture, teaching, and biblical examples, readers are encouraged to strengthen their faith, grow in discernment, and seek greater alignment with God’s will. When words are not enough, the Spirit is still praying.',
    buyLinks: [
      {
        label: 'Buy on IngramSpark',
        url: 'https://shop.ingramspark.com/b/084?params=UxibGeBV5hPbILkopb3RVW8AKyWgk0j0PyMQAtzrTGM',
      },
    ],
  },
  {
    id: 'fruits-of-the-spirit',
    title: 'Fruits of the Spirit',
    authorDisplay: 'Ruby-Jade Wihare & Kensley Mohi-Trevithick',
    authorIds: ['ruby-jade-kensley'],
    imprintId: 'dragonfly-print',
    imprintName: 'DragonFly Print',
    genre: "Children's",
    collection: '2026-releases',
    coverImage: '/veritas-assets/2026/08/Fruits-of-the-Spirit-standing.png',
    overview:
      "Fruits of the Spirit is a fun and faith-filled children's picture book that introduces the nine Fruits of the Spirit through lovable fruit characters, simple lessons, and Scripture. Created by young Christian authors Ruby-Jade Wihare and Kensley Mohi-Trevithick, it helps children grow in God's love while encouraging Christ-like character through engaging illustrations, reflection, and prayer.",
    buyLinks: [
      {
        label: 'Buy on Amazon',
        url: 'https://a.co/d/0hgrfJr9',
      },
      {
        label: 'Buy on IngramSpark',
        url: 'https://shop.ingramspark.com/b/084?params=VOYM9hLakuxNHAP2vcJ9NYpFlsqtlUnQZujdvGfxNU',
      },
    ],
  },
  {
    id: 'a-bright-touch-of-life',
    title: 'A Bright Touch of Life',
    subtitle: 'Unconventional Wisdom for Happy Living',
    authorDisplay: 'Talia Shefi',
    authorIds: ['talia-shefi'],
    imprintId: 'dnp-presents',
    imprintName: 'DNP Presents',
    genre: 'Personal Growth',
    collection: '2026-releases',
    coverImage: '/veritas-assets/2026/07/Bright-Touch-Standing.png',
    overview:
      "A Bright Touch of Life is an uplifting collection of reflections and timeless wisdom that encourages readers to find joy, purpose, and meaning in everyday life. Through thoughtful insights and gentle inspiration, Talia Shefi reminds us that true happiness isn't something to chase—it's something we can discover by embracing a new perspective.",
    buyLinks: [
      {
        label: 'Buy on IngramSpark',
        url: 'https://shop.ingramspark.com/b/084?params=7SII4lxvxZ5Gmw7aUQpCFSbYbjGRcD875xWk9n4X7U9',
      },
    ],
  },
  {
    id: 'laws-that-bind',
    title: 'Laws That Bind',
    subtitle: 'The Ripple Effect Series, Book One',
    authorDisplay: 'Misty Nesbitt',
    authorIds: ['misty-nesbitt'],
    imprintId: 'novaverse-press',
    imprintName: 'Novaverse Press',
    genre: 'Contemporary Fiction',
    collection: '2026-releases',
    coverImage: '/veritas-assets/2026/07/Laws-Standing-1.png',
    overview:
      'Laws That Bind is an emotionally charged contemporary novel about love, desire, and the consequences of forbidden choices. When successful businesswoman Nicole Michaels forms an unexpected connection with married football coach Frank Lawson, their carefully controlled relationship begins to challenge everything they value. Set in a close-knit Tennessee community, Book One of The Ripple Effect series concludes with a gripping cliffhanger.',
    buyLinks: [
      {
        label: 'Buy on IngramSpark',
        url: 'https://shop.ingramspark.com/b/084?params=peSqbTOaiczbLSmdVeFgWGUZ4Mk1XVAy6M5XphGquAY',
      },
      {
        label: 'Barnes & Noble',
        url: 'https://www.barnesandnoble.com/w/laws-that-bind-misty-nesbitt/1150804326',
      },
    ],
  },
  {
    id: 'mischievous-melvin',
    title: 'Mischievous Melvin',
    authorDisplay: 'Rachel Evans',
    authorIds: ['rachel-evans'],
    creditsNote: 'Illustrated by Kyra Adams',
    imprintId: 'dragonfly-print',
    imprintName: 'DragonFly Print',
    genre: "Children's",
    collection: '2026-releases',
    coverImage: '/veritas-assets/2026/07/Melvin-standing-1.png',
    overview:
      'Mischievous Melvin is a delightful picture book about a mischievous goat whose late-night escape from the zoo leads to a hilarious adventure through the city. Filled with laugh-out-loud moments, playful chaos, and charming illustrations by Kyra Adams, this heartwarming story is perfect for young readers, animal lovers, and families.',
    buyLinks: [
      {
        label: 'Buy on IngramSpark',
        url: 'https://shop.ingramspark.com/b/084?params=eY8kvZqv8GwIqN7OEOU2tQdDsw7VCFLGD75CKLN7ZnY',
      },
      {
        label: 'Amazon',
        url: 'https://a.co/d/0df108P6',
      },
      {
        label: 'Barnes & Noble',
        url: 'https://www.barnesandnoble.com/w/mischievous-melvin-rachel-evans/1150804146',
      },
    ],
  },
  {
    id: 'the-lie-that-named-me',
    title: 'The Lie That Named Me',
    subtitle: 'Unwanted. Unfixable. Unworthy.',
    authorDisplay: 'Mildred "Millie" Etherton',
    authorIds: ['mildred-millie-etherton'],
    imprintId: 'dnp-presents',
    imprintName: 'DNP Presents',
    genre: 'Memoir & Healing',
    collection: '2026-releases',
    coverImage: '/veritas-assets/2026/05/The-Lie-That-Named-Me-Single-edited.png',
    overview:
      'The Lie That Named Me is a raw and powerful memoir about growing up in foster care, surviving trauma, and reclaiming identity, truth, and belonging. Through experiences of loss, hardship, and motherhood, it offers an honest look at survival, healing, and the courage it takes to find your voice after being unseen and unheard.',
    buyLinks: [
      {
        label: 'Buy on IngramSpark',
        url: 'https://shop.ingramspark.com/b/084?params=ugCcjsHzt3hiUZq6uxj47sflHgUJ5JgRTKl3NCqCCXS',
      },
    ],
  },
  {
    id: 'no-junk-reps',
    title: 'No Junk Reps',
    authorDisplay: 'Gary Wise',
    authorIds: ['gary-wise'],
    imprintId: 'karrpa-publishing',
    imprintName: 'Karrpa Publishing',
    genre: 'Mindset & Leadership',
    collection: '2026-releases',
    coverImage: '/veritas-assets/2026/05/Book-Standing-1-edited.png',
    overview:
      'No Junk Reps is a performance mindset guide for athletes and leaders navigating pressure, distraction, and constant change. Built around the Adaptive Performance State (APS) framework, the book shows how to develop focus, emotional control, and resilient execution so you can perform with confidence when it matters most.',
    buyLinks: [
      {
        label: 'Buy on IngramSpark',
        url: 'https://shop.ingramspark.com/b/084?params=yJOG8YzlFRyEtYjwukoEzEgL8RSZ4tNjOPYW3Wox7cg',
      },
    ],
  },
  {
    id: 'lessons-from-my-father',
    title: 'Lessons From My Father',
    authorDisplay: 'Dr. Trunnis Goggins II',
    authorIds: ['trunnis-goggins'],
    imprintId: 'karrpa-publishing',
    imprintName: 'Karrpa Publishing',
    genre: 'Memoir & Healing',
    collection: '2026-releases',
    coverImage:
      '/veritas-assets/2026/05/textured-hard-cover-book-mockup-standing-on-a-transparent-surface-a15460-edited.png',
    pages: 306,
    trim: '6×9"',
    isbn: '979-8-9945412-3-4',
    overview:
      'Lessons From My Father is a raw and deeply moving memoir by Dr. Trunnis Goggins II that explores legacy, family, masculinity, and truth. Set in Buffalo, New York, the book traces his journey growing up under the shadow of a powerful and deeply flawed father, revealing how strength, pain, and generational patterns shaped his life.',
    buyLinks: [
      {
        label: 'Buy on IngramSpark',
        url: 'https://shop.ingramspark.com/b/084?params=X7G5hwFBidnxYG75UnbGTC0mGUems4TKOL8UJYntT2t',
      },
    ],
  },
  {
    id: 'heroine',
    title: 'Heroine',
    authorDisplay: 'Chastidy Mader',
    authorIds: ['chastidy-mader'],
    imprintId: 'dnp-presents',
    imprintName: 'DNP Presents',
    genre: 'Memoir & Healing',
    collection: '2026-releases',
    coverImage:
      '/veritas-assets/2026/05/textured-hard-cover-book-mockup-standing-on-a-transparent-surface-a15460-1-edited.png',
    overview:
      'Heroine is a raw, redemptive memoir about a nurse and mother who lost everything to meth and heroin—and found her way back to faith, family, and purpose. With unflinching honesty, she shares her journey through addiction, trauma, relapse, and recovery, revealing the quiet miracle of redemption.',
    buyLinks: [
      {
        label: 'Buy on IngramSpark',
        url: 'https://shop.ingramspark.com/b/084?params=VOpTwFYbByYGV6a6d3sEIGp5BC2elitBNDCrfap5g9l',
      },
    ],
  },
  {
    id: 'abc-christian-kids-book',
    title: 'ABC Christian Kids Book',
    authorDisplay: 'Kensley Mohi-Trevithick & Ruby-Jade Wihare',
    authorIds: ['ruby-jade-kensley'],
    imprintId: 'dragonfly-print',
    imprintName: 'DragonFly Print',
    genre: "Children's",
    collection: '2026-releases',
    coverImage: '/veritas-assets/2026/08/LAUNCH-COVR.png',
    overview:
      'ABC Christian Kids Book is a joyful, faith-filled journey through the alphabet, teaching children about God’s love from A to Z. Perfect for families and classrooms, it combines fun learning with biblical truths, encouraging kids to grow in faith, live with joy, and honor God in all they do.',
    buyLinks: [
      {
        label: 'Buy on Amazon',
        url: 'https://www.amazon.com/dp/B0G32FP6R5',
      },
    ],
  },

  // Anthologies ("Stories of" Series)
  {
    id: 'stories-of-miraculous-transformation',
    title: 'Stories of Miraculous Transformation',
    subtitle: 'From Those Who Broke Through the Impossible',
    authorDisplay: 'Compiled by Dr. Trunnis Goggins II',
    authorIds: ['trunnis-goggins'],
    creditsNote: 'Anthology',
    imprintId: 'dnp-presents',
    imprintName: 'DNP Presents',
    genre: 'Anthology',
    collection: 'anthologies',
    coverImage: '/veritas-assets/2026/05/Untitled-design-4.png',
    isbn: '979-8-9934977-8-5',
    overview:
      'Stories of Miraculous Transformation is a powerful collection of real-life journeys of individuals who faced trauma, loss, and uncertainty—and chose to rise. Through stories of resilience, growth, and purpose, it reveals that transformation happens through small, intentional decisions rather than perfection.',
    buyLinks: [
      {
        label: 'Buy on IngramSpark',
        url: 'https://shop.ingramspark.com/b/084?params=iRnHDEmDyt1koCtYAO3sEJUfXhBbGngCosSSFshJ3DM',
      },
    ],
  },
  {
    id: 'stories-of-transgression-and-recovery',
    title: 'Stories of Transgression and Recovery',
    authorDisplay: 'Veritas Anthology Contributors',
    authorIds: ['trunnis-goggins', 'tessa-williams'],
    creditsNote: 'Anthology · "Stories of" Series',
    imprintId: 'dnp-presents',
    imprintName: 'DNP Presents',
    genre: 'Anthology',
    collection: 'anthologies',
    coverImage: '/veritas-assets/2026/05/Untitled-design.png',
    overview:
      'Where brokenness meets redemption. In Stories of Transgression and Recovery, men and women from around the world open their hearts and reveal what happens when life veers off course—and how grace, courage, and relentless hope bring them back.',
    buyLinks: [
      {
        label: 'Buy on IngramSpark',
        url: 'https://shop.ingramspark.com/b/084?params=PqUzl06PaqXhIP0JTBwqf67IhzxlCwth2mPcoj90ZJ7',
      },
    ],
  },
  {
    id: 'stories-of-friends-and-family-lost',
    title: 'Stories of Friends and Family Lost',
    authorDisplay: 'Veritas Anthology Contributors',
    authorIds: ['trunnis-goggins'],
    creditsNote: 'Anthology · "Stories of" Series',
    imprintId: 'dnp-presents',
    imprintName: 'DNP Presents',
    genre: 'Anthology',
    collection: 'anthologies',
    coverImage: '/veritas-assets/2026/05/Untitled-design-1.png',
    overview:
      'Stories of Friends and Family Lost is a heartfelt anthology of true stories from those who have lost someone they love—parents, children, siblings, spouses, and friends. Through raw, honest reflections and shared memories, the book honors lives lost and highlights the healing power of connection, resilience, and community.',
    buyLinks: [
      {
        label: 'Buy on IngramSpark',
        url: 'https://shop.ingramspark.com/b/084?params=AMCH4A2WfNFT36AuflVm3FeGL2fl35zkoQvYETMTKTD',
      },
    ],
  },
  {
    id: 'stories-of-veterans',
    title: 'Stories of Veterans',
    authorDisplay: 'Veritas Anthology Contributors',
    authorIds: ['trunnis-goggins'],
    creditsNote: 'Anthology · "Stories of" Series',
    imprintId: 'dnp-presents',
    imprintName: 'DNP Presents',
    genre: 'Anthology',
    collection: 'anthologies',
    coverImage: '/veritas-assets/2026/05/Untitled-design-1-1.png',
    overview:
      'Stories of Veterans is a powerful anthology of personal journeys from military veterans navigating the transition from service to civilian life. Through honest, moving stories, the book explores resilience, sacrifice, mental health, family impact, and the search for purpose.',
    buyLinks: [
      {
        label: 'Buy on IngramSpark',
        url: 'https://shop.ingramspark.com/b/084?params=bPY1gLIDvZZnJmJE1p0H1rkaMQwA4vLsIypUcVGGGbf',
      },
    ],
  },
  {
    id: 'stories-of-children-lost',
    title: 'Stories of Children Lost',
    authorDisplay: 'Veritas Anthology Contributors',
    authorIds: ['trunnis-goggins'],
    creditsNote: 'Anthology · "Stories of" Series',
    imprintId: 'dnp-presents',
    imprintName: 'DNP Presents',
    genre: 'Anthology',
    collection: 'anthologies',
    coverImage: '/veritas-assets/2026/05/Untitled-design-2.png',
    overview:
      'Stories of Children Lost is a compassionate collection of true stories from parents across North America who have experienced the devastating loss of a child. Through honest, heartfelt testimonies and guidance, the book offers comfort, hope, and practical resources for those navigating grief.',
    buyLinks: [
      {
        label: 'Buy on IngramSpark',
        url: 'https://shop.ingramspark.com/b/084?params=TmHsO9UzbLyK3EpYU7kfJ4BCNhcEP6zJHOnWJjeig9P',
      },
    ],
  },
  {
    id: 'victorious-transformation',
    title: 'Victorious Transformation',
    authorDisplay: 'Veritas Anthology Contributors',
    authorIds: ['trunnis-goggins', 'mildred-millie-etherton'],
    creditsNote: 'Anthology · "Stories of" Series',
    imprintId: 'dnp-presents',
    imprintName: 'DNP Presents',
    genre: 'Anthology',
    collection: 'anthologies',
    coverImage: '/veritas-assets/2026/05/Untitled-design-3.png',
    overview:
      'Victorious Transformation is an inspiring collection of faith-filled testimonies that reveal God’s power to turn life’s greatest battles into powerful victories. Through real stories of perseverance and trust, this book reminds readers that they are created with purpose and that God’s promises remain true.',
    buyLinks: [
      {
        label: 'Buy on IngramSpark',
        url: 'https://shop.ingramspark.com/b/084?params=fcAWCiKddnLaDhV7R0xxHORbXbcbNNTrY2wibFhllAG',
      },
    ],
  },

  // More Books from our Imprints
  {
    id: 'of-love-and-bubbles',
    title: 'Of Love and Bubbles',
    authorDisplay: 'Dares Olson',
    authorIds: ['dares-olson'],
    imprintId: 'dnp-presents',
    imprintName: 'DNP Presents',
    genre: 'Faith',
    collection: 'imprint-featured',
    coverImage:
      '/veritas-assets/2026/05/textured-hard-cover-book-mockup-standing-on-a-transparent-surface-a15460-2.png',
    overview:
      'Of Love and Bubbles is a faith-filled, heartfelt story of healing, hope, and learning to trust God’s timing—especially in love and marriage. Through honest reflections and biblical insight, the author shares a journey from pain to purpose, reminding readers that surrendering to God’s plan can lead to unexpected joy, restoration, and miracles.',
    buyLinks: [
      {
        label: 'Buy on IngramSpark',
        url: 'https://shop.ingramspark.com/b/084?params=F3yJ0Ui0jNdczGaBSxr2u7oMIWjKzTNz8k41jhdwOjn',
      },
    ],
  },
  {
    id: 'my-season-reflections',
    title: 'My Season Reflections',
    authorDisplay: 'Sandra Brookens',
    authorIds: [],
    imprintId: 'dnp-presents',
    imprintName: 'DNP Presents',
    genre: 'Memoir & Healing',
    collection: 'imprint-featured',
    coverImage: '/veritas-assets/2026/05/Book.png',
    overview:
      'My Season Reflections is a gentle and heartfelt journey through memories, dreams, and faith. Written by beloved storyteller Sandy Brookens, this book invites readers to reflect on their past, embrace the present, and dream again for the future.',
    buyLinks: [
      {
        label: 'Buy on IngramSpark',
        url: 'https://shop.ingramspark.com/b/084?params=BpjBLoqlgNsRppnlOWgxRSHKIcIBqPbQ2UfyC7uo2ol',
      },
    ],
  },
  {
    id: 'basics-of-faith',
    title: 'Basics of Faith',
    authorDisplay: 'Dr. Donato Perricci',
    authorIds: ['donato-perricci'],
    imprintId: 'dnp-presents',
    imprintName: 'DNP Presents',
    genre: 'Faith',
    collection: 'imprint-featured',
    coverImage:
      '/veritas-assets/2026/05/textured-hard-cover-book-mockup-standing-on-a-transparent-surface-a15460-1-1.png',
    overview:
      'Basics of Faith is a practical guide for building a strong spiritual foundation and growing closer to God. Designed for both new and seasoned believers, it covers essential truths of the Christian walk, helping readers understand Scripture, strengthen their faith, and apply God’s Word to everyday life.',
    buyLinks: [
      {
        label: 'Buy on IngramSpark',
        url: 'https://shop.ingramspark.com/b/084?params=irdDz3abhu6Tta4CjiKENZX2uPAwdeHyf1ofF31D2Rb',
      },
    ],
  },
  {
    id: 'promise-keys-curriculum',
    title: "Promise Keys: Children's Curriculum",
    authorDisplay: 'Kerri Shepard',
    authorIds: ['kerri-shepard'],
    imprintId: 'dnp-presents',
    imprintName: 'DNP Presents',
    genre: "Children's",
    collection: 'imprint-featured',
    coverImage: '/veritas-assets/2026/05/books-1.png',
    overview:
      'Promise Keys (Teacher’s Edition) is a fully illustrated, interactive children’s discipleship curriculum designed to help kids experience God personally—not just learn about Him. Featuring six core Promise Keys: God Loves Me, Saves Me, Forgives Me, Is With Me, Comforts Me, and Protects Me.',
    buyLinks: [
      {
        label: 'Buy from Kerri Shepard',
        url: 'https://kerrishepard.com/promise-keys/',
      },
    ],
  },
];

export const UPCOMING_RELEASES: UpcomingRelease[] = [
  {
    id: 'patti-savage-fall-2026',
    author: 'Patti Savage',
    launchWindow: 'Launching Fall 2026',
    coverImage: '/veritas-assets/2026/11/book-coming-soon.png',
  },
  {
    id: 'taren-diaz-jan-2027',
    author: 'Taren Diaz',
    launchWindow: 'Launching January 2027',
    coverImage: '/veritas-assets/2026/11/trio.png',
  },
  {
    id: 'tessa-williams-fall-2026',
    author: 'Tessa Williams',
    launchWindow: 'Launching Fall 2026',
    coverImage: '/veritas-assets/2026/05/1772128473-edited-1.png',
  },
];

export const OTHER_BOOKS_SHOWCASE: AdditionalCatalogItem[] = [
  {
    id: 'other-cynthia-ray',
    author: 'Cynthia Ray',
    coverImage:
      '/veritas-assets/2026/06/textured-hard-cover-book-mockup-standing-on-a-transparent-surface-a15460-1.png',
  },
  {
    id: 'other-bill-haase',
    author: 'Bill Haase',
    title: 'Our Mindset on Money',
    coverImage:
      '/veritas-assets/2026/05/textured-hard-cover-book-mockup-standing-on-a-transparent-surface-a15460-3.png',
  },
  {
    id: 'other-misty-nesbitt',
    author: 'Misty Nesbitt',
    title: 'The Girl Who Kept Breathing',
    coverImage:
      '/veritas-assets/2026/06/textured-hard-cover-book-mockup-standing-on-a-transparent-surface-a15460.png',
    buyUrl: 'https://a.co/d/0iNdXIEq',
  },
  {
    id: 'other-alice-james',
    author: 'Dr. Alice James',
    coverImage:
      '/veritas-assets/2026/05/textured-hard-cover-book-mockup-standing-on-a-transparent-surface-a15460-1-2.png',
  },
  {
    id: 'other-germany-mayfield',
    author: 'Germany Mayfield',
    coverImage:
      '/veritas-assets/2026/05/textured-hard-cover-book-mockup-standing-on-a-transparent-surface-a15460-6.png',
  },
  {
    id: 'other-james-fomby',
    author: 'James Fomby',
    coverImage:
      '/veritas-assets/2026/05/textured-hard-cover-book-mockup-standing-on-a-transparent-surface-a15460-1-3.png',
  },
  {
    id: 'other-steven-champange',
    author: 'Steven Champange',
    coverImage:
      '/veritas-assets/2026/05/e-book-cover-mockup-template-over-transparent-background-a9862-2.png',
  },
  {
    id: 'other-j-lonya',
    author: 'J. Lonya',
    coverImage:
      '/veritas-assets/2026/05/textured-hard-cover-book-mockup-standing-on-a-transparent-surface-a15460-7.png',
  },
  {
    id: 'other-donato-new-you',
    author: 'Dr. Donato Perricci',
    title: 'New You',
    coverImage: '/veritas-assets/2026/05/New-You.png',
  },
  {
    id: 'other-jodie-solberg',
    author: 'Dr. Jodie Solberg',
    coverImage:
      '/veritas-assets/2026/05/textured-hard-cover-book-mockup-standing-on-a-transparent-surface-a15460-8.png',
  },
];

export const AUTHORS: Author[] = [
  {
    id: 'trunnis-goggins',
    name: 'Dr. Trunnis Goggins II',
    initials: 'TG',
    headshotImage: '/veritas-assets/2026/06/Author-Photo.png',
    featured: true,
    bio: 'U.S. Navy veteran, educator, author, publisher, and host of The 4P’s Podcast dedicated to helping people find purpose, overcome adversity, and transform their lives through resilience, practical leadership, and authentic storytelling.',
    listedTitles: [
      "The 4P's of You",
      'Lessons From My Father',
      'UNscrewed',
      'Stories of Miraculous Transformation',
    ],
    authorPageUrl:
      'https://veritaspublishinghouse.com/index.php/authors/trunnis-goggins-ii/',
  },
  {
    id: 'michelle-s-fox',
    name: 'Michelle S. Fox',
    initials: 'MF',
    headshotImage: '/veritas-assets/2026/11/Author-photos-2.png',
    featured: true,
    bio: 'Trauma and identity specialist, former legal strategist, award-winning bodybuilder, co-creator with Dr. Travis Fox of MPHIOS (a 102-persona behavioral identity framework) and S.C.A.N. Training™ for law enforcement and victim services.',
    listedTitles: ['No Soul Should Suffer Alone'],
    authorPageUrl:
      'https://veritaspublishinghouse.com/index.php/authors/michelle-s-fox/',
    websiteUrl: 'http://michellesfox.com',
  },
  {
    id: 'anthony-dahya',
    name: 'Anthony Dahya',
    initials: 'AD',
    headshotImage: '/veritas-assets/2026/11/Author-photos-1.png',
    featured: true,
    bio: 'New Zealand author, speaker, entrepreneur, and mindset coach who founded Champion Mindset Collective and an AI Workflows Agency, drawing on his personal journey of overcoming adversity to inspire resilience and purpose.',
    listedTitles: ['The Champion Reset'],
    authorPageUrl:
      'https://veritaspublishinghouse.com/index.php/authors/anthony-dahya/',
  },
  {
    id: 'mario-bekes',
    name: 'Mario Bekes',
    initials: 'MB',
    headshotImage: '/veritas-assets/2026/08/Author-photos-2.png',
    featured: true,
    bio: 'Guinness World Record holder for the longest audio broadcast (2023), author, intelligence expert, and resilience advocate who survived 1,800 consecutive combat days.',
    listedTitles: [
      'Walking Alone',
      'Blood-Soaked Soil',
      'What Is the True Price of Freedom',
    ],
    authorPageUrl:
      'https://veritaspublishinghouse.com/index.php/authors/mario-bekes/',
    websiteUrl: 'https://www.mariobekes.com.au/',
  },
  {
    id: 'jokima-hiller-lewis',
    name: 'Dr. Jokima Hiller-Lewis',
    initials: 'JH',
    headshotImage: '/veritas-assets/2026/12/author-pic.png',
    featured: true,
    bio: 'Professor of Management at Indiana University Northwest, founder of The Hiller-Lewis Group, creator of The Care Standard™, amputee advocate, and host of Your Hospitality Moment that Mentors!.',
    listedTitles: ['Sabrina, the ShoeperHero'],
    authorPageUrl:
      'https://veritaspublishinghouse.com/index.php/authors/jokima-hiller-lewis/',
  },
  {
    id: 'kate-lovett',
    name: 'Kate Lovett',
    initials: 'KL',
    headshotImage: '/veritas-assets/2026/08/Author-photos-Kate-Lovett.png',
    featured: true,
    bio: 'Australian entrepreneur, author, and founder of Unbroken Athletica—inspiring women to reclaim their strength and keep moving forward. Unstoppable | Unapologetic | Unbroken.',
    listedTitles: ['The Unbroken Journal'],
    authorPageUrl:
      'https://veritaspublishinghouse.com/index.php/authors/kate-lovett/',
  },
  {
    id: 'stacy-lynn-price',
    name: 'Stacy Lynn Price',
    initials: 'SP',
    headshotImage: '/veritas-assets/2026/10/Author-photos.png',
    featured: true,
    bio: 'College administrator and humor-infused fiction writer who portrays her characters’ vulnerabilities with warmth, wit, and heart.',
    listedTitles: ['Makeup for Heaven'],
    authorPageUrl:
      'https://veritaspublishinghouse.com/index.php/authors/stacy-lynn-price/',
  },
  {
    id: 'misty-nesbitt',
    name: 'Misty Nesbitt',
    initials: 'MN',
    headshotImage: '/veritas-assets/2026/07/Author-photos.png',
    featured: true,
    bio: 'Tennessee-based contemporary romance author behind The Ripple Effect series, writing emotionally rich stories exploring love, loyalty, and life-changing choices.',
    listedTitles: [
      'Laws That Bind',
      'Built for a King',
      'The Girl Who Kept Breathing',
    ],
    authorPageUrl:
      'https://veritaspublishinghouse.com/index.php/authors/misty-nesbitt/',
    websiteUrl: 'http://www.authormistynesbitt.com',
  },
  {
    id: 'donato-perricci',
    name: 'Dr. Donato Perricci',
    initials: 'DP',
    headshotImage: '/veritas-assets/2026/06/Author-photos-3.png',
    featured: true,
    bio: 'Pastor, coach, speaker, author, and business leader with over 30 years of ministry experience and 25 years as a technology executive behind DNP Presents.',
    listedTitles: ['Prodigal Son', 'Basics of Faith', 'New You'],
    authorPageUrl:
      'https://veritaspublishinghouse.com/index.php/authors/donato-perricci/',
  },
  {
    id: 'charlotte-charlie-ray',
    name: 'Charlotte "Charlie" E. Ray',
    initials: 'CR',
    headshotImage: '/veritas-assets/2026/10/Author-photos-1.png',
    featured: true,
    bio: 'Twelve-year-old homeschooler, aspiring author, and competitive swimmer who turned her family’s Saturday Donut Day tradition into Teddy’s Donut Day, illustrated by her sister-in-law Julianna Ray.',
    listedTitles: ["Teddy's Donut Day"],
    authorPageUrl:
      'https://veritaspublishinghouse.com/index.php/authors/charlotte-e-ray/',
  },

  // Remaining 13 Roster Authors from /authors/
  {
    id: 'raelynn-torzone',
    name: 'Raelynn Torzone',
    initials: 'RT',
    headshotImage: '/veritas-assets/2026/12/headshot.png',
    featured: false,
    bio: 'Healthcare professional, educator, author, and founder of the BeST Institute with decades of experience in cytotechnology, physician assistant practice, and medical education.',
    listedTitles: ["Surrender: One Woman's Fight for Healthcare Freedom"],
    imprintAssociation: 'Civitas Print',
    authorPageUrl:
      'https://veritaspublishinghouse.com/index.php/authors/raelynn-torzone/',
  },
  {
    id: 'derek-strokon',
    name: 'Derek Strokon',
    initials: 'DS',
    headshotImage: '/veritas-assets/2026/06/Author-photos-2.png',
    featured: false,
    bio: 'Multi-time international bestselling author, TEDx speaker, CEO of Fortiva Medical, and Executive Director of the Kindness Cures Foundation with 20+ years in financial services.',
    listedTitles: ['UNscrewed'],
    authorPageUrl:
      'https://veritaspublishinghouse.com/index.php/authors/derek-strokon/',
  },
  {
    id: 'mildred-millie-etherton',
    name: 'Mildred "Millie" Etherton',
    initials: 'ME',
    headshotImage: '/veritas-assets/2026/06/Millie.jpg',
    featured: false,
    bio: 'Human Services graduate, youth-in-care advocate, and co-author of Victorious Transformation drawing from a decade spent as a ward of the state.',
    listedTitles: ['The Lie That Named Me', 'Victorious Transformation'],
    authorPageUrl:
      'https://veritaspublishinghouse.com/index.php/authors/mildred-etherton/',
  },
  {
    id: 'gary-wise',
    name: 'Gary Wise',
    initials: 'GW',
    headshotImage: '/veritas-assets/2026/06/Gary-Wise.png',
    featured: false,
    bio: 'Advanced Certified golf coach and PGA of Australia member since 1987 who developed the Adaptive Performance State (APS) philosophy.',
    listedTitles: ['No Junk Reps'],
    authorPageUrl:
      'https://veritaspublishinghouse.com/index.php/authors/gary-wise/',
  },
  {
    id: 'caleb-goh',
    name: 'Caleb Goh',
    initials: 'CG',
    headshotImage: '/veritas-assets/2026/08/Author-photos-1.png',
    featured: false,
    bio: 'Christian writer and minister in the Philippines dedicated to sharing the message of Jesus Christ and helping believers discern Spirit-led prayer.',
    listedTitles: ['Praying in the Spirit, Praying in Tongues'],
    authorPageUrl:
      'https://veritaspublishinghouse.com/index.php/authors/caleb-goh/',
  },
  {
    id: 'debra-trusela',
    name: 'Debra Trusela',
    initials: 'DT',
    headshotImage: '/veritas-assets/2026/07/Debra-T-Headshot.png',
    featured: false,
    bio: 'Christian speaker, mentor, and marriage ministry leader of 25+ years sharing a testimony of recovery, forgiveness, and identity in Christ.',
    listedTitles: ['I Still Love You'],
    authorPageUrl:
      'https://veritaspublishinghouse.com/index.php/authors/debra-trusela/',
  },
  {
    id: 'tracy-palm',
    name: 'Tracy Palm',
    initials: 'TP',
    headshotImage: '/veritas-assets/2026/07/Author-photos-2.png',
    featured: false,
    bio: 'Spiritual mentor, ordained nondenominational minister, and 501(c)(3) nonprofit founder serving individuals and families seeking healing and reconciliation.',
    listedTitles: ['Heaven Said to Tell You'],
    authorPageUrl:
      'https://veritaspublishinghouse.com/index.php/authors/tracy-palm/',
  },
  {
    id: 'ruby-jade-kensley',
    name: 'Ruby-Jade Wihare & Kensley Mohi-Trevithick',
    initials: 'RK',
    headshotImage: '/veritas-assets/2026/08/Author-photos.png',
    featured: false,
    bio: 'Two young Christian authors and illustrators based in Australia creating children’s books that point little ones to God’s truth.',
    listedTitles: ['ABC Christian Kids Book', 'Fruits of the Spirit'],
    authorPageUrl:
      'https://veritaspublishinghouse.com/index.php/authors/ruby-jade-wihare-and-kensley-mohi-trevithick/',
  },
  {
    id: 'talia-shefi',
    name: 'Talia Shefi',
    initials: 'TS',
    headshotImage: '/veritas-assets/2026/06/headshot.png',
    featured: false,
    bio: 'New Zealand author offering thoughtful reflections and unconventional wisdom on purpose, kindness, faith, and everyday happiness.',
    listedTitles: ['A Bright Touch of Life'],
    authorPageUrl:
      'https://veritaspublishinghouse.com/index.php/authors/talia-shefi/',
  },
  {
    id: 'rachel-evans',
    name: 'Rachel Evans',
    initials: 'RE',
    headshotImage: '/veritas-assets/2026/07/Author-photos-1.png',
    featured: false,
    bio: 'Coach, entrepreneur, and mother based in Eureka, California, blending financial expertise with a mission to help women and families build resilience and dreams.',
    listedTitles: ['Mischievous Melvin'],
    authorPageUrl:
      'https://veritaspublishinghouse.com/index.php/authors/rachel-evans/',
  },
  {
    id: 'chastidy-mader',
    name: 'Chastidy Mader',
    initials: 'CM',
    headshotImage: '/veritas-assets/2026/06/Author-photos-1.png',
    featured: false,
    bio: 'MSN, APRN, FNP-BC — double-board-certified nurse practitioner, entrepreneur, and recovery advocate leading a multi-office primary care and addiction treatment practice.',
    listedTitles: ['Heroine'],
    authorPageUrl:
      'https://veritaspublishinghouse.com/index.php/authors/chastidy-mader/',
  },
  {
    id: 'bill-haase',
    name: 'Bill Haase',
    initials: 'BH',
    headshotImage: '/veritas-assets/2026/06/Author-photos.png',
    featured: false,
    bio: 'Veteran financial professional, business leader, and innovator with over 38 years of experience empowering individuals in financial literacy.',
    listedTitles: ['Our Mindset on Money'],
  },
  {
    id: 'kerri-shepard',
    name: 'Kerri Shepard',
    initials: 'KS',
    headshotImage: '/veritas-assets/2026/06/headshot-1.png',
    featured: false,
    bio: 'Seasoned teacher, speaker, and mentor with over 25 years of experience in transformative ministry and children’s discipleship.',
    listedTitles: ['Promise Keys: Children’s Curriculum'],
  },
  {
    id: 'dares-olson',
    name: 'Dares Olson',
    initials: 'DO',
    headshotImage: '/veritas-assets/2026/06/Author-photos-1-1.png',
    featured: false,
    bio: 'Midwest-based ordained minister known for a compassionate, relatable approach to faith, healing, and everyday spiritual topics.',
    listedTitles: ['Of Love and Bubbles'],
  },
  {
    id: 'tessa-williams',
    name: 'Tessa Williams',
    initials: 'TW',
    headshotImage: '/veritas-assets/2026/06/Author-photos-4.png',
    featured: false,
    bio: 'Australian speaker and outspoken advocate for emotional healing and faith-based transformation.',
    listedTitles: [
      'Breaking Free From Bondage (Fall 2026)',
      'Stories of Transgression and Recovery',
    ],
  },
];

export const RETAIL_PARTNERS: PartnerLogo[] = [
  {
    name: 'Amazon',
    logoImage:
      '/veritas-assets/2026/06/amazon_dkblue_noto_email_v2016_us-main._CB468775337_.png',
  },
  {
    name: 'Barnes & Noble',
    logoImage: '/veritas-assets/2026/06/Barnes-Noble-Logo.png',
  },
  {
    name: 'Booktopia',
    logoImage: '/veritas-assets/2026/06/Booktopia.jpg',
  },
  {
    name: 'Books-A-Million',
    logoImage: '/veritas-assets/2026/06/directory-logo-books-a-million.png',
  },
  {
    name: 'Indigo',
    logoImage: '/veritas-assets/2026/06/indago-e1780350074969.avif',
  },
];

export const PRINTING_PARTNERS: PartnerLogo[] = [
  {
    name: 'Bookprinting',
    logoImage: '/veritas-assets/2026/05/Bookprinting.png',
  },
  {
    name: 'SurePrint',
    logoImage: '/veritas-assets/2026/05/SurePrint.png',
  },
  {
    name: 'Aburra',
    logoImage: '/veritas-assets/2026/05/Aburra.png',
  },
  {
    name: 'Hill US',
    logoImage: '/veritas-assets/2026/05/Hill-US-1.png',
  },
];

export const JOURNAL_GUIDES: JournalGuide[] = [
  {
    id: 'self-publish-first-book',
    date: 'Dec 4, 2026',
    title: '7 Steps to Self-Publish Your First Book Without Fear',
    excerpt:
      'Learn how to self-publish a book for the first time with a clear 7-step plan covering editing, cover design, platforms, costs, and launch.',
    featuredImage:
      '/veritas-assets/2026/12/7-steps-to-self-publish-your-first-book-without-fear-1796304070-kiloam.jpg',
    url: 'https://veritaspublishinghouse.com/index.php/2026/12/04/self-publish-a-book-7-steps-self-publish-book-first-time/',
  },
  {
    id: 'book-marketing-strategies-2026',
    date: 'Dec 2, 2026',
    title: 'Book Marketing Strategies for 2026: A Complete Guide',
    excerpt:
      'Book marketing in 2026 starts with an author platform, a clear launch timeline and paid ads that reach the right readers.',
    featuredImage:
      '/veritas-assets/2026/12/book-marketing-strategies-for-2026-a-complete-guide-1796136441-mqqmro.jpg',
    url: 'https://veritaspublishinghouse.com/index.php/2026/12/02/book-marketing-strategies-2026/',
  },
  {
    id: 'writing-book-business-leader',
    date: 'Nov 30, 2026',
    title: 'Writing a Book as a Business Leader: Complete Guide',
    excerpt:
      'Writing a book as a business leader? Get a step-by-step plan covering outline, timeline, budget, publishing options and promotion.',
    featuredImage:
      '/veritas-assets/2026/11/writing-a-book-as-a-business-leader-complete-guide-1795933145-dgyqzx.jpg',
    url: 'https://veritaspublishinghouse.com/index.php/2026/11/30/writing-a-book-as-a-business-leader/',
  },
  {
    id: 'self-publishing-vs-professional',
    date: 'Nov 29, 2026',
    title: 'Self Publishing vs Professional Publishing Services',
    excerpt:
      'Before you commit to any fee, compare professional publishing services with self-publishing on cost, royalties, ISBN ownership and file rights.',
    featuredImage:
      '/veritas-assets/2026/11/self-publishing-vs-professional-publishing-services-1795845132-czsoty.jpg',
    url: 'https://veritaspublishinghouse.com/index.php/2026/11/29/self-publishing-vs-professional-publishing-services/',
  },
  {
    id: 'price-professional-editing',
    date: 'Nov 27, 2026',
    title: 'How to Price Professional Book Editing Services',
    excerpt:
      'Book editing services range from a few hundred to several thousand dollars, depending on edit type and length. See how to choose wisely.',
    featuredImage:
      '/veritas-assets/2026/11/how-to-price-professional-book-editing-services-1795705162.jpg',
    url: 'https://veritaspublishinghouse.com/index.php/2026/11/27/how-to-price-professional-book-editing-services/',
  },
  {
    id: 'manhattan-vs-she-writes-press',
    date: 'Dec 3, 2026',
    title: 'Manhattan Book Group vs She Writes Press: Which Fits You?',
    excerpt:
      'Compare Manhattan Book Group vs She Writes Press side by side: costs, royalty bases and distribution terms. Learn which fits your book.',
    featuredImage:
      '/veritas-assets/2026/12/manhattan-book-group-vs-she-writes-press-which-fits-you-1796183210-b5r6mz.jpg',
    url: 'https://veritaspublishinghouse.com/index.php/2026/12/03/manhattan-book-group-vs-she-writes-press/',
  },
];

export function getBookById(bookId: string): Book | undefined {
  return CATALOG_BOOKS.find((b) => b.id === bookId);
}

export function getAuthorById(authorId: string): Author | undefined {
  return AUTHORS.find((a) => a.id === authorId);
}

export function getBooksByAuthorId(authorId: string): Book[] {
  return CATALOG_BOOKS.filter((b) => b.authorIds.includes(authorId));
}
