import { Router } from "express";
import Record from "../models/Ticket.js";
const router = Router();
const fields = ["subject", "requester", "category", "priority", "status", "assignedTo", "description", "resolution"];
router.get("/", async (req,res,next) => {
  try {
    const filter = {};
    if (req.query.status) filter.status = req.query.status;
    const docs = await Record.find(filter).sort({createdAt:-1}).limit(250);
    const q = String(req.query.search || "").trim();
    const data = q ? docs.filter(d => fields.some(k => String(d[k] ?? "").toLowerCase().includes(q.toLowerCase()))) : docs;
    res.json({success:true,data});
  } catch(e) { next(e); }
});
router.post("/", async (req,res,next) => {
  try { const data = await Record.create(pick(req.body)); res.status(201).json({success:true,data}); }
  catch(e) { next(e); }
});
router.get("/:id", async (req,res,next) => {
  try { const data = await Record.findById(req.params.id); if(!data) return res.status(404).json({success:false,message:"Record not found"}); res.json({success:true,data}); }
  catch(e) { next(e); }
});
router.patch("/:id", async (req,res,next) => {
  try { const data = await Record.findByIdAndUpdate(req.params.id,pick(req.body),{new:true,runValidators:true}); if(!data) return res.status(404).json({success:false,message:"Record not found"}); res.json({success:true,data}); }
  catch(e) { next(e); }
});
router.delete("/:id", async (req,res,next) => {
  try { const data = await Record.findByIdAndDelete(req.params.id); if(!data) return res.status(404).json({success:false,message:"Record not found"}); res.json({success:true,message:"Deleted"}); }
  catch(e) { next(e); }
});
function pick(body) {
  if(!body || typeof body !== "object" || Array.isArray(body)) { const e=new Error("Body must be a JSON object"); e.status=400; throw e; }
  return Object.fromEntries(Object.entries(body).filter(([k])=>fields.includes(k)));
}
export default router;
