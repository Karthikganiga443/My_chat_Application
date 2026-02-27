#!/bin/bash
# Migration script for Chatly app

# Wait for PostgreSQL to be ready
echo 'Waiting for PostgreSQL to be ready...'
until pg_isready -h localhost -p 5432
do
  sleep 2
done

echo 'PostgreSQL is ready. Running migrations...'

# Run Prisma migrations
npx prisma migrate dev

echo 'Migrations completed!'
