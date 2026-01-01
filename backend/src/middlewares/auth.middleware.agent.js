import jwt from "jsonwebtoken"
import { Agent } from "../models/agent.model.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
const verifyJWTAgent = asyncHandler(async(req, _,next)=>{
    try{
        const token = req.cookies?.accessToken || req.header("Authorization")?.replace("Bearer ","")
        if(!token)
        {
            throw new ApiError(401,"Unauthorised request")
        }
        const decodedToken = jwt.verify(token,process.env.ACCESS_TOKEN_SECRET)

        const agent=await Agent.findById(decodedToken?._id).select("-password -refreshToken")

        if(!agent)
        {
            throw new ApiError(401,"Invalid Access Token")
        }
        req.agent = agent;
        next();
    } catch(error){
        throw new ApiError(401,error?.message || "Invalid Access Token")
    }
})
export default verifyJWTAgent;