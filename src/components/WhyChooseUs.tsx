import { useTranslation } from 'react-i18next';
import { memo } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { Cpu, HeartHandshake, ShieldCheck, FlaskConical, ArrowUpRight } from 'lucide-react';

const getFeatures = (t: any) => [
  {
    icon: Cpu,
    title: t('whyChooseUs.f1Title', 'Advanced Technology'), description: t('whyChooseUs.f1Desc', 'Robotic surgery suites, AI-assisted diagnostics, and the region\'s only proton therapy center deliver precision outcomes.'),
  },
  {
    icon: HeartHandshake,
    title: t('whyChooseUs.f2Title', 'Patient-First Approach'), description: t('whyChooseUs.f2Desc', 'Personalized care plans, dedicated patient navigators, and transparent communication at every step of your journey.'),
  },
  {
    icon: ShieldCheck,
    title: t('whyChooseUs.f3Title', '24/7 Emergency Care'), description: t('whyChooseUs.f3Desc', 'Level I trauma center with under-10-minute response times, helicopter EMS, and on-call specialists around the clock.'),
  },
  {
    icon: FlaskConical,
    title: t('whyChooseUs.f4Title', 'Research & Innovation'), description: t('whyChooseUs.f4Desc', 'Active clinical trials, an in-house genomics lab, and partnerships with leading research institutions worldwide.'),
  },
];

const getBadges = (t: any) => [t('whyChooseUs.badge1', 'JCI Accredited'), t('whyChooseUs.badge2', 'NABH Certified'), t('whyChooseUs.badge3', 'ISO 9001:2015')];

const WhyChooseUs = memo(() => {
  const { t } = useTranslation();
  const features = getFeatures(t);
  const badges = getBadges(t);
  const { ref: leftRef,  isVisible: leftVisible  } = useScrollReveal();
  const { ref: rightRef, isVisible: rightVisible } = useScrollReveal();

  return (
    <section
      id="why-us"
      aria-labelledby="why-us-heading"
      className="relative py-24 md:py-32 px-6 md:px-12 lg:px-16"
    >
      <div className="section-divider max-w-6xl mx-auto mb-24" aria-hidden="true" />

      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* ── Left: Copy ── */}
          <div
            ref={leftRef}
            style={{
              opacity:    leftVisible ? 1 : 0,
              transform:  leftVisible ? 'translateX(0)' : 'translateX(-40px)',
              transition: 'opacity 0.85s cubic-bezier(0.4,0,0.2,1), transform 0.85s cubic-bezier(0.4,0,0.2,1)',
            }}
          >
            <span className="text-brand-teal font-body text-xs font-medium tracking-[0.3em] uppercase mb-4 block">
              {t('whyChooseUs.subtitle', 'Why Maidan Health')}
            </span>
            <h2
              id="why-us-heading"
              className="text-4xl md:text-5xl font-heading italic text-white tracking-tight leading-[0.9] mb-6"
            >
              Setting the Gold
              <br />
              <span className="text-gradient-gold">Standard in Care</span>
            </h2>
            <p className="text-white/40 font-body font-light text-base leading-[1.8] mb-8">
              We combine cutting-edge medical technology with a deeply human approach to healing.
              Every decision we make is guided by a single principle: what's best for the patient.
            </p>

            {/* Accreditation badges */}
            <div className="flex items-center gap-3 flex-wrap mb-8" role="list" aria-label="Accreditations">
              {badges.map((badge) => (
                <span
                  key={badge}
                  role="listitem"
                  className="inline-flex items-center px-4 py-2 rounded-full border border-brand-gold/20
                             bg-brand-gold/5 text-brand-gold font-body text-xs font-medium
                             hover:bg-brand-gold/10 hover:border-brand-gold/30 transition-all duration-300"
                >
                  {badge}
                </span>
              ))}
            </div>

            {/* Learn more link */}
            <a
              href="#why-us"
              className="inline-flex items-center gap-2 text-brand-teal font-body text-sm font-medium
                         hover:gap-3 transition-all duration-300 group"
              aria-label="Learn more about Maidan Health"
            >
              Learn More About Us
              <ArrowUpRight
                className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300"
                aria-hidden
              />
            </a>
          </div>

          {/* ── Right: Feature cards ── */}
          <div ref={rightRef} className="space-y-4">
            {features.map((feature, i) => (
              <article
                key={feature.title}
                aria-label={feature.title}
                className="liquid-glass-card rounded-2xl p-6 flex gap-5 items-start group"
                style={{
                  opacity:    rightVisible ? 1 : 0,
                  transform:  rightVisible ? 'translateX(0)' : 'translateX(40px)',
                  transition: `opacity 0.7s cubic-bezier(0.4,0,0.2,1) ${i * 110}ms,
                               transform 0.7s cubic-bezier(0.4,0,0.2,1) ${i * 110}ms`,
                }}
              >
                <div
                  className="w-11 h-11 rounded-xl bg-brand-teal/10 border border-brand-teal/20
                             flex items-center justify-center flex-shrink-0
                             group-hover:bg-brand-teal/20 group-hover:border-brand-teal/30
                             group-hover:scale-110 transition-all duration-350"
                  aria-hidden="true"
                >
                  <feature.icon className="w-5 h-5 text-brand-teal" />
                </div>
                <div>
                  <h3 className="text-white font-body font-semibold text-base mb-1.5
                                 group-hover:text-brand-teal-light transition-colors duration-300">
                    {feature.title}
                  </h3>
                  <p className="text-white/40 font-body font-light text-sm leading-[1.75]">
                    {feature.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
});

WhyChooseUs.displayName = 'WhyChooseUs';
export default WhyChooseUs;
