import { Router } from "express";
import {
    createClub,
    deleteClub,
    deleteClubDossier,
    downloadClubDossier,
    followClub,
    getClubById,
    getClubFollowers,
    getClubs,
    unfollowClub,
    updateClub,
    uploadClubDossier
} from "../controllers/clubController.js";
import { authenticate, authorize } from "../middleware/authMiddleware.js";
import { checkFileSignature } from "../middleware/checkFileSignature.js";
import { uploadPdf } from "../middleware/upload.js";

const router = Router();

router.use(authenticate);

router.get("/", getClubs);
router.get("/:id", getClubById);
router.post("/", authorize("admin"), createClub);
router.put("/:id", authorize("admin"), updateClub);
router.delete("/:id", authorize("admin"), deleteClub);

router.put(
    "/:id/dossier",
    authorize("admin"),
    uploadPdf,
    checkFileSignature,
    uploadClubDossier
);
router.delete("/:id/dossier", authorize("admin"), deleteClubDossier);
router.get("/:id/dossier", downloadClubDossier);

router.post("/:id/follow", authorize("fan"), followClub);
router.delete("/:id/follow", authorize("fan"), unfollowClub);
router.get("/:id/followers", authorize("admin"), getClubFollowers);

export default router;
