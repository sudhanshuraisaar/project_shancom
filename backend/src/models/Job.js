import mongoose from "mongoose";

const jobSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    category: { type: String, required: true },
    experience: String,
    salary: String,
    skills: [String],
    location: String,
    employmentType: { type: String, default: "Full-time" },
    workMode: { type: String, enum: ["Remote", "Hybrid", "On-site"], default: "Remote" },
    description: String,
    isActive: { type: Boolean, default: true }
  },
  { timestamps: true }
);

export default mongoose.model("Job", jobSchema);
