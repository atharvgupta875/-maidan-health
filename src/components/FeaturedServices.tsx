import { useTranslation } from 'react-i18next';
import { memo } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import {
  HeartPulse,
  Brain,
  Bone,
  Ribbon,
  Baby,
  Siren,
  ArrowRight,
} from 'lucide-react';

const getServices = () => [
  {
    id: 'cardiology',
    icon: HeartPulse,
    title: 'أمراض القلب', description: 'رعاية قلبية متقدمة مع مختبرات قسطرة حديثة وتشخيص غير جراحي.',
    color: 'text-red-400',
    bgColor: 'bg-red-400/10',
    borderColor: 'border-red-400/20',
  },
  {
    id: 'neurology',
    icon: Brain,
    title: 'طب الأعصاب', description: 'خدمات عصبية شاملة من التشخيص إلى التدخلات الجراحية المعقدة.',
    color: 'text-purple-400',
    bgColor: 'bg-purple-400/10',
    borderColor: 'border-purple-400/20',
  },
  {
    id: 'orthopedics',
    icon: Bone,
    title: 'جراحة العظام', description: 'استبدال المفاصل والطب الرياضي وجراحة العمود الفقري بأقل تدخل جراحي.',
    color: 'text-amber-400',
    bgColor: 'bg-amber-400/10',
    borderColor: 'border-amber-400/20',
  },
  {
    id: 'oncology',
    icon: Ribbon,
    title: 'طب الأورام', description: 'رعاية متعددة التخصصات لمرضى السرطان مع الطب الدقيق والعلاج المناعي.',
    color: 'text-pink-400',
    bgColor: 'bg-pink-400/10',
    borderColor: 'border-pink-400/20',
  },
  {
    id: 'pediatrics',
    icon: Baby,
    title: 'طب الأطفال', description: 'رعاية تتمحور حول الطفل من حديثي الولادة إلى طب المراهقين.',
    color: 'text-sky-400',
    bgColor: 'bg-sky-400/10',
    borderColor: 'border-sky-400/20',
  },
  {
    id: 'emergency',
    icon: Siren,
    title: 'Emergency Care',
    description:
      '24/7 trauma center with rapid response teams and helicopter emergency medical services.',
    color: 'text-brand-teal',
    bgColor: 'bg-brand-teal/10',
    borderColor: 'border-brand-teal/20',
  },
];

interface FeaturedServicesProps {
  onSelectService?: (serviceId: string) => void;
}

const FeaturedServices = memo(({ onSelectService }: FeaturedServicesProps) => {
  const { i18n } = useTranslation();
  const isAr = i18n.language === 'ar';
  const servicesList = getServices();
  const currentServices = isAr ? servicesList.map(s => ({...s, title: s.title, description: s.description})) : [
    {...servicesList[0], title: 'Cardiology', description: 'Advanced cardiac care with state-of-the-art catheterization labs and non-invasive diagnostics.'},
    {...servicesList[1], title: 'Neurology', description: 'Comprehensive neurological services from diagnostics to complex neurosurgical interventions.'},
    {...servicesList[2], title: 'Orthopedics', description: 'Joint replacements, sports medicine, and minimally invasive spine surgery by fellowship-trained surgeons.'},
    {...servicesList[3], title: 'Oncology', description: 'Multidisciplinary cancer care with precision medicine, immunotherapy, and dedicated tumor boards.'},
    {...servicesList[4], title: 'Pediatrics', description: 'Child-centered care from neonatology to adolescent medicine with dedicated pediatric ICUs.'},
    {...servicesList[5], title: 'Emergency', description: 'Level I Trauma Center offering rapid, life-saving care 24/7 for all critical conditions.'}
  ];
  const { ref: headingRef, isVisible: headingVisible } = useScrollReveal();
  const { ref: gridRef, isVisible: gridVisible } = useScrollReveal({ threshold: 0.1 });

  return (
    <section id="services" aria-labelledby="services-heading" className="relative py-24 md:py-32 px-6 md:px-12 lg:px-16">
      {/* Subtle background accent */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-20"
        style={{
          width: '800px',
          height: '800px',
          background: 'radial-gradient(circle, rgba(13,148,136,0.08) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-6xl mx-auto relative">
        {/* Heading */}
        <div ref={headingRef} className="text-center mb-16">
          <div
            className="reveal"
            style={{
              opacity: headingVisible ? 1 : 0,
              transform: headingVisible ? 'translateY(0)' : 'translateY(30px)',
              transition: 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
            }}
          >
            <span className="text-brand-teal font-body text-xs font-medium tracking-[0.3em] uppercase mb-4 block">
              Our Specialties
            </span>
            <h2 id="services-heading" className="text-4xl md:text-5xl lg:text-6xl font-heading italic text-white tracking-tight leading-[0.9] mb-4">
              Featured Services
            </h2>
            <p className="text-white/38 font-body font-light text-base max-w-xl mx-auto leading-[1.75]">
              World-class care across every discipline, powered by innovation and guided by compassion.
            </p>
          </div>
        </div>

        {/* Services Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
          role="list"
          aria-label="Medical services"
        >
          {currentServices.map((service, i) => (
            <article
              key={service.title}
              role="listitem"
              tabIndex={0}
              aria-label={`${service.title}: ${service.description}`}
              className="liquid-glass-card rounded-2xl p-7 group cursor-pointer hover-lift focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2 focus-visible:ring-offset-black"
              onClick={() => onSelectService?.(service.id)}
              onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onSelectService?.(service.id); } }}
              style={{
                opacity:    gridVisible ? 1 : 0,
                transform:  gridVisible ? 'translateY(0)' : 'translateY(30px)',
                transition: `opacity 0.7s cubic-bezier(0.4,0,0.2,1) ${i * 100}ms, transform 0.7s cubic-bezier(0.4,0,0.2,1) ${i * 100}ms`,
              }}
            >
              <div
                aria-hidden="true"
                className={`w-12 h-12 rounded-xl ${service.bgColor} border ${service.borderColor}
                           flex items-center justify-center mb-5
                           group-hover:scale-110 transition-all duration-350`}
              >
                <service.icon className={`w-5 h-5 ${service.color}`} />
              </div>
              <h3 className="text-white/90 font-body font-semibold text-lg mb-2.5 group-hover:text-white transition-colors duration-300">
                {service.title}
              </h3>
              <p className="text-white/38 font-body font-light text-sm leading-[1.75] mb-5">
                {service.description}
              </p>
              <span className="inline-flex items-center gap-1.5 text-brand-teal font-body text-xs font-medium group-hover:gap-3 transition-all duration-300" aria-hidden="true">
                Learn More
                <ArrowRight className="w-3.5 h-3.5" aria-hidden />
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
});

FeaturedServices.displayName = 'FeaturedServices';
export default FeaturedServices;
