import express from "express";
import { createDispute, getDispute, updateDispute } from "../controllers/disputeController.js";
const router = express.Router();

router.post("/", createDispute);
router.get("/:id", getDispute);
router.patch("/:id", updateDispute);

export default router;
