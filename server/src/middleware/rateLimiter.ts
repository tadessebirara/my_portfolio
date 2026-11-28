import rateLimit from "express-rate-limit";

/* ============================================================
   CONTACT FORM RATE LIMITER
   ============================================================ */

// Maximum 3 contact submissions per IP per hour.

export const contactLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 3,

  standardHeaders: true,
  legacyHeaders: false,

  message: {
    success: false,
    error: "Too many inquiries from this IP. Please try again in an hour.",
  },
});

/* ============================================================
   GENERAL API RATE LIMITER
   ============================================================ */

// Maximum 100 API requests per IP per 15 minutes.
// Health endpoint is excluded from this limiter.

export const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,

  standardHeaders: true,
  legacyHeaders: false,

  skip: (req) => req.path === "/health",

  message: {
    success: false,
    error: "Too many requests. Please slow down.",
  },
});
