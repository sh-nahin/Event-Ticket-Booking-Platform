import { z } from "zod";

const createEventSchema = z.object({
    title: z.string("Title is required").trim().min(1, "Title is required").max(255, "Title is too long"),
    description: z.string("Description is required").trim().min(1, "Description is required"),
    category: z.string("Category is required").trim().min(1, "Category is required").max(50, "Category is too long"),
    date: z.iso.datetime({ offset: true, local: true, message: "Date must be a valid date and time" }),
    location: z.string("Location is required").trim().min(1, "Location is required").max(255, "Location is too long"),
    total_seats: z.number("Total seats must be a number").int("Total seats must be an integer").min(1, "Total seats must be greater than 0").max(2147483647, "Total seats is too large"),
    price: z.number("Price must be a number").min(0, "Price must be 0 or greater").max(99999999.99, "Price is too large"),
});

const updateEventSchema = createEventSchema.partial().refine((data) => Object.keys(data).length > 0, {
    message: "At least one field is required to update",
});

export const eventValidation = {
    createEventSchema,
    updateEventSchema,
};
