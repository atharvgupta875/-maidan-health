import { useTranslation } from 'react-i18next';
import { useState } from 'react';
import {
  ArrowUpRight,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Stethoscope,
  Clock,
  Shield,
  Activity,
  HelpCircle,
  Users,
  Layers,
  CalendarCheck,
  Sparkles,
  CheckCircle2,
  Heart,
  ArrowLeft,
} from 'lucide-react';
import { useParams, useNavigate } from 'react-router-dom';
import { getServiceById } from '../data/services';
import type { Service } from '../data/services';

/* ─────────────────────────────────────────────
   Service Detail — Premium Full-Screen Modal
   ───────────────────────────────────────────── */

const DepartmentProfile = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  const [activeSection, setActiveSection] = useState('overview');
  const service = getServiceById(id || '', i18n.language);

  if (!service) {
    return (
      <div className="pt-40 pb-24 text-center min-h-[60vh] flex flex-col items-center justify-center">
        <h2 className="text-3xl text-white font-heading italic mb-4">Department Not Found</h2>
        <button onClick={() => navigate('/departments')} className="text-brand-teal hover:text-white transition-colors">
          &larr; Back to Departments
        </button>
      </div>
    );
  }

  const sections = [
    { id: 'overview', label: t('serviceDetail.overview', 'Overview'), icon: Activity },
    { id: 'procedure', label: 'Procedure', icon: Layers },
    { id: 'benefits', label: t('serviceDetail.benefits', 'Benefits'), icon: Sparkles },
    { id: 'recovery', label: t('serviceDetail.recovery', 'Recovery'), icon: Heart },
    { id: 'faq', label: 'FAQ', icon: HelpCircle },
    { id: 'doctors', label: 'Doctors', icon: Users },
    { id: 'treatments', label: 'Treatments', icon: Stethoscope },
  ];

  return (
    <div className="pt-24 pb-16 min-h-screen">

      {/* Panel */}
      <div
        className="relative z-10 w-full max-w-4xl mx-auto my-4 md:my-8 overflow-y-auto rounded-3xl bg-neutral-950 border border-white/[0.06] animate-fade-up shadow-2xl"
        style={{ animationDuration: '0.4s' }}
      >
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="absolute top-4 left-4 z-20 w-9 h-9 rounded-full bg-black/40 backdrop-blur-md border border-white/[0.08] hover:bg-white/[0.1] flex items-center justify-center transition-colors"
          aria-label="Go back"
        >
          <ArrowLeft className="w-4 h-4 text-white/60" />
        </button>

        {/* ── Hero Section ── */}
        <div className="relative overflow-hidden">
          {/* Background gradient */}
          <div className="absolute inset-0 opacity-25" style={{ background: service.heroGradient }} />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, transparent 0%, rgba(10,10,10,1) 100%)' }} />

          {/* Grid pattern */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: `
                linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
              `,
              backgroundSize: '50px 50px',
            }}
          />

          <div className="relative z-10 px-8 md:px-12 pt-10 pb-12">
            {/* Badge */}
            <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[10px] font-body font-medium tracking-wider uppercase mb-6 ${service.bgColor} ${service.color} border ${service.borderColor}`}>
              <Stethoscope className="w-3 h-3" />
              {service.subtitle}
            </div>

            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
              {/* Left: Title & description */}
              <div className="max-w-xl">
                <h2 className="text-4xl md:text-5xl font-heading italic text-white tracking-tight leading-[0.9] mb-4">
                  {service.title}
                </h2>
                <p className="text-white/50 font-body font-light text-sm md:text-base leading-relaxed">
                  {service.longDescription}
                </p>
              </div>

              {/* Right: Illustration placeholder */}
              <div className="flex-shrink-0">
                <div
                  className="w-40 h-40 md:w-48 md:h-48 rounded-3xl relative overflow-hidden border border-white/[0.06]"
                  style={{ background: service.illustrationGradient }}
                >
                  {/* Decorative circles */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-20 h-20 rounded-full border border-white/10 flex items-center justify-center">
                      <div className="w-12 h-12 rounded-full border border-white/15 flex items-center justify-center">
                        <div className="w-6 h-6 rounded-full bg-white/20" />
                      </div>
                    </div>
                  </div>
                  {/* Floating orbs */}
                  <div className="absolute top-4 right-4 w-3 h-3 rounded-full bg-white/20 animate-pulse-subtle" />
                  <div className="absolute bottom-6 left-4 w-2 h-2 rounded-full bg-white/15 animate-pulse-subtle" style={{ animationDelay: '1s' }} />
                  <div className="absolute top-1/2 right-8 w-1.5 h-1.5 rounded-full bg-white/25 animate-pulse-subtle" style={{ animationDelay: '2s' }} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── Section Navigation ── */}
        <div className="sticky top-0 z-30 bg-neutral-950/90 backdrop-blur-xl border-b border-white/[0.04] px-8 md:px-12">
          <div className="flex items-center gap-1 overflow-x-auto py-3 scrollbar-hide">
            {sections.map((section) => {
              const Icon = section.icon;
              return (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-body font-medium transition-all duration-300 whitespace-nowrap ${
                    activeSection === section.id
                      ? 'bg-white/10 text-white border border-white/15'
                      : 'text-white/35 hover:text-white/60 border border-transparent'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {section.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* ── Section Content ── */}
        <div className="px-8 md:px-12 py-10">
          {activeSection === 'overview' && <OverviewSection service={service} />}
          {activeSection === 'procedure' && <ProcedureSection service={service} />}
          {activeSection === 'benefits' && <BenefitsSection service={service} />}
          {activeSection === 'recovery' && <RecoverySection service={service} />}
          {activeSection === 'faq' && <FAQSection service={service} />}
          {activeSection === 'doctors' && <DoctorsSection service={service} />}
          {activeSection === 'treatments' && <TreatmentsSection service={service} />}
        </div>

        {/* ── Appointment CTA ── */}
        <div className="px-8 md:px-12 pb-10">
          <div className="relative rounded-2xl overflow-hidden">
            <div className="absolute inset-0 opacity-15" style={{ background: service.heroGradient }} />
            <div className="absolute inset-0 bg-black/60" />
            <div
              className="absolute inset-0 opacity-[0.03]"
              style={{
                backgroundImage: 'linear-gradient(110deg, transparent 25%, rgba(255,255,255,0.1) 50%, transparent 75%)',
                backgroundSize: '200% 100%',
                animation: 'shimmer 3s ease-in-out infinite',
              }}
            />

            <div className="relative z-10 p-8 md:p-10 text-center">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm mb-4">
                <CalendarCheck className="w-3.5 h-3.5 text-brand-teal" />
                <span className="text-white/60 font-body text-[10px] font-light tracking-widest uppercase">
                  Schedule a Consultation
                </span>
              </div>

              <h3 className="text-2xl md:text-3xl font-heading italic text-white tracking-tight leading-[0.95] mb-3">
                Ready to Get Started?
              </h3>
              <p className="text-white/40 font-body font-light text-sm max-w-md mx-auto mb-6">
                Book a consultation with our {service.title.toLowerCase()} specialists. Same-day appointments available.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <a href="#appointment" className="bg-brand-teal hover:bg-brand-teal-dark text-white rounded-full px-7 py-3.5 text-sm font-body font-medium flex items-center gap-2 transition-all duration-300 hover:shadow-lg hover:shadow-brand-teal/25 hover:-translate-y-0.5">
                  <CalendarCheck className="w-4 h-4" />
                  Book Appointment
                </a>
                <a href="tel:+1800000000" className="liquid-glass-strong rounded-full px-7 py-3.5 text-sm font-body font-medium text-white flex items-center gap-2 hover:bg-white/10 transition-all duration-300">
                  Request Callback
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ═══════════════════════════════════════════════
   Overview Section
   ═══════════════════════════════════════════════ */

const OverviewSection = ({ service }: { service: Service }) => (
  <div className="space-y-10">
    {/* Summary */}
    <div>
      <SectionTitle icon={Activity} title="Overview" />
      <p className="text-white/45 font-body font-light text-sm leading-relaxed mt-4">
        {service.overview.summary}
      </p>
    </div>

    {/* Stats Row */}
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      {service.overview.stats.map((stat: { value: string; label: string }) => (
        <div key={stat.label} className="rounded-xl bg-white/[0.02] border border-white/[0.05] p-5 text-center group hover:bg-white/[0.04] transition-all duration-300">
          <div className="text-white font-body font-semibold text-xl md:text-2xl mb-1 group-hover:text-brand-teal-light transition-colors">{stat.value}</div>
          <div className="text-white/25 font-body font-light text-[10px] uppercase tracking-wider">{stat.label}</div>
        </div>
      ))}
    </div>

    {/* Illustration Placeholder */}
    <div className="relative rounded-2xl overflow-hidden aspect-[21/9] border border-white/[0.06]">
      <div className="absolute inset-0" style={{ background: service.illustrationGradient, opacity: 0.4 }} />
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.2) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.2) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
        }}
      />
      {/* Decorative medical cross */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative">
          <div className="w-16 h-1 bg-white/10 rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
          <div className="w-1 h-16 bg-white/10 rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
        </div>
      </div>
      <div className="absolute bottom-4 left-6 text-white/20 font-body text-xs font-light">
        {service.title} Department — Clinical Excellence
      </div>
    </div>

    {/* Key Points */}
    <div>
      <h4 className="text-white font-body font-semibold text-sm uppercase tracking-wider mb-4 flex items-center gap-2">
        <Shield className="w-4 h-4 text-brand-teal" />
        What We Offer
      </h4>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {service.overview.keyPoints.map((point: string) => (
          <div key={point} className="flex items-start gap-3 p-4 rounded-xl bg-white/[0.02] border border-white/[0.04] hover:bg-white/[0.04] transition-colors group">
            <CheckCircle2 className="w-4 h-4 text-brand-teal/60 flex-shrink-0 mt-0.5 group-hover:text-brand-teal transition-colors" />
            <span className="text-white/50 font-body text-sm font-light">{point}</span>
          </div>
        ))}
      </div>
    </div>
  </div>
);

/* ═══════════════════════════════════════════════
   Procedure Section
   ═══════════════════════════════════════════════ */

const ProcedureSection = ({ service }: { service: Service }) => (
  <div>
    <SectionTitle icon={Layers} title="Our Procedure" />
    <p className="text-white/35 font-body font-light text-sm mt-2 mb-8">
      A step-by-step look at how we deliver exceptional {service.title.toLowerCase()} care.
    </p>

    <div className="relative">
      {/* Vertical line */}
      <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-white/10 via-white/5 to-transparent hidden md:block" />

      <div className="space-y-6">
        {service.procedures.map((proc: { step: number; title: string; description: string }, i: number) => (
          <div
            key={proc.step}
            className="relative flex gap-6 group"
          >
            {/* Step indicator */}
            <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-center relative z-10 group-hover:bg-white/[0.08] group-hover:border-white/[0.12] transition-all duration-300">
              <span className="text-brand-teal font-body font-semibold text-sm">{String(proc.step).padStart(2, '0')}</span>
            </div>

            {/* Content */}
            <div className="flex-1 pb-2">
              <h4 className="text-white font-body font-semibold text-base mb-1.5 group-hover:text-brand-teal-light transition-colors duration-300">
                {proc.title}
              </h4>
              <p className="text-white/40 font-body font-light text-sm leading-relaxed">
                {proc.description}
              </p>

              {/* Illustration placeholder for each step */}
              {i === 0 && (
                <div
                  className="mt-4 rounded-xl overflow-hidden h-28 relative border border-white/[0.04]"
                  style={{ background: `${service.illustrationGradient}`, opacity: 0.3 }}
                >
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Stethoscope className="w-8 h-8 text-white/15" />
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

/* ═══════════════════════════════════════════════
   Benefits Section
   ═══════════════════════════════════════════════ */

const BenefitsSection = ({ service }: { service: Service }) => (
  <div>
    <SectionTitle icon={Sparkles} title="Benefits" />
    <p className="text-white/35 font-body font-light text-sm mt-2 mb-8">
      Why patients choose Maidan Health for their {service.title.toLowerCase()} needs.
    </p>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
      {service.benefits.map((benefit: { title: string; description: string }, i: number) => (
        <div
          key={benefit.title}
          className="liquid-glass-card rounded-2xl p-6 group"
        >
          {/* Number badge */}
          <div className="flex items-center gap-3 mb-3">
            <div className={`w-8 h-8 rounded-lg ${service.bgColor} border ${service.borderColor} flex items-center justify-center`}>
              <span className={`${service.color} font-body font-semibold text-xs`}>{String(i + 1).padStart(2, '0')}</span>
            </div>
            <h4 className="text-white font-body font-semibold text-sm group-hover:text-brand-teal-light transition-colors duration-300">
              {benefit.title}
            </h4>
          </div>
          <p className="text-white/40 font-body font-light text-sm leading-relaxed pl-11">
            {benefit.description}
          </p>
        </div>
      ))}
    </div>

    {/* Illustration banner */}
    <div className="mt-8 relative rounded-2xl overflow-hidden h-32 border border-white/[0.04]">
      <div className="absolute inset-0" style={{ background: service.heroGradient, opacity: 0.15 }} />
      <div className="absolute inset-0 flex items-center justify-center gap-8">
        {[1, 2, 3].map((n) => (
          <div key={n} className="w-16 h-16 rounded-2xl border border-white/[0.06] bg-white/[0.02] flex items-center justify-center" style={{ animationDelay: `${n * 200}ms` }}>
            <Sparkles className="w-6 h-6 text-white/10" />
          </div>
        ))}
      </div>
      <div className="absolute bottom-3 left-6 text-white/15 font-body text-[10px] font-light tracking-wider uppercase">
        Maidan Health — {service.heroTagline}
      </div>
    </div>
  </div>
);

/* ═══════════════════════════════════════════════
   Recovery Section
   ═══════════════════════════════════════════════ */

const RecoverySection = ({ service }: { service: Service }) => (
  <div className="space-y-10">
    <div>
      <SectionTitle icon={Heart} title="Recovery" />
      <p className="text-white/45 font-body font-light text-sm leading-relaxed mt-4">
        {service.recovery.overview}
      </p>
    </div>

    {/* Timeline */}
    <div>
      <h4 className="text-white font-body font-semibold text-sm uppercase tracking-wider mb-5 flex items-center gap-2">
        <Clock className="w-4 h-4 text-brand-teal" />
        Recovery Timeline
      </h4>

      <div className="relative">
        {/* Progress bar */}
        <div className="absolute left-0 top-0 bottom-0 w-1 rounded-full bg-gradient-to-b from-brand-teal/50 via-brand-teal/20 to-transparent hidden md:block" />

        <div className="space-y-4 md:pl-8">
          {service.recovery.timeline.map((phase: { phase: string; duration: string; details: string }) => (
            <div
              key={phase.phase}
              className="liquid-glass-card rounded-2xl p-6 relative group"
            >
              {/* Connector dot */}
              <div className="absolute -left-[2.15rem] top-7 w-3 h-3 rounded-full bg-brand-teal/40 border-2 border-neutral-950 hidden md:block group-hover:bg-brand-teal transition-colors" />

              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-2">
                <h5 className="text-white font-body font-semibold text-sm">{phase.phase}</h5>
                <span className={`text-brand-teal font-body text-xs font-medium px-3 py-1 rounded-full bg-brand-teal/10 border border-brand-teal/20`}>
                  {phase.duration}
                </span>
              </div>
              <p className="text-white/40 font-body font-light text-sm leading-relaxed">
                {phase.details}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>

    <div>
      <h4 className="text-white font-body font-semibold text-sm uppercase tracking-wider mb-4 flex items-center gap-2">
        <Shield className="w-4 h-4 text-brand-teal" />
        Recovery Tips
      </h4>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {service.recovery.tips.map((tip: string) => (
          <div key={tip} className="flex items-start gap-3 p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.04]">
            <CheckCircle2 className="w-4 h-4 text-brand-teal/50 flex-shrink-0 mt-0.5" />
            <span className="text-white/45 font-body text-xs font-light leading-relaxed">{tip}</span>
          </div>
        ))}
      </div>
    </div>
  </div>
);

/* ═══════════════════════════════════════════════
   FAQ Section
   ═══════════════════════════════════════════════ */

const FAQItem = ({ faq }: { faq: { question: string; answer: string } }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={`rounded-2xl border transition-all duration-300 ${
      isOpen ? 'bg-white/[0.03] border-white/[0.08]' : 'bg-white/[0.01] border-white/[0.04] hover:bg-white/[0.02]'
    }`}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-5 text-left"
      >
        <span className={`font-body font-medium text-sm pr-4 transition-colors duration-300 ${
          isOpen ? 'text-white' : 'text-white/60'
        }`}>
          {faq.question}
        </span>
        <div className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
          isOpen ? 'bg-brand-teal/15 border border-brand-teal/25' : 'bg-white/[0.03] border border-white/[0.06]'
        }`}>
          {isOpen
            ? <ChevronUp className="w-3.5 h-3.5 text-brand-teal" />
            : <ChevronDown className="w-3.5 h-3.5 text-white/40" />
          }
        </div>
      </button>

      <div
        className={`overflow-hidden transition-all duration-400 ease-out ${
          isOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="px-5 pb-5 pt-0">
          <div className="h-px bg-white/[0.04] mb-4" />
          <p className="text-white/40 font-body font-light text-sm leading-relaxed">
            {faq.answer}
          </p>
        </div>
      </div>
    </div>
  );
};

const FAQSection = ({ service }: { service: Service }) => (
  <div>
    <SectionTitle icon={HelpCircle} title="Frequently Asked Questions" />
    <p className="text-white/35 font-body font-light text-sm mt-2 mb-8">
      Common questions about our {service.title.toLowerCase()} services.
    </p>

    <div className="space-y-3">
      {service.faqs.map((faq: { question: string; answer: string }) => (
        <FAQItem key={faq.question} faq={faq} />
      ))}
    </div>
  </div>
);

/* ═══════════════════════════════════════════════
   Doctors Section
   ═══════════════════════════════════════════════ */

const doctorAccentMap: Record<string, { bg: string; text: string; border: string }> = {
  teal: { bg: 'bg-teal-500/10', text: 'text-teal-400', border: 'border-teal-500/20' },
  purple: { bg: 'bg-purple-500/10', text: 'text-purple-400', border: 'border-purple-500/20' },
  amber: { bg: 'bg-amber-500/10', text: 'text-amber-400', border: 'border-amber-500/20' },
  pink: { bg: 'bg-pink-500/10', text: 'text-pink-400', border: 'border-pink-500/20' },
  sky: { bg: 'bg-sky-500/10', text: 'text-sky-400', border: 'border-sky-500/20' },
  emerald: { bg: 'bg-emerald-500/10', text: 'text-emerald-400', border: 'border-emerald-500/20' },
};

const DoctorsSection = ({ service }: { service: Service }) => (
  <div>
    <SectionTitle icon={Users} title="Related Doctors" />
    <p className="text-white/35 font-body font-light text-sm mt-2 mb-8">
      Meet our {service.title.toLowerCase()} specialists.
    </p>

    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
      {service.relatedDoctors.map((doc: { id: string; accentColor: string; initials: string; name: string; title: string }) => {
        const colors = doctorAccentMap[doc.accentColor] || doctorAccentMap.teal;
        return (
          <div
            key={doc.id}
            className="liquid-glass-card rounded-2xl p-7 group cursor-pointer"
          >
            <div className="flex items-start gap-4 mb-5">
              <div
                className={`w-16 h-16 rounded-2xl ${colors.bg} border ${colors.border} flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform duration-300`}
              >
                <span className={`${colors.text} font-heading italic text-2xl`}>
                  {doc.initials}
                </span>
              </div>
              <div>
                <h4 className="text-white font-body font-semibold text-base group-hover:text-brand-teal-light transition-colors duration-300">
                  {doc.name}
                </h4>
                <p className="text-white/40 font-body font-light text-xs mt-1">{doc.title}</p>
                <p className={`${service.color} font-body text-[11px] font-medium mt-2`}>{service.title} Specialist</p>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-white/[0.05]">
              <span className="text-white/25 font-body text-xs font-light">Accepting new patients</span>
              <span className="inline-flex items-center gap-1.5 text-brand-teal font-body text-xs font-medium group-hover:gap-3 transition-all duration-300">
                View Profile
                <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>
        );
      })}
    </div>
  </div>
);

/* ═══════════════════════════════════════════════
   Treatments Section
   ═══════════════════════════════════════════════ */

const TreatmentsSection = ({ service }: { service: Service }) => (
  <div>
    <SectionTitle icon={Stethoscope} title="Related Treatments" />
    <p className="text-white/35 font-body font-light text-sm mt-2 mb-8">
      Specialized treatments available through our {service.title.toLowerCase()} program.
    </p>

    <div className="space-y-3">
      {service.relatedTreatments.map((treatment: { name: string; category: string; description: string }) => (
        <div
          key={treatment.name}
          className="flex items-center gap-5 p-5 rounded-2xl bg-white/[0.02] border border-white/[0.04] hover:bg-white/[0.04] hover:border-white/[0.08] transition-all duration-300 group cursor-pointer"
        >
          {/* Category badge */}
          <div className={`flex-shrink-0 px-3 py-1 rounded-lg text-[10px] font-body font-medium tracking-wider uppercase ${service.bgColor} ${service.color} border ${service.borderColor}`}>
            {treatment.category}
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <h4 className="text-white/80 font-body font-medium text-sm group-hover:text-white transition-colors">
              {treatment.name}
            </h4>
            <p className="text-white/30 font-body font-light text-xs mt-0.5 truncate">
              {treatment.description}
            </p>
          </div>

          {/* Arrow */}
          <ChevronRight className="w-4 h-4 text-white/20 flex-shrink-0 group-hover:text-brand-teal group-hover:translate-x-1 transition-all duration-300" />
        </div>
      ))}
    </div>
  </div>
);

/* ═══════════════════════════════════════════════
   Shared Components
   ═══════════════════════════════════════════════ */

const SectionTitle = ({ icon: Icon, title }: { icon: typeof Activity; title: string }) => (
  <h3 className="text-white font-body font-semibold text-sm uppercase tracking-wider flex items-center gap-2">
    <Icon className="w-4 h-4 text-brand-teal" />
    {title}
  </h3>
);

export default DepartmentProfile;
