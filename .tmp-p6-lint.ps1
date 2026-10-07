$out = ".tmp-p6-lint.log"
Remove-Item $out -ErrorAction SilentlyContinue
$npx = Join-Path $env:APPDATA "npm\npx.cmd"
if (-not (Test-Path $npx)) { $npx = "npx" }
& $npx eslint "src/app/proposal-ideas/[slug]/page.tsx" "src/data/proposalIdeas.ts" 2>&1 | Out-File $out -Encoding utf8
"EXITCODE=$LASTEXITCODE" | Out-File $out -Encoding utf8 -Append
"done" | Out-File ".tmp-p6-lint.done" -Encoding utf8
