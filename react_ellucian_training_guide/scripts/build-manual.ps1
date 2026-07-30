$ErrorActionPreference = 'Stop'

$root = Split-Path -Parent $PSScriptRoot
$book = Join-Path $root 'book'
$output = Join-Path $root 'output'
$combined = Join-Path $output 'react-ellucian-training-manual.md'

New-Item -ItemType Directory -Force $output | Out-Null

& (Join-Path $PSScriptRoot 'sync-manual-page-content.ps1')

$chapterFiles = Get-ChildItem -Path $book -File -Filter '*.md' | Sort-Object Name
$appendixFiles = Get-ChildItem -Path (Join-Path $book 'appendices') -File -Filter '*.md' | Sort-Object Name

Set-Content -Path $combined -Value '<!-- Generated from book/. Do not edit output directly. -->' -Encoding utf8
Add-Content -Path $combined -Value ''

foreach ($file in @($chapterFiles + $appendixFiles)) {
    Add-Content -Path $combined -Value (Get-Content -Raw $file.FullName)
    Add-Content -Path $combined -Value "`n`n"
}

Write-Host "Wrote $combined"
