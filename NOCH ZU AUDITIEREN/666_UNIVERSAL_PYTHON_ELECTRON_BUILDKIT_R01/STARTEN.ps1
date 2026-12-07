param([string]$Action = 'gui')
$ErrorActionPreference = 'Stop'
Set-Location -LiteralPath $PSScriptRoot
if ($Action -eq 'gui') {
    try { & (Join-Path $PSScriptRoot 'tools\cyber-boot.ps1') }
    catch { Write-Warning "Cyber boot fallback: $_" }
    & (Join-Path $PSScriptRoot 'tools\menu-gui.ps1')
    exit $LASTEXITCODE
}
& (Join-Path $PSScriptRoot 'tools\bootstrap.ps1') -Action $Action
if ($null -ne $LASTEXITCODE) { exit $LASTEXITCODE }
