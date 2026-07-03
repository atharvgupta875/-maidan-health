const fs = require('fs');

const replacements = [
  {
    file: 'src/components/FeaturedServices.tsx',
    importText: "import { useTranslation } from 'react-i18next';",
    hookText: "  const { t } = useTranslation();",
    replaces: [
      {
        from: `const services = [`,
        to: `const getServices = (t: any) => [`,
      },
      {
        from: `title: 'Cardiology',
    description:
      'Advanced cardiac care with state-of-the-art catheterization labs and non-invasive diagnostics.',`,
        to: `title: 'أمراض القلب', description: 'رعاية قلبية متقدمة مع مختبرات قسطرة حديثة وتشخيص غير جراحي.',`
      },
      {
        from: `title: 'Neurology',
    description:
      'Comprehensive neurological services from diagnostics to complex neurosurgical interventions.',`,
        to: `title: 'طب الأعصاب', description: 'خدمات عصبية شاملة من التشخيص إلى التدخلات الجراحية المعقدة.',`
      },
      {
        from: `title: 'Orthopedics',
    description:
      'Joint replacements, sports medicine, and minimally invasive spine surgery by fellowship-trained surgeons.',`,
        to: `title: 'جراحة العظام', description: 'استبدال المفاصل والطب الرياضي وجراحة العمود الفقري بأقل تدخل جراحي.',`
      },
      {
        from: `title: 'Oncology',
    description:
      'Multidisciplinary cancer care with precision medicine, immunotherapy, and dedicated tumor boards.',`,
        to: `title: 'طب الأورام', description: 'رعاية متعددة التخصصات لمرضى السرطان مع الطب الدقيق والعلاج المناعي.',`
      },
      {
        from: `title: 'Pediatrics',
    description:
      'Child-centered care from neonatology to adolescent medicine with dedicated pediatric ICUs.',`,
        to: `title: 'طب الأطفال', description: 'رعاية تتمحور حول الطفل من حديثي الولادة إلى طب المراهقين.',`
      },
      {
        from: `title: 'Emergency',
    description:
      'Level I Trauma Center offering rapid, life-saving care 24/7 for all critical conditions.',`,
        to: `title: 'الطوارئ', description: 'مركز صدمات من المستوى الأول يقدم رعاية سريعة ومنقذة للحياة على مدار 24 ساعة.',`
      },
      {
        from: `const FeaturedServices = memo(({ onSelectService }: FeaturedServicesProps) => {`,
        to: `const FeaturedServices = memo(({ onSelectService }: FeaturedServicesProps) => {\n  const { t, i18n } = useTranslation();\n  const isAr = i18n.language === 'ar';\n  const servicesList = getServices(t);\n  const currentServices = isAr ? servicesList.map(s => ({...s, title: s.title, description: s.description})) : [\n    {...servicesList[0], title: 'Cardiology', description: 'Advanced cardiac care with state-of-the-art catheterization labs and non-invasive diagnostics.'},\n    {...servicesList[1], title: 'Neurology', description: 'Comprehensive neurological services from diagnostics to complex neurosurgical interventions.'},\n    {...servicesList[2], title: 'Orthopedics', description: 'Joint replacements, sports medicine, and minimally invasive spine surgery by fellowship-trained surgeons.'},\n    {...servicesList[3], title: 'Oncology', description: 'Multidisciplinary cancer care with precision medicine, immunotherapy, and dedicated tumor boards.'},\n    {...servicesList[4], title: 'Pediatrics', description: 'Child-centered care from neonatology to adolescent medicine with dedicated pediatric ICUs.'},\n    {...servicesList[5], title: 'Emergency', description: 'Level I Trauma Center offering rapid, life-saving care 24/7 for all critical conditions.'}\n  ];`
      },
      {
        from: `services.map((service, i)`,
        to: `currentServices.map((service, i)`
      },
      {
        from: `Centers of Excellence`,
        to: `{t('featuredServices.subtitle')}`
      },
      {
        from: `World-Class Specialties`,
        to: `{t('featuredServices.title')}`
      },
      {
        from: `Our specialized departments bring together leading experts, cutting-edge technology, and compassionate care to deliver exceptional outcomes.`,
        to: `{t('featuredServices.desc')}`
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
