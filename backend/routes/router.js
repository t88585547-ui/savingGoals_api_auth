import express from 'express';
import savingGoalsRouter from './savingGoals.js';
const router = express.Router();
router.use('/savingGoals', savingGoalsRouter);
export default router;
//# sourceMappingURL=router.js.map