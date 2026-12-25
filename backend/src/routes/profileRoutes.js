import { Router } from "express";
import {
    deleteAvatar,
    updateAvatar,
    updateProfile
} from "../controllers/profileController.js";
import { authenticate } from "../middleware/authMiddleware.js";
import { checkFileSignature } from "../middleware/checkFileSignature.js";
import { uploadAvatar } from "../middleware/upload.js";

const router = Router();

router.use(authenticate);

router.put("/", updateProfile);
router.put("/avatar", uploadAvatar, checkFileSignature, updateAvatar);
router.delete("/avatar", deleteAvatar);

export default router;
