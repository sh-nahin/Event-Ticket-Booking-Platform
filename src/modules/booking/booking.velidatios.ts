import { z } from "zod";

const createBookingSchema = z.object({
    event_id: z.number("Event id must be a number").int("Event id must be an integer").min(1, "Event id must be a positive integer").max(2147483647, "Event id is too large"),
    tickets_booked: z.number("Tickets booked must be a number").int("Tickets booked must be an integer").min(1, "Must be at least 1").max(2147483647, "Tickets booked is too large"),
});

export const bookingValidation = {
    createBookingSchema,
};
