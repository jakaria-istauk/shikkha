/* Every page of the public site: id, path, Bangla and English name, menu group.
   extra 1: footer and sitemap only; extra 2: not listed anywhere. */
export type Group = 'about' | 'academic' | 'gov';

export interface PageInfo { id: string; path: string; bn: string; en: string; grp: Group | ''; extra: 0 | 1 | 2 }

const P = (id: string, bn: string, en: string, grp: Group | '' = '', extra: 0 | 1 | 2 = 0): PageInfo =>
  ({ id, path: id === 'home' ? '/' : '/' + id, bn, en, grp, extra });

export const PAGES: PageInfo[] = [
  P('home', 'প্রথম পাতা', 'Home'),
  P('history', 'ইতিহাস', 'History', 'about'),
  P('principal', 'অধ্যক্ষের বাণী', 'Principal\'s message', 'about'),
  P('governing-body', 'গভর্নিং বডি', 'Governing body', 'about'),
  P('former-principals', 'সাবেক অধ্যক্ষগণ', 'Former principals', 'about'),
  P('infrastructure', 'অবকাঠামো', 'Infrastructure', 'about'),
  P('departments', 'বিভাগ ও প্রোগ্রাম', 'Departments & programs', 'academic'),
  P('teachers', 'শিক্ষকমণ্ডলী', 'Teachers', 'academic'),
  P('staff', 'কর্মকর্তা-কর্মচারী', 'Office staff', 'academic'),
  P('routine', 'ক্লাস রুটিন', 'Class routine', 'academic'),
  P('calendar', 'একাডেমিক ক্যালেন্ডার', 'Academic calendar', 'academic'),
  P('syllabus', 'সিলেবাস', 'Syllabus', 'academic'),
  P('admission', 'ভর্তি', 'Admission'),
  P('notices', 'নোটিশ', 'Notices'),
  P('results', 'ফলাফল', 'Results'),
  P('citizen-charter', 'সেবা প্রদান প্রতিশ্রুতি', 'Citizen charter', 'gov'),
  P('rti', 'তথ্য অধিকার', 'Right to information', 'gov'),
  P('grs', 'অভিযোগ প্রতিকার (জিআরএস)', 'Grievance redress (GRS)', 'gov'),
  P('apa', 'বার্ষিক কর্মসম্পাদন চুক্তি', 'Annual performance agreement', 'gov'),
  P('integrity', 'শুদ্ধাচার কৌশল', 'Integrity strategy', 'gov'),
  P('gallery', 'গ্যালারি', 'Gallery'),
  P('contact', 'যোগাযোগ', 'Contact'),
  P('fees', 'ফি পরিশোধ', 'Fee payment', '', 1),
  P('downloads', 'ফরম ডাউনলোড', 'Download forms', '', 1),
  P('accessibility', 'অ্যাক্সেসিবিলিটি বিবৃতি', 'Accessibility statement', '', 1),
  P('privacy', 'গোপনীয়তা নীতি', 'Privacy policy', '', 1),
  P('sitemap', 'সাইটম্যাপ', 'Sitemap', '', 1),
  P('feedback', 'মতামত', 'Feedback', '', 1),
  P('search', 'অনুসন্ধান', 'Search', '', 1),
  { ...P('notice', 'নোটিশ', 'Notice', '', 2), path: '/notices/:id' },
];

export const BY: Record<string, PageInfo> = Object.fromEntries(PAGES.map((p) => [p.id, p]));
export const GROUPS: Record<Group, [string, string]> = { about: ['কলেজ সম্পর্কে', 'About'], academic: ['একাডেমিক', 'Academic'], gov: ['সুশাসন', 'Governance'] };
export const MENU = ['home', 'about', 'academic', 'admission', 'notices', 'results', 'gov', 'gallery', 'contact'] as const;
export const FOOT: [string, string, string[]][] = [
  ['দ্রুত লিংক', 'Quick links', ['admission', 'notices', 'results', 'calendar', 'fees', 'downloads']],
  ['সুশাসন', 'Governance', ['citizen-charter', 'rti', 'grs', 'apa', 'integrity']],
  ['সাইট', 'Site', ['contact', 'accessibility', 'privacy', 'sitemap', 'feedback']],
];
export const COLLEGE = { bn: 'শিক্ষা মডেল কলেজ', en: 'Shikkha Model College' };
/** a page outside the menu that sits under another page in the breadcrumb */
export const PARENT: Record<string, string> = { notice: 'notices' };
