import PatientReviews from '../components/PatientReviews';
import { useTranslation } from 'react-i18next';

export default function Reviews() {
  const { t } = useTranslation();
  return (
    <div className="pt-24 pb-24 min-h-screen">
      <div className="text-center mb-12 px-6">
        <h1 className="text-5xl md:text-6xl font-heading italic text-white tracking-tight">{t('pages.reviewsTitle')}</h1>
        <p className="text-white/50 mt-4 max-w-xl mx-auto font-body leading-relaxed">
          {t('pages.reviewsDesc')}
        </p>
      </div>
      <PatientReviews />
    </div>
  );
}
