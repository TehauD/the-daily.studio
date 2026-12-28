<#
.SYNOPSIS  The skill check is now part of the validation kit. This forwards to .\scripts\validate.ps1 so existing commands keep
           working: -Profile smoke becomes -Profile quick, and without -Seal the run stops before sealing (practice results only).
.EXAMPLE   .\scripts\skill-check.ps1 -Teacher "olmo-3-32b" -Student "Olmo-3-7B-Instruct" -Profile pilot -Seal
.EXAMPLE   .\scripts\validate.ps1 -Teacher "olmo-3-32b" -Student "Olmo-3-7B-Instruct" -Profile pilot -YesSeal   # the same, directly
#>
[CmdletBinding()]
param(
    [string]$Teacher, [string]$Student,
    [string]$Template = 'itsm_servicenow',
    [ValidateSet('smoke', 'pilot', 'research')][string]$Profile = 'pilot',
    [switch]$Seal, [switch]$ListModels, [string]$Resume,
    [string]$Url = 'http://127.0.0.1:8765'
)
$ErrorActionPreference = 'Stop'
Write-Host 'Note: the skill check is now the validation kit (scripts\validate.ps1).'
$p = @{ Url = $Url }
if ($ListModels) { $p.ListModels = $true }
elseif ($Resume) { $p.Resume = $Resume }
else { $p.Teacher = $Teacher; $p.Student = $Student; $p.Template = $Template; $p.Profile = $(if ($Profile -eq 'smoke') { 'quick' } else { $Profile }) }
if ($Seal) { $p.YesSeal = $true } elseif (-not $ListModels) { $p.NoSeal = $true }
& (Join-Path $PSScriptRoot 'validate.ps1') @p
