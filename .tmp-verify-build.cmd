@echo off
cd /d c:\Users\saiww\loveverse-frontend
echo BUILD_START %date% %time% > .tmp-verify-build.log
"C:\Program Files\nodejs\node.exe" "c:\Users\saiww\loveverse-frontend\node_modules\next\dist\bin\next" build >> .tmp-verify-build.log 2>&1
echo BUILD_EXIT=%ERRORLEVEL% >> .tmp-verify-build.log
