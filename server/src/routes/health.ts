import { Router } from "express";

const router = Router();

/* ============================================================
   API HEALTH CHECK
   ============================================================ */

router.get("/", (_req, res) => {
  res.status(200).json({
    success: true,
    status: "healthy",
    service: "portfolio-api",
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
  });
});

export default router;
