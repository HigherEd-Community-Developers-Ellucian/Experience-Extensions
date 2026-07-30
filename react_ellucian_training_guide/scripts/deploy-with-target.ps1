param(
    [Parameter(Mandatory = $true)]
    [ValidateSet('test','prod')]
    [string]$Target,

    [Parameter(Mandatory = $true)]
    [string]$Command
)

$ErrorActionPreference = 'Stop'

function Get-DotEnvValue {
    param(
        [Parameter(Mandatory = $true)]
        [string]$Path,
        [Parameter(Mandatory = $true)]
        [string]$Key
    )

    if (-not (Test-Path $Path)) {
        return $null
    }

    $line = Get-Content $Path |
        Where-Object { $_ -match "^\s*$Key\s*=" } |
        Select-Object -First 1

    if (-not $line) {
        return $null
    }

    $value = $line -replace "^\s*$Key\s*=\s*", ''
    return $value.Trim()
}

$repoRoot = Split-Path -Parent $PSScriptRoot
$envPath = Join-Path $repoRoot '.env'

$tokenKey = if ($Target -eq 'test') { 'EXPERIENCE_EXTENSION_UPLOAD_TOKEN_TEST' } else { 'EXPERIENCE_EXTENSION_UPLOAD_TOKEN_PROD' }
$token = Get-DotEnvValue -Path $envPath -Key $tokenKey

if (-not $token) {
    # fallback to currently active single-key token if team has not moved yet
    $token = Get-DotEnvValue -Path $envPath -Key 'EXPERIENCE_EXTENSION_UPLOAD_TOKEN'
}

if (-not $token) {
    throw "No upload token found. Expected $tokenKey (or EXPERIENCE_EXTENSION_UPLOAD_TOKEN fallback) in $envPath"
}

$env:EXPERIENCE_EXTENSION_UPLOAD_TOKEN = $token
Write-Output "Using upload token target: $Target"

Push-Location $repoRoot
try {
    Invoke-Expression $Command
    if ($LASTEXITCODE -ne 0) {
        exit $LASTEXITCODE
    }
} finally {
    Pop-Location
}
