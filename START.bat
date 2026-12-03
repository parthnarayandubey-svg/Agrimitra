@echo off
cls
color 0A
echo.
echo  =========================================
echo        AGRIMITRA - STARTING...
echo  =========================================
echo.
echo  No MongoDB. No React. Just ONE command!
echo.

:: Kill anything on port 5000
for /f "tokens=5" %%a in ('netstat -aon ^| find ":5000" ^| find "LISTENING" 2^>nul') do taskkill /f /pid %%a >nul 2>&1

:: Start the server
start "Agrimitra Server" cmd /k "cd /d %~dp0server && node indexNoMongo.js"

echo  Waiting for server to start...
timeout /t 5 /nobreak >nul

:: Open browser
start http://localhost:5000

echo.
echo  =========================================
echo   DONE! Browser should open now.
echo  =========================================
echo.
echo  If browser didn't open, go to:
echo  http://localhost:5000
echo.
echo  Login:
echo  Farmer:     farmer@demo.com / demo123
echo  Wholesaler: buyer@demo.com  / demo123
echo  Admin:      admin@demo.com  / demo123
echo.
pause
