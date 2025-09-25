import express from "express";
import { GetAllMessageController } from "../controllers/messageController.js";


const router = express.Router()

router.get('/all', GetAllMessageController )

export default router