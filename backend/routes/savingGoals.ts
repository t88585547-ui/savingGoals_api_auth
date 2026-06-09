import express from "express";
import { savingGoalsController } from "../controller/savingGoalsController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { adminChecker } from "../middleware/adminChecker.js";
const savingGoalsRouter = express.Router();

savingGoalsRouter.use(authMiddleware);
savingGoalsRouter.get('/getAll', savingGoalsController.getAll);
savingGoalsRouter.put('/create', adminChecker, savingGoalsController.create);
savingGoalsRouter.post('/update/addCurrentAmount/:id', adminChecker, savingGoalsController.addCurrentAmount);
savingGoalsRouter.post('/update/minusCurrentAmount/:id', adminChecker, savingGoalsController.minusCurrentAmount);
export default savingGoalsRouter;