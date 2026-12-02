export interface IBooking {
    event_id: number;
    tickets_booked: number;
}

export interface ICreateBooking extends IBooking {
    attendee_id: number;
    total_price: string;
}
