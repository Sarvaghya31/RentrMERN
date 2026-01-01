import mongoose,{Schema} from 'mongoose'
import jwt from "jsonwebtoken"
import bcrypt from "bcrypt"

const agentSchema = new Schema({
    Name:{
        type:String,
        required:true,
        unique:true,
        trim:true
    },
    password:{
        type:String,
        required:true,
        trim:true
    },
    jobOrders:[
        {
            type:Schema.Types.ObjectId,
            ref:"JobOrder"
        }
    ],
    email:{
        type:String,
        required:true,
        trim:true
    },
    contactNum:{
        type:String,
        required:true,
        trim:true
    },
    refreshToken:{
        type:String
    }
})


agentSchema.pre("save", async function (next) {
    if(!this.isModified("password")) return next();

    this.password = await bcrypt.hash(this.password, 10)
    next()
})

agentSchema.methods.isPasswordCorrect = async function(password){
    return await bcrypt.compare(password, this.password)
}

agentSchema.methods.generateAccessToken = function(){
    return jwt.sign(
        {
            _id: this._id,
            
        },
        process.env.ACCESS_TOKEN_SECRET,
        {
            expiresIn: process.env.ACCESS_TOKEN_EXPIRY
        }
    )
}
agentSchema.methods.generateRefreshToken = function(){
    return jwt.sign(
        {
            _id: this._id,
            
        },
        process.env.REFRESH_TOKEN_SECRET,
        {
            expiresIn: process.env.REFRESH_TOKEN_EXPIRY
        }
    )
}


export const Agent = mongoose.model("Agent",agentSchema)