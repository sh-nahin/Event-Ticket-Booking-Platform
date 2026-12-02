import { Router } from "express";
import validateRequest from "../../middleware/validateRequest";
import { authController } from "./auth.controller";
import { authValidation } from "./auth.validation";

const router = Router();

// POST /api/v1/auth/signup
router.post("/signup", validateRequest(authValidation.signupSchema), authController.signupUser);

// POST /api/v1/auth/login
router.post("/login", validateRequest(authValidation.loginSchema), authController.loginUser);

export const authRoute = router;
