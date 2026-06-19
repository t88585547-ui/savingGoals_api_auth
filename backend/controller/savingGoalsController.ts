import type { Request, Response } from "express";
import { getSavingGoals } from "../services/savingGoalsServices.js";

export const savingGoalsController = {
    getAll: async (req: Request, res: Response) => {
        try {
            const userId = (req as any).user.id;
            const role = (req as any).user.role;
            
            console.log("GetAll - userId:", userId, "role:", role);
            
            const savingGoals = await getSavingGoals.getAll(userId, role);
            console.log("GetAll - results:", savingGoals);
            
            res.status(200).json(savingGoals);
        } catch (error: any) {
            console.error("GetAll error:", error.message);
            res.status(500).json({ error: "Internal Server Error" });
        }
    },
    create: async (req: Request, res: Response) => {
        try {
            const userId = (req as any).user.id;
            const { name, targetAmount, currentAmount, imageUrl, date } = req.body;
            
            console.log("Create - userId:", userId, "data:", { name, targetAmount, currentAmount, imageUrl, date });
            
            if (!name || !targetAmount || !date) {
                return res.status(400).json({ error: "Missing required fields: name, targetAmount, date" });
            }
            
            const result = await getSavingGoals.create(name, Number(targetAmount), Number(currentAmount), imageUrl, date, userId);
            console.log("Create - result:", result);
            
            res.status(201).json({ message: "created successfully" });
        } catch (error: any) {
            console.error("Create error:", error.message);
            res.status(500).json({ error: "failed to create", details: error.message });
        }
    },
    addCurrentAmount: async (req: Request, res: Response) => {
        try { 
            const userId = (req as any).user.id;
            const role = (req as any).user.role;
            const { id } = req.params;
            const { currentAmount } = req.body;
            
            const result = await getSavingGoals.addCurrentAmount(Number(id), Number(currentAmount), userId, role);
            
            if (result.changes === 0) {
                return res.status(403).json({ error: "Access denied or Goal not found" });
            }
            res.status(200).json({ message: "updated successfully" });
        } catch (error) {
            res.status(500).json({ error: "failed to update" });
        }
    },
    minusCurrentAmount: async (req: Request, res: Response) => {
        try {
            const userId = (req as any).user.id;
            const role = (req as any).user.role;
            const { id } = req.params;
            const { currentAmount } = req.body;
            
            const result = await getSavingGoals.minusCurrentAmount(Number(id), Number(currentAmount), userId, role);
            
            if (result.changes === 0) {
                return res.status(403).json({ error: "Access denied or Goal not found" });
            }
            res.status(200).json({ message: "updated successfully" });
        } catch (error) {
            res.status(500).json({ error: "failed to update" });
        }
    },
    delete: async (req: Request, res: Response) => {
        try {
            const userId = (req as any).user.id;
            const role = (req as any).user.role; // 🔥 ดึงสิทธิ์ออกมา
            const { id } = req.params;
            
            const result = await getSavingGoals.delete(Number(id), userId, role);
            
            if (result.changes === 0) {
                return res.status(403).json({ error: "Access denied or Goal not found" });
            }
            
            res.status(200).json({ message: "deleted successfully" });
        } catch (error) {
            res.status(500).json({ error: "failed to delete" });
        }
    }
}