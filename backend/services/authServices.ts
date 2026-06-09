import { register } from "node:module";
import { db } from "../db.js";

export const authServices = {
    register: async (username: string, password: string) => {
        return await db.run(
            "INSERT INTO users (username, password) VALUES (?,?)",
            [username, password]
        );
    },
    login: async (username: string) => {
        return await db.get("SELECT * FROM users WHERE username = ?", [username]);
    }
}