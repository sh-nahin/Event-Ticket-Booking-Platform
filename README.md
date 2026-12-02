# Event & Ticket Booking Platform 
Backend API for managing community events, booking tickets with seat inventory, and role-based event organization.

# [live deployment URL](https://event-ticket-booking-platform-two.vercel.app/)

# Tech Stack
- Node.js 22 + TypeScript (strict mode)
- Express 5
- PostgreSQL on Neon, using the native `pg` Pool with raw parameterized SQL
- bcrypt, jsonwebtoken, zod

# Folder Structure
├── README.md
├── package.json
├── tsconfig.json
└── src/
    ├── app.ts
    ├── server.ts
    ├── config/
    │   ├── db.ts
    │   └── env.ts
    ├── middleware/
    │   ├── auth.middleware.ts
    │   └── error.middleware.ts
    ├── utils/
    └── modules/
        ├── auth/
        ├── event/
        └── booking/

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