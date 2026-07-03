import { useState, useMemo, useCallback } from 'react';
import {
  Search,
  SlidersHorizontal,
  X,
  Star,
  MapPin,
  Clock,
  Globe,
  ChevronDown,
  ArrowUpRight,
} from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { getDoctors, getSpecialties, getBranches, getAllLanguages, getColorClasses } from '../data/doctors';
import { useTranslation } from 'react-i18next';
import type { Doctor } from '../data/doctors';

interface DoctorDirectoryProps {
  onSelectDoctor: (doctor: Doctor) => void;
}

const DoctorDirectory = ({ onSelectDoctor }: DoctorDirectoryProps) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('');
  const [selectedBranch, setSelectedBranch] = useState('');
  const [selectedExperience, setSelectedExperience] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  const { i18n } = useTranslation();
  const doctors = useMemo(() => getDoctors(i18n.language), [i18n.language]);
  const specialties = useMemo(() => getSpecialties(i18n.language), [i18n.language]);
  const branches = useMemo(() => getBranches(i18n.language), [i18n.language]);
  const allLanguages = useMemo(() => getAllLanguages(i18n.language), [i18n.language]);

  const { ref: headingRef, isVisible: headingVisible } = useScrollReveal();
  const { ref: gridRef, isVisible: gridVisible } = useScrollReveal({ threshold: 0.05 });

  const filteredDoctors = useMemo(() => {
    return doctors.filter((doc) => {
      // Search
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        const match =
          doc.name.toLowerCase().includes(q) ||
          doc.specialty.toLowerCase().includes(q) ||
          doc.title.toLowerCase().includes(q) ||
          doc.specializations.some((s) => s.toLowerCase().includes(q));
        if (!match) return false;
      }

      // Specialty
      if (selectedSpecialty && doc.specialty !== selectedSpecialty) return false;

      // Branch
      if (selectedBranch && doc.branch !== selectedBranch) return false;

      // Experience
      if (selectedExperience) {
        const years = doc.experience;
        if (selectedExperience === '5-10' && (years < 5 || years > 10)) return false;
        if (selectedExperience === '10-15' && (years < 10 || years > 15)) return false;
        if (selectedExperience === '15-20' && (years < 15 || years > 20)) return false;
        if (selectedExperience === '20+' && years < 20) return false;
      }

      // Language
      if (selectedLanguage && !doc.languages.includes(selectedLanguage)) return false;

      return true;
    });
  }, [doctors, searchQuery, selectedSpecialty, selectedBranch, selectedExperience, selectedLanguage]);

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (selectedSpecialty) count++;
    if (selectedBranch) count++;
    if (selectedExperience) count++;
    if (selectedLanguage) count++;
    return count;
  }, [selectedSpecialty, selectedBranch, selectedExperience, selectedLanguage]);

  const clearFilters = useCallback(() => {
    setSelectedSpecialty('');
    setSelectedBranch('');
    setSelectedExperience('');
    setSelectedLanguage('');
    setSearchQuery('');
  }, []);

  return (
    <section id="doctors" className="relative py-24 md:py-32 px-6 md:px-12 lg:px-16 min-h-screen">
      {/* Subtle background accent */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 pointer-events-none opacity-15"
        style={{
          width: '1000px',
          height: '600px',
          background: 'radial-gradient(ellipse, rgba(13,148,136,0.1) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-7xl mx-auto relative">
        {/* Header */}
        <div
          ref={headingRef}
          className="text-center mb-12"
          style={{
            opacity: headingVisible ? 1 : 0,
            transform: headingVisible ? 'translateY(0)' : 'translateY(30px)',
            transition: 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
          }}
        >
          <span className="text-brand-teal font-body text-xs font-medium tracking-[0.3em] uppercase mb-4 block">
            Find Your Doctor
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading italic text-white tracking-tight leading-[0.9] mb-4">
            Doctor Directory
          </h2>
          <p className="text-white/40 font-body font-light text-base max-w-xl mx-auto">
            Our team of 70+ world-class specialists across 12 disciplines, ready to provide the care you deserve.
          </p>
        </div>

        {/* Search & Filter Bar */}
        <div className="mb-8 space-y-4">
          {/* Search + Filter Toggle Row */}
          <div className="flex items-center gap-3">
            {/* Search Input */}
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by name, specialty, or condition..."
                className="w-full bg-white/[0.03] border border-white/[0.06] rounded-xl pl-11 pr-10 py-3.5 text-white font-body text-sm font-light placeholder:text-white/25 focus:outline-none focus:border-brand-teal/30 focus:bg-white/[0.05] transition-all duration-300"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Filter Toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-2 px-5 py-3.5 rounded-xl border text-sm font-body font-medium transition-all duration-300 flex-shrink-0 ${
                showFilters || activeFilterCount > 0
                  ? 'bg-brand-teal/10 border-brand-teal/25 text-brand-teal'
                  : 'bg-white/[0.03] border-white/[0.06] text-white/50 hover:text-white/80 hover:border-white/[0.12]'
              }`}
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span className="hidden sm:inline">Filters</span>
              {activeFilterCount > 0 && (
                <span className="w-5 h-5 rounded-full bg-brand-teal text-white text-[10px] flex items-center justify-center font-semibold">
                  {activeFilterCount}
                </span>
              )}
            </button>
          </div>

          {/* Filter Dropdowns */}
          <div
            className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 overflow-hidden transition-all duration-500 ease-out ${
              showFilters ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
            }`}
          >
            <FilterSelect
              label="Specialty"
              value={selectedSpecialty}
              onChange={setSelectedSpecialty}
              options={specialties}
            />
            <FilterSelect
              label="Branch"
              value={selectedBranch}
              onChange={setSelectedBranch}
              options={branches}
            />
            <FilterSelect
              label="Experience"
              value={selectedExperience}
              onChange={setSelectedExperience}
              options={['5-10', '10-15', '15-20', '20+']}
              formatOption={(v) =>
                v === '20+' ? '20+ Years' : `${v} Years`
              }
            />
            <FilterSelect
              label="Language"
              value={selectedLanguage}
              onChange={setSelectedLanguage}
              options={allLanguages}
            />
          </div>

          {/* Active Filters + Results Count */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 flex-wrap">
              {activeFilterCount > 0 && (
                <button
                  onClick={clearFilters}
                  className="text-white/40 hover:text-white/70 font-body text-xs font-light transition-colors flex items-center gap-1"
                >
                  <X className="w-3 h-3" />
                  Clear all
                </button>
              )}
            </div>
            <span className="text-white/30 font-body text-xs font-light">
              {filteredDoctors.length} doctor{filteredDoctors.length !== 1 ? 's' : ''} found
            </span>
          </div>
        </div>

        {/* Doctor Cards Grid */}
        <div ref={gridRef}>
          {filteredDoctors.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
              {filteredDoctors.map((doctor, i) => (
                <DoctorCard
                  key={doctor.id}
                  doctor={doctor}
                  index={i}
                  isVisible={gridVisible}
                  onSelect={() => onSelectDoctor(doctor)}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-24">
              <div className="w-16 h-16 rounded-2xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-center mx-auto mb-6">
                <Search className="w-6 h-6 text-white/20" />
              </div>
              <h3 className="text-white/60 font-body font-medium text-lg mb-2">No doctors found</h3>
              <p className="text-white/30 font-body font-light text-sm mb-6">
                Try adjusting your search or filter criteria.
              </p>
              <button
                onClick={clearFilters}
                className="text-brand-teal font-body text-sm font-medium hover:underline"
              >
                Reset all filters
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

/* ── Filter Select Component ── */
const FilterSelect = ({
  label,
  value,
  onChange,
  options,
  formatOption,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
  formatOption?: (v: string) => string;
}) => (
  <div className="relative">
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full appearance-none bg-white/[0.03] border border-white/[0.06] rounded-xl px-4 py-3 text-white/70 font-body text-sm font-light focus:outline-none focus:border-brand-teal/30 transition-all duration-300 cursor-pointer pr-10"
      style={{ colorScheme: 'dark' }}
    >
      <option value="" className="bg-neutral-900">{label}</option>
      {options.map((opt) => (
        <option key={opt} value={opt} className="bg-neutral-900">
          {formatOption ? formatOption(opt) : opt}
        </option>
      ))}
    </select>
    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 pointer-events-none" />
  </div>
);

/* ── Doctor Card Component ── */
const DoctorCard = ({
  doctor,
  index,
  isVisible,
  onSelect,
}: {
  doctor: Doctor;
  index: number;
  isVisible: boolean;
  onSelect: () => void;
}) => {
  const colors = getColorClasses(doctor.accentColor);

  return (
    <div
      className="liquid-glass-card rounded-2xl p-7 group cursor-pointer"
      onClick={onSelect}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
        transition: `all 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${Math.min(index, 8) * 80}ms`,
      }}
    >
      {/* Top Row: Avatar + Name */}
      <div className="flex items-start gap-4 mb-5">
        <div
          className={`w-14 h-14 rounded-2xl ${colors.bg} border ${colors.border} flex items-center justify-center flex-shrink-0`}
        >
          <span className={`${colors.text} font-heading italic text-xl`}>
            {doctor.initials}
          </span>
        </div>
        <div className="min-w-0">
          <h3 className="text-white font-body font-semibold text-base leading-snug group-hover:text-brand-teal-light transition-colors duration-300 truncate">
            {doctor.name}
          </h3>
          <p className="text-white/40 font-body font-light text-xs mt-0.5">{doctor.title}</p>
        </div>
      </div>

      {/* Specialty Badge */}
      <div className="flex items-center gap-2 mb-4 flex-wrap">
        <span
          className={`inline-flex items-center px-3 py-1 rounded-full text-[10px] font-body font-medium tracking-wider uppercase ${colors.bg} ${colors.text} border ${colors.border}`}
        >
          {doctor.specialty}
        </span>
        <span className="inline-flex items-center gap-1 text-white/30 font-body text-[11px] font-light">
          <Star className="w-3 h-3 fill-brand-gold text-brand-gold" />
          {doctor.rating}
          <span className="text-white/20">({doctor.reviewCount})</span>
        </span>
      </div>

      {/* Info Grid */}
      <div className="space-y-2.5 mb-5">
        <div className="flex items-center gap-2 text-white/35 font-body text-xs font-light">
          <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
          <span className="truncate">{doctor.branch}</span>
        </div>
        <div className="flex items-center gap-2 text-white/35 font-body text-xs font-light">
          <Clock className="w-3.5 h-3.5 flex-shrink-0" />
          <span>{doctor.experience} years experience</span>
        </div>
        <div className="flex items-center gap-2 text-white/35 font-body text-xs font-light">
          <Globe className="w-3.5 h-3.5 flex-shrink-0" />
          <span className="truncate">{doctor.languages.join(', ')}</span>
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-4 border-t border-white/[0.05]">
        <span className="text-white/25 font-body text-xs font-light">{doctor.availability}</span>
        <span className="inline-flex items-center gap-1.5 text-brand-teal font-body text-xs font-medium group-hover:gap-3 transition-all duration-300">
          View Profile
          <ArrowUpRight className="w-3.5 h-3.5" />
        </span>
      </div>
    </div>
  );
};

export default DoctorDirectory;
