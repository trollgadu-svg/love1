const fs=require('fs');const path=require('path');const ROOT=process.cwd();const issuesFile=path.join(ROOT,'sitemap-canonical-issues.json');if(!fs.existsSync(issuesFile)){console.error('No issues file'); process.exit(1);}const issues=JSON.parse(fs.readFileSync(issuesFile,'utf8'));const changedFiles=[];for(const it of issues){const f=path.join(ROOT,it.file); if(!fs.existsSync(f)) continue; let content=fs.readFileSync(f,'utf8'); const expected=it.expected; const field=it.field; let newContent=content; if(field==='alternates.canonical'){ // replace canonical: '...' inside alternates block
    newContent = newContent.replace(/(alternates\s*:\s*\{[\s\S]*?canonical\s*:\s*)['\"][^'\"]+['\"]/,(m=> m ? m.replace(/(['\"])((?:\\.|[^\\'\"])*)\1$/, '"'+expected+'"') : ''));
    // fallback simpler replace
    if(newContent===content){
      newContent = content.replace(/canonical\s*:\s*['\"][^'\"]+['\"]/g, `canonical: "${expected}"`);
    }
  } else if(field==='openGraph.url'){
    // replace url: '...' inside openGraph
    newContent = newContent.replace(/(openGraph\s*:\s*\{[\s\S]*?url\s*:\s*)['\"][^'\"]+['\"]/,(m=> m ? m.replace(/(['\"])((?:\\.|[^\\'\"])*)\1$/, '"'+expected+'"') : ''));
    if(newContent===content){
      newContent = content.replace(/openGraph\s*:\s*\{[\s\S]*?\}/g, (match)=>{
        if(match.includes('url:')){
          return match.replace(/url\s*:\s*['\"][^'\"]+['\"]/g, `url: "${expected}"`);
        }
        return match.replace(/\}/,'  ,url: "'+expected+'"\n}');
      });
    }
  } else if(field==='json-ld.url'){
    // replace "url": "..."
    newContent = newContent.replace(/\"url\"\s*:\s*\"[^\"]+\"/g, `\"url\": \"${expected}\"`);
  } else {
    // generic replace of the wrong value with expected
    newContent = content.replace(new RegExp(it.value.replace(/[.*+?^${}()|[\\]\\]/g,'\\$&'),'g'), expected);
  }
  if(newContent!==content){ fs.writeFileSync(f,newContent,'utf8'); changedFiles.push(it.file); }
}
fs.writeFileSync('apply-canonical-fixes-report.json', JSON.stringify({changed: changedFiles.length, files: changedFiles}, null,2));console.log('Applied fixes to', changedFiles.length, 'files');
