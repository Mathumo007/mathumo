$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$url = 'http://127.0.0.1:4327/'
try {
  $existing = Invoke-WebRequest -Uri $url -UseBasicParsing -TimeoutSec 2
  if ($existing.Headers.Server -like 'ProofOfMathLocal*') {
    Write-Output $url
    return
  }
  throw 'Port 4327 is already in use by another program.'
} catch [System.Net.WebException] {
  # Nothing is listening yet.
}
$python = (Get-Command python -ErrorAction Stop).Source
$script = Join-Path $root 'serve.py'
$stdout = Join-Path $root 'local-server.log'
$stderr = Join-Path $root 'local-server-error.log'
$process = Start-Process -FilePath $python -ArgumentList @('"' + $script + '"') -WorkingDirectory $root -WindowStyle Hidden -RedirectStandardOutput $stdout -RedirectStandardError $stderr -PassThru
Set-Content -LiteralPath (Join-Path $root 'local-server.pid') -Value $process.Id
Start-Sleep -Seconds 1
if ($process.HasExited) { throw "Local server exited. See $stderr" }
Write-Output $url
