$ErrorActionPreference = 'Stop'

$root = Split-Path -Parent $PSScriptRoot
$files = Get-ChildItem -Path (Join-Path $root 'examples') -Recurse -Include *.js
$tsconfig = Join-Path $root 'examples/tsconfig.json'

if (-not $files) {
    Write-Host 'No JavaScript examples found.'
    exit 0
}

foreach ($file in $files) {
    Write-Host "Checking $($file.FullName)"
    node --check $file.FullName
}

Write-Host "Checked $($files.Count) JavaScript example file(s)."

if (Test-Path $tsconfig) {
    Write-Host "Checking TypeScript examples with $tsconfig"
    npx tsc --project $tsconfig --noEmit
}
