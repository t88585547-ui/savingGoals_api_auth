import { getSavingGoals } from "../services/savingGoalsServices.js";
export const savingGoalsController = {
    getAll: async (req, res) => {
        try {
            const savingGoals = await getSavingGoals.getAll();
            res.status(200).json(savingGoals);
        }
        catch (error) {
            res.status(500).json({ error: "Internal Server Error" });
        }
    },
    create: async (req, res) => {
        try {
            const { name, targetAmount, currentAmount, imageUrl } = req.body;
            await getSavingGoals.create(name, targetAmount, currentAmount, imageUrl);
            res.status(201).json({ message: "created succesfully" });
        }
        catch (error) {
            res.status(500).json({ error: "failed to created" });
        }
    },
    addCurrentAmount: async (req, res) => {
        try {
            const { id } = req.params;
            const { currentAmount } = req.body;
            await getSavingGoals.addCurrentAmount(Number(id), Number(currentAmount));
            res.status(200).json({ message: "updated succesfully" });
        }
        catch (error) {
            res.status(500).json({ error: "failed to update" });
        }
    },
    minusCurrentAmount: async (req, res) => {
        try {
            const { id } = req.params;
            const { currentAmount } = req.body;
            await getSavingGoals.minusCurrentAmount(Number(id), Number(currentAmount));
            res.status(200).json({ message: "updated succesfully" });
        }
        catch (error) {
            res.status(500).json({ error: "failed to update" });
        }
    }
};
//# sourceMappingURL=savingGoalsController.js.map