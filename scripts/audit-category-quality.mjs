import fs from "node:fs";
import path from "node:path";
import ts from "typescript";
const files = fs.readdirSync("src", { recursive: true }).filter(f => /\.tsx?$/.test(f)).map(f => path.join("src", f));
const routes = files.filter(f => /[\\/]page\.tsx$/.test(f));
const parseErrors = [];
const flags = [];
for (const file of files) {
  const content = fs.readFileSync(file, "utf8");
  const ast = ts.createSourceFile(file, content, ts.ScriptTarget.Latest, true, file.endsWith("tsx") ? ts.ScriptKind.TSX : ts.ScriptKind.TS);
  for (const diagnostic of ast.parseDiagnostics) parseErrors.push({ file, message: ts.flattenDiagnosticMessageText(diagnostic.messageText, " ") });
  for (const [issue, pattern] of Object.entries({
    wordTargetPadding: /repeatParagraphs|targetWordCount/,
    unsupportedClinicalClaim: /validated indicators of relationship health|clinically proven|clinically validated assessment(?!s)/i,
    searchLabelInUI: />(?:AI Summary|Voice Search Answer|Featured Snippet)</,
    populationBadge: /~\d+% of Population/,
    fixedTravelSaving: /60-70% (?:less|cheaper)/,
  })) if (pattern.test(content)) flags.push({file, issue});
}
const planning = fs.readFileSync("src/data/travel/planningNotes.ts", "utf8");
const keys = new Set([...planning.matchAll(/^  (?:'([^']+)'|([a-z]+)): \{/gm)].map(m => m[1] || m[2]));
const travel = [];
for (const name of ["honeymoonDestinations", "proposalDestinations", "romanticDestinations"]) {
  const content = fs.readFileSync(`src/data/travel/${name}.ts`, "utf8");
  for (const [,slug] of content.matchAll(/slug:\s*"([^"]+)"/g)) travel.push({ family:name, slug, planningCovered:[...keys].some(k=>slug.includes(k)) });
}
const gifts = fs.readdirSync("src/app/gifts", { withFileTypes:true }).filter(d=>d.isDirectory() && fs.existsSync(`src/app/gifts/${d.name}/page.tsx`)).map(d=>({category:d.name,decisionGuidance:fs.readFileSync(`src/app/gifts/${d.name}/page.tsx`,"utf8").includes("<GiftDecisionNotes")}));
const result = {sourceFiles:files.length,routeSourceFiles:routes.length,parseErrors,travelDestinations:travel,giftCategories:gifts,flags,note:"Flags require contextual editorial review; a negative finding or a word count is not an AdSense policy verdict. Local ignored feature trees are included in the source scan but are not guaranteed to be deployed."};
fs.mkdirSync("docs/category-quality",{recursive:true});
fs.writeFileSync("docs/category-quality/source-audit.json",JSON.stringify(result,null,2)+"\n");
console.log(JSON.stringify({sourceFiles:files.length,routeSourceFiles:routes.length,parseErrors:parseErrors.length,travelGuides:travel.length,travelWithoutPlanning:travel.filter(t=>!t.planningCovered),giftCategories:gifts.length,flags},null,2));
if (parseErrors.length || travel.some(t=>!t.planningCovered) || gifts.some(t=>!t.decisionGuidance)) process.exitCode=1;
