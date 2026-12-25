import { Router } from "express";
import {
    getCurrentUser,
    login,
    logout,
    register
} from "../controllers/authController.js";
import { authenticate } from "../middleware/authMiddleware.js";
import { checkFileSignature } from "../middleware/checkFileSignature.js";
import { uploadAvatar } from "../middleware/upload.js";

const router = Router();

router.post("/register", uploadAvatar, checkFileSignature, register);
router.post("/login", login);
router.post("/logout", logout);
router.get("/me", authenticate, getCurrentUser);

export default router;
