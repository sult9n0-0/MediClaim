$ErrorActionPreference = "Stop"

$Chrome = "${env:ProgramFiles}\Google\Chrome\Application\chrome.exe"
$DebugPort = 9222
$DebugUrl = "http://127.0.0.1:$DebugPort/json/version"

if (!(Test-Path $Chrome)) {
    $Chrome = "${env:ProgramFiles(x86)}\Google\Chrome\Application\chrome.exe"
}

if (!(Test-Path $Chrome)) {
    throw "Google Chrome installation not found."
}

$Existing = Get-NetTCPConnection -LocalPort $DebugPort -State Listen -ErrorAction SilentlyContinue

if ($Existing) {
    Write-Host "Chrome debugging endpoint already running."
} else {
    $Profile = Join-Path $env:LOCALAPPDATA "PicCheckChrome"

    New-Item -ItemType Directory -Force -Path $Profile | Out-Null

    Start-Process -FilePath $Chrome -ArgumentList @(
        "--remote-debugging-port=$DebugPort",
        "--user-data-dir=$Profile",
        "--no-first-run",
        "https://gemini.google.com/app"
    )

    Write-Host "Started dedicated PicCheck Chrome profile."
    Write-Host "Sign in to Gemini in this Chrome window if needed."
}

Write-Host "Waiting for Chrome debugging endpoint..."

for ($i = 0; $i -lt 30; $i++) {
    try {
        $Result = Invoke-RestMethod -Uri $DebugUrl -TimeoutSec 2
        Write-Host "Chrome connected:"
        Write-Host $Result.Browser
        exit 0
    } catch {
        Start-Sleep -Seconds 1
    }
}

throw "Chrome debugging endpoint did not become available."
