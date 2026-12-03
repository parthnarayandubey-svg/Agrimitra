@echo off
cls
echo ========================================
echo   🌾 AGRIMITRA - NO MONGODB NEEDED!
echo ========================================
echo.
echo This version uses in-memory database.
echo No MongoDB installation required!
echo.
echo [1/2] Seeding demo data...
cd server
call npm run seed
echo.
echo [2/2] Starting application...
echo.
timeout /t 3
start cmd /k "cd server && npm start"
timeout /t 5
start cmd /k "cd client && npm start"
echo.
echo ✅ Application is starting...
echo.
echo Frontend: http://localhost:3000
echo Backend: http://localhost:5000
echo.
echo Check the new windows for logs.
echo.
pause
