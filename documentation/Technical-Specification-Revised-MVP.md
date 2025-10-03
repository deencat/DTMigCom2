# Telecom Migration Task Management System
## Technical Specification Document - Revised MVP

**Version:** 2.0  
**Date:** October 3, 2025  
**Architecture:** Monolithic FastAPI with Background Jobs

---

## 1. System Architecture Overview

### 1.1 Architecture Pattern
**Monolithic Application with Background Task Processing**
- Single FastAPI application handling all business logic
- Background job processing using Celery for scheduled tasks
- PostgreSQL database for all data persistence
- Redis for caching and Celery message broker
- Simple, maintainable, easy to deploy and debug

### 1.2 High-Level Architecture Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                        Client Layer                          │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │   Browser    │  │    Mobile    │  │  External    │     │
│  │   (React)    │  │   Browser    │  │     API      │     │
│  └──────────────┘  └──────────────┘  └──────────────┘     │
└─────────────────────────────────────────────────────────────┘
                            │
                         HTTPS
                            │
┌─────────────────────────────────────────────────────────────┐
│                     Application Layer                        │
│  ┌────────────────────────────────────────────────────┐    │
│  │         FastAPI Application (Python 3.11+)         │    │
│  │                                                      │    │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐         │    │
│  │  │   Auth   │  │Migration │  │   Task   │         │    │
│  │  │  Module  │  │  Module  │  │  Module  │         │    │
│  │  └──────────┘  └──────────┘  └──────────┘         │    │
│  │                                                      │    │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐         │    │
│  │  │   Email  │  │  Report  │  │   API    │         │    │
│  │  │  Module  │  │  Module  │  │  Module  │         │    │
│  │  └──────────┘  └──────────┘  └──────────┘         │    │
│  └────────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────┘
                            │
        ┌───────────────────┼───────────────────┐
        │                   │                   │
┌───────▼───────┐  ┌────────▼────────┐  ┌──────▼──────┐
│  PostgreSQL   │  │     Redis       │  │   Celery    │
│   Database    │  │     Cache       │  │   Worker    │
│               │  │   & Broker      │  │  (Background)│
└───────────────┘  └─────────────────┘  └─────────────┘
                                               │
                                        ┌──────▼──────┐
                                        │ Email/Task  │
                                        │  Scheduler  │
                                        └─────────────┘
```

### 1.3 Technology Stack

#### Backend Stack
```yaml
Runtime:
  - Python 3.11+
  - FastAPI 0.104+
  - Uvicorn (ASGI server)

Authentication:
  - python-jose (JWT handling)
  - authlib (Jira OAuth 2.0)
  - passlib (password hashing for API keys)

Database:
  - PostgreSQL 15+
  - SQLAlchemy 2.0 (ORM)
  - Alembic (migrations)
  - psycopg2 (PostgreSQL driver)

Background Jobs:
  - Celery 5.3+
  - Redis 7+ (message broker)
  - Celery Beat (task scheduler)

Email:
  - Python smtplib (email sending)
  - Jinja2 (email templates)
  - email.mime (email formatting)

Utilities:
  - Pandas (CSV/Excel processing)
  - Python-dateutil (date calculations)
  - pytz (timezone handling)
  - openpyxl (Excel file handling)
  - python-multipart (file uploads)
```

#### Frontend Stack
```yaml
Framework:
  - React 18.2+
  - TypeScript 5.0+
  - Vite (build tool)

State Management:
  - React Query (TanStack Query) - server state
  - Zustand - local UI state

Routing:
  - React Router 6+

UI Framework:
  - Tailwind CSS 3.3+
  - HeadlessUI (accessible components)
  - Heroicons (icon library)

Data Visualization:
  - Recharts (charts and graphs)
  - React Gantt Chart (timeline view)

Forms:
  - React Hook Form
  - Zod (validation)

Utilities:
  - Axios (HTTP client)
  - date-fns (date formatting)
  - react-hot-toast (notifications)
```

#### Development Tools
```yaml
Backend:
  - pytest (testing)
  - black (code formatting)
  - flake8 (linting)
  - mypy (type checking)
  - coverage (test coverage)

Frontend:
  - Vitest (testing)
  - ESLint (linting)
  - Prettier (formatting)
  - TypeScript (type checking)

DevOps:
  - Docker & Docker Compose
  - GitHub Actions (CI/CD)
  - Swagger/OpenAPI (API docs)
```

---

## 2. Database Design

### 2.1 Entity Relationship Diagram (ERD)

```sql
┌─────────────────────────────────────────────────────────────┐
│                         USERS                                │
├─────────────────────────────────────────────────────────────┤
│ id                  UUID PRIMARY KEY                         │
│ jira_user_id        VARCHAR(100) UNIQUE NOT NULL            │
│ email               VARCHAR(255) NOT NULL                    │
│ full_name           VARCHAR(255)                             │
│ avatar_url          TEXT                                     │
│ role                ENUM('admin', 'task_owner', 'team_lead', │
│                          'view_only')                        │
│ is_active           BOOLEAN DEFAULT TRUE                     │
│ created_at          TIMESTAMP DEFAULT NOW()                  │
│ last_login          TIMESTAMP                                │
│ preferences         JSONB                                    │
└─────────────────────────────────────────────────────────────┘
                            │
                            │ 1:N
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                    RUNBOOK_TEMPLATES                         │
├─────────────────────────────────────────────────────────────┤
│ id                  UUID PRIMARY KEY                         │
│ name                VARCHAR(255) NOT NULL                    │
│ description         TEXT                                     │
│ created_by          UUID FK → users.id                       │
│ is_active           BOOLEAN DEFAULT TRUE                     │
│ is_default          BOOLEAN DEFAULT FALSE                    │
│ version             INTEGER DEFAULT 1                        │
│ created_at          TIMESTAMP DEFAULT NOW()                  │
│ updated_at          TIMESTAMP DEFAULT NOW()                  │
│ metadata            JSONB                                    │
└─────────────────────────────────────────────────────────────┘
                            │
                    ┌───────┴───────┐
                    │ 1:N           │ 1:N
                    ▼               ▼
┌──────────────────────────┐  ┌────────────────────────────┐
│   TASK_TEMPLATES         │  │      MIGRATIONS            │
├──────────────────────────┤  ├────────────────────────────┤
│ id            UUID PK    │  │ id            UUID PK      │
│ runbook_id    UUID FK    │  │ name          VARCHAR(255) │
│ name          VARCHAR    │  │ runbook_id    UUID FK      │
│ description   TEXT       │  │ migration_date DATE NOT NULL│
│ timeline      VARCHAR(10)│  │ status        ENUM(...)    │
│ owner_email   VARCHAR    │  │ created_by    UUID FK      │
│ team          VARCHAR    │  │ started_at    TIMESTAMP    │
│ priority      ENUM       │  │ completed_at  TIMESTAMP    │
│ estimated_hrs FLOAT      │  │ created_at    TIMESTAMP    │
│ dependencies  JSONB      │  │ metadata      JSONB        │
│ order_index   INTEGER    │  └────────────────────────────┘
│ metadata      JSONB      │              │
└──────────────────────────┘              │ 1:N
                                          ▼
┌─────────────────────────────────────────────────────────────┐
│                           TASKS                              │
├─────────────────────────────────────────────────────────────┤
│ id                  UUID PRIMARY KEY                         │
│ migration_id        UUID FK → migrations.id                  │
│ template_id         UUID FK → task_templates.id (nullable)   │
│ name                VARCHAR(500) NOT NULL                    │
│ description         TEXT                                     │
│ timeline_marker     VARCHAR(10) NOT NULL (T-3d, T, etc.)    │
│ due_date            TIMESTAMP NOT NULL                       │
│ owner_id            UUID FK → users.id                       │
│ team                VARCHAR(100)                             │
│ priority            ENUM('high', 'medium', 'low')            │
│ status              ENUM('not_started', 'in_progress',       │
│                          'completed', 'blocked', 'failed')   │
│ estimated_hours     FLOAT                                    │
│ actual_hours        FLOAT                                    │
│ dependencies        JSONB (array of task IDs)                │
│ completion_notes    TEXT                                     │
│ created_at          TIMESTAMP DEFAULT NOW()                  │
│ updated_at          TIMESTAMP DEFAULT NOW()                  │
│ completed_at        TIMESTAMP                                │
│ metadata            JSONB                                    │
└─────────────────────────────────────────────────────────────┘
                            │
                            │ 1:N
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                       TASK_HISTORY                           │
├─────────────────────────────────────────────────────────────┤
│ id                  UUID PRIMARY KEY                         │
│ task_id             UUID FK → tasks.id                       │
│ changed_by          UUID FK → users.id                       │
│ old_status          VARCHAR(50)                              │
│ new_status          VARCHAR(50)                              │
│ comment             TEXT                                     │
│ changed_at          TIMESTAMP DEFAULT NOW()                  │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                          ISSUES                              │
├─────────────────────────────────────────────────────────────┤
│ id                  UUID PRIMARY KEY                         │
│ migration_id        UUID FK → migrations.id                  │
│ task_id             UUID FK → tasks.id (nullable)            │
│ reported_by         UUID FK → users.id                       │
│ issue_type          ENUM('blocker', 'technical', 'resource', │
│                          'other')                            │
│ severity            ENUM('critical', 'high', 'medium', 'low')│
│ title               VARCHAR(500) NOT NULL                    │
│ description         TEXT NOT NULL                            │
│ status              ENUM('open', 'in_progress', 'resolved',  │
│                          'closed')                           │
│ assigned_to         UUID FK → users.id (nullable)            │
│ resolution_notes    TEXT                                     │
│ created_at          TIMESTAMP DEFAULT NOW()                  │
│ updated_at          TIMESTAMP DEFAULT NOW()                  │
│ resolved_at         TIMESTAMP                                │
└─────────────────────────────────────────────────────────────┘
                            │
                            │ 1:N
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                     ISSUE_COMMENTS                           │
├─────────────────────────────────────────────────────────────┤
│ id                  UUID PRIMARY KEY                         │
│ issue_id            UUID FK → issues.id                      │
│ user_id             UUID FK → users.id                       │
│ comment             TEXT NOT NULL                            │
│ created_at          TIMESTAMP DEFAULT NOW()                  │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                    EMAIL_TEMPLATES                           │
├─────────────────────────────────────────────────────────────┤
│ id                  UUID PRIMARY KEY                         │
│ name                VARCHAR(255) NOT NULL                    │
│ template_type       ENUM('finance_t', 'finance_t3',          │
│                          'task_assignment', 'task_reminder', │
│                          'escalation', 'custom')             │
│ subject             VARCHAR(500) NOT NULL                    │
│ body_html           TEXT NOT NULL                            │
│ body_text           TEXT                                     │
│ variables           JSONB (list of available variables)      │
│ created_by          UUID FK → users.id                       │
│ is_active           BOOLEAN DEFAULT TRUE                     │
│ created_at          TIMESTAMP DEFAULT NOW()                  │
│ updated_at          TIMESTAMP DEFAULT NOW()                  │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                       EMAIL_LOGS                             │
├─────────────────────────────────────────────────────────────┤
│ id                  UUID PRIMARY KEY                         │
│ template_id         UUID FK → email_templates.id (nullable)  │
│ migration_id        UUID FK → migrations.id (nullable)       │
│ recipient_emails    TEXT[] NOT NULL                          │
│ subject             VARCHAR(500)                             │
│ sent_at             TIMESTAMP DEFAULT NOW()                  │
│ status              ENUM('sent', 'failed', 'pending')        │
│ error_message       TEXT                                     │
│ metadata            JSONB                                    │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                     NOTIFICATIONS                            │
├─────────────────────────────────────────────────────────────┤
│ id                  UUID PRIMARY KEY                         │
│ user_id             UUID FK → users.id                       │
│ type                VARCHAR(50) NOT NULL                     │
│ title               VARCHAR(255) NOT NULL                    │
│ message             TEXT                                     │
│ link                TEXT                                     │
│ is_read             BOOLEAN DEFAULT FALSE                    │
│ created_at          TIMESTAMP DEFAULT NOW()                  │
│ read_at             TIMESTAMP                                │
│ metadata            JSONB                                    │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                      AUDIT_LOGS                              │
├─────────────────────────────────────────────────────────────┤
│ id                  UUID PRIMARY KEY                         │
│ user_id             UUID FK → users.id (nullable)            │
│ action              VARCHAR(100) NOT NULL                    │
│ resource_type       VARCHAR(100)                             │
│ resource_id         UUID                                     │
│ changes             JSONB                                    │
│ ip_address          VARCHAR(45)                              │
│ user_agent          TEXT                                     │
│ created_at          TIMESTAMP DEFAULT NOW()                  │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                   SYSTEM_SETTINGS                            │
├─────────────────────────────────────────────────────────────┤
│ id                  UUID PRIMARY KEY                         │
│ key                 VARCHAR(100) UNIQUE NOT NULL             │
│ value               JSONB NOT NULL                           │
│ description         TEXT                                     │
│ updated_by          UUID FK → users.id                       │
│ updated_at          TIMESTAMP DEFAULT NOW()                  │
└─────────────────────────────────────────────────────────────┘
```

### 2.2 Key Database Indexes

```sql
-- Users
CREATE INDEX idx_users_jira_id ON users(jira_user_id);
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);

-- Migrations
CREATE INDEX idx_migrations_date ON migrations(migration_date);
CREATE INDEX idx_migrations_status ON migrations(status);
CREATE INDEX idx_migrations_created_by ON migrations(created_by);

-- Tasks
CREATE INDEX idx_tasks_migration_id ON tasks(migration_id);
CREATE INDEX idx_tasks_owner_id ON tasks(owner_id);
CREATE INDEX idx_tasks_status ON tasks(status);
CREATE INDEX idx_tasks_due_date ON tasks(due_date);
CREATE INDEX idx_tasks_timeline ON tasks(timeline_marker);
CREATE INDEX idx_tasks_priority ON tasks(priority);

-- Issues
CREATE INDEX idx_issues_migration_id ON issues(migration_id);
CREATE INDEX idx_issues_status ON issues(status);
CREATE INDEX idx_issues_severity ON issues(severity);
CREATE INDEX idx_issues_assigned_to ON issues(assigned_to);

-- Notifications
CREATE INDEX idx_notifications_user_id ON notifications(user_id);
CREATE INDEX idx_notifications_is_read ON notifications(is_read);
CREATE INDEX idx_notifications_created_at ON notifications(created_at);

-- Audit Logs (partitioned by month)
CREATE INDEX idx_audit_user_id ON audit_logs(user_id);
CREATE INDEX idx_audit_created_at ON audit_logs(created_at);
CREATE INDEX idx_audit_resource ON audit_logs(resource_type, resource_id);
```

---

## 3. API Design

### 3.1 API Structure

**Base URL:** `/api/v1`

**Authentication:** Bearer Token (JWT) in Authorization header
```
Authorization: Bearer <jwt_token>
```

### 3.2 API Endpoints

#### Authentication Endpoints

```http
POST   /api/v1/auth/jira/login
  - Initiates Jira OAuth flow
  - Response: OAuth redirect URL

GET    /api/v1/auth/jira/callback?code={code}
  - Jira OAuth callback
  - Exchanges code for JWT token
  - Response: { access_token, refresh_token, user }

POST   /api/v1/auth/refresh
  - Refresh JWT token
  - Body: { refresh_token }
  - Response: { access_token }

GET    /api/v1/auth/me
  - Get current user profile
  - Response: User object

POST   /api/v1/auth/logout
  - Logout current user
  - Response: 204 No Content
```

#### Runbook Template Endpoints

```http
GET    /api/v1/runbooks
  - List all runbook templates
  - Query params: ?is_active=true&search=keyword
  - Response: Array of runbook templates

POST   /api/v1/runbooks
  - Create new runbook template
  - Body: { name, description, tasks[] }
  - Response: Created runbook object

GET    /api/v1/runbooks/{id}
  - Get runbook template by ID
  - Response: Runbook object with tasks

PUT    /api/v1/runbooks/{id}
  - Update runbook template
  - Body: Partial runbook object
  - Response: Updated runbook

DELETE /api/v1/runbooks/{id}
  - Archive/delete runbook template
  - Response: 204 No Content

POST   /api/v1/runbooks/{id}/clone
  - Clone runbook template
  - Body: { name }
  - Response: New runbook object

POST   /api/v1/runbooks/upload
  - Upload CSV/Excel file
  - Body: multipart/form-data with file
  - Response: { preview: tasks[], validation_errors: [] }

POST   /api/v1/runbooks/import
  - Import validated CSV data as template
  - Body: { name, description, tasks[] }
  - Response: Created runbook object
```

#### Migration Endpoints

```http
GET    /api/v1/migrations
  - List all migrations
  - Query params: ?status=in_progress&from_date=2025-01-01
  - Response: Array of migrations

POST   /api/v1/migrations
  - Schedule new migration
  - Body: { name, runbook_id, migration_date, notes }
  - Response: Created migration with tasks

GET    /api/v1/migrations/{id}
  - Get migration details
  - Response: Migration object with tasks, issues, progress

PUT    /api/v1/migrations/{id}
  - Update migration
  - Body: Partial migration object
  - Response: Updated migration

POST   /api/v1/migrations/{id}/start
  - Start migration (sends notifications)
  - Response: Updated migration with status 'in_progress'

POST   /api/v1/migrations/{id}/complete
  - Mark migration as completed
  - Response: Updated migration

GET    /api/v1/migrations/{id}/dashboard
  - Get dashboard data for migration
  - Response: { progress, stats, issues, upcoming_tasks, recent_activity }

GET    /api/v1/migrations/{id}/timeline
  - Get Gantt chart data
  - Response: Array of tasks with dates and dependencies

GET    /api/v1/migrations/{id}/export
  - Export migration report
  - Query params: ?format=pdf|excel|csv
  - Response: File download
```

#### Task Endpoints

```http
GET    /api/v1/migrations/{migration_id}/tasks
  - List tasks for migration
  - Query params: ?status=pending&timeline=T-1d&owner_id=uuid
  - Response: Array of tasks

GET    /api/v1/tasks/{id}
  - Get task details
  - Response: Task object with history

PUT    /api/v1/tasks/{id}
  - Update task
  - Body: Partial task object
  - Response: Updated task

PATCH  /api/v1/tasks/{id}/status
  - Update task status
  - Body: { status, comment, actual_hours }
  - Response: Updated task

GET    /api/v1/tasks/my-tasks
  - Get tasks assigned to current user
  - Query params: ?status=not_started&overdue=true
  - Response: Array of tasks

POST   /api/v1/tasks/{id}/comment
  - Add comment to task
  - Body: { comment }
  - Response: Created comment
```

#### Issue Endpoints

```http
GET    /api/v1/migrations/{migration_id}/issues
  - List issues for migration
  - Query params: ?status=open&severity=critical
  - Response: Array of issues

POST   /api/v1/issues
  - Create new issue
  - Body: { migration_id, task_id, title, description, type, severity }
  - Response: Created issue

GET    /api/v1/issues/{id}
  - Get issue details
  - Response: Issue object with comments

PUT    /api/v1/issues/{id}
  - Update issue
  - Body: Partial issue object
  - Response: Updated issue

POST   /api/v1/issues/{id}/comments
  - Add comment to issue
  - Body: { comment }
  - Response: Created comment

POST   /api/v1/issues/{id}/resolve
  - Resolve issue
  - Body: { resolution_notes }
  - Response: Updated issue
```

#### Email & Notification Endpoints

```http
GET    /api/v1/email-templates
  - List email templates
  - Response: Array of templates

GET    /api/v1/email-templates/{id}
  - Get email template
  - Response: Template object

PUT    /api/v1/email-templates/{id}
  - Update email template
  - Body: { subject, body_html, body_text }
  - Response: Updated template

POST   /api/v1/email-templates/{id}/preview
  - Preview email with sample data
  - Body: { migration_id }
  - Response: { subject, body_html_rendered }

POST   /api/v1/emails/send
  - Send ad-hoc email
  - Body: { template_id, migration_id, recipients[], variables }
  - Response: { email_log_id, status }

GET    /api/v1/emails/logs
  - List email logs
  - Query params: ?migration_id=uuid&from_date=2025-01-01
  - Response: Array of email logs

GET    /api/v1/notifications
  - Get user notifications
  - Query params: ?is_read=false&limit=20
  - Response: Array of notifications

PATCH  /api/v1/notifications/{id}/read
  - Mark notification as read
  - Response: Updated notification

POST   /api/v1/notifications/read-all
  - Mark all notifications as read
  - Response: { updated_count }
```

#### Dashboard & Analytics Endpoints

```http
GET    /api/v1/dashboard/overview
  - Get system-wide overview
  - Response: { active_migrations, pending_tasks, open_issues, stats }

GET    /api/v1/analytics/team-performance
  - Get team performance metrics
  - Query params: ?from_date=2025-01-01&to_date=2025-03-31
  - Response: Team-level statistics

GET    /api/v1/analytics/migration-history
  - Get historical migration data
  - Query params: ?limit=50
  - Response: Array of completed migrations with metrics
```

#### System Settings Endpoints

```http
GET    /api/v1/settings
  - Get all system settings
  - Response: Key-value pairs

PUT    /api/v1/settings/{key}
  - Update setting
  - Body: { value }
  - Response: Updated setting

GET    /api/v1/settings/holiday-calendar
  - Get configured holidays
  - Response: Array of holiday dates

PUT    /api/v1/settings/holiday-calendar
  - Update holiday calendar
  - Body: { holidays: ['2025-12-25', ...] }
  - Response: Updated calendar
```

### 3.3 API Response Format

**Success Response:**
```json
{
  "success": true,
  "data": { ... },
  "message": "Optional success message",
  "meta": {
    "timestamp": "2025-10-03T10:30:00Z",
    "request_id": "uuid"
  }
}
```

**Error Response:**
```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Human-readable error message",
    "details": { ... },
    "timestamp": "2025-10-03T10:30:00Z",
    "request_id": "uuid"
  }
}
```

**Pagination Response:**
```json
{
  "success": true,
  "data": [ ... ],
  "pagination": {
    "page": 1,
    "per_page": 20,
    "total": 150,
    "total_pages": 8,
    "has_next": true,
    "has_prev": false
  }
}
```

---

## 4. Background Jobs (Celery Tasks)

### 4.1 Scheduled Tasks (Celery Beat)

```python
# Daily Tasks (runs every day at 8:00 AM)
- check_due_tasks_today()
  → Send reminders for tasks due today

# Hourly Tasks
- check_overdue_tasks()
  → Escalate overdue tasks

# Migration-specific triggers
- send_migration_day_emails(migration_id)
  → Send Finance email on T day (scheduled when migration created)

- send_t3_emails(migration_id)
  → Send Finance email on T+3d (scheduled when migration created)

# Cleanup tasks (weekly)
- cleanup_old_notifications()
  → Archive notifications older than 90 days

- cleanup_old_audit_logs()
  → Archive audit logs older than 1 year
```

### 4.2 Async Tasks (Triggered by events)

```python
# Task status change
- on_task_status_change(task_id, old_status, new_status)
  → Send notifications
  → Update migration progress
  → Check if escalation needed

# Issue creation
- on_issue_created(issue_id)
  → Send escalation emails to commanders
  → Create notifications

# Migration start
- on_migration_start(migration_id)
  → Send task assignment emails to all owners
  → Create notifications

# Email sending
- send_email_async(template_id, recipients, context)
  → Render template
  → Send email via SMTP
  → Log email sent
```

---

## 5. Frontend Architecture

### 5.1 Page Structure

```
/                                  → Redirect to /dashboard
/login                             → Jira OAuth login page
/auth/callback                     → OAuth callback handler

/dashboard                         → Main dashboard (role-specific view)

/migrations                        → List all migrations
/migrations/new                    → Schedule new migration
/migrations/:id                    → Migration detail page
/migrations/:id/tasks              → Task list for migration
/migrations/:id/gantt              → Gantt chart view
/migrations/:id/issues             → Issues list

/runbooks                          → Runbook template library
/runbooks/new                      → Create new runbook
/runbooks/:id/edit                 → Edit runbook
/runbooks/upload                   → Upload CSV/Excel

/tasks/my-tasks                    → My assigned tasks
/tasks/:id                         → Task detail page

/issues                            → All issues (commander view)
/issues/:id                        → Issue detail page

/reports                           → Reports dashboard
/reports/team-performance          → Team performance report
/reports/migration-history         → Historical migrations

/settings                          → User settings
/settings/email-templates          → Email template management
/settings/system                   → System settings (admin only)

/notifications                     → Notification center
```

### 5.2 Component Structure

```
src/
├── components/
│   ├── common/
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Select.tsx
│   │   ├── Table.tsx
│   │   ├── Modal.tsx
│   │   ├── Card.tsx
│   │   └── ...
│   ├── layout/
│   │   ├── Header.tsx
│   │   ├── Sidebar.tsx
│   │   ├── NotificationBell.tsx
│   │   └── UserMenu.tsx
│   ├── migrations/
│   │   ├── MigrationList.tsx
│   │   ├── MigrationCard.tsx
│   │   ├── MigrationForm.tsx
│   │   ├── MigrationDashboard.tsx
│   │   └── GanttChart.tsx
│   ├── tasks/
│   │   ├── TaskList.tsx
│   │   ├── TaskCard.tsx
│   │   ├── TaskDetail.tsx
│   │   ├── TaskStatusBadge.tsx
│   │   └── TaskUpdateForm.tsx
│   ├── runbooks/
│   │   ├── RunbookList.tsx
│   │   ├── RunbookForm.tsx
│   │   ├── RunbookUpload.tsx
│   │   └── TaskTemplateBuilder.tsx
│   └── ...
├── pages/
│   ├── Dashboard.tsx
│   ├── Migrations/
│   │   ├── MigrationListPage.tsx
│   │   ├── MigrationDetailPage.tsx
│   │   └── NewMigrationPage.tsx
│   ├── Tasks/
│   │   ├── MyTasksPage.tsx
│   │   └── TaskDetailPage.tsx
│   └── ...
├── hooks/
│   ├── useAuth.ts
│   ├── useMigrations.ts
│   ├── useTasks.ts
│   └── useNotifications.ts
├── api/
│   ├── client.ts (Axios config)
│   ├── auth.ts
│   ├── migrations.ts
│   ├── tasks.ts
│   └── ...
├── store/
│   ├── authStore.ts (Zustand)
│   └── uiStore.ts
├── utils/
│   ├── dateUtils.ts
│   ├── validators.ts
│   └── formatters.ts
└── types/
    ├── migration.ts
    ├── task.ts
    ├── user.ts
    └── ...
```

### 5.3 State Management Strategy

**Server State (React Query):**
- Migrations data
- Tasks data
- Users data
- Notifications
- System settings

**Local UI State (Zustand):**
- Current user auth state
- Sidebar open/closed
- Selected filters
- Modal states
- Toast notifications

**URL State (React Router):**
- Current page
- Filter parameters
- Sort parameters
- Pagination state

---

## 6. Security

### 6.1 Authentication Flow

```
1. User clicks "Login with Jira"
2. Frontend redirects to /api/v1/auth/jira/login
3. Backend redirects to Jira OAuth authorization page
4. User authorizes in Jira
5. Jira redirects to /api/v1/auth/jira/callback?code=xxx
6. Backend exchanges code for Jira access token
7. Backend fetches user info from Jira
8. Backend creates/updates user in database
9. Backend generates JWT token
10. Backend redirects to frontend with JWT in URL fragment
11. Frontend stores JWT in memory + httpOnly cookie (refresh token)
12. Frontend redirects to /dashboard
```

### 6.2 Authorization

**Role Permissions:**

| Feature | Admin | Task Owner | Team Lead | View Only |
|---------|-------|------------|-----------|-----------|
| View Migrations | ✅ | ✅ (assigned) | ✅ (team) | ✅ |
| Create/Edit Migration | ✅ | ❌ | ❌ | ❌ |
| View Tasks | ✅ | ✅ (assigned) | ✅ (team) | ✅ |
| Update Task Status | ✅ | ✅ (own) | ✅ (team) | ❌ |
| Create Runbooks | ✅ | ❌ | ❌ | ❌ |
| Edit Email Templates | ✅ | ❌ | ❌ | ❌ |
| View Issues | ✅ | ✅ | ✅ | ✅ |
| Create Issues | ✅ | ✅ | ✅ | ❌ |
| System Settings | ✅ | ❌ | ❌ | ❌ |

### 6.3 Security Measures

- HTTPS only (TLS 1.3)
- JWT tokens with short expiry (15 minutes access, 7 days refresh)
- SQL injection prevention (SQLAlchemy ORM with parameterized queries)
- XSS prevention (React auto-escaping, Content-Security-Policy headers)
- CSRF protection (SameSite cookies, CSRF tokens)
- Rate limiting (100 requests per minute per user)
- Input validation (Pydantic models on backend, Zod on frontend)
- Audit logging for all data changes
- Role-based access control enforced at API level

---

## 7. Deployment

### 7.1 Docker Compose Setup (Development)

```yaml
version: '3.8'

services:
  db:
    image: postgres:15
    environment:
      POSTGRES_DB: migration_system
      POSTGRES_USER: admin
      POSTGRES_PASSWORD: changeme
    volumes:
      - postgres_data:/var/lib/postgresql/data
    ports:
      - "5432:5432"

  redis:
    image: redis:7-alpine
    ports:
      - "6379:6379"

  backend:
    build: ./backend
    command: uvicorn main:app --host 0.0.0.0 --port 8000 --reload
    volumes:
      - ./backend:/app
    ports:
      - "8000:8000"
    environment:
      DATABASE_URL: postgresql://admin:changeme@db:5432/migration_system
      REDIS_URL: redis://redis:6379/0
      JIRA_CLIENT_ID: ${JIRA_CLIENT_ID}
      JIRA_CLIENT_SECRET: ${JIRA_CLIENT_SECRET}
      JIRA_OAUTH_URL: ${JIRA_OAUTH_URL}
      JWT_SECRET: ${JWT_SECRET}
      SMTP_HOST: ${SMTP_HOST}
      SMTP_PORT: ${SMTP_PORT}
      SMTP_USER: ${SMTP_USER}
      SMTP_PASSWORD: ${SMTP_PASSWORD}
    depends_on:
      - db
      - redis

  celery_worker:
    build: ./backend
    command: celery -A tasks.celery_app worker --loglevel=info
    volumes:
      - ./backend:/app
    environment:
      DATABASE_URL: postgresql://admin:changeme@db:5432/migration_system
      REDIS_URL: redis://redis:6379/0
    depends_on:
      - db
      - redis

  celery_beat:
    build: ./backend
    command: celery -A tasks.celery_app beat --loglevel=info
    volumes:
      - ./backend:/app
    environment:
      DATABASE_URL: postgresql://admin:changeme@db:5432/migration_system
      REDIS_URL: redis://redis:6379/0
    depends_on:
      - db
      - redis

  frontend:
    build: ./frontend
    command: npm run dev
    volumes:
      - ./frontend:/app
      - /app/node_modules
    ports:
      - "5173:5173"
    environment:
      VITE_API_URL: http://localhost:8000

volumes:
  postgres_data:
```

### 7.2 Production Deployment (Cloud)

**Recommended Infrastructure:**
- AWS/Azure/GCP Virtual Machines or Container Service
- Managed PostgreSQL (RDS, Azure Database, Cloud SQL)
- Managed Redis (ElastiCache, Azure Cache, Memorystore)
- Load Balancer for backend
- CDN for frontend static assets
- S3/Blob Storage for file uploads

**CI/CD Pipeline:**
1. Code pushed to GitHub
2. GitHub Actions runs tests
3. Build Docker images
4. Push images to container registry
5. Deploy to staging environment
6. Run integration tests
7. Manual approval gate
8. Deploy to production
9. Run smoke tests

---

## 8. Performance & Scalability

### 8.1 Performance Targets
- Page load: <2 seconds (95th percentile)
- API response: <500ms (95th percentile)
- Database queries: <100ms (95th percentile)
- Email sending: <5 seconds
- Support 50 concurrent users
- Handle 200 tasks per migration
- Support 10 simultaneous active migrations

### 8.2 Optimization Strategies
- Database query optimization (proper indexes)
- Redis caching for frequently accessed data
- Pagination for large lists
- Lazy loading for UI components
- Image optimization and CDN delivery
- Connection pooling for database
- Async background jobs for heavy operations

---

## 9. Monitoring & Logging

### 9.1 Logging
- Application logs: Python logging module
- Access logs: Uvicorn/Nginx logs
- Audit logs: Stored in database
- Log levels: DEBUG, INFO, WARNING, ERROR, CRITICAL
- Log aggregation: Centralized logging service (optional)

### 9.2 Monitoring
- Health check endpoint: `/health`
- Metrics endpoint: `/metrics` (Prometheus format)
- Key metrics:
  - Request rate and latency
  - Error rate
  - Database connection pool usage
  - Celery queue length
  - Email delivery success rate

### 9.3 Alerting
- Email alerts for critical errors
- Slack/Teams integration for system alerts (optional)
- Alert on:
  - System downtime
  - Database connection failures
  - Email delivery failures
  - High error rates

---

## 10. Testing Strategy

### 10.1 Backend Testing
- **Unit Tests:** pytest for individual functions
- **Integration Tests:** Test API endpoints with test database
- **Database Tests:** Test SQLAlchemy models and migrations
- **Email Tests:** Mock SMTP server for email testing
- **Coverage Target:** >80%

### 10.2 Frontend Testing
- **Unit Tests:** Vitest for utility functions and hooks
- **Component Tests:** Vitest + React Testing Library
- **Integration Tests:** Test user flows
- **E2E Tests:** Playwright for critical paths (optional for MVP)
- **Coverage Target:** >70%

### 10.3 Test Automation
- Run tests on every commit (GitHub Actions)
- Block merge if tests fail
- Generate coverage reports
- Run integration tests nightly

---

**Document Version:** 2.0 (Simplified & Focused)  
**Last Updated:** October 3, 2025  
**Target Deployment:** Q1 2026

