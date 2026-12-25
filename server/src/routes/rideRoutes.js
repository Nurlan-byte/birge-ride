import { Router } from 'express';
import {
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

export default router;
