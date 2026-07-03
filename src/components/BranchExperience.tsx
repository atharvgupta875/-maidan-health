import { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import {
  MapPin,
  Clock,
  Phone,
  Mail,
  Car,
  Navigation,
  Landmark,
  ChevronRight,
  ChevronLeft,
  ArrowUpRight,
  Stethoscope,
  CalendarCheck,
  Building2,
  ImageIcon,
  X,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { getBranchesData } from '../data/branches';
import type { Branch } from '../data/branches';

/* ─────────────────────────────────────────────
   Branch Experience — Premium Section
   ───────────────────────────────────────────── */

const BranchExperience = () => {
  const { i18n } = useTranslation();
  const branchesData = useMemo(() => getBranchesData(i18n.language), [i18n.language]);

  const [activeBranch, setActiveBranch] = useState<Branch>(branchesData[0]);
  
  useEffect(() => {
    setActiveBranch(prev => branchesData.find(b => b.id === prev.id) || branchesData[0]);
  }, [branchesData]);

  const [activeTab, setActiveTab] = useState<'overview' | 'services' | 'doctors' | 'gallery'>('overview');
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const detailRef = useRef<HTMLDivElement>(null);

  const { ref: headingRef, isVisible: headingVisible } = useScrollReveal();
  const { ref: cardsRef, isVisible: cardsVisible } = useScrollReveal({ threshold: 0.05 });
  const { ref: detailSectionRef, isVisible: detailVisible } = useScrollReveal({ threshold: 0.05 });

  const handleBranchSelect = useCallback((branch: Branch) => {
    if (branch.id === activeBranch.id) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setActiveBranch(branch);
      setActiveTab('overview');
      setGalleryIndex(0);
      setIsTransitioning(false);
    }, 300);
    // Smooth scroll to detail
    setTimeout(() => {
      detailRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  }, [activeBranch.id]);

  return (
    <section id="branches" className="relative py-24 md:py-32 px-6 md:px-12 lg:px-16">
      {/* Background radial glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 pointer-events-none opacity-15"
        style={{
          width: '1200px',
          height: '800px',
          background: 'radial-gradient(ellipse, rgba(13,148,136,0.1) 0%, transparent 60%)',
        }}
      />

      <div className="max-w-7xl mx-auto relative">
        {/* ── Section Header ── */}
        <div
          ref={headingRef}
          className="text-center mb-16"
          style={{
            opacity: headingVisible ? 1 : 0,
            transform: headingVisible ? 'translateY(0)' : 'translateY(30px)',
            transition: 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
          }}
        >
          <span className="text-brand-teal font-body text-xs font-medium tracking-[0.3em] uppercase mb-4 block">
            Our Locations
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading italic text-white tracking-tight leading-[0.9] mb-4">
            Visit Our Branches
          </h2>
          <p className="text-white/40 font-body font-light text-base max-w-xl mx-auto">
            Seven world-class facilities, each uniquely designed to deliver exceptional care in specialties that matter most.
          </p>
        </div>

        {/* ── Interactive Branch Cards (Horizontal Scroll) ── */}
        <div ref={cardsRef} className="mb-20">
          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory -mx-6 px-6 md:mx-0 md:px-0 md:grid md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 md:overflow-visible">
            {branchesData.map((branch, i) => (
              <BranchCard
                key={branch.id}
                branch={branch}
                isActive={activeBranch.id === branch.id}
                onSelect={() => handleBranchSelect(branch)}
                index={i}
                isVisible={cardsVisible}
              />
            ))}
          </div>
        </div>

        {/* ── Branch Detail Panel ── */}
        <div
          ref={(el) => {
            detailRef.current = el;
            // Also forward to scroll reveal ref
            if (detailSectionRef) {
              (detailSectionRef as React.MutableRefObject<HTMLDivElement | null>).current = el;
            }
          }}
          className={`transition-all duration-500 ease-out ${
            isTransitioning ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'
          }`}
          style={{
            opacity: detailVisible ? (isTransitioning ? 0 : 1) : 0,
            transform: detailVisible
              ? isTransitioning
                ? 'translateY(16px)'
                : 'translateY(0)'
              : 'translateY(30px)',
            transition: 'all 0.7s cubic-bezier(0.4, 0, 0.2, 1)',
          }}
        >
          {/* Branch Detail Hero */}
          <BranchDetailHero branch={activeBranch} />

          {/* Tab Navigation */}
          <div className="flex items-center gap-1 mb-8 overflow-x-auto pb-2 scrollbar-hide">
            {(['overview', 'services', 'doctors', 'gallery'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-2.5 rounded-full text-sm font-body font-medium transition-all duration-300 whitespace-nowrap ${
                  activeTab === tab
                    ? 'bg-white/10 text-white border border-white/15'
                    : 'text-white/40 hover:text-white/70 border border-transparent'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="min-h-[500px]">
            {activeTab === 'overview' && <OverviewTab branch={activeBranch} />}
            {activeTab === 'services' && <ServicesTab branch={activeBranch} />}
            {activeTab === 'doctors' && <DoctorsTab branch={activeBranch} />}
            {activeTab === 'gallery' && (
              <GalleryTab
                branch={activeBranch}
                activeIndex={galleryIndex}
                onChangeIndex={setGalleryIndex}
              />
            )}
          </div>

          {/* ── Appointment CTA ── */}
          <AppointmentCTA branch={activeBranch} />
        </div>
      </div>
    </section>
  );
};

/* ═══════════════════════════════════════════════
   Branch Card
   ═══════════════════════════════════════════════ */

const BranchCard = ({
  branch,
  isActive,
  onSelect,
  index,
  isVisible,
}: {
  branch: Branch;
  isActive: boolean;
  onSelect: () => void;
  index: number;
  isVisible: boolean;
}) => {
  return (
    <button
      onClick={onSelect}
      className={`flex-shrink-0 w-[260px] md:w-auto snap-start text-left rounded-2xl p-6 transition-all duration-500 group relative overflow-hidden border ${
        isActive
          ? 'bg-white/[0.08] border-white/[0.15] shadow-lg shadow-black/20'
          : 'bg-white/[0.02] border-white/[0.05] hover:bg-white/[0.05] hover:border-white/[0.10]'
      }`}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
        transition: `all 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${Math.min(index, 6) * 80}ms`,
      }}
    >
      {/* Active indicator glow */}
      {isActive && (
        <div
          className="absolute inset-0 pointer-events-none opacity-20"
          style={{ background: branch.accentGradient }}
        />
      )}

      {/* Content */}
      <div className="relative z-10">
        {/* Icon badge */}
        <div
          className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 transition-all duration-300 border ${branch.badgeColor}`}
        >
          <Building2 className="w-4 h-4" />
        </div>

        <h3 className={`font-body font-semibold text-sm mb-1 transition-colors duration-300 ${
          isActive ? 'text-white' : 'text-white/70 group-hover:text-white'
        }`}>
          {branch.name}
        </h3>

        <p className="text-white/30 font-body text-[11px] font-light mb-3">
          {branch.tagline}
        </p>

        {/* Mini stats */}
        <div className="flex items-center gap-3">
          <span className="text-white/25 font-body text-[10px] font-light flex items-center gap-1">
            <Stethoscope className="w-3 h-3" />
            {branch.doctors.length} doctors
          </span>
          <span className="text-white/25 font-body text-[10px] font-light">
            Est. {branch.established}
          </span>
        </div>
      </div>

      {/* Active dot */}
      {isActive && (
        <div className="absolute top-3 right-3 w-2 h-2 rounded-full bg-brand-teal animate-pulse-subtle" />
      )}
    </button>
  );
};

/* ═══════════════════════════════════════════════
   Branch Detail Hero
   ═══════════════════════════════════════════════ */

const BranchDetailHero = ({ branch }: { branch: Branch }) => {
  return (
    <div className="relative rounded-3xl overflow-hidden mb-8">
      {/* Background gradient */}
      <div
        className="absolute inset-0 opacity-30"
        style={{ background: branch.accentGradient }}
      />
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(to right, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.4) 100%)' }}
      />

      {/* Animated grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
        }}
      />

      <div className="relative z-10 p-8 md:p-12 lg:p-16">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
          {/* Left: Info */}
          <div className="max-w-2xl">
            <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-[10px] font-body font-medium tracking-wider uppercase mb-6 ${branch.badgeColor}`}>
              <MapPin className="w-3 h-3" />
              {branch.tagline}
            </div>

            <h3 className="text-3xl md:text-4xl lg:text-5xl font-heading italic text-white tracking-tight leading-[0.95] mb-4">
              {branch.name}
            </h3>

            <p className="text-white/50 font-body font-light text-sm md:text-base leading-relaxed mb-6 max-w-lg">
              {branch.description}
            </p>

            {/* Quick stats */}
            <div className="flex flex-wrap gap-6">
              {branch.stats.map((stat) => (
                <div key={stat.label}>
                  <div className="text-white font-body font-semibold text-xl md:text-2xl">{stat.value}</div>
                  <div className="text-white/30 font-body font-light text-[10px] tracking-wider uppercase">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Contact Quick Links */}
          <div className="flex flex-col gap-3 lg:items-end">
            <a href={`tel:${branch.phone}`} className="inline-flex items-center gap-2 text-white/50 hover:text-white font-body text-sm font-light transition-colors">
              <Phone className="w-4 h-4" />
              {branch.phone}
            </a>
            <a href={`mailto:${branch.email}`} className="inline-flex items-center gap-2 text-white/50 hover:text-white font-body text-sm font-light transition-colors">
              <Mail className="w-4 h-4" />
              {branch.email}
            </a>
            <span className="inline-flex items-center gap-2 text-white/35 font-body text-xs font-light">
              <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
              <span className="truncate max-w-[250px]">{branch.address}</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ═══════════════════════════════════════════════
   Overview Tab
   ═══════════════════════════════════════════════ */

const OverviewTab = ({ branch }: { branch: Branch }) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Google Map Placeholder */}
      <div className="lg:col-span-2 rounded-2xl overflow-hidden relative group">
        <div
          className="aspect-[16/9] lg:aspect-auto lg:h-full min-h-[300px] relative flex items-center justify-center"
          style={{
            background: `
              radial-gradient(circle at 30% 40%, rgba(13,148,136,0.08) 0%, transparent 50%),
              radial-gradient(circle at 70% 60%, rgba(13,148,136,0.05) 0%, transparent 50%),
              rgba(255,255,255,0.02)
            `,
          }}
        >
          {/* Grid pattern for map placeholder */}
          <div
            className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage: `
                linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px),
                linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)
              `,
              backgroundSize: '30px 30px',
            }}
          />

          {/* Simulated roads */}
          <div className="absolute inset-0 overflow-hidden opacity-[0.06]">
            <div className="absolute top-1/3 left-0 right-0 h-px bg-white" />
            <div className="absolute top-2/3 left-0 right-0 h-px bg-white" />
            <div className="absolute left-1/4 top-0 bottom-0 w-px bg-white" />
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-white" />
            <div className="absolute left-3/4 top-0 bottom-0 w-px bg-white" />
            {/* Diagonal */}
            <div className="absolute top-0 left-0 w-full h-full"
              style={{ background: 'linear-gradient(45deg, transparent 48%, rgba(255,255,255,0.04) 49%, rgba(255,255,255,0.04) 51%, transparent 52%)' }}
            />
          </div>

          {/* Location pin */}
          <div className="relative z-10 flex flex-col items-center animate-fade-up">
            <div
              className="w-14 h-14 rounded-full flex items-center justify-center mb-3 shadow-lg shadow-black/30"
              style={{ background: branch.accentGradient }}
            >
              <MapPin className="w-6 h-6 text-white" />
            </div>
            <div className="w-px h-8 bg-gradient-to-b from-white/40 to-transparent" />
            <div className="liquid-glass-card rounded-xl px-5 py-3 mt-2 text-center">
              <p className="text-white font-body font-medium text-sm">{branch.name}</p>
              <p className="text-white/40 font-body font-light text-[11px] mt-0.5">{branch.address}</p>
            </div>
          </div>

          {/* Coords label */}
          <div className="absolute bottom-4 right-4 z-10 text-white/20 font-body text-[10px] font-light tracking-wider">
            {branch.coordinates.lat.toFixed(4)}°N, {Math.abs(branch.coordinates.lng).toFixed(4)}°W
          </div>

          {/* Border */}
          <div className="absolute inset-0 rounded-2xl border border-white/[0.06] pointer-events-none" />
        </div>
      </div>

      {/* Right Column: Hours + Directions + Parking + Landmarks */}
      <div className="space-y-5">
        {/* Opening Hours */}
        <div className="liquid-glass-card rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <Clock className="w-4 h-4 text-brand-teal" />
            <h4 className="text-white font-body font-semibold text-sm">Opening Hours</h4>
          </div>
          <div className="space-y-2.5">
            {branch.openingHours.map((oh) => (
              <div key={oh.day} className="flex items-center justify-between">
                <span className="text-white/50 font-body text-xs font-light">{oh.day}</span>
                <span className={`font-body text-xs font-medium ${
                  oh.hours === '24/7' ? 'text-brand-teal' : oh.hours === 'Closed' ? 'text-red-400/70' : 'text-white/70'
                }`}>
                  {oh.hours}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Directions */}
        <div className="liquid-glass-card rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-3">
            <Navigation className="w-4 h-4 text-brand-teal" />
            <h4 className="text-white font-body font-semibold text-sm">Directions</h4>
          </div>
          <p className="text-white/40 font-body text-xs font-light leading-relaxed">
            {branch.directions}
          </p>
        </div>

        {/* Parking */}
        <div className="liquid-glass-card rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-3">
            <Car className="w-4 h-4 text-brand-teal" />
            <h4 className="text-white font-body font-semibold text-sm">Parking</h4>
          </div>
          <p className="text-white/40 font-body text-xs font-light leading-relaxed">
            {branch.parking}
          </p>
        </div>

        {/* Nearby Landmarks */}
        <div className="liquid-glass-card rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <Landmark className="w-4 h-4 text-brand-teal" />
            <h4 className="text-white font-body font-semibold text-sm">Nearby Landmarks</h4>
          </div>
          <div className="space-y-2.5">
            {branch.nearbyLandmarks.map((lm) => (
              <div key={lm.name} className="flex items-center justify-between">
                <span className="text-white/50 font-body text-xs font-light">{lm.name}</span>
                <span className="text-white/30 font-body text-[11px] font-light">{lm.distance}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

/* ═══════════════════════════════════════════════
   Services Tab
   ═══════════════════════════════════════════════ */

const ServicesTab = ({ branch }: { branch: Branch }) => {
  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {branch.services.map((service, i) => (
          <div
            key={service}
            className="liquid-glass-card rounded-2xl p-6 group cursor-default"
            style={{
              animationDelay: `${i * 60}ms`,
            }}
          >
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center mb-4 border border-white/[0.06] bg-white/[0.03] group-hover:bg-white/[0.08] transition-all duration-300"
            >
              <Stethoscope className="w-4 h-4 text-brand-teal opacity-60 group-hover:opacity-100 transition-opacity" />
            </div>
            <h4 className="text-white/80 font-body font-medium text-sm group-hover:text-white transition-colors duration-300">
              {service}
            </h4>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ═══════════════════════════════════════════════
   Doctors Tab
   ═══════════════════════════════════════════════ */

const doctorAccentMap: Record<string, { bg: string; text: string; border: string }> = {
  teal: { bg: 'bg-teal-500/10', text: 'text-teal-400', border: 'border-teal-500/20' },
  purple: { bg: 'bg-purple-500/10', text: 'text-purple-400', border: 'border-purple-500/20' },
  amber: { bg: 'bg-amber-500/10', text: 'text-amber-400', border: 'border-amber-500/20' },
  pink: { bg: 'bg-pink-500/10', text: 'text-pink-400', border: 'border-pink-500/20' },
  sky: { bg: 'bg-sky-500/10', text: 'text-sky-400', border: 'border-sky-500/20' },
  emerald: { bg: 'bg-emerald-500/10', text: 'text-emerald-400', border: 'border-emerald-500/20' },
  rose: { bg: 'bg-rose-500/10', text: 'text-rose-400', border: 'border-rose-500/20' },
  indigo: { bg: 'bg-indigo-500/10', text: 'text-indigo-400', border: 'border-indigo-500/20' },
  orange: { bg: 'bg-orange-500/10', text: 'text-orange-400', border: 'border-orange-500/20' },
  cyan: { bg: 'bg-cyan-500/10', text: 'text-cyan-400', border: 'border-cyan-500/20' },
  violet: { bg: 'bg-violet-500/10', text: 'text-violet-400', border: 'border-violet-500/20' },
  lime: { bg: 'bg-lime-500/10', text: 'text-lime-400', border: 'border-lime-500/20' },
};

const DoctorsTab = ({ branch }: { branch: Branch }) => {
  return (
    <div>
      {branch.doctors.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {branch.doctors.map((doc, i) => {
            const colors = doctorAccentMap[doc.accentColor] || doctorAccentMap.teal;
            return (
              <div
                key={doc.id}
                className="liquid-glass-card rounded-2xl p-7 group cursor-pointer"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                {/* Avatar */}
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
                    <p className="text-white/40 font-body font-light text-xs mt-1">{doc.specialty}</p>
                  </div>
                </div>

                {/* CTA */}
                <div className="flex items-center justify-between pt-4 border-t border-white/[0.05]">
                  <span className="text-white/25 font-body text-xs font-light">Available at this branch</span>
                  <span className="inline-flex items-center gap-1.5 text-brand-teal font-body text-xs font-medium group-hover:gap-3 transition-all duration-300">
                    View Profile
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-20">
          <p className="text-white/30 font-body font-light text-sm">
            Doctor information coming soon for this branch.
          </p>
        </div>
      )}
    </div>
  );
};

/* ═══════════════════════════════════════════════
   Gallery Tab
   ═══════════════════════════════════════════════ */

const GalleryTab = ({
  branch,
  activeIndex,
  onChangeIndex,
}: {
  branch: Branch;
  activeIndex: number;
  onChangeIndex: (i: number) => void;
}) => {
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const nextSlide = useCallback(() => {
    onChangeIndex((activeIndex + 1) % branch.gallery.length);
  }, [activeIndex, branch.gallery.length, onChangeIndex]);

  const prevSlide = useCallback(() => {
    onChangeIndex((activeIndex - 1 + branch.gallery.length) % branch.gallery.length);
  }, [activeIndex, branch.gallery.length, onChangeIndex]);

  // Keyboard navigation
  useEffect(() => {
    if (!lightboxOpen) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') nextSlide();
      else if (e.key === 'ArrowLeft') prevSlide();
      else if (e.key === 'Escape') setLightboxOpen(false);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [lightboxOpen, nextSlide, prevSlide]);

  return (
    <div>
      {/* Main Gallery Display */}
      <div className="relative rounded-3xl overflow-hidden mb-6 group">
        <div
          className="aspect-[16/9] md:aspect-[21/9] relative cursor-pointer transition-transform duration-700"
          style={{ background: branch.gallery[activeIndex]?.gradient }}
          onClick={() => setLightboxOpen(true)}
        >
          {/* Artistic overlay */}
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: `
                radial-gradient(circle at 20% 50%, rgba(255,255,255,0.1) 0%, transparent 50%),
                radial-gradient(circle at 80% 30%, rgba(255,255,255,0.05) 0%, transparent 40%)
              `,
            }}
          />

          {/* Gallery icon watermark */}
          <div className="absolute inset-0 flex items-center justify-center">
            <ImageIcon className="w-16 h-16 text-white/10" />
          </div>

          {/* Caption */}
          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 bg-gradient-to-t from-black/60 to-transparent">
            <p className="text-white font-body font-medium text-lg md:text-xl">{branch.gallery[activeIndex]?.caption}</p>
            <p className="text-white/40 font-body font-light text-xs mt-1">
              {activeIndex + 1} of {branch.gallery.length}
            </p>
          </div>

          {/* Nav arrows */}
          <button
            onClick={(e) => { e.stopPropagation(); prevSlide(); }}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/40 backdrop-blur-sm border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:bg-black/60 transition-all opacity-0 group-hover:opacity-100"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); nextSlide(); }}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/40 backdrop-blur-sm border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:bg-black/60 transition-all opacity-0 group-hover:opacity-100"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Thumbnail Strip */}
      <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
        {branch.gallery.map((item, i) => (
          <button
            key={i}
            onClick={() => onChangeIndex(i)}
            className={`flex-shrink-0 w-20 h-14 md:w-28 md:h-20 rounded-xl overflow-hidden transition-all duration-300 relative group/thumb ${
              i === activeIndex
                ? 'ring-2 ring-white/30 ring-offset-2 ring-offset-black'
                : 'opacity-50 hover:opacity-80'
            }`}
          >
            <div className="absolute inset-0" style={{ background: item.gradient }} />
            <div className="absolute inset-0 flex items-center justify-center">
              <ImageIcon className="w-4 h-4 text-white/20" />
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 md:p-8"
          onClick={() => setLightboxOpen(false)}
        >
          <button
            onClick={() => setLightboxOpen(false)}
            className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/10 border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/20 transition-all z-10"
          >
            <X className="w-5 h-5" />
          </button>

          <div
            className="w-full max-w-5xl aspect-[16/9] rounded-2xl overflow-hidden relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="absolute inset-0" style={{ background: branch.gallery[activeIndex]?.gradient }} />
            <div className="absolute inset-0 flex items-center justify-center">
              <ImageIcon className="w-24 h-24 text-white/10" />
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/60 to-transparent">
              <p className="text-white font-body font-medium text-xl">{branch.gallery[activeIndex]?.caption}</p>
              <p className="text-white/40 font-body font-light text-sm mt-1">
                {branch.name} • {activeIndex + 1} of {branch.gallery.length}
              </p>
            </div>

            {/* Nav */}
            <button
              onClick={(e) => { e.stopPropagation(); prevSlide(); }}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/50 backdrop-blur-sm border border-white/10 flex items-center justify-center text-white/60 hover:text-white transition-all"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); nextSlide(); }}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/50 backdrop-blur-sm border border-white/10 flex items-center justify-center text-white/60 hover:text-white transition-all"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

/* ═══════════════════════════════════════════════
   Appointment CTA
   ═══════════════════════════════════════════════ */

const AppointmentCTA = ({ branch }: { branch: Branch }) => {
  return (
    <div className="relative mt-16 rounded-3xl overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 opacity-20"
        style={{ background: branch.accentGradient }}
      />
      <div className="absolute inset-0 bg-black/60" />

      {/* Animated shimmer */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: 'linear-gradient(110deg, transparent 25%, rgba(255,255,255,0.1) 50%, transparent 75%)',
          backgroundSize: '200% 100%',
          animation: 'shimmer 3s ease-in-out infinite',
        }}
      />

      <div className="relative z-10 p-8 md:p-12 lg:p-16 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm mb-6">
          <CalendarCheck className="w-4 h-4 text-brand-teal" />
          <span className="text-white/60 font-body text-xs font-light tracking-widest uppercase">
            Schedule Your Visit
          </span>
        </div>

        <h3 className="text-3xl md:text-4xl lg:text-5xl font-heading italic text-white tracking-tight leading-[0.9] mb-4">
          Ready to Visit {branch.name.split(' ')[0]}?
        </h3>

        <p className="text-white/40 font-body font-light text-sm md:text-base max-w-lg mx-auto mb-8">
          Book your appointment today. Walk-ins welcome during operating hours, or schedule ahead for a guaranteed time slot.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#appointment"
            className="bg-brand-teal hover:bg-brand-teal-dark text-white rounded-full px-8 py-4 text-sm font-body font-medium flex items-center gap-2 transition-all duration-300 hover:shadow-lg hover:shadow-brand-teal/25 hover:-translate-y-0.5"
          >
            <CalendarCheck className="w-4 h-4" />
            Book Appointment
          </a>
          <a
            href={`tel:${branch.phone}`}
            className="liquid-glass-strong rounded-full px-8 py-4 text-sm font-body font-medium text-white flex items-center gap-2 hover:bg-white/10 transition-all duration-300"
          >
            <Phone className="w-4 h-4" />
            Call Now
          </a>
        </div>

        <p className="text-white/20 font-body font-light text-[11px] mt-6">
          No referral needed • Same-day appointments available • Insurance accepted
        </p>
      </div>
    </div>
  );
};

export default BranchExperience;
