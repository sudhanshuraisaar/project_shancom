import mongoose from "mongoose";

const portfolioSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    category: String,
    screenshots: [String],
    techStack: [String],
    problem: String,
    solution: String,
    result: String,
    metrics: [String],
    published: { type: Boolean, default: true }
  },
  { timestamps: true }
);

export default mongoose.model("Portfolio", portfolioSchema);
