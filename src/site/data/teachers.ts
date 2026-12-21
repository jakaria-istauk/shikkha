/* Teachers by department (prototype, invented names). */
export type Bi = [string, string];
export interface Badge {
  text: Bi;
  red?: boolean;
}
export interface Teacher {
  name: Bi;
  ini: Bi;
  title: Bi;
  degree: Bi;
  badges: Badge[];
}
export interface Department {
  id: string;
  short: Bi;
  title: Bi;
  people: Teacher[];
}

export const DEPARTMENTS: Department[] = [
  {
    id: 'bangla',
    short: ['বাংলা', 'Bangla'],
    title: ['বাংলা বিভাগ', 'Department of Bangla'],
    people: [
      {
        name: ['দিলরুবা ইয়াসমিন', 'Dilruba Yasmin'],
        ini: ['দই', 'DY'],
        title: ['সহযোগী অধ্যাপক ও বিভাগীয় প্রধান', 'Associate Professor & Head'],
        degree: ['এমএ (বাংলা), ঢাকা বিশ্ববিদ্যালয়', 'MA (Bangla), University of Dhaka'],
        badges: [{ text: ['এমপিওভুক্ত', 'MPO-listed'] }],
      },
      {
        name: ['মোছাঃ নাসরিন আক্তার', 'Mst. Nasrin Akter'],
        ini: ['না', 'NA'],
        title: ['সহকারী অধ্যাপক', 'Assistant Professor'],
        degree: ['এমএ (বাংলা), জাহাঙ্গীরনগর বিশ্ববিদ্যালয়', 'MA (Bangla), Jahangirnagar University'],
        badges: [{ text: ['এমপিওভুক্ত', 'MPO-listed'] }, { text: ['তথ্য কর্মকর্তা', 'RTI officer'], red: true }],
      },
      {
        name: ['মোঃ আরিফুল ইসলাম', 'Md. Ariful Islam'],
        ini: ['আই', 'AI'],
        title: ['প্রভাষক', 'Lecturer'],
        degree: ['এমএ (বাংলা), জগন্নাথ বিশ্ববিদ্যালয়', 'MA (Bangla), Jagannath University'],
        badges: [{ text: ['নন-এমপিও', 'Non-MPO'] }],
      },
    ],
  },
  {
    id: 'english',
    short: ['ইংরেজি', 'English'],
    title: ['ইংরেজি বিভাগ', 'Department of English'],
    people: [
      {
        name: ['মোঃ কামাল হোসেন', 'Md. Kamal Hossain'],
        ini: ['কহ', 'KH'],
        title: ['সহযোগী অধ্যাপক ও বিভাগীয় প্রধান', 'Associate Professor & Head'],
        degree: ['এমএ (ইংরেজি), ঢাকা বিশ্ববিদ্যালয়', 'MA (English), University of Dhaka'],
        badges: [{ text: ['এমপিওভুক্ত', 'MPO-listed'] }],
      },
      {
        name: ['শারমিন সুলতানা', 'Sharmin Sultana'],
        ini: ['শসু', 'SS'],
        title: ['সহকারী অধ্যাপক', 'Assistant Professor'],
        degree: ['এমএ (ইংরেজি সাহিত্য), রাজশাহী বিশ্ববিদ্যালয়', 'MA (English Literature), University of Rajshahi'],
        badges: [{ text: ['এমপিওভুক্ত', 'MPO-listed'] }],
      },
      {
        name: ['তাহমিদ রহমান', 'Tahmid Rahman'],
        ini: ['তর', 'TR'],
        title: ['প্রভাষক', 'Lecturer'],
        degree: ['এমএ (ইএলটি), ঢাকা বিশ্ববিদ্যালয়', 'MA (ELT), University of Dhaka'],
        badges: [{ text: ['নন-এমপিও', 'Non-MPO'] }],
      },
    ],
  },
  {
    id: 'ict',
    short: ['তথ্য ও যোগাযোগ প্রযুক্তি', 'ICT'],
    title: ['তথ্য ও যোগাযোগ প্রযুক্তি বিভাগ', 'Department of ICT'],
    people: [
      {
        name: ['তানভীর আহমেদ চৌধুরী', 'Tanvir Ahmed Chowdhury'],
        ini: ['তচ', 'TA'],
        title: ['সহকারী অধ্যাপক ও বিভাগীয় প্রধান', 'Assistant Professor & Head'],
        degree: [
          'এমএসসি (কম্পিউটার বিজ্ঞান), জাহাঙ্গীরনগর বিশ্ববিদ্যালয়',
          'MSc (Computer Science), Jahangirnagar University',
        ],
        badges: [{ text: ['এমপিওভুক্ত', 'MPO-listed'] }],
      },
      {
        name: ['নুসরাত জাহান', 'Nusrat Jahan'],
        ini: ['নজা', 'NJ'],
        title: ['প্রভাষক', 'Lecturer'],
        degree: ['বিএসসি ইঞ্জি. (সিএসই), কুয়েট', 'BSc Engg. (CSE), KUET'],
        badges: [{ text: ['নন-এমপিও', 'Non-MPO'] }],
      },
    ],
  },
  {
    id: 'physics',
    short: ['পদার্থবিজ্ঞান', 'Physics'],
    title: ['পদার্থবিজ্ঞান বিভাগ', 'Department of Physics'],
    people: [
      {
        name: ['মোঃ শফিকুল আলম', 'Md. Shafiqul Alam'],
        ini: ['শআ', 'SA'],
        title: ['সহযোগী অধ্যাপক ও বিভাগীয় প্রধান', 'Associate Professor & Head'],
        degree: ['এমএসসি (পদার্থবিজ্ঞান), ঢাকা বিশ্ববিদ্যালয়', 'MSc (Physics), University of Dhaka'],
        badges: [{ text: ['এমপিওভুক্ত', 'MPO-listed'] }],
      },
      {
        name: ['সঞ্জয় কুমার দাস', 'Sanjoy Kumar Das'],
        ini: ['সদা', 'SK'],
        title: ['প্রভাষক', 'Lecturer'],
        degree: ['এমএসসি (পদার্থবিজ্ঞান), রাজশাহী বিশ্ববিদ্যালয়', 'MSc (Physics), University of Rajshahi'],
        badges: [{ text: ['নন-এমপিও', 'Non-MPO'] }],
      },
    ],
  },
  {
    id: 'chemistry',
    short: ['রসায়ন', 'Chemistry'],
    title: ['রসায়ন বিভাগ', 'Department of Chemistry'],
    people: [
      {
        name: ['রোকেয়া সুলতানা', 'Rokeya Sultana'],
        ini: ['রসু', 'RS'],
        title: ['সহযোগী অধ্যাপক ও বিভাগীয় প্রধান', 'Associate Professor & Head'],
        degree: ['এমএসসি (রসায়ন), ঢাকা বিশ্ববিদ্যালয়', 'MSc (Chemistry), University of Dhaka'],
        badges: [{ text: ['এমপিওভুক্ত', 'MPO-listed'] }],
      },
      {
        name: ['মোঃ জাহিদ হাসান', 'Md. Zahid Hasan'],
        ini: ['জহা', 'ZH'],
        title: ['সহকারী অধ্যাপক', 'Assistant Professor'],
        degree: ['এমএসসি (রসায়ন), চট্টগ্রাম বিশ্ববিদ্যালয়', 'MSc (Chemistry), University of Chittagong'],
        badges: [{ text: ['এমপিওভুক্ত', 'MPO-listed'] }],
      },
      {
        name: ['তাসলিমা খাতুন', 'Taslima Khatun'],
        ini: ['তখা', 'TK'],
        title: ['প্রভাষক', 'Lecturer'],
        degree: ['এমএসসি (রসায়ন), জাহাঙ্গীরনগর বিশ্ববিদ্যালয়', 'MSc (Chemistry), Jahangirnagar University'],
        badges: [{ text: ['নন-এমপিও', 'Non-MPO'] }],
      },
    ],
  },
  {
    id: 'mathematics',
    short: ['গণিত', 'Mathematics'],
    title: ['গণিত বিভাগ', 'Department of Mathematics'],
    people: [
      {
        name: ['আবু সাঈদ মোল্লা', 'Abu Sayeed Mollah'],
        ini: ['আসা', 'AS'],
        title: ['সহযোগী অধ্যাপক ও বিভাগীয় প্রধান', 'Associate Professor & Head'],
        degree: ['এমএসসি (ফলিত গণিত), ঢাকা বিশ্ববিদ্যালয়', 'MSc (Applied Mathematics), University of Dhaka'],
        badges: [{ text: ['এমপিওভুক্ত', 'MPO-listed'] }],
      },
      {
        name: ['মোঃ মাহমুদুল হক', 'Md. Mahmudul Haque'],
        ini: ['মহ', 'MH'],
        title: ['সহকারী অধ্যাপক', 'Assistant Professor'],
        degree: ['এমএসসি (গণিত), রাজশাহী বিশ্ববিদ্যালয়', 'MSc (Mathematics), University of Rajshahi'],
        badges: [{ text: ['এমপিওভুক্ত', 'MPO-listed'] }],
      },
      {
        name: ['রিপন চন্দ্র সাহা', 'Ripon Chandra Saha'],
        ini: ['রসা', 'RC'],
        title: ['প্রভাষক', 'Lecturer'],
        degree: ['এমএসসি (গণিত), জগন্নাথ বিশ্ববিদ্যালয়', 'MSc (Mathematics), Jagannath University'],
        badges: [{ text: ['নন-এমপিও', 'Non-MPO'] }],
      },
    ],
  },
  {
    id: 'biology',
    short: ['জীববিজ্ঞান', 'Biology'],
    title: ['জীববিজ্ঞান বিভাগ', 'Department of Biology'],
    people: [
      {
        name: ['ফারহানা হক', 'Farhana Haque'],
        ini: ['ফহ', 'FH'],
        title: ['সহকারী অধ্যাপক ও বিভাগীয় প্রধান', 'Assistant Professor & Head'],
        degree: ['এমএসসি (উদ্ভিদবিজ্ঞান), ঢাকা বিশ্ববিদ্যালয়', 'MSc (Botany), University of Dhaka'],
        badges: [{ text: ['এমপিওভুক্ত', 'MPO-listed'] }],
      },
      {
        name: ['মোঃ সাইফুল ইসলাম', 'Md. Saiful Islam'],
        ini: ['সই', 'SI'],
        title: ['প্রভাষক', 'Lecturer'],
        degree: ['এমএসসি (প্রাণিবিজ্ঞান), জাহাঙ্গীরনগর বিশ্ববিদ্যালয়', 'MSc (Zoology), Jahangirnagar University'],
        badges: [{ text: ['নন-এমপিও', 'Non-MPO'] }],
      },
    ],
  },
  {
    id: 'economics',
    short: ['অর্থনীতি', 'Economics'],
    title: ['অর্থনীতি বিভাগ', 'Department of Economics'],
    people: [
      {
        name: ['মোঃ মোজাম্মেল হক', 'Md. Mozammel Haque'],
        ini: ['মোহ', 'MH'],
        title: ['সহযোগী অধ্যাপক ও বিভাগীয় প্রধান', 'Associate Professor & Head'],
        degree: ['এমএসএস (অর্থনীতি), ঢাকা বিশ্ববিদ্যালয়', 'MSS (Economics), University of Dhaka'],
        badges: [{ text: ['এমপিওভুক্ত', 'MPO-listed'] }],
      },
      {
        name: ['লায়লা আরজুমান্দ', 'Laila Arjumand'],
        ini: ['লআ', 'LA'],
        title: ['প্রভাষক', 'Lecturer'],
        degree: ['এমএসএস (অর্থনীতি), চট্টগ্রাম বিশ্ববিদ্যালয়', 'MSS (Economics), University of Chittagong'],
        badges: [{ text: ['নন-এমপিও', 'Non-MPO'] }],
      },
    ],
  },
  {
    id: 'political-science',
    short: ['রাষ্ট্রবিজ্ঞান', 'Political Science'],
    title: ['রাষ্ট্রবিজ্ঞান বিভাগ', 'Department of Political Science'],
    people: [
      {
        name: ['মোঃ রফিকুল ইসলাম', 'Md. Rafiqul Islam'],
        ini: ['রই', 'RI'],
        title: ['সহযোগী অধ্যাপক ও বিভাগীয় প্রধান', 'Associate Professor & Head'],
        degree: ['এমএসএস (রাষ্ট্রবিজ্ঞান), ঢাকা বিশ্ববিদ্যালয়', 'MSS (Political Science), University of Dhaka'],
        badges: [
          { text: ['এমপিওভুক্ত', 'MPO-listed'] },
          { text: ['অনিক কর্মকর্তা (জিআরএস)', 'GRS focal point'], red: true },
        ],
      },
      {
        name: ['শাহনাজ পারভীন', 'Shahnaz Parvin'],
        ini: ['শপা', 'SP'],
        title: ['সহকারী অধ্যাপক', 'Assistant Professor'],
        degree: ['এমএসএস (রাষ্ট্রবিজ্ঞান), রাজশাহী বিশ্ববিদ্যালয়', 'MSS (Political Science), University of Rajshahi'],
        badges: [{ text: ['এমপিওভুক্ত', 'MPO-listed'] }],
      },
      {
        name: ['মোঃ ইমরান হোসেন', 'Md. Imran Hossain'],
        ini: ['ইহো', 'IH'],
        title: ['প্রভাষক', 'Lecturer'],
        degree: ['এমএসএস (রাষ্ট্রবিজ্ঞান), জগন্নাথ বিশ্ববিদ্যালয়', 'MSS (Political Science), Jagannath University'],
        badges: [{ text: ['নন-এমপিও', 'Non-MPO'] }],
      },
    ],
  },
  {
    id: 'history',
    short: ['ইতিহাস ও দর্শন', 'History & Philosophy'],
    title: ['ইতিহাস ও দর্শন বিভাগ', 'Department of History & Philosophy'],
    people: [
      {
        name: ['নাসিমা বেগম', 'Nasima Begum'],
        ini: ['নবে', 'NB'],
        title: ['সহকারী অধ্যাপক ও বিভাগীয় প্রধান', 'Assistant Professor & Head'],
        degree: [
          'এমএ (ইসলামের ইতিহাস ও সংস্কৃতি), ঢাকা বিশ্ববিদ্যালয়',
          'MA (Islamic History & Culture), University of Dhaka',
        ],
        badges: [{ text: ['এমপিওভুক্ত', 'MPO-listed'] }],
      },
      {
        name: ['মোঃ আনোয়ার হোসেন', 'Md. Anwar Hossain'],
        ini: ['আহো', 'AH'],
        title: ['প্রভাষক', 'Lecturer'],
        degree: ['এমএ (দর্শন), রাজশাহী বিশ্ববিদ্যালয়', 'MA (Philosophy), University of Rajshahi'],
        badges: [{ text: ['নন-এমপিও', 'Non-MPO'] }],
      },
    ],
  },
  {
    id: 'accounting',
    short: ['হিসাববিজ্ঞান', 'Accounting'],
    title: ['হিসাববিজ্ঞান বিভাগ', 'Department of Accounting'],
    people: [
      {
        name: ['মোঃ নজরুল ইসলাম ভূঁইয়া', 'Md. Nazrul Islam Bhuiyan'],
        ini: ['নভূ', 'NI'],
        title: ['সহযোগী অধ্যাপক ও বিভাগীয় প্রধান', 'Associate Professor & Head'],
        degree: ['এমকম (হিসাববিজ্ঞান), ঢাকা বিশ্ববিদ্যালয়', 'MCom (Accounting), University of Dhaka'],
        badges: [{ text: ['এমপিওভুক্ত', 'MPO-listed'] }],
      },
      {
        name: ['সুমাইয়া আফরিন', 'Sumaiya Afrin'],
        ini: ['সুআ', 'SA'],
        title: ['সহকারী অধ্যাপক', 'Assistant Professor'],
        degree: ['এমবিএ (হিসাববিজ্ঞান), জগন্নাথ বিশ্ববিদ্যালয়', 'MBA (Accounting), Jagannath University'],
        badges: [{ text: ['এমপিওভুক্ত', 'MPO-listed'] }],
      },
      {
        name: ['মোঃ রাশেদুল কবির', 'Md. Rashedul Kabir'],
        ini: ['রক', 'RK'],
        title: ['প্রভাষক', 'Lecturer'],
        degree: ['এমবিএস (হিসাববিজ্ঞান), জাতীয় বিশ্ববিদ্যালয়', 'MBS (Accounting), National University'],
        badges: [{ text: ['নন-এমপিও', 'Non-MPO'] }],
      },
    ],
  },
  {
    id: 'management',
    short: ['ব্যবস্থাপনা', 'Management'],
    title: ['ব্যবস্থাপনা বিভাগ', 'Department of Management'],
    people: [
      {
        name: ['মাহবুবুর রহমান তালুকদার', 'Mahbubur Rahman Talukder'],
        ini: ['মতা', 'MR'],
        title: ['সহকারী অধ্যাপক ও বিভাগীয় প্রধান', 'Assistant Professor & Head'],
        degree: ['এমবিএ (ব্যবস্থাপনা), ঢাকা বিশ্ববিদ্যালয়', 'MBA (Management), University of Dhaka'],
        badges: [{ text: ['এমপিওভুক্ত', 'MPO-listed'] }],
      },
      {
        name: ['ইশরাত জাহান', 'Ishrat Jahan'],
        ini: ['ইজা', 'IJ'],
        title: ['প্রভাষক', 'Lecturer'],
        degree: ['এমবিএ (ফিন্যান্স), চট্টগ্রাম বিশ্ববিদ্যালয়', 'MBA (Finance), University of Chittagong'],
        badges: [{ text: ['নন-এমপিও', 'Non-MPO'] }],
      },
    ],
  },
];
