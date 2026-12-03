@echo off
echo ========================================
echo     🌾 AGRIMITRA - Starting Application
echo ========================================
echo.

echo [1/3] Checking MongoDB...
echo Make sure MongoDB is running on localhost:27017
echo.

echo [2/3] Seeding database with demo data...
cd server
call node seed.js
cd ..
echo.

echo [3/3] Starting application...
echo Frontend: http://localhost:3000
echo Backend: http://localhost:5000
echo.

start cmd /k "cd server && npm start"
timeout /t 5
start cmd /k "cd client && npm start"

echo.
echo ✅ Application is starting...
echo Check the new windows for logs.
echo.
pause
