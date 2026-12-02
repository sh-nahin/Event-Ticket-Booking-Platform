import { Router } from "express";
import auth from "../../middleware/auth.middleware";
import validateRequest from "../../middleware/validateRequest";
import { bookingController } from "./booking.controller";
import { bookingValidation } from "./booking.validation";

const router = Router();

// POST /api/v1/bookings
router.post("/", auth("attendee", "organizer"), validateRequest(bookingValidation.createBookingSchema), bookingController.createBooking);

// GET /api/v1/bookings
router.get("/", auth(), bookingController.getMyBookings);

// PATCH /api/v1/bookings/:id/cancel
router.patch("/:id/cancel", auth(), bookingController.cancelBooking);

export const bookingRoute = router;
