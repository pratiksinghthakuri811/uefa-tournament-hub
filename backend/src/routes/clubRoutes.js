import { Router } from "express";
import {
    createClub,
    deleteClub,
    getClubById,
    getClubs,
    updateClub
} from "../controllers/clubController.js";
import { authenticate, authorize } from "../middleware/authMiddleware.js";

const router = Router();

router.use(authenticate);

router.get("/", getClubs);
router.get("/:id", getClubById);

router.post("/", authorize("admin"), createClub);
router.put("/:id", authorize("admin"), updateClub);
router.delete("/:id", authorize("admin"), deleteClub);

export default router;
