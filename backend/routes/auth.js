import express from "express";
import { authController } from "../controller/authController.js";
const authRouter = express.Router();
authRouter.post('/login', authController.login);
authRouter.post('/register', authController.register);
export default authRouter;
//# sourceMappingURL=auth.js.map