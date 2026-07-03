import { memo } from 'react';
import { useTranslation } from 'react-i18next';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { Award, Trophy } from 'lucide-react';

const getAwards = () => [
  {
    year: '2025',
    title: 'Best Multi-Specialty Hospital',
    issuer: 'National Healthcare Excellence Awards',
    highlight: true,
  },
  {
    year: '2024',
    title: 'Outstanding Patient Safety Record',
    issuer: 'Joint Commission International',
    highlight: false,
  },
  {
    year: '2024',
    title: 'Top Cardiac Care Center',
    issuer: 'American Heart Association',
    highlight: false,
  },
  {
    year: '2023',
    title: 'Innovation in Telemedicine',
    issuer: 'World Health Technology Summit',
    highlight: false,
  },
  {
    year: '2023',
    title: 'Best Employer in Healthcare',
    issuer: 'Great Place to Work Institute',
    highlight: false,
  },
  {
    year: '2022',
    title: 'Excellence in Oncology Research',
    issuer: 'International Cancer Consortium',
    highlight: false,
  },
];

const Awards = memo(() => {
  const { t } = useTranslation();
  const awards = getAwards();
  const { ref: headingRef, isVisible: headingVisible } = useScrollReveal();
  const { ref: gridRef, isVisible: gridVisible } = useScrollReveal({ threshold: 0.1 });

  return (
    <section id="awards" className="relative py-24 md:py-32 px-6 md:px-12 lg:px-16">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div
          ref={headingRef}
          className="text-center mb-16"
          style={{
            opacity: headingVisible ? 1 : 0,
            transform: headingVisible ? 'translateY(0)' : 'translateY(30px)',
            transition: 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
          }}
        >
          <span className="text-brand-gold font-body text-xs font-medium tracking-[0.3em] uppercase mb-4 block">
            {t('awards.subtitle', 'Recognition')}
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading italic text-white tracking-tight leading-[0.9] mb-4">
            Recognized for <span className="text-gradient-gold">Excellence</span>
          </h2>
          <p className="text-white/40 font-body font-light text-base max-w-xl mx-auto">
            Our commitment to quality has earned recognition from the world's most respected healthcare bodies.
          </p>
        </div>

        {/* Awards Grid */}
        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {awards.map((award, i) => (
            <div
              key={award.title}
              className={`rounded-2xl p-7 relative group transition-all duration-500 ${
                award.highlight
                  ? 'border border-brand-gold/20 bg-brand-gold/[0.03]'
                  : 'liquid-glass-card'
              }`}
              style={{
                opacity: gridVisible ? 1 : 0,
                transform: gridVisible ? 'translateY(0)' : 'translateY(30px)',
                transition: `all 0.7s cubic-bezier(0.4, 0, 0.2, 1) ${i * 100}ms`,
              }}
            >
              {award.highlight && (
                <div className="absolute top-4 right-4">
                  <Trophy className="w-5 h-5 text-brand-gold" />
                </div>
              )}

              <div className="flex items-center gap-3 mb-4">
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                    award.highlight
                      ? 'bg-brand-gold/15 border border-brand-gold/25'
                      : 'bg-white/5 border border-white/10'
                  }`}
                >
                  <Award
                    className={`w-4 h-4 ${award.highlight ? 'text-brand-gold' : 'text-white/50'}`}
                  />
                </div>
                <span
                  className={`font-body text-xs font-medium tracking-wider ${
                    award.highlight ? 'text-brand-gold' : 'text-white/30'
                  }`}
                >
                  {award.year}
                </span>
              </div>

              <h3
                className={`font-body font-semibold text-base mb-2 ${
                  award.highlight ? 'text-brand-gold-light' : 'text-white'
                }`}
              >
                {award.title}
              </h3>
              <p className="text-white/35 font-body font-light text-xs">{award.issuer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});

export default Awards;
