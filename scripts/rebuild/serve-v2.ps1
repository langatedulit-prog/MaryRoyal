# Restarts the local v2 dev server (FRONTEND_VERSION=v2) on port 3200.
# Usage: powershell -ExecutionPolicy Bypass -File scripts/rebuild/serve-v2.ps1 [-Port 3200] [-Frontend v2]
param(
  [int]$Port = 3200,
  [string]$Frontend = 'v2'
)
$ErrorActionPreference = 'Stop'
$root = Resolve-Path (Join-Path $PSScriptRoot '..\..')
Set-Location $root
$existing = Get-NetTCPConnection -LocalPort $Port -State Listen -ErrorAction SilentlyContinue | Select-Object -First 1
if ($existing) {
  Stop-Process -Id $existing.OwningProcess -Force -ErrorAction SilentlyContinue
  Start-Sleep -Milliseconds 700
}
$env:DATABASE_URL = 'postgresql://postgres:postgres@localhost:55432/mrs_rebuild_dev'
$env:PORT = "$Port"
$env:NODE_ENV = 'development'
$env:ALLOW_DEMO_SEED = 'true'
$env:FRONTEND_VERSION = $Frontend
$log = Join-Path $root "docs/rebuild/logs/dev-$Frontend-$Port.log"
$err = Join-Path $root "docs/rebuild/logs/dev-$Frontend-$Port.err.log"
$p = Start-Process -FilePath 'node' -ArgumentList 'src/server.js' -RedirectStandardOutput $log -RedirectStandardError $err -WindowStyle Hidden -PassThru
for ($i = 0; $i -lt 30; $i++) {
  Start-Sleep -Milliseconds 500
  if (Get-NetTCPConnection -LocalPort $Port -State Listen -ErrorAction SilentlyContinue) { break }
}
Write-Output "v2 dev server pid=$($p.Id) port=$Port frontend=$Frontend log=$log"
