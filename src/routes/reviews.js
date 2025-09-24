import { Router } from "express";
import { listReviews, createReview, deleteReview } from "../controllers/reviewsController.js";

const router = Router();

router.get("/films/:film_id/reviews", listReviews);
router.post("/films/:film_id/reviews", createReview);
router.delete("/:id", deleteReview);

export default router;
