import { Router } from "express";
import { usersRouter } from "@modules/Users/users.routes";
import { authRouter } from "@modules/Auth/auth.route";
import { Cache } from "@config/redis/init";



const router = Router();

router.use("/user", usersRouter);
router.use("/auth", authRouter);
router.get("/clearCache", (req, res) => {
    Cache.clear();
    res.status(200).json({ message: "Cache cleared" });
});

router.get('/health', (req, res) => {
    res.status(200).json({ status: 'OK' });
});

export default router;
