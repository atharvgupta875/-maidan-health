import { useTranslation } from 'react-i18next';
import { useEffect, useRef, memo } from 'react';
import { ArrowUpRight, CalendarDays, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import Hls from 'hls.js';

const getFooterLinks = (t: any) => ({
  [t('footer.services', 'Services')]: ['Cardiology', 'Neurology', 'Orthopedics', 'Oncology', 'Pediatrics', 'Emergency Care'],
  [t('footer.company', 'Company')]:  ['About Us', 'Our Doctors', 'Branches', 'Awards', 'Newsroom', 'Careers'],
  [t('footer.support', 'Support')]:  [t('common.bookAppointment', 'Book Appointment'), 'Patient Portal', 'Insurance', 'FAQs', 'Contact Us'],
});

const CtaFooter = memo(() => {
  const { t } = useTranslation();
  const footerLinks = getFooterLinks(t);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const src = 'https://stream.mux.com/8wrHPCX2dC3msyYU9ObwqNdm00u3ViXvOSHUMRYSEe5Q.m3u8';

    if (Hls.isSupported()) {
      const hls = new Hls({ startLevel: -1 });
      hls.loadSource(src);
      hls.attachMedia(video);
      return () => hls.destroy();
    } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = src;
    }
  }, []);

  return (
    <footer id="appointment" role="contentinfo" aria-label="Site footer and appointment booking">

      {/* ── CTA Section ── */}
      <section
        aria-label="Book an appointment"
        className="relative py-32 px-6 md:px-16 lg:px-24 text-center overflow-hidden"
      >
        {/* Background video */}
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover z-0 opacity-30"
          style={{ willChange: 'opacity' }}
        />

        {/* Top / bottom fades */}
        <div
          aria-hidden="true"
          className="absolute top-0 left-0 right-0 z-[1] pointer-events-none"
          style={{ height: 220, background: 'linear-gradient(to bottom, black, transparent)' }}
        />
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 right-0 z-[1] pointer-events-none"
          style={{ height: 220, background: 'linear-gradient(to top, black, transparent)' }}
        />

        {/* Teal glow */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-[1] pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(13,148,136,0.1) 0%, transparent 70%)',
          }}
        />

        {/* Content */}
        <div className="relative z-10 max-w-4xl mx-auto">
          <span className="text-brand-teal font-body text-xs font-medium tracking-[0.3em] uppercase mb-6 block">
            Start Your Journey
          </span>

          <h2
            className="text-5xl md:text-6xl lg:text-7xl font-heading italic text-white
                       tracking-tight leading-[0.88] max-w-3xl mx-auto mb-5"
          >
            Your Health Journey Starts Here.
          </h2>

          <p className="text-white/50 font-body font-light text-sm md:text-base max-w-xl mx-auto mb-10 leading-[1.8]">
            Book a consultation with our specialists. Experience what world-class
            healthcare feels like. No referral needed, no waiting.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/appointment"
              aria-label="Book an appointment with our specialists"
              className="group bg-brand-teal hover:bg-brand-teal-dark text-white rounded-full px-8 py-4
                         text-sm font-body font-medium flex items-center gap-2.5
                         transition-all duration-300 hover:shadow-2xl hover:shadow-brand-teal/30
                         hover:-translate-y-1 active:translate-y-0
                         focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              <CalendarDays className="w-4 h-4" aria-hidden />
              Book Appointment
              <ArrowUpRight
                className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300"
                aria-hidden
              />
            </Link>
            <a
              href="tel:+1800000000"
              aria-label="Call us at 1800-000-000"
              className="liquid-glass-strong rounded-full px-8 py-4 text-sm font-body font-medium
                         text-white/75 hover:text-white flex items-center gap-2.5
                         hover:bg-white/10 transition-all duration-300
                         focus-visible:ring-2 focus-visible:ring-white/30 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              <Phone className="w-4 h-4" aria-hidden />
              Call 1800-000-000
            </a>
          </div>

          {/* Trust micro-text */}
          <p className="text-white/18 font-body font-light text-xs mt-8 tracking-wide">
            No referral required · Same-day appointments available · JCI Accredited facility
          </p>
        </div>
      </section>

      {/* ── Footer Grid ── */}
      <div className="bg-black border-t border-white/[0.04]">
        <div className="max-w-6xl mx-auto px-6 md:px-12 lg:px-16 py-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10 lg:gap-16 mb-14">
            {/* Brand column */}
            <div className="col-span-2 md:col-span-1">
              <Link to="/" aria-label="Maidan Health homepage" className="inline-flex items-center gap-2.5 group mb-5">
                <div className="w-9 h-9 rounded-xl bg-brand-teal/15 border border-brand-teal/25 flex items-center justify-center">
                  <span className="text-brand-teal font-heading italic text-lg select-none">M</span>
                </div>
                <span className="font-heading italic text-xl text-white tracking-tight select-none">
                  Maidan<span className="text-brand-teal">Health</span>
                </span>
              </Link>
              <p className="text-white/28 font-body font-light text-sm leading-[1.75] mb-6">
                World-class multi-specialty healthcare delivered with compassion, precision, and purpose.
              </p>
              <div className="flex items-center gap-3">
                {['JCI', 'NABH', 'ISO'].map(badge => (
                  <span
                    key={badge}
                    className="px-2.5 py-1 rounded-lg border border-brand-gold/15 bg-brand-gold/5
                               text-brand-gold font-body text-[10px] font-medium"
                  >
                    {badge}
                  </span>
                ))}
              </div>
            </div>

            {/* Link columns */}
            {Object.entries(footerLinks).map(([category, links]) => (
              <nav key={category} aria-label={`${category} links`}>
                <h3 className="text-white/50 font-body text-xs font-medium tracking-[0.25em] uppercase mb-5">
                  {category}
                </h3>
                <ul className="space-y-3">
                  {links.map(link => (
                    <li key={link}>
                      <Link
                        to={link === 'Book Appointment' ? '/appointment' : link === 'Contact Us' ? '/contact' : link === 'Doctors' ? '/doctors' : link === 'Departments' ? '/departments' : link === 'About Us' ? '/about' : link === 'Careers' ? '/careers' : link === 'Latest News' ? '/news' : link === 'Events' ? '/news' : link === 'Health Blog' ? '/news' : '/'}
                        className="text-white/30 hover:text-white/65 font-body font-light text-sm
                                   transition-colors duration-200 leading-tight"
                      >
                        {link}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>

          {/* Bottom bar */}
          <div className="pt-8 border-t border-white/[0.05] flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/22 font-body font-light text-xs">
              &copy; {new Date().getFullYear()} Maidan Health. {t('footer.rights', 'All rights reserved.')}
            </p>
            <div className="flex items-center gap-6" role="list" aria-label="Legal links">
              {[t('footer.privacy', 'Privacy') + ' Policy', t('footer.terms', 'Terms') + ' of Service', 'Cookie Policy', 'Contact'].map((link) => (
                <Link
                  key={link}
                  to={link === 'Contact' ? '/contact' : '/legal'}
                  role="listitem"
                  className="text-white/22 hover:text-white/55 font-body font-light text-xs transition-colors duration-200"
                >
                  {link}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
});

CtaFooter.displayName = 'CtaFooter';
export default CtaFooter;
