import Job from "../models/Job.js";

export const listJobs = async (_req, res, next) => {
  try {
    res.json(await Job.find({ isActive: true }).sort({ createdAt: -1 }));
  } catch (error) {
    next(error);
  }
};

export const createJob = async (req, res, next) => {
  try {
    res.status(201).json(await Job.create(req.body));
  } catch (error) {
    next(error);
  }
};

export const updateJob = async (req, res, next) => {
  try {
    const job = await Job.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!job) return res.status(404).json({ message: "Job not found" });
    res.json(job);
  } catch (error) {
    next(error);
  }
};

export const deleteJob = async (req, res, next) => {
  try {
    const job = await Job.findByIdAndDelete(req.params.id);
    if (!job) return res.status(404).json({ message: "Job not found" });
    res.json({ message: "Job deleted" });
  } catch (error) {
    next(error);
  }
};
