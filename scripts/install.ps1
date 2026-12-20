param(
    [Parameter(Mandatory = $false)]
    [ValidateSet("agents", "claude", "cursor")]
    [string]$Target = "agents",

    [Parameter(Mandatory = $true)]
    [string]$Dest
)

$ErrorActionPreference = "Stop"

$KitRoot = Split-Path -Parent $PSScriptRoot
$DestResolved = Resolve-Path $Dest -ErrorAction SilentlyContinue
if (-not $DestResolved) {
    throw "Destination project directory does not exist: $Dest"
}

$SubDir = switch ($Target) {
    "claude" { ".claude" }
    "cursor" { ".cursor" }
    default  { ".agents" }
}
$TargetRoot = Join-Path $DestResolved $SubDir
$RulesDir = Join-Path $TargetRoot "rules"
$SkillsDir = Join-Path $TargetRoot "skills"

New-Item -ItemType Directory -Force -Path $RulesDir, $SkillsDir | Out-Null

Copy-Item -Force (Join-Path $KitRoot "AI_PROJECT_GOVERNANCE.md") $TargetRoot
Copy-Item -Force (Join-Path $KitRoot "INVOCATION_GUIDE.md") $TargetRoot
Copy-Item -Force (Join-Path $KitRoot "rules\OPERATIONAL_GOVERNANCE_RULES.md") $RulesDir

Get-ChildItem -Directory (Join-Path $KitRoot "skills") | ForEach-Object {
    $SkillDest = Join-Path $SkillsDir $_.Name
    New-Item -ItemType Directory -Force -Path $SkillDest | Out-Null
    Copy-Item -Recurse -Force (Join-Path $_.FullName "*") $SkillDest
}

Write-Host "[OK] Installed Multi-AI Governance & Advisor Kit into: $TargetRoot" -ForegroundColor Green
Write-Host "     Existing project skills outside these 3 skill folders were preserved."
