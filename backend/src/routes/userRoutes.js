import { Router } from "express";
import { getUsers, updateUserRole } from "../controllers/userController.js";
import { authenticate, authorize } from "../middleware/authMiddleware.js";

const router = Router();

router.use(authenticate, authorize("admin"));

router.get("/", getUsers);
router.patch("/:id/role", updateUserRole);

export default router;
