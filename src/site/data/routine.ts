/* Class routines, session 2026-27, second term (prototype).
   A cell is 'SUBJECT TEACHER', with '@lab' when not in the class's own room and '*n' to span n
   periods; '|' is the break and '-' a free period. The teacher legend lists every code used. */
export type Bi = [string, string];

export const SUBJECTS: Record<string, Bi> = {
  BAN: ['বাংলা', 'Bangla'],
  ENG: ['ইংরেজি', 'English'],
  PHY: ['পদার্থবিজ্ঞান', 'Physics'],
  CHE: ['রসায়ন', 'Chemistry'],
  HMA: ['উচ্চতর গণিত', 'Higher Math'],
  BIO: ['জীববিজ্ঞান', 'Biology'],
  ICT: ['আইসিটি', 'ICT'],
  PHYP: ['পদার্থবিজ্ঞান (ব্যবহারিক)', 'Physics (practical)'],
  CHEP: ['রসায়ন (ব্যবহারিক)', 'Chemistry (practical)'],
  ECO: ['অর্থনীতি', 'Economics'],
  CIV: ['পৌরনীতি ও সুশাসন', 'Civics'],
  HIS: ['ইতিহাস', 'History'],
  LOG: ['যুক্তিবিদ্যা', 'Logic'],
  ACC: ['হিসাববিজ্ঞান', 'Accounting'],
  BOM: ['ব্যবসায় সংগঠন', 'Business Org.'],
  FIN: ['ফিন্যান্স', 'Finance'],
};

export const LABS: Record<string, Bi> = {
  ict: ['আইসিটি ল্যাব ১১০', 'ICT lab 110'],
  phy: ['পদার্থ ল্যাব ১০৫', 'Physics lab 105'],
  che: ['রসায়ন ল্যাব ১০৬', 'Chemistry lab 106'],
};

export const TEACHERS: Record<string, Bi> = {
  AH: ['মোঃ আনোয়ার হোসেন (যুক্তিবিদ্যা)', 'Md. Anwar Hossain (Logic)'],
  AI: ['মোঃ আরিফুল ইসলাম (বাংলা)', 'Md. Ariful Islam (Bangla)'],
  AS: ['আবু সাঈদ মোল্লা (উচ্চতর গণিত)', 'Abu Sayeed Mollah (Higher Math)'],
  DY: ['দিলরুবা ইয়াসমিন (বাংলা)', 'Dilruba Yasmin (Bangla)'],
  FH: ['ফারহানা হক (জীববিজ্ঞান)', 'Farhana Haque (Biology)'],
  IJ: ['ইশরাত জাহান (ফিন্যান্স)', 'Ishrat Jahan (Finance)'],
  KH: ['মোঃ কামাল হোসেন (ইংরেজি)', 'Md. Kamal Hossain (English)'],
  LA: ['লায়লা আরজুমান্দ (অর্থনীতি)', 'Laila Arjumand (Economics)'],
  MH: ['মোঃ মাহমুদুল হক (উচ্চতর গণিত)', 'Md. Mahmudul Haque (Higher Math)'],
  MRT: ['মাহবুবুর রহমান তালুকদার (ব্যবসায় সংগঠন)', 'Mahbubur Rahman Talukder (Business Org.)'],
  MZ: ['মোঃ মোজাম্মেল হক (অর্থনীতি)', 'Md. Mozammel Haque (Economics)'],
  NA: ['মোছাঃ নাসরিন আক্তার (বাংলা)', 'Mst. Nasrin Akter (Bangla)'],
  NB: ['নাসিমা বেগম (ইতিহাস)', 'Nasima Begum (History)'],
  NIB: ['মোঃ নজরুল ইসলাম ভূঁইয়া (হিসাববিজ্ঞান)', 'Md. Nazrul Islam Bhuiyan (Accounting)'],
  NJ: ['নুসরাত জাহান (আইসিটি)', 'Nusrat Jahan (ICT)'],
  RI: ['মোঃ রফিকুল ইসলাম (পৌরনীতি ও সুশাসন)', 'Md. Rafiqul Islam (Civics)'],
  RS: ['রোকেয়া সুলতানা (রসায়ন)', 'Rokeya Sultana (Chemistry)'],
  SA: ['মোঃ শফিকুল আলম (পদার্থবিজ্ঞান)', 'Md. Shafiqul Alam (Physics)'],
  SAF: ['সুমাইয়া আফরিন (হিসাববিজ্ঞান)', 'Sumaiya Afrin (Accounting)'],
  SD: ['সঞ্জয় কুমার দাস (পদার্থবিজ্ঞান)', 'Sanjoy Kumar Das (Physics)'],
  SI: ['মোঃ সাইফুল ইসলাম (জীববিজ্ঞান)', 'Md. Saiful Islam (Biology)'],
  SP: ['শাহনাজ পারভীন (পৌরনীতি ও সুশাসন)', 'Shahnaz Parvin (Civics)'],
  SS: ['শারমিন সুলতানা (ইংরেজি)', 'Sharmin Sultana (English)'],
  TC: ['তানভীর আহমেদ চৌধুরী (আইসিটি)', 'Tanvir Ahmed Chowdhury (ICT)'],
  TR: ['তাহমিদ রহমান (ইংরেজি)', 'Tahmid Rahman (English)'],
  ZH: ['মোঃ জাহিদ হাসান (রসায়ন)', 'Md. Zahid Hasan (Chemistry)'],
};

export const DAYS: Bi[] = [
  ['শনিবার', 'Saturday'],
  ['রবিবার', 'Sunday'],
  ['সোমবার', 'Monday'],
  ['মঙ্গলবার', 'Tuesday'],
  ['বুধবার', 'Wednesday'],
  ['বৃহস্পতিবার', 'Thursday'],
];

/** periods and the break, with start and end times */
export const SLOTS: { name: Bi; from: string; to: string; brk?: boolean }[] = [
  { name: ['১ম পিরিয়ড', 'Period 1'], from: '9:00', to: '9:45' },
  { name: ['২য় পিরিয়ড', 'Period 2'], from: '9:45', to: '10:30' },
  { name: ['৩য় পিরিয়ড', 'Period 3'], from: '10:30', to: '11:15' },
  { name: ['বিরতি', 'Break'], from: '11:15', to: '11:35', brk: true },
  { name: ['৪র্থ পিরিয়ড', 'Period 4'], from: '11:35', to: '12:20' },
  { name: ['৫ম পিরিয়ড', 'Period 5'], from: '12:20', to: '1:05' },
  { name: ['৬ষ্ঠ পিরিয়ড', 'Period 6'], from: '1:05', to: '1:50' },
];

export interface Routine {
  cls: 'XI' | 'XII';
  grp: 'Science' | 'Humanities' | 'Business';
  room: string;
  days: string[];
}

export const ROUTINES: Routine[] = [
  {
    cls: 'XI',
    grp: 'Science',
    room: '201',
    days: [
      'BAN DY, ENG KH, PHY SA, |, CHE RS, HMA AS, BIO FH',
      'ENG KH, BAN DY, CHE RS, |, PHY SA, ICT TC@ict, HMA AS',
      'BAN DY, ENG KH, HMA AS, |, BIO FH, PHYP SA@phy*2',
      'ENG KH, BAN DY, PHY SA, |, CHE RS, BIO FH, ICT TC@ict',
      'BAN DY, HMA AS, CHE RS, |, BIO FH, CHEP RS@che*2',
      'ENG KH, ICT TC@ict, HMA AS, |, PHY SA, -*2',
    ],
  },
  {
    cls: 'XI',
    grp: 'Humanities',
    room: '204',
    days: [
      'BAN AI, ENG TR, ECO MZ, |, CIV RI, HIS NB, LOG AH',
      'ENG TR, BAN AI, CIV RI, |, ECO MZ, ICT NJ@ict, HIS NB',
      'BAN AI, ENG TR, HIS NB, |, LOG AH, ECO MZ, CIV RI',
      'ENG TR, BAN AI, ECO MZ, |, CIV RI, LOG AH, ICT NJ@ict',
      'BAN AI, HIS NB, ICT NJ@ict, |, ECO MZ, CIV RI, LOG AH',
      'ENG TR, BAN AI, HIS NB, |, ICT NJ@ict, -*2',
    ],
  },
  {
    cls: 'XI',
    grp: 'Business',
    room: '206',
    days: [
      'BAN AI, ENG TR, ACC NIB, |, BOM MRT, FIN IJ, ECO LA',
      'ENG TR, BAN AI, BOM MRT, |, ACC NIB, ICT TC@ict, FIN IJ',
      'BAN AI, ENG TR, FIN IJ, |, ECO LA, ACC NIB, BOM MRT',
      'ENG TR, BAN AI, ACC NIB, |, BOM MRT, ECO LA, ICT TC@ict',
      'BAN AI, FIN IJ, ICT TC@ict, |, ACC NIB, BOM MRT, ECO LA',
      'ENG TR, BAN AI, ACC NIB, |, ICT TC@ict, -*2',
    ],
  },
  {
    cls: 'XII',
    grp: 'Science',
    room: '301',
    days: [
      'BAN NA, ENG SS, HMA MH, |, BIO SI, PHYP SD@phy*2',
      'ENG SS, BAN NA, PHY SD, |, CHE ZH, BIO SI, ICT NJ@ict',
      'BAN NA, HMA MH, CHE ZH, |, BIO SI, CHEP ZH@che*2',
      'BAN NA, ENG SS, PHY SD, |, CHE ZH, HMA MH, BIO SI',
      'ENG SS, BAN NA, CHE ZH, |, PHY SD, ICT NJ@ict, HMA MH',
      'ENG SS, ICT NJ@ict, HMA MH, |, PHY SD, -*2',
    ],
  },
  {
    cls: 'XII',
    grp: 'Humanities',
    room: '304',
    days: [
      'BAN NA, ENG SS, HIS NB, |, LOG AH, ECO LA, CIV SP',
      'ENG SS, BAN NA, ECO LA, |, CIV SP, LOG AH, ICT TC@ict',
      'BAN NA, HIS NB, ICT TC@ict, |, ECO LA, CIV SP, LOG AH',
      'BAN NA, ENG SS, ECO LA, |, CIV SP, HIS NB, LOG AH',
      'ENG SS, BAN NA, CIV SP, |, ECO LA, ICT TC@ict, HIS NB',
      'ENG SS, BAN NA, HIS NB, |, ICT TC@ict, -*2',
    ],
  },
  {
    cls: 'XII',
    grp: 'Business',
    room: '306',
    days: [
      'BAN DY, ENG KH, FIN IJ, |, ECO MZ, ACC SAF, BOM MRT',
      'ENG KH, BAN DY, ACC SAF, |, BOM MRT, ECO MZ, ICT NJ@ict',
      'BAN DY, FIN IJ, ICT NJ@ict, |, ACC SAF, BOM MRT, ECO MZ',
      'BAN DY, ENG KH, ACC SAF, |, BOM MRT, FIN IJ, ECO MZ',
      'ENG KH, BAN DY, BOM MRT, |, ACC SAF, ICT NJ@ict, FIN IJ',
      'ENG KH, BAN DY, ACC SAF, |, ICT NJ@ict, -*2',
    ],
  },
];
