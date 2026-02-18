import { Router } from "express";
import { getHealthCheck, getHello } from "../controllers/test.controller";

const router = Router();

router.get("/health", getHealthCheck);
router.get("/hello", getHello);

export default router;
