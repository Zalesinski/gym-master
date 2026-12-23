@echo off
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0update-phone.ps1"
if errorlevel 1 (
  echo Update failed. Leave the existing app installed to keep its data.
  pause
  exit /b 1
)
echo Gym Master is up to date on the connected phone.
pause
