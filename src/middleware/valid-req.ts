import { NextFunction, Request, Response } from "express";
import { ZodType } from "zod";
import AppError from "../utils/AppError";

const validateRequest = (schema: ZodType) => {
    return (req: Request, res: Response, next: NextFunction) => {
        const result = schema.safeParse(req.body ?? {});

        if (!result.success) {
            const errors = result.error.issues.map((issue) => ({
                field: issue.path.join(".") || "body",
                message: issue.message,
            }));
            return next(new AppError(400, "Validation Error", errors));
        }

        req.body = result.data;
        next();
    };
};

export default validateRequest;
