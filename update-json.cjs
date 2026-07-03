const fs = require('fs');
const en = JSON.parse(fs.readFileSync('src/locales/en.json', 'utf8'));
en.hero.trust1 = 'JCI Accredited';
en.hero.trust2 = '70+ Specialists';
en.hero.trust3 = 'Same-Day Appointments';
fs.writeFileSync('src/locales/en.json', JSON.stringify(en, null, 2));

const ar = JSON.parse(fs.readFileSync('src/locales/ar.json', 'utf8'));
ar.hero.trust1 = 'معتمد من اللجنة الدولية المشتركة';
ar.hero.trust2 = '+70 أخصائي';
ar.hero.trust3 = 'مواعيد في نفس اليوم';
fs.writeFileSync('src/locales/ar.json', JSON.stringify(ar, null, 2));
