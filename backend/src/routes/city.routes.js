import express from 'express';
import { getAllCities, getCity } from '../controllers/city.controller.js';

const router = express.Router();

router
  .route('/')
  .get(getAllCities);

router
  .route('/:id')
  .get(getCity);

export default router;
