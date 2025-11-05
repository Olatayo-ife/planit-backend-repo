import express from "express";
import { sendMessage, getMessages } from "../controllers/chatController.js";
const router = express.Router();

router.post("/send", sendMessage);
router.get("/:chatId/messages", getMessages);

export default router;
