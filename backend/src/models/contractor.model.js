import mongoose,{Schema} from "mongoose";
import jwt from "jsonwebtoken"
import bcrypt from "bcrypt"


const contractorSchema = new Schema({
    email:{
        type:String,
        required:true,
        trim:true,
        unique:true,
        index:true
    },
    password:{
        type:String,
        required:true,
        trim:true,
    },
    fullName:{
        type:String,
        trim:true,
        required:true,
    },
    phoneNumber:{
        type:String,
        trim:true,
        required:true
    },
    Field:{
        type:String,
        trim:true,
        required:true
    },
    refreshToken: {
        type: String
    }
})

contractorSchema.pre("save",async function (next){
    if(!this.isModified("password")) return next();
    this.password = await bcrypt.hash(this.password,10)
    next()
})

contractorSchema.methods.isPasswordCorrect = async function(password){
    return await bcrypt.compare(password,this.password)
}

contractorSchema.methods.generateAccessToken = function(){
    return jwt.sign(
        {_id:this._id,
        },
        process.env.ACCESS_TOKEN_SECRET,
        {
            expiresIn:process.env.ACCESS_TOKEN_EXPIRY
        }
    )
}

contractorSchema.methods.generateRefreshToken = function(){
    return jwt.sign({
        _id : this._id
    },
    process.env.REFRESH_TOKEN_SECRET,
    {
        expiresIn:process.env.REFRESH_TOKEN_EXPIRY
    }
   )
}

export const Contractor = mongoose.model("Contractor",contractorSchema);


