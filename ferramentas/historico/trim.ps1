param([string]$dir)
Add-Type -AssemblyName System.Drawing
$enc = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
$ep = New-Object System.Drawing.Imaging.EncoderParameters 1
$ep.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter ([System.Drawing.Imaging.Encoder]::Quality), 85L
function Test-DarkRow($bmp, $y) {
  $n = 0; $dark = 0
  for ($x = 0; $x -lt $bmp.Width; $x += [Math]::Max(1, [int]($bmp.Width / 40))) { $c = $bmp.GetPixel($x, $y); $n++; if (($c.R + $c.G + $c.B) -lt 60) { $dark++ } }
  return ($dark / $n) -gt 0.9
}
function Test-DarkCol($bmp, $x) {
  $n = 0; $dark = 0
  for ($y = 0; $y -lt $bmp.Height; $y += [Math]::Max(1, [int]($bmp.Height / 40))) { $c = $bmp.GetPixel($x, $y); $n++; if (($c.R + $c.G + $c.B) -lt 60) { $dark++ } }
  return ($dark / $n) -gt 0.9
}
Get-ChildItem -Path $dir -Filter *.jpg | ForEach-Object {
  $bmp = New-Object System.Drawing.Bitmap $_.FullName
  $t = 0; while ($t -lt $bmp.Height / 3 -and (Test-DarkRow $bmp $t)) { $t++ }
  $b = $bmp.Height - 1; while ($b -gt $bmp.Height * 2 / 3 -and (Test-DarkRow $bmp $b)) { $b-- }
  $l = 0; while ($l -lt $bmp.Width / 3 -and (Test-DarkCol $bmp $l)) { $l++ }
  $r = $bmp.Width - 1; while ($r -gt $bmp.Width * 2 / 3 -and (Test-DarkCol $bmp $r)) { $r-- }
  if ($t -gt 2 -or $l -gt 2 -or $b -lt $bmp.Height - 3 -or $r -lt $bmp.Width - 3) {
    $t += 2; $l += 2; $b -= 2; $r -= 2
    $rect = New-Object System.Drawing.Rectangle $l, $t, ($r - $l + 1), ($b - $t + 1)
    $crop = $bmp.Clone($rect, $bmp.PixelFormat)
    $bmp.Dispose()
    $tmp = $_.FullName + '.tmp'
    $crop.Save($tmp, $enc, $ep); $crop.Dispose()
    Move-Item -Force $tmp $_.FullName
    "{0} cortada: top {1} left {2}" -f $_.Name, $t, $l
  } else { $bmp.Dispose() }
}
