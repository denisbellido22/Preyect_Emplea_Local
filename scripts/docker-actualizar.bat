@echo off
title Emplea Local - Reconstruir y actualizar
setlocal
cd /d "%~dp0.."

where docker >nul 2>nul
if errorlevel 1 (
    echo No se encontro Docker. Instala o abre Docker Desktop primero.
    pause
    exit /b 1
)

call :detener_reverb_local

echo Reconstruyendo imagenes y recreando servicios...
docker compose up -d --build
if errorlevel 1 (
    echo Fallo la reconstruccion. Revisa los mensajes anteriores.
    pause
    exit /b 1
)

echo.
docker compose ps
echo.
echo Actualizacion completada. Abre http://localhost:8000
pause
exit /b 0

:detener_reverb_local
for /f "tokens=5" %%p in ('netstat -ano ^| findstr ":8080" ^| findstr "LISTENING" ^| findstr "127.0.0.1:8080"') do (
    tasklist /fi "PID eq %%p" 2>nul | findstr /i "php.exe" >nul && (
        echo Deteniendo un Reverb local que ocupaba el puerto 8080 ^(PID %%p^)...
        taskkill /f /pid %%p >nul 2>nul
    )
)
exit /b 0
