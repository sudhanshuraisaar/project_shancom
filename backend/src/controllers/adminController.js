import Applicant from "../models/Applicant.js";
import Blog from "../models/Blog.js";
import Contact from "../models/Contact.js";
import Job from "../models/Job.js";
import Portfolio from "../models/Portfolio.js";

export async function stats(_req, res, next) {
  try {
    const [jobs, applicants, contacts, blogs, projects] = await Promise.all([
      Job.countDocuments(),
      Applicant.countDocuments(),
      Contact.countDocuments(),
      Blog.countDocuments(),
      Portfolio.countDocuments()
    ]);
    res.json({ jobs, applicants, contacts, blogs, projects });
  } catch (error) {
    next(error);
  }
}
