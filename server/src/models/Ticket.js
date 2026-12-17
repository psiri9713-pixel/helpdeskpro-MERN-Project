import mongoose from "mongoose";
const schema = new mongoose.Schema({
  subject: { type: String, trim: true, required: true }, requester: { type: String, trim: true, required: true }, category: { type: String, trim: true, required: true }, priority: { type: String, enum: ["Low", "Medium", "High", "Critical"], default: "Low" }, status: { type: String, enum: ["Open", "In Progress", "Waiting for User", "Resolved", "Closed"], default: "Open" }, assignedTo: { type: String, trim: true, default: "" }, description: { type: String, trim: true, default: "" }, resolution: { type: String, trim: true, default: "" }
}, { timestamps: true, strict: "throw" });
export default mongoose.model("Ticket", schema);
