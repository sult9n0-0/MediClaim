param(
  [string]$Secret = $env:MEDISCLAIM_TOTP_SECRET
)

if ([string]::IsNullOrWhiteSpace($Secret)) {
  $Secret = Read-Host "Enter Base32 TOTP secret"
}

$alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567"
$bits = ""
foreach ($ch in ($Secret.ToUpper() -replace '[^A-Z2-7]', '').ToCharArray()) {
  $idx = $alphabet.IndexOf($ch)
  if ($idx -lt 0) { continue }
  $bits += [Convert]::ToString($idx, 2).PadLeft(5, '0')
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
