const fs = require('fs');

const replacements = [
  {
    file: 'src/components/DoctorDetail.tsx',
    importText: "import { useTranslation } from 'react-i18next';",
    hookText: "  const { t } = useTranslation();",
    replaces: [
      {
        from: `const DoctorDetail = ({ doctor, onClose }: DoctorDetailProps) => {`,
        to: `const DoctorDetail = ({ doctor, onClose }: DoctorDetailProps) => {\n  const { t } = useTranslation();`
      },
      {
        from: `Book Consultation`,
        to: `{t('doctorDetail.bookConsultation', 'Book Consultation')}`
      },
      {
        from: `Overview`,
        to: `{t('doctorDetail.overview', 'Overview')}`
      },
      {
        from: `Schedule`,
        to: `{t('doctorDetail.schedule', 'Schedule')}`
      },
      {
        from: `Reviews`,
        to: `{t('doctorDetail.reviews', 'Reviews')}`
      },
      {
        from: `About `,
        to: `{t('doctorDetail.about', 'About')} `
      },
      {
        from: `Specializations`,
        to: `{t('doctorDetail.specializations', 'Specializations')}`
      },
      {
        from: `Education & Fellowships`,
        to: `{t('doctorDetail.education', 'Education & Fellowships')}`
      },
      {
        from: `Spoken Languages`,
        to: `{t('doctorDetail.spokenLanguages', 'Spoken Languages')}`
      },
      {
        from: `Consultation Fee`,
        to: `{t('doctorDetail.consultationFee', 'Consultation Fee')}`
      },
      {
        from: `Availability`,
        to: `{t('doctorDetail.availability', 'Availability')}`
      },
      {
        from: `Weekly Schedule`,
        to: `{t('doctorDetail.weeklySchedule', 'Weekly Schedule')}`
      },
      {
        from: `Schedule not available.`,
        to: `{t('doctorDetail.noSchedule', 'Schedule not available.')}`
      },
      {
        from: `Patient Reviews`,
        to: `{t('doctorDetail.patientReviews', 'Patient Reviews')}`
      },
      {
        from: `No reviews yet.`,
        to: `{t('doctorDetail.noReviews', 'No reviews yet.')}`
      },
      {
        from: `Based on`,
        to: `{t('doctorDetail.basedOn', 'Based on')}`
      }
    ]
  },
  {
    file: 'src/components/ServiceDetail.tsx',
    importText: "import { useTranslation } from 'react-i18next';",
    hookText: "  const { t } = useTranslation();",
    replaces: [
      {
        from: `const ServiceDetail = ({ service, onClose }: ServiceDetailProps) => {`,
        to: `const ServiceDetail = ({ service, onClose }: ServiceDetailProps) => {\n  const { t } = useTranslation();`
      },
      {
        from: `Book Treatment`,
        to: `{t('serviceDetail.bookTreatment', 'Book Treatment')}`
      },
      {
        from: `Overview`,
        to: `{t('serviceDetail.overview', 'Overview')}`
      },
      {
        from: `Procedures`,
        to: `{t('serviceDetail.procedures', 'Procedures')}`
      },
      {
        from: `Benefits`,
        to: `{t('serviceDetail.benefits', 'Benefits')}`
      },
      {
        from: `Recovery`,
        to: `{t('serviceDetail.recovery', 'Recovery')}`
      },
      {
        from: `FAQs`,
        to: `{t('serviceDetail.faqs', 'FAQs')}`
      },
      {
        from: `Key Highlights`,
        to: `{t('serviceDetail.keyHighlights', 'Key Highlights')}`
      },
      {
        from: `Department Stats`,
        to: `{t('serviceDetail.departmentStats', 'Department Stats')}`
      },
      {
        from: `Treatment Journey`,
        to: `{t('serviceDetail.treatmentJourney', 'Treatment Journey')}`
      },
      {
        from: `Why Choose This Service`,
        to: `{t('serviceDetail.whyChooseThis', 'Why Choose This Service')}`
      },
      {
        from: `Recovery Timeline`,
        to: `{t('serviceDetail.recoveryTimeline', 'Recovery Timeline')}`
      },
      {
        from: `Recovery Tips`,
        to: `{t('serviceDetail.recoveryTips', 'Recovery Tips')}`
      },
      {
        from: `Frequently Asked Questions`,
        to: `{t('serviceDetail.frequentlyAsked', 'Frequently Asked Questions')}`
      },
      {
        from: `Related Specialists`,
        to: `{t('serviceDetail.relatedSpecialists', 'Related Specialists')}`
      },
      {
        from: `Related Treatments`,
        to: `{t('serviceDetail.relatedTreatments', 'Related Treatments')}`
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
