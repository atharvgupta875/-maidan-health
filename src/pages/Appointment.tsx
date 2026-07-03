import { useState, useEffect, useCallback, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  MapPin,
  Stethoscope,
  User,
  CalendarDays,
  Clock,
  ClipboardCheck,
  CheckCircle2,
  ChevronRight,
  ChevronLeft,
  ArrowUpRight,
  Star,
  Building2,
  Phone,
  Mail,
  Shield,
  Sparkles,
  Heart,
} from 'lucide-react';
import { getColorClasses, getDoctors, getBranches, getSpecialties } from '../data/doctors';
import { useTranslation } from 'react-i18next';
import type { Doctor } from '../data/doctors';

/* ─────────────────────────────────────────────
   Types
   ───────────────────────────────────────────── */

interface BookingData {
  branch: string;
  specialty: string;
  doctor: Doctor | null;
  date: string;
  time: string;
  patient: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    dob: string;
    reason: string;
    insurance: string;
    isNewPatient: boolean;
  };
}



const STEPS = [
  { id: 'branch', label: 'Branch', icon: Building2 },
  { id: 'specialty', label: 'Specialty', icon: Stethoscope },
  { id: 'doctor', label: 'Doctor', icon: User },
  { id: 'datetime', label: 'Date & Time', icon: CalendarDays },
  { id: 'patient', label: 'Your Info', icon: ClipboardCheck },
  { id: 'confirm', label: 'Confirm', icon: CheckCircle2 },
] as const;

const initialPatient = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  dob: '',
  reason: '',
  insurance: '',
  isNewPatient: true,
};

/* ═══════════════════════════════════════════════
   Main Component
   ═══════════════════════════════════════════════ */

export default function AppointmentBooking() {
  useTranslation(); // ensure context is available to sub-components
  const navigate = useNavigate();

  const [currentStep, setCurrentStep] = useState(0);
  const [showSuccess, setShowSuccess] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [booking, setBooking] = useState<BookingData>({
    branch: '',
    specialty: '',
    doctor: null,
    date: '',
    time: '',
    patient: { ...initialPatient },
  });

  // Lock scroll - REMOVED (No longer a modal)


  const canProceed = useMemo(() => {
    switch (currentStep) {
      case 0: return !!booking.branch;
      case 1: return !!booking.specialty;
      case 2: return !!booking.doctor;
      case 3: return !!booking.date && !!booking.time;
      case 4: return !!(
        booking.patient.firstName &&
        booking.patient.lastName &&
        booking.patient.email &&
        booking.patient.phone
      );
      case 5: return true;
      default: return false;
    }
  }, [currentStep, booking]);

  const goNext = useCallback(() => {
    if (!canProceed) return;
    if (currentStep === 5) {
      setIsAnimating(true);
      setTimeout(() => {
        setShowSuccess(true);
        setIsAnimating(false);
      }, 400);
      return;
    }
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentStep(s => Math.min(s + 1, 5));
      setIsAnimating(false);
    }, 200);
  }, [canProceed, currentStep]);

  const goBack = useCallback(() => {
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentStep(s => Math.max(s - 1, 0));
      setIsAnimating(false);
    }, 200);
  }, []);

  const updateBooking = useCallback(<K extends keyof BookingData>(key: K, value: BookingData[K]) => {
    setBooking(prev => ({ ...prev, [key]: value }));
  }, []);

  const updatePatient = useCallback((field: string, value: string | boolean) => {
    setBooking(prev => ({
      ...prev,
      patient: { ...prev.patient, [field]: value },
    }));
  }, []);

  if (showSuccess) {
    return (
      <div className="pt-32 pb-24 px-6 min-h-screen">
        <SuccessScreen booking={booking} onClose={() => navigate('/')} />
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 px-6 md:px-12 lg:px-16 min-h-screen flex items-center justify-center">
      <div
        className="relative z-10 w-full max-w-4xl mx-auto flex flex-col rounded-3xl bg-neutral-950 border border-white/[0.06] animate-fade-up overflow-hidden shadow-2xl"
        style={{ animationDuration: '0.4s', minHeight: '600px' }}
      >
        {/* ── Header ── */}
        <div className="flex-shrink-0 px-6 md:px-8 pt-6 pb-4 border-b border-white/[0.04]">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-xl md:text-2xl font-heading italic text-white tracking-tight">
                Book Appointment
              </h2>
              <p className="text-white/30 font-body font-light text-xs mt-0.5">
                Step {currentStep + 1} of {STEPS.length}
              </p>
            </div>
          </div>

          {/* Progress Bar */}
          <ProgressBar currentStep={currentStep} />
        </div>

        {/* ── Content ── */}
        <div
          className={`flex-1 overflow-y-auto px-6 md:px-8 py-6 transition-all duration-200 ${
            isAnimating ? 'opacity-0 translate-y-2' : 'opacity-100 translate-y-0'
          }`}
        >
          {currentStep === 0 && (
            <BranchStep selected={booking.branch} onSelect={v => updateBooking('branch', v)} />
          )}
          {currentStep === 1 && (
            <SpecialtyStep selected={booking.specialty} onSelect={v => updateBooking('specialty', v)} />
          )}
          {currentStep === 2 && (
            <DoctorStep
              branch={booking.branch}
              specialty={booking.specialty}
              selected={booking.doctor}
              onSelect={v => updateBooking('doctor', v)}
            />
          )}
          {currentStep === 3 && (
            <DateTimeStep
              date={booking.date}
              time={booking.time}
              onDateChange={v => updateBooking('date', v)}
              onTimeChange={v => updateBooking('time', v)}
            />
          )}
          {currentStep === 4 && (
            <PatientStep patient={booking.patient} onUpdate={updatePatient} />
          )}
          {currentStep === 5 && <ConfirmStep booking={booking} />}
        </div>

        {/* ── Footer Navigation ── */}
        <div className="flex-shrink-0 px-6 md:px-8 py-4 border-t border-white/[0.04] flex items-center justify-between">
          <button
            onClick={goBack}
            disabled={currentStep === 0}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-body font-medium transition-all duration-300 ${
              currentStep === 0
                ? 'text-white/15 cursor-not-allowed'
                : 'text-white/50 hover:text-white hover:bg-white/[0.05] border border-transparent hover:border-white/[0.08]'
            }`}
          >
            <ChevronLeft className="w-4 h-4" />
            Back
          </button>

          <button
            onClick={goNext}
            disabled={!canProceed}
            className={`flex items-center gap-2 px-7 py-3 rounded-full text-sm font-body font-medium transition-all duration-300 ${
              canProceed
                ? 'bg-brand-teal hover:bg-brand-teal-dark text-white hover:shadow-lg hover:shadow-brand-teal/20 hover:-translate-y-0.5'
                : 'bg-white/[0.05] text-white/20 cursor-not-allowed'
            }`}
          >
            {currentStep === 5 ? 'Confirm Booking' : 'Continue'}
            {currentStep === 5 ? <CheckCircle2 className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </div>
  );
};

/* ═══════════════════════════════════════════════
   Progress Bar
   ═══════════════════════════════════════════════ */

const ProgressBar = ({ currentStep }: { currentStep: number }) => (
  <div className="flex items-center gap-1.5">
    {STEPS.map((step, i) => {
      const Icon = step.icon;
      const isActive = i === currentStep;
      const isDone = i < currentStep;
      return (
        <div key={step.id} className="flex items-center gap-1.5 flex-1">
          <div className={`flex items-center gap-1.5 transition-all duration-300 ${
            isActive ? 'text-white' : isDone ? 'text-brand-teal' : 'text-white/15'
          }`}>
            <div className={`w-7 h-7 rounded-lg flex items-center justify-center transition-all duration-300 ${
              isActive
                ? 'bg-brand-teal/15 border border-brand-teal/30'
                : isDone
                  ? 'bg-brand-teal/10 border border-brand-teal/20'
                  : 'bg-white/[0.02] border border-white/[0.05]'
            }`}>
              {isDone ? (
                <CheckCircle2 className="w-3.5 h-3.5 text-brand-teal" />
              ) : (
                <Icon className="w-3 h-3" />
              )}
            </div>
            <span className={`font-body text-[10px] font-medium tracking-wider uppercase hidden lg:block ${
              isActive ? 'text-white/70' : isDone ? 'text-brand-teal/60' : 'text-white/15'
            }`}>
              {step.label}
            </span>
          </div>
          {i < STEPS.length - 1 && (
            <div className={`flex-1 h-px transition-colors duration-500 ${
              isDone ? 'bg-brand-teal/30' : 'bg-white/[0.04]'
            }`} />
          )}
        </div>
      );
    })}
  </div>
);

/* ═══════════════════════════════════════════════
   Step 1: Branch
   ═══════════════════════════════════════════════ */

const branchMeta: Record<string, { tagline: string; accent: string }> = {
  'Downtown Medical Center': { tagline: 'Flagship Campus • 200 beds', accent: 'teal' },
  'Westfield Clinic': { tagline: 'Precision Oncology Hub', accent: 'pink' },
  'North Ridge Hospital': { tagline: 'Orthopedic Excellence', accent: 'amber' },
  'Lakeside Health Hub': { tagline: 'Family & Pediatric Care', accent: 'sky' },
  'Eastgate Specialty Center': { tagline: 'Dermatology & Aesthetics', accent: 'rose' },
  'South Valley Campus': { tagline: 'Gastro & Digestive Health', accent: 'indigo' },
  'Central Diagnostics': { tagline: 'Vision & Eye Care', accent: 'lime' },
};

const BranchStep = ({ selected, onSelect }: { selected: string; onSelect: (v: string) => void }) => {
  const { i18n } = useTranslation();
  const branches = useMemo(() => getBranches(i18n.language), [i18n.language]);
  return (
  <div>
    <StepHeader
      icon={Building2}
      title="Choose a Branch"
      subtitle="Select the Maidan Health location most convenient for you."
    />
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6">
      {branches.map((branch) => {
        const meta = branchMeta[branch] || { tagline: '', accent: 'teal' };
        const colors = getColorClasses(meta.accent);
        const isSelected = selected === branch;
        return (
          <button
            key={branch}
            onClick={() => onSelect(branch)}
            className={`text-left p-5 rounded-2xl border transition-all duration-300 group ${
              isSelected
                ? 'bg-white/[0.06] border-brand-teal/30 shadow-lg shadow-brand-teal/5'
                : 'bg-white/[0.02] border-white/[0.05] hover:bg-white/[0.04] hover:border-white/[0.10]'
            }`}
          >
            <div className="flex items-start gap-3">
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 border ${
                isSelected ? 'bg-brand-teal/15 border-brand-teal/30' : `${colors.bg} ${colors.border}`
              }`}>
                {isSelected ? (
                  <CheckCircle2 className="w-4 h-4 text-brand-teal" />
                ) : (
                  <MapPin className={`w-4 h-4 ${colors.text}`} />
                )}
              </div>
              <div>
                <h4 className={`font-body font-medium text-sm transition-colors ${
                  isSelected ? 'text-white' : 'text-white/70 group-hover:text-white'
                }`}>
                  {branch}
                </h4>
                <p className="text-white/30 font-body font-light text-[11px] mt-0.5">{meta.tagline}</p>
              </div>
            </div>
          </button>
        );
      })}
    </div>
  </div>
  );
};

/* ═══════════════════════════════════════════════
   Step 2: Specialty
   ═══════════════════════════════════════════════ */

const specialtyColors: Record<string, string> = {
  Cardiology: 'rose',
  Neurology: 'purple',
  Orthopedics: 'amber',
  Oncology: 'pink',
  Pediatrics: 'sky',
  'Emergency Medicine': 'emerald',
  Dermatology: 'rose',
  Gastroenterology: 'indigo',
  Pulmonology: 'orange',
  Urology: 'cyan',
  ENT: 'violet',
  Ophthalmology: 'lime',
};

const SpecialtyStep = ({ selected, onSelect }: { selected: string; onSelect: (v: string) => void }) => {
  const { i18n } = useTranslation();
  const specialties = useMemo(() => getSpecialties(i18n.language), [i18n.language]);
  // Filter specialties to those with doctors in selected branch (optional enhancement)
  return (
    <div>
      <StepHeader
        icon={Stethoscope}
        title="Choose a Specialty"
        subtitle="What type of care are you looking for?"
      />
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-6">
        {specialties.map((spec) => {
          const accent = specialtyColors[spec] || 'teal';
          const colors = getColorClasses(accent);
          const isSelected = selected === spec;
          return (
            <button
              key={spec}
              onClick={() => onSelect(spec)}
              className={`text-center p-5 rounded-2xl border transition-all duration-300 group ${
                isSelected
                  ? 'bg-white/[0.06] border-brand-teal/30 shadow-lg shadow-brand-teal/5'
                  : 'bg-white/[0.02] border-white/[0.05] hover:bg-white/[0.04] hover:border-white/[0.10]'
              }`}
            >
              <div className={`w-10 h-10 rounded-xl mx-auto mb-3 flex items-center justify-center border ${
                isSelected ? 'bg-brand-teal/15 border-brand-teal/30' : `${colors.bg} ${colors.border}`
              }`}>
                {isSelected ? (
                  <CheckCircle2 className="w-4 h-4 text-brand-teal" />
                ) : (
                  <Stethoscope className={`w-4 h-4 ${colors.text}`} />
                )}
              </div>
              <h4 className={`font-body font-medium text-xs transition-colors ${
                isSelected ? 'text-white' : 'text-white/60 group-hover:text-white'
              }`}>
                {spec}
              </h4>
            </button>
          );
        })}
      </div>
    </div>
  );
};

/* ═══════════════════════════════════════════════
   Step 3: Doctor
   ═══════════════════════════════════════════════ */

const DoctorStep = ({
  branch,
  specialty,
  selected,
  onSelect,
}: {
  branch: string;
  specialty: string;
  selected: Doctor | null;
  onSelect: (d: Doctor) => void;
}) => {
  const { i18n } = useTranslation();
  const doctors = useMemo(() => getDoctors(i18n.language), [i18n.language]);

  const filteredDoctors = useMemo(() =>
    doctors.filter(d => d.branch === branch && d.specialty === specialty),
    [doctors, branch, specialty],
  );

  const allSpecialtyDoctors = useMemo(() =>
    doctors.filter(d => d.specialty === specialty && d.branch !== branch),
    [doctors, branch, specialty],
  );

  return (
    <div>
      <StepHeader
        icon={User}
        title="Choose Your Doctor"
        subtitle={`${specialty} specialists at ${branch.split(' ').slice(0, 2).join(' ')}`}
      />

      {filteredDoctors.length > 0 ? (
        <div className="space-y-3 mt-6">
          {filteredDoctors.map((doc) => (
            <DoctorOptionCard key={doc.id} doctor={doc} isSelected={selected?.id === doc.id} onSelect={() => onSelect(doc)} />
          ))}
        </div>
      ) : (
        <div className="mt-6">
          <div className="rounded-2xl bg-white/[0.02] border border-white/[0.05] p-6 text-center mb-6">
            <p className="text-white/40 font-body font-light text-sm mb-2">
              No {specialty} specialists are currently based at this branch.
            </p>
            <p className="text-white/25 font-body font-light text-xs">
              You can select a specialist from another branch below.
            </p>
          </div>
          {allSpecialtyDoctors.length > 0 && (
            <>
              <p className="text-white/30 font-body text-xs font-medium uppercase tracking-wider mb-3">
                Available at other branches
              </p>
              <div className="space-y-3">
                {allSpecialtyDoctors.map((doc) => (
                  <DoctorOptionCard key={doc.id} doctor={doc} isSelected={selected?.id === doc.id} onSelect={() => onSelect(doc)} showBranch />
                ))}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
};

const DoctorOptionCard = ({
  doctor,
  isSelected,
  onSelect,
  showBranch,
}: {
  doctor: Doctor;
  isSelected: boolean;
  onSelect: () => void;
  showBranch?: boolean;
}) => {
  const colors = getColorClasses(doctor.accentColor);
  return (
    <button
      onClick={onSelect}
      className={`w-full text-left p-5 rounded-2xl border transition-all duration-300 group ${
        isSelected
          ? 'bg-white/[0.06] border-brand-teal/30 shadow-lg shadow-brand-teal/5'
          : 'bg-white/[0.02] border-white/[0.05] hover:bg-white/[0.04] hover:border-white/[0.10]'
      }`}
    >
      <div className="flex items-center gap-4">
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 border ${
          isSelected ? 'bg-brand-teal/15 border-brand-teal/30' : `${colors.bg} ${colors.border}`
        }`}>
          {isSelected ? (
            <CheckCircle2 className="w-5 h-5 text-brand-teal" />
          ) : (
            <span className={`${colors.text} font-heading italic text-lg`}>{doctor.initials}</span>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <h4 className={`font-body font-medium text-sm transition-colors ${
            isSelected ? 'text-white' : 'text-white/70 group-hover:text-white'
          }`}>
            {doctor.name}
          </h4>
          <p className="text-white/30 font-body font-light text-xs mt-0.5">{doctor.title}</p>
          {showBranch && (
            <p className="text-white/20 font-body font-light text-[10px] mt-1 flex items-center gap-1">
              <MapPin className="w-3 h-3" /> {doctor.branch}
            </p>
          )}
        </div>
        <div className="flex-shrink-0 text-right">
          <div className="flex items-center gap-1 text-white/30 font-body text-[11px]">
            <Star className="w-3 h-3 fill-brand-gold text-brand-gold" />
            {doctor.rating}
          </div>
          <p className="text-white/20 font-body font-light text-[10px] mt-0.5">{doctor.experience}y exp</p>
        </div>
      </div>
    </button>
  );
};

/* ═══════════════════════════════════════════════
   Step 4: Date & Time
   ═══════════════════════════════════════════════ */

const generateDates = () => {
  const dates: { date: string; label: string; dayName: string; isToday: boolean }[] = [];
  const now = new Date();
  for (let i = 0; i < 14; i++) {
    const d = new Date(now);
    d.setDate(d.getDate() + i);
    const dayName = d.toLocaleDateString('en-US', { weekday: 'short' });
    if (dayName === 'Sun') continue; // Skip Sundays
    dates.push({
      date: d.toISOString().split('T')[0],
      label: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      dayName,
      isToday: i === 0,
    });
  }
  return dates;
};

const timeSlots = [
  '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM',
  '11:00 AM', '11:30 AM',
  '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM',
  '4:00 PM', '4:30 PM', '5:00 PM',
];

const DateTimeStep = ({
  date,
  time,
  onDateChange,
  onTimeChange,
}: {
  date: string;
  time: string;
  onDateChange: (v: string) => void;
  onTimeChange: (v: string) => void;
}) => {
  const dates = useMemo(generateDates, []);

  // Simulate some slots being unavailable
  const unavailableSlots = useMemo(() => {
    const set = new Set<string>();
    timeSlots.forEach((slot, i) => {
      if (Math.sin(i * 7 + date.length) > 0.5) set.add(slot);
    });
    return set;
  }, [date]);

  return (
    <div>
      <StepHeader
        icon={CalendarDays}
        title="Pick Date & Time"
        subtitle="Select your preferred appointment slot."
      />

      {/* Date selector */}
      <div className="mt-6 mb-8">
        <label className="text-white/40 font-body text-xs font-medium uppercase tracking-wider block mb-3">
          Select Date
        </label>
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide -mx-2 px-2">
          {dates.map((d) => (
            <button
              key={d.date}
              onClick={() => { onDateChange(d.date); if (time && unavailableSlots.has(time)) onTimeChange(''); }}
              className={`flex-shrink-0 w-[72px] py-3 rounded-xl text-center border transition-all duration-300 ${
                date === d.date
                  ? 'bg-brand-teal/15 border-brand-teal/30 shadow-lg shadow-brand-teal/5'
                  : 'bg-white/[0.02] border-white/[0.05] hover:bg-white/[0.04] hover:border-white/[0.10]'
              }`}
            >
              <div className={`font-body text-[10px] font-medium uppercase tracking-wider mb-0.5 ${
                date === d.date ? 'text-brand-teal' : 'text-white/25'
              }`}>
                {d.dayName}
              </div>
              <div className={`font-body text-sm font-semibold ${
                date === d.date ? 'text-white' : 'text-white/60'
              }`}>
                {d.label.split(' ')[1]}
              </div>
              <div className={`font-body text-[10px] font-light ${
                date === d.date ? 'text-white/50' : 'text-white/20'
              }`}>
                {d.label.split(' ')[0]}
              </div>
              {d.isToday && (
                <div className="mt-1 mx-auto w-1 h-1 rounded-full bg-brand-teal" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Time selector */}
      {date && (
        <div>
          <label className="text-white/40 font-body text-xs font-medium uppercase tracking-wider block mb-3">
            Select Time
          </label>

          <div className="mb-3 flex items-center gap-4">
            <span className="text-white/25 font-body text-[10px] flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-brand-teal/40" /> Available
            </span>
            <span className="text-white/25 font-body text-[10px] flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-white/10" /> Booked
            </span>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2">
            {timeSlots.map((slot) => {
              const isUnavailable = unavailableSlots.has(slot);
              const isSelected = time === slot;
              return (
                <button
                  key={slot}
                  onClick={() => !isUnavailable && onTimeChange(slot)}
                  disabled={isUnavailable}
                  className={`py-3 px-2 rounded-xl text-center font-body text-xs transition-all duration-300 border ${
                    isSelected
                      ? 'bg-brand-teal/15 border-brand-teal/30 text-white font-medium shadow-lg shadow-brand-teal/5'
                      : isUnavailable
                        ? 'bg-white/[0.01] border-white/[0.03] text-white/15 cursor-not-allowed line-through'
                        : 'bg-white/[0.02] border-white/[0.05] text-white/50 hover:bg-white/[0.04] hover:border-white/[0.10] hover:text-white/80'
                  }`}
                >
                  {slot}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

/* ═══════════════════════════════════════════════
   Step 5: Patient Info
   ═══════════════════════════════════════════════ */

const PatientStep = ({
  patient,
  onUpdate,
}: {
  patient: BookingData['patient'];
  onUpdate: (field: string, value: string | boolean) => void;
}) => (
  <div>
    <StepHeader
      icon={ClipboardCheck}
      title="Your Information"
      subtitle="Please provide your details for the appointment."
    />

    <div className="mt-6 space-y-5">
      {/* New/Returning toggle */}
      <div className="flex items-center gap-3 p-4 rounded-2xl bg-white/[0.02] border border-white/[0.05]">
        <span className="text-white/40 font-body text-xs font-light flex-shrink-0">I am a:</span>
        <div className="flex gap-2">
          {[true, false].map((isNew) => (
            <button
              key={String(isNew)}
              onClick={() => onUpdate('isNewPatient', isNew)}
              className={`px-4 py-2 rounded-lg font-body text-xs font-medium transition-all duration-300 border ${
                patient.isNewPatient === isNew
                  ? 'bg-brand-teal/15 border-brand-teal/25 text-white'
                  : 'bg-white/[0.02] border-white/[0.05] text-white/40 hover:text-white/70'
              }`}
            >
              {isNew ? 'New Patient' : 'Returning Patient'}
            </button>
          ))}
        </div>
      </div>

      {/* Name row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormField label="First Name" value={patient.firstName} onChange={v => onUpdate('firstName', v)} required placeholder="John" />
        <FormField label="Last Name" value={patient.lastName} onChange={v => onUpdate('lastName', v)} required placeholder="Smith" />
      </div>

      {/* Contact row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormField label="Email" type="email" value={patient.email} onChange={v => onUpdate('email', v)} required placeholder="john@example.com" icon={Mail} />
        <FormField label="Phone" type="tel" value={patient.phone} onChange={v => onUpdate('phone', v)} required placeholder="+1 (555) 000-0000" icon={Phone} />
      </div>

      {/* Date of Birth */}
      <FormField label="Date of Birth" type="date" value={patient.dob} onChange={v => onUpdate('dob', v)} placeholder="MM/DD/YYYY" />

      {/* Insurance */}
      <FormField label="Insurance Provider (optional)" value={patient.insurance} onChange={v => onUpdate('insurance', v)} placeholder="e.g. Blue Cross Blue Shield" icon={Shield} />

      {/* Reason */}
      <div>
        <label className="text-white/40 font-body text-xs font-medium uppercase tracking-wider block mb-2">
          Reason for Visit (optional)
        </label>
        <textarea
          value={patient.reason}
          onChange={e => onUpdate('reason', e.target.value)}
          rows={3}
          placeholder="Briefly describe your symptoms or reason for the appointment..."
          className="w-full bg-white/[0.03] border border-white/[0.06] rounded-xl px-4 py-3 text-white font-body text-sm font-light placeholder:text-white/20 focus:outline-none focus:border-brand-teal/30 focus:bg-white/[0.05] transition-all duration-300 resize-none"
          style={{ colorScheme: 'dark' }}
        />
      </div>
    </div>
  </div>
);

const FormField = ({
  label,
  value,
  onChange,
  placeholder,
  type = 'text',
  required,
  icon: Icon,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
  required?: boolean;
  icon?: typeof Mail;
}) => (
  <div>
    <label className="text-white/40 font-body text-xs font-medium uppercase tracking-wider block mb-2">
      {label} {required && <span className="text-brand-teal">*</span>}
    </label>
    <div className="relative">
      {Icon && (
        <Icon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
      )}
      <input
        type={type}
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        className={`w-full bg-white/[0.03] border border-white/[0.06] rounded-xl ${
          Icon ? 'pl-10' : 'pl-4'
        } pr-4 py-3 text-white font-body text-sm font-light placeholder:text-white/20 focus:outline-none focus:border-brand-teal/30 focus:bg-white/[0.05] transition-all duration-300`}
        style={{ colorScheme: 'dark' }}
      />
    </div>
  </div>
);

/* ═══════════════════════════════════════════════
   Step 6: Confirmation
   ═══════════════════════════════════════════════ */

const ConfirmStep = ({ booking }: { booking: BookingData }) => {
  const formattedDate = booking.date
    ? new Date(booking.date + 'T12:00:00').toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      })
    : '';

  return (
    <div>
      <StepHeader
        icon={CheckCircle2}
        title="Review & Confirm"
        subtitle="Please review your appointment details before confirming."
      />

      <div className="mt-6 space-y-4">
        {/* Appointment Summary Card */}
        <div className="rounded-2xl border border-white/[0.06] overflow-hidden">
          <div className="p-5 bg-brand-teal/5 border-b border-white/[0.04]">
            <div className="flex items-center gap-2 text-brand-teal font-body text-xs font-medium uppercase tracking-wider">
              <CalendarDays className="w-4 h-4" />
              Appointment Summary
            </div>
          </div>

          <div className="divide-y divide-white/[0.04]">
            <ConfirmRow icon={Building2} label="Branch" value={booking.branch} />
            <ConfirmRow icon={Stethoscope} label="Specialty" value={booking.specialty} />
            <ConfirmRow icon={User} label="Doctor" value={booking.doctor?.name || '—'} />
            <ConfirmRow icon={CalendarDays} label="Date" value={formattedDate} />
            <ConfirmRow icon={Clock} label="Time" value={booking.time} />
          </div>
        </div>

        {/* Patient Summary Card */}
        <div className="rounded-2xl border border-white/[0.06] overflow-hidden">
          <div className="p-5 bg-white/[0.02] border-b border-white/[0.04]">
            <div className="flex items-center gap-2 text-white/50 font-body text-xs font-medium uppercase tracking-wider">
              <ClipboardCheck className="w-4 h-4" />
              Patient Information
            </div>
          </div>

          <div className="divide-y divide-white/[0.04]">
            <ConfirmRow icon={User} label="Name" value={`${booking.patient.firstName} ${booking.patient.lastName}`} />
            <ConfirmRow icon={Mail} label="Email" value={booking.patient.email} />
            <ConfirmRow icon={Phone} label="Phone" value={booking.patient.phone} />
            {booking.patient.insurance && (
              <ConfirmRow icon={Shield} label="Insurance" value={booking.patient.insurance} />
            )}
            {booking.patient.reason && (
              <ConfirmRow icon={ClipboardCheck} label="Reason" value={booking.patient.reason} />
            )}
          </div>
        </div>

        {/* Disclaimer */}
        <div className="flex items-start gap-3 p-4 rounded-xl bg-brand-teal/5 border border-brand-teal/10">
          <Shield className="w-4 h-4 text-brand-teal flex-shrink-0 mt-0.5" />
          <p className="text-white/40 font-body font-light text-xs leading-relaxed">
            By confirming, you agree to our cancellation policy. Appointments can be rescheduled or cancelled up to 4 hours before the scheduled time at no charge.
          </p>
        </div>
      </div>
    </div>
  );
};

const ConfirmRow = ({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Building2;
  label: string;
  value: string;
}) => (
  <div className="flex items-center justify-between px-5 py-4">
    <div className="flex items-center gap-2">
      <Icon className="w-3.5 h-3.5 text-white/20" />
      <span className="text-white/40 font-body text-xs font-light">{label}</span>
    </div>
    <span className="text-white/70 font-body text-sm font-medium text-right max-w-[60%] truncate">{value}</span>
  </div>
);

/* ═══════════════════════════════════════════════
   Success Screen
   ═══════════════════════════════════════════════ */

const SuccessScreen = ({ booking, onClose }: { booking: BookingData; onClose: () => void }) => {
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowContent(true), 300);
    return () => clearTimeout(timer);
  }, []);

  // Lock scroll - REMOVED (We want users to be able to scroll if needed, though this is a full-screen overlay)


  const formattedDate = booking.date
    ? new Date(booking.date + 'T12:00:00').toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      })
    : '';

  const refNumber = `MH-${Date.now().toString(36).toUpperCase().slice(-6)}`;

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center">
      <div className="absolute inset-0 bg-black/90 backdrop-blur-2xl" />

      <div className={`relative z-10 w-full max-w-lg mx-4 text-center transition-all duration-700 ease-out ${
        showContent ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-8 scale-95'
      }`}>
        {/* Success animation */}
        <div className="relative mb-8">
          {/* Outer ring pulse */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-28 h-28 rounded-full border border-brand-teal/20 animate-ping" style={{ animationDuration: '2s' }} />
          </div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-20 h-20 rounded-full border border-brand-teal/10 animate-ping" style={{ animationDuration: '2.5s', animationDelay: '0.5s' }} />
          </div>

          {/* Center checkmark */}
          <div className="relative flex items-center justify-center">
            <div className="w-20 h-20 rounded-full bg-brand-teal/15 border border-brand-teal/30 flex items-center justify-center">
              <CheckCircle2 className="w-10 h-10 text-brand-teal" />
            </div>
          </div>
        </div>

        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-brand-teal/20 bg-brand-teal/5 mb-4">
          <Sparkles className="w-3.5 h-3.5 text-brand-teal" />
          <span className="text-brand-teal font-body text-xs font-medium tracking-wider uppercase">
            Booking Confirmed
          </span>
        </div>

        <h2 className="text-3xl md:text-4xl font-heading italic text-white tracking-tight leading-[0.95] mb-3">
          You're All Set!
        </h2>
        <p className="text-white/40 font-body font-light text-sm max-w-sm mx-auto mb-8">
          Your appointment has been confirmed. A confirmation email has been sent to{' '}
          <span className="text-white/60">{booking.patient.email}</span>.
        </p>

        {/* Summary card */}
        <div className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-6 text-left mb-8">
          <div className="flex items-center justify-between mb-4 pb-4 border-b border-white/[0.04]">
            <span className="text-white/30 font-body text-xs font-light">Reference</span>
            <span className="text-brand-teal font-body text-sm font-semibold tracking-wider">{refNumber}</span>
          </div>

          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-white/30 font-body text-xs font-light">Doctor</span>
              <span className="text-white/70 font-body text-sm font-medium">{booking.doctor?.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/30 font-body text-xs font-light">Date</span>
              <span className="text-white/70 font-body text-sm font-medium">{formattedDate}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/30 font-body text-xs font-light">Time</span>
              <span className="text-white/70 font-body text-sm font-medium">{booking.time}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/30 font-body text-xs font-light">Location</span>
              <span className="text-white/70 font-body text-sm font-medium text-right max-w-[60%]">{booking.branch}</span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            onClick={onClose}
            className="bg-brand-teal hover:bg-brand-teal-dark text-white rounded-full px-8 py-3.5 text-sm font-body font-medium flex items-center gap-2 transition-all duration-300 hover:shadow-lg hover:shadow-brand-teal/20"
          >
            <Heart className="w-4 h-4" />
            Done
          </button>
          <button
            onClick={onClose}
            className="liquid-glass-strong rounded-full px-8 py-3.5 text-sm font-body font-medium text-white flex items-center gap-2 hover:bg-white/10 transition-all duration-300"
          >
            Back to Home
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        <p className="text-white/15 font-body font-light text-[10px] mt-6">
          Need to reschedule? Call us at 1800-000-000 or manage your booking online.
        </p>
      </div>
    </div>
  );
};

/* ═══════════════════════════════════════════════
   Shared Components
   ═══════════════════════════════════════════════ */

const StepHeader = ({
  icon: Icon,
  title,
  subtitle,
}: {
  icon: typeof Building2;
  title: string;
  subtitle: string;
}) => (
  <div>
    <div className="flex items-center gap-2 mb-1">
      <Icon className="w-4 h-4 text-brand-teal" />
      <h3 className="text-white font-body font-semibold text-lg">{title}</h3>
    </div>
    <p className="text-white/30 font-body font-light text-sm">{subtitle}</p>
  </div>
);


