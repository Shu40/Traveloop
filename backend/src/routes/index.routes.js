import authRoutes from './auth.routes.js';
import userRoutes from './user.routes.js';
import tripRoutes from './trip.routes.js';
import cityRoutes from './city.routes.js';

import express from 'express';

const router = express.Router();

router.get('/health', (req, res) => {
    res.status(200).json({ success: true, message: 'Server is healthy' });
});

router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/trips', tripRoutes);
router.use('/cities', cityRoutes);

export default router;
