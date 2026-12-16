$ErrorActionPreference = "Stop"
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
$folder = Join-Path $PSScriptRoot "images\journey"
New-Item -ItemType Directory -Path $folder -Force | Out-Null
$files = @(
    @{ Name = "kuwait.jpg"; Url = "https://upload.wikimedia.org/wikipedia/commons/e/e3/Kuwait_City_Kuwait_Towers_Panoramic_View_1.jpg" }
    @{ Name = "cricket.jpg"; Url = "https://upload.wikimedia.org/wikipedia/commons/6/6e/The_pitch_at_Lord%27s_Cricket_Ground.jpg" }
    @{ Name = "canada.jpg"; Url = "https://upload.wikimedia.org/wikipedia/commons/b/bc/Dalhousie_University_in_Halifax%2C_Nova_Scotia_%28April_2024%29.jpg" }
    @{ Name = "career.jpg"; Url = "https://upload.wikimedia.org/wikipedia/commons/a/a8/DZ6_0468_Spacious_elegantly_lit_banquet_hall_set_up_with_rows_of_white-covered_chairs_facing_a_stage_ready_for_a_large_conference_or_formal_event.jpg" }
    @{ Name = "technology.jpg"; Url = "https://upload.wikimedia.org/wikipedia/commons/e/ef/Programming_code.jpg" }
    @{ Name = "glamping.jpg"; Url = "https://upload.wikimedia.org/wikipedia/commons/b/b6/Marineping_%28Glamping%29_dome_and_camping_tent_in_Kamomejima_island_campsite_-_Esashi.jpg" }
)
$failed = 0
foreach ($file in $files) {
    $target = Join-Path $folder $file.Name
    try {
        Write-Host "Downloading $($file.Name)..."
        Invoke-WebRequest -Uri $file.Url -OutFile $target -UseBasicParsing -UserAgent "JourneyPortfolioPhotoDownload/1.0 (personal website image collection)" -TimeoutSec 90
        $stream = [IO.File]::OpenRead($target)
        try { $valid = ($stream.ReadByte() -eq 255 -and $stream.ReadByte() -eq 216) } finally { $stream.Dispose() }
        if (-not $valid) { throw "Response was not a JPEG image." }
        Write-Host "Saved $($file.Name)" -ForegroundColor Green
    } catch {
        Remove-Item $target -ErrorAction SilentlyContinue
        $failed++
        Write-Warning "Could not download $($file.Name): $_"
    }
}
Copy-Item (Join-Path $PSScriptRoot "photo-credits.txt") (Join-Path $folder "photo-credits.txt") -Force
Write-Host "Images folder: $folder"
if ($failed -gt 0) { Write-Warning "Use photo-links.html for any missing files." }
Read-Host "Press Enter to close"
