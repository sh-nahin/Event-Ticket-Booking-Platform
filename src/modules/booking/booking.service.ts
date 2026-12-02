import AppError from "../../utils/AppError";
import { eventRepository } from "../event/event.repository";
import { IBooking } from "./booking.interface";
import { bookingRepository } from "./booking.repository";

const createBooking = async (userId: number, payload: IBooking) => {
    const event = await eventRepository.getEventByIdFromDB(payload.event_id);
    if (!event) {
        throw new AppError(404, "Event not found");
    }

    if (event.organizer_id === userId) {
        throw new AppError(403, "Organizers cannot book tickets for their own events");
    }

    if (new Date(event.date) <= new Date()) {
        throw new AppError(400, "Cannot book tickets for an event that has already passed");
    }

    if (event.available_seats < payload.tickets_booked) {
        throw new AppError(400, "Insufficient available seats for this event");
    }

    const totalPrice = (Number(event.price) * payload.tickets_booked).toFixed(2);

    const result = await bookingRepository.createBookingIntoDB({
        event_id: payload.event_id,
        attendee_id: userId,
        tickets_booked: payload.tickets_booked,
        total_price: totalPrice,
    });

    // seats were taken by another request at the same time
    if (!result) {
        throw new AppError(400, "Insufficient available seats for this event");
    }
    return result;
};

const getMyBookings = async (userId: number) => {
    const bookings = await bookingRepository.getMyBookingsFromDB(userId);

    return bookings.map((booking) => ({
        id: booking.id,
        event: {
            id: booking.event_id,
            title: booking.event_title,
            date: booking.event_date,
            location: booking.event_location,
        },
        tickets_booked: booking.tickets_booked,
        total_price: booking.total_price,
        status: booking.status,
        created_at: booking.created_at,
    }));
};

const cancelBooking = async (id: number, userId: number) => {
    const booking = await bookingRepository.getBookingByIdFromDB(id);
    if (!booking) {
        throw new AppError(404, "Booking not found");
    }

    if (booking.attendee_id !== userId) {
        throw new AppError(403, "You can only cancel your own bookings");
    }

    if (booking.status === "cancelled") {
        throw new AppError(409, "Booking is already cancelled");
    }

    const event = await eventRepository.getEventByIdFromDB(booking.event_id);
    if (new Date(event.date) <= new Date()) {
        throw new AppError(400, "Cannot cancel a booking after the event has started");
    }

    const result = await bookingRepository.cancelBookingIntoDB(id, booking.event_id, booking.tickets_booked);
    if (!result) {
        throw new AppError(409, "Booking is already cancelled");
    }
    return result;
};

export const bookingService = {
    createBooking,
    getMyBookings,
    cancelBooking,
};
