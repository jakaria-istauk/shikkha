import { T, useLang } from '../../i18n/lang';
import { Page } from '../components/Page';
import { asset } from '../../shared/base';

export default function DownloadsPage() {
  const { t } = useLang();
  return (
    <Page
      id="downloads"
      description="শিক্ষা মডেল কলেজের ভর্তি, প্রশংসাপত্র, টিসি, ছুটি, বেতন মওকুফ, তথ্য অধিকার ও অভিযোগ ফরম ডাউনলোড (প্রোটোটাইপ)"
      lead={
        <p className="lead">
          {t(
            'ফরম প্রিন্ট করে হাতে পূরণ করুন এবং কলেজ অফিসে জমা দিন। সব ফরম বিনামূল্যে; কোনো ফি থাকলে তা হিসাব শাখায় পরিশোধ করতে হয়।',
            'Print the form, fill it in by hand and submit it at the college office. All forms are free; fees, where any, are paid at the accounts office.',
          )}
        </p>
      }
    >
      <div className="callout warn" role="note">
        {t(
          'নমুনা ফরম: পিডিএফগুলোর ভেতরের লেখা ইংরেজিতে এবং প্রোটোটাইপ হিসেবে চিহ্নিত।',
          'Sample forms: the text inside the PDFs is in English and marked as a prototype.',
        )}
      </div>
      <section aria-labelledby="h-acad">
        <h2 id="h-acad" className="sec-h">
          {t('ভর্তি ও একাডেমিক', 'Admission and academic')}
        </h2>
        <ul className="files card">
          <li>
            <div>
              <a href={asset("/files/forms/admission-form-xi.pdf")}>
                {t('একাদশ শ্রেণির ভর্তি ফরম, ২০২৬-২৭', 'Class XI admission form, 2026-27')}
              </a>
              <div className="meta">
                <span>{t('পিডিএফ · ৪.৩ কেবি · ১ জুলাই ২০২৬', 'PDF · 4.3 KB · 1 July 2026')}</span>
              </div>
            </div>
            <a
              className="btn btn-outline"
              href={asset("/files/forms/admission-form-xi.pdf")}
              download
              aria-label={t('ডাউনলোড: একাদশ শ্রেণির ভর্তি ফরম', 'Download: Class XI admission form')}
            >
              {t('ডাউনলোড', 'Download')}
            </a>
          </li>
          <li>
            <div>
              <a href={asset("/files/forms/testimonial-application.pdf")}>
                {t('প্রশংসাপত্রের আবেদন', 'Application for testimonial')}
              </a>
              <div className="meta">
                <span>{t('পিডিএফ · ২.৯ কেবি · ১৫ জানুয়ারি ২০২৬', 'PDF · 2.9 KB · 15 January 2026')}</span>
              </div>
            </div>
            <a
              className="btn btn-outline"
              href={asset("/files/forms/testimonial-application.pdf")}
              download
              aria-label={t('ডাউনলোড: প্রশংসাপত্রের আবেদন', 'Download: Application for testimonial')}
            >
              {t('ডাউনলোড', 'Download')}
            </a>
          </li>
          <li>
            <div>
              <a href={asset("/files/forms/tc-application.pdf")}>
                {t('ছাড়পত্রের (টিসি) আবেদন', 'Application for transfer certificate (TC)')}
              </a>
              <div className="meta">
                <span>{t('পিডিএফ · ৩.০ কেবি · ১৫ জানুয়ারি ২০২৬', 'PDF · 3.0 KB · 15 January 2026')}</span>
              </div>
            </div>
            <a
              className="btn btn-outline"
              href={asset("/files/forms/tc-application.pdf")}
              download
              aria-label={t('ডাউনলোড: ছাড়পত্রের আবেদন', 'Download: Application for transfer certificate')}
            >
              {t('ডাউনলোড', 'Download')}
            </a>
          </li>
          <li>
            <div>
              <a href={asset("/files/forms/leave-application.pdf")}>{t('শিক্ষার্থীর ছুটির আবেদন', 'Student leave application')}</a>
              <div className="meta">
                <span>{t('পিডিএফ · ২.৪ কেবি · ১৫ জানুয়ারি ২০২৬', 'PDF · 2.4 KB · 15 January 2026')}</span>
              </div>
            </div>
            <a
              className="btn btn-outline"
              href={asset("/files/forms/leave-application.pdf")}
              download
              aria-label={t('ডাউনলোড: শিক্ষার্থীর ছুটির আবেদন', 'Download: Student leave application')}
            >
              {t('ডাউনলোড', 'Download')}
            </a>
          </li>
          <li>
            <div>
              <a href={asset("/files/forms/fee-waiver-application.pdf")}>
                {t('বেতন মওকুফের আবেদন', 'Application for tuition fee waiver')}
              </a>
              <div className="meta">
                <span>{t('পিডিএফ · ২.৯ কেবি · ১ জুলাই ২০২৬', 'PDF · 2.9 KB · 1 July 2026')}</span>
              </div>
            </div>
            <a
              className="btn btn-outline"
              href={asset("/files/forms/fee-waiver-application.pdf")}
              download
              aria-label={t('ডাউনলোড: বেতন মওকুফের আবেদন', 'Download: Application for tuition fee waiver')}
            >
              {t('ডাউনলোড', 'Download')}
            </a>
          </li>
        </ul>
      </section>
      <section aria-labelledby="h-gov">
        <h2 id="h-gov" className="sec-h">
          {t('তথ্য অধিকার ও অভিযোগ', 'Right to information and grievance')}
        </h2>
        <ul className="files card">
          <li>
            <div>
              <a href={asset("/files/forms/rti-application-form-ka.pdf")}>
                {t('তথ্য প্রাপ্তির আবেদন (তথ্য অধিকার ফরম “ক”)', 'Application for information (RTI Form “Ka”)')}
              </a>
              <div className="meta">
                <span>{t('পিডিএফ · ৩.২ কেবি · ১ মার্চ ২০২৬', 'PDF · 3.2 KB · 1 March 2026')}</span>
              </div>
            </div>
            <a
              className="btn btn-outline"
              href={asset("/files/forms/rti-application-form-ka.pdf")}
              download
              aria-label={t('ডাউনলোড: তথ্য প্রাপ্তির আবেদন ফরম ক', 'Download: RTI Form Ka')}
            >
              {t('ডাউনলোড', 'Download')}
            </a>
          </li>
          <li>
            <div>
              <a href={asset("/files/forms/rti-appeal-form-kha.pdf")}>
                {t('আপিল আবেদন (তথ্য অধিকার ফরম “খ”)', 'RTI appeal application (Form “Kha”)')}
              </a>
              <div className="meta">
                <span>{t('পিডিএফ · ২.৯ কেবি · ১ মার্চ ২০২৬', 'PDF · 2.9 KB · 1 March 2026')}</span>
              </div>
            </div>
            <a
              className="btn btn-outline"
              href={asset("/files/forms/rti-appeal-form-kha.pdf")}
              download
              aria-label={t('ডাউনলোড: আপিল আবেদন ফরম খ', 'Download: RTI appeal Form Kha')}
            >
              {t('ডাউনলোড', 'Download')}
            </a>
          </li>
          <li>
            <div>
              <a href={asset("/files/forms/grs-complaint-form.pdf")}>
                {t('অভিযোগ ফরম (জিআরএস)', 'Grievance / complaint form (GRS)')}
              </a>
              <div className="meta">
                <span>{t('পিডিএফ · ৩.০ কেবি · ১ মার্চ ২০২৬', 'PDF · 3.0 KB · 1 March 2026')}</span>
              </div>
            </div>
            <a
              className="btn btn-outline"
              href={asset("/files/forms/grs-complaint-form.pdf")}
              download
              aria-label={t('ডাউনলোড: অভিযোগ ফরম', 'Download: Grievance complaint form')}
            >
              {t('ডাউনলোড', 'Download')}
            </a>
          </li>
        </ul>
      </section>
      <section className="prose" aria-labelledby="h-elsewhere">
        <h2 id="h-elsewhere">{t('অন্যান্য দপ্তরের ফরম', 'Forms from other offices')}</h2>
        <ul>
          <li>
            <T
              en={
                <>
                  {'HSC registration and form fill-up: '}
                  <a href="https://dhakaeducationboard.gov.bd">Dhaka Education Board</a>
                </>
              }
            >
              {'এইচএসসি রেজিস্ট্রেশন ও ফরম পূরণ: '}
              <a href="https://dhakaeducationboard.gov.bd">ঢাকা শিক্ষা বোর্ড</a>
            </T>
          </li>
          <li>
            <T
              en={
                <>
                  {'Degree and honours forms: '}
                  <a href="https://www.nu.ac.bd">National University</a>
                </>
              }
            >
              {'ডিগ্রি ও অনার্সের ফরম: '}
              <a href="https://www.nu.ac.bd">জাতীয় বিশ্ববিদ্যালয়</a>
            </T>
          </li>
          <li>
            <T
              en={
                <>
                  {'Online complaint: '}
                  <a href="https://www.grs.gov.bd">grs.gov.bd</a>
                </>
              }
            >
              {'অনলাইনে অভিযোগ: '}
              <a href="https://www.grs.gov.bd">grs.gov.bd</a>
            </T>
          </li>
        </ul>
        <p>
          {t(
            'বড় অক্ষরে বা অন্য ফরম্যাটে ফরম দরকার? ফোন করুন ০১৭০০-০০০১১১ অথবা লিখুন info@shikkhacollege.edu.bd-এ।',
            'Need a form in large print or another format? Call 01700-000111 or write to info@shikkhacollege.edu.bd.',
          )}
        </p>
      </section>
    </Page>
  );
}
