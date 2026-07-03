import { useEffect, useRef, memo } from 'react';
import { ArrowUpRight, CalendarDays } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import Hls from 'hls.js';

const Hero = memo(() => {
  const { t } = useTranslation();
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const src = 'https://stream.mux.com/8wrHPCX2dC3msyYU9ObwqNdm00u3ViXvOSHUMRYSEe5Q.m3u8';

    if (Hls.isSupported()) {
      const hls = new Hls({
        // Performance: start at low quality, upgrade silently
        startLevel: -1,
        autoStartLoad: true,
      });
      hls.loadSource(src);
      hls.attachMedia(video);
      return () => hls.destroy();
    } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = src;
    }
  }, []);

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* HLS Video Background */}
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover z-0 opacity-35"
        style={{ willChange: 'opacity' }}
      />

      {/* Dark overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          background:
            'linear-gradient(to bottom, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.25) 35%, rgba(0,0,0,0.25) 65%, rgba(0,0,0,0.92) 100%)',
        }}
      />

      {/* Teal radial glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 70% 55% at 50% 58%, rgba(13,148,136,0.12) 0%, transparent 70%)',
        }}
      />

      {/* Subtle noise texture */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] pointer-events-none opacity-[0.025]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundSize: '200px 200px',
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-6 md:px-16 max-w-5xl mx-auto pt-20">
        {/* Pill badge */}
        <div
          className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-white/[0.08]
                     bg-white/[0.04] backdrop-blur-sm mb-10 animate-fade-in"
          style={{ animationDuration: '0.8s' }}
        >
          <span
            className="w-2 h-2 rounded-full bg-brand-teal animate-pulse"
            aria-hidden="true"
          />
          <span className="text-brand-teal font-body text-xs font-semibold tracking-[0.2em] uppercase">
            {t('hero.badge')}
          </span>
        </div>

        {/* Heading */}
        <h1
          id="hero-heading"
          className="text-5xl sm:text-6xl md:text-7xl lg:text-[88px] font-heading italic text-white
                     tracking-tight leading-[0.88] mb-7 animate-fade-up"
          style={{ animationDuration: '0.9s', animationDelay: '100ms' }}
        >
          {t('hero.title1')}
          <br />
          <span className="text-gradient-teal">{t('hero.title2')}</span>
        </h1>

        {/* Subtext */}
        <p
          className="text-white/45 font-body font-light text-base md:text-lg max-w-2xl mx-auto
                     mb-10 leading-[1.75] animate-fade-up"
          style={{ animationDuration: '0.9s', animationDelay: '250ms' }}
        >
          {t('hero.subtitle')}
        </p>

        {/* CTA Buttons */}
        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up"
          style={{ animationDuration: '0.9s', animationDelay: '400ms' }}
        >
          <a
            href="#appointment"
            aria-label="Book a medical appointment"
            className="group bg-brand-teal hover:bg-brand-teal-dark text-white rounded-full px-8 py-4
                       text-sm font-body font-medium flex items-center gap-2.5
                       transition-all duration-300 hover:shadow-xl hover:shadow-brand-teal/30
                       hover:-translate-y-1 active:translate-y-0 focus-visible:ring-2
                       focus-visible:ring-brand-teal focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            <CalendarDays className="w-4 h-4 transition-transform duration-300 group-hover:scale-110" aria-hidden />
            {t('common.bookAppointment')}
            <ArrowUpRight
              className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden
            />
          </a>
          <a
            href="#services"
            aria-label="Explore our medical services"
            className="liquid-glass-strong rounded-full px-8 py-4 text-sm font-body font-medium
                       text-white/80 hover:text-white flex items-center gap-2.5
                       hover:bg-white/10 transition-all duration-300
                       focus-visible:ring-2 focus-visible:ring-white/30 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            <span className="font-body font-medium">{t('common.learnMore')}</span>
          </a>
        </div>

        {/* Trust pill row */}
        <div
          className="flex flex-wrap items-center justify-center gap-3 mt-10 animate-fade-up"
          style={{ animationDuration: '0.9s', animationDelay: '600ms' }}
        >
          {[t('hero.trust1'), t('hero.trust2'), t('hero.trust3')].map((badge) => (
            <span
              key={badge}
              className="px-3 py-1.5 rounded-full border border-white/[0.07] bg-white/[0.03]
                         text-white/35 font-body text-[11px] font-light tracking-wide"
            >
              {badge}
            </span>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2
                   animate-fade-in pointer-events-none"
        style={{ animationDelay: '1.2s', animationDuration: '1s' }}
        aria-hidden="true"
      >
        <span className="text-white/20 font-body text-[10px] tracking-[0.35em] uppercase">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-white/25 to-transparent" />
      </div>
    </section>
  );
});

Hero.displayName = 'Hero';

export default Hero;
