param(
  [string]$HostIp = "127.0.0.1",
  [int]$Port = 2222,
  [string]$User = "yehwach"
)

function New-Base32Secret {
  param([int]$Length = 26)
  $alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567"
  $bytes = New-Object byte[] $Length
  [System.Security.Cryptography.RandomNumberGenerator]::Create().GetBytes($bytes)
  -join ($bytes | ForEach-Object { $alphabet[$_ % $alphabet.Length] })
}

function Get-TotpCode {
  param([string]$Base32Secret)
  $alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567"
  $bits = ""
  foreach ($ch in ($Base32Secret.ToUpper() -replace '[^A-Z2-7]', '').ToCharArray()) {
    $idx = $alphabet.IndexOf($ch)
    if ($idx -ge 0) {
      $bits += [Convert]::ToString($idx, 2).PadLeft(5, '0')
    }
  }
  $bytes = for ($i = 0; $i + 8 -le $bits.Length; $i += 8) {
    [Convert]::ToByte($bits.Substring($i, 8), 2)
  }
  $counter = [Math]::Floor(([DateTimeOffset]::UtcNow.ToUnixTimeSeconds()) / 30)
  $msg = [BitConverter]::GetBytes([Int64]$counter)
  if ([BitConverter]::IsLittleEndian) { [Array]::Reverse($msg) }
  $hmac = New-Object System.Security.Cryptography.HMACSHA1 -ArgumentList @(,[byte[]]$bytes)
  $hash = $hmac.ComputeHash($msg)
  $offset = $hash[$hash.Length - 1] -band 0x0F
  $code = (([int]($hash[$offset] -band 0x7F) -shl 24) -bor ([int]$hash[$offset + 1] -shl 16) -bor ([int]$hash[$offset + 2] -shl 8) -bor ([int]$hash[$offset + 3])) % 1000000
  "{0:D6}" -f $code
}

$secret = New-Base32Secret
Write-Host "Generated session TOTP secret (keep private, do not save in repo): $secret" -ForegroundColor Cyan

# 1. Write ~/.google_authenticator on mediserver cleanly
$gaContent = @"
$secret
" RATE_LIMIT 3 30
" WINDOW_SIZE 17
" DISALLOW_REUSE
" TOTP_AUTH
"@

$gaBase64 = [Convert]::ToBase64String([Text.Encoding]::UTF8.GetBytes($gaContent))
$remoteSetup = "echo '$gaBase64' | base64 -d > ~/.google_authenticator && chmod 0400 ~/.google_authenticator && (grep -q 'pam_google_authenticator.so' /etc/pam.d/sshd || echo 'auth required pam_google_authenticator.so nullok' | sudo tee -a /etc/pam.d/sshd >/dev/null) && sudo sed -i -E 's/^#?KbdInteractiveAuthentication .*/KbdInteractiveAuthentication yes/' /etc/ssh/sshd_config && (grep -q '^KbdInteractiveAuthentication yes' /etc/ssh/sshd_config || echo 'KbdInteractiveAuthentication yes' | sudo tee -a /etc/ssh/sshd_config >/dev/null) && sudo sshd -t && sudo systemctl reload ssh && systemctl is-active ssh"

ssh -t -p $Port -o ConnectTimeout=10 "$User@$HostIp" $remoteSetup

# 2. FAIL test: intentional wrong code (000000)
Write-Host "`n--- Running FAIL test (invalid TOTP 000000) ---" -ForegroundColor Yellow
$badCode = "000000"
$badCode | ssh -t -p $Port -o ConnectTimeout=10 -o PubkeyAuthentication=no -o PreferredAuthentications=keyboard-interactive "$User@$HostIp" "echo FAIL_TEST_LOGGED_IN"

# 3. PASS test: fresh valid TOTP code
Write-Host "`n--- Running PASS test (valid TOTP) ---" -ForegroundColor Green
$goodCode = Get-TotpCode -Base32Secret $secret
Write-Host "Using TOTP code: $goodCode"
$goodCode | ssh -t -p $Port -o ConnectTimeout=10 -o PubkeyAuthentication=no -o PreferredAuthentications=keyboard-interactive "$User@$HostIp" "echo PASS_TEST_LOGGED_IN"

# 4. Save sanitized auth log evidence (excluding secret/code values)
$logCmd = "mkdir -p ~/mediclaim-evidence/mfa-backup && sudo grep -E 'sshd|pam_google_authenticator|Failed|Accepted' /var/log/auth.log | tail -n 30 > ~/mediclaim-evidence/mfa-backup/auth-totp-test.log && wc -l ~/mediclaim-evidence/mfa-backup/auth-totp-test.log"
ssh -t -p $Port -o ConnectTimeout=10 "$User@$HostIp" $logCmd
