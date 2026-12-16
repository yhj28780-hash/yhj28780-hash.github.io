[CmdletBinding()]
param(
  [Parameter(Mandatory = $true)]
  [string]$SourceDirectory,

  [Parameter(Mandatory = $true)]
  [string]$OutputDirectory
)

$ErrorActionPreference = 'Stop'

$sourceRoot = (Resolve-Path -LiteralPath $SourceDirectory).Path
$outputRoot = [IO.Path]::GetFullPath($OutputDirectory)
if ($sourceRoot.TrimEnd('\') -eq $outputRoot.TrimEnd('\')) {
  throw 'SourceDirectory and OutputDirectory must be different.'
}

$ffmpeg = (Get-Command ffmpeg -ErrorAction Stop).Source
New-Item -ItemType Directory -Force -Path $outputRoot | Out-Null

$sourceFiles = @(Get-ChildItem -LiteralPath $sourceRoot -Filter *.mp4 -File | Sort-Object Name)
if ($sourceFiles.Count -ne 19) {
  throw "Expected 19 MP4 files in $sourceRoot, found $($sourceFiles.Count)."
}

foreach ($sourceFile in $sourceFiles) {
  $destination = Join-Path $outputRoot $sourceFile.Name
  $arguments = @(
    '-hide_banner',
    '-loglevel', 'error',
    '-i', $sourceFile.FullName,
    '-map', '0:v:0',
    '-map', '0:a:0',
    '-vf', "scale='min(1080,iw)':-2:flags=lanczos",
    '-c:v', 'libx264',
    '-preset', 'slow',
    '-crf', '18',
    '-profile:v', 'high',
    '-level:v', '4.1',
    '-pix_fmt', 'yuv420p',
    '-c:a', 'aac',
    '-b:a', '160k',
    '-movflags', '+faststart',
    '-y',
    $destination
  )

  & $ffmpeg @arguments
  if ($LASTEXITCODE -ne 0) {
    throw "FFmpeg failed for $($sourceFile.Name) with exit code $LASTEXITCODE."
  }

  Write-Output "COMPLETE $($sourceFile.Name)"
}

Write-Output "CONVERTED $($sourceFiles.Count) files to $outputRoot"
