# Telecom Migration Task Management System
## UI Wireframes & Screen Designs - MVP

**Version:** 2.0  
**Date:** October 3, 2025  
**Design Principle:** Simple, functional, task-focused

---

## Design System

### Color Palette
```
Primary Colors:
- Blue (#2563EB): Primary actions, links, active states
- Green (#059669): Success, completed tasks
- Yellow (#F59E0B): Warnings, due soon
- Red (#DC2626): Errors, overdue, critical issues
- Gray (#6B7280): Secondary text, borders

Status Colors:
- Not Started: Light Gray (#E5E7EB)
- In Progress: Blue (#3B82F6)
- Completed: Green (#10B981)
- Blocked: Orange (#F97316)
- Failed: Red (#EF4444)

Background Colors:
- Primary BG: White (#FFFFFF)
- Secondary BG: Light Gray (#F9FAFB)
- Hover BG: Very Light Gray (#F3F4F6)
```

### Typography
```
Font Family: Inter (sans-serif)

Headings:
- H1: 24px, Bold (600)
- H2: 20px, Semibold (600)
- H3: 18px, Medium (500)
- H4: 16px, Medium (500)

Body:
- Regular: 14px, Normal (400)
- Small: 12px, Normal (400)

Special:
- Monospace: 14px, JetBrains Mono (for technical data)
```

### Component Sizes
```
Buttons:
- Large: 44px height, 16px padding
- Medium: 36px height, 12px padding
- Small: 28px height, 8px padding

Input Fields:
- Standard: 36px height

Cards:
- Padding: 16px
- Border Radius: 8px
- Shadow: 0 1px 3px rgba(0,0,0,0.1)

Spacing:
- XS: 4px
- SM: 8px
- MD: 16px
- LG: 24px
- XL: 32px
```

---

## Screen Layouts

### 1. Login Page

```
┌──────────────────────────────────────────────────────────┐
│                                                           │
│                    [Company Logo]                         │
│                                                           │
│           Telecom Migration Task Manager                  │
│                                                           │
│         ┌────────────────────────────────┐               │
│         │                                 │               │
│         │  [Jira Icon] Login with Jira   │               │
│         │                                 │               │
│         └────────────────────────────────┘               │
│                                                           │
│         Secure authentication via Jira OAuth              │
│                                                           │
└──────────────────────────────────────────────────────────┘
```

**Elements:**
- Centered layout
- Company logo at top
- Large "Login with Jira" button (blue)
- Brief explanatory text below
- Clean, minimal design

---

### 2. Main Layout Structure

```
┌──────────────────────────────────────────────────────────────────┐
│ [Logo] Migration Manager  [Search]  [🔔3] [👤 John Doe ▼]     │ Header (64px)
├──────────────────────────────────────────────────────────────────┤
│ ┌──────┐                                                         │
│ │Dash  │                                                         │
│ │board │                                                         │
│ ├──────┤                                                         │
│ │Migr  │                                                         │
│ │ation │              Main Content Area                         │
│ │s     │                                                         │
│ ├──────┤                                                         │
│ │Run   │                                                         │
│ │books │                                                         │
│ ├──────┤                                                         │
│ │My    │                                                         │
│ │Tasks │                                                         │
│ ├──────┤                                                         │
│ │Issues│                                                         │
│ ├──────┤                                                         │
│ │Report│                                                         │
│ │s     │                                                         │
│ ├──────┤                                                         │
│ │Setti │                                                         │
│ │ngs   │                                                         │
│ └──────┘                                                         │
│ Sidebar (200px)                                                  │
└──────────────────────────────────────────────────────────────────┘
```

**Header Components:**
- Logo/Brand (left)
- Global search bar (center)
- Notification bell with badge count (right)
- User avatar with dropdown menu (right)

**Sidebar Navigation:**
- Collapsible on mobile
- Icons + text labels
- Active state highlighting
- Role-based menu items

---

### 3. Dashboard (Commander View)

```
┌──────────────────────────────────────────────────────────────────┐
│ Dashboard                                                         │
├──────────────────────────────────────────────────────────────────┤
│                                                                   │
│ ┌───────────────┐ ┌───────────────┐ ┌───────────────┐          │
│ │ Active        │ │ Pending       │ │ Open          │          │
│ │ Migrations    │ │ Tasks         │ │ Issues        │          │
│ │               │ │               │ │               │          │
│ │      3        │ │     24        │ │      2        │          │
│ └───────────────┘ └───────────────┘ └───────────────┘          │
│                                                                   │
│ ┌───────────────────────────────────────────────────────────┐   │
│ │ Recent Migrations                          [View All >]    │   │
│ ├───────────────────────────────────────────────────────────┤   │
│ │                                                             │   │
│ │ ○ Project Alpha Migration        Status: In Progress       │   │
│ │   T: Oct 10, 2025               Progress: ████░░ 75%       │   │
│ │   24/32 tasks completed          Issues: 1 Medium          │   │
│ │                                                             │   │
│ │ ○ Beta System Upgrade            Status: Scheduled         │   │
│ │   T: Oct 15, 2025               Progress: ░░░░░░ 0%        │   │
│ │   0/28 tasks started             Issues: 0                 │   │
│ │                                                             │   │
│ └───────────────────────────────────────────────────────────┘   │
│                                                                   │
│ ┌──────────────────────┐  ┌──────────────────────────────┐     │
│ │ Upcoming Tasks       │  │ Active Issues                 │     │
│ │ (Next 24 Hours)      │  │                               │     │
│ ├──────────────────────┤  ├──────────────────────────────┤     │
│ │                      │  │                               │     │
│ │ ⚠ 5 tasks due today  │  │ 🔴 Database connection timeout│     │
│ │ 📋 3 pending reviews │  │    Severity: High             │     │
│ │                      │  │    Migration: Project Alpha   │     │
│ │ [View Tasks →]       │  │                               │     │
│ │                      │  │ 🟡 Resource allocation delay  │     │
│ │                      │  │    Severity: Medium           │     │
│ │                      │  │    Migration: Beta Upgrade    │     │
│ │                      │  │                               │     │
│ └──────────────────────┘  └──────────────────────────────┘     │
│                                                                   │
└──────────────────────────────────────────────────────────────────┘
```

**Dashboard Components:**
- Summary stat cards (top row)
- Recent migrations list with progress bars
- Upcoming tasks widget
- Active issues widget
- All cards clickable for details
- Real-time updates

---

### 4. Migrations List Page

```
┌──────────────────────────────────────────────────────────────────┐
│ Migrations                              [+ New Migration]         │
├──────────────────────────────────────────────────────────────────┤
│                                                                   │
│ [Search migrations...]  [Status ▼] [Date ▼]         [Calendar]  │
│                                                                   │
│ ┌───────────────────────────────────────────────────────────┐   │
│ │ Project Alpha Migration                              [⋮]   │   │
│ │ Migration Date: Oct 10, 2025 (T)                           │   │
│ │                                                             │   │
│ │ Status: In Progress    Progress: ████████░░ 75%            │   │
│ │ Tasks: 24/32 completed                                      │   │
│ │ Issues: 1 Medium                                            │   │
│ │                                                             │   │
│ │ [View Dashboard] [View Tasks] [Gantt Chart]                │   │
│ └───────────────────────────────────────────────────────────┘   │
│                                                                   │
│ ┌───────────────────────────────────────────────────────────┐   │
│ │ Beta System Upgrade                                  [⋮]   │   │
│ │ Migration Date: Oct 15, 2025 (T)                           │   │
│ │                                                             │   │
│ │ Status: Scheduled      Progress: ░░░░░░░░░░ 0%             │   │
│ │ Tasks: 0/28 started                                         │   │
│ │ Issues: 0                                                   │   │
│ │                                                             │   │
│ │ [Start Migration] [View Tasks] [Edit]                      │   │
│ └───────────────────────────────────────────────────────────┘   │
│                                                                   │
│ ┌───────────────────────────────────────────────────────────┐   │
│ │ Gamma Legacy Replacement                             [⋮]   │   │
│ │ Migration Date: Oct 5, 2025 (T)                            │   │
│ │                                                             │   │
│ │ Status: Completed      Progress: ██████████ 100%           │   │
│ │ Tasks: 45/45 completed                                      │   │
│ │ Issues: 3 (All resolved)                                    │   │
│ │                                                             │   │
│ │ [View Report] [Export]                                      │   │
│ └───────────────────────────────────────────────────────────┘   │
│                                                                   │
│                     Showing 1-10 of 24    [< 1 2 3 4 5 >]        │
└──────────────────────────────────────────────────────────────────┘
```

**List Features:**
- Card-based layout
- Search and filters at top
- Status badges with colors
- Progress bars
- Quick action buttons
- Menu (⋮) for more options
- Pagination

---

### 5. Migration Detail / Dashboard

```
┌──────────────────────────────────────────────────────────────────┐
│ ← Back to Migrations                                              │
│                                                                   │
│ Project Alpha Migration                           [Start] [Edit] │
│ Migration Date: Thursday, October 10, 2025                       │
│ Status: 🟢 In Progress                                            │
├──────────────────────────────────────────────────────────────────┤
│ [Dashboard] [Tasks] [Gantt] [Issues] [Reports]         Active Tab│
├──────────────────────────────────────────────────────────────────┤
│                                                                   │
│ ┌─────────────────────────────────────────────────────────┐     │
│ │ Overall Progress                                         │     │
│ │                                                          │     │
│ │ ████████████████░░░░░░░░░░ 75% (24/32 tasks)            │     │
│ │                                                          │     │
│ └─────────────────────────────────────────────────────────┘     │
│                                                                   │
│ ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐   │
│ │Not Start│ │In Progr │ │Complete │ │Blocked  │ │Failed   │   │
│ │    3    │ │    5    │ │   24    │ │    0    │ │    0    │   │
│ └─────────┘ └─────────┘ └─────────┘ └─────────┘ └─────────┘   │
│                                                                   │
│ ┌───────────────────────────────────────────────────────────┐   │
│ │ Tasks by Timeline                                          │   │
│ ├───────────────────────────────────────────────────────────┤   │
│ │                                                             │   │
│ │ T-3d (Oct 7) ✓ All completed (8/8)                         │   │
│ │ T-2d (Oct 8) ✓ All completed (6/6)                         │   │
│ │ T-1d (Oct 9) ⚠ 4/5 completed                               │   │
│ │ T   (Oct 10) ⏳ 3/8 in progress                             │   │
│ │ T+1d (Oct 11) ○ 0/3 not started                            │   │
│ │ T+2d (Oct 14) ○ 0/2 not started                            │   │
│ │                                                             │   │
│ └───────────────────────────────────────────────────────────┘   │
│                                                                   │
│ ┌──────────────────────────────────────────────────────────┐    │
│ │ Active Issues (1)                          [View All →]   │    │
│ ├──────────────────────────────────────────────────────────┤    │
│ │                                                            │    │
│ │ 🟡 #42 Database connection timeout                         │    │
│ │    Severity: Medium | Status: In Progress                 │    │
│ │    Assigned: Jane Smith                                    │    │
│ │                                                            │    │
│ └──────────────────────────────────────────────────────────┘    │
│                                                                   │
│ ┌──────────────────────────────────────────────────────────┐    │
│ │ Recent Activity                                           │    │
│ ├──────────────────────────────────────────────────────────┤    │
│ │                                                            │    │
│ │ 10:30 AM - John Doe completed "Data backup verification"  │    │
│ │ 09:15 AM - Jane Smith started "Schema migration"          │    │
│ │ 08:45 AM - Mike Johnson reported Issue #42                │    │
│ │                                                            │    │
│ └──────────────────────────────────────────────────────────┘    │
│                                                                   │
└──────────────────────────────────────────────────────────────────┘
```

**Dashboard Features:**
- Overall progress visualization
- Status breakdown cards
- Timeline-based task grouping
- Issues summary
- Activity feed
- Tab navigation for different views

---

### 6. Tasks Tab View

```
┌──────────────────────────────────────────────────────────────────┐
│ Project Alpha Migration                                           │
│ [Dashboard] [Tasks] [Gantt] [Issues] [Reports]                   │
├──────────────────────────────────────────────────────────────────┤
│                                                                   │
│ [Search tasks...] [Status ▼] [Owner ▼] [Timeline ▼] [Priority ▼]│
│                                                                   │
│ ╔════════════════════════════════════════════════════════════╗  │
│ ║ T-1d Tasks (Oct 9, 2025)                            4/5 ✓  ║  │
│ ╠════════════════════════════════════════════════════════════╣  │
│ ║                                                             ║  │
│ ║ ✅ Prepare migration scripts                               ║  │
│ ║    Owner: John Doe | Completed at 2:30 PM                  ║  │
│ ║                                                             ║  │
│ ║ ✅ Backup production database                              ║  │
│ ║    Owner: Jane Smith | Completed at 3:15 PM                ║  │
│ ║                                                             ║  │
│ ║ ✅ Notify stakeholders                                     ║  │
│ ║    Owner: Mike Johnson | Completed at 4:00 PM              ║  │
│ ║                                                             ║  │
│ ║ ✅ Set up monitoring alerts                                ║  │
│ ║    Owner: Sarah Lee | Completed at 5:00 PM                 ║  │
│ ║                                                             ║  │
│ ║ 🔵 Final pre-migration review                              ║  │
│ ║    Owner: Mike Johnson | Due: Oct 9, 11:59 PM | In Progress║  │
│ ║    [View Details →]                                         ║  │
│ ║                                                             ║  │
│ ╚════════════════════════════════════════════════════════════╝  │
│                                                                   │
│ ╔════════════════════════════════════════════════════════════╗  │
│ ║ T Tasks (Oct 10, 2025 - Today)                      3/8 ⏳ ║  │
│ ╠════════════════════════════════════════════════════════════╣  │
│ ║                                                             ║  │
│ ║ 🔵 Execute schema migration                                ║  │
│ ║    Owner: Jane Smith | Due: 9:00 AM | In Progress          ║  │
│ ║    Dependencies: 1 prerequisite completed ✓                ║  │
│ ║    [View Details →]                                         ║  │
│ ║                                                             ║  │
│ ║ ⚪ Migrate subscriber data (Batch 1)                       ║  │
│ ║    Owner: John Doe | Due: 10:00 AM | Not Started           ║  │
│ ║    🔒 Blocked by: Execute schema migration                 ║  │
│ ║    [View Details →]                                         ║  │
│ ║                                                             ║  │
│ ║ ⚪ Validate data integrity                                 ║  │
│ ║    Owner: Sarah Lee | Due: 11:00 AM | Not Started          ║  │
│ ║    🔒 Blocked by 2 prerequisites                           ║  │
│ ║    [View Details →]                                         ║  │
│ ║                                                             ║  │
│ ╚════════════════════════════════════════════════════════════╝  │
│                                                                   │
└──────────────────────────────────────────────────────────────────┘
```

**Task List Features:**
- Grouped by timeline
- Collapsible sections
- Status icons (✅ Complete, 🔵 In Progress, ⚪ Not Started, 🟡 Blocked, 🔴 Failed)
- Owner and due date info
- Dependency indicators
- Hover for more info
- Click to view details

---

### 7. Task Detail Page

```
┌──────────────────────────────────────────────────────────────────┐
│ ← Back to Tasks                                                   │
│                                                                   │
│ Execute Schema Migration                    [Report Issue]        │
│ Status: 🔵 In Progress             Priority: 🔴 High              │
├──────────────────────────────────────────────────────────────────┤
│                                                                   │
│ ┌─────────────────────────────────────────────────────────┐     │
│ │ Task Information                                         │     │
│ ├─────────────────────────────────────────────────────────┤     │
│ │                                                          │     │
│ │ Migration: Project Alpha Migration                      │     │
│ │ Timeline: T (Oct 10, 2025)                              │     │
│ │ Due Date: Oct 10, 2025 at 9:00 AM                       │     │
│ │ Assigned To: 👤 Jane Smith (jane@company.com)           │     │
│ │ Team: Database Team                                      │     │
│ │ Estimated Time: 2 hours                                  │     │
│ │ Actual Time: 1.5 hours (so far)                         │     │
│ │                                                          │     │
│ └─────────────────────────────────────────────────────────┘     │
│                                                                   │
│ ┌─────────────────────────────────────────────────────────┐     │
│ │ Description                                              │     │
│ ├─────────────────────────────────────────────────────────┤     │
│ │                                                          │     │
│ │ Execute the prepared schema migration scripts on the    │     │
│ │ production database. This includes:                      │     │
│ │ - Adding new subscriber fields                           │     │
│ │ - Creating indexes for performance                       │     │
│ │ - Updating stored procedures                             │     │
│ │                                                          │     │
│ │ Ensure database backup is verified before proceeding.   │     │
│ │                                                          │     │
│ └─────────────────────────────────────────────────────────┘     │
│                                                                   │
│ ┌─────────────────────────────────────────────────────────┐     │
│ │ Dependencies                                             │     │
│ ├─────────────────────────────────────────────────────────┤     │
│ │                                                          │     │
│ │ ✅ Backup production database (Completed 3:15 PM)       │     │
│ │ ✅ Prepare migration scripts (Completed 2:30 PM)        │     │
│ │                                                          │     │
│ └─────────────────────────────────────────────────────────┘     │
│                                                                   │
│ ┌─────────────────────────────────────────────────────────┐     │
│ │ Update Status                                            │     │
│ ├─────────────────────────────────────────────────────────┤     │
│ │                                                          │     │
│ │ Current Status: In Progress                             │     │
│ │                                                          │     │
│ │ Change to: [Not Started ▼]                              │     │
│ │                                                          │     │
│ │ Actual hours spent: [____] hours                        │     │
│ │                                                          │     │
│ │ Notes/Comments:                                          │     │
│ │ ┌─────────────────────────────────────────────────┐    │     │
│ │ │                                                  │    │     │
│ │ │                                                  │    │     │
│ │ └─────────────────────────────────────────────────┘    │     │
│ │                                                          │     │
│ │                          [Cancel] [Update Status]        │     │
│ │                                                          │     │
│ └─────────────────────────────────────────────────────────┘     │
│                                                                   │
│ ┌─────────────────────────────────────────────────────────┐     │
│ │ Status History                                           │     │
│ ├─────────────────────────────────────────────────────────┤     │
│ │                                                          │     │
│ │ ● Oct 10, 8:30 AM - Changed to In Progress by Jane Smith│     │
│ │   "Starting schema migration now"                        │     │
│ │                                                          │     │
│ │ ● Oct 9, 2:00 PM - Created by System                    │     │
│ │   Status: Not Started                                    │     │
│ │                                                          │     │
│ └─────────────────────────────────────────────────────────┘     │
│                                                                   │
└──────────────────────────────────────────────────────────────────┘
```

**Task Detail Features:**
- Complete task information
- Dependency status
- Status update form
- Status history timeline
- Owner contact info
- Estimated vs actual time tracking
- Report Issue button

---

### 8. My Tasks Page (Task Owner View)

```
┌──────────────────────────────────────────────────────────────────┐
│ My Tasks                                          [Filter ▼]      │
├──────────────────────────────────────────────────────────────────┤
│                                                                   │
│ ┌─────┐ ┌─────┐ ┌─────┐ ┌─────┐ ┌─────┐                         │
│ │ All │ │ Due │ │ In  │ │Block│ │Compl│                         │
│ │ 12  │ │Today│ │Prog │ │ ed  │ │ ete │                         │
│ │     │ │  3  │ │  2  │ │  0  │ │  7  │                         │
│ └─────┘ └─────┘ └─────┘ └─────┘ └─────┘                         │
│                                                                   │
│ ┌───────────────────────────────────────────────────────────┐   │
│ │ ⚠ OVERDUE                                                  │   │
│ ├───────────────────────────────────────────────────────────┤   │
│ │                                                             │   │
│ │ 🔴 Final pre-migration review                              │   │
│ │    Migration: Project Alpha | Due: Oct 9, 11:59 PM        │   │
│ │    Status: In Progress | Priority: High                    │   │
│ │    [Update Status] [View Details]                          │   │
│ │                                                             │   │
│ └───────────────────────────────────────────────────────────┘   │
│                                                                   │
│ ┌───────────────────────────────────────────────────────────┐   │
│ │ 📅 DUE TODAY (Oct 10)                                      │   │
│ ├───────────────────────────────────────────────────────────┤   │
│ │                                                             │   │
│ │ 🔵 Execute schema migration                                │   │
│ │    Migration: Project Alpha | Due: 9:00 AM                 │   │
│ │    Status: In Progress | Priority: High                    │   │
│ │    Dependencies: All completed ✓                           │   │
│ │    [Update Status] [View Details]                          │   │
│ │                                                             │   │
│ │ ⚪ Migrate subscriber data (Batch 1)                       │   │
│ │    Migration: Project Alpha | Due: 10:00 AM                │   │
│ │    Status: Not Started | Priority: High                    │   │
│ │    🔒 Waiting for: Execute schema migration                │   │
│ │    [View Details]                                           │   │
│ │                                                             │   │
│ └───────────────────────────────────────────────────────────┘   │
│                                                                   │
│ ┌───────────────────────────────────────────────────────────┐   │
│ │ 📆 UPCOMING                                                 │   │
│ ├───────────────────────────────────────────────────────────┤   │
│ │                                                             │   │
│ │ ⚪ Post-migration data validation                          │   │
│ │    Migration: Project Alpha | Due: Oct 11, 10:00 AM       │   │
│ │    Status: Not Started | Priority: Medium                  │   │
│ │    [View Details]                                           │   │
│ │                                                             │   │
│ │ ⚪ Generate migration report                               │   │
│ │    Migration: Beta Upgrade | Due: Oct 15, 2:00 PM         │   │
│ │    Status: Not Started | Priority: Low                     │   │
│ │    [View Details]                                           │   │
│ │                                                             │   │
│ └───────────────────────────────────────────────────────────┘   │
│                                                                   │
└──────────────────────────────────────────────────────────────────┘
```

**My Tasks Features:**
- Quick filter tabs
- Grouped by urgency (Overdue, Due Today, Upcoming)
- Clear status indicators
- Quick action buttons
- Dependency visibility
- Optimized for task owner workflow

---

### 9. Gantt Chart View

```
┌──────────────────────────────────────────────────────────────────┐
│ Project Alpha Migration - Gantt Chart                             │
│ [Dashboard] [Tasks] [Gantt] [Issues] [Reports]                   │
├──────────────────────────────────────────────────────────────────┤
│                                                                   │
│ [⊟ Zoom] [Status ▼] [Team ▼] [Export Image]                     │
│                                                                   │
│ ┌────────────────────────────────────────────────────────────┐  │
│ │                    Oct 7  Oct 8  Oct 9  |Oct 10| Oct 11    │  │
│ │                   ─────────────────────────────────────────│  │
│ │ T-3d                                                        │  │
│ │ Prepare scripts   ████ ✓                                   │  │
│ │ Review checklist  ████ ✓                                   │  │
│ │                                                             │  │
│ │ T-2d                                                        │  │
│ │ Backup database          ████ ✓                            │  │
│ │ Notify teams             ████ ✓                            │  │
│ │                                                             │  │
│ │ T-1d                                                        │  │
│ │ Final review                      ████                     │  │
│ │ Setup monitoring                  ████ ✓                   │  │
│ │                      ┌───────────────┘                     │  │
│ │ T (Today)            │                                      │  │
│ │ Schema migration     └──────► ████                         │  │
│ │ Data migration              ┌───► ████                     │  │
│ │ Validation                        ┌──► ░░░░               │  │
│ │                                                             │  │
│ │ T+1d                                                        │  │
│ │ Post checks                              ░░░░               │  │
│ │ Report                                   ░░░░               │  │
│ │                                                             │  │
│ └────────────────────────────────────────────────────────────┘  │
│                                                                   │
│ Legend:                                                           │
│ ████ Completed  ████ In Progress  ░░░░ Not Started  ──► Depends │
│                                                                   │
└──────────────────────────────────────────────────────────────────┘
```

**Gantt Features:**
- Timeline visualization
- Dependency arrows
- Color-coded bars
- Today marker
- Zoom controls
- Export capability
- Interactive (click task for details)

---

### 10. Issues Page

```
┌──────────────────────────────────────────────────────────────────┐
│ Issues                                         [+ Report Issue]   │
├──────────────────────────────────────────────────────────────────┤
│                                                                   │
│ [Search...] [Status ▼] [Severity ▼] [Migration ▼]               │
│                                                                   │
│ ┌───────────────────────────────────────────────────────────┐   │
│ │ 🔴 #45 Production database connection timeout              │   │
│ │                                                             │   │
│ │ Severity: Critical | Status: Open | Assigned: Unassigned   │   │
│ │ Migration: Project Alpha | Reported by: Mike Johnson       │   │
│ │ Created: Oct 10, 8:45 AM                                   │   │
│ │                                                             │   │
│ │ The database migration script is timing out after 30       │   │
│ │ seconds. Need to increase timeout or optimize query...     │   │
│ │                                                             │   │
│ │ Related Tasks: Execute schema migration                    │   │
│ │                                                             │   │
│ │ [Assign to Me] [View Details] [Add Comment]                │   │
│ └───────────────────────────────────────────────────────────┘   │
│                                                                   │
│ ┌───────────────────────────────────────────────────────────┐   │
│ │ 🟡 #42 Resource allocation delay                           │   │
│ │                                                             │   │
│ │ Severity: Medium | Status: In Progress | Assigned: Jane    │   │
│ │ Migration: Beta Upgrade | Reported by: Sarah Lee           │   │
│ │ Created: Oct 9, 2:15 PM                                    │   │
│ │                                                             │   │
│ │ Two team members are on leave next week, may need to...    │   │
│ │                                                             │   │
│ │ Related Tasks: 3 tasks in Beta Upgrade                     │   │
│ │                                                             │   │
│ │ [View Details] [Add Comment]                                │   │
│ └───────────────────────────────────────────────────────────┘   │
│                                                                   │
│ ┌───────────────────────────────────────────────────────────┐   │
│ │ ✅ #38 Network latency affecting file transfers           │   │
│ │                                                             │   │
│ │ Severity: High | Status: Resolved | Assigned: John Doe     │   │
│ │ Migration: Gamma Replacement | Reported by: Mike Johnson   │   │
│ │ Created: Oct 5, 10:00 AM | Resolved: Oct 6, 3:30 PM       │   │
│ │                                                             │   │
│ │ [View Details]                                              │   │
│ └───────────────────────────────────────────────────────────┘   │
│                                                                   │
└──────────────────────────────────────────────────────────────────┘
```

**Issues Features:**
- Severity color coding
- Status badges
- Search and filters
- Quick actions
- Related tasks linking
- Assignment capability
- Expandable cards

---

### 11. Runbook Template Library

```
┌──────────────────────────────────────────────────────────────────┐
│ Runbook Templates                    [+ Create New] [📤 Upload]  │
├──────────────────────────────────────────────────────────────────┤
│                                                                   │
│ [Search templates...] [Sort by ▼]                                │
│                                                                   │
│ ┌───────────────────────────────────────────────────────────┐   │
│ │ ⭐ Standard Migration Runbook (Default)            [⋮]    │   │
│ │                                                             │   │
│ │ 32 tasks | 5 teams involved                                │   │
│ │ Created: Aug 15, 2025 | Last used: Oct 5, 2025            │   │
│ │                                                             │   │
│ │ Timeline: T-3d through T+3d                                │   │
│ │                                                             │   │
│ │ Comprehensive runbook covering pre-migration preparation,  │   │
│ │ execution, and post-migration validation...                │   │
│ │                                                             │   │
│ │ [View Tasks] [Edit] [Clone] [Use for Migration]           │   │
│ └───────────────────────────────────────────────────────────┘   │
│                                                                   │
│ ┌───────────────────────────────────────────────────────────┐   │
│ │ Database-Only Migration                            [⋮]    │   │
│ │                                                             │   │
│ │ 18 tasks | 2 teams involved                                │   │
│ │ Created: Sep 20, 2025 | Last used: Never                  │   │
│ │                                                             │   │
│ │ Timeline: T-2d through T+1d                                │   │
│ │                                                             │   │
│ │ Simplified runbook for database schema migrations only...  │   │
│ │                                                             │   │
│ │ [View Tasks] [Edit] [Clone] [Use for Migration]           │   │
│ └───────────────────────────────────────────────────────────┘   │
│                                                                   │
│ ┌───────────────────────────────────────────────────────────┐   │
│ │ Emergency Rollback Procedure                       [⋮]    │   │
│ │                                                             │   │
│ │ 12 tasks | 4 teams involved                                │   │
│ │ Created: Jul 10, 2025 | Last used: Aug 22, 2025           │   │
│ │                                                             │   │
│ │ Timeline: Immediate (no T markers)                         │   │
│ │                                                             │   │
│ │ Emergency runbook for failed migration rollback...         │   │
│ │                                                             │   │
│ │ [View Tasks] [Edit] [Clone] [Archive]                     │   │
│ └───────────────────────────────────────────────────────────┘   │
│                                                                   │
└──────────────────────────────────────────────────────────────────┘
```

**Runbook Library Features:**
- Card-based layout
- Star for default template
- Task count and team info
- Usage statistics
- Quick action buttons
- Clone functionality
- Direct migration scheduling

---

### 12. Email Template Editor

```
┌──────────────────────────────────────────────────────────────────┐
│ Settings › Email Templates                                        │
├──────────────────────────────────────────────────────────────────┤
│                                                                   │
│ ┌────────────────┐ ┌──────────────────────────────────────┐     │
│ │ Templates      │ │ Finance Team - Migration Day (T)      │     │
│ ├────────────────┤ ├──────────────────────────────────────┤     │
│ │ • Finance T    │ │                                        │     │
│ │ • Finance T+3  │ │ Subject:                               │     │
│ │ • Task Assign  │ │ ┌────────────────────────────────┐    │     │
│ │ • Task Remind  │ │ │{{migration_name}} - Status     │    │     │
│ │ • Escalation   │ │ └────────────────────────────────┘    │     │
│ └────────────────┘ │                                        │     │
│                     │ Body:                                  │     │
│                     │ ┌────────────────────────────────────┐│     │
│                     │ │                                     ││     │
│                     │ │ Hello Finance Team,                 ││     │
│                     │ │                                     ││     │
│                     │ │ Migration {{migration_name}} is     ││     │
│                     │ │ scheduled for today ({{date}}).     ││     │
│                     │ │                                     ││     │
│                     │ │ Current Status:                     ││     │
│                     │ │ - Total Tasks: {{total_tasks}}      ││     │
│                     │ │ - Completed: {{completed_tasks}}    ││     │
│                     │ │ - In Progress: {{in_progress}}      ││     │
│                     │ │                                     ││     │
│                     │ │ View live dashboard:                ││     │
│                     │ │ {{dashboard_link}}                  ││     │
│                     │ │                                     ││     │
│                     │ │ Regards,                            ││     │
│                     │ │ Migration System                    ││     │
│                     │ │                                     ││     │
│                     │ └────────────────────────────────────┘│     │
│                     │                                        │     │
│                     │ Available Variables:                   │     │
│                     │ • {{migration_name}}                   │     │
│                     │ • {{date}}                             │     │
│                     │ • {{total_tasks}}                      │     │
│                     │ • {{completed_tasks}}                  │     │
│                     │ • {{dashboard_link}}                   │     │
│                     │                                        │     │
│                     │ [Preview] [Test Email] [Reset] [Save] │     │
│                     └──────────────────────────────────────┘     │
│                                                                   │
└──────────────────────────────────────────────────────────────────┘
```

**Template Editor Features:**
- List of all templates
- Subject and body editing
- Variable insertion helpers
- Live preview
- Test email sending
- Reset to default
- Save functionality

---

### 13. Notification Dropdown

```
┌────────────────────────────────────────────────┐
│ Notifications                   Mark All Read  │
├────────────────────────────────────────────────┤
│                                                 │
│ 🔴 Critical Issue Reported                     │
│ Issue #45: Database connection timeout         │
│ 5 minutes ago                                  │
│ ───────────────────────────────────────────── │
│                                                 │
│ ✅ Task Completed                              │
│ John Doe completed "Data backup verification"  │
│ 1 hour ago                                     │
│ ───────────────────────────────────────────── │
│                                                 │
│ ⚠ Task Due Reminder                           │
│ Your task "Final review" is due today          │
│ 2 hours ago                                    │
│ ───────────────────────────────────────────── │
│                                                 │
│ 📧 Email Sent                                  │
│ Finance team email sent successfully           │
│ 3 hours ago                                    │
│ ───────────────────────────────────────────── │
│                                                 │
│                             View All →         │
└────────────────────────────────────────────────┘
```

**Notification Features:**
- Unread count badge
- Icon-based categorization
- Timestamp
- Quick preview
- Click to navigate
- Mark all read
- View all link

---

## Mobile Responsive Design

### Mobile Header (Collapsed)
```
┌────────────────────────────────────┐
│ ☰  Migration Manager  🔔3 👤      │
└────────────────────────────────────┘
```

### Mobile Navigation (Expanded)
```
┌────────────────────────────────────┐
│ × Migration Manager                │
├────────────────────────────────────┤
│ 🏠 Dashboard                       │
│ 📋 Migrations                      │
│ 📁 Runbooks                        │
│ ✓  My Tasks                        │
│ ⚠  Issues                          │
│ 📊 Reports                         │
│ ⚙  Settings                        │
├────────────────────────────────────┤
│ 👤 John Doe                        │
│ 🚪 Logout                          │
└────────────────────────────────────┘
```

### Mobile Task Card (Simplified)
```
┌────────────────────────────────────┐
│ Execute Schema Migration      [⋮] │
│                                    │
│ Status: 🔵 In Progress             │
│ Due: Oct 10, 9:00 AM               │
│ Owner: Jane Smith                  │
│                                    │
│ [Update Status] [View Details]    │
└────────────────────────────────────┘
```

**Mobile Optimizations:**
- Hamburger menu
- Stacked layout
- Larger touch targets (44px minimum)
- Simplified cards
- Swipe gestures for actions
- Bottom navigation bar (optional)
- Pull-to-refresh

---

## Accessibility Features

### Keyboard Navigation
- Tab through all interactive elements
- Enter/Space to activate buttons
- Escape to close modals
- Arrow keys for dropdown navigation

### Screen Reader Support
- Semantic HTML (header, nav, main, section, article)
- ARIA labels for icons
- Skip to main content link
- Form field labels
- Status announcements

### Visual Accessibility
- Minimum 4.5:1 contrast ratio
- Focus indicators (2px blue outline)
- Text resizing support (up to 200%)
- No color-only information
- Icon + text for status indicators

---

**Document Version:** 2.0  
**Last Updated:** October 3, 2025  
**Design Tool:** Text-based wireframes (can be converted to Figma/Sketch)  
**Next Steps:** Create interactive prototypes, conduct user testing

