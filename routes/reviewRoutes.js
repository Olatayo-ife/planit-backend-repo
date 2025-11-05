import express from "express";
import { addReview } from "../controllers/reviewController.js";

const router = express.Router();

router.post("/add", (req, res, next) => {
  console.log("🟢 Route hit! Body:", req.body);
  next();
}, addReview);

export default router;
