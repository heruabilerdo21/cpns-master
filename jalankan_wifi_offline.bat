@echo off
title CPNS Master 2026 - Server Lokal WiFi
echo ======================================================
echo   CPNS Master 2026 - Mode Server Lokal (Offline WiFi)
echo ======================================================
echo.
echo Buka di browser laptop: http://localhost:8080
echo Untuk membuka dari HP di WiFi yang sama, lihat alamat IPv4 di bawah ini
echo lalu buka http://ALAMAT_IPV4:8080 di browser HP.
echo.
ipconfig | findstr /i "IPv4"
echo.
echo Tekan Ctrl+C untuk menghentikan server.
python -m http.server 8080
pause
