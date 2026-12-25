import { Router } from "express";
import {
    createPrediction,
    deletePrediction,
    getPredictionById,
    getPredictions,
    updatePrediction
} from "../controllers/predictionController.js";
import { authenticate } from "../middleware/authMiddleware.js";

const router = Router();

router.use(authenticate);

router.get("/", getPredictions);
router.get("/:id", getPredictionById);
router.post("/", createPrediction);
router.put("/:id", updatePrediction);
router.delete("/:id", deletePrediction);

export default router;
