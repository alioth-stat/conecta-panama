# Script para crear ZIP del proyecto sin archivos innecesarios
# Equipo DeltaWaves - Conecta Panamá

Write-Host "=====================================" -ForegroundColor Cyan
Write-Host "  Conecta Panamá - Crear ZIP" -ForegroundColor Cyan
Write-Host "  Equipo DeltaWaves - ITSE" -ForegroundColor Cyan
Write-Host "=====================================" -ForegroundColor Cyan
Write-Host ""

# Nombre del archivo ZIP
$zipName = "ConectaPanama-MVP-Web-$(Get-Date -Format 'yyyy-MM-dd').zip"
$destinationPath = "..\\$zipName"

Write-Host "Creando archivo comprimido..." -ForegroundColor Yellow
Write-Host "Excluyendo: node_modules, dist, .git" -ForegroundColor Gray
Write-Host ""

# Crear carpeta temporal
$tempFolder = "temp_conecta_panama"
New-Item -ItemType Directory -Force -Path $tempFolder | Out-Null

# Copiar archivos (excluyendo carpetas innecesarias)
Write-Host "Copiando archivos..." -ForegroundColor Yellow
Get-ChildItem -Path . -Exclude $tempFolder, node_modules, dist, .git | Copy-Item -Destination $tempFolder -Recurse -Force

# Crear ZIP
Write-Host "Comprimiendo..." -ForegroundColor Yellow
Compress-Archive -Path "$tempFolder\\*" -DestinationPath $destinationPath -Force

# Limpiar carpeta temporal
Remove-Item -Path $tempFolder -Recurse -Force

Write-Host ""
Write-Host "✅ ¡Listo! Archivo creado:" -ForegroundColor Green
Write-Host "   $destinationPath" -ForegroundColor White
Write-Host ""
Write-Host "Ahora puedes compartir este archivo con tu equipo" -ForegroundColor Cyan
Write-Host ""
Write-Host "Tamaño del archivo:" -ForegroundColor Gray
Get-Item $destinationPath | Select-Object Name, @{Name="SizeMB";Expression={[math]::Round($_.Length/1MB, 2)}}
Write-Host ""
Write-Host "Presiona cualquier tecla para salir..." -ForegroundColor Gray
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
