import express from "express";
import authController from "../controllers/auth_controller";
import { authenticate } from "../middlewares/auth_middleware";
import { limitResetEmails } from "../middlewares/emailRateLimit";
const router= express.Router();

router.post("/register", authController.register);
router.post("/login", authController.login);
router.post(
  "/forgotPassword",
  limitResetEmails,
  authController.forgotPassword,
);
router.get("/logout", authController.logout);
router.get("/refresh", authController.refreshToken);
router.delete("/account", authenticate, authController.deleteAccount);
router.put("/changePassword", authenticate, authController.changePassword);
router.post("/googleLogin", authController.googleLogin);
export default router;
