import mongoose, {Schema} from "mongoose";
const jobOrderSchema = new Schema(
    {
        title:{
            type:String,
            required:true
        },
        createdBy:{
            type:Schema.Types.ObjectId,
            ref:'Agent',
            required:true,

        },
        isActive:{
            type:Boolean,
            default:true,
            required:true
        },
        description:{
            type:String,
            trim:true,
            required:true
        },
        domain:{
           type:String,
           required:true,
        },
        status: {
    type: String,
    enum: ["NOT_ASSIGNED", "ASSIGNED", "REVIEW","COMPLETED"],
    default: "NOT_ASSIGNED",
    required:true
  }
    }
)

export const JobOrder=mongoose.model("JobOrder",jobOrderSchema)