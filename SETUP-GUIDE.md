# Setup Guide - Hybrid Approach (Solo Developer)
## Telecom Migration Task Management System

**Last Updated:** October 3, 2025  
**Approach:** Docker for PostgreSQL & Redis, Native for Backend & Frontend  
**Target OS:** Windows 10/11

---

## 📋 Prerequisites

### Required Software
1. **Docker Desktop for Windows**
   - Download: https://www.docker.com/products/docker-desktop
   - Minimum: Docker Desktop 4.0+
   - Ensure WSL2 is enabled

2. **Python 3.11+**
   - Download: https://www.python.org/downloads/
   - ✅ Check "Add Python to PATH" during installation
   - Verify: `python --version`

3. **Node.js 18+ and npm**
   - Download: https://nodejs.org/
   - Recommend LTS version
   - Verify: `node --version` and `npm --version`

4. **Git**
   - Download: https://git-scm.com/download/win
   - Verify: `git --version`

5. **Code Editor**
   - Recommended: Visual Studio Code
   - Download: https://code.visualstudio.com/

---

## 🚀 Quick Start (15 Minutes)

### Step 1: Clone Repository (if not already done)
```powershell
cd C:\Users\deencat\iCloudDrive\Documents
cd DTMigCom2
```

### Step 2: Start Database & Redis with Docker
```powershell
# Start PostgreSQL and Redis containers
docker-compose up -d

# Verify containers are running
docker-compose ps

# Expected output:
# NAME              STATUS    PORTS
# migration-db      Up        0.0.0.0:5432->5432/tcp
# migration-redis   Up        0.0.0.0:6379->6379/tcp

# Check logs if needed
docker-compose logs -f
```

### Step 3: Set Up Backend

```powershell
# Create backend directory structure
mkdir backend
cd backend

# Create Python virtual environment
python -m venv venv

# Activate virtual environment
.\venv\Scripts\activate

# You should see (venv) in your prompt

# Create requirements.txt
# (We'll create this file next)
```

**Create `backend/requirements.txt`:**
```txt
fastapi==0.104.1
uvicorn[standard]==0.24.0
sqlalchemy==2.0.23
alembic==1.12.1
psycopg2-binary==2.9.9
python-jose[cryptography]==3.3.0
passlib[bcrypt]==1.7.4
python-multipart==0.0.6
pydantic==2.5.0
pydantic-settings==2.1.0
redis==5.0.1
celery==5.3.4
python-dateutil==2.8.2
pytz==2023.3
pandas==2.1.3
openpyxl==3.1.2
jinja2==3.1.2
authlib==1.2.1
requests==2.31.0

# Development dependencies
pytest==7.4.3
pytest-asyncio==0.21.1
black==23.11.0
flake8==6.1.0
mypy==1.7.1
```

```powershell
# Install dependencies
pip install -r requirements.txt

# Verify installation
pip list
```

### Step 4: Configure Environment Variables

```powershell
# Copy example .env file
copy ..\\.env.example .env

# Edit .env file with your actual values
notepad .env
```

**Key values to update in `.env`:**
- `JWT_SECRET` - Generate with: `python -c "import secrets; print(secrets.token_hex(32))"`
- `JIRA_CLIENT_ID` - From your Jira OAuth app
- `JIRA_CLIENT_SECRET` - From your Jira OAuth app
- `SMTP_USER` and `SMTP_PASSWORD` - Your email credentials

### Step 5: Initialize Database

```powershell
# Still in backend directory with venv activated

# Create initial database structure with Alembic
# (This will be done in Week 1 tasks)

# For now, test database connection
python -c "import psycopg2; conn = psycopg2.connect('postgresql://migration_admin:changeme123@localhost:5432/migration_system'); print('✅ Database connected!'); conn.close()"
```

### Step 6: Set Up Frontend

```powershell
# Open new terminal (keep backend terminal open)
cd C:\Users\deencat\iCloudDrive\Documents\DTMigCom2

# Create frontend directory
mkdir frontend
cd frontend

# Initialize React + TypeScript + Vite project
npm create vite@latest . -- --template react-ts

# Install dependencies
npm install

# Install additional packages
npm install react-router-dom @tanstack/react-query zustand axios
npm install tailwindcss postcss autoprefixer
npm install -D @types/node

# Initialize Tailwind CSS
npx tailwindcss init -p
```

**Create `frontend/.env`:**
```env
VITE_API_URL=http://localhost:8000
VITE_APP_NAME=Migration Task Manager
```

---

## 🏃 Running the Application

You'll need **4 terminal windows**. I recommend using Windows Terminal or VS Code's integrated terminal.

### Terminal 1: Backend API Server
```powershell
cd C:\Users\deencat\iCloudDrive\Documents\DTMigCom2\backend
.\venv\Scripts\activate
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```
**Access:** http://localhost:8000
**API Docs:** http://localhost:8000/docs

### Terminal 2: Celery Worker (Background Jobs)
```powershell
cd C:\Users\deencat\iCloudDrive\Documents\DTMigCom2\backend
.\venv\Scripts\activate
celery -A tasks.celery_app worker --loglevel=info --pool=solo
```
**Note:** Use `--pool=solo` on Windows (Celery limitation)

### Terminal 3: Celery Beat (Task Scheduler)
```powershell
cd C:\Users\deencat\iCloudDrive\Documents\DTMigCom2\backend
.\venv\Scripts\activate
celery -A tasks.celery_app beat --loglevel=info
```

### Terminal 4: Frontend Dev Server
```powershell
cd C:\Users\deencat\iCloudDrive\Documents\DTMigCom2\frontend
npm run dev
```
**Access:** http://localhost:5173

---

## 🛠️ Docker Management Commands

### Start Services
```powershell
docker-compose up -d
```

### Stop Services
```powershell
docker-compose down
```

### Stop and Remove Data (⚠️ Deletes database!)
```powershell
docker-compose down -v
```

### View Logs
```powershell
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f db
docker-compose logs -f redis
```

### Restart Services
```powershell
docker-compose restart
```

### Check Service Status
```powershell
docker-compose ps
```

### Access PostgreSQL Database Directly
```powershell
# Using docker exec
docker exec -it migration-db psql -U migration_admin -d migration_system

# Or use a GUI tool like pgAdmin or DBeaver
# Host: localhost
# Port: 5432
# Database: migration_system
# Username: migration_admin
# Password: changeme123
```

### Access Redis CLI
```powershell
docker exec -it migration-redis redis-cli

# Test Redis
> ping
PONG
> exit
```

---

## 📝 Daily Development Workflow

### Starting Your Day
```powershell
# 1. Start Docker services (if not already running)
docker-compose up -d

# 2. Open 4 terminals and run each service (see above)

# 3. Start coding!
code .
```

### Ending Your Day
```powershell
# Option 1: Leave Docker running (recommended)
# Just close terminal windows, Docker keeps running

# Option 2: Stop everything
# Ctrl+C in each terminal to stop services
docker-compose down
```

### Making Database Changes
```powershell
cd backend
.\venv\Scripts\activate

# Create new migration
alembic revision --autogenerate -m "description of changes"

# Apply migrations
alembic upgrade head

# Rollback if needed
alembic downgrade -1
```

---

## 🐛 Troubleshooting

### Docker Issues

**Problem:** Docker Desktop won't start
```powershell
# Solution 1: Restart Docker Desktop
# Right-click Docker Desktop icon > Quit Docker Desktop
# Start Docker Desktop again

# Solution 2: Restart computer
# Sometimes WSL2 needs a full restart
```

**Problem:** Port 5432 or 6379 already in use
```powershell
# Check what's using the port
netstat -ano | findstr :5432
netstat -ano | findstr :6379

# Stop Docker containers
docker-compose down

# If native PostgreSQL/Redis is running, stop those services
# Services app > PostgreSQL > Stop
```

**Problem:** Container won't start
```powershell
# Check logs
docker-compose logs db
docker-compose logs redis

# Remove and recreate
docker-compose down -v
docker-compose up -d
```

### Python/Backend Issues

**Problem:** Cannot activate virtual environment
```powershell
# Enable script execution (run as Administrator)
Set-ExecutionPolicy RemoteSigned -Scope CurrentUser

# Try activating again
.\venv\Scripts\activate
```

**Problem:** Module not found errors
```powershell
# Ensure venv is activated (should see (venv) in prompt)
.\venv\Scripts\activate

# Reinstall dependencies
pip install -r requirements.txt
```

**Problem:** Database connection fails
```powershell
# Verify Docker containers are running
docker-compose ps

# Test connection manually
python -c "import psycopg2; conn = psycopg2.connect('postgresql://migration_admin:changeme123@localhost:5432/migration_system'); print('OK'); conn.close()"

# Check .env file has correct DATABASE_URL
```

**Problem:** Celery won't start on Windows
```powershell
# Use --pool=solo flag (required on Windows)
celery -A tasks.celery_app worker --loglevel=info --pool=solo
```

### Frontend Issues

**Problem:** npm install fails
```powershell
# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
rmdir /s node_modules
del package-lock.json
npm install
```

**Problem:** Port 5173 already in use
```powershell
# Change port in package.json or kill process
netstat -ano | findstr :5173

# Or use different port
npm run dev -- --port 3000
```

---

## 🎯 VS Code Recommended Setup

### Recommended Extensions
1. **Python** (Microsoft) - Python support
2. **Pylance** (Microsoft) - Python language server
3. **ESLint** - JavaScript linting
4. **Prettier** - Code formatting
5. **Tailwind CSS IntelliSense** - Tailwind autocomplete
6. **Docker** - Docker container management
7. **Thunder Client** - API testing (alternative to Postman)

### VS Code Workspace Settings

Create `.vscode/settings.json`:
```json
{
  "python.defaultInterpreterPath": "${workspaceFolder}/backend/venv/Scripts/python.exe",
  "python.formatting.provider": "black",
  "python.linting.enabled": true,
  "python.linting.flake8Enabled": true,
  "editor.formatOnSave": true,
  "editor.codeActionsOnSave": {
    "source.organizeImports": true
  },
  "[python]": {
    "editor.defaultFormatter": "ms-python.black-formatter"
  },
  "[typescript]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  },
  "[typescriptreact]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  }
}
```

### VS Code Tasks

Create `.vscode/tasks.json`:
```json
{
  "version": "2.0.0",
  "tasks": [
    {
      "label": "Start Docker Services",
      "type": "shell",
      "command": "docker-compose up -d",
      "problemMatcher": []
    },
    {
      "label": "Stop Docker Services",
      "type": "shell",
      "command": "docker-compose down",
      "problemMatcher": []
    },
    {
      "label": "Backend: Run Server",
      "type": "shell",
      "command": "${workspaceFolder}/backend/venv/Scripts/python.exe",
      "args": ["-m", "uvicorn", "main:app", "--reload"],
      "options": {
        "cwd": "${workspaceFolder}/backend"
      },
      "problemMatcher": []
    },
    {
      "label": "Frontend: Run Dev Server",
      "type": "shell",
      "command": "npm run dev",
      "options": {
        "cwd": "${workspaceFolder}/frontend"
      },
      "problemMatcher": []
    }
  ]
}
```

---

## 📦 Backup & Restore

### Backup Database
```powershell
# Create backup
docker exec migration-db pg_dump -U migration_admin migration_system > backup.sql

# With timestamp
docker exec migration-db pg_dump -U migration_admin migration_system > backup_$(Get-Date -Format "yyyyMMdd_HHmmss").sql
```

### Restore Database
```powershell
# Stop backend services first!

# Restore from backup
Get-Content backup.sql | docker exec -i migration-db psql -U migration_admin -d migration_system
```

---

## 🎓 Next Steps

1. ✅ Complete Week 1 setup tasks from PROJECT-MANAGEMENT-PLAN.md
2. ✅ Set up Jira OAuth application
3. ✅ Initialize Git repository structure
4. ✅ Create initial database schema with Alembic
5. ✅ Set up GitHub Actions CI/CD
6. ✅ Start Week 2: Authentication & RBAC

---

## 📞 Quick Reference

| Service | URL | Credentials |
|---------|-----|-------------|
| Frontend | http://localhost:5173 | - |
| Backend API | http://localhost:8000 | - |
| API Docs | http://localhost:8000/docs | - |
| PostgreSQL | localhost:5432 | User: migration_admin<br>Pass: changeme123<br>DB: migration_system |
| Redis | localhost:6379 | No auth |

---

**Document Version:** 1.0  
**Last Updated:** October 3, 2025  
**Maintained By:** Solo Developer (deencat)

---

*This setup guide is tailored for solo development with the hybrid approach. Update as you progress through the project!*

