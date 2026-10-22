// Removes exact repeated strings, preserving first occurrence and source formatting.
// Review docs/gsc-collection-inventory.json before running this maintenance command.
import fs from 'node:fs';
import ts from 'typescript';
const rows = JSON.parse(fs.readFileSync('docs/gsc-collection-inventory.json', 'utf8'));
let removed = 0;
for (const row of rows.filter(r => r.count > r.unique)) {
 const source = fs.readFileSync(row.file, 'utf8');
 const tree = ts.createSourceFile(row.file, source, ts.ScriptTarget.Latest, true);
 const edits = [];
 function visit(node) {
  if (ts.isVariableDeclaration(node) && node.name.getText(tree) === row.name && node.initializer && ts.isArrayLiteralExpression(node.initializer)) {
   const seen = new Set();
   for (const item of node.initializer.elements) {
    if (!ts.isStringLiteralLike(item)) throw new Error(`Nonliteral entry: ${row.file}`);
    const normalized = item.text.trim().toLowerCase();
    if (seen.has(normalized)) {
     let start=item.getStart(tree), end=item.end;
     if (source[end]===',') end++;
     else {
      let comma=start-1;
      while(comma>=0 && /\s/.test(source[comma]))comma--;
      if(source[comma]===',')start=comma;
     }
     edits.push([start,end]);
    }
    seen.add(normalized);
   }
   return;
  }
  ts.forEachChild(node,visit);
 }
 visit(tree);
 if(edits.length!==row.count-row.unique) throw new Error(`Inventory mismatch: ${row.file}`);
 let result=source;
 for(const [start,end] of edits.sort((a,b)=>b[0]-a[0]))result=result.slice(0,start)+result.slice(end);
 fs.writeFileSync(row.file,result);
 removed+=edits.length;
}
console.log('Removed exact duplicate collection entries:',removed);
