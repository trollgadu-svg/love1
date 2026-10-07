$out = ".tmp-p6-tsc.log"
Remove-Item $out -ErrorAction SilentlyContinue
$npx = Join-Path $env:APPDATA "npm\npx.cmd"
if (-not (Test-Path $npx)) { $npx = "npx" }
& $npx tsc --noEmit 2>&1 | Out-File $out -Encoding utf8
"EXITCODE=$LASTEXITCODE" | Out-File $out -Encoding utf8 -Append
"done" | Out-File ".tmp-p6-tsc.done" -Encoding utf8
