$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Speech
$items = Get-Content -LiteralPath (Join-Path $PSScriptRoot 'phrases.json') -Raw -Encoding UTF8 | ConvertFrom-Json
$src = (Read-Host 'Вставьте путь к папке voice\mp3 вашей модели').Trim().Trim('"')
$files = @(Get-ChildItem -LiteralPath $src -File -Filter '*.mp3')
if (!$files.Count) {throw 'Нет MP3. Сначала сгенерируйте модель.'}
$tts = New-Object System.Speech.Synthesis.SpeechSynthesizer
try {
 $ru = $tts.GetInstalledVoices() | Where-Object { $_.Enabled -and $_.VoiceInfo.Culture.Name -like 'ru-*' } | Select-Object -First 1
 if (!$ru) {throw 'Не найден русский голос Windows для System.Speech. Можно подготовить WAV вручную.'}
 $tts.SelectVoice($ru.VoiceInfo.Name)
 $fmt = New-Object System.Speech.AudioFormat.SpeechAudioFormatInfo -ArgumentList 16000,([System.Speech.AudioFormat.AudioBitsPerSample]::Sixteen),([System.Speech.AudioFormat.AudioChannel]::Mono)
 $dest = Join-Path $PSScriptRoot ('WAV_' + (Get-Date -Format 'yyyyMMdd_HHmmss_fff'))
 New-Item -ItemType Directory -Path $dest -ErrorAction Stop | Out-Null
 $n = 0
 foreach ($x in $items) {
  $id = [int]$x.id
  if ($id -ne 10300 -and ($id -lt 10302 -or $id -gt 10311)) {throw 'Неизвестный ID'}
  if ([string]::IsNullOrWhiteSpace($x.reply)) {continue}
  $found = @($files | Where-Object { $_.BaseName.StartsWith("[$id]") })
  if ($found.Count -ne 1) {Write-Warning "ID $id пропущен. Число совпадений $($found.Count)";continue}
  $path = Join-Path $dest ($found[0].BaseName + '.wav')
  if (Test-Path -LiteralPath $path) {throw 'Повтор ID'}
  $tts.SetOutputToWaveFile($path,$fmt)
  $tts.Speak([string]$x.reply)
  $tts.SetOutputToNull()
  Write-Host "$id   $($x.reply)"
  $n++
 }
 Write-Host "Создано файлов WAV — $n. Папка $dest"
 Write-Host 'Проверьте записи. Файлы модели не изменены.'
} finally {$tts.Dispose()}
