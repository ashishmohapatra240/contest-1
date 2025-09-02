import { Router } from "express";
import { verify, login } from "../controllers/auth.controller.js";

const router: Router = Router();

router.post("/login", login);
router.get("/verify/:token", verify);

export default router;