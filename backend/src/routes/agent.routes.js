import {Router} from "express";
import { registerAgent,loginAgent,logoutAgent,refreshAccessToken,getAgent } from "../controllers/agent.controller.js";
import verifyJWTAgent from "../middlewares/auth.middleware.agent.js";
import { submitJobByAgent,showWorkOrder,assignjob,showJob,fetchJobsForAgent,approveWorkPlan } from "../controllers/jobOrders.controller.js";
const router=Router()
router.route("/register").post(registerAgent);
router.route("/login").post(loginAgent);
router.route("/logout").get(verifyJWTAgent,logoutAgent);
router.route("/RAT").get(refreshAccessToken)
router.route("/showWorkOrder/:workOrderid").get(verifyJWTAgent,showWorkOrder);
router.route("/submitJob").post(verifyJWTAgent,submitJobByAgent);
router.route("/assignJob/:jobId/:workOrderId").post(verifyJWTAgent,assignjob);
router.route("/showJob/:jobid").get(verifyJWTAgent,showJob);
router.route("/fetchJobs").get(verifyJWTAgent,fetchJobsForAgent)
router.route("/approve/:workOrderId").post(verifyJWTAgent,approveWorkPlan);
router.route("/get").get(verifyJWTAgent,getAgent);

export default router