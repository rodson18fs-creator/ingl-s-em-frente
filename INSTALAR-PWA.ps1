# Executar dentro da pasta que contem index.html, styles.css, curriculum.js e engine.js
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $root
Write-Host 'Ingles em Frente: configurando a estrutura PWA...' -ForegroundColor Cyan
$files = @('index.html','styles.css','curriculum.js','engine.js','manifest.webmanifest','sw.js','pwa.js','icons/icon-192.png','icons/icon-512.png')
foreach ($file in $files) {
  if (-not (Test-Path -LiteralPath $file)) { throw "Arquivo exigido ausente: $file" }
}
$html = [System.IO.File]::ReadAllText((Join-Path $root 'index.html'), [System.Text.Encoding]::UTF8)
$backup = Join-Path $root 'index.antes-pwa.html'
if (-not (Test-Path -LiteralPath $backup)) { [System.IO.File]::WriteAllText($backup, $html, [System.Text.UTF8Encoding]::new($false)) }
if ($html -notmatch 'rel=["'']manifest["'']') {
  $html = $html -replace '(?i)</head>', "<link rel=`"manifest`" href=`"./manifest.webmanifest`"><link rel=`"apple-touch-icon`" href=`"./icons/icon-192.png`"></head>"
}
if ($html -notmatch 'src=["''](?:\./)?pwa\.js["'']') {
  $html = $html -replace '(?i)</body>', '<script src="./pwa.js" defer></script></body>'
}
[System.IO.File]::WriteAllText((Join-Path $root 'index.html'), $html, [System.Text.UTF8Encoding]::new($false))
Write-Host 'Pronto: campos de instalacao e atualizacao adicionados.' -ForegroundColor Green
Write-Host 'Publicacao HTTPS ainda e necessaria para instalar no computador e receber atualizacoes.'
