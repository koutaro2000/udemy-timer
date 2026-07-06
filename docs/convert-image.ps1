Add-Type -AssemblyName System.Drawing
$inputPath = Join-Path $PSScriptRoot 'images\timer.png'
$outputPath = Join-Path $PSScriptRoot 'images\timer.jpg'
$img = [System.Drawing.Image]::FromFile($inputPath)
$img.Save($outputPath, [System.Drawing.Imaging.ImageFormat]::Jpeg)
$img.Dispose()
Write-Host "Saved $outputPath"