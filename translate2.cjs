const fs = require('fs');

const replacements = [
  {
    file: 'src/components/WhyChooseUs.tsx',
    importText: "import { useTranslation } from 'react-i18next';",
    hookText: "  const { t } = useTranslation();",
    replaces: [
      {
        from: `const features = [`,
        to: `const getFeatures = (t: any) => [`,
      },
      {
        from: `title: 'Advanced Technology',
    description:
      "Robotic surgery suites, AI-assisted diagnostics, and the region's only proton therapy center deliver precision outcomes.",`,
        to: `title: t('whyChooseUs.f1Title', 'Advanced Technology'), description: t('whyChooseUs.f1Desc', 'Robotic surgery suites, AI-assisted diagnostics, and the region\\'s only proton therapy center deliver precision outcomes.'),`
      },
      {
        from: `title: 'Patient-First Approach',
    description:
      'Personalized care plans, dedicated patient navigators, and transparent communication at every step of your journey.',`,
        to: `title: t('whyChooseUs.f2Title', 'Patient-First Approach'), description: t('whyChooseUs.f2Desc', 'Personalized care plans, dedicated patient navigators, and transparent communication at every step of your journey.'),`
      },
      {
        from: `title: '24/7 Emergency Care',
    description:
      'Level I trauma center with under-10-minute response times, helicopter EMS, and on-call specialists around the clock.',`,
        to: `title: t('whyChooseUs.f3Title', '24/7 Emergency Care'), description: t('whyChooseUs.f3Desc', 'Level I trauma center with under-10-minute response times, helicopter EMS, and on-call specialists around the clock.'),`
      },
      {
        from: `title: 'Research & Innovation',
    description:
      'Active clinical trials, an in-house genomics lab, and partnerships with leading research institutions worldwide.',`,
        to: `title: t('whyChooseUs.f4Title', 'Research & Innovation'), description: t('whyChooseUs.f4Desc', 'Active clinical trials, an in-house genomics lab, and partnerships with leading research institutions worldwide.'),`
      },
      {
        from: `const badges = ['JCI Accredited', 'NABH Certified', 'ISO 9001:2015'];`,
        to: `const getBadges = (t: any) => [t('whyChooseUs.badge1', 'JCI Accredited'), t('whyChooseUs.badge2', 'NABH Certified'), t('whyChooseUs.badge3', 'ISO 9001:2015')];`
      },
      {
        from: `const WhyChooseUs = memo(() => {`,
        to: `const WhyChooseUs = memo(() => {\n  const { t } = useTranslation();\n  const features = getFeatures(t);\n  const badges = getBadges(t);`
      },
      {
        from: `Why Maidan Health`,
        to: `{t('whyChooseUs.subtitle', 'Why Maidan Health')}`
      },
      {
        from: `Redefining Standard`,
        to: `{t('whyChooseUs.title1', 'Redefining Standard')}`
      },
      {
        from: `Of Care`,
        to: `{t('whyChooseUs.title2', 'Of Care')}`
      },
      {
        from: `We don't just treat conditions; we treat people. Our holistic approach combines`,
        to: `{t('whyChooseUs.desc1', \"We don't just treat conditions; we treat people. Our holistic approach combines\")}`
      },
      {
        from: `unrivaled medical expertise`,
        to: `{t('whyChooseUs.desc2', 'unrivaled medical expertise')}`
      },
      {
        from: `with a deeply empathetic environment to ensure your peace of mind and swift recovery.`,
        to: `{t('whyChooseUs.desc3', 'with a deeply empathetic environment to ensure your peace of mind and swift recovery.')}`
      },
      {
        from: `Meet Our Specialists`,
        to: `{t('whyChooseUs.cta', 'Meet Our Specialists')}`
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
