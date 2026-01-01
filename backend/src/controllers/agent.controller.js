import { asyncHandler } from "../utils/asyncHandler.js";
import {ApiError} from "../utils/ApiError.js"
import { ApiResponse } from "../utils/ApiResponse.js";
import jwt from "jsonwebtoken"
import { Agent } from "../models/agent.model.js";


const generateAccessAndRefreshTokens = async (id)=>{const agent = await Agent.findById(id)
    const accessToken = agent.generateAccessToken();
    const refreshToken = agent.generateRefreshToken();

    agent.refreshToken = refreshToken
    await agent.save({validateBeforeSave:false})

    return {accessToken,refreshToken}
}


const generateVerificationCode = ()=>{
    return Math.floor(100000 + Math.random() * 900000).toString();
}



const registerAgent = asyncHandler(async(req,res)=>{
   const {Name,password,email,contactNum}=req.body;
   console.log(Name,password,email,contactNum);
   if([Name,password,email,contactNum].some((field)=> field?.trim()===""))
   {
      throw new ApiError(400,"All Fields are required")
   }
  // console.log(Name,city,state,password,email,contactNum);
  const existedAgent = await Agent.findOne({email});
  if(existedAgent)
  {
   throw new ApiError(409,"NGO Account already exist")
  }
   
   const agent = await Agent.create({city,state,password,contactNum,email,Name
   })
   const createdAccount=await Agent.findById(agent.id).select("-password -refreshToken")
   
   if (!createdAccount) {
      throw new ApiError(500, "Something went wrong while registering the account")
  }

  return res.status(201).json(new ApiResponse(200,createdAccount,"Account registered Successfully"))
})



const loginAgent = asyncHandler(async(req,res)=>{
   const {email,password}=req.body;
   if(!email)
   {
      throw new ApiError(400,"Email is missing")
   }
   const agent = await Agent.findOne({email});
   if(!agent){
      throw new ApiError(404,"This organisation does not exist")
   }
   const isPasswordValid = await agent.isPasswordCorrect(password)

   if(!isPasswordValid)
   {
      throw new ApiError(401,"Invalid Credentials")
   }

   const {accessToken,refreshToken}= await generateAccessAndRefreshTokens(agent._id)

   const loggedInAgent = await Agent.findById(ngo._id).select("-password -refreshToken")

   const options = {
            httpOnly: true,
            secure: true,
            sameSite: "None"
        }

   return res
   .status(200)
   .cookie("accessToken",accessToken,options)
   .cookie("refreshToken",refreshToken,options)
   .json(
      new ApiResponse(200,{
         agent:loggedInAgent,accessToken,refreshToken
      },
   "User Logged In successfully")
   )
})

const logoutAgent = asyncHandler(async(req,res)=>{
   await Agent.findByIdAndUpdate(req.agent._id,
      {$unset:{
         refreshToken:1
      }
      
   },{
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
       .json(new ApiResponse(200, {}, "Agent logged Out"))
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
        console.log(decodedToken)
        const agent = await Agent.findById(decodedToken?._id)
    
        if (!agent) {
            throw new ApiError(401, "Invalid refresh token")
        }
        
        if (incomingRefreshToken !== agent?.refreshToken) {
            throw new ApiError(401, "Refresh token is expired or used")
            
        }
    
        const options = {
            httpOnly: true,
            secure: true
        }
    
        const {accessToken, newRefreshToken} = await generateAccessAndRefreshTokens(agent._id)
    
        return res
        .status(200)
        .cookie("accessToken", accessToken, options)
        .cookie("refreshToken", newRefreshToken, options)
        .json(
            new ApiResponse(
                200, 
                {accessToken, refreshToken: newRefreshToken},
                "Access token refreshed"
            )
        )
    } catch (error) {
        throw new ApiError(401, error?.message || "Invalid refresh token")
    }

})

const getAgent=asyncHandler(async(req,res)=>{
    return res
        .status(200)
        .json(
            new ApiResponse(
                200,req.agent,"Success"
            )
        )
})



export {
   registerAgent,
   loginAgent,
   logoutAgent,
   refreshAccessToken,
   getAgent
}



