$path = 'src/data/proposalIdeas.ts'
$lines = Get-Content $path
$slugs = @()
$index = 0
while ($index -lt $lines.Count) {
    $line = $lines[$index]
    if ($line -match '^\s*slug:\s*"([^"]+)"') {
        $slug = $Matches[1]
        $foundSeo = $false
        $foundEnd = $false
        for ($j = $index + 1; $j -lt $lines.Count; $j++) {
            $next = $lines[$j]
            if ($next -match '^\s*seoContent:\s*`') { $foundSeo = $true; break }
            if ($next -match '^\s*}\s*,?$') { $foundEnd = $true; break }
        }
        if (-not $foundSeo) { $slugs += $slug }
    }
    $index++
}
Write-Output "missing seoContent count: $($slugs.Count)"
$slugs | ForEach-Object { Write-Output $_ }
