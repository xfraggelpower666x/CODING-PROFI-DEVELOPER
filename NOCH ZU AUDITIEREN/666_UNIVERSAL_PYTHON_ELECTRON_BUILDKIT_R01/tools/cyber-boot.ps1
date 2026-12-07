# Copyright 2026 666SOUNDsDESIGn / FRAGGLEPOWER666
# READ-ONLY CYBER BOOT. No installer, update or project mutation is invoked here.
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Windows.Forms
Add-Type -AssemblyName System.Drawing
[System.Windows.Forms.Application]::EnableVisualStyles()
$imgPath = Join-Path $PSScriptRoot 'assets\cyber-boot-artwork.png'
if (-not (Test-Path -LiteralPath $imgPath)) { throw "Boot artwork missing: $imgPath" }
$image = [System.Drawing.Image]::FromFile($imgPath)
$Cyan  = [System.Drawing.Color]::FromArgb(48,236,250)
$Pink  = [System.Drawing.Color]::FromArgb(249,73,226)
$White = [System.Drawing.Color]::FromArgb(238,249,255)
$Green = [System.Drawing.Color]::FromArgb(75,247,177)
$Amber = [System.Drawing.Color]::FromArgb(255,188,86)
$Dark  = [System.Drawing.Color]::FromArgb(8,12,30)
$entries = @(
  @{ name='INITIALIZING SYSTEM';       check='init';     state='pending' },
  @{ name='SCANNING TOOL PATHS';        check='scan';     state='pending' },
  @{ name='CHECKING PYTHON';            check='python';   state='pending' },
  @{ name='CHECKING GIT';               check='git';      state='pending' },
  @{ name='CHECKING NODE / ELECTRON';   check='node';     state='pending' },
  @{ name='BUILD ENVIRONMENT SCANNED';  check='done';     state='pending' }
)
$script:step = 0
$script:finished = $false
$script:resultLog = New-Object System.Collections.Generic.List[string]
$form = New-Object System.Windows.Forms.Form
$form.Text = '666 UNIVERSAL DEVELOPMENT TOOLS | CYBER BOOT'
$form.FormBorderStyle = [System.Windows.Forms.FormBorderStyle]::None
$form.WindowState = [System.Windows.Forms.FormWindowState]::Maximized
$form.StartPosition = [System.Windows.Forms.FormStartPosition]::CenterScreen
$form.BackColor = $Dark
$form.KeyPreview = $true
$form.TopMost = $false
$form.DoubleBuffered = $true
$form.Add_KeyDown({ if ($_.KeyCode -eq [System.Windows.Forms.Keys]::Escape) { $form.Close() } })
# All drawing uses source-image coordinates; one uniform scale preserves proportions on 4:3, 16:9 and ultrawide screens.
$form.Add_Paint({
    param($sender, $e)
    $g = $e.Graphics
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::ClearTypeGridFit
    $sx = $sender.ClientSize.Width / [double]$image.Width
    $sy = $sender.ClientSize.Height / [double]$image.Height
    $scale = [Math]::Min($sx,$sy)
    $dx = [float](($sender.ClientSize.Width - $image.Width * $scale)/2)
    $dy = [float](($sender.ClientSize.Height - $image.Height * $scale)/2)
    $g.TranslateTransform($dx,$dy)
    $g.ScaleTransform([float]$scale,[float]$scale)
    $w=[float]$image.Width; $h=[float]$image.Height
    $g.DrawImage($image, [System.Drawing.RectangleF]::new(0,0,$w,$h))
    # Replace baked-in sample statuses and '78%' with actual live values.
    $rx=$w*(568.0/1672.0); $ry=$h*(367.0/941.0)
    $rw=$w*(729.0/1672.0); $rh=$h*(355.0/941.0)
    $glass=[System.Drawing.SolidBrush]::new([System.Drawing.Color]::FromArgb(246,7,10,30))
    $g.FillRectangle($glass, $rx,$ry,$rw,$rh)
    $glass.Dispose()
    $pen=[System.Drawing.Pen]::new($Pink,3)
    $g.DrawRectangle($pen,$rx,$ry,$rw,$rh)
    $pen.Dispose()
    $heading=[System.Drawing.Font]::new('Segoe UI', 23,[System.Drawing.FontStyle]::Bold)
    $linefont=[System.Drawing.Font]::new('Segoe UI',17,[System.Drawing.FontStyle]::Bold)
    $smallfont=[System.Drawing.Font]::new('Segoe UI',15,[System.Drawing.FontStyle]::Regular)
    $whitebrush=[System.Drawing.SolidBrush]::new($White)
    $cyanbrush=[System.Drawing.SolidBrush]::new($Cyan)
    $g.DrawString('SYSTEM BOOT / READ-ONLY DIAGNOSTIC',$heading,$cyanbrush,$rx+32,$ry+12)
    for ($i=0; $i -lt $entries.Count; $i++) {
        $item=$entries[$i]; $y=$ry+63+$i*37
        $fg=$White
        $mark='○'
        if ($item.state -eq 'ok') { $fg=$Green; $mark='✓' }
        elseif ($item.state -eq 'missing') { $fg=$Amber; $mark='!' }
        elseif ($item.state -eq 'working') { $fg=$Cyan; $mark='…' }
        $b=[System.Drawing.SolidBrush]::new($fg)
        $g.DrawString($item.name,$linefont,$whitebrush,$rx+47,$y)
        $g.DrawString($mark,$linefont,$b,$rx+$rw-63,$y)
        $b.Dispose()
    }
    $pct=[int][Math]::Round(100*$script:step/$entries.Count)
    $barX=$rx+30; $barY=$ry+$rh-47; $barW=$rw-135
    $border=[System.Drawing.Pen]::new($Cyan,2)
    $g.DrawRectangle($border,$barX,$barY,$barW,19)
    $border.Dispose()
    $fill=[System.Drawing.SolidBrush]::new($Cyan)
    if ($pct -gt 0) { $g.FillRectangle($fill,$barX+3,$barY+3,[float](($barW-6)*$pct/100),13) }
    $fill.Dispose()
    $g.DrawString("$pct%",$linefont,$whitebrush,$barX+$barW+15,$barY-5)
    $g.DrawString('ESC = INTRO UEBERSPRINGEN',$smallfont,$cyanbrush,$rx+34,$ry+$rh-79)
    $heading.Dispose();$linefont.Dispose();$smallfont.Dispose();$whitebrush.Dispose();$cyanbrush.Dispose()
}.GetNewClosure())
function Find-Command([string[]] $Names) {
    foreach ($name in $Names) {
        $cmd = Get-Command $name -CommandType Application -ErrorAction SilentlyContinue | Select-Object -First 1
        if ($null -ne $cmd) { return $cmd.Source }
    }
    return $null
}
$timer = New-Object System.Windows.Forms.Timer
$timer.Interval = 330
$timer.Add_Tick({
    if ($script:step -ge $entries.Count) {
        $timer.Stop()
        $form.Close()
        return
    }
    $current = $entries[$script:step]
    $current.state='working'
    $form.Invalidate()
    $ok=$true; $detail=''
    switch ($current.check) {
       'init'   { $detail='Boot GUI loaded' }
       'scan'   { $detail='PATH inspection started' }
       'python' { $found=Find-Command @('py.exe','python.exe'); $ok=[bool]$found; $detail="Python: $found" }
       'git'    { $found=Find-Command @('git.exe'); $ok=[bool]$found; $detail="Git: $found" }
       'node'   {
           $found=Find-Command @('node.exe'); $ok=[bool]$found
           $electronDir = Join-Path $PSScriptRoot '..\electron\node_modules\electron'
           $detail="Node: $found; Electron project-local: $(Test-Path -LiteralPath $electronDir)"
       }
       'done'   { $detail='Read-only scan completed. Missing tools can be repaired from the menu.' }
    }
    $current.state= $(if($ok){'ok'}else{'missing'})
    $script:resultLog.Add("$($current.name) | $($current.state) | $detail")
    $script:step++
    $form.Invalidate()
}.GetNewClosure())
$form.Add_Shown({$timer.Start()})
try { [void]$form.ShowDialog() }
finally { $timer.Stop(); $timer.Dispose(); $form.Dispose(); $image.Dispose() }
# The log is informational and doesn't change the selected project.
$logdir=Join-Path ([Environment]::GetFolderPath('LocalApplicationData')) '666SOUNDsDESIGn\UniversalBuildkit\logs'
try {
  [void][System.IO.Directory]::CreateDirectory($logdir)
  $script:resultLog | Out-File -LiteralPath (Join-Path $logdir 'last-boot-scan.log') -Encoding UTF8
} catch { Write-Warning "Boot diagnostics could not be saved: $_" }
