import { useTranslation } from 'react-i18next';
import { useState, useEffect, useCallback, memo } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const getReviews = (t: any) => [
  {
    name: 'Sarah Mitchell',
    department: 'Cardiology',
    rating: 5,
    initials: 'SM',
    color: 'bg-rose-500/15 border-rose-500/25 text-rose-400',
    text: t('reviews.r1', 'The cardiac team at Maidan Health saved my life. From the moment I arrived in the ER to my recovery, every single person I encountered was exceptional. The technology they use is truly cutting-edge.'),
  },
  {
    name: 'James Okonkwo',
    department: 'Orthopedics',
    rating: 5,
    initials: 'JO',
    color: 'bg-amber-500/15 border-amber-500/25 text-amber-400',
    text: t('reviews.r2', "After my knee replacement surgery, I was walking within days. Dr. Patel and the orthopedics team made what I feared would be an ordeal into a smooth, almost comfortable experience. I couldn't recommend them more highly."),
  },
  {
    name: 'Ananya Sharma',
    department: 'Pediatrics',
    rating: 5,
    initials: 'AS',
    color: 'bg-sky-500/15 border-sky-500/25 text-sky-400',
    text: t('reviews.r3', "When our daughter was diagnosed, we were terrified. The pediatric oncology team didn't just treat her — they cared for our whole family. Today she's cancer-free, and we owe it all to Maidan Health."),
  },
  {
    name: 'Robert Chen',
    department: 'Neurology',
    rating: 5,
    initials: 'RC',
    color: 'bg-purple-500/15 border-purple-500/25 text-purple-400',
    text: t('reviews.r4', 'The neurology department is world-class. Their diagnostic precision and personalized treatment plan helped me regain quality of life after years of struggling with chronic migraines.'),
  },
  {
    name: 'Fatima Al-Rashid',
    department: 'Oncology',
    rating: 5,
    initials: 'FA',
    color: 'bg-pink-500/15 border-pink-500/25 text-pink-400',
    text: t('reviews.r5', 'Going through cancer treatment is incredibly daunting, but Maidan Health made me feel supported every step of the way. The facilities are modern, the staff is compassionate, and the outcomes speak for themselves.'),
  },
];

const AUTOPLAY_MS = 5500;

const PatientReviews = memo(() => {
  const { t } = useTranslation();
  const reviews = getReviews(t);
  const { ref: headingRef, isVisible: headingVisible } = useScrollReveal();
  const { ref: cardsRef,   isVisible: cardsVisible   } = useScrollReveal({ threshold: 0.08 });
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused]       = useState(false);
  const [_direction, _setDirection]     = useState<'next' | 'prev'>('next');

  const goNext = useCallback(() => {
    _setDirection('next');
    setActiveIndex(prev => (prev + 1) % reviews.length);
  }, [reviews.length]);

  const goPrev = useCallback(() => {
    _setDirection('prev');
    setActiveIndex(prev => (prev - 1 + reviews.length) % reviews.length);
  }, [reviews.length]);

  const goTo = useCallback((i: number) => {
    _setDirection(i > activeIndex ? 'next' : 'prev');
    setActiveIndex(i);
  }, [activeIndex]);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(goNext, AUTOPLAY_MS);
    return () => clearInterval(timer);
  }, [isPaused, goNext]);

  // Show 3 reviews at a time on desktop
  const visibleReviews = [0, 1, 2].map(offset =>
    reviews[(activeIndex + offset) % reviews.length]
  );

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="relative py-24 md:py-32 px-6 md:px-12 lg:px-16"
    >
      {/* Background glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 50% 40% at 50% 70%, rgba(13,148,136,0.04) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div
          ref={headingRef}
          className="text-center mb-16"
          style={{
            opacity:    headingVisible ? 1 : 0,
            transform:  headingVisible ? 'translateY(0)' : 'translateY(30px)',
            transition: 'opacity 0.8s cubic-bezier(0.4,0,0.2,1), transform 0.8s cubic-bezier(0.4,0,0.2,1)',
          }}
        >
          <span className="text-brand-teal font-body text-xs font-medium tracking-[0.3em] uppercase mb-4 block">
            {t('reviews.subtitle', 'Testimonials')}
          </span>
          <h2
            id="reviews-heading"
            className="text-4xl md:text-5xl lg:text-6xl font-heading italic text-white tracking-tight leading-[0.9] mb-4"
          >
            {t('reviews.title', 'What Our Patients Say')}
          </h2>
          <p className="text-white/35 font-body font-light text-base max-w-xl mx-auto leading-[1.75]">
            {t('reviews.desc', "Real stories from the people whose lives we've had the privilege to touch.")}
          </p>
        </div>

        {/* Cards */}
        <div
          ref={cardsRef}
          className="relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          style={{
            opacity:    cardsVisible ? 1 : 0,
            transform:  cardsVisible ? 'translateY(0)' : 'translateY(30px)',
            transition: 'opacity 0.8s cubic-bezier(0.4,0,0.2,1) 180ms, transform 0.8s cubic-bezier(0.4,0,0.2,1) 180ms',
          }}
        >
          <div
            className="grid grid-cols-1 md:grid-cols-3 gap-5"
            aria-live="polite"
            aria-label="Patient testimonials"
          >
            {visibleReviews.map((review, i) => (
              <blockquote
                key={`${review.name}-${activeIndex}-${i}`}
                className="liquid-glass-card rounded-2xl p-7 relative flex flex-col hover-lift"
                style={{
                  animation: `fade-up 0.5s cubic-bezier(0.4,0,0.2,1) ${i * 80}ms both`,
                }}
                cite={`Patient review from ${review.name}`}
              >
                {/* Quote decoration */}
                <Quote
                  className="w-7 h-7 text-brand-teal/10 absolute top-6 right-6"
                  aria-hidden="true"
                />

                {/* Stars */}
                <div
                  className="flex items-center gap-0.5 mb-5"
                  role="img"
                  aria-label={`${review.rating} out of 5 stars`}
                >
                  {Array.from({ length: review.rating }).map((_, si) => (
                    <Star key={si} className="w-3.5 h-3.5 fill-brand-gold text-brand-gold" aria-hidden />
                  ))}
                </div>

                {/* Review text */}
                <p className="text-white/55 font-body font-light text-sm leading-[1.8] mb-6 flex-grow line-clamp-5">
                  "{review.text}"
                </p>

                {/* Author */}
                <footer className="flex items-center gap-3 pt-5 border-t border-white/[0.05]">
                  <div
                    className={`w-10 h-10 rounded-full ${review.color} border flex items-center justify-center flex-shrink-0`}
                    aria-hidden="true"
                  >
                    <span className="font-body font-semibold text-sm">{review.initials}</span>
                  </div>
                  <div>
                    <cite className="not-italic text-white font-body font-medium text-sm">{review.name}</cite>
                    <div className="text-white/28 font-body font-light text-xs mt-0.5">
                      {review.department} Patient
                    </div>
                  </div>
                </footer>
              </blockquote>
            ))}
          </div>

          {/* Navigation */}
          <nav
            aria-label="Testimonial navigation"
            className="flex items-center justify-center gap-5 mt-10"
          >
            <button
              onClick={goPrev}
              aria-label="Previous testimonials"
              className="w-10 h-10 rounded-full border border-white/[0.08] bg-white/[0.03]
                         hover:bg-white/[0.08] hover:border-white/[0.14]
                         flex items-center justify-center transition-all duration-300
                         hover:scale-105 active:scale-95"
            >
              <ChevronLeft className="w-4 h-4 text-white/45" aria-hidden />
            </button>

            <div className="flex items-center gap-2" role="tablist" aria-label="Select testimonial">
              {reviews.map((_, i) => (
                <button
                  key={i}
                  role="tab"
                  aria-selected={i === activeIndex}
                  aria-label={`View testimonial ${i + 1} of ${reviews.length}`}
                  onClick={() => goTo(i)}
                  className={`h-1.5 rounded-full transition-all duration-400 ${
                    i === activeIndex
                      ? 'w-8 bg-brand-teal'
                      : 'w-1.5 bg-white/12 hover:bg-white/25'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={goNext}
              aria-label="Next testimonials"
              className="w-10 h-10 rounded-full border border-white/[0.08] bg-white/[0.03]
                         hover:bg-white/[0.08] hover:border-white/[0.14]
                         flex items-center justify-center transition-all duration-300
                         hover:scale-105 active:scale-95"
            >
              <ChevronRight className="w-4 h-4 text-white/45" aria-hidden />
            </button>
          </nav>
        </div>
      </div>
    </section>
  );
});

PatientReviews.displayName = 'PatientReviews';
export default PatientReviews;
