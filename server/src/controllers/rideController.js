import * as rideModel from '../models/rideModel.js';

const TIME_FORMAT = /^([01]\d|2[0-3]):[0-5]\d$/;

export function getRides(req, res) {
  const { area, time } = req.query;

  if (area !== undefined && typeof area !== 'string') {
    return res.status(400).json({ message: 'Area must be a single value' });
  }

  if (time && !TIME_FORMAT.test(time)) {
    return res.status(400).json({ message: 'Time must be in HH:MM format' });
  }

  res.json(rideModel.findAll({ area, time }));
}

export function getRideById(req, res) {
  const id = Number(req.params.id);
  const ride = rideModel.findById(id);

  if (!ride) {
    return res.status(404).json({ message: 'Ride not found' });
  }

  res.json(ride);
}

export function createRide(req, res) {
  const { driver, area, time, seats } = req.body ?? {};

  if (typeof driver !== 'string' || !driver.trim()) {
    return res.status(400).json({ message: 'Driver must be a non-empty string' });
  }

  if (typeof area !== 'string' || !area.trim()) {
    return res.status(400).json({ message: 'Area must be a non-empty string' });
  }

  if (typeof time !== 'string' || !TIME_FORMAT.test(time)) {
    return res.status(400).json({ message: 'Time must be in HH:MM format' });
  }

  if (!Number.isInteger(seats) || seats < 1 || seats > 8) {
    return res.status(400).json({ message: 'Seats must be an integer from 1 to 8' });
  }

  const ride = rideModel.create({ driver: driver.trim(), area: area.trim(), time, seats });
  res.status(201).json(ride);
}

export function updateRide(req, res) {
  const { driver, area, time, seats } = req.body ?? {};

  if (driver === undefined && area === undefined && time === undefined && seats === undefined) {
    return res.status(400).json({ message: 'Send at least one of driver, area, time, seats' });
  }

  if (driver !== undefined && (typeof driver !== 'string' || !driver.trim())) {
    return res.status(400).json({ message: 'Driver must be a non-empty string' });
  }

  if (area !== undefined && (typeof area !== 'string' || !area.trim())) {
    return res.status(400).json({ message: 'Area must be a non-empty string' });
  }

  if (time !== undefined && (typeof time !== 'string' || !TIME_FORMAT.test(time))) {
    return res.status(400).json({ message: 'Time must be in HH:MM format' });
  }

  if (seats !== undefined && (!Number.isInteger(seats) || seats < 0 || seats > 8)) {
    return res.status(400).json({ message: 'Seats must be an integer from 0 to 8' });
  }

  const id = Number(req.params.id);
  const ride = rideModel.update(id, { driver: driver?.trim(), area: area?.trim(), time, seats });

  if (!ride) {
    return res.status(404).json({ message: 'Ride not found' });
  }

  res.json(ride);
}

export function deleteRide(req, res) {
  const id = Number(req.params.id);

  if (!rideModel.remove(id)) {
    return res.status(404).json({ message: 'Ride not found' });
  }

  res.status(204).end();
}

export function bookRide(req, res) {
  const id = Number(req.params.id);
  const ride = rideModel.findById(id);

  if (!ride) {
    return res.status(404).json({ message: 'Ride not found' });
  }

  if (ride.seats === 0) {
    return res.status(400).json({ message: 'No seats left' });
  }

  res.json(rideModel.update(id, { seats: ride.seats - 1 }));
}
