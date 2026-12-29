$ErrorActionPreference = 'Continue'
$root = Split-Path -Parent $PSScriptRoot
$dest = Join-Path $root 'private-assets/petikee-originals'
New-Item -ItemType Directory -Force -Path $dest | Out-Null

$assets = @(
  @{ Name = 'petikee-avatar.jpg'; Url = 'https://graph.facebook.com/165782199952636/picture?type=large' },
  @{ Name = 'petikee-delivery-art.jpg'; Url = 'https://img3.voofla.com/012/091/122171281550120911.jpg' },
  @{ Name = 'petikee-brand-story.jpg'; Url = 'https://img5.voofla.com/812/091/122169228998120911.jpg' },
  @{ Name = 'petikee-nutrition-art.jpg'; Url = 'https://img4.voofla.com/412/091/122158670684120911.jpg' },
  @{ Name = 'petikee-halloween-art.jpg'; Url = 'https://img5.voofla.com/212/091/122171522192120911.jpg' }
)

Write-Host "Baixando referências públicas para: $dest" -ForegroundColor Cyan
foreach ($asset in $assets) {
  $target = Join-Path $dest $asset.Name
  try {
    Invoke-WebRequest -Uri $asset.Url -OutFile $target -Headers @{ 'User-Agent' = 'Mozilla/5.0' } -TimeoutSec 30
    $bytes = (Get-Item $target).Length
    if ($bytes -gt 1000) {
      Write-Host "OK  $($asset.Name) ($bytes bytes)" -ForegroundColor Green
    } else {
      Remove-Item $target -ErrorAction SilentlyContinue
      Write-Warning "Resposta pequena/inválida para $($asset.Name). Tente abrir o link no navegador."
    }
  } catch {
    Write-Warning "Falha ao baixar $($asset.Name): $($_.Exception.Message)"
  }
}
Write-Host "Concluído. Confira os arquivos em $dest" -ForegroundColor Cyan
Write-Host 'Essas imagens são apenas referências. Não as publique sem autorização da empresa.' -ForegroundColor Yellow
