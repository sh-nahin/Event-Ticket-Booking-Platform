import { z } from "zod";

const signupSchema = z.object({
    name: z.string("Name is required").trim().min(1, "Name is required").max(100, "Name is too long"),
    email: z.email("Invalid email address"),
    password: z.string("Password is required").min(6, "Password must be at least 6 characters"),
    role: z.enum(["attendee", "organizer"], "Role must be attendee or organizer").optional(),
});

const loginSchema = z.object({
    email: z.email("Invalid email address"),
    password: z.string("Password is required").min(1, "Password is required"),
});

export const authValidation = {
    signupSchema,
    loginSchema,
};
