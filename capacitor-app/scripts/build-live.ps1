param([Parameter(Mandatory = $true)][string]$AppUrl)
$ErrorActionPreference = 'Stop'
$address = [Uri]$AppUrl
if ($address.Scheme -ne 'https' -or $address.UserInfo -or $address.AbsolutePath -ne '/') {
  throw 'Provide the deployed HTTPS application origin.'
}
$previousUrl = $env:MRS_APP_URL
$previousMode = $env:MRS_LIVE_BUILD
try {
  $env:MRS_APP_URL = $address.GetLeftPart([UriPartial]::Authority)
  $env:MRS_LIVE_BUILD = '1'
  & (Join-Path $PSScriptRoot 'build-local.ps1')
  if ($LASTEXITCODE -ne 0) { throw 'Android build failed.' }
  $root = Split-Path -Parent $PSScriptRoot
  $artifacts = Join-Path $root 'artifacts'
  New-Item -ItemType Directory -Force -Path $artifacts | Out-Null
  Copy-Item -LiteralPath (Join-Path $root 'android/app/build/outputs/apk/debug/app-debug.apk') -Destination (Join-Path $artifacts 'MRS-Live-debug.apk') -Force
  Write-Host "Live test APK: $(Join-Path $artifacts 'MRS-Live-debug.apk')"
} finally {
  $env:MRS_APP_URL = $previousUrl
  $env:MRS_LIVE_BUILD = $previousMode
}
