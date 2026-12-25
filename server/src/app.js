import express from 'express';
import { logger } from './middleware/logger.js';
import rideRoutes from './routes/rideRoutes.js';

const app = express();

app.use(logger);
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/rides', rideRoutes);

export default app;
