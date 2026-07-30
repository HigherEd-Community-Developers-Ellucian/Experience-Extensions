$ErrorActionPreference = 'Stop'

$root = Split-Path -Parent $PSScriptRoot
$generatedContent = Join-Path $root 'src/data/manualContent.generated.js'
$required = @(
    'PROJECT_STATUS.md',
    'TASKS.md',
    'STYLE_GUIDE.md',
    'CONTRIBUTING.md',
    'book/00-title-page.md',
    'book/01-how-to-use-this-guide.md',
    'book/02-development-environment.md',
    'book/03-modern-javascript.md',
    'book/26-continuing-education.md',
    'book/appendices/glossary.md',
    'book/appendices/project-intake-template.md'
)

$missing = @()
foreach ($relative in $required) {
    $path = Join-Path $root $relative
    if (-not (Test-Path $path)) {
        $missing += $relative
    }
}

if ($missing.Count -gt 0) {
    Write-Error "Missing required documentation files: $($missing -join ', ')"
}

if (-not (Test-Path $generatedContent)) {
    Write-Error 'Missing generated page content. Run npm run content:sync.'
}

$markdownFiles = Get-ChildItem -Path $root -Recurse -Include *.md | Where-Object {
    $_.FullName -notmatch '\\node_modules\\' -and $_.FullName -notmatch '\\output\\'
}

$brokenLinks = @()
$linkPattern = '\[[^\]]+\]\(([^)]+)\)'
foreach ($file in $markdownFiles) {
    $content = Get-Content -Raw $file.FullName
    foreach ($match in [regex]::Matches($content, $linkPattern)) {
        $target = $match.Groups[1].Value
        if ($target -match '^(https?:|mailto:|#)' -or $target -eq '') {
            continue
        }
        $targetPath = Join-Path $file.DirectoryName $target
        if (-not (Test-Path $targetPath)) {
            $brokenLinks += "$($file.FullName): $target"
        }
    }
}

if ($brokenLinks.Count -gt 0) {
    Write-Error "Broken local Markdown links:`n$($brokenLinks -join "`n")"
}

Write-Host "Documentation validation passed for $($markdownFiles.Count) Markdown file(s)."
