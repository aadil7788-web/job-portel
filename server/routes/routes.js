import express from "express";
import { register, login, logout } from "../controllers/authController.js";
import { isAuthenticated } from "../middleware/authMiddleware.js";
import { getProfile } from "../controllers/authController.js";
import { updateProfile } from "../controllers/authController.js";   
import { singleUpload } from "../middleware/multer.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.post("/logout", logout);
router.get("/profile", isAuthenticated, getProfile);
// router.put("/profile/update", isAuthenticated, updateProfile);
router.put("/profile/update", isAuthenticated, singleUpload, updateProfile);
export default router;