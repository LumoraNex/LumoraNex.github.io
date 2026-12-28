[CmdletBinding()]
param(
    [string]$TaskName = "LumoraNexDailyPromo",
    [string]$Time = "09:30",
    [switch]$Unregister
)

$ErrorActionPreference = "Stop"

if ($Unregister) {
    $existing = Get-ScheduledTask -TaskName $TaskName -ErrorAction SilentlyContinue
    if ($null -ne $existing) {
        Unregister-ScheduledTask -TaskName $TaskName -Confirm:$false
        Write-Host "Removed scheduled task '$TaskName'." -ForegroundColor Green
    } else {
        Write-Host "Scheduled task '$TaskName' was not found." -ForegroundColor Yellow
    }
    exit 0
}

$ScriptPath = Join-Path $PSScriptRoot "daily-digest.py"
if (-not (Test-Path $ScriptPath)) {
    throw "Could not locate daily-digest.py at $ScriptPath"
}

$PythonExe = $null
foreach ($candidate in @("py", "python", "python3")) {
    $cmd = Get-Command $candidate -ErrorAction SilentlyContinue
    if ($null -ne $cmd) {
        $PythonExe = $cmd.Source
        break
    }
}
if ($null -eq $PythonExe) {
    throw "Python executable not found on PATH. Install Python 3.11+ or ensure 'py' is available."
}

$Arguments = "`"$ScriptPath`" --notify"
$Action = New-ScheduledTaskAction -Execute $PythonExe -Argument $Arguments -WorkingDirectory $PSScriptRoot
$Trigger = New-ScheduledTaskTrigger -Daily -At $Time
$Settings = New-ScheduledTaskSettingsSet -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries -StartWhenAvailable
$Description = "Shows a daily Windows notification with the LumoraNex promo draft copied to the clipboard."

Register-ScheduledTask -TaskName $TaskName -Action $Action -Trigger $Trigger -Settings $Settings -Description $Description -Force | Out-Null

Write-Host "Registered scheduled task '$TaskName' daily at $Time local time." -ForegroundColor Green
Write-Host "Command: $PythonExe $Arguments"
Write-Host "To remove later: .\register-daily-task.ps1 -Unregister"
