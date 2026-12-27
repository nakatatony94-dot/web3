@echo off
setlocal
chcp 65001 >nul
node "%~dp0check-site.cjs"
set "result=%errorlevel%"
pause
exit /b %result%
