import AppError from "../../utils/AppError";
import { bookingRepository } from "../booking/booking.repository";
import { IEvent } from "./event.interface";
import { eventRepository } from "./event.repository";

const createEvent = async (payload: IEvent, organizerId: number) => {
    const result = await eventRepository.createEventIntoDB(payload, organizerId);
    return result;
};

const getAllEvents = async (search?: string) => {
    const result = await eventRepository.getAllEventsFromDB(search);
    return result;
};

const getSingleEvent = async (id: number) => {
    const event = await eventRepository.getEventWithOrganizerFromDB(id);
    if (!event) {
        throw new AppError(404, "Event not found");
    }

    const { organizer_name, organizer_email, created_at, updated_at, ...eventData } = event;

    return {
        ...eventData,
        organizer: {
            id: event.organizer_id,
            name: organizer_name,
            email: organizer_email,
        },
        created_at,
        updated_at,
    };
};

const updateEvent = async (id: number, userId: number, payload: Partial<IEvent>) => {
    const event = await eventRepository.getEventByIdFromDB(id);
    if (!event) {
        throw new AppError(404, "Event not found");
    }

    if (event.organizer_id !== userId) {
        throw new AppError(403, "You can only update your own events");
    }

    const updatedData: Record<string, unknown> = { ...payload };

    if (payload.total_seats !== undefined) {
        const soldTickets = await bookingRepository.getSoldTicketsFromDB(id);
        const availableSeats = payload.total_seats - soldTickets;

        if (availableSeats < 0) {
            throw new AppError(400, `Total seats cannot be lower than tickets already sold (${soldTickets})`);
        }
        updatedData.available_seats = availableSeats;
    }

    const result = await eventRepository.updateEventIntoDB(id, updatedData);
    return result;
};

const deleteEvent = async (id: number, userId: number) => {
    const event = await eventRepository.getEventByIdFromDB(id);
    if (!event) {
        throw new AppError(404, "Event not found");
    }

    if (event.organizer_id !== userId) {
        throw new AppError(403, "You can only delete your own events");
    }

    const hasConfirmedBooking = await bookingRepository.hasConfirmedBookingFromDB(id);
    if (hasConfirmedBooking) {
        throw new AppError(400, "Cannot delete an event that has confirmed bookings");
    }

    await eventRepository.deleteEventFromDB(id);
};

export const eventService = {
    createEvent,
    getAllEvents,
    getSingleEvent,
    updateEvent,
    deleteEvent,
};
