# CHEP Department Portal

Product requirements · Proposed first release · December 2026

## Purpose

Students need one place to find department notices, deadlines, seminars and faculty office hours. Faculty need to publish to the right class once and know what students can see. An administrator manages access and corrects mistakes.

**Current state.** The student preview in `app/frontend` uses sample records. The FastAPI service in `app/backend` has partial authentication, directory, announcement, event, attendance and messaging routes. The two apps are independent. The faculty workspace described below remains to be built.

## Who can do what

| Capability | Student | Faculty | Administrator |
| --- | --- | --- | --- |
| Read notices | Own cohort and department | Assigned cohorts and own posts | All |
| Publish or revise notices | No | Own posts within current assignments | All audiences |
| Manage events | RSVP for self | Own events and attendance | All events |
| Edit directory | No | Own profile | All profiles |
| Invite faculty or assign classes | No | No | Yes |

A cohort is a semester and a morning or evening batch. Department-wide publishing is reserved for administrators. The API checks active accounts, ownership and current assignments on each request. The interface hides unavailable actions.

## Faculty workspace

### 1. Accept an invitation

An administrator enters the instructor’s name, institutional email, designation and assigned cohorts. The instructor follows a single-use link, sets a password and signs in. The link expires after 24 hours. Resending invalidates the previous link. Expired links show how to request a replacement. Pending and disabled accounts cannot sign in.

### 2. Start from the dashboard

After sign-in, faculty see their assigned classes, recent posts, upcoming events and shortcuts to **New announcement**, **New event** and **Edit profile**. A new instructor with no assignments sees a request to contact the administrator. They can complete their profile while waiting.

### 3. Publish a notice

1. Enter a title and body, then choose Exams, Academic, General or Research.
2. Choose one or more assigned cohorts. The composer starts with no audience selected. Preview the notice, class names and recipient count before confirming. Email and push are optional.
3. Publish once. Show the saved notice immediately and report delivery progress separately. A failed save keeps the form intact. Retrying cannot produce duplicate posts.
4. Edit or archive an owned notice from **My announcements**. Show edit time to readers. Archived items disappear from student search, saved items and direct links. Administrators alone can pin notices.

**Example.** An instructor assigned to semester 3 morning announces a room change. A semester 3 morning student sees it in the feed and search. An evening student cannot open it from a forwarded link and receives no notification. If the instructor loses that assignment before confirming, publishing stops and the form explains why.

### 4. Run an event

The organizer enters a title, description, venue, start and end times and optional capacity. Display times in Asia/Karachi. Students can RSVP once or cancel. When full, the event remains visible with registration disabled. The organizer sees the private roster and marks attendance. Cancellation retains the event with a visible status and alerts registered students.

### 5. Maintain a profile

Faculty preview and update their office location, office hours, subjects, specialization and research interests. Students see active directory profiles only. Account email, assignments and role changes remain separate from profile edits.

## Student experience

Students register against the department roll registry and verify their email. Sign-in opens a searchable feed scoped to their cohort. Bookmarks persist locally in the preview. Live bookmarks must be separated by account and rechecked against access rules. Search covers permitted notices, events and active faculty. Empty results, loading, offline errors and retry actions must be explicit. Sign-out clears private cached views.

## Delivery plan

| Phase | Deliverable | Exit check |
| --- | --- | --- |
| 1. Foundations | Isolated API tests, migrations, verification, invitations and assignments | Repeated setup works and invalid or expired credentials fail |
| 2. Faculty publishing | Dashboard, profile, scoped feed, composer and revision controls | An instructor completes the room-change example end to end |
| 3. Events and delivery | Registration, attendance, email and push status | Capacity holds under concurrent requests and retrying delivery avoids duplicates |
| 4. Pilot | Connect the student preview and validate real workflows using test accounts | Administrator and two faculty members independently post and verify a notice |

## Release checks

- Test student, faculty, administrator and signed-out access to list, search and individual records. Reject missing assignments by default.
- Test keyboard navigation, visible focus, labeled fields, readable errors and layouts from 320px through desktop. No horizontal scrolling for core tasks.
- Store timestamps in UTC. Keep notification logs free of message bodies, passwords and recipient addresses. Target delivery within 60 seconds under normal conditions.
- Track activation and successful publishing with aggregate counts. The pilot target is 70% student activation in the first month.

Grades, fee collection, admissions, course materials and direct messaging are outside this release.
