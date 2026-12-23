import { Router } from 'express';
import { getRideById, getRides } from '../controllers/rideController.js';

const router = Router();

router.get('/', getRides);
router.get('/:id', getRideById);

export default router;
