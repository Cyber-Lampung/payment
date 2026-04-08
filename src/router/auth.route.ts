import { Router } from "express";
// import { loginController } from "../controllers/auth.controller";
import { AuthController } from "../controllers/auth.controller";

const router = Router();

const auth = new AuthController();

router.post("/login", auth.loginController);

export default router;
