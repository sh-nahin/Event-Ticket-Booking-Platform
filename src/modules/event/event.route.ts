import { Router } from "express";
import auth from "../../middleware/auth.middleware";
import validateRequest from "../../middleware/validateRequest";
import { eventController } from "./event.controller";
import { eventValidation } from "./event.validation";

const router = Router();

// POST /api/v1/events (organizer only)
router.post("/", auth("organizer"), validateRequest(eventValidation.createEventSchema), eventController.createEvent);

// GET /api/v1/events?search=
router.get("/", eventController.getAllEvents);

// GET /api/v1/events/:id
router.get("/:id", eventController.getSingleEvent);

// PATCH /api/v1/events/:id 
router.patch("/:id", auth(), validateRequest(eventValidation.updateEventSchema), eventController.updateEvent);

// DELETE /api/v1/events/:id (only the organizer who created it)
router.delete("/:id", auth(), eventController.deleteEvent);

export const eventRoute = router;
