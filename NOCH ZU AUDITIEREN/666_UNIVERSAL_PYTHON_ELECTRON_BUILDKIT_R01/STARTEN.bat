@echo off
setlocal
cd /d "%~dp0"
set "PS=%SystemRoot%\System32\WindowsPowerShell\v1.0\powershell.exe"
if not exist "%PS%" (echo Windows PowerShell 5.1 nicht gefunden.& pause & exit /b 1)
"%PS%" -NoLogo -NoProfile -STA -ExecutionPolicy Bypass -File "%~dp0STARTEN.ps1" %*
set "RC=%errorlevel%"
if not "%RC%"=="0" (echo. & echo Fehlercode: %RC% & pause)
exit /b %RC%
