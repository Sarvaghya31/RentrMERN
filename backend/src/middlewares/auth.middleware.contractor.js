import jwt from "jsonwebtoken"
import { Contractor } from "../models/contractor.model.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
const verifyJWTContractor = asyncHandler(async(req,res,next)=>{
    try{
        const token = req.cookies?.accessToken || req.header("Authorization")?.replace("Bearer ","")
       // console.log(token)
        if(!token)
        {
            throw new ApiError(401,"Unauthorised request")
        }
        const decodedToken = jwt.verify(token,process.env.ACCESS_TOKEN_SECRET)

        const contractor=await Contractor.findById(decodedToken?._id).select("-password -refreshToken")

        if(!contractor)
        {
            throw new ApiError(401,"Invalid Access Token")
        }
        req.contractor = contractor;
        next();
    } catch(error){
        throw new ApiError(401,error?.message || "Invalid Access Token")
    }
})
export default verifyJWTContractor