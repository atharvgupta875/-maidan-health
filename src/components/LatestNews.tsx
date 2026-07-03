import { useTranslation } from 'react-i18next';
import { memo, useMemo } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { ArrowUpRight, Calendar, Clock } from 'lucide-react';

const getArticles = () => [
  {
    date: 'Jun 28, 2026',
    category: 'Research',
    categoryColor: 'bg-purple-400/10 text-purple-400 border-purple-400/20',
    title: 'Maidan Health Launches Groundbreaking Gene Therapy Program',
    excerpt:
      'Our genomics lab has received FDA approval to begin Phase III trials for a novel gene therapy targeting rare pediatric conditions.',
    readTime: '5 min read',
    featured: true,
  },
  {
    date: 'Jun 22, 2026',
    category: 'Community',
    categoryColor: 'bg-teal-400/10 text-teal-400 border-teal-400/20',
    title: 'New Outpatient Center Opens in Westfield',
    excerpt:
      'Our 7th branch brings world-class diagnostics, rehabilitation, and specialist consultations closer to the Westfield community.',
    readTime: '3 min read',
    featured: false,
  },
  {
    date: 'Jun 15, 2026',
    category: 'Innovation',
    categoryColor: 'bg-amber-400/10 text-amber-400 border-amber-400/20',
    title: 'AI-Assisted Radiology Reduces Diagnostic Time by 60%',
    excerpt:
      'Our partnership with leading AI firms has deployed machine learning models that dramatically accelerate imaging interpretation.',
    readTime: '4 min read',
    featured: false,
  },
];

const LatestNews = memo(() => {
  const { t } = useTranslation();
  const articles = useMemo(() => getArticles(), []);
  const { ref: headingRef, isVisible: headingVisible } = useScrollReveal();
  const { ref: gridRef,    isVisible: gridVisible    } = useScrollReveal({ threshold: 0.08 });

  return (
    <section
      id="news"
      aria-labelledby="news-heading"
      className="relative py-24 md:py-32 px-6 md:px-12 lg:px-16"
    >
      <div className="section-divider max-w-6xl mx-auto mb-24" aria-hidden="true" />

      <div className="max-w-6xl mx-auto">
        {/* Heading row */}
        <div
          ref={headingRef}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16"
          style={{
            opacity:    headingVisible ? 1 : 0,
            transform:  headingVisible ? 'translateY(0)' : 'translateY(30px)',
            transition: 'opacity 0.8s cubic-bezier(0.4,0,0.2,1), transform 0.8s cubic-bezier(0.4,0,0.2,1)',
          }}
        >
          <div>
            <span className="text-brand-teal font-body text-xs font-medium tracking-[0.3em] uppercase mb-4 block">
              Newsroom
            </span>
            <h2
              id="news-heading"
              className="text-4xl md:text-5xl font-heading italic text-white tracking-tight leading-[0.9]"
            >
              Latest News &amp; Updates
            </h2>
          </div>
          <a
            href="#news"
            className="inline-flex items-center gap-2 text-brand-teal font-body text-sm font-medium
                       hover:gap-3 transition-all duration-300 flex-shrink-0 group"
            aria-label="View all news articles"
          >
            View All Articles
            <ArrowUpRight
              className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300"
              aria-hidden
            />
          </a>
        </div>

        {/* News Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-5"
          role="list"
          aria-label="Latest news articles"
        >
          {articles.map((article, i) => (
            <article
              key={article.title}
              role="listitem"
              className="liquid-glass-card rounded-2xl p-7 group cursor-pointer flex flex-col hover-lift"
              style={{
                opacity:    gridVisible ? 1 : 0,
                transform:  gridVisible ? 'translateY(0)' : 'translateY(30px)',
                transition: `opacity 0.7s cubic-bezier(0.4,0,0.2,1) ${i * 110}ms,
                             transform 0.7s cubic-bezier(0.4,0,0.2,1) ${i * 110}ms`,
              }}
            >
              {/* Meta row */}
              <div className="flex items-center justify-between mb-5">
                <time
                  dateTime={article.date}
                  className="inline-flex items-center gap-1.5 text-white/28 font-body text-xs font-light"
                >
                  <Calendar className="w-3 h-3" aria-hidden />
                  {article.date}
                </time>
                <span
                  className={`px-3 py-1 rounded-full text-[10px] font-body font-medium tracking-wider uppercase
                              border ${article.categoryColor}`}
                >
                  {article.category}
                </span>
              </div>

              {/* Title */}
              <h3
                className="text-white/85 font-body font-semibold text-[17px] leading-snug mb-3
                           group-hover:text-brand-teal-light transition-colors duration-300"
              >
                {article.title}
              </h3>

              {/* Excerpt */}
              <p className="text-white/33 font-body font-light text-sm leading-[1.75] mb-6 flex-grow">
                {article.excerpt}
              </p>

              {/* Footer */}
              <footer className="flex items-center justify-between pt-5 border-t border-white/[0.05]">
                <span className="inline-flex items-center gap-1.5 text-white/22 font-body text-xs font-light">
                  <Clock className="w-3 h-3" aria-hidden />
                  {article.readTime}
                </span>
                <span
                  className="inline-flex items-center gap-1.5 text-brand-teal font-body text-xs font-medium
                             group-hover:gap-2.5 transition-all duration-300"
                  aria-label={`Read article: ${article.title}`}
                >
                  {t('common.readArticle', 'Read Article')}
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden />
                </span>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
});

LatestNews.displayName = 'LatestNews';
export default LatestNews;
