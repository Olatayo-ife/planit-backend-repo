# Communication & Review System (Node.js + Express + Firebase)

## Overview
This module provides:
- Real-time chat using Firebase Realtime Database
- Reviews & Ratings using Cloud Firestore
- Dispute reporting & resolution using Firestore

## Setup
1. Node >=18 recommended.
2. Copy the provided `.env` file and ensure the Firebase settings are correct (project ID etc.).

Install dependencies:
```
npm install
```

Run server:
```
npm start
```

## Endpoints
- `POST /api/chat/send` -> { chatId, fromId, toId, message }
- `GET /api/chat/:chatId/messages` -> get all messages for chat
- `POST /api/reviews` -> { plannerId, vendorId, eventId?, rating, comment? }
- `GET /api/reviews/vendor/:vendorId`
- `POST /api/disputes` -> { plannerId, vendorId, eventId?, description }
- `GET /api/disputes/:id`
- `PATCH /api/disputes/:id` -> { status?, response? }

## Notes
- This uses the Firebase client SDK on server-side for simplicity. For production, consider using `firebase-admin` with a service account for elevated privileges.
- Secure all endpoints with JWT in your main app; a simple auth middleware placeholder can be added as needed.

