import { Router } from 'express';
import {
  bookRide,
  createRide,
  deleteRide,
  getRideById,
  getRides,
  updateRide,
} from '../controllers/rideController.js';
import { validateId } from '../middleware/validateId.js';

const router = Router();

router.get('/', getRides);
router.post('/', createRide);
router.get('/:id', validateId, getRideById);
router.patch('/:id', validateId, updateRide);
router.delete('/:id', validateId, deleteRide);
router.post('/:id/book', validateId, bookRide);

export default router;
