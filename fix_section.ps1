$file = "c:\Users\saiww\loveverse-frontend\src\components\landing\LoveLetterGeneratorSection.tsx"
$content = Get-Content $file -Raw

$old = "      />`r`n            {/* Floating chips above card */}"
$new = "      />`r`n            <div className=""relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"">`r`n              <div>`r`n                <motion.div`r`n                  initial={{ opacity: 0, y: 40 }}`r`n                  animate={isVisible ? { opacity: 1, y: 0 } : {}}`r`n                  transition={{ duration: 0.7 }}`r`n                >`r`n            {/* Floating chips above card */}"

if ($content -match [regex]::Escape($old)) {
    $content = $content.Replace($old, $new)
    Set-Content $file $content
    Write-Host "Replacement successful"
} else {
    Write-Host "Pattern NOT FOUND"
}
