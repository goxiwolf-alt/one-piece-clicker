@echo off
title One Piece Clicker - Serveur Multijoueur PvP
cd /d "%~dp0"
echo Demarrage du serveur One Piece Clicker sur http://localhost:3000 ...
start "" http://localhost:3000
node server.js
pause
