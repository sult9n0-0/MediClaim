$ErrorActionPreference = "Stop"

$Root = Split-Path -Parent $PSScriptRoot
$JsonPath = Join-Path $Root "diagrams\mediclaim-attack-navigator.json"
$OutputPath = Join-Path $Root "evidence\attack-navigator-layer-inspection.md"

$Layer = Get-Content -LiteralPath $JsonPath -Raw |
    ConvertFrom-Json

$Names = @{
    "T1078" = "Valid Accounts"
    "T1133" = "External Remote Services"
    "T1018" = "Remote System Discovery"
    "T1021" = "Remote Services"
    "T1005" = "Data from Local System"
    "T1041" = "Exfiltration Over C2 Channel"
    "T1059" = "Command and Scripting Interpreter"
    "T1486" = "Data Encrypted for Impact"
}

$Lines = [System.Collections.Generic.List[string]]::new()

$Lines.Add("# ATT&CK Navigator Layer Inspection")
$Lines.Add("")
$Lines.Add("Generated: $(Get-Date -Format 'yyyy-MM-dd HH:mm:ss')")
$Lines.Add("")
$Lines.Add("## Layer metadata")
$Lines.Add("")
$Lines.Add("- Name: $($Layer.name)")
$Lines.Add("- Domain: $($Layer.domain)")
$Lines.Add("- Layer format: $($Layer.versions.layer)")
$Lines.Add("- ATT&CK version: $($Layer.versions.attack)")
$Lines.Add("- Navigator version: $($Layer.versions.navigator)")
$Lines.Add("- Technique count: $($Layer.techniques.Count)")
$Lines.Add("")
$Lines.Add("## Technique mappings")
$Lines.Add("")

foreach ($Technique in $Layer.techniques) {
    $ID = $Technique.techniqueID
    $TechniqueName = $Names[$ID]

    if (!$TechniqueName) {
        $TechniqueName = "Name not found in local lookup"
    }

    $Lines.Add("### $ID - $TechniqueName")
    $Lines.Add("")
    $Lines.Add("- Tactic: $($Technique.tactic)")
    $Lines.Add("- Colour: $($Technique.color)")
    $Lines.Add("- Enabled: $($Technique.enabled)")
    $Lines.Add("- Comment: $($Technique.comment)")
    $Lines.Add("")
}

$Lines.Add("## Legend")
$Lines.Add("")

foreach ($Item in $Layer.legendItems) {
    $Lines.Add("- $($Item.label): $($Item.color)")
}

$Lines.Add("")
$Lines.Add("## Raw technique IDs")
$Lines.Add("")
$Lines.Add(($Layer.techniques.techniqueID -join ", "))
$Lines.Add("")

$Utf8 = New-Object System.Text.UTF8Encoding($false)

[System.IO.File]::WriteAllText(
    $OutputPath,
    ($Lines -join [Environment]::NewLine),
    $Utf8
)

Write-Host "Extraction completed."
Write-Host "Output: $OutputPath"
Write-Host "Techniques: $($Layer.techniques.Count)"