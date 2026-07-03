const fs = require('fs');

const replacements = [
  {
    file: 'src/components/PatientReviews.tsx',
    importText: "import { useTranslation } from 'react-i18next';",
    hookText: "  const { t } = useTranslation();",
    replaces: [
      {
        from: `const reviews = [`,
        to: `const getReviews = (t: any) => [`,
      },
      {
        from: `text: 'The cardiac team at Maidan Health saved my life. From the moment I arrived in the ER to my recovery, every single person I encountered was exceptional. The technology they use is truly cutting-edge.',`,
        to: `text: t('reviews.r1', 'The cardiac team at Maidan Health saved my life. From the moment I arrived in the ER to my recovery, every single person I encountered was exceptional. The technology they use is truly cutting-edge.'),`
      },
      {
        from: `text: "After my knee replacement surgery, I was walking within days. Dr. Patel and the orthopedics team made what I feared would be an ordeal into a smooth, almost comfortable experience. I couldn't recommend them more highly.",`,
        to: `text: t('reviews.r2', "After my knee replacement surgery, I was walking within days. Dr. Patel and the orthopedics team made what I feared would be an ordeal into a smooth, almost comfortable experience. I couldn't recommend them more highly."),`
      },
      {
        from: `text: "When our daughter was diagnosed, we were terrified. The pediatric oncology team didn't just treat her — they cared for our whole family. Today she's cancer-free, and we owe it all to Maidan Health.",`,
        to: `text: t('reviews.r3', "When our daughter was diagnosed, we were terrified. The pediatric oncology team didn't just treat her — they cared for our whole family. Today she's cancer-free, and we owe it all to Maidan Health."),`
      },
      {
        from: `text: 'The neurology department is world-class. Their diagnostic precision and personalized treatment plan helped me regain quality of life after years of struggling with chronic migraines.',`,
        to: `text: t('reviews.r4', 'The neurology department is world-class. Their diagnostic precision and personalized treatment plan helped me regain quality of life after years of struggling with chronic migraines.'),`
      },
      {
        from: `text: 'Going through cancer treatment is incredibly daunting, but Maidan Health made me feel supported every step of the way. The facilities are modern, the staff is compassionate, and the outcomes speak for themselves.',`,
        to: `text: t('reviews.r5', 'Going through cancer treatment is incredibly daunting, but Maidan Health made me feel supported every step of the way. The facilities are modern, the staff is compassionate, and the outcomes speak for themselves.'),`
      },
      {
        from: `const PatientReviews = memo(() => {`,
        to: `const PatientReviews = memo(() => {\n  const { t } = useTranslation();\n  const reviews = getReviews(t);`
      },
      {
        from: `Testimonials`,
        to: `{t('reviews.subtitle', 'Testimonials')}`
      },
      {
        from: `What Our Patients Say`,
        to: `{t('reviews.title', 'What Our Patients Say')}`
      },
      {
        from: `Real stories from the people whose lives we've had the privilege to touch.`,
        to: `{t('reviews.desc', \"Real stories from the people whose lives we've had the privilege to touch.\")}`
      }
    ]
  },
  {
    file: 'src/components/LatestNews.tsx',
    importText: "import { useTranslation } from 'react-i18next';",
    hookText: "  const { t } = useTranslation();",
    replaces: [
      {
        from: `const news = [`,
        to: `const getNews = (t: any) => [`,
      },
      {
        from: `title: 'Maidan Health Performs First AI-Assisted Robotic Heart Surgery',`,
        to: `title: t('news.n1Title', 'Maidan Health Performs First AI-Assisted Robotic Heart Surgery'),`
      },
      {
        from: `title: 'New Cancer Center Opens at Westfield Clinic',`,
        to: `title: t('news.n2Title', 'New Cancer Center Opens at Westfield Clinic'),`
      },
      {
        from: `title: 'Dr. Sarah Mitchell Awarded for Pediatric Research',`,
        to: `title: t('news.n3Title', 'Dr. Sarah Mitchell Awarded for Pediatric Research'),`
      },
      {
        from: `const LatestNews = memo(() => {`,
        to: `const LatestNews = memo(() => {\n  const { t } = useTranslation();\n  const news = getNews(t);`
      },
      {
        from: `Insights & News`,
        to: `{t('news.subtitle', 'Insights & News')}`
      },
      {
        from: `Latest Updates`,
        to: `{t('news.title', 'Latest Updates')}`
      },
      {
        from: `Stay informed with the latest medical breakthroughs, health tips, and hospital news from our experts.`,
        to: `{t('news.desc', 'Stay informed with the latest medical breakthroughs, health tips, and hospital news from our experts.')}`
      },
      {
        from: `Read Article`,
        to: `{t('common.readArticle', 'Read Article')}`
      }
    ]
  },
  {
    file: 'src/components/CtaFooter.tsx',
    importText: "import { useTranslation } from 'react-i18next';",
    hookText: "  const { t } = useTranslation();",
    replaces: [
      {
        from: `const CtaFooter = memo(() => {`,
        to: `const CtaFooter = memo(() => {\n  const { t } = useTranslation();`
      },
      {
        from: `Ready to prioritize your health?`,
        to: `{t('footer.ready', 'Ready to prioritize your health?')}`
      },
      {
        from: `Schedule a consultation with our specialists today and experience healthcare redefined.`,
        to: `{t('footer.ctaDesc', 'Schedule a consultation with our specialists today and experience healthcare redefined.')}`
      },
      {
        from: `Book Appointment`,
        to: `{t('common.bookAppointment', 'Book Appointment')}`
      },
      {
        from: `Contact Support`,
        to: `{t('footer.support', 'Contact Support')}`
      },
      {
        from: `Headquarters`,
        to: `{t('footer.addressTitle', 'Headquarters')}`
      },
      {
        from: `1200 Park Avenue, Downtown<br />New York, NY 10028`,
        to: `1200 Park Avenue, Downtown<br />New York, NY 10028`
      },
      {
        from: `Services`,
        to: `{t('footer.services', 'Services')}`
      },
      {
        from: `Company`,
        to: `{t('footer.company', 'Company')}`
      },
      {
        from: `Support`,
        to: `{t('footer.support', 'Support')}`
      },
      {
        from: `All rights reserved.`,
        to: `{t('footer.rights', 'All rights reserved.')}`
      },
      {
        from: `Privacy`,
        to: `{t('footer.privacy', 'Privacy')}`
      },
      {
        from: `Terms`,
        to: `{t('footer.terms', 'Terms')}`
      },
      {
        from: `Accessibility`,
        to: `{t('footer.accessibility', 'Accessibility')}`
      }
    ]
  }
];

replacements.forEach(task => {
  let content = fs.readFileSync(task.file, 'utf8');
  if (!content.includes('useTranslation')) {
    content = task.importText + '\n' + content;
  }
  task.replaces.forEach(r => {
    content = content.replace(r.from, r.to);
  });
  fs.writeFileSync(task.file, content);
  console.log('Updated ' + task.file);
});
