import express from 'express';
import rideRoutes from './routes/rideRoutes.js';

const app = express();

app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/rides', rideRoutes);

export default app;
