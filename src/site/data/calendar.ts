/* Academic calendar 2026-27, July to June (prototype). An event is [day, text, kind]; the day is
   Latin digits (shown in Bangla digits too) or a [Bangla, English] pair when it has words. */
export type Bi = [string, string];
export type Kind = 'Holiday' | 'Exam' | 'Event' | 'Academic';
export type CalEvent = [day: string | Bi, text: Bi, kind: Kind];
export interface Month {
  title: Bi;
  events: CalEvent[];
}

export const KINDS: Record<Kind, string> = { Holiday: 'ছুটি', Exam: 'পরীক্ষা', Event: 'অনুষ্ঠান', Academic: 'একাডেমিক' };

export const CALENDAR: Month[] = [
  {
    title: ['জুলাই ২০২৬', 'July 2026'],
    events: [
      ['1', ['দ্বাদশ শ্রেণির ক্লাস পুনরায় শুরু; নতুন অর্থবছর', 'Class XII classes resume; new financial year'], 'Academic'],
      ['8', ['একাদশ শ্রেণিতে ভর্তি, ১ম মেধাতালিকা', 'Class XI admission, 1st merit list'], 'Academic'],
      ['22', ['একাদশ শ্রেণিতে ভর্তি, ২য় মেধাতালিকা', 'Class XI admission, 2nd merit list'], 'Academic'],
      ['30', ['একাদশ শ্রেণির ক্লাস শুরু', 'Class XI classes begin'], 'Academic'],
    ],
  },
  {
    title: ['আগস্ট ২০২৬', 'August 2026'],
    events: [
      ['3', ['নবীন শিক্ষার্থীদের বরণ উৎসব', 'Freshers’ reception'], 'Event'],
      ['26', ['ঈদে মিলাদুন্নবী (সা.) (চাঁদ দেখা সাপেক্ষে)', 'Eid-e-Milad-un-Nabi (subject to moon sighting)'], 'Holiday'],
    ],
  },
  {
    title: ['সেপ্টেম্বর ২০২৬', 'September 2026'],
    events: [
      ['4', ['শুভ জন্মাষ্টমী', 'Janmashtami'], 'Holiday'],
      [
        ['২০ – ৫ অক্টো', '20 – 5 Oct'],
        ['অর্ধবার্ষিক পরীক্ষা (একাদশ ও দ্বাদশ)', 'Half-yearly exam (Classes XI and XII)'],
        'Exam',
      ],
    ],
  },
  {
    title: ['অক্টোবর ২০২৬', 'October 2026'],
    events: [
      ['18 – 21', ['শারদীয় দুর্গাপূজা (বিজয়া দশমী ২০ অক্টোবর)', 'Durga Puja (Bijoya Dashami 20 October)'], 'Holiday'],
      ['22', ['বিজ্ঞান মেলা ২০২৬', 'Science fair 2026'], 'Event'],
    ],
  },
  {
    title: ['নভেম্বর ২০২৬', 'November 2026'],
    events: [
      ['1', ['দ্বিতীয় সেমিস্টার ও নতুন ক্লাস রুটিন শুরু', 'Second term and new class routine begin'], 'Academic'],
      ['12', ['অর্ধবার্ষিক পরীক্ষার ফলাফল প্রকাশ', 'Half-yearly results published'], 'Exam'],
      ['12 – 19', ['এইচএসসি ২০২৭ ফরম পূরণ', 'HSC 2027 form fill-up'], 'Academic'],
    ],
  },
  {
    title: ['ডিসেম্বর ২০২৬', 'December 2026'],
    events: [
      ['14', ['শহীদ বুদ্ধিজীবী দিবস (আলোচনা সভা)', 'Martyred Intellectuals Day (discussion)'], 'Event'],
      ['16', ['মহান বিজয় দিবস', 'Victory Day'], 'Holiday'],
      [['২০ – ৭ জানু', '20 – 7 Jan'], ['এইচএসসি টেস্ট পরীক্ষা ২০২৭ (দ্বাদশ)', 'HSC test exam 2027 (Class XII)'], 'Exam'],
      ['24 – 31', ['শীতকালীন অবকাশ (একাদশ শ্রেণি)', 'Winter vacation (Class XI)'], 'Holiday'],
      ['25', ['যিশুখ্রিস্টের জন্মদিন (বড়দিন)', 'Christmas Day'], 'Holiday'],
    ],
  },
  {
    title: ['জানুয়ারি ২০২৭', 'January 2027'],
    events: [
      ['3', ['একাদশ শ্রেণির ক্লাস পুনরায় শুরু', 'Class XI classes resume'], 'Academic'],
      ['12 – 13', ['বার্ষিক ক্রীড়া প্রতিযোগিতা ২০২৬', 'Annual sports competition 2026'], 'Event'],
      ['20', ['টেস্ট পরীক্ষার ফলাফল প্রকাশ', 'Test exam results published'], 'Exam'],
      ['25', ['শবে বরাত (চাঁদ দেখা সাপেক্ষে)', 'Shab-e-Barat (subject to moon sighting)'], 'Holiday'],
    ],
  },
  {
    title: ['ফেব্রুয়ারি ২০২৭', 'February 2027'],
    events: [
      [
        '8',
        [
          'রমজান শুরু; ক্লাসের সময় সংক্ষিপ্ত (চাঁদ দেখা সাপেক্ষে)',
          'Ramadan begins; shorter class hours (subject to moon sighting)',
        ],
        'Academic',
      ],
      ['21', ['শহীদ দিবস ও আন্তর্জাতিক মাতৃভাষা দিবস', 'Shaheed Day and International Mother Language Day'], 'Holiday'],
    ],
  },
  {
    title: ['মার্চ ২০২৭', 'March 2027'],
    events: [
      [
        '7 – 14',
        [
          'ঈদুল ফিতরের ছুটি (ঈদ আনুমানিক ১০ মার্চ) (চাঁদ দেখা সাপেক্ষে)',
          'Eid-ul-Fitr vacation (Eid about 10 March) (subject to moon sighting)',
        ],
        'Holiday',
      ],
      ['26', ['স্বাধীনতা ও জাতীয় দিবস', 'Independence and National Day'], 'Holiday'],
    ],
  },
  {
    title: ['এপ্রিল ২০২৭', 'April 2027'],
    events: [
      ['14', ['বাংলা নববর্ষ (পহেলা বৈশাখ)', 'Bangla New Year (Pohela Boishakh)'], 'Holiday'],
      [
        ['২২ – ৩১ মে', '22 – 31 May'],
        [
          'এইচএসসি পরীক্ষা ২০২৭ (সম্ভাব্য, ঢাকা বোর্ডের সময়সূচি অনুযায়ী)',
          'HSC exam 2027 (tentative, as scheduled by Dhaka Board)',
        ],
        'Exam',
      ],
    ],
  },
  {
    title: ['মে ২০২৭', 'May 2027'],
    events: [
      ['1', ['মে দিবস', 'May Day'], 'Holiday'],
      [
        '14 – 20',
        [
          'ঈদুল আজহার ছুটি (ঈদ আনুমানিক ১৭ মে) (চাঁদ দেখা সাপেক্ষে)',
          'Eid-ul-Adha vacation (Eid about 17 May) (subject to moon sighting)',
        ],
        'Holiday',
      ],
      ['20', ['বুদ্ধপূর্ণিমা', 'Buddha Purnima'], 'Holiday'],
    ],
  },
  {
    title: ['জুন ২০২৭', 'June 2027'],
    events: [
      ['6 – 17', ['একাদশ শ্রেণির বার্ষিক পরীক্ষা', 'Class XI year-final exam'], 'Exam'],
      ['15', ['পবিত্র আশুরা (চাঁদ দেখা সাপেক্ষে)', 'Ashura (subject to moon sighting)'], 'Holiday'],
      ['30', ['শিক্ষাবর্ষ ও অর্থবছর শেষ', 'End of academic and financial year'], 'Academic'],
    ],
  },
];
