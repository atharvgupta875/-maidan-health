const fs = require('fs');

const txt = fs.readFileSync('src/data/branches.ts', 'utf8');
const arImp = 'import { branchesDataAr } from "./branchesAr";\n';
let replaced = txt.replace('export const branchesData: Branch[] = [', 'const branchesDataEn: Branch[] = [');

replaced += '\n\nexport const getBranchesData = (lang: string) => lang === "ar" ? branchesDataAr : branchesDataEn;\n';

fs.writeFileSync('src/data/branches.ts', arImp + replaced);
console.log("Updated branches.ts");
