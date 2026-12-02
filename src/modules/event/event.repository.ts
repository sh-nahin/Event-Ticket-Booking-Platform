import { pool } from "../../config/db";
import { IEvent } from "./event.interface";

const createEventIntoDB = async (payload: IEvent, organizerId: number) => {
    const { title, description, category, date, location, total_seats, price } = payload;
    const result = await pool.query(
        `INSERT INTO events (title, description, category, date, location, total_seats, available_seats, price, organizer_id)
         VALUES ($1, $2, $3, $4, $5, $6, $6, $7, $8)
         RETURNING *`,
        [title, description, category, date, location, total_seats, total_seats, price, organizerId]
    );
    return result.rows[0];
};

const getAllEventsFromDB = async (search?: string) => {
    if (search) {
        const result = await pool.query(
            `SELECT * FROM events
             WHERE title ILIKE $1 OR description ILIKE $1
             ORDER BY created_at DESC, id DESC`,
            [`%${search}%`]
        );
        return result.rows;
    }

    const result = await pool.query(`SELECT * FROM events ORDER BY created_at DESC, id DESC`);
    return result.rows;
};

const getEventByIdFromDB = async (id: number) => {
    const result = await pool.query(`SELECT * FROM events WHERE id = $1`, [id]);
    return result.rows[0];
};

const getEventWithOrganizerFromDB = async (id: number) => {
    const result = await pool.query(
        `SELECT events.*, users.name AS organizer_name, users.email AS organizer_email
         FROM events
         JOIN users ON users.id = events.organizer_id
         WHERE events.id = $1`,
        [id]
    );
    return result.rows[0];
};

const updateEventIntoDB = async (id: number, payload: Record<string, unknown>) => {
    const allowedFields = ["title", "description", "category", "date", "location", "total_seats", "available_seats", "price"];
    const fields = Object.keys(payload).filter((key) => allowedFields.includes(key) && payload[key] !== undefined);

    const setQuery = fields.map((field, index) => `${field} = $${index + 1}`).join(", ");
    const values = fields.map((field) => payload[field]);

    const result = await pool.query(
        `UPDATE events
         SET ${setQuery}, updated_at = NOW()
         WHERE id = $${fields.length + 1}
         RETURNING *`,
        [...values, id]
    );
    return result.rows[0];
};

const deleteEventFromDB = async (id: number) => {
    await pool.query(`DELETE FROM events WHERE id = $1`, [id]);
};

export const eventRepository = {
    createEventIntoDB,
    getAllEventsFromDB,
    getEventByIdFromDB,
    getEventWithOrganizerFromDB,
    updateEventIntoDB,
    deleteEventFromDB,
};
