import express from "express";
import { LoginController, SignUpController } from "../controllers/authController.js";


const router = express.Router()

router.post('/signup', SignUpController)
router.post('/login', LoginController)

export default router