import express from 'express';
import { updateProfile, deleteAccount } from '../controllers/user.controller.js';
import { protect } from '../middleware/auth.middleware.js';

const router = express.Router();

router.use(protect);

router.patch('/updateMe', updateProfile);
router.delete('/deleteMe', deleteAccount);

export default router;
