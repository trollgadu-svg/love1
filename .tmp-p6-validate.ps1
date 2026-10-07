$out = ".tmp-p6-validate-out.json"
Remove-Item $out -ErrorAction SilentlyContinue
node .tmp-p6-validate.js 2>&1 | Out-File $out -Encoding utf8
"EXITCODE=$LASTEXITCODE" | Out-File .tmp-p6-validate-exit.txt -Encoding utf8 -Append
"done" | Out-File ".tmp-p6-validate.done" -Encoding utf8
