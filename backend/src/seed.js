import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import Job from "./models/Job.js";
import User from "./models/User.js";

dotenv.config();

await connectDB();
let admin = await User.findOne({ email: "admin@shancom.in" });
if (!admin) {
  admin = await User.create({ name: "Shancom Admin", email: "admin@shancom.in", password: "ChangeMe123!", role: "admin" });
}

await Job.deleteMany({});
await Job.insertMany([
  { title: "React Developer", category: "Engineering", experience: "2-5 years", salary: "6-14 LPA", skills: ["React", "Tailwind", "APIs"], location: "Remote / India", employmentType: "Full-time", workMode: "Remote" },
  { title: "AI Engineer", category: "AI", experience: "2-6 years", salary: "10-24 LPA", skills: ["LLMs", "Python", "RAG"], location: "Remote", employmentType: "Full-time", workMode: "Remote" }
]);

console.log("Seed complete: admin@shancom.in / ChangeMe123!");
process.exit(0);
