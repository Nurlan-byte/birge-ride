import { Router } from 'express';
import { createRide, getRideById, getRides, updateRide } from '../controllers/rideController.js';
import { validateId } from '../middleware/validateId.js';

const router = Router();

router.get('/', getRides);
router.post('/', createRide);
router.get('/:id', validateId, getRideById);
router.patch('/:id', validateId, updateRide);

export default router;
