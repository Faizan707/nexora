import { Request, Response } from "express";
import {
  createJob,
  getJobs,
  getJobById,
  updateJob,
  deleteJob,
} from "../services/job";
import { ForbiddenError, NotFoundError } from "../errors/http";

export const createJobController = async (req: Request, res: Response) => {
  const userId = req.user?.userId;
  if (!userId) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  const { company, position, location, salary, jobUrl, status, notes } =
    req.body;

  if (!company || !position) {
    return res
      .status(400)
      .json({ message: "Company and position are required" });
  }

  try {
    const job = await createJob(userId, {
      company,
      position,
      location,
      salary,
      jobUrl,
      status,
      notes,
    });
    return res.status(201).json(job);
  } catch (error) {
    console.error("Failed to create job:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const getJobsController = async (req: Request, res: Response) => {
  const userId = req.user?.userId;
  if (!userId) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  try {
    const jobs = await getJobs(userId);
    return res.status(200).json(jobs);
  } catch (error) {
    console.error("Failed to get jobs:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const getJobByIdController = async (req: Request, res: Response) => {
  const userId = req.user?.userId;
  if (!userId) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  try {
    const job = await getJobById(userId, req.params.id as string);
    return res.status(200).json(job);
  } catch (error) {
    if (error instanceof NotFoundError) {
      return res.status(404).json({ message: error.message });
    }
    if (error instanceof ForbiddenError) {
      return res.status(403).json({ message: error.message });
    }
    console.error("Failed to get job:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const updateJobController = async (req: Request, res: Response) => {
  const userId = req.user?.userId;
  if (!userId) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  try {
    const job = await updateJob(userId, req.params.id as string, req.body);
    return res.status(200).json(job);
  } catch (error) {
    if (error instanceof NotFoundError) {
      return res.status(404).json({ message: error.message });
    }
    if (error instanceof ForbiddenError) {
      return res.status(403).json({ message: error.message });
    }
    console.error("Failed to update job:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const deleteJobController = async (req: Request, res: Response) => {
  const userId = req.user?.userId;
  if (!userId) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  try {
    const result = await deleteJob(userId, req.params.id as string);
    return res.status(200).json(result);
  } catch (error) {
    if (error instanceof NotFoundError) {
      return res.status(404).json({ message: error.message });
    }
    if (error instanceof ForbiddenError) {
      return res.status(403).json({ message: error.message });
    }
    console.error("Failed to delete job:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};
