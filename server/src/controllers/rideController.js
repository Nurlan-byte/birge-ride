import * as rideModel from '../models/rideModel.js';

export function getRides(req, res) {
  res.json(rideModel.findAll());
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
