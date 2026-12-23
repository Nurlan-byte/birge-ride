import * as rideModel from '../models/rideModel.js';

const TIME_FORMAT = /^([01]\d|2[0-3]):[0-5]\d$/;

export function getRides(req, res) {
  const { area, time } = req.query;

  if (area !== undefined && typeof area !== 'string') {
    return res.status(400).json({ message: 'Area must be a single value' });
  }

  if (time !== undefined && !TIME_FORMAT.test(time)) {
    return res.status(400).json({ message: 'Time must be in HH:MM format' });
  }

  res.json(rideModel.findAll({ area, time }));
}

export function getRideById(req, res) {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id < 1) {
    return res.status(400).json({ message: 'Ride id must be a positive integer' });
  }

  const ride = rideModel.findById(id);

  if (!ride) {
    return res.status(404).json({ message: 'Ride not found' });
  }

  res.json(ride);
}
