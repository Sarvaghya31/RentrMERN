import { asyncHandler } from "../utils/asyncHandler.js";
import {ApiError} from "../utils/ApiError.js"
import { Contractor } from "../models/contractor.model.js";

import { ApiResponse } from "../utils/ApiResponse.js";
import jwt from "jsonwebtoken";



const generateAccessAndRefreshTokens = async (id)=>{const contractor = await Contractor.findById(id)
    const accessToken =  contractor.generateAccessToken();
    const refreshToken =  contractor.generateRefreshToken();

    contractor.refreshToken = refreshToken
    await contractor.save({validateBeforeSave:false})

    return {accessToken,refreshToken}

}


const generateVerificationCode = ()=>{
    return Math.floor(100000 + Math.random() * 900000).toString();
}


const registerContractor = asyncHandler(async (req,res)=>{
    const {email,password,phoneNumber,fullName,Field} = req.body;
    
    if(
[fullName, email, password, phoneNumber, Field].some(
  (field) => !field || field.trim() === ""
)
    )
        {
            throw new ApiError(400,"All Fields are required")
        }

    const existedContractor = await Contractor.findOne({
        email
    });

    if(existedContractor)
    {
        throw new ApiError(409,"Contractor with that email already exist")
    }
    
    const contractor = await Contractor.create({
        email,
        password,
        fullName,
        Field,
        phoneNumber
    })

    const createdContractor = await Contractor.findById(contractor._id).select("-password -refreshToken")

    if(!createdContractor){
        throw new ApiError(500,"Something went wrong while registering the Contractor")
    }
    
    return res.status(201).json(new ApiResponse(200,createdContractor,"Contractor registered Successfully"))
})


const loginContractor = asyncHandler(async(req,res)=>{
    const {email,password}=req.body;
    if(!email){
        throw new ApiError(400,"email is required")
    }
    const contractor=await Contractor.findOne({email});
    if(!contractor){
        throw new ApiError(404,"Contractor does not exist")
    }
    const isPasswordValid = await contractor.isPasswordCorrect(password);

    if(!isPasswordValid){
        throw new ApiError(401,"Invalid contractor Credentials");
    }
     const options = {
            httpOnly: true,
            secure: true,
            sameSite: "None"
        }
    
    const {accessToken,refreshToken} = await generateAccessAndRefreshTokens(utractor._id)

    const loggedInContractor = await Contractor.findById(contractor._id).select("-password -refreshToken")


    return res.status(200)
    .cookie("accessToken",accessToken,options)
    .cookie("refreshToken",refreshToken,options)
    .json(
        new ApiResponse(200,{
            contractor : loggedInContractor,
            accessToken,refreshToken
        },"Contractor Logged in Successfully")
    )

})


const logoutContractor = asyncHandler(async(req,res)=>{
    await Contractor.findByIdAndUpdate(req.contractor._id,{
        $unset:{
            refreshToken:1
        }
    },
{
    new:true
})
const options = {
    httpOnly: true,
    secure: true
}

return res
.status(200)
.clearCookie("accessToken", options)
.clearCookie("refreshToken", options)
.json(new ApiResponse(200, {}, "Contractor logged Out"))
})



const refreshAccessToken = asyncHandler(async (req, res) => {
    const incomingRefreshToken = req.cookies.refreshToken || req.body.refreshToken

    if (!incomingRefreshToken) {
        throw new ApiError(401, "unauthorized request")
    }

    try {
        const decodedToken = jwt.verify(
            incomingRefreshToken,
            process.env.REFRESH_TOKEN_SECRET
        )
    
        const contractor = await Contractor.findById(decodedToken?._id)
    
        if (!contractor) {
            throw new ApiError(401, "Invalid refresh token")
        }
    
        if (incomingRefreshToken !== contractor?.refreshToken) {
            throw new ApiError(401, "Refresh token is expired or used")
            
        }
    
        const options = {
            httpOnly: true,
            secure: false,
            samesite:lax
        }
    
        const {accessToken, refreshToken} = await generateAccessAndRefreshTokens(contractor._id)
        //console.log(accessToken,refreshToken);
        return res
        .status(200)
        .cookie("accessToken", accessToken, options)
        .cookie("refreshToken", refreshToken, options)
        .json(
            new ApiResponse(
                200, 
                {accessToken, refreshToken: refreshToken},
                "Access token refreshed"
            )
        )
    } catch (error) {
        throw new ApiError(401, error?.message || "Invalid refresh token")
    }

})


const getContractor=asyncHandler(async(req,res)=>{
    return res
        .status(200)
        .json(
            new ApiResponse(
                200,req.contractor,"Success"
            )
        )
})



export {loginContractor,
    registerContractor,
    logoutContractor,
    refreshAccessToken,
    getContractor
}


