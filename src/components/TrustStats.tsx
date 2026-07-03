import { memo } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { useCountUp } from '../hooks/useCountUp';
import { Users, MapPin, Clock, Heart } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const getStats = (t: any) => [
  { icon: Users,  value: 70,     suffix: '+', label: t('trustStats.label1', 'Specialists'), description: t('trustStats.desc1', 'Board-certified physicians') },
  { icon: MapPin, value: 7,      suffix: '',  label: t('trustStats.label2', 'Branches'),    description: t('trustStats.desc2', 'Across the region') },
  { icon: Clock,  value: 35,     suffix: '+', label: t('trustStats.label3', 'Years'),       description: t('trustStats.desc3', 'Of medical excellence') },
  { icon: Heart,  value: 100000, suffix: '+', label: t('trustStats.label4', 'Patients'),    description: t('trustStats.desc4', 'Lives transformed') },
];

const formatNumber = (num: number) =>
  num >= 1000 ? num.toLocaleString() : num.toString();

interface StatCardProps {
  icon: typeof Users;
  value: number;
  suffix: string;
  label: string;
  description: string;
  isVisible: boolean;
  delay: number;
  index: number;
}

const StatCard = memo(({
  icon: Icon, value, suffix, label, description, isVisible, delay, index: _index,
}: StatCardProps) => {
  const count = useCountUp({ end: value, duration: 2200, isVisible });

  return (
    <div
      className="liquid-glass-card rounded-2xl p-8 text-center group hover-lift"
      style={{
        opacity:    isVisible ? 1 : 0,
        transform:  isVisible ? 'translateY(0)' : 'translateY(36px)',
        transition: `opacity 0.7s cubic-bezier(0.4,0,0.2,1) ${delay}ms,
                     transform 0.7s cubic-bezier(0.4,0,0.2,1) ${delay}ms`,
      }}
      role="article"
      aria-label={`${formatNumber(count)}${suffix} ${label}: ${description}`}
    >
      {/* Icon */}
      <div
        className="w-12 h-12 rounded-xl bg-brand-teal/10 border border-brand-teal/20
                   flex items-center justify-center mx-auto mb-5
                   group-hover:bg-brand-teal/20 group-hover:border-brand-teal/30
                   group-hover:scale-110 transition-all duration-400"
        aria-hidden="true"
      >
        <Icon className="w-5 h-5 text-brand-teal" />
      </div>

      {/* Count */}
      <div
        className="text-4xl md:text-5xl font-heading italic text-white mb-1 tracking-tight
                   tabular-nums group-hover:text-brand-teal-light transition-colors duration-400"
        aria-hidden="true"
      >
        {formatNumber(count)}{suffix}
      </div>

      <div className="text-white/75 font-body font-medium text-sm mb-1 group-hover:text-white transition-colors duration-300">
        {label}
      </div>
      <div className="text-white/30 font-body font-light text-xs leading-relaxed">
        {description}
      </div>

      {/* Bottom accent line */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-gradient-to-r
                   from-transparent via-brand-teal/0 to-transparent rounded-full
                   group-hover:via-brand-teal/30 transition-all duration-500 w-full"
        aria-hidden="true"
      />
    </div>
  );
});
StatCard.displayName = 'StatCard';

const TrustStats = memo(() => {
  const { t } = useTranslation();
  const stats = getStats(t);
  const { ref, isVisible } = useScrollReveal({ threshold: 0.1 });

  return (
    <section
      aria-label="Hospital statistics and achievements"
      className="relative py-24 md:py-32 px-6 md:px-12 lg:px-16"
    >
      {/* Subtle background glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 60% 40% at 50% 50%, rgba(13,148,136,0.04) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-6xl mx-auto relative" ref={ref}>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          {stats.map((stat, i) => (
            <StatCard
              key={stat.label}
              {...stat}
              isVisible={isVisible}
              delay={i * 110}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  );
});
TrustStats.displayName = 'TrustStats';

export default TrustStats;
