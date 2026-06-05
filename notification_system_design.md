# Campus Notifications System Design

## Overview

The Campus Notifications Platform is a React-based application that displays notifications related to campus Events, Results, and Placements. The system fetches notifications from the provided API and presents them in a user-friendly dashboard.

---

## Architecture

Frontend:
- React (Vite)
- CSS for styling
- Local Storage for viewed notifications

Backend:
- External Notification API provided by the evaluation server

---

## Notification Flow

1. User opens application.
2. Frontend sends request to Notification API.
3. Notifications are received as JSON.
4. Notifications are processed and sorted.
5. User views notifications through dashboard.

---

## Priority Algorithm

Notification priority is determined using:

Placement > Result > Event

Priority Weights:

- Placement = 3
- Result = 2
- Event = 1

Sorting Logic:

1. Higher priority first.
2. For same priority, latest timestamp first.

---

## Unread Notification Strategy

Viewed notification IDs are stored in browser Local Storage.

Process:

1. User clicks notification.
2. Notification ID is stored in Local Storage.
3. Viewed notifications are excluded from unread notification list.

---

## Top N Notifications

Users can select:

- Top 10
- Top 15
- Top 20

The application displays the highest priority unread notifications based on the selected limit.

---

## Filtering

Supported notification types:

- Event
- Result
- Placement

Users can filter notifications by type.

---

## Pagination

Stage 2 supports:

- page
- limit
- notification_type

through API query parameters.

---

## Logging Middleware

A logging middleware module records:

- Notification fetch operations
- Filter changes
- Notification views
- Top N selection changes

Logs contain:

- Action Name
- Timestamp
- Additional Details

---

## Security

Sensitive credentials such as:

- Access Token
- Client Secret
- Access Code

are stored in environment variables and are not committed to GitHub.

---

## Future Enhancements

- Dark Mode
- Search Notifications
- Real-time Updates
- Push Notifications
- Analytics Dashboard
