@echo off
cd /d "%~dp0"
node build.cjs
if errorlevel 1 pause
