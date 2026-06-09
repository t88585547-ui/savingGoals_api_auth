import { db } from '../db.js';
export const getSavingGoals = {
    getAll: async () => {
        return await db.all('SELECT * FROM savingGoal');
    },
    create: async (name, targetAmount, currentAmount, imageUrl) => {
        return await db.run("INSERT INTO savingGoal (name, targetAmount, currentAmount, imageUrl) VALUES (?,?,?,?)", [name, targetAmount, currentAmount, imageUrl]);
    },
    addCurrentAmount: async (id, currentAmount) => {
        return await db.run("UPDATE savingGoal SET currentAmount = currentAmount + ? WHERE id = ?", [currentAmount, id]);
    },
    minusCurrentAmount: async (id, currentAmount) => {
        return await db.run("UPDATE savingGoal SET currentAmount = currentAmount - ? WHERE id = ?", [currentAmount, id]);
    }
};
//# sourceMappingURL=savingGoalsServices.js.map