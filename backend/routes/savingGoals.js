import express from "express";
import { savingGoalsController } from "../controller/savingGoalsController.js";
const savingGoalsRouter = express.Router();
savingGoalsRouter.get('/getAll', savingGoalsController.getAll);
savingGoalsRouter.put('/create', savingGoalsController.create);
savingGoalsRouter.post('/update/addCurrentAmount/:id', savingGoalsController.addCurrentAmount);
savingGoalsRouter.post('/update/minusCurrentAmount/:id', savingGoalsController.minusCurrentAmount);
export default savingGoalsRouter;
//# sourceMappingURL=savingGoals.js.map