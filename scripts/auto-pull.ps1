# Keeps the local division-ds checkout in step with origin/main after merges on GitHub.
# Run by the Windows scheduled task "division-ds-auto-pull" every 60 minutes, through
# conhost.exe --headless so no window flashes.
#
# It only fast-forwards, and it never overwrites your work:
# - Uncommitted edits that the new commits don't touch stay as they are, and the pull goes ahead.
#   Git itself refuses the fast-forward when an incoming commit changes a file you have edited.
# - On a branch, or with local commits on main, it pulls nothing.
#
# When it can't pull, it says so. It writes its state to division-ds-auto-pull.json next to the
# log, and once the folder has been stuck behind GitHub for 24 hours it shows a Windows
# notification naming the files in the way, then again once a day until it is unblocked.
# (On 2026-12-09 two one-line edits had silently blocked it for two weeks, 45 commits behind.)
param(
  [string]$Repo = (Split-Path -Parent $PSScriptRoot),
  [string]$StateDir = $env:LOCALAPPDATA,
  [double]$AlertAfterHours = 24,
  [switch]$NoToast
)
$ErrorActionPreference = 'Stop'
$log = Join-Path $StateDir 'division-ds-auto-pull.log'
$statePath = Join-Path $StateDir 'division-ds-auto-pull.json'
$now = Get-Date

function Log($m) { "$(Get-Date -Format s)  $m" | Add-Content $log }

function Read-State {
  if (Test-Path $statePath) {
    try { return Get-Content -Raw $statePath | ConvertFrom-Json -AsHashtable } catch { }
  }
  return @{}
}

# A toast needs Windows PowerShell 5.1: PowerShell 7 can't load the WinRT notification API.
function Show-Alert([string]$title, [string]$body) {
  if ($NoToast) { return }
  $q = { param($s) "'" + ($s -replace "'", "''") + "'" }
  $code = @"
`$ProgressPreference = 'SilentlyContinue'
[Windows.UI.Notifications.ToastNotificationManager, Windows.UI.Notifications, ContentType = WindowsRuntime] | Out-Null
[Windows.Data.Xml.Dom.XmlDocument, Windows.Data.Xml.Dom.XmlDocument, ContentType = WindowsRuntime] | Out-Null
`$t = [Security.SecurityElement]::Escape($(& $q $title))
`$b = [Security.SecurityElement]::Escape($(& $q $body))
`$xml = New-Object Windows.Data.Xml.Dom.XmlDocument
`$xml.LoadXml("<toast duration='long'><visual><binding template='ToastGeneric'><text>`$t</text><text>`$b</text></binding></visual></toast>")
`$app = '{1AC14E77-02E7-4E5D-B744-2EB1AE5198B7}\WindowsPowerShell\v1.0\powershell.exe'
[Windows.UI.Notifications.ToastNotificationManager]::CreateToastNotifier(`$app).Show([Windows.UI.Notifications.ToastNotification]::new(`$xml))
"@
  $encoded = [Convert]::ToBase64String([Text.Encoding]::Unicode.GetBytes($code))
  powershell.exe -NoProfile -NonInteractive -EncodedCommand $encoded 2>&1 | Out-Null
}

New-Item -ItemType Directory -Force $StateDir | Out-Null
$state = Read-State
$blocked = $null   # why it could not pull, or $null
$files = @()
$behind = 0
$exitCode = 0

try {
  Set-Location $Repo
  $branch = (git branch --show-current).Trim()
  git fetch --quiet origin main 2>&1 | Out-Null
  if ($LASTEXITCODE -ne 0) { throw 'git fetch failed (offline?)' }
  $behind = [int](git rev-list --count main..origin/main)
  $ahead = [int](git rev-list --count origin/main..main)
  $files = @(git status --porcelain --untracked-files=no | ForEach-Object { $_.Substring(3) })

  if ($behind -eq 0) {
    # Nothing to pull.
  } elseif ($branch -ne 'main') {
    $blocked = "this folder is on branch '$branch', not main"
  } elseif ($ahead -gt 0) {
    $blocked = "main has $ahead local commit(s) that are not on GitHub"
  } else {
    $out = git merge --ff-only origin/main 2>&1
    if ($LASTEXITCODE -ne 0) {
      $blocked = 'the new commits change files edited here'
      Log "blocked: $($out -join ' ')"
    } else {
      $kept = if ($files.Count) { " (kept local edits: $($files -join ', '))" } else { '' }
      Log "pulled $behind commit(s), now $(git rev-parse --short HEAD)$kept"
      $behind = 0
    }
  }
} catch {
  $blocked = "error: $_"
  $exitCode = 1
}

try {
  $state.lastRun = $now.ToString('s')
  $state.behind = $behind
  if ($blocked) {
    if (-not $state.blockedSince) { $state.blockedSince = $now.ToString('s') }
    $state.reason = $blocked
    $state.files = $files
    if ($exitCode -eq 0) { $exitCode = 2 }
    $since = [datetime]$state.blockedSince
    Log "skipped: $blocked; $behind commit(s) behind since $($since.ToString('s'))$(if ($files.Count) { "; edited: $($files -join ', ')" })"
    $lastAlert = if ($state.lastAlert) { [datetime]$state.lastAlert } else { [datetime]::MinValue }
    if (($now - $since).TotalHours -ge $AlertAfterHours -and ($now - $lastAlert).TotalHours -ge 24) {
      $what = if ($files.Count) { " Edited here: $($files -join ', ')." } else { '' }
      $when = $since.ToString('d MMM HH:mm')
      $body = if ($exitCode -eq 1) {
        "Auto-pull has failed since ${when}: $blocked. See $log."
      } else {
        "$Repo is $behind commit(s) behind GitHub since ${when}: $blocked.$what Put the edits in a PR or restore them, then run Start-ScheduledTask division-ds-auto-pull."
      }
      Show-Alert 'Division DS is not updating' $body
      $state.lastAlert = $now.ToString('s')
      Log 'alert shown'
    }
  } else {
    $state.lastOk = $now.ToString('s')
    foreach ($k in 'blockedSince', 'reason', 'files', 'lastAlert') { $state.Remove($k) }
  }
  $state | ConvertTo-Json | Set-Content $statePath
} finally {
  # Keep the log short, on every path. Read it whole first: piping Get-Content straight into
  # Set-Content on the same file fails with "being used by another process".
  if (Test-Path $log) {
    $tail = @(Get-Content $log -Tail 200)
    Set-Content $log $tail
  }
}
exit $exitCode
