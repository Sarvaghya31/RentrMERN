import express from "express"
import cors from "cors"
import cookieParser from "cookie-parser"

const app=express();
app.use(cors({
    origin:process.env.CORS_ORIGIN,
    credentials:true
}))
app.use(express.json({limit:"16kb"}))
app.use(express.urlencoded({extended:true,limit:"16kb"}))
app.use(cookieParser())
app.use(express.static("public"))

import agentRouter from './routes/agent.routes.js';
import contractorRouter from './routes/contractor.routes.js';

app.use("/agent",agentRouter);
app.use("/contractor",contractorRouter)



app.use((err, req, res, next) => {
  const statusCode = err.statusCode || 500;

  const errorResponse = {
    statusCode,
    data: null,
    message: err.message || "Internal Server Error",
    success: false,
    errors: err.errors || [],
  }

  res.status(statusCode).json(errorResponse);
});

export {app}
