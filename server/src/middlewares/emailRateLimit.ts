import { Request, Response, NextFunction } from "express";
import { incrementWithExpiry } from "../services/Redis_service";

const MAX_EMAILS = 3;
const WINDOW_SECONDS = 15 * 60;

// Stops anyone from flooding a mailbox with password reset emails
const limitResetEmails = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const email = String(req.body?.email ?? "")
    .trim()
    .toLowerCase();
  try {
    const count = await incrementWithExpiry(
      `resetEmail:${email}`,
      WINDOW_SECONDS,
    );
    if (count > MAX_EMAILS) {
      return res
        .status(429)
        .json({ error: "Too many requests. Try again in 15 minutes." });
    }
  } catch (error: any) {
    // Redis being down should not block users from recovering their account
    console.error("Email rate limit unavailable:", error.message);
  }
  next();
};

export { limitResetEmails };
