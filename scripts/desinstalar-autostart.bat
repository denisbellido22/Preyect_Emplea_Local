@echo off
title Quitar autostart de Reverb - Emplea Local
setlocal

set "ACCESO=%APPDATA%\Microsoft\Windows\Start Menu\Programs\Startup\Emplea Local - Reverb.lnk"

if exist "%ACCESO%" (
    del /f /q "%ACCESO%"
    echo Se quito el inicio automatico de Reverb.
    echo Ahora Docker es el unico que puede usar el puerto 8080.
) else (
    echo No habia un inicio automatico instalado.
)

pause
exit /b 0
