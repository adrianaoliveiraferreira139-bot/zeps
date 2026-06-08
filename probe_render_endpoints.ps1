$endpoints = @('owners','owner','accounts','account','users','me')
foreach ($u in $endpoints) {
    Write-Output "--- $u ---"
    try {
        $r = Invoke-WebRequest -Uri "https://api.render.com/v1/$u" -Headers @{Authorization='Bearer rnd_U6q7W2vfm2155VDqI7afbW9cX8ep'; Accept='application/json'} -UseBasicParsing -Method GET -ErrorAction Stop
        Write-Output $r.StatusCode
        Write-Output $r.Content
    } catch {
        if ($_.Exception.Response) {
            $stream = $_.Exception.Response.GetResponseStream()
            $reader = New-Object System.IO.StreamReader($stream)
            Write-Output $reader.ReadToEnd()
        } else {
            Write-Output $_.Exception.Message
        }
    }
}
