import { db } from '../db.js';

export const getSavingGoals = {
    // 1. การดูข้อมูล
    getAll: async (userId: number, role: string) => {
        if (role === 'admin') {
            return await db.all('SELECT * FROM savingGoal'); // Admin เห็นทั้งหมดของทุกคน
        }
        return await db.all('SELECT * FROM savingGoal WHERE user_id = ?', [userId]); // User ทั่วไปเห็นแค่ของตัวเอง
    },

    // 2. การสร้างข้อมูล 
    create: async (name: string, targetAmount: number, currentAmount: number, imageUrl: string, date: string, userId: number) => {
        return await db.run(
            "INSERT INTO savingGoal (name, targetAmount, currentAmount, imageUrl, date, user_id) VALUES (?,?,?,?,?,?)",
            [name, targetAmount, currentAmount, imageUrl, date, userId]
        );
    },

    update: async (id: number, name: string, targetAmount: number, currentAmount: number, date: string, userId: number, role: string) => {
        if (role === 'admin') {
            return await db.run(
                "UPDATE savingGoal SET name = ?, targetAmount = ?, currentAmount = ?, date = ? WHERE id = ?",
                [name, targetAmount, currentAmount, date, id]
            );
        }
        return await db.run(
            "UPDATE savingGoal SET name = ?, targetAmount = ?, currentAmount = ?, date = ? WHERE id = ? AND user_id = ?",
            [name, targetAmount, currentAmount, date, id, userId]
        );
    },

    // 3. การอัปเดต/แก้ไขเงิน
    addCurrentAmount: async (id: number, currentAmount: number, userId: number, role: string) => {
        if (role === 'admin') {
            return await db.run("UPDATE savingGoal SET currentAmount = currentAmount + ? WHERE id = ?", [currentAmount, id]);
        }
        return await db.run("UPDATE savingGoal SET currentAmount = currentAmount + ? WHERE id = ? AND user_id = ?", [currentAmount, id, userId]);
    },

    minusCurrentAmount: async (id: number, currentAmount: number, userId: number, role: string) => {
        if (role === 'admin') {
            return await db.run("UPDATE savingGoal SET currentAmount = currentAmount - ? WHERE id = ?", [currentAmount, id]);
        }
        return await db.run("UPDATE savingGoal SET currentAmount = currentAmount - ? WHERE id = ? AND user_id = ?", [currentAmount, id, userId]);
    },

    // 4. การลบข้อมูล (ถ้าเป็นแอดมินลบด้วย ID ได้เลย ถ้าเป็นยูสเซอร์ต้องระบุ user_id เจ้าของด้วย)
    delete: async (id: number, userId: number, role: string) => {
        if (role === 'admin') {
            return await db.run("DELETE FROM savingGoal WHERE id = ?", [id]); // Admin ลบไอดีไหนก็ได้
        }
        // User ทั่วไป ลบได้เฉพาะอันที่ id ตรง และตัวเองเป็นเจ้าของ (user_id ตรงกัน)
        return await db.run("DELETE FROM savingGoal WHERE id = ? AND user_id = ?", [id, userId]);
    }
}