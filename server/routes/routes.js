import express from "express";
import { register, login, logout } from "../controllers/authController.js";
import { isAuthenticated } from "../middleware/authMiddleware.js";
import { getProfile } from "../controllers/authController.js";
import { updateProfile } from "../controllers/authController.js";   
import { singleUpload } from "../middleware/multer.js";
import { getCompanies, registerCompany, getCompanyById, updateCompany } from "../controllers/companyController.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.post("/logout", logout);
router.get("/profile", isAuthenticated, getProfile);
router.get("/companies", isAuthenticated, getCompanies);
// router.put("/profile/update", isAuthenticated, updateProfile);
router.put("/profile/update", isAuthenticated, singleUpload, updateProfile);

router.post("/company/register", isAuthenticated, registerCompany);
router.get("/company/:id", isAuthenticated, getCompanyById);    
router.get("/companies", isAuthenticated, getCompanies);   

router.put("/company/:id", isAuthenticated, updateCompany);

export default router;