import { NextFunction, Request, Response } from "express";
import AppError from "../../utils/AppError";
import parseId from "../../utils/parseId";
import { bookingService } from "./booking.service";

const createBooking = async (req: Request, res: Response, next: NextFunction) => {
    try {
        if (!req.user) throw new AppError(401, "You are not authorized");

        const result = await bookingService.createBooking(req.user.id, req.body);
        res.status(201).json({
            success: true,
            message: "Tickets booked successfully",
            data: result,
        });
    } catch (error) {
        next(error);
    }
};

const getMyBookings = async (req: Request, res: Response, next: NextFunction) => {
    try {
        if (!req.user) throw new AppError(401, "You are not authorized");

        const result = await bookingService.getMyBookings(req.user.id);
        res.status(200).json({
            success: true,
            message: "Bookings retrieved successfully",
            data: result,
        });
    } catch (error) {
        next(error);
    }
};

const cancelBooking = async (req: Request, res: Response, next: NextFunction) => {
    try {
        if (!req.user) throw new AppError(401, "You are not authorized");
        const id = parseId(req.params.id);

        const result = await bookingService.cancelBooking(id, req.user.id);
        res.status(200).json({
            success: true,
            message: "Booking cancelled successfully",
            data: result,
        });
    } catch (error) {
        next(error);
    }
};

export const bookingController = {
    createBooking,
    getMyBookings,
    cancelBooking,
};
