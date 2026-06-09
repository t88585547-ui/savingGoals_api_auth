import type { Request,Response } from "express";
import { getSavingGoals } from "../services/savingGoalsServices.js";


export const savingGoalsController = {

    getAll: async (req: Request, res: Response) => {
        try {
            const savingGoals = await getSavingGoals.getAll();
            res.status(200).json(savingGoals);
        } catch (error) {
            res.status(500).json({ error: "Internal Server Error" });
        }
    },
    create: async (req: Request, res: Response) => {
        try {
            const { name, targetAmount,currentAmount, imageUrl, date } = req.body;
            await getSavingGoals.create(name, targetAmount, currentAmount, imageUrl, date);
            res.status(201).json({message: "created succesfully"})
        } catch (error) {
            res.status(500).json({error: "failed to created"})
        }
    },
    addCurrentAmount: async (req: Request, res: Response) => {
        try {
            const { id } = req.params;
            const { currentAmount } = req.body;
            await getSavingGoals.addCurrentAmount(Number(id), Number(currentAmount));
            res.status(200).json({message: "updated succesfully"})
        } catch (error) {
            res.status(500).json({error: "failed to update"})
        }
    },
    minusCurrentAmount: async (req: Request, res: Response) => {
        try {
            const { id } = req.params;
            const { currentAmount } = req.body;
            await getSavingGoals.minusCurrentAmount(Number(id), Number(currentAmount));
            res.status(200).json({message: "updated succesfully"})
        } catch (error) {
            res.status(500).json({error: "failed to update"})
        }
    },
    delete: async (req: Request, res: Response) => {
        try {
            const { id } = req.params;
            await getSavingGoals.delete(Number(id));
            res.status(200).json({message: "deleted succesfully"})
        } catch (error) {
            res.status(500).json({error: "failed to delete"})
        }
    }
}