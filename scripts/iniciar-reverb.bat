@echo off
title Reverb - Emplea Local
setlocal
cd /d "%~dp0.."

if not exist "artisan" (
    echo No se encontro artisan. Este script debe ejecutarse desde la carpeta scripts del proyecto.
    if "%1"=="" pause
    exit /b 1
)

where php >nul 2>nul
if errorlevel 1 (
    echo No se encontro PHP en el PATH del sistema.
    echo Agrega la carpeta de PHP ^(por ejemplo C:\xampp\php^) al PATH o inicia Reverb manualmente.
    if "%1"=="" pause
    exit /b 1
)

rem Si el puerto 8080 ya esta escuchando, no se levanta un segundo proceso.
rem Esto incluye el contenedor "reverb" de Docker: dos servidores Reverb en el
rem mismo puerto hacen que unos navegadores se conecten al equivocado.
netstat -ano | findstr ":8080" | findstr "LISTENING" >nul 2>nul
if not errorlevel 1 (
    echo El puerto 8080 ya esta ocupado ^(Docker u otro Reverb^). No se inicia otro.
    echo Si usas Docker no necesitas este script; ejecuta: docker compose up -d
    if "%1"=="" pause
    exit /b 0
)

if not exist "storage\logs" mkdir "storage\logs"

echo Iniciando Laravel Reverb en 127.0.0.1:8080...
echo Registro: storage\logs\reverb.log
echo [%date% %time%] Iniciando Reverb >> "storage\logs\reverb.log"
php artisan reverb:start >> "storage\logs\reverb.log" 2>&1

echo.
echo Reverb se detuvo. Revisa storage\logs\reverb.log
if "%1"=="" pause
exit /b 1
