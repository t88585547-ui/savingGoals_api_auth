import express from "express";
import { savingGoalsController } from "../controller/savingGoalsController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
const savingGoalsRouter = express.Router();
savingGoalsRouter.use(authMiddleware);
savingGoalsRouter.get('/getAll', savingGoalsController.getAll);
savingGoalsRouter.post('/create', savingGoalsController.create);
savingGoalsRouter.put('/update/:id', savingGoalsController.update);
savingGoalsRouter.post('/update/addCurrentAmount/:id', savingGoalsController.addCurrentAmount);
savingGoalsRouter.post('/update/minusCurrentAmount/:id', savingGoalsController.minusCurrentAmount);
savingGoalsRouter.delete('/delete/:id', savingGoalsController.delete);
export default savingGoalsRouter;
//# sourceMappingURL=savingGoals.js.map