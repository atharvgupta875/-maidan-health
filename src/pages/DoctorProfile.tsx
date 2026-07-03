import { useTranslation } from 'react-i18next';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Star,
  MapPin,
  Clock,
  Globe,
  GraduationCap,
  CalendarDays,
  ArrowUpRight,
  Stethoscope,
  DollarSign,
  ChevronRight,
  ArrowLeft,
} from 'lucide-react';
import { getDoctors, getColorClasses } from '../data/doctors';

const DoctorProfile = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  const doctors = getDoctors(i18n.language);
  const doctor = doctors.find(d => d.id === id);

  if (!doctor) {
    return (
      <div className="pt-40 pb-24 text-center min-h-[60vh] flex flex-col items-center justify-center">
        <h2 className="text-3xl text-white font-heading italic mb-4">Doctor Not Found</h2>
        <button onClick={() => navigate('/doctors')} className="text-brand-teal hover:text-white transition-colors">
          &larr; Back to Directory
        </button>
      </div>
    );
  }

  const colors = getColorClasses(doctor.accentColor);

  return (
    <div className="pt-24 pb-16 min-h-screen">
      {/* Container */}
      <div
        className="relative z-10 w-full max-w-4xl mx-auto my-6 md:my-12 overflow-hidden rounded-3xl bg-neutral-950 border border-white/[0.06] animate-fade-up shadow-2xl"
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

        {/* Hero Section */}
        <div className="px-8 pt-10 pb-8">
          <div className="flex flex-col sm:flex-row items-start gap-6 mb-8">
            {/* Avatar */}
            <div
              className={`w-20 h-20 rounded-2xl ${colors.bg} border ${colors.border} flex items-center justify-center flex-shrink-0`}
            >
              <span className={`${colors.text} font-heading italic text-3xl`}>
                {doctor.initials}
              </span>
            </div>

            {/* Name & Title */}
            <div>
              <h2 className="text-2xl md:text-3xl font-heading italic text-white tracking-tight leading-tight mb-1">
                {doctor.name}
              </h2>
              <p className="text-white/50 font-body font-light text-sm mb-3">{doctor.title}</p>

              <div className="flex items-center gap-3 flex-wrap">
                <span
                  className={`inline-flex items-center px-3 py-1 rounded-full text-[10px] font-body font-medium tracking-wider uppercase ${colors.bg} ${colors.text} border ${colors.border}`}
                >
                  {doctor.specialty}
                </span>
                <span className="inline-flex items-center gap-1 text-white/40 font-body text-xs">
                  <Star className="w-3 h-3 fill-brand-gold text-brand-gold" />
                  {doctor.rating}
                  <span className="text-white/25">({doctor.reviewCount} reviews)</span>
                </span>
              </div>
            </div>
          </div>

          {/* Quick Stats Row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
            <QuickStat
              icon={Clock}
              label="Experience"
              value={`${doctor.experience} Years`}
            />
            <QuickStat
              icon={MapPin}
              label="Branch"
              value={doctor.branch.split(' ').slice(0, 2).join(' ')}
            />
            <QuickStat
              icon={DollarSign}
              label="Consultation"
              value={doctor.consultationFee}
            />
            <QuickStat
              icon={CalendarDays}
              label="Available"
              value={doctor.availability}
            />
          </div>

          {/* Bio */}
          <div className="mb-8">
            <h3 className="text-white font-body font-semibold text-sm uppercase tracking-wider mb-3">
              About
            </h3>
            <p className="text-white/45 font-body font-light text-sm leading-relaxed">
              {doctor.bio}
            </p>
          </div>

          {/* {t('doctorDetail.specializations', 'Specializations')} */}
          <div className="mb-8">
            <h3 className="text-white font-body font-semibold text-sm uppercase tracking-wider mb-3 flex items-center gap-2">
              <Stethoscope className="w-4 h-4 text-brand-teal" />
              Specializations
            </h3>
            <div className="flex flex-wrap gap-2">
              {doctor.specializations.map((spec) => (
                <span
                  key={spec}
                  className="px-3 py-1.5 rounded-lg bg-white/[0.03] border border-white/[0.06] text-white/50 font-body text-xs font-light"
                >
                  {spec}
                </span>
              ))}
            </div>
          </div>

          {/* Education */}
          <div className="mb-8">
            <h3 className="text-white font-body font-semibold text-sm uppercase tracking-wider mb-3 flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-brand-teal" />
              Education & Training
            </h3>
            <div className="space-y-2">
              {doctor.education.map((edu) => (
                <div
                  key={edu}
                  className="flex items-start gap-3 text-white/45 font-body text-sm font-light"
                >
                  <ChevronRight className="w-3.5 h-3.5 text-brand-teal/50 flex-shrink-0 mt-0.5" />
                  {edu}
                </div>
              ))}
            </div>
          </div>

          {/* Languages */}
          <div className="mb-8">
            <h3 className="text-white font-body font-semibold text-sm uppercase tracking-wider mb-3 flex items-center gap-2">
              <Globe className="w-4 h-4 text-brand-teal" />
              Languages
            </h3>
            <div className="flex flex-wrap gap-2">
              {doctor.languages.map((lang) => (
                <span
                  key={lang}
                  className="px-3 py-1.5 rounded-lg bg-brand-teal/5 border border-brand-teal/10 text-brand-teal/70 font-body text-xs font-light"
                >
                  {lang}
                </span>
              ))}
            </div>
          </div>

          {/* {t('doctorDetail.schedule', 'Schedule')} */}
          <div className="mb-10">
            <h3 className="text-white font-body font-semibold text-sm uppercase tracking-wider mb-3 flex items-center gap-2">
              <CalendarDays className="w-4 h-4 text-brand-teal" />
              {t('doctorDetail.weeklySchedule', 'Weekly Schedule')}
            </h3>
            <div className="rounded-2xl border border-white/[0.06] overflow-hidden">
              {doctor.schedule.map((slot, i) => (
                <div
                  key={slot.day}
                  className={`flex items-center justify-between px-5 py-3.5 ${
                    i < doctor.schedule.length - 1 ? 'border-b border-white/[0.04]' : ''
                  }`}
                >
                  <span className="text-white/60 font-body text-sm font-medium">
                    {slot.day}
                  </span>
                  <span className="text-white/35 font-body text-sm font-light">{slot.time}</span>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="flex flex-col sm:flex-row gap-3">
            <a href="#appointment" className="flex-1 bg-brand-teal hover:bg-brand-teal-dark text-white rounded-xl px-6 py-4 text-sm font-body font-medium flex items-center justify-center gap-2 transition-all duration-300 hover:shadow-lg hover:shadow-brand-teal/20">
              Book Appointment
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <a href="tel:+1800000000" className="flex-1 liquid-glass-strong rounded-xl px-6 py-4 text-sm font-body font-medium text-white flex items-center justify-center gap-2 hover:bg-white/10 transition-all duration-300">
              Request Callback
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ── Quick Stat Card ── */
const QuickStat = ({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Clock;
  label: string;
  value: string;
}) => (
  <div className="rounded-xl bg-white/[0.02] border border-white/[0.05] p-4 text-center">
    <Icon className="w-4 h-4 text-brand-teal/60 mx-auto mb-2" />
    <div className="text-white/70 font-body font-medium text-sm mb-0.5">{value}</div>
    <div className="text-white/25 font-body font-light text-[10px] uppercase tracking-wider">
      {label}
    </div>
  </div>
);

export default DoctorProfile;
