$ErrorActionPreference = "Stop"

$VM = "MediClaim-Ubuntu"
$User = "yehwach"
$Port = 2222
$VBox = "$env:ProgramFiles\Oracle\VirtualBox\VBoxManage.exe"

Write-Host "`n===================================="
Write-Host " MediClaim SSH Connection Manager"
Write-Host "====================================`n"

if (!(Test-Path $VBox)) {
    throw "VirtualBox VBoxManage.exe not found."
}

if (!(Get-Command ssh -ErrorAction SilentlyContinue)) {
    throw "OpenSSH client is not installed on Windows."
}

# Check VM state
$Info = & $VBox showvminfo $VM --machinereadable
if ($LASTEXITCODE -ne 0) {
    throw "Could not inspect VM: $VM"
}

$State = ($Info | Select-String '^VMState=').ToString()

if ($State -notmatch 'running') {
    Write-Host "Starting Ubuntu VM..."
    & $VBox startvm $VM --type headless

    if ($LASTEXITCODE -ne 0) {
        throw "Failed to start VM."
    }
}

# Check existing NAT forwarding rule
$Info = & $VBox showvminfo $VM --machinereadable

$Rule = $Info | Select-String 'Forwarding.*SSH,tcp,127\.0\.0\.1,2222,,22'

if (!$Rule) {
    Write-Host "Configuring SSH port forwarding..."

    & $VBox controlvm $VM natpf1 `
        "SSH,tcp,127.0.0.1,2222,,22"

    if ($LASTEXITCODE -ne 0) {
        throw "Failed to configure SSH forwarding."
    }
}
else {
    Write-Host "SSH forwarding already configured."
}

# Wait for SSH to become reachable
Write-Host "Waiting for Ubuntu SSH..."

$Connected = $false

for ($i = 0; $i -lt 30; $i++) {
    if (Test-NetConnection 127.0.0.1 -Port $Port `
        -InformationLevel Quiet -WarningAction SilentlyContinue) {
        $Connected = $true
        break
    }

    Start-Sleep -Seconds 2
}

if (!$Connected) {
    throw "SSH unavailable. Check Ubuntu SSH service and VM network."
}

Write-Host "`nSSH is ready. Connecting..."
Write-Host "====================================`n"

ssh -p $Port "$User@127.0.0.1"
