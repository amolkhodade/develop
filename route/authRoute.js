import express from "express";
import {signupUser, userLogin} from "../controller/authController.js";

const router = express.Router();

router.post("/signup", signupUser);

router.post("/login", userLogin)

export default router;
