import mongoose, {Schema} from "mongoose";
const workOrderSchema = new Schema(
    {
        title:{
            type:String,
            required:true
        },
        associatedWith:{
            type:Schema.Types.ObjectId,
            ref:'JobOrder',
            required:true,

        },
        description:{
            type:String,
            trim:true,
            required:true
        },
        status: {
    type: String,
    enum: ["APPLIED","ASSIGNED","PROCEED","COMPLETED"],
    default: "APPLIED",
    required:true
  },
  contractor: {
    type: Schema.Types.ObjectId,
    ref: 'Contractor',
    required: true
  }
    }
)

export const WorkOrder=mongoose.model("WorkOrder",workOrderSchema)