import express from "express";
import { register, login, logout } from "../controllers/authController.js";
import { isAuthenticated } from "../middleware/authMiddleware.js";
import { getProfile } from "../controllers/authController.js";
import { updateProfile, forgotPassword, resetPassword } from "../controllers/authController.js";   
import { singleUpload } from "../middleware/multer.js";
import { getCompanies, registerCompany, getCompanyById, updateCompany } from "../controllers/companyController.js";
import { createJob, getAdminJobs, getAllJobs, getJobById } from "../controllers/jobControllers.js";
import { applyJob, getAppliedJobs, getApplicants, updateStatus, } from "../controllers/applicationController.js";
import { updateJob } from "../controllers/jobControllers.js"
import { deleteJob, getDashboardStats} from "../controllers/jobControllers.js"

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.post("/logout", logout);
router.get("/profile", isAuthenticated, getProfile);
router.put("/profile/update", isAuthenticated, singleUpload, updateProfile);

router.get("/companies", isAuthenticated, getCompanies);
router.post("/company/register", isAuthenticated, registerCompany);
router.get("/company/:id", isAuthenticated, getCompanyById);    
router.put("/company/:id", isAuthenticated, singleUpload, updateCompany);

router.post("/job/create", isAuthenticated, createJob);
router.get("/jobs", isAuthenticated, getAllJobs);
router.get("/job/:id", isAuthenticated, getJobById);
router.get("/admin/jobs", isAuthenticated, getAdminJobs);
router.put("/job/:id", isAuthenticated, updateJob);
router.delete("/job/:id", isAuthenticated, deleteJob);

router.post("/job/apply/:id", isAuthenticated, applyJob);
router.get("/applied/jobs", isAuthenticated, getAppliedJobs);
router.get("/job/:id/applicants", isAuthenticated, getApplicants);
router.post("/application/status/:id/update",isAuthenticated,updateStatus);

router.post("/forgot-password", forgotPassword);
router.post("/reset-password/:token", resetPassword);
router.get ("/dashboard/stats", isAuthenticated, getDashboardStats)

export default router;