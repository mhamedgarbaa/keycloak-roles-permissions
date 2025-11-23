@echo off
echo ========================================
echo     TEST KEYCLOAK API
echo ========================================
echo.

set KEYCLOAK_URL=http://localhost:8080
set API_URL=http://localhost:3000
set CLIENT_ID=myapp-client
set CLIENT_SECRET=DxYCHywmNXg6GBdZ76amTdgZQ6V4Ic9v

echo [1/6] Test endpoint public (sans auth)...
curl -s %API_URL%/api/public/health
echo.
echo.

echo [2/6] Obtention du token pour sinda (manager)...
for /f "tokens=*" %%a in ('curl -s -X POST "%KEYCLOAK_URL%/realms/MyApp/protocol/openid-connect/token" -d "client_id=%CLIENT_ID%&client_secret=%CLIENT_SECRET%&username=sinda&password=1234&grant_type=password"') do set TOKEN_RESPONSE=%%a
echo Token obtenu!
echo.

echo [3/6] Test profil utilisateur...
curl -s -H "Authorization: Bearer %TOKEN%" %API_URL%/api/user/profile
echo.
echo.

echo [4/6] Test liste des rapports (manager)...
curl -s -H "Authorization: Bearer %TOKEN%" %API_URL%/api/manager/reports
echo.
echo.

echo [5/6] Test dashboard...
curl -s -H "Authorization: Bearer %TOKEN%" %API_URL%/api/user/dashboard
echo.
echo.

echo [6/6] Test SANS token (doit echouer)...
curl -s %API_URL%/api/user/profile
echo.
echo.

echo ========================================
echo     TESTS TERMINES
echo ========================================
pause
