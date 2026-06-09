import express from 'express';
import savingGoalsRouter from './savingGoals.js';
import authRouter from './auth.js';

const router = express.Router();

router.use('/savingGoals', savingGoalsRouter);
router.use('/auth', authRouter);

export default router;