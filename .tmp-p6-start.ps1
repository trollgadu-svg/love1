$out = ".tmp-p6-start.log"
Remove-Item $out -ErrorAction SilentlyContinue
$npx = Join-Path $env:APPDATA "npm\npx.cmd"
if (-not (Test-Path $npx)) { $npx = "npx" }
& $npx next start -p 3008 2>&1 | Out-File $out -Encoding utf8
