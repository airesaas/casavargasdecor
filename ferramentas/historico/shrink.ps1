param([string]$dir)
Add-Type -AssemblyName System.Drawing
$enc = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
$ep = New-Object System.Drawing.Imaging.EncoderParameters 1
$ep.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter ([System.Drawing.Imaging.Encoder]::Quality), 78L
Get-ChildItem -Path $dir -Recurse -Filter *.jpg | Where-Object { $_.Length -gt 150000 } | ForEach-Object {
  $src = [System.Drawing.Image]::FromFile($_.FullName)
  $max = 800
  $s = [Math]::Min(1.0, $max / [Math]::Max($src.Width, $src.Height))
  $w = [int]($src.Width * $s); $h = [int]($src.Height * $s)
  $bmp = New-Object System.Drawing.Bitmap $w, $h
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.InterpolationMode = 'HighQualityBicubic'
  $g.DrawImage($src, 0, 0, $w, $h)
  $g.Dispose(); $src.Dispose()
  $tmp = $_.FullName + '.tmp'
  $bmp.Save($tmp, $enc, $ep); $bmp.Dispose()
  Move-Item -Force $tmp $_.FullName
  "{0} {1}x{2} {3}KB" -f $_.Name, $w, $h, [int]((Get-Item $_.FullName).Length/1024)
}
