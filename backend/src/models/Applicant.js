import mongoose from "mongoose";

const fileSchema = new mongoose.Schema(
  {
    url: String,
    publicId: String,
    originalName: String,
    mimeType: String
  },
  { _id: false }
);

const applicantSchema = new mongoose.Schema(
  {
    job: { type: mongoose.Schema.Types.ObjectId, ref: "Job" },
    jobTitle: String,
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: String,
    linkedin: String,
    github: String,
    portfolio: String,
    skills: String,
    experience: String,
    coverLetter: String,
    resume: fileSchema,
    coverLetterFile: fileSchema,
    status: { type: String, enum: ["new", "reviewing", "shortlisted", "rejected", "hired"], default: "new" }
  },
  { timestamps: true }
);

export default mongoose.model("Applicant", applicantSchema);
