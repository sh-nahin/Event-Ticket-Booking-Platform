import { NextFunction, Request, Response } from "express";
import AppError from "../utils/AppError";

export const notFound = (req: Request, res: Response) => {
    res.status(404).json({
        success: false,
        message: "Route not found",
    });
};

export const globalErrorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
    let statusCode = 500;
    let message = "Something went wrong";
    let errors: { field: string; message: string }[] | undefined;

    if (err instanceof AppError) {
        statusCode = err.statusCode;
        message = err.message;
        errors = err.errors;
    } 
    else if (err?.type === "entity.parse.failed") {
        statusCode = 400;
        message = "Invalid JSON body";
    } 
    else if (err?.code === "23505") {
        statusCode = 409;
        message = "Duplicate value already exists";
    } 
    else if (["23502", "23503", "23514", "22P02", "22003", "22007", "22008"].includes(err?.code)) {
        statusCode = 400;
        message = "Invalid data provided";
    } else {
        console.log(err);
    }

    res.status(statusCode).json({
        success: false,
        message,
        ...(errors && { errors }),
    });
};
