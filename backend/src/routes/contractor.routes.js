import {Router} from "express";
import { registerContractor,loginContractor,logoutContractor,refreshAccessToken,getContractor } from "../controllers/contractor.controller.js";
import verifyJWTContractor from "../middlewares/auth.middleware.contractor.js";
import { showWorkOrder,applyForJobByContractor,postWorkPlan,postInvoice,fetchOrdersForContractors,searchJobs } from "../controllers/jobOrders.controller.js";
import upload from "../middlewares/multer.middleware.js" 
const router=Router()
router.route("/register").post(registerContractor);
router.route("/login").post(loginContractor);
router.route("/logout").get(verifyJWTContractor,logoutContractor);
router.route("/RAT").get(refreshAccessToken)
router.route("/showWorkOrder/:workOrderid").get(verifyJWTContractor,showWorkOrder);
router.route("/applyForJob/:id").post(upload.single('pdf'),verifyJWTContractor,applyForJobByContractor);
router.route("postWorkPlan/:workOrderid").post(upload.single('pdf'),verifyJWTContractor,postWorkPlan);
router.route("postInvoice/:workOrderid").post(upload.single('pdf'),verifyJWTContractor,postInvoice);
router.route("/fetchOrders").get(verifyJWTContractor,fetchOrdersForContractors);
router.route("/search").get(verifyJWTContractor,searchJobs);
router.route("/get").get(verifyJWTContractor,getContractor)
export default router

