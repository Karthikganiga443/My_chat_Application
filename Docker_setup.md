
# Chatly - Docker Setup

This document explains how to run the Chatly application using Docker.

## Prerequisites

- Docker Desktop (with Docker Compose)
- Git

## Quick Start

To run the entire application stack with Docker Compose:

### Production Mode
```bash
docker-compose up --build
```

### Development Mode
```bash
docker-compose -f docker-compose.dev.yml up --build
```

## Services

The application consists of three main services:

1. **PostgreSQL Database**
   - Runs on port 5432
   - Data is persisted in a named volume

2. **Backend API Server**
   - Runs on port 8000
   - Handles authentication, messages, conversations, etc.
   - Only Google OAuth is enabled

3. **Frontend Application**
   - Runs on port 3000
   - Provides the user interface

## Environment Variables

All necessary environment variables are defined in the docker-compose files. You may need to customize them based on your requirements.

## Development with Docker

For development, use the development compose file which enables hot-reloading:

```bash
docker-compose -f docker-compose.dev.yml up --build
```

This mounts your local code into the containers, allowing you to see changes immediately without rebuilding.

## OAuth Configuration

The application is configured for Google OAuth only:
- Make sure to set up your Google OAuth credentials in the environment variables
- The other OAuth providers (Twitter, GitHub) have been removed

## Stopping the Application

To stop all services:
```bash
docker-compose down
```

To stop and remove containers, networks, and volumes:
```bash
docker-compose down -v
```