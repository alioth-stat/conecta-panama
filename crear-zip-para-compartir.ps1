# Script para crear archivo comprimido del proyecto
# Conecta Panamá - Equipo DeltaWaves

Write-Host "=====================================" -ForegroundColor Cyan
Write-Host "  Conecta Panamá - Crear ZIP" -ForegroundColor Cyan
Write-Host "  Equipo DeltaWaves - ITSE" -ForegroundColor Cyan
Write-Host "=====================================" -ForegroundColor Cyan
Write-Host ""

$zipName = "ConectaPanama-MVP-Web-$(Get-Date -Format 'yyyy-MM-dd').zip"
$destinationPath = "..\\$zipName"

Write-Host "Creando archivo comprimido..." -ForegroundColor Yellow
Write-Host "Excluyendo carpetas: node_modules, dist, .git" -ForegroundColor Gray
Write-Host ""

$tempFolder = "temp_conecta_panama"
New-Item -ItemType Directory -Force -Path $tempFolder | Out-Null

Write-Host "Copiando archivos..." -ForegroundColor Yellow
Get-ChildItem -Path . -Exclude $tempFolder, node_modules, dist, .git | Copy-Item -Destination $tempFolder -Recurse -Force

Write-Host "Comprimiendo..." -ForegroundColor Yellow
Compress-Archive -Path "$tempFolder\\*" -DestinationPath $destinationPath -Force

Remove-Item -Path $tempFolder -Recurse -Force

Write-Host ""
Write-Host "Archivo creado exitosamente:" -ForegroundColor Green
Write-Host "   $destinationPath" -ForegroundColor White
Write-Host ""
Write-Host "Información del archivo:" -ForegroundColor Gray
Get-Item $destinationPath | Select-Object Name, @{Name="Tamaño (MB)";Expression={[math]::Round($_.Length/1MB, 2)}}
Write-Host ""
Write-Host "Presiona cualquier tecla para salir..." -ForegroundColor Gray
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
