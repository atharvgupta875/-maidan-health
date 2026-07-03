const fs = require('fs');

const replacements = [
  {
    file: 'src/components/Awards.tsx',
    importText: "import { useTranslation } from 'react-i18next';",
    hookText: "  const { t } = useTranslation();",
    replaces: [
      {
        from: `const awards = [`,
        to: `const getAwards = (t: any) => [`,
      },
      {
        from: `title: "World's Best Hospitals 2026",
    description: "Ranked among the top 50 globally for advanced technology and patient outcomes.",`,
        to: `title: t('awards.a1', "World's Best Hospitals 2026"), description: t('awards.a1Desc', "Ranked among the top 50 globally for advanced technology and patient outcomes."),`
      },
      {
        from: `title: 'Magnet® Recognized',
    description: 'The highest and most prestigious distinction a healthcare organization can receive for nursing excellence.',`,
        to: `title: t('awards.a2', 'Magnet® Recognized'), description: t('awards.a2Desc', 'The highest and most prestigious distinction a healthcare organization can receive for nursing excellence.'),`
      },
      {
        from: `title: 'JCI Accredited',
    description: 'Gold Seal of Approval for global standards in patient safety and quality of care.',`,
        to: `title: t('awards.a3', 'JCI Accredited'), description: t('awards.a3Desc', 'Gold Seal of Approval for global standards in patient safety and quality of care.'),`
      },
      {
        from: `title: 'Innovation in Healthcare',
    description: 'Awarded for our pioneering implementation of AI in diagnostic imaging.',`,
        to: `title: t('awards.a4', 'Innovation in Healthcare'), description: t('awards.a4Desc', 'Awarded for our pioneering implementation of AI in diagnostic imaging.'),`
      },
      {
        from: `const Awards = memo(() => {`,
        to: `const Awards = memo(() => {\n  const { t } = useTranslation();\n  const awards = getAwards(t);`
      },
      {
        from: `Recognition`,
        to: `{t('awards.subtitle', 'Recognition')}`
      },
      {
        from: `Global Excellence`,
        to: `{t('awards.title', 'Global Excellence')}`
      },
      {
        from: `Our commitment to pushing the boundaries of medical science and patient care has been recognized by the world's most prestigious healthcare organizations.`,
        to: `{t('awards.desc', "Our commitment to pushing the boundaries of medical science and patient care has been recognized by the world's most prestigious healthcare organizations.")}`
      }
    ]
  },
  {
    file: 'src/components/InsuranceLogos.tsx',
    importText: "import { useTranslation } from 'react-i18next';",
    hookText: "  const { t } = useTranslation();",
    replaces: [
      {
        from: `const InsuranceLogos = memo(() => {`,
        to: `const InsuranceLogos = memo(() => {\n  const { t } = useTranslation();`
      },
      {
        from: `Insurance & Billing`,
        to: `{t('insurance.subtitle', 'Insurance & Billing')}`
      },
      {
        from: `Global Coverage Accepted`,
        to: `{t('insurance.title', 'Global Coverage Accepted')}`
      },
      {
        from: `We partner with major local and international insurance providers to ensure seamless, cashless experiences for our patients.`,
        to: `{t('insurance.desc', 'We partner with major local and international insurance providers to ensure seamless, cashless experiences for our patients.')}`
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
