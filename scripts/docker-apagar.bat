@echo off
title Emplea Local - Apagar Docker
setlocal
cd /d "%~dp0.."

echo Deteniendo contenedores de Emplea Local...
rem "down" elimina contenedores y la red, pero conserva los volumenes,
rem las imagenes y database/database.sqlite. No se pierden datos.
docker compose down
if errorlevel 1 (
    echo No se pudieron detener los servicios. Revisa Docker Desktop.
    pause
    exit /b 1
)

echo.
echo Emplea Local se detuvo. La base de datos y las imagenes se conservaron.
pause
exit /b 0
