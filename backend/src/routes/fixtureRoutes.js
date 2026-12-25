import { Router } from "express";
import {
    createFixture,
    deleteFixture,
    deleteFixtureBrief,
    downloadFixtureBrief,
    getFixtureById,
    getFixtures,
    updateFixture,
    uploadFixtureBrief
} from "../controllers/fixtureController.js";
import { authenticate, authorize } from "../middleware/authMiddleware.js";
import { checkFileSignature } from "../middleware/checkFileSignature.js";
import { uploadPdf } from "../middleware/upload.js";

const router = Router();

router.get("/", getFixtures);
router.get("/:id", getFixtureById);
router.get("/:id/brief", downloadFixtureBrief);

router.post("/", authenticate, authorize("admin"), createFixture);
router.put("/:id", authenticate, authorize("admin"), updateFixture);
router.delete("/:id", authenticate, authorize("admin"), deleteFixture);

router.put(
    "/:id/brief",
    authenticate,
    authorize("admin"),
    uploadPdf,
    checkFileSignature,
    uploadFixtureBrief
);
router.delete("/:id/brief", authenticate, authorize("admin"), deleteFixtureBrief);

export default router;
