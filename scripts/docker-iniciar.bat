@echo off
title Emplea Local - Iniciar Docker
setlocal
cd /d "%~dp0.."

where docker >nul 2>nul
if errorlevel 1 (
    echo No se encontro Docker. Instala o abre Docker Desktop primero.
    pause
    exit /b 1
)

rem Un Reverb local en el puerto 8080 competiria con el contenedor WebSocket.
call :detener_reverb_local

echo Iniciando Emplea Local con Docker...
docker compose up -d
if errorlevel 1 (
    echo No se pudo iniciar. Revisa que Docker Desktop este en ejecucion.
    pause
    exit /b 1
)

echo.
echo Servicios:
docker compose ps
echo.
echo Aplicacion:  http://localhost:8000
echo Swagger:     http://localhost:8000/api/documentation
echo WebSocket:   ws://localhost:8080
echo.
echo Desde otra computadora de la red usa la IP LAN de este equipo,
echo por ejemplo http://192.168.1.50:8000
pause
exit /b 0

:detener_reverb_local
rem Solo actua si un php.exe del host (no Docker) esta escuchando el 8080.
for /f "tokens=5" %%p in ('netstat -ano ^| findstr ":8080" ^| findstr "LISTENING" ^| findstr "127.0.0.1:8080"') do (
    tasklist /fi "PID eq %%p" 2>nul | findstr /i "php.exe" >nul && (
        echo Deteniendo un Reverb local que ocupaba el puerto 8080 ^(PID %%p^)...
        taskkill /f /pid %%p >nul 2>nul
    )
)
exit /b 0
