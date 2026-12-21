/* HSC subjects, codes and mark distribution by group (NCTB). A paper is
   [paper ('1' first, '2' second, 'S' single), subject code, CQ, MCQ, practical]; null = not applicable. */
export type Bi = [string, string];
export type Paper = [
  paper: '1' | '2' | 'S',
  code: string,
  cq: number | null,
  mcq: number | null,
  practical: number | null,
];
export interface SyllabusSubject {
  name: Bi;
  fourth?: boolean;
  papers: Paper[];
}
export interface SyllabusGroup {
  id: string;
  title: Bi;
  subjects: SyllabusSubject[];
}

export const SYLLABUS: SyllabusGroup[] = [
  {
    id: 'science',
    title: ['বিজ্ঞান বিভাগ', 'Science group'],
    subjects: [
      {
        name: ['বাংলা', 'Bangla'],
        papers: [
          ['1', '101', 70, 30, null],
          ['2', '102', 70, 30, null],
        ],
      },
      {
        name: ['ইংরেজি', 'English'],
        papers: [
          ['1', '107', 100, null, null],
          ['2', '108', 100, null, null],
        ],
      },
      { name: ['তথ্য ও যোগাযোগ প্রযুক্তি', 'Information & Communication Technology'], papers: [['S', '275', 50, 25, 25]] },
      {
        name: ['পদার্থবিজ্ঞান', 'Physics'],
        papers: [
          ['1', '174', 50, 25, 25],
          ['2', '175', 50, 25, 25],
        ],
      },
      {
        name: ['রসায়ন', 'Chemistry'],
        papers: [
          ['1', '176', 50, 25, 25],
          ['2', '177', 50, 25, 25],
        ],
      },
      {
        name: ['উচ্চতর গণিত', 'Higher Mathematics'],
        papers: [
          ['1', '265', 50, 25, 25],
          ['2', '266', 50, 25, 25],
        ],
      },
      {
        name: ['জীববিজ্ঞান', 'Biology'],
        fourth: true,
        papers: [
          ['1', '178', 50, 25, 25],
          ['2', '179', 50, 25, 25],
        ],
      },
    ],
  },
  {
    id: 'humanities',
    title: ['মানবিক বিভাগ', 'Humanities group'],
    subjects: [
      {
        name: ['বাংলা', 'Bangla'],
        papers: [
          ['1', '101', 70, 30, null],
          ['2', '102', 70, 30, null],
        ],
      },
      {
        name: ['ইংরেজি', 'English'],
        papers: [
          ['1', '107', 100, null, null],
          ['2', '108', 100, null, null],
        ],
      },
      { name: ['তথ্য ও যোগাযোগ প্রযুক্তি', 'Information & Communication Technology'], papers: [['S', '275', 50, 25, 25]] },
      {
        name: ['অর্থনীতি', 'Economics'],
        papers: [
          ['1', '109', 70, 30, null],
          ['2', '110', 70, 30, null],
        ],
      },
      {
        name: ['পৌরনীতি ও সুশাসন', 'Civics & Good Governance'],
        papers: [
          ['1', '269', 70, 30, null],
          ['2', '270', 70, 30, null],
        ],
      },
      {
        name: ['ইতিহাস', 'History'],
        papers: [
          ['1', '304', 70, 30, null],
          ['2', '305', 70, 30, null],
        ],
      },
      {
        name: ['যুক্তিবিদ্যা', 'Logic'],
        fourth: true,
        papers: [
          ['1', '121', 70, 30, null],
          ['2', '122', 70, 30, null],
        ],
      },
    ],
  },
  {
    id: 'business',
    title: ['ব্যবসায় শিক্ষা বিভাগ', 'Business Studies group'],
    subjects: [
      {
        name: ['বাংলা', 'Bangla'],
        papers: [
          ['1', '101', 70, 30, null],
          ['2', '102', 70, 30, null],
        ],
      },
      {
        name: ['ইংরেজি', 'English'],
        papers: [
          ['1', '107', 100, null, null],
          ['2', '108', 100, null, null],
        ],
      },
      { name: ['তথ্য ও যোগাযোগ প্রযুক্তি', 'Information & Communication Technology'], papers: [['S', '275', 50, 25, 25]] },
      {
        name: ['হিসাববিজ্ঞান', 'Accounting'],
        papers: [
          ['1', '253', 70, 30, null],
          ['2', '254', 70, 30, null],
        ],
      },
      {
        name: ['ব্যবসায় সংগঠন ও ব্যবস্থাপনা', 'Business Organisation & Management'],
        papers: [
          ['1', '277', 70, 30, null],
          ['2', '278', 70, 30, null],
        ],
      },
      {
        name: ['ফিন্যান্স, ব্যাংকিং ও বিমা', 'Finance, Banking & Insurance'],
        papers: [
          ['1', '292', 70, 30, null],
          ['2', '293', 70, 30, null],
        ],
      },
      {
        name: ['অর্থনীতি', 'Economics'],
        fourth: true,
        papers: [
          ['1', '109', 70, 30, null],
          ['2', '110', 70, 30, null],
        ],
      },
    ],
  },
];
