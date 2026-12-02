# Event & Ticket Booking Platform 
Backend API for managing community events, booking tickets with seat inventory, and role-based event organization.

# [live deployment URL](https://event-ticket-booking-platform-two.vercel.app/) 

# Tech Stack
- Node.js 22 + TypeScript (strict mode)
- Express 5
- PostgreSQL on Neon, using the native `pg` Pool with raw parameterized SQL
- bcrypt, jsonwebtoken, zod

# Folder Structure
event-ticket-booking-platform/
├── README.md
└── src/
    ├── app.ts
    ├── server.ts
    ├── config/
    │   ├── db.ts
    │   └── env.ts
    ├── middleware/
    │   ├── auth.middleware.ts
    │   ├── error.middleware.ts
    │   ├── role.middleware.ts
    │   └── validate.middleware.ts
    ├── types/
    │   └── 
    ├── utils/
    │   └── 
    └── modules/
        ├── auth/
        │   ├── auth.route.ts
        │   ├── auth.controller.ts
        │   ├── auth.service.ts
        │   ├── auth.repository.ts
        │   └── auth.validation.ts
        ├── event/
        │   ├── event.route.ts
        │   ├── event.controller.ts
        │   ├── event.service.ts
        │   ├── event.repository.ts
        │   └── event.validation.ts
        └── booking/
            ├── booking.route.ts
            ├── booking.controller.ts
            ├── booking.service.ts
            ├── booking.repository.ts
            └── booking.validation.ts

# Architecture
`Route → Controller → Service → Repository`

# Setup
1. Install packages
   `bash
   npm install`
2. Run the server. The tables (`users`, `events`, `bookings`) are created automatically on start.
   `bash
   npm run dev`
   For production: `npm run build` then `npm start`.

# API Endpoints
Base URL: `/api/v1`

| Method | Endpoint | Access |
|---|---|---|
| POST | `/auth/signup` | Public |
| POST | `/auth/login` | Public |
| POST | `/events` | Organizer |
| GET | `/events`  | Public |
| GET | `/events/:id` | Public |
| PATCH | `/events/:id` | Organizer who created the event |
| DELETE | `/events/:id` | Organizer who created the event |
| POST | `/bookings` |  Organizer  |
| GET | `/bookings` | Logged in user |
| PATCH | `/bookings/:id/cancel` | Owner of the booking |

Protected routes accept `Authorization: <token>`.

# Interview link
I have given two interview. First one is above [Database Connection Pooling](https://drive.google.com/file/d/1777Uy7ZAsR0miBq4L1tqjQpx2qOLprsg/view). Where i tried to explain how we can handle error with middleware and reduse database overhead. 
In second interview i explain about [Centralized Error Handling](https://drive.google.com/file/d/1A03xlTJNBJ8mf-AAWYKJUu44jmnHYGe7/view). The biggest advantages are that it reduces repetitive code, makes debugging easier, keeps our application organized, and ensures consistent error responses.