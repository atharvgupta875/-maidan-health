const fs = require('fs');

const txt = fs.readFileSync('src/data/services.ts', 'utf8');
const arImp = 'import { servicesDataAr } from "./servicesAr";\n';
let replaced = txt.replace('export const servicesData: Service[] = [', 'const servicesDataEn: Service[] = [');

// replace getServiceById
replaced = replaced.replace(
  'export function getServiceById(id: string)', 
  'export const getServices = (lang: string) => lang === "ar" ? servicesDataAr : servicesDataEn;\n\nexport function getServiceById(id: string, lang: string = "en") {\n  const services = getServices(lang);\n  return services.find(s => s.id === id);\n}\n\nfunction old_getServiceById(id: string)'
);

// fix inside old_getServiceById if it exists
replaced = replaced.replace(
  'function old_getServiceById(id: string) {',
  '// @ts-ignore\nfunction old_getServiceById(id: string) {'
)

fs.writeFileSync('src/data/services.ts', arImp + replaced);
console.log("Updated services.ts");
