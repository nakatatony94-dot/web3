@echo off
setlocal
chcp 65001 >nul
node "%~dp0update-photos.cjs"
set "result=%errorlevel%"
pause
exit /b %result%
