import { pool } from "../../config/db";
import { ICreateBooking } from "./booking.interface";

// decrements seats and inserts the booking in one transaction
// returns null when there are not enough seats left
const createBookingIntoDB = async (payload: ICreateBooking) => {
    const { event_id, attendee_id, tickets_booked, total_price } = payload;
    const client = await pool.connect();

    try {
        await client.query("BEGIN");

        // the WHERE condition makes sure seats never go below 0, even with parallel requests
        const seatResult = await client.query(
            `UPDATE events
             SET available_seats = available_seats - $1, updated_at = NOW()
             WHERE id = $2 AND available_seats >= $1
             RETURNING id`,
            [tickets_booked, event_id]
        );

        if (seatResult.rowCount === 0) {
            await client.query("ROLLBACK");
            return null;
        }

        const result = await client.query(
            `INSERT INTO bookings (event_id, attendee_id, tickets_booked, total_price)
             VALUES ($1, $2, $3, $4)
             RETURNING *`,
            [event_id, attendee_id, tickets_booked, total_price]
        );

        await client.query("COMMIT");
        return result.rows[0];
    } catch (error) {
        await client.query("ROLLBACK");
        throw error;
    } finally {
        client.release();
    }
};

const getMyBookingsFromDB = async (attendeeId: number) => {
    const result = await pool.query(
        `SELECT bookings.id, bookings.tickets_booked, bookings.total_price, bookings.status, bookings.created_at,
                events.id AS event_id, events.title AS event_title, events.date AS event_date, events.location AS event_location
         FROM bookings
         JOIN events ON events.id = bookings.event_id
         WHERE bookings.attendee_id = $1
         ORDER BY bookings.created_at DESC, bookings.id DESC`,
        [attendeeId]
    );
    return result.rows;
};

const getBookingByIdFromDB = async (id: number) => {
    const result = await pool.query(`SELECT * FROM bookings WHERE id = $1`, [id]);
    return result.rows[0];
};

// cancels the booking and gives the seats back in one transaction
// returns null when the booking was already cancelled
const cancelBookingIntoDB = async (id: number, eventId: number, tickets: number) => {
    const client = await pool.connect();

    try {
        await client.query("BEGIN");

        const result = await client.query(
            `UPDATE bookings
             SET status = 'cancelled', updated_at = NOW()
             WHERE id = $1 AND status = 'confirmed'
             RETURNING *`,
            [id]
        );

        if (result.rowCount === 0) {
            await client.query("ROLLBACK");
            return null;
        }

        await client.query(
            `UPDATE events
             SET available_seats = available_seats + $1, updated_at = NOW()
             WHERE id = $2`,
            [tickets, eventId]
        );

        await client.query("COMMIT");
        return result.rows[0];
    } catch (error) {
        await client.query("ROLLBACK");
        throw error;
    } finally {
        client.release();
    }
};

const getSoldTicketsFromDB = async (eventId: number) => {
    const result = await pool.query(
        `SELECT COALESCE(SUM(tickets_booked), 0)::int AS sold
         FROM bookings
         WHERE event_id = $1 AND status = 'confirmed'`,
        [eventId]
    );
    return result.rows[0].sold as number;
};

const hasConfirmedBookingFromDB = async (eventId: number) => {
    const result = await pool.query(
        `SELECT id FROM bookings WHERE event_id = $1 AND status = 'confirmed' LIMIT 1`,
        [eventId]
    );
    return result.rows.length > 0;
};

export const bookingRepository = {
    createBookingIntoDB,
    getMyBookingsFromDB,
    getBookingByIdFromDB,
    cancelBookingIntoDB,
    getSoldTicketsFromDB,
    hasConfirmedBookingFromDB,
};
