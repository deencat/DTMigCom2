# How to Start All Services

## ⚠️ Important: You Need 4 Terminal Windows

Open 4 separate PowerShell/Terminal windows and run each command in a different window:

---

## Terminal 1: Backend API Server

```powershell
cd C:\Users\deencat\iCloudDrive\Documents\DTMigCom2\backend
.\venv\Scripts\Activate.ps1
python -m uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

**Expected Output:**
```
INFO:     Uvicorn running on http://0.0.0.0:8000 (Press CTRL+C to quit)
INFO:     Started reloader process
INFO:     Started server process
INFO:     Application startup complete.
```

**Access:** http://localhost:8000

---

## Terminal 2: Celery Worker (Background Jobs)

```powershell
cd C:\Users\deencat\iCloudDrive\Documents\DTMigCom2\backend
.\venv\Scripts\Activate.ps1
celery -A tasks.celery_app worker --loglevel=info --pool=solo
```

**Note:** `--pool=solo` is required on Windows

---

## Terminal 3: Celery Beat (Task Scheduler)

```powershell
cd C:\Users\deencat\iCloudDrive\Documents\DTMigCom2\backend
.\venv\Scripts\Activate.ps1
celery -A tasks.celery_app beat --loglevel=info
```

---

## Terminal 4: Frontend Dev Server

```powershell
cd C:\Users\deencat\iCloudDrive\Documents\DTMigCom2\frontend
npm run dev
```

**Expected Output:**
```
VITE v7.x.x  ready in xxx ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
➜  press h + enter to show help
```

**Access:** http://localhost:5173

---

## 🎯 Quick Check - Are All Services Running?

Run this in a new terminal:
```powershell
netstat -ano | findstr "5432 6379 8000 5173"
```

You should see:
- Port 5432: PostgreSQL
- Port 6379: Redis
- Port 8000: FastAPI Backend
- Port 5173: React Frontend

---

## ⚠️ Common Error: Wrong Directory

**If you see this error:**
```
> social-media-agent@0.1.0 dev
> next dev
Error: > Couldn't find any `pages` or `app` directory
```

**Solution:** You're in the wrong directory!
- Make sure you `cd frontend` first
- The prompt should show: `PS C:\...\DTMigCom2\frontend>`

---

## 🛑 Stopping Services

**To stop a service:** Press `Ctrl+C` in its terminal window

**To stop Docker containers:**
```powershell
docker-compose down
```

---

## 🚀 Quick Start Script

Save this as `start-all.ps1` in your project root:

```powershell
# Start Docker containers
Write-Host "Starting Docker containers..." -ForegroundColor Green
docker-compose up -d

# Wait for containers to be healthy
Start-Sleep -Seconds 5

Write-Host "`nDocker containers started!" -ForegroundColor Green
Write-Host "`nNow open 4 separate terminals and run:" -ForegroundColor Yellow
Write-Host "1. Backend:  cd backend; .\venv\Scripts\Activate.ps1; python -m uvicorn main:app --reload" -ForegroundColor Cyan
Write-Host "2. Celery:   cd backend; .\venv\Scripts\Activate.ps1; celery -A tasks.celery_app worker --pool=solo" -ForegroundColor Cyan
Write-Host "3. Beat:     cd backend; .\venv\Scripts\Activate.ps1; celery -A tasks.celery_app beat" -ForegroundColor Cyan
Write-Host "4. Frontend: cd frontend; npm run dev" -ForegroundColor Cyan
```

Run with: `.\start-all.ps1`

