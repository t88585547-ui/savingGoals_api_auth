import sqlite3 from "sqlite3";
import { open, Database } from "sqlite";
export let db;
export const connectDatabase = async () => {
    if (db)
        return db;
    db = await open({
        filename: "db.sqlite",
        driver: sqlite3.Database
    });
    await db.exec(`
        CREATE TABLE IF NOT EXISTS savingGoal (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            targetAmount REAL NOT NULL,
            currentAmount REAL NOT NULL DEFAULT 0,
            imageUrl TEXT,
            date TEXT NOT NULL,
            user_id INTEGER,
            FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE

        )    
    `);
    await db.exec(`
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT NOT NULL UNIQUE,
            password TEXT NOT NULL,
            role TEXT NOT NULL DEFAULT 'user'
        )
    `);
    console.log("Database connected and tables created if they didn't exist.");
    return db;
};
//# sourceMappingURL=db.js.map