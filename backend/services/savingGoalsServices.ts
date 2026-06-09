import { db } from '../db.js';

export const getSavingGoals = {

    getAll: async () => {
        return await db.all('SELECT * FROM savingGoal');
    },
    create: async (name: string, targetAmount: string, currentAmount: Number, imageUrl: string, date: string) => {
        return await db.run(
            "INSERT INTO savingGoal (name, targetAmount, currentAmount, imageUrl, date) VALUES (?,?,?,?,?)",
            [name,targetAmount,currentAmount,imageUrl,date]
        )
    },
    addCurrentAmount: async (id: Number, currentAmount: Number) => {
        return await db.run(
            "UPDATE savingGoal SET currentAmount = currentAmount + ? WHERE id = ?",
           [currentAmount, id])
    },
    minusCurrentAmount: async (id: Number, currentAmount: Number) => {
        return await db.run(
            "UPDATE savingGoal SET currentAmount = currentAmount - ? WHERE id = ?",
           [currentAmount, id])
    },
    delete: async (id: Number) => {
        return await db.run(
            "DELETE FROM savingGoal WHERE id = ?",
           [id])
    }
}