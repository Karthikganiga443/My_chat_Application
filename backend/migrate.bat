@echo off
echo Waiting for PostgreSQL to be ready...

:wait_for_postgres
ping 127.0.0.1 -n 2 > nul
echo Checking if PostgreSQL is ready...
netstat -an | findstr :5432 | findstr LISTEN > nul
if %errorlevel% == 0 (
  echo PostgreSQL is ready. Running migrations...
  npx prisma migrate dev --name remove-twitter-github-fields
  goto :eof
) else (
  echo Waiting for PostgreSQL...
  timeout /t 5 /nobreak > nul
  goto :wait_for_postgres
)
