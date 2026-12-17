import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";
import records from "./routes/records.js";
dotenv.config();
const app=express();
app.use(cors({origin:process.env.CLIENT_ORIGIN || "http://localhost:5173"}));
app.use(express.json({limit:"1mb"}));
app.get("/api/health",(req,res)=>res.json({success:true}));
app.use("/api/helpdeskpro",records);
app.use((req,res)=>res.status(404).json({success:false,message:"Route not found"}));
app.use((err,req,res,next)=>{
  const status=err.status || (["ValidationError","CastError"].includes(err.name)?400:500);
  if(status===500) console.error(err);
  res.status(status).json({success:false,message:status===500?"Internal server error":err.message});
});
if(process.env.NODE_ENV!=="test") {
  mongoose.connect(process.env.MONGODB_URI).then(()=>app.listen(process.env.PORT||5000,()=>console.log("API ready")))
    .catch(e=>{console.error("MongoDB connection failed:",e.message);process.exit(1);});
}
export default app;
