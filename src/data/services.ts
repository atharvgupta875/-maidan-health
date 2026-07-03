import { servicesDataAr } from "./servicesAr";
export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ProcedureStep {
  step: number;
  title: string;
  description: string;
}

export interface ServiceBenefit {
  title: string;
  description: string;
}

export interface RecoveryTimeline {
  phase: string;
  duration: string;
  details: string;
}

export interface RelatedDoctor {
  id: string;
  name: string;
  title: string;
  initials: string;
  accentColor: string;
}

export interface RelatedTreatment {
  name: string;
  description: string;
  category: string;
}

export interface Service {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  heroTagline: string;
  description: string;
  longDescription: string;
  icon: string;
  color: string;
  bgColor: string;
  borderColor: string;
  heroGradient: string;
  illustrationGradient: string;

  // Overview
  overview: {
    summary: string;
    keyPoints: string[];
    stats: { label: string; value: string }[];
  };

  // Procedure
  procedures: ProcedureStep[];

  // Benefits
  benefits: ServiceBenefit[];

  // Recovery
  recovery: {
    overview: string;
    timeline: RecoveryTimeline[];
    tips: string[];
  };

  // FAQ
  faqs: ServiceFAQ[];

  // Related Doctors
  relatedDoctors: RelatedDoctor[];

  // Related Treatments
  relatedTreatments: RelatedTreatment[];
}

const servicesDataEn: Service[] = [
  {
    id: 'cardiology',
    slug: 'cardiology',
    title: 'Cardiology',
    subtitle: 'Heart & Cardiovascular Care',
    heroTagline: 'Advanced Cardiac Excellence',
    description: 'Advanced cardiac care with state-of-the-art catheterization labs and non-invasive diagnostics.',
    longDescription: 'Our Cardiology department combines the latest in cardiovascular technology with a compassionate, patient-centered approach. From preventive screenings to complex interventional procedures, our team of board-certified cardiologists delivers world-class care backed by decades of clinical excellence.',
    icon: 'HeartPulse',
    color: 'text-red-400',
    bgColor: 'bg-red-400/10',
    borderColor: 'border-red-400/20',
    heroGradient: 'linear-gradient(135deg, #DC2626 0%, #7F1D1D 100%)',
    illustrationGradient: 'linear-gradient(135deg, #FCA5A5 0%, #DC2626 50%, #7F1D1D 100%)',

    overview: {
      summary: 'Our Cardiology Center is equipped with the most advanced diagnostic and therapeutic technologies available. We specialize in treating the full spectrum of cardiovascular conditions — from routine heart health monitoring to life-saving interventional procedures.',
      keyPoints: [
        'Comprehensive cardiac risk assessment and screening',
        'State-of-the-art cardiac catheterization laboratory',
        'Advanced echocardiography and cardiac imaging',
        'Electrophysiology studies and ablation therapy',
        'Cardiac rehabilitation and lifestyle management',
        'Same-day diagnostic results for most tests',
      ],
      stats: [
        { label: 'Procedures/Year', value: '5,000+' },
        { label: 'Success Rate', value: '99.2%' },
        { label: 'Specialists', value: '8' },
        { label: 'Avg Wait Time', value: '<24h' },
      ],
    },

    procedures: [
      { step: 1, title: 'Initial Consultation', description: 'Comprehensive review of your cardiac history, risk factors, and symptoms. Includes ECG and baseline vitals.' },
      { step: 2, title: 'Diagnostic Testing', description: 'Advanced imaging including echocardiogram, stress tests, cardiac MRI, or CT angiography as clinically indicated.' },
      { step: 3, title: 'Diagnosis & Planning', description: 'Our cardiology team reviews all results in a multidisciplinary conference to develop your personalized treatment plan.' },
      { step: 4, title: 'Treatment Delivery', description: 'From medication management to catheterization, angioplasty, or stenting — performed in our state-of-the-art cath lab.' },
      { step: 5, title: 'Follow-up & Rehabilitation', description: 'Structured cardiac rehab program with exercise therapy, dietary guidance, and ongoing monitoring.' },
    ],

    benefits: [
      { title: 'Minimally Invasive Techniques', description: 'Most procedures performed through small incisions, reducing recovery time and scarring.' },
      { title: 'Real-Time Imaging', description: 'Advanced 3D cardiac imaging during procedures for precision and safety.' },
      { title: 'Rapid Diagnosis', description: 'Same-day results for most cardiac tests with AI-assisted interpretation.' },
      { title: 'Comprehensive Rehabilitation', description: 'Structured post-procedure rehab programs tailored to your specific condition and goals.' },
      { title: 'Preventive Cardiology', description: 'Proactive screening and risk management to prevent cardiac events before they happen.' },
      { title: '24/7 Emergency Access', description: 'Round-the-clock access to our cardiac emergency team for acute situations.' },
    ],

    recovery: {
      overview: 'Recovery from cardiac procedures varies depending on the specific intervention. Our dedicated cardiac rehabilitation team provides personalized recovery plans to help you return to your best health.',
      timeline: [
        { phase: 'Immediate', duration: '0–48 hours', details: 'Monitored rest in our cardiac care unit with continuous telemetry.' },
        { phase: 'Early Recovery', duration: '1–2 weeks', details: 'Light activity with gradual increase. Medication optimization and wound care.' },
        { phase: 'Active Rehabilitation', duration: '2–8 weeks', details: 'Supervised cardiac rehab: exercise therapy, stress management, and dietary counseling.' },
        { phase: 'Full Recovery', duration: '2–3 months', details: 'Return to normal activities. Ongoing preventive care and periodic follow-up assessments.' },
      ],
      tips: [
        'Follow prescribed medication regimen strictly',
        'Attend all cardiac rehabilitation sessions',
        'Adopt a heart-healthy Mediterranean-style diet',
        'Maintain moderate exercise as cleared by your cardiologist',
        'Monitor blood pressure and heart rate daily',
        'Avoid smoking and limit alcohol consumption',
      ],
    },

    faqs: [
      { question: 'What are the warning signs of a heart attack?', answer: 'Common signs include chest pain or pressure, shortness of breath, pain radiating to the arm or jaw, nausea, and cold sweats. If you experience these symptoms, call emergency services immediately.' },
      { question: 'How often should I have a cardiac screening?', answer: 'We recommend annual cardiac screenings starting at age 40, or earlier if you have risk factors such as family history, hypertension, diabetes, or obesity.' },
      { question: 'Is angioplasty painful?', answer: 'Angioplasty is performed under local anesthesia with sedation. Most patients experience minimal discomfort during the procedure and can return home within 24 hours.' },
      { question: 'Do you accept insurance for cardiac procedures?', answer: 'Yes, we accept all major insurance providers. Our patient liaison team will verify your coverage and provide cost estimates before any procedure.' },
      { question: 'What lifestyle changes help prevent heart disease?', answer: 'Key changes include regular exercise (150+ min/week), heart-healthy diet, stress management, maintaining healthy weight, avoiding tobacco, and managing conditions like diabetes and hypertension.' },
    ],

    relatedDoctors: [
      { id: 'dr-001', name: 'Dr. Eleanor Whitfield', title: 'Chief of Cardiology', initials: 'EW', accentColor: 'teal' },
    ],

    relatedTreatments: [
      { name: 'Cardiac Catheterization', description: 'Diagnostic procedure to evaluate heart vessel blockages.', category: 'Diagnostic' },
      { name: 'Coronary Angioplasty', description: 'Opening narrowed arteries using balloon and stent technology.', category: 'Interventional' },
      { name: 'Pacemaker Implantation', description: 'Device implantation to regulate abnormal heart rhythms.', category: 'Surgical' },
      { name: 'Echocardiography', description: 'Ultrasound imaging of the heart to assess structure and function.', category: 'Diagnostic' },
      { name: 'Cardiac Rehabilitation', description: 'Supervised exercise and lifestyle program for heart health recovery.', category: 'Rehabilitation' },
    ],
  },

  {
    id: 'neurology',
    slug: 'neurology',
    title: 'Neurology',
    subtitle: 'Brain & Nervous System',
    heroTagline: 'Pioneering Neurological Care',
    description: 'Comprehensive neurological services from diagnostics to complex neurosurgical interventions.',
    longDescription: 'Our Neurology and Neurosurgery department stands at the frontier of brain and spine care. With cutting-edge technology including neuronavigation, intraoperative MRI, and awake craniotomy capabilities, we deliver outcomes that match the best centers worldwide.',
    icon: 'Brain',
    color: 'text-purple-400',
    bgColor: 'bg-purple-400/10',
    borderColor: 'border-purple-400/20',
    heroGradient: 'linear-gradient(135deg, #7C3AED 0%, #3B0764 100%)',
    illustrationGradient: 'linear-gradient(135deg, #C4B5FD 0%, #7C3AED 50%, #3B0764 100%)',

    overview: {
      summary: 'From stroke intervention to brain tumor surgery and epilepsy management, our neurology team brings unparalleled expertise to the most complex neurological conditions. Our integrated approach combines advanced diagnostics with personalized treatment plans.',
      keyPoints: [
        'Comprehensive stroke center with 24/7 rapid response',
        'Advanced brain tumor surgery with neuronavigation',
        'Epilepsy monitoring unit with long-term EEG',
        'Movement disorders clinic (Parkinson\'s, tremor)',
        'Neuromuscular disease evaluation and treatment',
        'Cognitive and memory assessment programs',
      ],
      stats: [
        { label: 'Brain Surgeries', value: '1,200+' },
        { label: 'Success Rate', value: '97.8%' },
        { label: 'Specialists', value: '6' },
        { label: 'Research Papers', value: '80+' },
      ],
    },

    procedures: [
      { step: 1, title: 'Neurological Assessment', description: 'Detailed neurological examination, cognitive testing, and review of imaging and lab results.' },
      { step: 2, title: 'Advanced Neuroimaging', description: 'High-resolution MRI, functional MRI, PET scans, and diffusion tensor imaging for precise diagnosis.' },
      { step: 3, title: 'Multidisciplinary Review', description: 'Your case is presented at our neuro-tumor board or epilepsy conference for expert consensus.' },
      { step: 4, title: 'Surgical Intervention', description: 'When indicated, minimally invasive neurosurgery using robotic assistance and intraoperative imaging.' },
      { step: 5, title: 'Neurorehabilitation', description: 'Comprehensive rehab including physical, occupational, and speech therapy with neuropsychological support.' },
    ],

    benefits: [
      { title: 'Minimally Invasive Neurosurgery', description: 'Keyhole approaches and endoscopic techniques minimize tissue disruption and speed recovery.' },
      { title: 'Intraoperative MRI', description: 'Real-time imaging during surgery ensures maximal safe resection of tumors.' },
      { title: 'Awake Craniotomy', description: 'Brain mapping during surgery preserves critical language and motor functions.' },
      { title: 'Comprehensive Stroke Center', description: '24/7 stroke team with door-to-needle times averaging under 30 minutes.' },
      { title: 'Neuromodulation', description: 'Deep brain stimulation and other neuromodulation therapies for movement disorders and chronic pain.' },
      { title: 'Genetic Counseling', description: 'Specialized genetic testing and counseling for hereditary neurological conditions.' },
    ],

    recovery: {
      overview: 'Neurological recovery is highly individualized and depends on the condition treated. Our neurorehabilitation program is designed to maximize functional recovery through evidence-based therapies.',
      timeline: [
        { phase: 'Post-Operative', duration: '1–5 days', details: 'Close monitoring in our neuro-ICU with serial neurological assessments.' },
        { phase: 'Inpatient Rehab', duration: '1–3 weeks', details: 'Intensive rehabilitation with physical, occupational, and speech therapy.' },
        { phase: 'Outpatient Rehab', duration: '1–6 months', details: 'Continued therapy sessions with gradual return to daily activities.' },
        { phase: 'Long-Term Follow-up', duration: 'Ongoing', details: 'Regular neurological assessments, imaging, and medication management.' },
      ],
      tips: [
        'Prioritize quality sleep for neurological healing',
        'Engage in cognitive exercises as recommended',
        'Follow medication schedules precisely — especially anti-seizure medications',
        'Report any new or changing symptoms immediately',
        'Maintain a symptom diary for follow-up visits',
        'Explore support groups for your specific condition',
      ],
    },

    faqs: [
      { question: 'What conditions does your neurology team treat?', answer: 'We treat stroke, brain tumors, epilepsy, Parkinson\'s disease, multiple sclerosis, peripheral neuropathy, headache disorders, dementia, and neuromuscular conditions, among others.' },
      { question: 'How is a brain tumor diagnosed?', answer: 'Diagnosis typically involves MRI with contrast, sometimes followed by advanced imaging like MR spectroscopy or PET scan. A biopsy may be needed for definitive tissue diagnosis.' },
      { question: 'What is the recovery time after brain surgery?', answer: 'Most patients spend 3–5 days in hospital, followed by 4–8 weeks of gradual recovery. Full recovery depends on the type and location of surgery.' },
      { question: 'Do you offer second opinions?', answer: 'Yes, we welcome second-opinion consultations. You can share your imaging and records digitally for an initial review before scheduling an in-person visit.' },
    ],

    relatedDoctors: [
      { id: 'dr-002', name: 'Dr. Marcus Chen', title: 'Head of Neurosurgery', initials: 'MC', accentColor: 'purple' },
    ],

    relatedTreatments: [
      { name: 'Craniotomy', description: 'Surgical opening of the skull to access the brain for tumor removal or repair.', category: 'Surgical' },
      { name: 'Deep Brain Stimulation', description: 'Implanted device delivering electrical impulses to targeted brain areas.', category: 'Neuromodulation' },
      { name: 'Epilepsy Surgery', description: 'Surgical treatment to remove or disconnect seizure-causing brain tissue.', category: 'Surgical' },
      { name: 'Stroke Thrombectomy', description: 'Emergency removal of blood clots blocking brain arteries.', category: 'Emergency' },
      { name: 'Neuropsychological Testing', description: 'Comprehensive cognitive assessment for memory, attention, and executive function.', category: 'Diagnostic' },
    ],
  },

  {
    id: 'orthopedics',
    slug: 'orthopedics',
    title: 'Orthopedics',
    subtitle: 'Bone, Joint & Spine Care',
    heroTagline: 'Restoring Movement & Freedom',
    description: 'Joint replacements, sports medicine, and minimally invasive spine surgery by fellowship-trained surgeons.',
    longDescription: 'Our Orthopedic Center provides comprehensive musculoskeletal care — from sports injuries and arthritis to complex spine surgery and robotic joint replacements. Our fellowship-trained surgeons use the latest technologies to get you back to the activities you love.',
    icon: 'Bone',
    color: 'text-amber-400',
    bgColor: 'bg-amber-400/10',
    borderColor: 'border-amber-400/20',
    heroGradient: 'linear-gradient(135deg, #D97706 0%, #78350F 100%)',
    illustrationGradient: 'linear-gradient(135deg, #FCD34D 0%, #D97706 50%, #78350F 100%)',

    overview: {
      summary: 'From professional athletes to weekend warriors, our orthopedic team delivers precision musculoskeletal care. Our robotic-assisted surgical platform enables sub-millimeter accuracy in joint replacements, resulting in faster recovery and longer-lasting results.',
      keyPoints: [
        'Robotic-assisted joint replacement surgery',
        'Minimally invasive spine surgery center',
        'Sports medicine and arthroscopy',
        'Hand and upper extremity surgery',
        'Pediatric orthopedics',
        'Comprehensive physical rehabilitation',
      ],
      stats: [
        { label: 'Joint Replacements', value: '2,500+' },
        { label: 'Recovery Rate', value: '98%' },
        { label: 'Surgeons', value: '5' },
        { label: 'Avg Recovery', value: '40% faster' },
      ],
    },

    procedures: [
      { step: 1, title: 'Clinical Evaluation', description: 'Thorough physical examination, gait analysis, and review of imaging. Assessment of functional limitations and pain levels.' },
      { step: 2, title: 'Advanced Imaging', description: 'Weight-bearing X-rays, MRI, CT scans, and 3D surgical planning with patient-specific guides when needed.' },
      { step: 3, title: 'Pre-Surgical Optimization', description: 'Medical clearance, pre-hab exercises, nutritional optimization, and surgical planning with 3D models.' },
      { step: 4, title: 'Surgical Procedure', description: 'Robotic-assisted or minimally invasive surgery with real-time navigation and patient-specific instrumentation.' },
      { step: 5, title: 'Accelerated Recovery', description: 'Same-day mobilization protocols, multimodal pain management, and structured physical therapy program.' },
    ],

    benefits: [
      { title: 'Robotic Precision', description: 'Sub-millimeter accuracy in implant placement for optimal alignment and longevity.' },
      { title: 'Faster Recovery', description: 'Our enhanced recovery protocols get patients walking within hours of surgery.' },
      { title: 'Less Pain', description: 'Multimodal pain management reduces opioid use by up to 80% compared to traditional approaches.' },
      { title: 'Longer-Lasting Results', description: 'Precision implant placement extends the lifespan of joint replacements by 20–30%.' },
      { title: 'Smaller Incisions', description: 'Minimally invasive techniques mean less scarring, less blood loss, and shorter hospital stays.' },
      { title: 'Personalized Implants', description: '3D-printed patient-specific guides and custom implants for complex cases.' },
    ],

    recovery: {
      overview: 'Our rapid recovery protocols are designed to get you back on your feet quickly and safely. Most joint replacement patients are walking within hours of surgery and discharged within 1–2 days.',
      timeline: [
        { phase: 'Day of Surgery', duration: 'Day 0', details: 'Walking with assistance within hours. Multimodal pain management initiated.' },
        { phase: 'Hospital Stay', duration: '1–2 days', details: 'Physical therapy twice daily. Stair climbing assessment before discharge.' },
        { phase: 'Home Recovery', duration: '2–6 weeks', details: 'Outpatient physical therapy 2–3 times per week. Gradual increase in activity.' },
        { phase: 'Full Recovery', duration: '3–6 months', details: 'Return to sports and high-impact activities. Final implant integration and strength building.' },
      ],
      tips: [
        'Ice the surgical area for 20 minutes every 2 hours initially',
        'Perform prescribed exercises 3–4 times daily',
        'Use assistive devices (walker, cane) as directed',
        'Sleep with the operated leg elevated',
        'Stay ahead of pain — take medications on schedule',
        'Walk frequently, but rest between activity sessions',
      ],
    },

    faqs: [
      { question: 'Am I too young/old for joint replacement?', answer: 'There is no strict age limit. We evaluate each patient individually based on pain levels, functional limitations, and overall health. We perform successful joint replacements on patients ranging from 30 to 90+ years old.' },
      { question: 'How long does a joint replacement last?', answer: 'Modern implants with robotic-precise placement typically last 20–25+ years. Many of our patients never need a revision surgery.' },
      { question: 'Can I return to sports after surgery?', answer: 'Yes! Most patients return to low-impact sports (golf, swimming, cycling) within 3 months and higher-impact activities within 6 months, depending on the procedure.' },
      { question: 'What is robotic-assisted surgery?', answer: 'The surgeon uses a robotic arm that provides real-time feedback and sub-millimeter precision in bone preparation and implant positioning, resulting in better alignment and faster recovery.' },
    ],

    relatedDoctors: [
      { id: 'dr-003', name: 'Dr. Priya Kapoor', title: 'Director of Orthopedic Surgery', initials: 'PK', accentColor: 'amber' },
    ],

    relatedTreatments: [
      { name: 'Total Knee Replacement', description: 'Robotic-assisted replacement of the damaged knee joint with a prosthetic implant.', category: 'Surgical' },
      { name: 'Hip Resurfacing', description: 'Conservative alternative to total hip replacement preserving more natural bone.', category: 'Surgical' },
      { name: 'ACL Reconstruction', description: 'Arthroscopic repair of torn anterior cruciate ligament using graft tissue.', category: 'Sports Medicine' },
      { name: 'Spinal Fusion', description: 'Minimally invasive fusion of vertebrae to treat instability or degeneration.', category: 'Spine' },
      { name: 'PRP Therapy', description: 'Platelet-rich plasma injection to accelerate healing of tendons and joints.', category: 'Regenerative' },
    ],
  },

  {
    id: 'oncology',
    slug: 'oncology',
    title: 'Oncology',
    subtitle: 'Cancer Care & Research',
    heroTagline: 'Precision Cancer Medicine',
    description: 'Multidisciplinary cancer care with precision medicine, immunotherapy, and dedicated tumor boards.',
    longDescription: 'Our Oncology Center delivers hope through innovation. Combining molecular profiling, immunotherapy, targeted therapies, and access to cutting-edge clinical trials, we design treatment plans as unique as each patient. Our multidisciplinary tumor board ensures every case receives expert consensus.',
    icon: 'Ribbon',
    color: 'text-pink-400',
    bgColor: 'bg-pink-400/10',
    borderColor: 'border-pink-400/20',
    heroGradient: 'linear-gradient(135deg, #EC4899 0%, #831843 100%)',
    illustrationGradient: 'linear-gradient(135deg, #FBCFE8 0%, #EC4899 50%, #831843 100%)',

    overview: {
      summary: 'Our comprehensive cancer program integrates the latest advances in precision oncology, immunotherapy, and supportive care. Every patient receives a personalized treatment plan developed by our multidisciplinary tumor board, ensuring the best possible outcomes.',
      keyPoints: [
        'Genomic tumor profiling for targeted therapy',
        'Access to 50+ active clinical trials',
        'Weekly multidisciplinary tumor board reviews',
        'Advanced radiation therapy including proton beam',
        'Comprehensive survivorship and wellness program',
        'Dedicated oncology nurse navigators',
      ],
      stats: [
        { label: 'Survival Rate', value: '92%+' },
        { label: 'Clinical Trials', value: '50+' },
        { label: 'Oncologists', value: '7' },
        { label: 'Patients/Year', value: '3,500+' },
      ],
    },

    procedures: [
      { step: 1, title: 'Comprehensive Evaluation', description: 'Complete staging workup including imaging, biopsy, and molecular profiling of your tumor.' },
      { step: 2, title: 'Tumor Board Review', description: 'Your case is presented to our multidisciplinary team of oncologists, surgeons, radiologists, and pathologists.' },
      { step: 3, title: 'Personalized Treatment Plan', description: 'Based on your tumor\'s unique genetic profile, we design a targeted treatment strategy.' },
      { step: 4, title: 'Treatment Delivery', description: 'Chemotherapy, immunotherapy, radiation, surgery, or combination therapy delivered in our state-of-the-art facilities.' },
      { step: 5, title: 'Survivorship Program', description: 'Long-term monitoring, wellness support, and surveillance protocols to ensure continued health.' },
    ],

    benefits: [
      { title: 'Precision Medicine', description: 'Genomic profiling identifies targeted therapies specific to your tumor\'s molecular signature.' },
      { title: 'Immunotherapy Access', description: 'Cutting-edge immune checkpoint inhibitors and CAR-T cell therapy when appropriate.' },
      { title: 'Clinical Trial Access', description: 'Participation in novel treatment protocols before they become widely available.' },
      { title: 'Holistic Support', description: 'Integrative services including nutrition, psychology, social work, and palliative care.' },
      { title: 'Advanced Radiation', description: 'IMRT, stereotactic radiosurgery, and proton therapy for precise tumor targeting.' },
      { title: 'Nurse Navigators', description: 'Dedicated oncology nurses guide you through every step of your treatment journey.' },
    ],

    recovery: {
      overview: 'Cancer treatment and recovery are highly individualized journeys. Our survivorship program provides comprehensive support from diagnosis through treatment completion and beyond.',
      timeline: [
        { phase: 'Active Treatment', duration: 'Varies', details: 'Regular treatment cycles with monitoring, side effect management, and supportive care.' },
        { phase: 'Post-Treatment', duration: '1–3 months', details: 'Recovery from treatment effects, immune system rebuilding, and energy restoration.' },
        { phase: 'Surveillance', duration: '1–5 years', details: 'Regular imaging, lab work, and clinical assessments to monitor for recurrence.' },
        { phase: 'Survivorship', duration: 'Lifelong', details: 'Ongoing wellness, screening, and support through our survivorship program.' },
      ],
      tips: [
        'Maintain adequate nutrition — our dietitians can help',
        'Stay as physically active as your energy allows',
        'Communicate openly about side effects with your care team',
        'Attend all scheduled follow-up appointments',
        'Consider joining a support group for shared experiences',
        'Practice stress-reduction techniques like meditation',
      ],
    },

    faqs: [
      { question: 'What is precision oncology?', answer: 'Precision oncology analyzes your tumor\'s DNA to identify specific mutations driving cancer growth. This allows us to select targeted therapies that attack cancer cells while sparing healthy tissue, often with fewer side effects than traditional chemotherapy.' },
      { question: 'How do I know if I qualify for a clinical trial?', answer: 'Our clinical trials team evaluates each patient\'s eligibility based on cancer type, stage, prior treatments, and overall health. We actively match patients with appropriate trials and explain all options.' },
      { question: 'What supportive services are available during treatment?', answer: 'We offer comprehensive support including nutritional counseling, psychological services, pain management, social work, financial counseling, fertility preservation, and integrative therapies.' },
      { question: 'Can you treat rare cancers?', answer: 'Yes, our tumor board includes specialists with expertise in rare and complex cancers. We also collaborate with national cancer networks for the most challenging cases.' },
    ],

    relatedDoctors: [
      { id: 'dr-004', name: 'Dr. Fatima Al-Rashidi', title: 'Senior Oncologist', initials: 'FA', accentColor: 'pink' },
    ],

    relatedTreatments: [
      { name: 'Immunotherapy', description: 'Treatment that harnesses the immune system to fight cancer cells.', category: 'Systemic' },
      { name: 'Targeted Therapy', description: 'Drugs targeting specific molecular changes in cancer cells.', category: 'Systemic' },
      { name: 'Radiation Therapy', description: 'High-energy beams precisely targeting tumor tissue.', category: 'Radiation' },
      { name: 'Surgical Oncology', description: 'Surgical removal of tumors with clear margins.', category: 'Surgical' },
      { name: 'Genetic Counseling', description: 'Assessment of hereditary cancer risk and prevention strategies.', category: 'Preventive' },
    ],
  },

  {
    id: 'pediatrics',
    slug: 'pediatrics',
    title: 'Pediatrics',
    subtitle: 'Children & Adolescent Health',
    heroTagline: 'Nurturing Young Lives',
    description: 'Child-centered care from neonatology to adolescent medicine with dedicated pediatric ICUs.',
    longDescription: 'Our Pediatric Department creates a warm, child-friendly environment where families feel safe and supported. From newborn screening to adolescent wellness, our team of pediatric specialists provides compassionate, evidence-based care designed for growing bodies and minds.',
    icon: 'Baby',
    color: 'text-sky-400',
    bgColor: 'bg-sky-400/10',
    borderColor: 'border-sky-400/20',
    heroGradient: 'linear-gradient(135deg, #0EA5E9 0%, #0C4A6E 100%)',
    illustrationGradient: 'linear-gradient(135deg, #BAE6FD 0%, #0EA5E9 50%, #0C4A6E 100%)',

    overview: {
      summary: 'Our pediatric program provides comprehensive care for infants, children, and adolescents in a warm, family-friendly environment. With a Level III NICU and specialized pediatric emergency department, we are equipped to handle everything from routine checkups to complex medical conditions.',
      keyPoints: [
        'Level III NICU with 32 beds for critically ill newborns',
        'Dedicated pediatric emergency department',
        'Developmental and behavioral assessments',
        'Comprehensive vaccination programs',
        'Adolescent wellness and mental health services',
        'Child life specialists to reduce anxiety during visits',
      ],
      stats: [
        { label: 'NICU Beds', value: '32' },
        { label: 'Patients/Year', value: '12,000+' },
        { label: 'Pediatricians', value: '14+' },
        { label: 'Satisfaction', value: '4.8★' },
      ],
    },

    procedures: [
      { step: 1, title: 'Well-Child Visit', description: 'Comprehensive health assessment including growth measurement, developmental screening, and vaccination review.' },
      { step: 2, title: 'Developmental Screening', description: 'Age-appropriate assessments of motor, language, cognitive, and social-emotional development milestones.' },
      { step: 3, title: 'Diagnostic Evaluation', description: 'When concerns arise, targeted testing including lab work, imaging, and specialist referrals.' },
      { step: 4, title: 'Treatment & Management', description: 'Evidence-based treatment plans designed for children, with family involvement at every step.' },
      { step: 5, title: 'Follow-up & Education', description: 'Ongoing monitoring, family education, and transition planning as your child grows.' },
    ],

    benefits: [
      { title: 'Child-Friendly Environment', description: 'Colorful, welcoming spaces designed to reduce anxiety and make visits comfortable for children.' },
      { title: 'Family-Centered Care', description: 'Parents and caregivers are integral partners in every care decision.' },
      { title: 'Subspecialty Access', description: 'On-site access to pediatric specialists in cardiology, neurology, surgery, and more.' },
      { title: 'Child Life Services', description: 'Certified specialists use play and education to prepare children for medical experiences.' },
      { title: 'Telemedicine Options', description: 'Virtual visits available for follow-ups, mild illness assessments, and behavioral health.' },
      { title: 'Transition Programs', description: 'Structured transition from pediatric to adult care for adolescents with chronic conditions.' },
    ],

    recovery: {
      overview: 'Children are remarkably resilient, and our pediatric team is expertly trained to support young patients through recovery with age-appropriate care, pain management, and family involvement.',
      timeline: [
        { phase: 'Acute Care', duration: 'Varies', details: 'Child-friendly monitoring with family present. Pain managed with pediatric-specific protocols.' },
        { phase: 'Recovery', duration: '1–2 weeks', details: 'Gradual return to normal activities. School liaison services for extended absences.' },
        { phase: 'Follow-up', duration: '2–4 weeks', details: 'Post-treatment assessments and milestone checks to ensure normal development.' },
        { phase: 'Wellness Monitoring', duration: 'Ongoing', details: 'Regular well-child visits with growth tracking and preventive care.' },
      ],
      tips: [
        'Maintain regular feeding and sleep schedules during recovery',
        'Watch for changes in behavior that may indicate pain or distress',
        'Keep follow-up appointments — even if your child seems fully recovered',
        'Communicate with your child about their care in age-appropriate terms',
        'Ensure all vaccinations are up to date',
        'Create a calm, supportive home environment for healing',
      ],
    },

    faqs: [
      { question: 'At what age should I bring my child for their first visit?', answer: 'We recommend the first pediatric visit within 3–5 days of birth, followed by regular well-child checks at 1, 2, 4, 6, 9, and 12 months, then annually.' },
      { question: 'Do you handle pediatric emergencies?', answer: 'Yes, our dedicated pediatric emergency department is staffed 24/7 with physicians and nurses specifically trained in pediatric emergency medicine.' },
      { question: 'What vaccinations does my child need?', answer: 'We follow CDC-recommended vaccination schedules and provide all routine childhood immunizations. We\'re happy to discuss any concerns about vaccines with you.' },
      { question: 'Do you treat children with special needs?', answer: 'Absolutely. We have specialized programs for children with developmental delays, autism spectrum disorders, chronic conditions, and complex medical needs.' },
    ],

    relatedDoctors: [
      { id: 'dr-005', name: 'Dr. James Okafor', title: 'Pediatric Department Head', initials: 'JO', accentColor: 'sky' },
    ],

    relatedTreatments: [
      { name: 'Neonatal Intensive Care', description: 'Specialized critical care for premature and critically ill newborns.', category: 'Neonatology' },
      { name: 'Developmental Assessment', description: 'Comprehensive evaluation of child development milestones.', category: 'Diagnostic' },
      { name: 'Pediatric Surgery', description: 'Surgical procedures adapted for the unique needs of children.', category: 'Surgical' },
      { name: 'Adolescent Wellness', description: 'Confidential health services addressing teen-specific needs.', category: 'Wellness' },
      { name: 'Immunization Program', description: 'Complete vaccination services following recommended schedules.', category: 'Preventive' },
    ],
  },

  {
    id: 'emergency',
    slug: 'emergency-medicine',
    title: 'Emergency Care',
    subtitle: 'Trauma & Critical Response',
    heroTagline: 'Every Second Counts',
    description: '24/7 trauma center with rapid response teams and helicopter emergency medical services.',
    longDescription: 'Our Level I Trauma Center operates around the clock with a team of board-certified emergency physicians, trauma surgeons, and critical care specialists. With the fastest door-to-treatment times in the region and helicopter medevac capability, we are ready for any emergency.',
    icon: 'Siren',
    color: 'text-brand-teal',
    bgColor: 'bg-brand-teal/10',
    borderColor: 'border-brand-teal/20',
    heroGradient: 'linear-gradient(135deg, #0D9488 0%, #064E3B 100%)',
    illustrationGradient: 'linear-gradient(135deg, #99F6E4 0%, #0D9488 50%, #064E3B 100%)',

    overview: {
      summary: 'When emergencies strike, our Level I Trauma Center delivers rapid, life-saving care. With an average door-to-physician time under 10 minutes and comprehensive capabilities including surgical suites, intensive care, and helicopter transport, we are equipped to handle the most critical situations.',
      keyPoints: [
        'Level I Trauma Center designation',
        'Average door-to-physician time: 8 minutes',
        'Helicopter emergency medical services (HEMS)',
        'Dedicated pediatric emergency bay',
        'Stroke and STEMI fast-track protocols',
        'On-site imaging, laboratory, and pharmacy',
      ],
      stats: [
        { label: 'Annual ER Visits', value: '45,000+' },
        { label: 'Door-to-Doc', value: '8 min' },
        { label: 'ER Physicians', value: '18' },
        { label: 'Operating 24/7', value: '365 days' },
      ],
    },

    procedures: [
      { step: 1, title: 'Triage & Assessment', description: 'Immediate assessment by trained triage nurses to determine acuity level and prioritize care.' },
      { step: 2, title: 'Rapid Evaluation', description: 'Emergency physician examination within minutes, with point-of-care testing and bedside imaging.' },
      { step: 3, title: 'Stabilization', description: 'Life-saving interventions including airway management, hemorrhage control, and resuscitation as needed.' },
      { step: 4, title: 'Definitive Care', description: 'Transfer to OR, cath lab, or specialized unit for definitive treatment. Continuous monitoring throughout.' },
      { step: 5, title: 'Disposition & Follow-up', description: 'Safe discharge with clear instructions, or admission with specialist handoff and family communication.' },
    ],

    benefits: [
      { title: 'Fastest Response Times', description: 'Average door-to-physician time of 8 minutes — among the fastest in the nation.' },
      { title: 'Helicopter Transport', description: 'HEMS capability brings critical patients to definitive care in minutes, not hours.' },
      { title: 'Full Surgical Capability', description: 'Operating rooms staffed 24/7 with trauma surgeons, anesthesiologists, and support staff.' },
      { title: 'Stroke & Heart Attack Fast Track', description: 'Dedicated protocols ensure immediate treatment for time-sensitive emergencies.' },
      { title: 'Seamless Specialist Access', description: 'Every specialty available on-call 24/7 for immediate consultation.' },
      { title: 'Family Communication', description: 'Dedicated liaisons keep families informed during critical care situations.' },
    ],

    recovery: {
      overview: 'Recovery from emergency treatment depends entirely on the nature and severity of the condition. Our team ensures seamless transition from emergency care to inpatient, rehabilitation, or outpatient follow-up.',
      timeline: [
        { phase: 'Emergency Stabilization', duration: 'Minutes–Hours', details: 'Immediate life-saving interventions and stabilization.' },
        { phase: 'Acute Hospital Care', duration: '1–14 days', details: 'Inpatient monitoring, treatment, and specialist consultations.' },
        { phase: 'Rehabilitation', duration: '2–12 weeks', details: 'Physical therapy, occupational therapy, and transitional care as needed.' },
        { phase: 'Outpatient Follow-up', duration: 'Ongoing', details: 'Regular follow-up visits, medication management, and long-term monitoring.' },
      ],
      tips: [
        'Follow all discharge instructions carefully',
        'Take all prescribed medications as directed',
        'Attend follow-up appointments — they are critical',
        'Watch for warning signs listed in your discharge papers',
        'Don\'t hesitate to return if symptoms worsen',
        'Establish care with a primary physician for ongoing health management',
      ],
    },

    faqs: [
      { question: 'When should I go to the ER vs. urgent care?', answer: 'Call 911 or visit the ER for life-threatening situations: chest pain, difficulty breathing, severe bleeding, stroke symptoms, major injuries, or loss of consciousness. Urgent care is appropriate for non-life-threatening concerns like minor cuts, sprains, or mild illness.' },
      { question: 'What should I bring to the ER?', answer: 'Bring your ID, insurance card, a list of current medications, and any relevant medical records. If possible, have a family member accompany you.' },
      { question: 'How long will I wait in the ER?', answer: 'Wait times depend on acuity. Life-threatening conditions are treated immediately. Our average door-to-physician time is 8 minutes, but less urgent cases may wait longer during peak hours.' },
      { question: 'Do you treat children in the ER?', answer: 'Yes, we have a dedicated pediatric emergency bay with physicians and nurses trained in pediatric emergency medicine, along with child life specialists to reduce anxiety.' },
    ],

    relatedDoctors: [
      { id: 'dr-006', name: 'Dr. Sofia Andersson', title: 'Emergency Medicine Director', initials: 'SA', accentColor: 'emerald' },
    ],

    relatedTreatments: [
      { name: 'Trauma Surgery', description: 'Emergency surgical intervention for life-threatening injuries.', category: 'Surgical' },
      { name: 'Stroke Protocol', description: 'Rapid assessment and treatment for acute stroke including tPA and thrombectomy.', category: 'Emergency' },
      { name: 'Cardiac Resuscitation', description: 'Advanced cardiac life support for cardiac arrest and acute coronary events.', category: 'Emergency' },
      { name: 'Toxicology Management', description: 'Treatment of poisoning, overdose, and environmental exposures.', category: 'Toxicology' },
      { name: 'Critical Care Transfer', description: 'Seamless transition to ICU for patients requiring ongoing intensive monitoring.', category: 'Critical Care' },
    ],
  },
];

export const getServices = (lang: string) => lang === "ar" ? servicesDataAr : servicesDataEn;

export function getServiceById(id: string, lang: string = "en") {
  const services = getServices(lang);
  return services.find(s => s.id === id);
}


