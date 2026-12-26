import path from 'node:path';
import express from 'express';
import { errorHandler } from './middleware/errorHandler.js';
import { logger } from './middleware/logger.js';
import { notFound } from './middleware/notFound.js';
import rideRoutes from './routes/rideRoutes.js';

const app = express();

app.use(logger);
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/rides', rideRoutes);

app.use(express.static(path.join(import.meta.dirname, '../../client')));

app.use(notFound);
app.use(errorHandler);

export default app;
