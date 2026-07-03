const fs = require('fs');

const enPath = 'src/locales/en.json';
const arPath = 'src/locales/ar.json';

const en = JSON.parse(fs.readFileSync(enPath, 'utf8'));
const ar = JSON.parse(fs.readFileSync(arPath, 'utf8'));

// Add nav translations
en.nav = {
  departments: "Departments",
  doctors: "Doctors",
  about: "About",
  awards: "Awards",
  reviews: "Reviews",
  news: "News",
  contact: "Contact"
};

ar.nav = {
  departments: "الأقسام",
  doctors: "الأطباء",
  about: "من نحن",
  awards: "الجوائز",
  reviews: "التقييمات",
  news: "الأخبار",
  contact: "اتصل بنا"
};

// Add page headers
en.pages = {
  aboutTitle: "About Maidan Health",
  aboutDesc: "We are committed to delivering world-class healthcare, blending cutting-edge technology with compassionate patient care.",
  reviewsTitle: "Patient Experiences",
  reviewsDesc: "Hear directly from our patients about their experiences at Maidan Health.",
  newsTitle: "Latest News",
  newsDesc: "Stay updated with the latest medical breakthroughs and announcements from Maidan Health.",
  contactTitle: "Contact Us",
  contactDesc: "Get in touch with our team for appointments, inquiries, or emergency assistance.",
  departmentsTitle: "Our Departments",
  departmentsDesc: "Explore our comprehensive range of specialized medical departments and world-class treatments."
};

ar.pages = {
  aboutTitle: "عن ميدان هيلث",
  aboutDesc: "نحن ملتزمون بتقديم رعاية صحية عالمية المستوى، نمزج بين أحدث التقنيات والرعاية الرحيمة للمرضى.",
  reviewsTitle: "تجارب المرضى",
  reviewsDesc: "استمع مباشرة من مرضانا حول تجاربهم في ميدان هيلث.",
  newsTitle: "أحدث الأخبار",
  newsDesc: "ابق على اطلاع بأحدث الإنجازات الطبية والإعلانات من ميدان هيلث.",
  contactTitle: "اتصل بنا",
  contactDesc: "تواصل مع فريقنا للمواعيد، الاستفسارات، أو المساعدة الطارئة.",
  departmentsTitle: "أقسامنا",
  departmentsDesc: "استكشف مجموعتنا الشاملة من الأقسام الطبية المتخصصة والعلاجات ذات المستوى العالمي."
};

fs.writeFileSync(enPath, JSON.stringify(en, null, 2));
fs.writeFileSync(arPath, JSON.stringify(ar, null, 2));
