<#
Prepare a dedicated portable MT5 Strategy Tester run. No existing files are removed.
Use -Execute -DedicatedPortable only to launch the specified test terminal.
#>
[CmdletBinding()]
param(
  [Parameter(Mandatory=$true)][string]$PortableTerminal,
  [Parameter(Mandatory=$true)][string]$Expert,
  [Parameter(Mandatory=$true)][datetime]$From,
  [Parameter(Mandatory=$true)][datetime]$To,
  [string]$Symbol = "XAUUSD",
  [ValidateSet("M1","M5","M15","M30","H1","H4","D1")][string]$Period = "H1",
  [ValidateRange(1,2147483647)][int]$Deposit = 1000,
  [ValidateRange(1,1000)][int]$Leverage = 100,
  [ValidateSet(0,1,2,4)][int]$Model = 0,
  [ValidateRange(-1,600000)][int]$DelayMs = 270,
  [string]$SetFile = "",
  [string]$Python = "python",
  [string]$OutputRoot = (Join-Path $PSScriptRoot "mt5-runs"),
  [switch]$Execute,
  [switch]$DedicatedPortable,
  [ValidateRange(1,1440)][int]$TimeoutMin = 60
)
$ErrorActionPreference = "Stop"
if ($To -le $From) { throw "To must be after From." }
if ($Expert -match '[\r\n=\[\]]' -or $Symbol -notmatch '^[A-Za-z0-9_.#-]+$') { throw "Invalid expert or symbol." }
$terminal = (Resolve-Path -LiteralPath $PortableTerminal).Path
$exe = Join-Path $terminal "terminal64.exe"
if (-not (Test-Path -LiteralPath $exe -PathType Leaf)) { throw "terminal64.exe not found." }
if ($Expert.EndsWith(".ex5", [StringComparison]::OrdinalIgnoreCase)) { $Expert = $Expert.Substring(0,$Expert.Length-4) }
$expertFile = Join-Path (Join-Path $terminal "MQL5\Experts") ($Expert + ".ex5")
if (-not (Test-Path -LiteralPath $expertFile -PathType Leaf)) { throw "Compiled EA not found: $expertFile" }
if ($Execute -and -not $DedicatedPortable) { throw "Execution requires -DedicatedPortable." }
if ($Execute) {
  $running = Get-Process -Name terminal64 -ErrorAction SilentlyContinue | Where-Object { $_.Path -eq $exe }
  if ($running) { throw "This terminal is already running. It will not be stopped." }
}
$inputs = @()
if ($SetFile) {
  $inputs = @(Get-Content -LiteralPath $SetFile | Where-Object { $_ -match '^[^;=\[\]]+=.*$' })
}
$id = [Guid]::NewGuid().ToString("N")
$runDir = Join-Path $OutputRoot $id
New-Item -ItemType Directory -Path $runDir -Force | Out-Null
$report = "BT_" + $id
$ini = @("[Experts]","Enabled=0","AllowLiveTrading=0","AllowDllImport=0",
  "[Tester]","Expert=$Expert.ex5","Symbol=$Symbol","Period=$Period","Model=$Model",
  "ExecutionMode=$DelayMs","Optimization=0",("FromDate=" + $From.ToString("yyyy.MM.dd")),
  ("ToDate=" + $To.ToString("yyyy.MM.dd")),"ForwardMode=0","Deposit=$Deposit","Currency=USD",
  "Leverage=$Leverage","Report=$report","ReplaceReport=0","ShutdownTerminal=1","Visual=0",
  "UseLocal=1","UseRemote=0","UseCloud=0")
if ($inputs.Count -gt 0) { $ini += "[TesterInputs]"; $ini += $inputs }
$config = Join-Path $runDir "tester.ini"
[IO.File]::WriteAllText($config, ($ini -join "`r`n") + "`r`n", [Text.Encoding]::Unicode)
Write-Output "CONFIG=$config"
if (-not $Execute) { Write-Output "Prepared only. No terminal started."; exit 0 }
$process = Start-Process -FilePath $exe -ArgumentList @("/portable", ("/config:`"$config`"")) -PassThru
if (-not $process.WaitForExit($TimeoutMin * 60000)) {
  Write-Output "Timed out. Terminal left running for review."
  exit 2
}
$found = @(".htm",".html") | ForEach-Object { Join-Path $terminal ($report + $_) } |
  Where-Object { Test-Path -LiteralPath $_ -PathType Leaf } | Select-Object -First 1
if (-not $found) { Write-Output "Report not found. Review tester logs."; exit 3 }
$copy = Join-Path $runDir ([IO.Path]::GetFileName($found))
Copy-Item -LiteralPath $found -Destination $copy
Write-Output "REPORT=$copy"
$summary = Join-Path $runDir "summary.md"
& $Python (Join-Path $PSScriptRoot "mt5_report.py") $copy --output $summary
if ($LASTEXITCODE -ne 0) { throw "Report saved, but summary generation failed." }
Write-Output "SUMMARY=$summary"
