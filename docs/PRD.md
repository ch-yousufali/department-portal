# Product Requirements Document (PRD)
## CHEP Department Portal — MVP

**Centre for High Energy Physics, Punjab University**  
**Version:** 1.0 (MVP)  
**Author:** Yousuf Ali  
**Date:** June 2026  
**Status:** Draft

**Team contacts:** b62125458@gmail.com · shahzadfatima030@gmail.com · Rajabyaseen615@outlook.com

---

## 1. Overview

### 1.1 Problem Statement

The Department of CHEP (Centre for High Energy Physics) at Punjab University currently operates with no centralized digital infrastructure. All communication, announcements, event scheduling, and department updates are managed through informal WhatsApp groups containing CRs (Class Representatives) and GRs (General Representatives). This results in:

- Announcements getting buried in chat history
- No archive or searchable record of past communications
- No differentiation between semester-specific and general announcements
- No formal verification of who is a student or faculty member
- No structured event or seminar management

The university's existing government-managed CMS handles admissions and enrollment only. It does not solve the day-to-day communication and operational problems within the department.

### 1.2 Proposed Solution

A web-based **Progressive Web App (PWA)** department portal specifically built for CHEP that:

- Replaces WhatsApp as the primary communication channel
- Allows admins and faculty to post targeted announcements by semester
- Sends push notifications to student devices automatically
- Sends automated emails when announcements are published
- Manages department events and seminars
- Provides a verified, role-based access system

### 1.3 MVP Scope

This document covers **Phase 1 (MVP)** only. The goal is to build the smallest working version that solves the core communication problem and is realistic to present to the department director for adoption.

---

## 2. Goals and Success Metrics

| Goal | Metric |
|---|---|
| Replace WhatsApp announcements | Director and at least 2 faculty members actively posting on portal |
| Student adoption | 70%+ of enrolled students registered within first month |
| Notification delivery | Push/email notifications delivered within 60 seconds of posting |
| Reliability | Portal uptime above 99% during university hours |

---

## 3. Users and Roles

### 3.1 Role Definitions

**Admin** — Department director or designated staff. Full access, manages faculty, posts to any semester. No self-registration (max 2 accounts).

**Faculty** — Posts announcements to assigned semesters, manages events. Invited by admin only.

**Student** — Views feed, events, faculty directory. Self-registers with roll number + email.

### 3.2 Student Roll Number Format

```
BS-CP-YY-[M/E]-XX
```

Examples: `BS-CP-24-M-01`, `BS-CP-24-E-01`. Also supports numeric formats like `1123 BE`, `0123 BM`.

---

## 4. Authentication and Verification

- Student signup: roll number validated against pre-loaded database → email confirmation
- Faculty: admin invite with one-time setup link
- Admin: created at deployment (no self-registration)
- bcrypt passwords, JWT (access 1h, refresh 7d)

---

## 5. Core Features — MVP

1. **Announcements** — Targeted by semester/batch, push + email toggles, searchable feed
2. **Events & Seminars** — Calendar, RSVP, attendance tracking
3. **Faculty Directory** — Public profiles for students
4. **Push Notifications** — PWA + Web Push (VAPID)

---

## 6. Technical Architecture

| Layer | Technology |
|---|---|
| Frontend | React + Vite + TailwindCSS + PWA |
| Backend | Python + FastAPI |
| Database | PostgreSQL (Supabase) |
| Push | Web Push + VAPID |
| Email | SMTP / SendGrid |
| Hosting | Vercel (frontend), Railway/Render (backend) |

See `README.md` for setup and API documentation.

---

## 7. Out of Scope for MVP

Assignments, lab booking, research board, analytics, PU CMS integration, native apps, chat, file uploads, class attendance.

---

## 8. Development Phases

**Phase 1 (MVP):** Announcements, events, notifications, roles — ~7–8 weeks  
**Phase 2:** Assignments, lab equipment  
**Phase 3:** Research board, analytics, enrollment integration

---

*Living document — updated as requirements evolve.*
