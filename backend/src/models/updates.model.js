import mongoose, {Schema} from "mongoose";
const updateSchema = new Schema(
    {
        title:{
            type:String,
            required:true
        },
        associatedWith:{
            type:Schema.Types.ObjectId,
            ref:'WorkOrder',
            required:true,

        },
        pdfUrl:{
            type:String
        },
        intendedFor:{
            type:String,
            enum:["AGENT","CONTRACTOR"],
            required:true
        }
    },
    {
        timestamps:true
    }
)

export const Update=mongoose.model("Update",updateSchema)