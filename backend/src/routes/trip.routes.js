import express from 'express';
import { createTrip, getAllTrips, getTrip, updateTrip, deleteTrip } from '../controllers/trip.controller.js';
import { protect } from '../middleware/auth.middleware.js';

const router = express.Router();

router.use(protect);

router
  .route('/')
  .get(getAllTrips)
  .post(createTrip);

router
  .route('/:id')
  .get(getTrip)
  .patch(updateTrip)
  .delete(deleteTrip);

export default router;
