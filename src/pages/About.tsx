import WhyChooseUs from '../components/WhyChooseUs';
import TrustStats from '../components/TrustStats';
import BranchExperience from '../components/BranchExperience';
import { useTranslation } from 'react-i18next';

export default function About() {
  const { t } = useTranslation();
  return (
    <div className="pt-24 min-h-screen">
      <div className="text-center mb-16 px-6">
        <h1 className="text-5xl md:text-6xl font-heading italic text-white tracking-tight">{t('pages.aboutTitle')}</h1>
        <p className="text-white/50 mt-4 max-w-2xl mx-auto font-body leading-relaxed">
          {t('pages.aboutDesc')}
        </p>
      </div>
      <TrustStats />
      <WhyChooseUs />
      <BranchExperience />
    </div>
  );
}
