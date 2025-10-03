# Telecom Migration Task Management System
## Detailed User Stories - MVP

**Version:** 2.0  
**Date:** October 3, 2025

---

## Story Format

Each story follows this structure:
- **Title:** Brief description
- **As a:** User role
- **I want to:** Action/feature
- **So that:** Business value/goal
- **Acceptance Criteria:** Specific, testable requirements
- **Priority:** High/Medium/Low
- **Estimate:** Story points or hours

---

## Epic 1: Authentication & User Management

### US-1.1: Jira OAuth Login
**As a** system user  
**I want to** log in using my Jira credentials  
**So that** I don't need to remember another username/password

**Acceptance Criteria:**
- [ ] Login page displays "Login with Jira" button
- [ ] Clicking button redirects to Jira OAuth page
- [ ] After Jira authorization, user is redirected back to application
- [ ] User profile information is fetched from Jira (name, email, avatar)
- [ ] JWT token is generated and stored securely
- [ ] User is redirected to role-appropriate dashboard
- [ ] Failed authentication shows clear error message

**Priority:** High  
**Estimate:** 8 hours

---

### US-1.2: Role-Based Access Control
**As an** admin  
**I want to** assign roles to users  
**So that** users have appropriate access levels

**Acceptance Criteria:**
- [ ] Admin can view list of all users
- [ ] Admin can assign role: Admin, Task Owner, Team Lead, View Only
- [ ] Role changes take effect immediately
- [ ] Users see only features they have permission to access
- [ ] Unauthorized API requests return 403 Forbidden
- [ ] User's role is displayed in header

**Priority:** High  
**Estimate:** 6 hours

---

### US-1.3: User Profile
**As a** logged-in user  
**I want to** view and update my profile  
**So that** my information is current

**Acceptance Criteria:**
- [ ] User can click avatar to open profile menu
- [ ] Profile page shows: Name, Email, Avatar, Role, Last Login
- [ ] User can update preferences (theme, notifications)
- [ ] User can logout from profile menu
- [ ] Changes are saved immediately
- [ ] Profile syncs with Jira periodically

**Priority:** Medium  
**Estimate:** 4 hours

---

## Epic 2: Runbook Template Management

### US-2.1: Upload CSV Runbook
**As a** migration commander  
**I want to** upload a CSV file with migration tasks  
**So that** I can quickly create a runbook without manual entry

**Acceptance Criteria:**
- [ ] Upload page has drag-and-drop zone for CSV/Excel files
- [ ] System validates file format (must have required columns)
- [ ] Preview table shows parsed data before saving
- [ ] Validation errors are highlighted in red
- [ ] User can fix errors and re-upload
- [ ] Successfully validated data can be saved as template
- [ ] Template is added to runbook library
- [ ] Confirmation message shown after save

**Priority:** High  
**Estimate:** 12 hours

**CSV Format Expected:**
```csv
Task Name, Description, Owner Email, Timeline, Team, Priority, Estimated Hours, Dependencies
```

---

### US-2.2: Create Runbook Manually
**As a** migration commander  
**I want to** create a runbook from scratch  
**So that** I can build custom migration plans

**Acceptance Criteria:**
- [ ] Form to create new runbook with name and description
- [ ] "Add Task" button opens task creation form
- [ ] Task form includes: Name, Description, Owner, Timeline, Team, Priority, Hours, Dependencies
- [ ] Owner field is searchable dropdown of Jira users
- [ ] Timeline dropdown: T-3d, T-2d, T-1d, T, T+1d, T+2d, T+3d, Custom
- [ ] Dependencies dropdown shows other tasks in runbook
- [ ] Tasks can be reordered by drag-and-drop
- [ ] Save button creates runbook template
- [ ] Validation prevents saving incomplete tasks

**Priority:** High  
**Estimate:** 16 hours

---

### US-2.3: Edit Existing Runbook
**As a** migration commander  
**I want to** edit an existing runbook template  
**So that** I can improve it based on lessons learned

**Acceptance Criteria:**
- [ ] Runbook library shows all templates with edit button
- [ ] Clicking edit opens runbook in edit mode
- [ ] Can add new tasks
- [ ] Can edit existing tasks
- [ ] Can delete tasks (with confirmation)
- [ ] Can reorder tasks
- [ ] Changes are saved with version increment
- [ ] Change history is logged with timestamp and user

**Priority:** High  
**Estimate:** 10 hours

---

### US-2.4: Clone Runbook Template
**As a** migration commander  
**I want to** clone an existing runbook  
**So that** I can create variations without starting from scratch

**Acceptance Criteria:**
- [ ] Runbook list has "Clone" button on each template
- [ ] Clicking clone prompts for new name
- [ ] New runbook created with all tasks copied
- [ ] User is redirected to edit page for new runbook
- [ ] Original runbook remains unchanged

**Priority:** Medium  
**Estimate:** 4 hours

---

### US-2.5: Runbook Template Library
**As a** migration commander  
**I want to** browse all runbook templates  
**So that** I can find the right template for my migration

**Acceptance Criteria:**
- [ ] Library shows all templates in card or table view
- [ ] Each template shows: Name, Description, Task Count, Created Date, Last Used
- [ ] Search box filters templates by name/description
- [ ] Sort by: Name, Date Created, Last Used
- [ ] Mark template as "Default" (star icon)
- [ ] Archive/delete templates no longer needed
- [ ] Deleted templates don't appear in library but remain in database

**Priority:** Medium  
**Estimate:** 8 hours

---

## Epic 3: Migration Scheduling

### US-3.1: Schedule New Migration
**As a** migration commander  
**I want to** schedule a migration by selecting a template and date  
**So that** all tasks are automatically scheduled

**Acceptance Criteria:**
- [ ] "New Migration" button opens scheduling form
- [ ] Form fields: Migration Name, Runbook Template (dropdown), Migration Date (T)
- [ ] Date picker only allows weekdays (Mon-Fri)
- [ ] Preview shows all tasks with calculated due dates
- [ ] Tasks are sorted by timeline (T-3d, T-2d, etc.)
- [ ] Can adjust individual task dates if needed
- [ ] Validation prevents scheduling on holidays (configurable)
- [ ] Save button creates migration with "Scheduled" status
- [ ] Confirmation message with link to migration detail page

**Priority:** High  
**Estimate:** 12 hours

---

### US-3.2: Migration Calendar View
**As a** migration commander  
**I want to** see a calendar of scheduled migrations  
**So that** I can avoid conflicts and plan ahead

**Acceptance Criteria:**
- [ ] Calendar shows month view by default
- [ ] Migrations displayed as colored blocks on migration date
- [ ] Color coding: Blue (Scheduled), Green (In Progress), Gray (Completed)
- [ ] Clicking migration opens detail page
- [ ] Filter by status
- [ ] Navigate between months
- [ ] Today is highlighted
- [ ] Warning if multiple migrations scheduled on same day

**Priority:** Medium  
**Estimate:** 10 hours

---

### US-3.3: Start Migration
**As a** migration commander  
**I want to** manually start a migration  
**So that** task owners receive their assignments

**Acceptance Criteria:**
- [ ] Migration detail page shows "Start Migration" button (if status = Scheduled)
- [ ] Clicking button shows confirmation dialog
- [ ] Confirmation explains that emails will be sent to all task owners
- [ ] After confirmation, migration status changes to "In Progress"
- [ ] Background job sends email to each task owner with their assigned tasks
- [ ] In-app notifications created for all task owners
- [ ] Start time and user are logged
- [ ] Success message shown

**Priority:** High  
**Estimate:** 8 hours

---

## Epic 4: Task Management

### US-4.1: View My Tasks
**As a** task owner  
**I want to** see a list of all my assigned tasks  
**So that** I know what work I need to do

**Acceptance Criteria:**
- [ ] "My Tasks" page lists all tasks assigned to current user
- [ ] Tasks grouped by migration
- [ ] Each task shows: Name, Status, Due Date, Priority, Migration Name
- [ ] Color coding: Red (Overdue), Yellow (Due Today), Green (Completed), Gray (Upcoming)
- [ ] Filter by: Status, Migration, Priority
- [ ] Sort by: Due Date, Priority, Migration
- [ ] Search by task name
- [ ] Badge shows count of pending tasks
- [ ] Clicking task opens detail page

**Priority:** High  
**Estimate:** 10 hours

---

### US-4.2: Update Task Status
**As a** task owner  
**I want to** update my task status  
**So that** the commander knows my progress

**Acceptance Criteria:**
- [ ] Task detail page shows current status prominently
- [ ] Status dropdown: Not Started, In Progress, Completed, Blocked, Failed
- [ ] Selecting new status opens confirmation form
- [ ] Form includes: Comment field (required for Blocked/Failed)
- [ ] If marking Completed, prompt for actual hours spent
- [ ] If marking Blocked, must select blocking reason
- [ ] If marking Failed, must describe issue (auto-creates escalation)
- [ ] Save button updates status
- [ ] Status change is timestamped and logged
- [ ] Notifications sent to commander and team lead
- [ ] Success message shown

**Priority:** High  
**Estimate:** 12 hours

---

### US-4.3: View Task Details
**As a** task owner  
**I want to** see full details of a task  
**So that** I know exactly what needs to be done

**Acceptance Criteria:**
- [ ] Task page shows: Name, Description, Due Date, Timeline, Status, Priority
- [ ] Shows assigned owner with avatar
- [ ] Shows migration name (clickable link)
- [ ] Shows team/department
- [ ] Shows estimated vs actual hours
- [ ] Shows dependencies (if any) with status indicators
- [ ] Shows status history timeline
- [ ] Shows all comments chronologically
- [ ] Has "Update Status" button
- [ ] Has "Report Issue" button
- [ ] Has "Add Comment" button

**Priority:** High  
**Estimate:** 10 hours

---

### US-4.4: Task Dependency Blocking
**As a** task owner  
**I want to** see if my task is blocked by dependencies  
**So that** I know when I can start

**Acceptance Criteria:**
- [ ] Task with incomplete dependencies shows "Blocked by Dependencies" badge
- [ ] List of prerequisite tasks displayed with their statuses
- [ ] Blocking tasks highlighted in red if not complete
- [ ] Completed dependencies shown in green with checkmark
- [ ] Task cannot be marked "Completed" if dependencies incomplete
- [ ] User receives notification when all dependencies are completed
- [ ] "Blocked by Dependencies" status is automatic (not manually set)

**Priority:** Medium  
**Estimate:** 8 hours

---

### US-4.5: Add Task Comments
**As a** task owner  
**I want to** add comments to my tasks  
**So that** I can document my work and ask questions

**Acceptance Criteria:**
- [ ] Task detail page has comment section at bottom
- [ ] Comment form with text area and "Add Comment" button
- [ ] All comments shown chronologically with user avatar, name, and timestamp
- [ ] Comments can include mentions (@username)
- [ ] Mentioned users receive notifications
- [ ] Comments cannot be deleted (only by admin)
- [ ] Comments can include links
- [ ] XSS protection for comment content

**Priority:** Medium  
**Estimate:** 6 hours

---

## Epic 5: Notifications & Reminders

### US-5.1: Task Assignment Notification
**As a** task owner  
**I want to** receive an email when a task is assigned to me  
**So that** I'm aware of new work

**Acceptance Criteria:**
- [ ] Email sent when migration is started
- [ ] Email lists all tasks assigned to user
- [ ] Each task shows: Name, Due Date, Priority, Description
- [ ] Email includes link to "My Tasks" page
- [ ] Email includes link to migration dashboard
- [ ] Email has professional formatting matching company branding
- [ ] In-app notification also created
- [ ] Email delivery logged

**Priority:** High  
**Estimate:** 6 hours

---

### US-5.2: Task Due Reminder
**As a** task owner  
**I want to** receive reminders before my task is due  
**So that** I don't forget to complete it

**Acceptance Criteria:**
- [ ] Email sent 1 day before task due date (if not completed)
- [ ] Email sent on due date at 8am (if not completed)
- [ ] Email includes task details and direct link
- [ ] Reminder only sent during business days
- [ ] No reminder sent if task already completed
- [ ] User can configure reminder timing in preferences
- [ ] In-app notification also created

**Priority:** High  
**Estimate:** 4 hours

---

### US-5.3: Overdue Task Alert
**As a** migration commander  
**I want to** receive alerts for overdue tasks  
**So that** I can follow up with owners

**Acceptance Criteria:**
- [ ] Alert sent if task not completed 24 hours after due date
- [ ] Alert sent to: Task owner, Team lead, Commander
- [ ] Alert email clearly marked as "OVERDUE"
- [ ] Email includes task details and owner contact info
- [ ] Alert repeated every 24 hours until completed or reassigned
- [ ] Escalation threshold configurable in settings
- [ ] Dashboard shows overdue task count

**Priority:** High  
**Estimate:** 6 hours

---

### US-5.4: In-App Notification Center
**As a** user  
**I want to** see all my notifications in one place  
**So that** I don't miss important updates

**Acceptance Criteria:**
- [ ] Bell icon in header shows unread count badge
- [ ] Clicking bell opens notification dropdown
- [ ] Notifications listed with icon, title, message, timestamp
- [ ] Unread notifications highlighted in bold
- [ ] Clicking notification marks as read and navigates to relevant page
- [ ] "Mark All Read" button
- [ ] "View All" link to full notification page
- [ ] Notifications auto-refresh every 30 seconds
- [ ] Notifications older than 30 days archived

**Priority:** Medium  
**Estimate:** 10 hours

---

## Epic 6: Issue Tracking & Escalation

### US-6.1: Report Issue
**As a** task owner  
**I want to** report issues blocking my work  
**So that** commanders can help resolve them

**Acceptance Criteria:**
- [ ] Task detail page has "Report Issue" button
- [ ] Button opens issue creation form
- [ ] Form fields: Title, Description, Type (dropdown), Severity (dropdown)
- [ ] Type options: Blocker, Technical Problem, Resource Issue, Other
- [ ] Severity options: Critical, High, Medium, Low
- [ ] Can link issue to multiple tasks
- [ ] Submit button creates issue
- [ ] Issue auto-assigned to configured commanders
- [ ] Escalation email sent immediately for Critical/High severity
- [ ] In-app notifications created
- [ ] Success message with issue number

**Priority:** High  
**Estimate:** 10 hours

---

### US-6.2: View and Manage Issues
**As a** migration commander  
**I want to** see all open issues  
**So that** I can prioritize and resolve them

**Acceptance Criteria:**
- [ ] "Issues" page lists all issues
- [ ] Filter by: Status, Severity, Migration, Type
- [ ] Sort by: Severity, Created Date
- [ ] Each issue shows: Number, Title, Severity, Status, Reporter, Created Date
- [ ] Color coding: Red (Critical), Orange (High), Yellow (Medium), Gray (Low)
- [ ] Click issue to open detail page
- [ ] Detail page shows: Full description, Related tasks, Timeline, Comments
- [ ] Can assign issue to user
- [ ] Can change status: Open → In Progress → Resolved → Closed
- [ ] Can add resolution notes
- [ ] Comments thread for discussion
- [ ] Notifications sent on status changes

**Priority:** High  
**Estimate:** 14 hours

---

### US-6.3: Automatic Escalation Rules
**As a** system administrator  
**I want to** configure automatic escalation rules  
**So that** critical issues don't go unnoticed

**Acceptance Criteria:**
- [ ] Settings page for escalation rules
- [ ] Rules: Auto-escalate if task marked "Failed"
- [ ] Rules: Auto-escalate if task overdue by X hours (configurable)
- [ ] Rules: Auto-escalate if multiple tasks blocked in same migration
- [ ] Rules: Auto-escalate if Critical priority task blocked
- [ ] Configure commander email addresses for escalations
- [ ] Configure escalation email template
- [ ] Test escalation button to verify configuration
- [ ] Escalation logs viewable by admins

**Priority:** Medium  
**Estimate:** 8 hours

---

## Epic 7: Email Reporting

### US-7.1: Finance Team Email - Migration Day (T)
**As a** finance team member  
**I want to** automatically receive an email on migration day  
**So that** I'm informed of migration status

**Acceptance Criteria:**
- [ ] Email automatically sent on migration day at 9am
- [ ] Email includes: Migration name, Date, Overall status
- [ ] Summary table: Total tasks, Completed, In Progress, Blocked
- [ ] List of tasks scheduled for T day
- [ ] List of any active issues with severity
- [ ] Link to live migration dashboard
- [ ] Professional email formatting
- [ ] Email sent to configured Finance team email addresses
- [ ] Email delivery logged
- [ ] Retry on failure

**Priority:** High  
**Estimate:** 8 hours

---

### US-7.2: Finance Team Email - T+3d
**As a** finance team member  
**I want to** receive a completion report 3 days after migration  
**So that** I can close out the migration in our records

**Acceptance Criteria:**
- [ ] Email automatically sent on T+3 business days at 9am
- [ ] Email includes: Migration completion status (Success/Partial/Failed)
- [ ] Final metrics: Total tasks, Completion rate, Average time per task
- [ ] List of all completed tasks with completion timestamps
- [ ] Summary of issues encountered and how resolved
- [ ] Post-migration checklist items (if any)
- [ ] Recommendations for future migrations
- [ ] PDF report attached to email
- [ ] Email sent to Finance team and commanders
- [ ] Email delivery logged

**Priority:** High  
**Estimate:** 10 hours

---

### US-7.3: Customize Email Templates
**As a** migration commander  
**I want to** customize email templates  
**So that** they match our communication standards

**Acceptance Criteria:**
- [ ] Settings page lists all email templates
- [ ] Templates: Finance T, Finance T+3, Task Assignment, Reminder, Escalation
- [ ] Click template to open editor
- [ ] Editor shows: Subject line, HTML body, Text body
- [ ] Available variables shown in sidebar (e.g., {{migration_name}})
- [ ] Live preview of rendered email with sample data
- [ ] Save button updates template
- [ ] "Reset to Default" button restores original template
- [ ] Version history of template changes
- [ ] Test email button sends to current user

**Priority:** Medium  
**Estimate:** 12 hours

---

## Epic 8: Dashboard & Reports

### US-8.1: Migration Dashboard
**As a** migration commander  
**I want to** see a real-time dashboard of migration progress  
**So that** I can quickly assess health status

**Acceptance Criteria:**
- [ ] Dashboard shows migration name and date at top
- [ ] Progress bar: X of Y tasks completed (percentage)
- [ ] Status breakdown pie chart: Not Started, In Progress, Completed, Blocked, Failed
- [ ] Timeline view: Tasks grouped by T-3d, T-2d, T-1d, T, T+1d, etc.
- [ ] Active issues section with count by severity
- [ ] Upcoming tasks (next 24 hours) list
- [ ] Recent activity feed (last 10 actions)
- [ ] Overall health indicator: Green (on track), Yellow (at risk), Red (critical issues)
- [ ] Dashboard auto-refreshes every 60 seconds
- [ ] Export dashboard to PDF

**Priority:** High  
**Estimate:** 16 hours

---

### US-8.2: Gantt Chart View
**As a** migration commander  
**I want to** see tasks in a Gantt chart  
**So that** I can visualize the timeline and dependencies

**Acceptance Criteria:**
- [ ] Gantt chart shows all tasks as horizontal bars
- [ ] X-axis: Dates, Y-axis: Tasks
- [ ] Bar length represents task duration (estimated hours)
- [ ] Color coding matches task status
- [ ] Dependency lines connecting prerequisite tasks
- [ ] Today marker line (red vertical line)
- [ ] Hover over task shows tooltip with details
- [ ] Click task to open detail page
- [ ] Zoom in/out on timeline
- [ ] Filter tasks by team/status
- [ ] Export chart as image

**Priority:** Medium  
**Estimate:** 14 hours

---

### US-8.3: Team Performance Report
**As a** team lead  
**I want to** see how my team is performing  
**So that** I can identify areas for improvement

**Acceptance Criteria:**
- [ ] Report shows metrics for selected date range
- [ ] Metrics per team: Total tasks, Completed, On-time completion rate
- [ ] Average task completion time by team
- [ ] Number of escalations by team
- [ ] Overdue task count by team
- [ ] Team workload distribution chart
- [ ] Drill down to individual team member performance
- [ ] Export report to Excel
- [ ] Filter by migration or date range

**Priority:** Medium  
**Estimate:** 12 hours

---

### US-8.4: Migration History
**As a** stakeholder  
**I want to** view past migrations  
**So that** I can see trends and learn from history

**Acceptance Criteria:**
- [ ] History page lists all completed migrations
- [ ] Each migration shows: Name, Date, Status, Completion Rate, Duration
- [ ] Filter by: Date range, Status, Runbook used
- [ ] Sort by: Date, Completion Rate
- [ ] Search by migration name
- [ ] Click migration to view archived detail page
- [ ] Archived page is read-only snapshot
- [ ] Compare two migrations side-by-side
- [ ] Export history to CSV

**Priority:** Low  
**Estimate:** 10 hours

---

## Epic 9: System Settings & Configuration

### US-9.1: Holiday Calendar Configuration
**As an** admin  
**I want to** configure holiday dates  
**So that** the system skips holidays when calculating business days

**Acceptance Criteria:**
- [ ] Settings page for holiday calendar
- [ ] List of configured holidays with dates
- [ ] Add holiday: Date picker and name field
- [ ] Delete holiday (with confirmation)
- [ ] Import holidays from CSV
- [ ] Holidays sorted by date
- [ ] System displays warning if migration scheduled on holiday
- [ ] Business day calculations skip holidays
- [ ] Holiday list exportable to CSV

**Priority:** Medium  
**Estimate:** 6 hours

---

### US-9.2: Commander List Configuration
**As an** admin  
**I want to** configure who receives escalations  
**So that** the right people are alerted

**Acceptance Criteria:**
- [ ] Settings page lists all configured commanders
- [ ] Add commander: Search Jira users and add to list
- [ ] Remove commander (with confirmation)
- [ ] Set primary commander (receives all escalations)
- [ ] Set secondary commanders (receives critical only)
- [ ] Test escalation email to verify configuration
- [ ] Commander list used for issue assignments

**Priority:** Medium  
**Estimate:** 4 hours

---

### US-9.3: Email Configuration
**As an** admin  
**I want to** configure SMTP settings  
**So that** emails are sent correctly

**Acceptance Criteria:**
- [ ] Settings page for email configuration
- [ ] Fields: SMTP Host, Port, Username, Password, From Email, From Name
- [ ] Test email button sends test message
- [ ] Success/failure message displayed
- [ ] Settings saved securely (password encrypted)
- [ ] Email logs accessible to troubleshoot issues

**Priority:** High  
**Estimate:** 6 hours

---

## Epic 10: API for Future Integrations

### US-10.1: API Documentation
**As an** external developer  
**I want to** view API documentation  
**So that** I can integrate with the system

**Acceptance Criteria:**
- [ ] OpenAPI/Swagger documentation auto-generated from code
- [ ] Documentation accessible at /api/docs
- [ ] All endpoints documented with parameters, request/response examples
- [ ] Authentication requirements explained
- [ ] Example API calls provided
- [ ] Try it out functionality in Swagger UI
- [ ] Versioned API (/api/v1/)

**Priority:** Low  
**Estimate:** 4 hours (mostly auto-generated)

---

### US-10.2: API Key Management
**As an** admin  
**I want to** generate API keys for external systems  
**So that** they can authenticate securely

**Acceptance Criteria:**
- [ ] Settings page for API keys
- [ ] Generate new API key button
- [ ] Key shown once after generation (copy to clipboard)
- [ ] List of active keys with name, created date, last used
- [ ] Revoke key (with confirmation)
- [ ] Keys have expiration date (configurable)
- [ ] API requests log which key was used
- [ ] Rate limiting per API key

**Priority:** Low  
**Estimate:** 8 hours

---

## Summary

**Total User Stories:** 40+  
**Total Estimated Hours:** ~350 hours (approximately 9 weeks for 1 developer)

**Priority Breakdown:**
- High Priority: 23 stories (~185 hours)
- Medium Priority: 14 stories (~130 hours)
- Low Priority: 3 stories (~35 hours)

**Recommended MVP Scope:** Focus on High Priority stories for first release, then iterate with Medium/Low priority features based on user feedback.

---

**Document Version:** 2.0  
**Last Updated:** October 3, 2025  
**Next Steps:** Break down into sprints, assign to developers, begin implementation

