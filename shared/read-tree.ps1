function Read-GitSnapshot {
    param([Parameter(Mandatory)][ValidatePattern('^[a-f0-9]{40}$')][string]$Revision)
    $arguments = @('ls-tree', '-r', '-z', $Revision)
    $info = [Diagnostics.ProcessStartInfo]::new('git')
    $info.WorkingDirectory = $PWD.ProviderPath
    $info.UseShellExecute = $false
    $info.RedirectStandardOutput = $info.RedirectStandardError = $true
    $info.StandardOutputEncoding = [Text.UTF8Encoding]::new($false,$true)
    $info.Environment['GIT_NO_REPLACE_OBJECTS'] = '1'
    foreach ($arg in $arguments) { $info.ArgumentList.Add($arg) }
    $process = [Diagnostics.Process]::Start($info)
    try {
        $errors = $process.StandardError.ReadToEndAsync()
        $result = $process.StandardOutput.ReadToEnd()
        $process.WaitForExit()
        if ($process.ExitCode -ne 0 -or $errors.Result) { throw 'git read error' }
        return $result
    } finally { $process.Dispose() }
}
