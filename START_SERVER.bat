@echo off
chcp 65001 > nul
title Mane-Kelsa Server
cd /d "%~dp0backend"
echo.
echo ============================================
echo   ಮನೆ-ಕೆಲ್ಸ  ^|  Mane-Kelsa Starting...
echo ============================================
echo.
python main.py
pause
