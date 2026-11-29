' Arranca Laravel Reverb de Emplea Local sin abrir una ventana de consola.
' Se usa desde la carpeta de Inicio de Windows (ver instalar-autostart.bat).

Set fso = CreateObject("Scripting.FileSystemObject")
Set shell = CreateObject("WScript.Shell")

scriptDir = fso.GetParentFolderName(WScript.ScriptFullName)
proyecto = fso.GetParentFolderName(scriptDir)

shell.CurrentDirectory = proyecto
shell.Run """" & scriptDir & "\iniciar-reverb.bat""", 0, False
