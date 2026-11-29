@echo off
title Instalar autostart de Reverb - Emplea Local
setlocal

set "ORIGEN=%~dp0reverb-autostart.vbs"
set "DESTINO=%APPDATA%\Microsoft\Windows\Start Menu\Programs\Startup\Emplea Local - Reverb.lnk"

if not exist "%ORIGEN%" (
    echo No se encontro reverb-autostart.vbs en la carpeta scripts.
    pause
    exit /b 1
)

powershell -NoProfile -ExecutionPolicy Bypass -Command ^
  "$s=(New-Object -ComObject WScript.Shell).CreateShortcut('%DESTINO%');" ^
  "$s.TargetPath='%ORIGEN%';" ^
  "$s.WorkingDirectory='%~dp0';" ^
  "$s.WindowStyle=7;" ^
  "$s.Description='Inicia Laravel Reverb de Emplea Local al iniciar sesion';" ^
  "$s.Save()"

if errorlevel 1 (
    echo No se pudo crear el acceso directo.
    pause
    exit /b 1
)

echo Listo. Reverb se iniciara automaticamente al iniciar sesion en Windows.
echo Acceso directo: %DESTINO%
echo Para quitarlo, borra ese acceso directo de la carpeta de Inicio.
pause
