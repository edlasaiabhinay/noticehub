

# CampusConnect – Smart Circular Management System

## Overview
A polished, hackathon-ready frontend prototype for a college circular & notice management platform. Uses mock data with 20+ sample circulars, role-based views (Admin/Student), and a soft blue (#A7D8FF) + pastel pink (#FFB6D9) glassmorphism design.

---

## Design System
- **Colors**: Light blue primary, soft pink secondary, gradient backgrounds
- **Style**: Glassmorphism cards, rounded corners, soft shadows, smooth transitions
- **Layout**: Sidebar navigation on desktop, bottom tab navigation on mobile
- **Responsive**: Mobile-first approach with adaptive layouts

---

## Pages & Features

### 1. Login Page
- Clean centered login card with glassmorphism
- Role selector toggle (Admin / Student)
- Demo credentials pre-filled for quick access
- Gradient background with the CampusConnect branding

### 2. Admin Dashboard
- Overview stats cards (total circulars, read rate, pending actions, active users)
- Recent circulars list with priority indicators
- Quick action buttons (Create New, View Analytics)
- Activity feed showing recent reads and comments

### 3. Create Circular Page (Admin)
- Rich text editor area for circular content (bold, italic, headings, lists)
- Priority selector (Urgent / Informational / Action Required)
- Target audience selectors (Department, Year, Clubs)
- Attachment upload area (simulated)
- Schedule publishing toggle with date/time picker
- Digital signature checkbox
- Template selector (Exam Notice, Event Notice, Fee Notice)

### 4. Analytics Page (Admin)
- Reach percentage and read rate charts (bar + pie charts in theme colors)
- Average time-to-read metrics
- Engagement breakdown by department
- Read tracking table: who read, who hasn't, timestamps

### 5. Student Dashboard
- Card grid of circulars with priority color coding:
  - Urgent → Pink highlight
  - Informational → Blue highlight
  - Action Required → Dual gradient
- Read/Unread badges on each card
- Search bar with full-text filtering
- Category and department filters
- Notification bell with unread count

### 6. Circular Details Page
- Full circular content display
- Attachment download buttons
- Auto-mark-as-read on open
- Comment section with reply threading
- Version history sidebar
- Translation toggle (English/Hindi simulation)

### 7. Archive Page
- Searchable list of past circulars
- Filters by date range, department, and priority
- Full-text search across all archived circulars

### 8. Notifications Panel
- Slide-out notification panel
- In-app notifications with read/unread states
- Simulated push notification, email, and SMS previews
- Auto-reminder indicators for urgent unread notices

### 9. Settings Page
- Profile settings
- Notification preferences
- Language toggle
- Theme preferences

---

## Mock Data
- 20+ sample circulars across departments (CSE, ECE, MECH, MBA, etc.)
- Mix of priorities, dates (past and recent), and read/unread states
- Sample comments and replies
- Sample analytics data for charts

---

## Navigation
- **Desktop**: Left sidebar with icons + labels, collapsible to mini mode
- **Mobile**: Bottom tab bar with key sections (Dashboard, Create, Notifications, Archive, Settings)

