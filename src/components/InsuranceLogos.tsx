import { memo } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const insurers = [
  'Aetna', 'Blue Cross Blue Shield', 'Cigna', 'UnitedHealthcare',
  'Humana', 'Kaiser Permanente', 'Anthem', 'Centene',
  'Molina Healthcare', 'WellCare', 'MetLife', 'Guardian',
  'Prudential', 'Allianz', 'AXA', 'Zurich',
];

// Duplicate for seamless loop
const row1 = [...insurers, ...insurers];
const row2 = [...[...insurers].reverse(), ...[...insurers].reverse()];

const InsuranceLogos = memo(() => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section
      aria-labelledby="insurance-heading"
      className="relative py-20 md:py-28 overflow-hidden"
    >
      <div className="section-divider max-w-6xl mx-auto mb-20 px-6" aria-hidden="true" />

      {/* Heading */}
      <div
        ref={ref}
        className="text-center mb-12 px-6"
        style={{
          opacity:    isVisible ? 1 : 0,
          transform:  isVisible ? 'translateY(0)' : 'translateY(24px)',
          transition: 'opacity 0.8s cubic-bezier(0.4,0,0.2,1), transform 0.8s cubic-bezier(0.4,0,0.2,1)',
        }}
      >
        <span className="text-white/28 font-body text-xs font-medium tracking-[0.3em] uppercase mb-3 block">
          Insurance Partners
        </span>
        <h2
          id="insurance-heading"
          className="text-3xl md:text-4xl font-heading italic text-white tracking-tight"
        >
          Trusted by Leading Insurers
        </h2>
        <p className="text-white/28 font-body font-light text-sm mt-3 max-w-md mx-auto">
          We work with all major insurance providers so you can focus on your health.
        </p>
      </div>

      {/* Marquee Row 1 */}
      <div className="relative mb-3.5" aria-hidden="true">
        <div className="absolute left-0 top-0 bottom-0 w-24 md:w-40 z-10 pointer-events-none bg-gradient-to-r from-black to-transparent" />
        <div className="absolute right-0 top-0 bottom-0 w-24 md:w-40 z-10 pointer-events-none bg-gradient-to-l from-black to-transparent" />

        <div className="marquee-track" style={{ animationDuration: '40s' }}>
          {row1.map((name, i) => (
            <div key={`r1-${i}`} className="flex-shrink-0 mx-2.5">
              <div
                className="px-5 py-2.5 rounded-full border border-white/[0.05] bg-white/[0.02]
                           hover:bg-white/[0.05] hover:border-white/[0.10] transition-all duration-300 cursor-default"
              >
                <span className="text-white/28 hover:text-white/55 font-body text-sm font-light whitespace-nowrap transition-colors duration-300">
                  {name}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Marquee Row 2 — reverse */}
      <div className="relative" aria-hidden="true">
        <div className="absolute left-0 top-0 bottom-0 w-24 md:w-40 z-10 pointer-events-none bg-gradient-to-r from-black to-transparent" />
        <div className="absolute right-0 top-0 bottom-0 w-24 md:w-40 z-10 pointer-events-none bg-gradient-to-l from-black to-transparent" />

        <div
          className="marquee-track"
          style={{ animationDirection: 'reverse', animationDuration: '52s' }}
        >
          {row2.map((name, i) => (
            <div key={`r2-${i}`} className="flex-shrink-0 mx-2.5">
              <div
                className="px-5 py-2.5 rounded-full border border-white/[0.05] bg-white/[0.02]
                           hover:bg-white/[0.05] hover:border-white/[0.10] transition-all duration-300 cursor-default"
              >
                <span className="text-white/22 hover:text-white/50 font-body text-sm font-light whitespace-nowrap transition-colors duration-300">
                  {name}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Hidden accessible list for screen readers */}
      <ul className="sr-only" aria-label="Accepted insurance providers">
        {insurers.map(name => (
          <li key={name}>{name}</li>
        ))}
      </ul>
    </section>
  );
});

InsuranceLogos.displayName = 'InsuranceLogos';
export default InsuranceLogos;
