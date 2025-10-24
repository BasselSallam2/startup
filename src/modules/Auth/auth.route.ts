import { Router } from "express";
import { authController } from "./auth.controller";
import { createUserValidation } from "./auth.validator";

const router = Router();

router.route("/login").post(authController.login);
router.route("/signup/:type").post(createUserValidation , authController.signup);

export { router as authRouter };
