import express from 'express';
import { errorHandler, notFoundHandler } from './middleware/error.middleware';

const app = express();

app.use(express.json());

app.get('/', (_req, res) => {
  res.json({ success: true, message: 'Event & Ticket Booking API is running' });
});

app.use(notFoundHandler);
app.use(errorHandler); // always last

export default app;