import { asyncHandler } from "../utils/asyncHandler.js";
import {ApiError} from "../utils/ApiError.js"
import { ApiResponse } from "../utils/ApiResponse.js";
import jwt from "jsonwebtoken"
import { Agent } from "../models/agent.model.js";
import { Contractor } from "../models/contractor.model.js";
import { WorkOrder } from "../models/workOrders.model.js";
import { JobOrder } from "../models/jobOrders.model.js";
import { Update } from "../models/updates.model.js";
import mongoose from "mongoose";
import { uploadOnCloudinary } from "../utils/cloudinary.js";


const submitJobByAgent = asyncHandler(async (req,res)=>{
    const {title,description,domain}=req.body;
    
    
    if([title,description,domain].some((field)=>field.trim()===""))
    {
        throw new ApiError(400,"All fields are required")
    }
    
    const jobOrder = await JobOrder.create({
        title,
        description,
        domain,
        createdBy:req.agent._id

    })
    const createdjobOrder=await JobOrder.findById(jobOrder._id);
    if(!createdjobOrder)
    {
        throw new ApiError(501,"Unknown Error,Server might be down,Try again later!")
    }
    
    const agent_id=req.agent._id;
    await Agent.findByIdAndUpdate(agent_id,
  { $push: { jobOrders: createdjobOrder._id } })
    
    return res.status(201).json(new ApiResponse(200,createdIssue,"Issue registered Successfully"))

})


const applyForJobByContractor = asyncHandler(async(req,res)=>{
    const{id}=req.params;
    console.log(id)
    console.log(req.body)
    const {title,description}=req.body;
    const pdfLocalPath=req.file?.path;
    let pdf="";
    if(pdfLocalPath)
    {
       pdf=await uploadOnCloudinary(pdfLocalPath);
       if(!pdf)
       {
        throw new ApiError(400,"Upload on cloudinary failed")
       }
    }
    const joborder=await JobOrder.findById(id);
    if(!joborder)
    {
        throw new ApiError(400,"Invalid joborder")
    }
    const workorderDoc=await WorkOrder.create({
        title,
        description,
        associatedWith:id,
        contractor:req.contractor._id
    })
    if(!workorderDoc)
    {
       throw new ApiError(400,"Unable to create the workOrder")
    }
    const updatedDoc=await Update.create({
        title:"Applied",
        associatedWith:workorderDoc._id,
        pdfUrl:pdf,
        intendedFor:"AGENT"
    })
    if(!updatedDoc)
    {  await Job.findByIdAndDelete(workorderDoc._id);
       throw new ApiError(400,"Unable to create the workOrder")
    }
    return res.status(200).json(new ApiResponse(200,updatedDoc,"Successfully Applied"))

})

const fetchJobsForAgent=asyncHandler(async(req,res)=>{
    const agentId=req.agent._id;
    const pipeline = [
  {
    $match: {
      createdBy: agentId,
      isActive: true
    }
  },
  {
    $group: {
      _id: "$status",
      jobs: { $push: "$$ROOT" }
    }
  },
  {
    $project: {
      _id: 0,
      status: "$_id",
      jobs: 1
    }
  }
];

const result = await JobOrder.aggregate(pipeline);
const groupedJobs = {
  NOT_ASSIGNED: [],
  ASSIGNED: [],
  REVIEW: [],
  COMPLETED: []
};

result.forEach(item => {
  groupedJobs[item.status] = item.jobs;
});

return res.status(200).json(new ApiResponse(200,groupedJobs,"Active jobs fetched successfully"))

})


const fetchOrdersForContractors=asyncHandler(async(req,res)=>{
    const contractorId=req.contractor._id;
    const pipeline = [
  {
    $match: {
      contractor: contractorId
    }
  },
  {
    $group: {
      _id: "$status",
      workOrders: { $push: "$$ROOT" }
    }
  },
  {
    $project: {
      _id: 0,
      status: "$_id",
      workOrders: 1
    }
  }
];

const result = await WorkOrder.aggregate(pipeline);
const groupedWorkOrders = {
  APPLIED: [],
  ASSIGNED: [],
  COMPLETED: []
};

result.forEach(item => {
  groupedWorkOrders[item.status] = item.workOrders;
});

res.json(groupedWorkOrders);

return res.status(200).json(new ApiResponse(200,groupedWorkOrders,"Active jobs fetched successfully"))

})

const assignjob=asyncHandler(async(req,res)=>{
    const { jobId, workOrderId } = req.params;
    if (
    !mongoose.Types.ObjectId.isValid(jobId) ||
    !mongoose.Types.ObjectId.isValid(workOrderId)
  ) 
  {
    throw new ApiError(500,"Invalid IDs")
  }
  const workOrder = await WorkOrder.findOne({
    _id: workOrderId,
    associatedWith: jobId
  });

  if (!workOrder) {
    throw new ApiError(400,"No such Workorder")
  }
   const job = await JobOrder.findById(jobId);
  if (!job) {
    throw new ApiError(400,"No such Joborder")
  }
  const update=Update.create({title:"Job Assigned",
    intendedFor:"CONTRACTOR",
    associatedWith:workOrderId,
  });
  if(!update)
  {
    throw new ApiError(500,"Failed to assign");
  }

  // Keep selected one
  workOrder.status = "ASSIGNED";
  await workOrder.save();

  // Delete others
  await WorkOrder.deleteMany({
    associatedWith: jobId,
    _id: { $ne: workOrderId }
  });

  job.status = "ASSIGNED";
  job.isActive=false;
  await job.save();
  
  return res.status(200).json(new ApiResponse(200,update,"Successfully Assigned"));

})

const showJob=asyncHandler(async(req,res)=>{
    const {jobid}=req.params;
    const job = await JobOrder.findById(jobid);
  if (!job) {
    throw new ApiError(400,"No such Joborder")
  }
  const workOrders = await WorkOrder.find({
    associatedWith: jobid
  })
  .populate("contractor", "name email domain")   // optional
  
  return res.status(200).json(new ApiResponse(200,workOrders,"Work Orders fetched successfully"));
    
})

const showWorkOrder=asyncHandler(async(req,res)=>{
    const {workOrderid}=req.params;
    const workOrder=await WorkOrder.findById(workOrderid);
    if(!workOrder)
    {
        throw new ApiError(400,"No such workOrder");
    }
    const updates=await Update.find({
    associatedWith:workOrderid
    }).sort({createdAt:-1});
    if(!updates)
    {
        throw new ApiError(500,"failed to fetch updates");
    }
    return res.status(200).json(new ApiResponse(200,updates,"Work Orders fetched successfully"));
})

const postWorkPlan=asyncHandler(async(req,res)=>{
    const {workOrderid}=req.params;
    const workOrder=await WorkOrder.findById(workOrderid);
    if(!workOrder)
    {
        throw new ApiError(400,"No such workOrder");
    }
    const pdfLocalPath=req.file?.path;
    let pdf="";
    if(pdfLocalPath)
    {
       pdf=await uploadOnCloudinary(pdfLocalPath);
       if(!pdf)
       {
        throw new ApiError(400,"Upload on cloudinary failed")
       }
    }
    const updatedDoc=await Update.create({
        title:"Applied",
        associatedWith:workOrderid,
        pdfUrl:pdf,
        intendedFor:"AGENT"
    })
    if(!updatedDoc)
    {  
       throw new ApiError(400,"Unable to create the workOrder")
    }
    const jobOrder=await JobOrder.findByIdAndUpdate(workOrder.associatedWith,{status:"REVIEW"})
    return res.status(200).json(new ApiResponse(200,updatedDoc,"Successfully Applied"))

})

const postInvoice=asyncHandler(async(req,res)=>{
    const {workOrderid}=req.params;
    const workOrder=await WorkOrder.findById(workOrderid);
    if(!workOrder)
    {
        throw new ApiError(400,"No such workOrder");
    }
    const pdfLocalPath=req.file?.path;
    let pdf="";
    if(pdfLocalPath)
    {
       pdf=await uploadOnCloudinary(pdfLocalPath);
       if(!pdf)
       {
        throw new ApiError(400,"Upload on cloudinary failed")
       }
    }
    const updatedDoc=await Update.create({
        title:"Completed",
        associatedWith:workOrderid,
        pdfUrl:pdf,
        intendedFor:"AGENT"
    })
    if(!updatedDoc)
    {  
       throw new ApiError(400,"Unable to complete")
    }
    await WorkOrder.findByIdAndUpdate({workOrderid,status:"COMPLETED"})
    const jobOrder=await JobOrder.findByIdAndUpdate(workOrder.associatedWith,{status:"REVIEW"});
    const updatedWorkOrder=await WorkOrder.findByIdAndUpdate(workOrderid,{status:"COMPLETED"});
    return res.status(200).json(new ApiResponse(200,updatedDoc,"Successfully Applied"))

})

const approveWorkPlan=asyncHandler(async(req,res)=>{
    const {choice}=req.body;
    const {workOrderId}=req.params;
    const workOrder=await WorkOrder.findById(workOrderId);
    if(!workOrder)
    {
        throw new ApiError(400,"No such workOrder");
    }
    if(choice==="YES")
    {

      const updatedDoc=await Update.create({
        title:"Completed",
        associatedWith:workOrderId,
        intendedFor:"CONTRACTOR"
    })
    if(!updatedDoc)
    {  
       throw new ApiError(400,"Unable to complete request")
    }
        await WorkOrder.findByIdAndUpdate({workOrderId,status:"PROCEED"})
        await JobOrder.findByIdAndUpdate(workOrder.associatedWith,{status:"ASSIGNED"});
        
    return res.status(200).json(new ApiResponse(200,updatedDoc,"Successfully Applied"))
    }
    const updatedDoc=await Update.create({
        title:"Work Plan Rejected",
        associatedWith:workOrderId,
        intendedFor:"CONTRACTOR"
    })
    if(!updatedDoc)
    {  
       throw new ApiError(400,"Unable to complete request")
    }
        await WorkOrder.findByIdAndUpdate({workOrderId,status:"ASSIGNED"});
        await JobOrder.findByIdAndUpdate(workOrder.associatedWith,{status:"ASSIGNED"});
        
    return res.status(200).json(new ApiResponse(200,updatedDoc,"Successfully Applied"))
})

const searchJobs = asyncHandler(async (req, res) => {
  const { q } = req.query;

  const jobs = await JobOrder.find(
    { $text: { $search: q }, isActive: true },
    { score: { $meta: "textScore" } }
  )
  .sort({ score: { $meta: "textScore" } });

  return res.status(200).json(new ApiResponse(200,jobs,"Search Result"));
});

export {submitJobByAgent,applyForJobByContractor,assignjob,showJob,showWorkOrder,postWorkPlan,postInvoice,approveWorkPlan,fetchJobsForAgent,fetchOrdersForContractors,searchJobs}