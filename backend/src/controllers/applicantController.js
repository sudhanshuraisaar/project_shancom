import { Readable } from "stream";
import cloudinary from "../config/cloudinary.js";
import Applicant from "../models/Applicant.js";
import Job from "../models/Job.js";
import { sendEmail } from "../utils/email.js";

function uploadBuffer(file, folder) {
  if (!file || !process.env.CLOUDINARY_CLOUD_NAME) return Promise.resolve(null);
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream({ folder, resource_type: "auto" }, (error, result) => {
      if (error) return reject(error);
      resolve({ url: result.secure_url, publicId: result.public_id, originalName: file.originalname, mimeType: file.mimetype });
    });
    Readable.from(file.buffer).pipe(stream);
  });
}

export async function applyForJob(req, res, next) {
  try {
    const job = await Job.findById(req.params.jobId).catch(() => null);
    const resume = await uploadBuffer(req.files?.resume?.[0], "shancom/resumes");
    const coverLetterFile = await uploadBuffer(req.files?.coverLetterFile?.[0], "shancom/cover-letters");
    const applicant = await Applicant.create({
      ...req.body,
      job: job?._id,
      jobTitle: job?.title || req.params.jobId,
      resume,
      coverLetterFile
    });
    await sendEmail({ to: req.body.email, subject: "Shancom application received", text: "Thank you for applying to Shancom." });
    res.status(201).json(applicant);
  } catch (error) {
    next(error);
  }
}

export const listApplicants = async (_req, res, next) => {
  try {
    res.json(await Applicant.find().populate("job").sort({ createdAt: -1 }));
  } catch (error) {
    next(error);
  }
};

export const downloadResume = async (req, res, next) => {
  try {
    const applicant = await Applicant.findById(req.params.id);
    if (!applicant?.resume?.url) return res.status(404).json({ message: "Resume not found" });
    res.redirect(applicant.resume.url);
  } catch (error) {
    next(error);
  }
};
