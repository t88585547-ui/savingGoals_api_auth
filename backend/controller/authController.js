import { authServices } from "../services/authServices.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
export const authController = {
    login: async (req, res) => {
        const { username, password } = req.body;
        const user = await authServices.login(username);
        if (!user || !bcrypt.compareSync(password, user.password)) {
            return res.status(401).json({ error: "Invalid username or password" });
        }
        const token = jwt.sign({ id: user.id, username: user.username, role: user.role }, process.env.SECRET_KEY, { expiresIn: "1h" });
        res.status(200).json({ token });
    },
    register: async (req, res) => {
        const { username, password } = req.body;
        const existingUser = await authServices.login(username);
        if (existingUser) {
            return res.status(400).json({ error: "Username already exists" });
        }
        const hashedPassword = bcrypt.hashSync(password, 10);
        await authServices.register(username, hashedPassword);
        res.status(201).json({ message: "User registered successfully" });
    }
};
//# sourceMappingURL=authController.js.map