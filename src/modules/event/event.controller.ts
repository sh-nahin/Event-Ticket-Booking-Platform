import { NextFunction, Request, Response } from "express";
import AppError from "../../utils/AppError";
import parseId from "../../utils/parseId";
import { eventService } from "./event.service";

const createEvent = async (req: Request, res: Response, next: NextFunction) => {
    try {
        if (!req.user) throw new AppError(401, "You are not authorized");

        const result = await eventService.createEvent(req.body, req.user.id);
        res.status(201).json({
            success: true,
            message: "Event created successfully",
            data: result,
        });
    } catch (error) {
        next(error);
    }
};

const getAllEvents = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const search = typeof req.query.search === "string" ? req.query.search.trim() : undefined;

        const result = await eventService.getAllEvents(search);
        res.status(200).json({
            success: true,
            message: "Events retrieved successfully",
            data: result,
        });
    } catch (error) {
        next(error);
    }
};

const getSingleEvent = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const id = parseId(req.params.id);

        const result = await eventService.getSingleEvent(id);
        res.status(200).json({
            success: true,
            message: "Event retrieved successfully",
            data: result,
        });
    } catch (error) {
        next(error);
    }
};

const updateEvent = async (req: Request, res: Response, next: NextFunction) => {
    try {
        if (!req.user) throw new AppError(401, "You are not authorized");
        const id = parseId(req.params.id);

        const result = await eventService.updateEvent(id, req.user.id, req.body);
        res.status(200).json({
            success: true,
            message: "Event updated successfully",
            data: result,
        });
    } catch (error) {
        next(error);
    }
};

const deleteEvent = async (req: Request, res: Response, next: NextFunction) => {
    try {
        if (!req.user) throw new AppError(401, "You are not authorized");
        const id = parseId(req.params.id);

        await eventService.deleteEvent(id, req.user.id);
        res.status(200).json({
            success: true,
            message: "Event deleted successfully",
            data: null,
        });
    } catch (error) {
        next(error);
    }
};

export const eventController = {
    createEvent,
    getAllEvents,
    getSingleEvent,
    updateEvent,
    deleteEvent,
};
